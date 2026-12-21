package com.lanlan.emendleaf;

import android.content.Context;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.BufferedInputStream;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.InetSocketAddress;
import java.net.ServerSocket;
import java.net.Socket;
import java.net.URL;
import java.security.MessageDigest;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.Map;

/**
 * 1.4 安卓半内置离线伴读（与 Windows 版同协议）：
 *   APK 的 lib/arm64-v8a/ 里带 llama.cpp 运行组件（libllama-server.so + 依赖的 libggml* 等，不含模型）；
 *   模型不随包附带，用户在「伴读与 AI · 接口设置」里点「下载并使用」时才从 hf-mirror / huggingface 下载
 *   （8 MB 分块、多路并发、可续传、校验 sha256），落在应用私有目录 files/models/；下完在本机 127.0.0.1
 *   随机端口起 llama-server，页面经本地壳的 /__llama/v1 代理调用（AI.url = http://127.0.0.1:&lt;壳端口&gt;/__llama/v1）。
 *
 * 与 Windows 桌面壳的 llama 协议一致（页面 lx* 代码不用分平台改）：
 *   页面 -> 壳：{el:'llama', act:'status'|'download'|'use'|'start'|'stop'|'cancel', key}
 *   壳 -> 页面：{el:'llama', act:'status'|'progress'|'downloaded'|'cancelled'|'starting'|'ready'|'stopped'|'error', ...}
 * 页面加载完后 MainActivity 注入的影子桥把 window.chrome.webview 接到 /__llama 与 /__llama/events。
 * 只在用户主动下载 / 启动模型时联网；推理全在本机，不上传任何内容。
 */
final class AiHost {
    static final String DEFAULT = "main";
    static final int CONTEXT = 8192;
    static final int DL_CONNS = 8;
    static final long CHUNK = 8L * 1024 * 1024;

    static final class Preset {
        final String key, name, quant, sizeLabel, file, sha;
        final long bytes;
        final String[] urls;

        Preset(String key, String name, String quant, String sizeLabel, long bytes,
               String file, String sha, String repo) {
            this.key = key;
            this.name = name;
            this.quant = quant;
            this.sizeLabel = sizeLabel;
            this.bytes = bytes;
            this.file = file;
            this.sha = sha;
            this.urls = new String[] {
                    "https://hf-mirror.com/" + repo + "/resolve/main/" + file,
                    "https://huggingface.co/" + repo + "/resolve/main/" + file
            };
        }
    }

    static final Map<String, Preset> PRESETS = new LinkedHashMap<String, Preset>();
    static {
        PRESETS.put("strong", new Preset("strong", "Qwen3.5-2B", "Q4_K_M", "1.28 GB",
                1280835840L, "Qwen3.5-2B-Q4_K_M.gguf",
                "aaf42c8b7c3cab2bf3d69c355048d4a0ee9973d48f16c731c0520ee914699223",
                "unsloth/Qwen3.5-2B-GGUF"));
        PRESETS.put("main", new Preset("main", "Qwen2.5-1.5B-Instruct", "Q4_K_M", "0.99 GB",
                986048768L, "Qwen2.5-1.5B-Instruct-Q4_K_M.gguf",
                "1adf0b11065d8ad2e8123ea110d1ec956dab4ab038eab665614adba04b6c3370",
                "bartowski/Qwen2.5-1.5B-Instruct-GGUF"));
        PRESETS.put("small", new Preset("small", "Qwen3-0.6B", "Q4_K_M", "0.40 GB",
                396705472L, "Qwen3-0.6B-Q4_K_M.gguf",
                "ac2d97712095a558e31573f62f466a3f9d93990898b0ec79d7c974c1780d524a",
                "unsloth/Qwen3-0.6B-GGUF"));
    }

    private final Context ctx;
    private final File root;

    // ── 事件队列（页面按 seq 取）──
    private final Object lk = new Object();
    private final ArrayList<String> evMsg = new ArrayList<String>();
    private long evFirst = 1;
    private long nextSeq = 1;

    // ── 下载状态 ──
    private volatile boolean dlRunning = false;
    private volatile boolean dlCancel = false;
    private volatile String dlPack = "";
    private volatile String dlPhase = "";
    private volatile long dlGot = 0;
    private volatile long dlTotal = 0;
    private volatile double dlSpeed = 0;

    // ── 本机服务状态 ──
    private volatile int pagePort = 0;
    private final Object srvLock = new Object();
    private volatile Process proc = null;
    private volatile int srvPort = 0;
    private volatile String srvKey = "";
    private volatile String srvModel = "";
    private volatile boolean srvReady = false;
    private volatile boolean srvStarting = false;
    private volatile boolean dead = false;

    AiHost(Context ctx) {
        this.ctx = ctx;
        this.root = new File(ctx.getFilesDir(), "models");
        try { root.mkdirs(); } catch (Throwable t) { }
    }

    void setPagePort(int p) {
        this.pagePort = p;
    }

    void shutdown() {
        dead = true;
        dlCancel = true;
        stopServer(false);
    }

    private static Preset preset(String key) {
        if (key == null) return null;
        return PRESETS.get(key);
    }

    private File modelFile(Preset p) {
        return new File(root, p.file);
    }

    private File chunksDir(Preset p) {
        return new File(root, p.file + ".chunks");
    }

    private File chunkFile(Preset p, int k) {
        return new File(chunksDir(p), String.format("%04d.bin", k));
    }

    private File chunkTmp(Preset p, int k) {
        return new File(chunksDir(p), String.format("%04d.tmp", k));
    }

    private static long chunkLen(long total, int k) {
        long st = (long) k * CHUNK;
        long en = Math.min(total, st + CHUNK);
        return en - st;
    }

    private boolean modelOk(Preset p) {
        try {
            File f = modelFile(p);
            return f.isFile() && f.length() == p.bytes;
        } catch (Throwable t) {
            return false;
        }
    }

    /** 已下载的字节数 = 各分块文件（完成 .bin + 下到一半 .tmp）之和。 */
    private long partProgress(Preset p) {
        long got = 0;
        try {
            File[] fs = chunksDir(p).listFiles();
            if (fs != null) {
                for (int i = 0; i < fs.length; i++) {
                    String n = fs[i].getName();
                    if (n.endsWith(".bin") || n.endsWith(".tmp")) got += fs[i].length();
                }
            }
        } catch (Throwable t) { }
        return Math.min(p.bytes, got);
    }

    private String activeKey() {
        try {
            File f = new File(root, "active.txt");
            if (f.isFile()) {
                byte[] b = new byte[16];
                FileInputStream in = new FileInputStream(f);
                int n;
                try { n = in.read(b); } finally { in.close(); }
                if (n > 0) {
                    String k = new String(b, 0, n, "UTF-8").trim();
                    if (PRESETS.containsKey(k)) return k;
                }
            }
        } catch (Throwable t) { }
        return DEFAULT;
    }

    private void setActive(String key) {
        try {
            FileOutputStream fo = new FileOutputStream(new File(root, "active.txt"));
            try { fo.write(key.getBytes("UTF-8")); } finally { fo.close(); }
        } catch (Throwable t) { }
    }

    private String pickKey(String key) {
        if (key != null && PRESETS.containsKey(key)) return modelOk(preset(key)) ? key : "";
        String k = activeKey();
        if (modelOk(preset(k))) return k;
        String[] order = new String[] { "main", "strong", "small" };
        for (int i = 0; i < order.length; i++) {
            if (modelOk(preset(order[i]))) return order[i];
        }
        return "";
    }

    private String baseUrl() {
        int pp = pagePort > 0 ? pagePort : 38974;
        return "http://127.0.0.1:" + pp + "/__llama/v1";
    }

    // ── 事件 ──
    private void emit(JSONObject o) {
        if (o == null) return;
        String s = o.toString();
        synchronized (lk) {
            evMsg.add(s);
            nextSeq++;
            while (evMsg.size() > 400) { evMsg.remove(0); evFirst++; }
        }
    }

    String poll(long since) {
        synchronized (lk) {
            if (since < evFirst - 1) since = evFirst - 1;
            int start = (int) (since - (evFirst - 1));
            if (start < 0) start = 0;
            if (start > evMsg.size()) start = evMsg.size();
            StringBuilder sb = new StringBuilder();
            sb.append("{\"ok\":true,\"seq\":").append(nextSeq - 1).append(",\"events\":[");
            for (int i = start; i < evMsg.size(); i++) {
                if (i > start) sb.append(',');
                sb.append(evMsg.get(i));
            }
            sb.append("]}");
            return sb.toString();
        }
    }

    private void emitSimple(String act, String key, String msg) {
        try {
            JSONObject o = new JSONObject();
            o.put("el", "llama");
            o.put("act", act);
            if (key != null) o.put("key", key);
            if (msg != null) o.put("msg", msg);
            emit(o);
        } catch (Throwable t) { }
    }

    private void emitProgress(String key, String phase, long got, long total, double speed) {
        try {
            JSONObject o = new JSONObject();
            o.put("el", "llama");
            o.put("act", "progress");
            o.put("key", key);
            o.put("phase", phase);
            o.put("got", got);
            o.put("total", total > 0 ? total : 1);
            o.put("pct", total > 0 ? Math.min(100.0, 100.0 * got / total) : 0);
            o.put("speed", speed);
            emit(o);
        } catch (Throwable t) { }
    }

    private void emitError(String key, String stage, String msg) {
        try {
            JSONObject o = new JSONObject();
            o.put("el", "llama");
            o.put("act", "error");
            o.put("key", key == null ? "" : key);
            o.put("stage", stage == null ? "" : stage);
            o.put("msg", msg == null ? "" : msg);
            emit(o);
        } catch (Throwable t) { }
    }

    private JSONObject statusMsg() {
        try {
            JSONObject presets = new JSONObject();
            for (Preset p : PRESETS.values()) {
                JSONObject po = new JSONObject();
                boolean ok = modelOk(p);
                po.put("downloaded", ok);
                po.put("bytes", p.bytes);
                po.put("part", ok ? p.bytes : partProgress(p));
                po.put("name", p.name);
                po.put("quant", p.quant);
                po.put("size", p.sizeLabel);
                presets.put(p.key, po);
            }
            boolean running = srvReady && proc != null && isAlive(proc);
            JSONObject o = new JSONObject();
            o.put("el", "llama");
            o.put("act", "status");
            o.put("presets", presets);
            o.put("runner", runnerFile() != null);
            o.put("running", running);
            o.put("key", running ? srvKey : "");
            o.put("url", running ? baseUrl() : "");
            o.put("model", running ? srvModel : "");
            o.put("active", activeKey());
            o.put("dl", dlRunning ? dlPack : "");
            if (dlRunning) {
                JSONObject di = new JSONObject();
                di.put("key", dlPack);
                di.put("phase", dlPhase);
                di.put("got", dlGot);
                di.put("total", dlTotal > 0 ? dlTotal : 1);
                di.put("pct", dlTotal > 0 ? 100.0 * dlGot / dlTotal : 0);
                di.put("speed", dlSpeed);
                o.put("dl_info", di);
            } else {
                o.put("dl_info", JSONObject.NULL);
            }
            return o;
        } catch (Throwable t) {
            return null;
        }
    }

    // ── 消息入口（由 MainActivity 在 HTTP 线程调用，必须马上返回）──
    void handle(JSONObject m) {
        String act = m.optString("act", "");
        String key = m.optString("key", "");
        if ("status".equals(act)) {
            emit(statusMsg());
        } else if ("download".equals(act)) {
            beginDownload(key);
        } else if ("use".equals(act) || "start".equals(act)) {
            beginUse(key);
        } else if ("stop".equals(act)) {
            stopServer(true);
        } else if ("cancel".equals(act)) {
            dlCancel = true;
        }
    }

    // ── 下载（仅在用户点「下载并使用」时调用；hf-mirror 优先，失败轮换到 huggingface）──
    private void beginDownload(final String keyIn) {
        String key = keyIn;
        if (!PRESETS.containsKey(key)) key = DEFAULT;
        final Preset p = preset(key);
        synchronized (lk) {
            if (dlRunning) {
                emitError(dlPack, "download", "已经在下载了，请稍候。");
                return;
            }
            dlRunning = true;
            dlCancel = false;
            dlPack = p.key;
            dlPhase = "download";
            dlGot = partProgress(p);
            dlTotal = p.bytes;
            dlSpeed = 0;
        }
        Thread th = new Thread(new Runnable() {
            public void run() { downloadRun(p); }
        }, "ai-dl");
        th.setDaemon(true);
        th.start();
    }

    private static String pickUrl(Preset p, int k, int attempt) {
        // 前三次都走 hf-mirror，第四次换 huggingface，之后循环
        if (p.urls.length < 2) return p.urls[0];
        return (attempt > 0 && attempt % 4 == 3) ? p.urls[1] : p.urls[0];
    }

    /** 下第 k 块到 000k.tmp（可续），下满改名 000k.bin 返回 true。 */
    private boolean fetchChunk(Preset p, int k) {
        File tmp = chunkTmp(p, k);
        File dst = chunkFile(p, k);
        long start = (long) k * CHUNK;
        long want = chunkLen(p.bytes, k);
        long end = start + want - 1;
        for (int attempt = 0; attempt < 16 && !dlCancel && !dead; attempt++) {
            long have = tmp.isFile() ? tmp.length() : 0;
            if (have > want) { try { tmp.delete(); } catch (Throwable t) { } have = 0; }
            if (have == want) {
                try { dst.delete(); } catch (Throwable t) { }
                if (tmp.renameTo(dst)) return true;
                try { tmp.delete(); } catch (Throwable t) { }
                have = 0;
            }
            String url = pickUrl(p, k, attempt);
            HttpURLConnection c = null;
            FileOutputStream fo = null;
            try {
                c = (HttpURLConnection) new URL(url).openConnection();
                c.setConnectTimeout(10000);
                c.setReadTimeout(15000);
                c.setInstanceFollowRedirects(true);
                c.setRequestProperty("Range", "bytes=" + (start + have) + "-" + end);
                c.setRequestProperty("User-Agent", "Emendleaf-Android");
                int code = c.getResponseCode();
                if (code == 200 && start + have == 0) {
                    have = 0;
                } else if (code != 206) {
                    continue;
                }
                fo = new FileOutputStream(tmp, have > 0);
                InputStream in = c.getInputStream();
                byte[] buf = new byte[32768];
                long t0 = System.currentTimeMillis();
                long base = have;
                int n;
                boolean tooSlow = false;
                while ((n = in.read(buf)) > 0) {
                    if (dlCancel || dead) break;
                    fo.write(buf, 0, n);
                    have += n;
                    if (have >= want) break;
                    long el = System.currentTimeMillis() - t0;
                    if (el >= 15000 && (have - base) < 32768) { tooSlow = true; break; }
                }
                try { fo.flush(); } catch (Throwable t) { }
                try { fo.close(); } catch (Throwable t) { }
                fo = null;
                try { in.close(); } catch (Throwable t) { }
                if (have >= want) {
                    try { dst.delete(); } catch (Throwable t) { }
                    if (tmp.renameTo(dst)) return true;
                }
                if (tooSlow) continue;
            } catch (Throwable t) {
                // 超时 / 断流：已下部分留在 .tmp，下一轮接着下
            } finally {
                if (fo != null) try { fo.close(); } catch (Throwable t) { }
                if (c != null) try { c.disconnect(); } catch (Throwable t) { }
            }
            try { Thread.sleep(Math.min(2500, 300L * (attempt + 1))); } catch (InterruptedException ie) { }
        }
        return false;
    }

    /** 多线程把所有分块下完；进度线程每 500 ms 报一次。 */
    private void parallelDownload(final Preset p) throws Exception {
        File cd = chunksDir(p);
        if (!cd.isDirectory() && !cd.mkdirs()) throw new Exception("无法创建下载临时目录");
        int nch = (int) ((p.bytes + CHUNK - 1) / CHUNK);
        final Object qlk = new Object();
        final ArrayList<Integer> pend = new ArrayList<Integer>();
        final int[] fails = new int[nch];
        for (int k = 0; k < nch; k++) {
            File f = chunkFile(p, k);
            long want = chunkLen(p.bytes, k);
            if (f.isFile() && f.length() == want) continue; // 上次已下好的块
            pend.add(Integer.valueOf(k));
        }
        final boolean[] fatal = new boolean[] { false };
        final String[] fatalMsg = new String[] { "" };
        final int[] waiting = new int[] { 0 };
        if (!pend.isEmpty()) {
            int nw = Math.min(DL_CONNS, pend.size());
            Thread[] ws = new Thread[nw];
            for (int w = 0; w < nw; w++) {
                final int wid = w;
                ws[w] = new Thread(new Runnable() {
                    public void run() {
                        while (!dlCancel && !dead) {
                            int k;
                            synchronized (qlk) {
                                while (pend.isEmpty() && waiting[0] > 0 && !fatal[0] && !dlCancel) {
                                    try { qlk.wait(500); } catch (InterruptedException ie) { }
                                }
                                if (fatal[0] || dlCancel || dead) return;
                                if (pend.isEmpty()) return;
                                k = pend.remove(0);
                            }
                            boolean ok = fetchChunk(p, k);
                            if (ok) {
                                synchronized (qlk) { qlk.notifyAll(); }
                                continue;
                            }
                            if (dlCancel || dead) return;
                            boolean stop = false;
                            synchronized (qlk) {
                                fails[k]++;
                                if (fails[k] >= 16) {
                                    fatal[0] = true;
                                    fatalMsg[0] = "下载中断，已下的部分会保留，可再点继续";
                                    stop = true;
                                } else {
                                    pend.add(Integer.valueOf(k));
                                    waiting[0]++;
                                }
                                qlk.notifyAll();
                            }
                            if (stop) return;
                            try { Thread.sleep(Math.min(4000, 600L * fails[k])); } catch (InterruptedException ie) { }
                            synchronized (qlk) { waiting[0]--; qlk.notifyAll(); }
                        }
                    }
                }, "ai-chunk-" + wid);
                ws[w].setDaemon(true);
                ws[w].start();
            }
            final Object pStop = new Object();
            final boolean[] pRun = new boolean[] { true };
            Thread pt = new Thread(new Runnable() {
                public void run() {
                    long lastT = System.currentTimeMillis();
                    long lastG = partProgress(p);
                    while (true) {
                        synchronized (pStop) {
                            if (!pRun[0]) return;
                            try { pStop.wait(500); } catch (InterruptedException ie) { }
                            if (!pRun[0]) return;
                        }
                        long now = System.currentTimeMillis();
                        long got = partProgress(p);
                        double sp = now > lastT ? (got - lastG) * 1000.0 / (now - lastT) : 0;
                        if (sp < 0) sp = 0;
                        lastT = now;
                        lastG = got;
                        dlGot = got;
                        dlSpeed = sp;
                        dlPhase = "download";
                        emitProgress(p.key, "download", got, p.bytes, sp);
                    }
                }
            }, "ai-dl-prog");
            pt.setDaemon(true);
            pt.start();
            for (int w = 0; w < nw; w++) {
                try { ws[w].join(); } catch (InterruptedException ie) { }
            }
            synchronized (pStop) { pRun[0] = false; pStop.notifyAll(); }
            try { pt.join(1500); } catch (InterruptedException ie) { }
        }
        if (dlCancel || dead) return;
        if (fatal[0]) throw new Exception(fatalMsg[0]);
    }

    private static String sha256(File f) throws Exception {
        MessageDigest md = MessageDigest.getInstance("SHA-256");
        InputStream in = new BufferedInputStream(new FileInputStream(f));
        try {
            byte[] buf = new byte[131072];
            int n;
            while ((n = in.read(buf)) > 0) md.update(buf, 0, n);
        } finally {
            try { in.close(); } catch (Throwable t) { }
        }
        byte[] d = md.digest();
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < d.length; i++) sb.append(String.format("%02x", d[i] & 0xff));
        return sb.toString();
    }

    private static void rmRf(File f) {
        if (f == null || !f.exists()) return;
        if (f.isDirectory()) {
            File[] fs = f.listFiles();
            if (fs != null) for (int i = 0; i < fs.length; i++) rmRf(fs[i]);
        }
        try { f.delete(); } catch (Throwable t) { }
    }

    private void downloadRun(Preset p) {
        try {
            root.mkdirs();
            File dst = modelFile(p);
            if (modelOk(p)) {
                finishDl();
                emitSimple("downloaded", p.key, null);
                startServer(p.key);
                return;
            }
            if (dst.isFile()) { try { dst.delete(); } catch (Throwable t) { } } // 不完整或旧文件
            File cd = chunksDir(p);
            dlPhase = "download";
            dlGot = partProgress(p);
            emitProgress(p.key, "download", dlGot, p.bytes, 0);
            parallelDownload(p);
            if (dlCancel || dead) { finishCancel(p.key); return; }
            // 合并分块到临时文件，边合并边删已用分块
            dlPhase = "verify";
            dlGot = p.bytes;
            emitProgress(p.key, "verify", p.bytes, p.bytes, 0);
            File tmp = new File(root, p.file + ".merge");
            try { if (tmp.isFile()) tmp.delete(); } catch (Throwable t) { }
            int nch = (int) ((p.bytes + CHUNK - 1) / CHUNK);
            FileOutputStream out = new FileOutputStream(tmp);
            try {
                byte[] buf = new byte[131072];
                for (int k = 0; k < nch; k++) {
                    if (dlCancel || dead) break;
                    File f = chunkFile(p, k);
                    long want = chunkLen(p.bytes, k);
                    if (!(f.isFile() && f.length() == want)) throw new Exception("下载中断，已下的部分会保留，可再点继续");
                    InputStream in = new BufferedInputStream(new FileInputStream(f));
                    try {
                        int n;
                        while ((n = in.read(buf)) > 0) out.write(buf, 0, n);
                    } finally {
                        try { in.close(); } catch (Throwable t) { }
                    }
                    try { f.delete(); } catch (Throwable t) { }
                }
                out.flush();
            } finally {
                try { out.close(); } catch (Throwable t) { }
            }
            if (dlCancel || dead) {
                try { tmp.delete(); } catch (Throwable t) { }
                finishCancel(p.key);
                return;
            }
            String sha = sha256(tmp);
            if (!p.sha.equalsIgnoreCase(sha)) {
                try { tmp.delete(); } catch (Throwable t) { }
                rmRf(cd);
                throw new Exception("下载的文件校验不通过，已丢弃，请重试");
            }
            if (dst.isFile()) { try { dst.delete(); } catch (Throwable t) { } }
            if (!tmp.renameTo(dst)) throw new Exception("保存模型文件失败");
            rmRf(cd);
            finishDl();
            emitSimple("downloaded", p.key, null);
            startServer(p.key);
        } catch (Exception ex) {
            finishDl();
            emitError(p.key, "download", ex.getMessage() == null ? String.valueOf(ex) : ex.getMessage());
        }
    }

    private void finishDl() {
        synchronized (lk) {
            dlRunning = false;
            dlPack = "";
            dlPhase = "";
            dlSpeed = 0;
        }
    }

    private void finishCancel(String key) {
        finishDl();
        emitSimple("cancelled", key, null);
    }

    // ── 启动 / 停止本机模型 ──
    private File runnerFile() {
        try {
            File dir = new File(ctx.getApplicationInfo().nativeLibraryDir);
            File exe = new File(dir, "libllama-server.so");
            return exe.isFile() ? exe : null;
        } catch (Throwable t) {
            return null;
        }
    }

    private static boolean isAlive(Process p) {
        try { p.exitValue(); return false; } catch (Throwable t) { return true; }
    }

    private static int findPort() {
        ServerSocket s = null;
        try {
            s = new ServerSocket(0, 1, java.net.InetAddress.getByName("127.0.0.1"));
            return s.getLocalPort();
        } catch (Throwable t) {
            return 0;
        } finally {
            try { if (s != null) s.close(); } catch (Throwable t) { }
        }
    }

    private static String tail(File f, int max) {
        try {
            if (!f.isFile()) return "";
            long len = f.length();
            long from = Math.max(0, len - max);
            FileInputStream in = new FileInputStream(f);
            try { in.skip(from); } catch (Throwable t) { }
            byte[] b = new byte[(int) Math.min(max, len)];
            int n = 0;
            while (n < b.length) {
                int r = in.read(b, n, b.length - n);
                if (r < 0) break;
                n += r;
            }
            in.close();
            String s = new String(b, 0, n, "UTF-8").replace('\r', ' ').replace('\n', ' ');
            return s.trim();
        } catch (Throwable t) {
            return "";
        }
    }

    private String fetchModelId(int port, String alias) {
        HttpURLConnection c = null;
        try {
            c = (HttpURLConnection) new URL("http://127.0.0.1:" + port + "/v1/models").openConnection();
            c.setConnectTimeout(1200);
            c.setReadTimeout(1500);
            if (c.getResponseCode() != 200) return "";
            InputStream in = c.getInputStream();
            ByteArrayOutputStream bos = new ByteArrayOutputStream();
            byte[] buf = new byte[4096];
            int n;
            while ((n = in.read(buf)) > 0 && bos.size() < 65536) bos.write(buf, 0, n);
            in.close();
            JSONObject j = new JSONObject(new String(bos.toByteArray(), "UTF-8"));
            JSONArray arr = j.optJSONArray("data");
            if (arr != null && arr.length() > 0) {
                JSONObject o = arr.optJSONObject(0);
                String id = o == null ? "" : o.optString("id", "");
                if (id.length() > 0) return id;
            }
        } catch (Throwable t) {
            // 还没起来
        } finally {
            if (c != null) try { c.disconnect(); } catch (Throwable t) { }
        }
        return "";
    }

    void stopServer(boolean emitStopped) {
        synchronized (srvLock) {
            Process p = proc;
            proc = null;
            srvReady = false;
            srvStarting = false;
            if (p != null) {
                try { p.destroy(); } catch (Throwable t) { }
                try {
                    final Process pp = p;
                    Thread w = new Thread(new Runnable() {
                        public void run() {
                            try { Thread.sleep(1200); } catch (InterruptedException ie) { }
                            try { pp.destroyForcibly(); } catch (Throwable t) { }
                        }
                    });
                    w.setDaemon(true);
                    w.start();
                } catch (Throwable t) { }
            }
            srvPort = 0;
            srvKey = "";
            srvModel = "";
        }
        if (emitStopped) {
            emitSimple("stopped", "", null);
            emit(statusMsg());
        }
    }

    int proxyPort() {
        return (srvReady && proc != null && isAlive(proc)) ? srvPort : 0;
    }

    private void beginUse(final String keyIn) {
        Thread th = new Thread(new Runnable() {
            public void run() {
                String key = keyIn;
                if (key != null && key.length() > 0 && !PRESETS.containsKey(key)) key = DEFAULT;
                startServer(key == null ? "" : key);
            }
        }, "ai-start");
        th.setDaemon(true);
        th.start();
    }

    private void emitReady(String key, String modelId, int lp) {
        try {
            JSONObject o = new JSONObject();
            o.put("el", "llama");
            o.put("act", "ready");
            o.put("key", key);
            o.put("url", baseUrl());
            o.put("model", modelId);
            o.put("port", lp);
            emit(o);
        } catch (Throwable t) { }
    }

    /** key 为空则用上次那档/任意已下载的一档。发送 starting → ready / error。 */
    void startServer(String keyIn) {
        String key = keyIn == null ? "" : keyIn;
        if (key.length() == 0) key = pickKey(null);
        if (key.length() == 0) {
            emitSimple("stopped", "", null);
            return;
        }
        final Preset p = preset(key);
        final Process np;
        final int lp;
        final File logf;
        final String alias;
        synchronized (srvLock) {
            if (dead) return;
            Process old = proc;
            if (old != null && isAlive(old) && srvReady && key.equals(srvKey)) {
                emitReady(srvKey, srvModel, srvPort);
                return;
            }
            // 停掉旧进程（不单独发 stopped）
            Process prev = proc;
            proc = null;
            srvReady = false;
            srvStarting = true;
            srvPort = 0;
            srvKey = "";
            srvModel = "";
            if (prev != null) { try { prev.destroy(); } catch (Throwable t) { } }
            File exe = runnerFile();
            if (exe == null) {
                srvStarting = false;
                emitError(key, "start", "安装包里没有找到离线伴读运行组件。");
                return;
            }
            if (!modelOk(p)) {
                srvStarting = false;
                emitError(key, "start", "这个模型还没有下载完成。");
                return;
            }
            int port0 = findPort();
            if (port0 <= 0) {
                srvStarting = false;
                emitError(key, "start", "找不到空闲端口。");
                return;
            }
            alias = "emendleaf-" + key;
            logf = new File(root, "llama-server.log");
            ArrayList<String> cmd = new ArrayList<String>();
            cmd.add(exe.getAbsolutePath());
            cmd.add("-m"); cmd.add(modelFile(p).getAbsolutePath());
            cmd.add("--host"); cmd.add("127.0.0.1");
            cmd.add("--port"); cmd.add(String.valueOf(port0));
            cmd.add("-c"); cmd.add(String.valueOf(CONTEXT));
            cmd.add("-a"); cmd.add(alias);
            cmd.add("--no-webui");
            if ("small".equals(key) || "strong".equals(key)) {
                cmd.add("-rea"); cmd.add("off");
            }
            ProcessBuilder pb = new ProcessBuilder(cmd);
            pb.directory(root);
            pb.redirectErrorStream(true);
            try { pb.redirectOutput(ProcessBuilder.Redirect.to(logf)); } catch (Throwable t) { }
            try {
                String nd = exe.getParent();
                String oldLp = pb.environment().get("LD_LIBRARY_PATH");
                pb.environment().put("LD_LIBRARY_PATH", oldLp == null || oldLp.length() == 0 ? nd : nd + ":" + oldLp);
            } catch (Throwable t) { }
            try {
                np = pb.start();
            } catch (Throwable t) {
                srvStarting = false;
                emitError(key, "start", "启动失败：" + t);
                return;
            }
            lp = port0;
            proc = np;
            srvPort = lp;
            srvKey = key;
            srvModel = "";
            srvReady = false;
            try {
                JSONObject o = new JSONObject();
                o.put("el", "llama");
                o.put("act", "starting");
                o.put("key", key);
                o.put("pct", 0);
                emit(o);
            } catch (Throwable t) { }
        }
        // 等模型加载完成：不持锁，期间可以响应 stop / status / use 别的档
        long deadline = System.currentTimeMillis() + 150000L;
        String modelId = "";
        while (System.currentTimeMillis() < deadline && !dead) {
            if (proc != np) return; // 已被 stop 或换档
            if (!isAlive(np)) {
                String tl = tail(logf, 260);
                synchronized (srvLock) {
                    if (proc != np) return;
                    proc = null;
                    srvStarting = false;
                    srvKey = "";
                    srvPort = 0;
                    srvModel = "";
                }
                emitError(key, "start", "运行组件退出（代码 " + np.exitValue() + "）" + (tl.length() > 0 ? "：" + tl : ""));
                return;
            }
            modelId = fetchModelId(lp, alias);
            if (modelId.length() > 0) break;
            try { Thread.sleep(350); } catch (InterruptedException ie) { }
        }
        synchronized (srvLock) {
            if (proc != np) return;
            if (modelId.length() == 0) {
                proc = null;
                srvStarting = false;
                srvKey = "";
                srvPort = 0;
                srvModel = "";
                try { np.destroy(); } catch (Throwable t) { }
                emitError(key, "start", "等待本机模型启动超时（150 秒）。");
                return;
            }
            srvModel = modelId;
            srvReady = true;
            srvStarting = false;
        }
        setActive(key);
        emitReady(key, modelId, lp);
    }

    // ── 代理：/__llama/v1/* → 本机 llama-server（只给本壳页面用；校验来源）──
    void proxy(Socket c, InputStream in, String[] lines, String method, String path, String query) {
        try {
            String org = null, ref = null;
            long clen = 0;
            for (int i = 0; i < lines.length; i++) {
                String l = lines[i];
                if (l == null) continue;
                String ll = l.toLowerCase();
                if (ll.startsWith("origin:")) org = l.substring(7).trim();
                else if (ll.startsWith("referer:")) ref = l.substring(8).trim();
                else if (ll.startsWith("content-length:")) {
                    try { clen = Long.parseLong(l.substring(15).trim()); } catch (Throwable t) { }
                }
            }
            String self = "http://127.0.0.1:" + (pagePort > 0 ? pagePort : 38974);
            boolean ok = (org == null || org.equals(self)) && (ref == null || ref.equals(self) || ref.startsWith(self + "/"));
            if (!ok) { writeErr(c, 403, "来源不对"); return; }
            int lp = proxyPort();
            if (lp <= 0) { writeErr(c, 503, "本机模型没有启动"); return; }
            byte[] body = new byte[0];
            if (clen > 0) {
                if (clen > 8L * 1024 * 1024) { writeErr(c, 413, "请求太大"); return; }
                body = new byte[(int) clen];
                int got = 0;
                while (got < body.length) {
                    int n = in.read(body, got, body.length - got);
                    if (n < 0) break;
                    got += n;
                }
                if (got < body.length) { writeErr(c, 400, "请求不完整"); return; }
            }
            String sub = path.substring("/__llama".length());
            if (sub.length() == 0) sub = "/";
            if (query != null && query.length() > 0) sub += "?" + query;
            java.net.Socket s = new java.net.Socket();
            try {
                s.connect(new java.net.InetSocketAddress("127.0.0.1", lp), 5000);
                s.setSoTimeout(480000);
                OutputStream so = s.getOutputStream();
                StringBuilder hd = new StringBuilder();
                hd.append(method).append(' ').append(sub).append(" HTTP/1.1\r\n");
                hd.append("Host: 127.0.0.1:").append(lp).append("\r\n");
                hd.append("Content-Type: application/json\r\n");
                hd.append("Content-Length: ").append(body.length).append("\r\n");
                hd.append("Connection: close\r\n\r\n");
                so.write(hd.toString().getBytes("UTF-8"));
                if (body.length > 0) so.write(body);
                so.flush();
                InputStream si = s.getInputStream();
                OutputStream co = c.getOutputStream();
                byte[] buf = new byte[65536];
                int n;
                while ((n = si.read(buf)) > 0) co.write(buf, 0, n);
                co.flush();
            } finally {
                try { s.close(); } catch (Throwable t) { }
            }
            try { c.close(); } catch (Throwable t) { }
        } catch (Throwable t) {
            try { writeErr(c, 504, "本机模型没有响应"); } catch (Throwable x) { }
        }
    }

    private static void writeErr(Socket c, int code, String why) {
        try {
            byte[] bb = ("{\"error\":{\"message\":\"" + why + "\"}}").getBytes("UTF-8");
            OutputStream out = c.getOutputStream();
            out.write(("HTTP/1.1 " + code + " Error\r\nContent-Type: application/json; charset=utf-8\r\nContent-Length: " + bb.length + "\r\nConnection: close\r\n\r\n").getBytes("UTF-8"));
            out.write(bb);
            out.flush();
            c.close();
        } catch (Throwable t) { }
    }
}
