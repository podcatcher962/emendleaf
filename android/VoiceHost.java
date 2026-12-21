package com.lanlan.emendleaf;

import android.content.Context;
import android.content.res.AssetManager;
import android.util.Base64;

import com.k2fsa.sherpa.onnx.GeneratedAudio;
import com.k2fsa.sherpa.onnx.OfflineTts;
import com.k2fsa.sherpa.onnx.OfflineTtsConfig;
import com.k2fsa.sherpa.onnx.OfflineTtsKittenModelConfig;
import com.k2fsa.sherpa.onnx.OfflineTtsKokoroModelConfig;
import com.k2fsa.sherpa.onnx.OfflineTtsMatchaModelConfig;
import com.k2fsa.sherpa.onnx.OfflineTtsModelConfig;
import com.k2fsa.sherpa.onnx.OfflineTtsPocketModelConfig;
import com.k2fsa.sherpa.onnx.OfflineTtsSupertonicModelConfig;
import com.k2fsa.sherpa.onnx.OfflineTtsVitsModelConfig;
import com.k2fsa.sherpa.onnx.OfflineTtsZipVoiceModelConfig;

import org.json.JSONObject;

import java.io.BufferedInputStream;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.security.MessageDigest;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.zip.ZipEntry;
import java.util.zip.ZipInputStream;

/**
 * 1.3 安卓离线声线包（sherpa-onnx 2.0.4 原生库在 APK lib/arm64-v8a 里，与 Windows 版同属 2.x）。
 *
 * 与 Windows 桌面壳的 voice 协议一致（页面代码不用分平台改）：
 *   页面 -> 壳：{el:'voice', act:'status'|'download'|'use'|'speak'|'stop'|'unload'|'delete'|'cancel', ...}
 *   壳 -> 页面：{el:'voice', act:'status'|'progress'|'downloaded'|'cancelled'|'loading'|'ready'|'error'|'audio', ...}
 * 页面加载完后 MainActivity 注入一小段 shim，把 window.chrome.webview 接到 /__voice 与 /__voice/events。
 *
 * 模型包不打进 APK（三包 122–309 MB），只在用户点「下载」时从 GitHub 最新 Release（releases/latest）的固定三个源
 * （github.com 直连 + gh-proxy.com + gh-proxy.org）拉取，校验 sha256 后解到应用私有目录
 * files/voices/&lt;包名&gt;/；平时不联网。合成在本机做，返回 base64 WAV 给页面播放，不上传任何内容。
 */
final class VoiceHost {
    static final String DEFAULT = "kokoro24hq";
    private static final String REL = "https://github.com/podcatcher962/emendleaf/releases/latest/download/";

    static final class Pack {
        final String id, zip, sha, prefix, main, engine;
        final long bytes;
        final boolean multi;
        final int voices, nfiles;
        final String[] urls;

        Pack(String id, String zip, long bytes, String sha, String prefix, String main,
             String engine, boolean multi, int voices, int nfiles) {
            this.id = id;
            this.zip = zip;
            this.bytes = bytes;
            this.sha = sha;
            this.prefix = prefix;
            this.main = main;
            this.engine = engine;
            this.multi = multi;
            this.voices = voices;
            this.nfiles = nfiles;
            this.urls = new String[] {
                    REL + zip,
                    "https://gh-proxy.com/" + REL + zip,
                    "https://gh-proxy.org/" + REL + zip
            };
        }
    }

    static final Map<String, Pack> PACKS = new LinkedHashMap<String, Pack>();
    static {
        PACKS.put("kokoro24hq", new Pack("kokoro24hq", "Emendleaf-VoicePack-kokoro24hq.zip",
                309035656L, "ba4e7f869eeff3ca97b6d1cecc34e2874340a04f7bc8bbc950fdd633400dbb53",
                "kokoro24hq/", "model.onnx", "kokoro", true, 12, 9));
        PACKS.put("melo44", new Pack("melo44", "Emendleaf-VoicePack-melo44.zip",
                164483519L, "f258765fc7fd2e776f3a1169ffd8d117fedc1f929cad18e12d1c9f2a22722942",
                "melo44/", "model.onnx", "vits", false, 0, 19));
        PACKS.put("matcha16", new Pack("matcha16", "Emendleaf-VoicePack-matcha16.zip",
                122025908L, "3730bebbee5e776d7003860a89c41db697ee7f1d186b50d17fc86bc26331e7a6",
                "matcha16/", "model-steps-3.onnx", "matcha", false, 0, 11));
    }

    private static final class Job {
        int seq;
        String text;
        int sid;
        float speed;
    }

    private final Context ctx;
    private final File root;

    // ── 事件队列（页面轮询按 seq 取）──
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

    // ── 合成状态 ──
    private final Object loadLock = new Object();
    private volatile OfflineTts tts = null;
    private volatile String activePack = "";
    private volatile String wantPack = "";
    private volatile boolean loading = false;
    private volatile String loadingPack = "";
    private final LinkedHashMap<String, String> cache = new LinkedHashMap<String, String>(32, 0.75f, true) {
        @Override
        protected boolean removeEldestEntry(Map.Entry<String, String> eldest) {
            return size() > 96;
        }
    };
    private final Object qLock = new Object();
    private final ArrayList<Job> queue = new ArrayList<Job>();
    private volatile boolean dead = false;
    private final Thread worker;

    VoiceHost(Context ctx) {
        this.ctx = ctx;
        this.root = new File(ctx.getFilesDir(), "voices");
        try { root.mkdirs(); } catch (Throwable t) { }
        worker = new Thread(new Runnable() {
            public void run() { workerLoop(); }
        }, "voice-tts");
        worker.setDaemon(true);
        worker.start();
    }

    void shutdown() {
        dead = true;
        dlCancel = true;
        synchronized (qLock) {
            queue.clear();
            qLock.notifyAll();
        }
    }

    // ── 配置与状态 ──
    private static Pack pack(String pid) {
        if (pid == null) return null;
        return PACKS.get(pid);
    }

    private File modelDir(String pid) {
        return new File(root, pid);
    }

    private File partFile(String pid) {
        return new File(root, pid + ".zip.part");
    }

    private static int countFiles(File d) {
        int n = 0;
        File[] fs = d.listFiles();
        if (fs == null) return 0;
        for (int i = 0; i < fs.length; i++) {
            if (fs[i].isDirectory()) n += countFiles(fs[i]);
            else n++;
        }
        return n;
    }

    private boolean modelOk(Pack p) {
        try {
            File d = modelDir(p.id);
            if (!d.isDirectory()) return false;
            File m = new File(d, p.main);
            if (!m.isFile() || m.length() <= 0) return false;
            return countFiles(d) >= p.nfiles;
        } catch (Throwable t) {
            return false;
        }
    }

    private JSONObject statusMsg() {
        try {
            JSONObject info = new JSONObject();
            info.put("ok", tts != null);
            info.put("loading", loading);
            info.put("runtime", true);
            info.put("pack", activePack == null ? "" : activePack);
            JSONObject packs = new JSONObject();
            for (Pack p : PACKS.values()) {
                JSONObject po = new JSONObject();
                boolean ok = modelOk(p);
                po.put("downloaded", ok);
                po.put("part", ok ? p.bytes : partProgress(p.id, p.bytes));
                po.put("bytes", p.bytes);
                packs.put(p.id, po);
            }
            info.put("packs", packs);
            if (dlRunning && !dlPack.isEmpty()) {
                JSONObject d = new JSONObject();
                d.put("pack", dlPack);
                d.put("phase", dlPhase);
                d.put("got", dlGot);
                d.put("total", dlTotal > 0 ? dlTotal : 1);
                d.put("pct", dlTotal > 0 ? 100.0 * dlGot / dlTotal : 0);
                d.put("speed", dlSpeed);
                info.put("dl", d);
            }
            JSONObject o = new JSONObject();
            o.put("el", "voice");
            o.put("act", "status");
            o.put("info", info);
            return o;
        } catch (Throwable t) {
            return null;
        }
    }

    // ── 事件 ──
    private void emit(JSONObject o) {
        if (o == null) return;
        String s = o.toString();
        synchronized (lk) {
            evMsg.add(s);
            nextSeq++;
            while (evMsg.size() > 400) {
                evMsg.remove(0);
                evFirst++;
            }
        }
    }

    /** 返回 seq 大于 since 的全部事件（JSON 文本）；页面按 seq 追。 */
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

    private void emitSimple(String act, String pid, String msg) {
        try {
            JSONObject o = new JSONObject();
            o.put("el", "voice");
            o.put("act", act);
            o.put("pack", pid == null ? "" : pid);
            if (msg != null) o.put("msg", msg);
            emit(o);
        } catch (Throwable t) { }
    }

    private void emitProgress(Pack p, String phase, long got, long total, double speed) {
        try {
            JSONObject o = new JSONObject();
            o.put("el", "voice");
            o.put("act", "progress");
            o.put("pack", p.id);
            o.put("phase", phase);
            o.put("got", got);
            o.put("total", total > 0 ? total : 1);
            o.put("pct", total > 0 ? Math.min(100.0, 100.0 * got / total) : 0);
            o.put("speed", speed);
            emit(o);
        } catch (Throwable t) { }
    }

    // ── 消息入口（由 MainActivity 在 HTTP 线程调用，必须马上返回）──
    void handle(JSONObject m) {
        String act = m.optString("act", "");
        String pid = m.optString("pack", "");
        if ("status".equals(act)) {
            emit(statusMsg());
        } else if ("download".equals(act)) {
            beginDownload(pid);
        } else if ("cancel".equals(act)) {
            dlCancel = true;
        } else if ("use".equals(act)) {
            beginUse(pid);
        } else if ("speak".equals(act)) {
            enqueueSpeak(m);
        } else if ("stop".equals(act)) {
            synchronized (qLock) { queue.clear(); }
        } else if ("unload".equals(act)) {
            synchronized (qLock) { queue.clear(); }
            dropTts();
            emit(statusMsg());
        } else if ("delete".equals(act)) {
            beginDelete(pid);
        }
    }

    // ── 下载（仅在用户点「下载」时调用；三个固定源里挑最快的，支持断点续传）──
    private void beginDownload(final String pid) {
        final Pack p = pack(pid);
        if (p == null) return;
        synchronized (lk) {
            if (dlRunning) return;
            dlRunning = true;
            dlCancel = false;
            dlPack = p.id;
            dlPhase = "probe";
            dlGot = 0;
            dlTotal = p.bytes;
            dlSpeed = 0;
        }
        emitProgress(p, "probe", 0, p.bytes, 0);
        Thread th = new Thread(new Runnable() {
            public void run() { downloadRun(p); }
        }, "voice-dl");
        th.setDaemon(true);
        th.start();
    }

    private void setPhase(Pack p, String phase, long got) {
        dlPhase = phase;
        dlGot = got;
        dlSpeed = 0;
        emitProgress(p, phase, got, p.bytes, 0);
    }

    /** 给三个源各要 1 KB 测延迟（可达的排前面）；都不可达就按原顺序硬试。 */
    private String[] probeOrder(Pack p) {
        int n = p.urls.length;
        long[] ms = new long[n];
        for (int i = 0; i < n; i++) {
            ms[i] = Long.MAX_VALUE;
            HttpURLConnection c = null;
            long t0 = System.currentTimeMillis();
            try {
                c = (HttpURLConnection) new URL(p.urls[i]).openConnection();
                c.setConnectTimeout(6000);
                c.setReadTimeout(6000);
                c.setInstanceFollowRedirects(true);
                c.setRequestProperty("Range", "bytes=0-1023");
                c.setRequestProperty("User-Agent", "Emendleaf-Android");
                int code = c.getResponseCode();
                if (code != 200 && code != 206) continue;
                InputStream in = c.getInputStream();
                byte[] buf = new byte[1024];
                int got = in.read(buf);
                try { in.close(); } catch (Throwable t) { }
                if (got > 0) ms[i] = System.currentTimeMillis() - t0;
            } catch (Throwable t) {
                // 这个源不通
            } finally {
                if (c != null) try { c.disconnect(); } catch (Throwable t) { }
            }
        }
        String[] out = new String[n];
        boolean[] used = new boolean[n];
        for (int k = 0; k < n; k++) {
            int bi = -1;
            for (int i = 0; i < n; i++) if (!used[i] && (bi < 0 || ms[i] < ms[bi])) bi = i;
            used[bi] = true;
            out[k] = p.urls[bi];
        }
        return out;
    }

    // ── 多连接分块下载 ──
    private static final int DL_CONNS = 6;
    private static final long CHUNK = 4L * 1024 * 1024;

    private File chunksDir(String pid) {
        return new File(root, pid + ".chunks");
    }

    private File chunkFile(String pid, int k) {
        return new File(chunksDir(pid), String.format("%04d.bin", k));
    }

    private File chunkTmp(String pid, int k) {
        return new File(chunksDir(pid), String.format("%04d.tmp", k));
    }

    private static long chunkLen(long total, int k) {
        long st = (long) k * CHUNK;
        long en = Math.min(total, st + CHUNK);
        return en - st;
    }

    /** 已下载进度 = 连续前缀（.zip.part）+ 已完成/下到一半的分块文件。 */
    private long partProgress(String pid, long total) {
        long got = 0;
        try {
            File pf = partFile(pid);
            if (pf.isFile()) got += pf.length();
        } catch (Throwable t) { }
        File[] fs = chunksDir(pid).listFiles();
        if (fs != null) {
            for (int i = 0; i < fs.length; i++) {
                String n = fs[i].getName();
                if (n.endsWith(".bin") || n.endsWith(".tmp")) got += fs[i].length();
            }
        }
        return Math.min(total, got);
    }

    /** 下一次该从哪个源下第 k 块、第 attempt 次尝试：轮着用三个源。 */
    private static String pickUrl(String[] urls, int k, int attempt) {
        int n = urls.length;
        int i = (k + attempt) % n;
        if (i < 0) i += n;
        return urls[i];
    }

    /**
     * 下第 k 块到 000k.tmp（可续），下满就改名 000k.bin 返回 true。
     * 12 秒内没拿到 32 KB 就当这个源太慢，放弃本次（保留已下部分，换个源再来）。
     */
    private boolean fetchChunk(Pack p, String[] order, int k) {
        File tmp = chunkTmp(p.id, k);
        File dst = chunkFile(p.id, k);
        long start = (long) k * CHUNK;
        long want = chunkLen(p.bytes, k);
        long end = start + want - 1;
        for (int attempt = 0; attempt < 16 && !dlCancel; attempt++) {
            long have = tmp.isFile() ? tmp.length() : 0;
            if (have > want) { try { tmp.delete(); } catch (Throwable t) { } have = 0; }
            if (have == want) {
                try { dst.delete(); } catch (Throwable t) { }
                if (tmp.renameTo(dst)) return true;
                try { tmp.delete(); } catch (Throwable t) { }
                have = 0;
            }
            String url = pickUrl(order, k, 0);
            if (attempt > 0) url = pickUrl(order, k, attempt);
            HttpURLConnection c = null;
            FileOutputStream fo = null;
            try {
                c = (HttpURLConnection) new URL(url).openConnection();
                c.setConnectTimeout(10000);
                c.setReadTimeout(12000);
                c.setInstanceFollowRedirects(true);
                c.setRequestProperty("Range", "bytes=" + (start + have) + "-" + end);
                c.setRequestProperty("User-Agent", "Emendleaf-Android");
                int code = c.getResponseCode();
                if (code == 200 && start + have == 0) {
                    // 服务端没按 Range 回，只接受整包从头下（第一块时）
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
                    if (dlCancel) break;
                    fo.write(buf, 0, n);
                    have += n;
                    if (have >= want) break;
                    long el = System.currentTimeMillis() - t0;
                    if (el >= 12000 && (have - base) < 32768) { tooSlow = true; break; }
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
                // 连接提前断了：留着 tmp，下一轮接着下
            } catch (Throwable t) {
                // 超时 / 断流：留着已下部分
            } finally {
                if (fo != null) try { fo.close(); } catch (Throwable t) { }
                if (c != null) try { c.disconnect(); } catch (Throwable t) { }
            }
        }
        return false;
    }

    /** 把还没下的分块用 DL_CONNS 个线程并行下完，再按顺序接到 .zip.part 后面。 */
    private void parallelDownload(Pack p, File part, long have, String[] order) throws Exception {
        // 对齐到 CHUNK 边界：把前缀末尾不满一块的部分截掉（最多 4 MB），分块网格才对得上
        long aligned = (have / CHUNK) * CHUNK;
        if (aligned != have) {
            java.io.RandomAccessFile raf = new java.io.RandomAccessFile(part, "rw");
            try { raf.setLength(aligned); } finally { try { raf.close(); } catch (Throwable t) { } }
            have = aligned;
        }
        File cd = chunksDir(p.id);
        if (!cd.isDirectory() && !cd.mkdirs()) throw new Exception("无法创建下载临时目录");
        int nch = (int) ((p.bytes + CHUNK - 1) / CHUNK);
        final int first = (int) (have / CHUNK);
        final Object qlk = new Object();
        final ArrayList<Integer> pend = new ArrayList<Integer>();
        final int[] fails = new int[nch];
        for (int k = first; k < nch; k++) {
            File f = chunkFile(p.id, k);
            long want = chunkLen(p.bytes, k);
            if (f.isFile() && f.length() == want) continue; // 上次已下好的块
            pend.add(Integer.valueOf(k));
        }
        final boolean[] empty = new boolean[] { pend.isEmpty() };
        final int[] waiting = new int[] { 0 };
        final boolean[] fatal = new boolean[] { false };
        final String[] fatalMsg = new String[] { "" };
        if (!pend.isEmpty()) {
            int nw = Math.min(DL_CONNS, pend.size());
            Thread[] ws = new Thread[nw];
            for (int w = 0; w < nw; w++) {
                final int wid = w;
                ws[w] = new Thread(new Runnable() {
                    public void run() {
                        while (!dlCancel) {
                            int k;
                            synchronized (qlk) {
                                while (pend.isEmpty() && waiting[0] > 0 && !fatal[0] && !dlCancel) {
                                    try { qlk.wait(500); } catch (InterruptedException ie) { }
                                }
                                if (fatal[0] || dlCancel) return;
                                if (pend.isEmpty()) return;
                                k = pend.remove(0);
                            }
                            boolean ok = fetchChunk(p, order, k);
                            if (ok) {
                                synchronized (qlk) { qlk.notifyAll(); }
                                continue;
                            }
                            if (dlCancel) return;
                            boolean stop = false;
                            synchronized (qlk) {
                                fails[k]++;
                                if (fails[k] >= 24) {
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
                            try { Thread.sleep(Math.min(4000, 600 * fails[k])); } catch (InterruptedException ie) { }
                            synchronized (qlk) { waiting[0]--; qlk.notifyAll(); }
                        }
                    }
                }, "voice-chunk-" + wid);
                ws[w].setDaemon(true);
                ws[w].start();
            }
            // 进度播报线程：每 500 ms 按磁盘上实际字节数报一次
            final Object pStop = new Object();
            final boolean[] pRun = new boolean[] { true };
            Thread pt = new Thread(new Runnable() {
                public void run() {
                    long lastT = System.currentTimeMillis();
                    long lastG = partProgress(p.id, p.bytes);
                    while (true) {
                        synchronized (pStop) {
                            if (!pRun[0]) return;
                            try { pStop.wait(500); } catch (InterruptedException ie) { }
                            if (!pRun[0]) return;
                        }
                        long now = System.currentTimeMillis();
                        long got = partProgress(p.id, p.bytes);
                        double sp = now > lastT ? (got - lastG) * 1000.0 / (now - lastT) : 0;
                        if (sp < 0) sp = 0;
                        lastT = now;
                        lastG = got;
                        dlGot = got;
                        dlSpeed = sp;
                        emitProgress(p, "download", got, p.bytes, sp);
                    }
                }
            }, "voice-dl-prog");
            pt.setDaemon(true);
            pt.start();
            for (int w = 0; w < nw; w++) {
                try { ws[w].join(); } catch (InterruptedException ie) { }
            }
            synchronized (pStop) { pRun[0] = false; pStop.notifyAll(); }
            try { pt.join(1500); } catch (InterruptedException ie) { }
        }
        if (dlCancel) return;
        if (fatal[0]) throw new Exception(fatalMsg[0]);
        // 所有块到齐后按顺序接到 .zip.part 后面，接一块删一块
        for (int k = first; k < nch; k++) {
            if (dlCancel) return;
            File f = chunkFile(p.id, k);
            long want = chunkLen(p.bytes, k);
            if (!(f.isFile() && f.length() == want)) throw new Exception("下载中断，已下的部分会保留，可再点继续");
            InputStream in = new BufferedInputStream(new FileInputStream(f));
            FileOutputStream out = new FileOutputStream(part, true);
            try {
                byte[] buf = new byte[65536];
                int n;
                while ((n = in.read(buf)) > 0) out.write(buf, 0, n);
                out.flush();
            } finally {
                try { out.close(); } catch (Throwable t) { }
                try { in.close(); } catch (Throwable t) { }
            }
            try { f.delete(); } catch (Throwable t) { }
            dlGot = part.length();
            emitProgress(p, "download", dlGot, p.bytes, dlSpeed);
        }
        rmRf(cd);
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

    private void finishCancel(Pack p) {
        synchronized (lk) {
            dlRunning = false;
            dlPack = "";
            dlPhase = "";
            dlSpeed = 0;
        }
        try {
            JSONObject o = new JSONObject();
            o.put("el", "voice");
            o.put("act", "cancelled");
            o.put("pack", p.id);
            emit(o);
        } catch (Throwable t) { }
    }

    private void downloadRun(Pack p) {
        File tmp = new File(root, p.id + ".unpack");
        try {
            root.mkdirs();
            File part = partFile(p.id);
            long have = part.isFile() ? part.length() : 0;
            if (have > p.bytes) { part.delete(); rmRf(chunksDir(p.id)); have = 0; }
            if (have < p.bytes) {
                String[] order = probeOrder(p);
                if (dlCancel) { finishCancel(p); return; }
                setPhase(p, "download", partProgress(p.id, p.bytes));
                parallelDownload(p, part, have, order);
                if (dlCancel) { finishCancel(p); return; }
                have = part.isFile() ? part.length() : 0;
                if (have < p.bytes) throw new Exception("下载中断，已下的部分会保留，可再点继续");
            }
            setPhase(p, "verify", p.bytes);
            if (dlCancel) { finishCancel(p); return; }
            String sha = sha256(part);
            if (!p.sha.equalsIgnoreCase(sha)) {
                try { part.delete(); } catch (Throwable t) { }
                rmRf(chunksDir(p.id));
                throw new Exception("下载的文件校验不通过，已丢弃，请重试");
            }
            setPhase(p, "unpack", p.bytes);
            rmRf(tmp);
            tmp.mkdirs();
            unpack(part, p, tmp);
            if (dlCancel) { rmRf(tmp); finishCancel(p); return; }
            File dest = modelDir(p.id);
            rmRf(dest);
            if (!tmp.renameTo(dest)) throw new Exception("解压目录改名失败");
            try { part.delete(); } catch (Throwable t) { }
            if (!modelOk(p)) throw new Exception("解压不完整，请重试");
            synchronized (lk) {
                dlRunning = false;
                dlPack = "";
                dlPhase = "";
                dlSpeed = 0;
            }
            JSONObject o = new JSONObject();
            o.put("el", "voice");
            o.put("act", "downloaded");
            o.put("ok", true);
            o.put("pack", p.id);
            emit(o);
        } catch (Throwable ex) {
            if (dlCancel) {
                rmRf(tmp);
                finishCancel(p);
                return;
            }
            synchronized (lk) {
                dlRunning = false;
                dlPack = "";
                dlPhase = "";
                dlSpeed = 0;
            }
            String msg = ex.getMessage() == null ? String.valueOf(ex) : ex.getMessage();
            JSONObject o = new JSONObject();
            try {
                o.put("el", "voice");
                o.put("act", "downloaded");
                o.put("ok", false);
                o.put("pack", p.id);
                o.put("msg", msg);
            } catch (Throwable t) { }
            emit(o);
        }
    }

    /** 解压 zip：只认 prefix/ 下的文件，剥掉前缀；拒绝 .. 与反斜杠。 */
    private void unpack(File zip, Pack p, File dest) throws Exception {
        ZipInputStream zin = new ZipInputStream(new BufferedInputStream(new FileInputStream(zip)));
        byte[] buf = new byte[65536];
        int files = 0;
        try {
            ZipEntry e;
            while ((e = zin.getNextEntry()) != null) {
                if (dlCancel) return;
                String nm = e.getName();
                if (e.isDirectory()) continue;
                if (nm.indexOf('\\') >= 0) continue;
                if (!nm.startsWith(p.prefix)) continue;
                String rel = nm.substring(p.prefix.length());
                if (rel.isEmpty() || rel.startsWith("/") || rel.contains("..")) continue;
                File fo = new File(dest, rel);
                File parent = fo.getParentFile();
                if (parent != null && !parent.exists()) parent.mkdirs();
                FileOutputStream os = new FileOutputStream(fo);
                try {
                    int n;
                    while ((n = zin.read(buf)) > 0) os.write(buf, 0, n);
                    os.flush();
                } finally {
                    try { os.close(); } catch (Throwable t) { }
                }
                files++;
                zin.closeEntry();
            }
        } finally {
            try { zin.close(); } catch (Throwable t) { }
        }
        if (files < p.nfiles) throw new Exception("压缩包内容不对（文件数不符）");
    }

    // ── 载入模型 ──
    private void beginUse(final String pid) {
        final Pack p = pack(pid);
        if (p == null) { emitSimple("error", pid, "unknown voice pack"); return; }
        if (!modelOk(p)) { emitSimple("error", p.id, "voice pack not downloaded"); return; }
        wantPack = p.id;
        loading = true;
        loadingPack = p.id;
        emitSimple("loading", p.id, null);
        Thread th = new Thread(new Runnable() {
            public void run() {
                try {
                    loadEngine(p);
                    loading = false;
                    loadingPack = "";
                    emitSimple("ready", p.id, null);
                } catch (Throwable ex) {
                    loading = false;
                    loadingPack = "";
                    String msg = ex.getMessage() == null ? String.valueOf(ex) : ex.getMessage();
                    emitSimple("error", p.id, msg);
                }
            }
        }, "voice-load");
        th.setDaemon(true);
        th.start();
    }

    private void dropTts() {
        synchronized (loadLock) {
            OfflineTts old = tts;
            tts = null;
            activePack = "";
            if (old != null) {
                try { old.release(); } catch (Throwable t) { }
            }
        }
    }

    private static String fp(File d, String name) {
        return new File(d, name).getAbsolutePath();
    }

    private void loadEngine(Pack p) throws Exception {
        synchronized (loadLock) {
            if (tts != null && p.id.equals(activePack)) return;
            OfflineTts old = tts;
            tts = null;
            activePack = "";
            if (old != null) {
                try { old.release(); } catch (Throwable t) { }
            }
            File d = modelDir(p.id);
            String rules;
            OfflineTtsModelConfig mc;
            if ("kokoro".equals(p.engine)) {
                rules = fp(d, "date-zh.fst") + "," + fp(d, "number-zh.fst");
                OfflineTtsKokoroModelConfig kc = new OfflineTtsKokoroModelConfig(
                        fp(d, "model.onnx"), fp(d, "voices.bin"), fp(d, "tokens.txt"), "",
                        fp(d, "lexicon-us-en.txt") + "," + fp(d, "lexicon-zh.txt"), "", "", 1.0f);
                mc = new OfflineTtsModelConfig(new OfflineTtsVitsModelConfig(), new OfflineTtsMatchaModelConfig(),
                        kc, new OfflineTtsZipVoiceModelConfig(), new OfflineTtsKittenModelConfig(),
                        new OfflineTtsPocketModelConfig(), new OfflineTtsSupertonicModelConfig(),
                        2, false, "cpu");
            } else if ("matcha".equals(p.engine)) {
                rules = fp(d, "english_tn.fst") + "," + fp(d, "phone-zh.fst") + ","
                        + fp(d, "date-zh.fst") + "," + fp(d, "number-zh.fst");
                OfflineTtsMatchaModelConfig mct = new OfflineTtsMatchaModelConfig(
                        fp(d, "model-steps-3.onnx"), fp(d, "vocos-16khz-univ.onnx"),
                        fp(d, "lexicon.txt") + "," + fp(d, "lexicon-en-us.txt"),
                        fp(d, "tokens.txt"), "", "", 1.0f, 1.0f);
                mc = new OfflineTtsModelConfig(new OfflineTtsVitsModelConfig(), mct,
                        new OfflineTtsKokoroModelConfig(), new OfflineTtsZipVoiceModelConfig(),
                        new OfflineTtsKittenModelConfig(), new OfflineTtsPocketModelConfig(),
                        new OfflineTtsSupertonicModelConfig(), 2, false, "cpu");
            } else {
                rules = fp(d, "date.fst") + "," + fp(d, "phone.fst") + "," + fp(d, "number.fst") + ","
                        + fp(d, "new_heteronym.fst");
                OfflineTtsVitsModelConfig vc = new OfflineTtsVitsModelConfig(
                        fp(d, "model.onnx"), fp(d, "lexicon.txt"), fp(d, "tokens.txt"), "",
                        fp(d, "dict"), 0.667f, 0.8f, 1.0f);
                mc = new OfflineTtsModelConfig(vc, new OfflineTtsMatchaModelConfig(),
                        new OfflineTtsKokoroModelConfig(), new OfflineTtsZipVoiceModelConfig(),
                        new OfflineTtsKittenModelConfig(), new OfflineTtsPocketModelConfig(),
                        new OfflineTtsSupertonicModelConfig(), 2, false, "cpu");
            }
            OfflineTtsConfig cfg = new OfflineTtsConfig(mc, rules, "", 1, 0.2f);
            // 传 null：模型文件都在应用私有目录的绝对路径上（assetManager 非 null 时会把路径当包内资产读）
            OfflineTts t = new OfflineTts((AssetManager) null, cfg);
            if (t.sampleRate() <= 0) {
                try { t.release(); } catch (Throwable x) { }
                throw new Exception("模型加载失败（sampleRate<=0）");
            }
            tts = t;
            activePack = p.id;
        }
    }

    // ── 合成 ──
    private void enqueueSpeak(JSONObject m) {
        String text = m.optString("text", "").trim();
        if (text.length() == 0) return;
        if (text.length() > 400) text = text.substring(0, 400);
        Job j = new Job();
        j.seq = m.optInt("seq", 0);
        j.text = text;
        j.sid = m.optInt("sid", 0);
        double sp = m.optDouble("speed", 1.0);
        if (!(sp >= 0.5 && sp <= 2.0)) sp = 1.0;
        j.speed = (float) sp;
        synchronized (qLock) {
            queue.add(j);
            qLock.notifyAll();
        }
    }

    private void workerLoop() {
        while (!dead) {
            Job j = null;
            synchronized (qLock) {
                while (!dead && queue.isEmpty()) {
                    try { qLock.wait(500); } catch (InterruptedException ie) { }
                }
                if (dead) return;
                if (!queue.isEmpty()) j = queue.remove(0);
            }
            if (j != null) runJob(j);
        }
    }

    private void runJob(Job j) {
        String err = null;
        String b64 = null;
        String used = "";
        try {
            String pid = wantPack;
            if (pid == null || pid.length() == 0) pid = activePack;
            if (pid == null || pid.length() == 0) pid = DEFAULT;
            Pack p = pack(pid);
            if (p == null) throw new Exception("unknown voice pack");
            if (tts == null || !p.id.equals(activePack)) {
                loading = true;
                loadingPack = p.id;
                emitSimple("loading", p.id, null);
                loadEngine(p);
                loading = false;
                loadingPack = "";
            }
            used = p.id;
            b64 = synth(p, j.text, j.sid, j.speed);
        } catch (Throwable ex) {
            err = ex.getMessage() == null ? String.valueOf(ex) : ex.getMessage();
            try {
                loading = false;
                loadingPack = "";
            } catch (Throwable t) { }
        }
        try {
            JSONObject o = new JSONObject();
            o.put("el", "voice");
            o.put("act", "audio");
            o.put("seq", j.seq);
            o.put("sid", j.sid);
            o.put("pack", used);
            if (err != null) o.put("err", err);
            else o.put("b64", b64);
            emit(o);
        } catch (Throwable t) { }
    }

    private static String cleanText(String text, String eng) {
        String t = text == null ? "" : text;
        char[] drop = {'\u201c', '\u201d', '\u2018', '\u2019', '\u300c', '\u300d', '\u300e', '\u300f', '"'};
        for (int i = 0; i < drop.length; i++) t = t.replace(String.valueOf(drop[i]), "");
        if (!"kokoro".equals(eng)) t = t.replace('\uff1a', '\uff0c');
        return t.length() == 0 ? (text == null ? "" : text) : t;
    }

    private String synth(Pack p, String text, int sid, float speed) throws Exception {
        int s = sid;
        if (p.multi && p.voices > 0) {
            if (s < 0) s = 0;
            if (s > p.voices) s = p.voices;
        } else {
            s = 0;
        }
        String key = p.id + ":" + s + ":" + Math.round(speed * 100f) + ":" + text;
        synchronized (cache) {
            String hit = cache.get(key);
            if (hit != null) return hit;
        }
        OfflineTts t = tts;
        if (t == null) throw new Exception("未载入声线模型");
        String txt = cleanText(text, p.engine);
        GeneratedAudio au = t.generate(txt, s, speed);
        if (au == null) throw new Exception("合成失败");
        float[] samples = au.getSamples();
        if (samples == null || samples.length == 0) throw new Exception("这句没有合成出声音");
        int sr = au.getSampleRate();
        if (sr <= 0) sr = 24000;
        String b64 = wavB64(samples, sr);
        synchronized (cache) { cache.put(key, b64); }
        return b64;
    }

    private static void wInt(ByteArrayOutputStream bo, int v) {
        bo.write(v & 0xff);
        bo.write((v >> 8) & 0xff);
        bo.write((v >> 16) & 0xff);
        bo.write((v >> 24) & 0xff);
    }

    private static void wShort(ByteArrayOutputStream bo, int v) {
        bo.write(v & 0xff);
        bo.write((v >> 8) & 0xff);
    }

    private static void wStr(ByteArrayOutputStream bo, String s) {
        for (int i = 0; i < s.length(); i++) bo.write(s.charAt(i) & 0xff);
    }

    /** float 样本 -> 16 位单声道 WAV -> base64；峰值归一到 0.8（增益上限 6 倍），与 Windows 版一致。 */
    private static String wavB64(float[] samples, int sr) {
        int n = samples == null ? 0 : Math.min(samples.length, sr * 120);
        float pk = 0f;
        for (int i = 0; i < n; i++) {
            float ax = samples[i] >= 0 ? samples[i] : -samples[i];
            if (ax > pk) pk = ax;
        }
        double g = pk > 1e-6f ? Math.min(6.0, 0.8 / pk) : 1.0;
        ByteArrayOutputStream bo = new ByteArrayOutputStream(44 + n * 2);
        wStr(bo, "RIFF");
        wInt(bo, 36 + n * 2);
        wStr(bo, "WAVE");
        wStr(bo, "fmt ");
        wInt(bo, 16);
        wShort(bo, 1);
        wShort(bo, 1);
        wInt(bo, sr);
        wInt(bo, sr * 2);
        wShort(bo, 2);
        wShort(bo, 16);
        wStr(bo, "data");
        wInt(bo, n * 2);
        for (int i = 0; i < n; i++) {
            double v = samples[i] * g * 32767.0;
            int iv = (int) v;
            if (iv > 32767) iv = 32767;
            else if (iv < -32768) iv = -32768;
            bo.write(iv & 0xff);
            bo.write((iv >> 8) & 0xff);
        }
        return Base64.encodeToString(bo.toByteArray(), Base64.NO_WRAP);
    }

    private void beginDelete(final String pidIn) {
        String target = pidIn;
        if (pack(target) == null) target = activePack;
        final Pack p = pack(target);
        if (p == null) { emit(statusMsg()); return; }
        Thread th = new Thread(new Runnable() {
            public void run() {
                if (p.id.equals(activePack) || tts != null && p.id.equals(wantPack)) {
                    dropTts();
                }
                rmRf(modelDir(p.id));
                try { partFile(p.id).delete(); } catch (Throwable t) { }
                rmRf(chunksDir(p.id));
                rmRf(new File(root, p.id + ".unpack"));
                emit(statusMsg());
            }
        }, "voice-del");
        th.setDaemon(true);
        th.start();
    }
}
