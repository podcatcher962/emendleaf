package com.lanlan.emendleaf;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.view.KeyEvent;
import android.view.View;
import android.webkit.PermissionRequest;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.io.PrintWriter;
import java.io.StringWriter;
import java.net.InetAddress;
import java.net.ServerSocket;
import java.net.Socket;
import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

/**
 * Emendleaf 安卓壳：单文件页面内嵌在 assets/index.html，启动时在 127.0.0.1 起一个
 * 只读的小 HTTP 服务，页面从 http://127.0.0.1:38974/index.html 进来。
 *
 * 为什么走回环 http 而不是 file://：
 *   1. IndexedDB / localStorage 需要一个正经来源；file:// 来源不稳定，
 *      书架和阅读进度可能存不住，或每次启动变一份。
 *   2. 来源固定 = 端口固定（38974），数据才一直落在同一份存储里。
 *   服务只 bind 127.0.0.1，页面本身不发任何外网请求。
 *
 * 写文件只有一个口：POST /__save（导出 txt / epub / md）。四道门：
 *   a. 必须 POST；b. 必须带本次启动随机生成的令牌（只注入给内嵌页面）；
 *   c. 若有 Origin 必须是本机来源；d. 文件名净化 + 后缀白名单，只落「下载/Emendleaf」。
 * 不用 addJavascriptInterface（不留 JS 桥攻击面）。
 */
public class MainActivity extends Activity {
    private static final int PORT = 38974;
    private static final int REQ_FILE = 4001;
    private static final long MAX_SAVE = 120L * 1024 * 1024;
    /** 只允许导出这几种后缀；其余（apk / html / dex …）一律拒。 */
    private static final String DOC_EXT = "|epub|txt|md|json|csv|";
    private static final String ALBUM = "Emendleaf";

    private static final Map<String, String> MIME = new HashMap<String, String>();
    static {
        MIME.put("html", "text/html; charset=utf-8");
        MIME.put("htm", "text/html; charset=utf-8");
        MIME.put("js", "application/javascript; charset=utf-8");
        MIME.put("css", "text/css; charset=utf-8");
        MIME.put("json", "application/json; charset=utf-8");
        MIME.put("svg", "image/svg+xml");
        MIME.put("png", "image/png");
        MIME.put("jpg", "image/jpeg");
        MIME.put("ico", "image/x-icon");
        MIME.put("txt", "text/plain; charset=utf-8");
    }

    private WebView web;
    private ServerSocket server;
    private int port = 0;
    private volatile boolean fellBack = false;
    private volatile boolean pageOk = false;
    private volatile boolean mainErr = false;
    private String saveToken = null;
    private ValueCallback<Uri[]> filePathCallback;
    private boolean finishing = false;
    private volatile boolean volKeys = false;   // 音量键是否交给页面翻页（页面 /__vol 开关控制，默认关）

    @Override
    protected void onCreate(Bundle b) {
        try {
            super.onCreate(b);
            String prev = readLastCrash();
            if (prev != null) {
                showText("上一次运行出错了（点屏幕清掉，再进一次）\n\n" + prev, true);
                return;
            }
            init();
        } catch (Throwable t) {
            try {
                saveCrash(t);
                showText("启动失败\n\n" + trace(t), false);
            } catch (Throwable x) { }
        }
    }

    private void init() {
        Thread.setDefaultUncaughtExceptionHandler(new Thread.UncaughtExceptionHandler() {
            @Override
            public void uncaughtException(Thread t, Throwable e) {
                saveCrash(e);
                android.os.Process.killProcess(android.os.Process.myPid());
            }
        });

        saveToken = UUID.randomUUID().toString().replace("-", "")
                + Long.toHexString(System.nanoTime());

        // 只有 debuggable 的调试包（build_apk.py --debug）才开 WebView 远程调试；正式包恒关。
        if ((getApplicationInfo().flags & android.content.pm.ApplicationInfo.FLAG_DEBUGGABLE) != 0) {
            try { WebView.setWebContentsDebuggingEnabled(true); } catch (Throwable t) { }
        }
        web = new WebView(this);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        // 兜底走 file:///android_asset/index.html 时也要能读 assets 与用 localStorage
        s.setAllowFileAccess(true);
        s.setAllowContentAccess(true);
        s.setAllowUniversalAccessFromFileURLs(true);
        s.setLoadWithOverviewMode(true);
        s.setUseWideViewPort(false);
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        s.setCacheMode(WebSettings.LOAD_NO_CACHE);
        s.setTextZoom(100);
        web.setBackgroundColor(0xFFF6F4EE);

        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onPermissionRequest(final PermissionRequest r) {
                // 页面里没有任何设备权限需求（getUserMedia / 定位 / 通知 都是 0 处）
                try { r.deny(); } catch (Throwable t) { }
            }

            /** <input type=file> 不接这个回调的话，点了完全没反应（导入书籍用）。 */
            @Override
            public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb,
                                             FileChooserParams params) {
                try {
                    if (filePathCallback != null) filePathCallback.onReceiveValue(null);
                    filePathCallback = cb;
                    Intent i = new Intent(Intent.ACTION_GET_CONTENT);
                    i.addCategory(Intent.CATEGORY_OPENABLE);
                    i.setType("*/*");
                    // 1.1：PDF（扫描版可本机 OCR）、DOCX、HTML、MOBI/AZW3 也列上——此前白名单太窄，
                    // 系统文件选择器把 PDF 显示成灰色不可选；epub / zip 在国产系统里常被判成
                    // octet-stream / zip，一并列上；rar / 7z 也列上：能选中，页面会明确提示「暂不支持」；图片不列
                    i.putExtra(Intent.EXTRA_MIME_TYPES, new String[] {
                            "text/plain", "text/markdown", "text/html", "application/xhtml+xml",
                            "application/epub+zip", "application/pdf", "application/x-pdf",
                            "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
                            "application/x-mobipocket-ebook", "application/vnd.amazon.ebook",
                            "application/x-mobi8-ebook", "application/octet-stream",
                            "application/zip", "application/x-zip-compressed",
                            "application/x-rar-compressed", "application/vnd.rar",
                            "application/x-7z-compressed"
                    });
                    boolean many = params != null
                            && params.getMode() == FileChooserParams.MODE_OPEN_MULTIPLE;
                    i.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, many);
                    startActivityForResult(Intent.createChooser(i, "选书"), REQ_FILE);
                    return true;
                } catch (Throwable t) {
                    filePathCallback = null;
                    return false;
                }
            }
        });

        web.setWebViewClient(new WebViewClient() {
            @Override
            public void onPageFinished(WebView v, String url) {
                if (!mainErr) pageOk = true;
                if (url != null && (url.startsWith("http://127.0.0.1:") || url.startsWith("file:"))) {
                    injectSaveHook();
                }
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                String h = u.getHost();
                String p = u.getScheme();
                if (h != null && (h.equals("127.0.0.1") || h.equals("localhost"))) return false;
                if ("file".equals(p)) return false;
                if ("http".equals(p) || "https".equals(p)) {
                    // 页面里若出现站外链接（如「更多」里的帮助页），交给系统浏览器
                    try { startActivity(new Intent(Intent.ACTION_VIEW, u)); }
                    catch (Exception e) { }
                    return true;
                }
                return true;
            }

            @Override
            public void onReceivedError(WebView v, WebResourceRequest r,
                                        android.webkit.WebResourceError e) {
                if (r != null && r.isForMainFrame() && !fellBack) {
                    String u = String.valueOf(r.getUrl());
                    mainErr = true;
                    if (u.startsWith("http://127.0.0.1")) {
                        fellBack = true;
                        mainErr = false;
                        v.loadUrl("file:///android_asset/index.html");
                    }
                }
            }
        });

        setContentView(web);

        // bind 必须在后台线程：主线程上做网络 bind 会 NetworkOnMainThreadException
        new Thread(new Runnable() {
            public void run() {
                bindServer();
                final int p = port;
                runOnUiThread(new Runnable() {
                    public void run() {
                        if (p > 0) {
                            web.loadUrl("http://127.0.0.1:" + p + "/index.html");
                            web.postDelayed(new Runnable() {
                                public void run() {
                                    if (!pageOk && !fellBack) {
                                        fellBack = true;
                                        mainErr = false;
                                        web.loadUrl("file:///android_asset/index.html");
                                    }
                                }
                            }, 8000);
                        } else {
                            fellBack = true;
                            mainErr = false;
                            web.loadUrl("file:///android_asset/index.html");
                        }
                    }
                });
            }
        }).start();
    }

    // ── 导出落盘：把页面里的 blob <a download> 接过来存到「下载/Emendleaf」 ──
    //  Android WebView 不会自己下载 blob: 链接，setDownloadListener 也不会被调用。
    //  所以注入一小段脚本：只在「href 是 blob: 且带 download 属性」时拦下来，
    //  fetch 出字节 POST 给本地服务；其它点击原样放行。
    private void injectSaveHook() {
        if (saveToken == null) return;
        String js =
            "(function(){"
          + "if(window.__elSaveHook)return;"
          + "if(location.protocol!=='http:')return;"
          + "window.__elSaveHook=1;"
          + "var TK='" + saveToken + "';"
          + "var orig=HTMLAnchorElement.prototype.click;"
          + "function say(m,ms){try{"
          + "var d=document.getElementById('__elNatToast');"
          + "if(!d){d=document.createElement('div');d.id='__elNatToast';"
          + "d.style.cssText='position:fixed;left:50%;bottom:28px;transform:translateX(-50%);"
          + "max-width:86%;padding:10px 16px;border-radius:12px;background:rgba(24,24,24,.9);"
          + "color:#fff;font:13.5px/1.5 -apple-system,\"Microsoft YaHei\",sans-serif;"
          + "z-index:99999;text-align:center;pointer-events:none;box-shadow:0 4px 18px rgba(0,0,0,.25)';"
          + "document.body.appendChild(d);}"
          + "d.textContent=m;d.style.display='block';"
          + "clearTimeout(window.__elNatT);"
          + "window.__elNatT=setTimeout(function(){d.style.display='none';},ms||3600);"
          + "}catch(e){}}"
          + "function push(el,h,nm){"
          + "say('正在存到手机……',20000);"
          + "fetch(h).then(function(r){return r.blob();}).then(function(b){"
          + "return fetch('/__save?token='+TK+'&name='+encodeURIComponent(nm),"
          + "{method:'POST',body:b,headers:{'Content-Type':'application/octet-stream'}});"
          + "}).then(function(r){return r.text().then(function(s){return {t:s||'',st:r.status};});})"
          + ".then(function(o){"
          + "if(o.t.indexOf('ok:')===0){say('已存到手机：'+o.t.slice(3)+nm+'（文件管理器「下载」里能看到）',4600);}"
          + "else{say('没存成（'+o.st+' '+o.t+'）',4600);}"
          + "}).catch(function(e){say('没存成：'+((e&&e.message)||e),4600);});"
          + "}"
          + "HTMLAnchorElement.prototype.click=function(){"
          + "try{var h=this.href||'';var nm=this.getAttribute('download');"
          + "if(nm&&h.indexOf('blob:')===0){push(this,h,nm);return;}}catch(e){}"
          + "return orig.apply(this,arguments);"
          + "};"
          + "})();";
        try { web.evaluateJavascript(js, null); } catch (Throwable t) { }
    }

    @Override
    protected void onActivityResult(int req, int res, Intent data) {
        if (req != REQ_FILE) { super.onActivityResult(req, res, data); return; }
        Uri[] out = null;
        try {
            if (res == RESULT_OK && data != null) {
                if (data.getClipData() != null) {
                    int n = data.getClipData().getItemCount();
                    if (n > 0) {
                        out = new Uri[n];
                        for (int i = 0; i < n; i++) out[i] = data.getClipData().getItemAt(i).getUri();
                    }
                } else if (data.getData() != null) {
                    out = new Uri[] { data.getData() };
                }
            }
        } catch (Throwable t) { out = null; }
        try { if (filePathCallback != null) filePathCallback.onReceiveValue(out); }
        catch (Throwable t) { }
        filePathCallback = null;
    }

    // ── 崩溃自留证 ──────────────────────────────────────────────────────
    private String crashFile() { return new File(getFilesDir(), "last_crash.txt").getAbsolutePath(); }

    private static String trace(Throwable t) {
        StringWriter sw = new StringWriter();
        t.printStackTrace(new PrintWriter(sw));
        String s = sw.toString();
        return s.length() > 4000 ? s.substring(0, 4000) : s;
    }

    private void saveCrash(Throwable t) {
        try {
            FileOutputStream fo = new FileOutputStream(crashFile());
            fo.write(trace(t).getBytes("UTF-8"));
            fo.close();
        } catch (Throwable x) { }
    }

    private String readLastCrash() {
        try {
            File f = new File(crashFile());
            if (!f.exists()) return null;
            byte[] buf = new byte[(int) f.length()];
            InputStream in = new java.io.FileInputStream(f);
            int n = in.read(buf);
            in.close();
            return n > 0 ? new String(buf, 0, n, "UTF-8") : null;
        } catch (Throwable x) { return null; }
    }

    private void showText(String msg, final boolean tapToClear) {
        android.widget.ScrollView sv = new android.widget.ScrollView(this);
        android.widget.TextView tv = new android.widget.TextView(this);
        tv.setText(msg);
        tv.setTextSize(11f);
        tv.setTextColor(0xFF333333);
        tv.setPadding(28, 28, 28, 28);
        sv.setBackgroundColor(0xFFF6F4EE);
        sv.addView(tv);
        if (tapToClear) {
            sv.setOnClickListener(new View.OnClickListener() {
                public void onClick(View v) {
                    try { new File(crashFile()).delete(); } catch (Throwable x) { }
                    recreate();
                }
            });
        }
        setContentView(sv);
    }

    // ── 极小 HTTP 服务（只读 assets + 一个写口）─────────────────────────

    private void bindServer() {
        try {
            ServerSocket ss = new ServerSocket(PORT, 16, InetAddress.getByName("127.0.0.1"));
            server = ss;
            port = ss.getLocalPort();
        } catch (Exception e) {
            server = null;
            port = 0;
            return;
        }
        Thread t = new Thread(new Runnable() {
            public void run() {
                while (true) {
                    Socket c = null;
                    try { c = server.accept(); } catch (Exception e) { continue; }
                    serve(c);
                }
            }
        });
        t.setDaemon(true);
        t.start();
    }

    private static String readHead(InputStream in) throws Exception {
        ByteArrayOutputStream hb = new ByteArrayOutputStream();
        int state = 0, b, n = 0;
        while ((b = in.read()) >= 0) {
            if (++n > 16384) return null;
            hb.write(b);
            if (state == 0 && b == '\r') state = 1;
            else if (state == 1 && b == '\n') state = 2;
            else if (state == 2 && b == '\r') state = 3;
            else if (state == 3 && b == '\n') return hb.toString("UTF-8");
            else state = (b == '\r') ? 1 : 0;
        }
        return null;
    }

    private void serve(Socket c) {
        try {
            c.setSoTimeout(15000);
            InputStream in = c.getInputStream();
            String head = readHead(in);
            if (head == null) { c.close(); return; }
            String[] lines = head.split("\r\n");
            String[] parts = lines[0].split(" ");
            String method = parts.length >= 3 ? parts[0] : "GET";
            String target = parts.length >= 2 ? parts[1] : "/";
            int q = target.indexOf('?');
            String query = q >= 0 ? target.substring(q + 1) : "";
            String path = q >= 0 ? target.substring(0, q) : target;

            if (path.equals("/__vol")) { handleVol(c, query); return; }
            if (path.equals("/__save")) { handleSave(c, in, lines, method, query); return; }

            if (!"GET".equals(method) && !"HEAD".equals(method)) { err(c, 405, "只读"); return; }
            if (path.equals("/")) path = "/index.html";
            String rel = path.startsWith("/") ? path.substring(1) : path;
            if (rel.contains("..") || rel.indexOf('\\') >= 0) { err(c, 403, "路径不合法"); return; }

            InputStream a;
            try { a = getAssets().open(rel); }
            catch (Exception e) { err(c, 404, "没有这个文件"); return; }
            ByteArrayOutputStream bos = new ByteArrayOutputStream();
            byte[] buf = new byte[65536];
            int n;
            while ((n = a.read(buf)) > 0) bos.write(buf, 0, n);
            a.close();
            byte[] body = bos.toByteArray();

            String ext = "";
            int d = rel.lastIndexOf('.');
            if (d >= 0) ext = rel.substring(d + 1).toLowerCase();
            String mime = MIME.containsKey(ext) ? MIME.get(ext) : "application/octet-stream";

            OutputStream out = c.getOutputStream();
            out.write(("HTTP/1.1 200 OK\r\nContent-Type: " + mime +
                    "\r\nContent-Length: " + body.length +
                    "\r\nCache-Control: no-store\r\nConnection: close\r\n\r\n").getBytes("UTF-8"));
            out.write(body);
            out.flush();
            c.close();
        } catch (Exception e) {
            try { c.close(); } catch (Exception x) { }
        }
    }

    // ── 音量键开关：/__vol?on=1|0（只改本机壳里的一个布尔值，不写文件、不出设备）──
    private void handleVol(Socket c, String query) {
        try {
            volKeys = query != null && query.contains("on=1");
            byte[] body = (volKeys ? "1" : "0").getBytes("UTF-8");
            OutputStream out = c.getOutputStream();
            out.write(("HTTP/1.1 200 OK\r\nContent-Type: text/plain; charset=utf-8\r\nContent-Length: " + body.length
                    + "\r\nCache-Control: no-store\r\nConnection: close\r\n\r\n").getBytes("UTF-8"));
            out.write(body);
            out.flush();
            c.close();
        } catch (Exception e) {
            try { c.close(); } catch (Exception x) { }
        }
    }

    // ── 唯一的写口：POST /__save ───────────────────────────────────────
    private void handleSave(Socket c, InputStream in, String[] lines,
                            String method, String query) {
        if (!"POST".equals(method)) { err(c, 405, "只收 POST"); return; }

        String token = qval(query, "token");
        if (saveToken == null || token == null || !saveToken.equals(token)) {
            err(c, 403, "令牌不对");
            return;
        }
        String origin = header(lines, "origin");
        if (origin != null && !origin.equals("http://127.0.0.1:" + port)) {
            err(c, 403, "来源不对");
            return;
        }
        long len;
        try {
            len = Long.parseLong(String.valueOf(header(lines, "content-length")).trim());
        } catch (Exception e) {
            err(c, 411, "缺长度");
            return;
        }
        if (len <= 0 || len > MAX_SAVE) { err(c, 413, "太大或太小"); return; }

        String name = safeName(qval(query, "name"));
        if (name == null) { err(c, 400, "文件名不合法"); return; }

        String where;
        try { where = saveBytes(in, len, name); }
        catch (Throwable t) { err(c, 500, "写不进去"); return; }

        try {
            byte[] bb = ("ok:" + where).getBytes("UTF-8");
            OutputStream out = c.getOutputStream();
            out.write(("HTTP/1.1 200 OK\r\nContent-Type: text/plain; charset=utf-8\r\n"
                    + "Content-Length: " + bb.length + "\r\nConnection: close\r\n\r\n").getBytes("UTF-8"));
            out.write(bb);
            out.flush();
            c.close();
        } catch (Exception e) {
            try { c.close(); } catch (Exception x) { }
        }
    }

    private static String header(String[] lines, String key) {
        if (lines == null) return null;
        for (int i = 1; i < lines.length; i++) {
            String l = lines[i];
            int e = l.indexOf(':');
            if (e <= 0) continue;
            if (l.substring(0, e).trim().equalsIgnoreCase(key)) return l.substring(e + 1).trim();
        }
        return null;
    }

    private static String qval(String query, String key) {
        if (query == null || query.isEmpty()) return null;
        String[] ps = query.split("&");
        for (String p : ps) {
            int e = p.indexOf('=');
            String k = e >= 0 ? p.substring(0, e) : p;
            if (!k.equals(key)) continue;
            String v = e >= 0 ? p.substring(e + 1) : "";
            try { return java.net.URLDecoder.decode(v, "UTF-8"); }
            catch (Exception x) { return v; }
        }
        return null;
    }

    /** 文件名净化：去控制字符、分隔符换短横、剥前导点；后缀必须在导出白名单里。 */
    private static String safeName(String raw) {
        if (raw == null) return null;
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < raw.length() && sb.length() < 90; i++) {
            char ch = raw.charAt(i);
            if (ch < 0x20 || ch == 0x7f) continue;
            if ("\\/:*?\"<>|".indexOf(ch) >= 0) { sb.append('-'); continue; }
            sb.append(ch);
        }
        String s = sb.toString().trim();
        while (s.startsWith(".")) s = s.substring(1).trim();
        if (s.length() > 90) s = s.substring(0, 90).trim();
        if (s.isEmpty()) return null;
        int dot = s.lastIndexOf('.');
        String ext = dot > 0 ? s.substring(dot + 1).toLowerCase() : "";
        if (ext.isEmpty() || DOC_EXT.indexOf("|" + ext + "|") < 0) return null;
        return s;
    }

    private static String mimeOf(String name) {
        int d = name.lastIndexOf('.');
        String ext = d > 0 ? name.substring(d + 1).toLowerCase() : "";
        if (ext.equals("epub")) return "application/epub+zip";
        if (ext.equals("md")) return "text/markdown";
        if (ext.equals("txt")) return "text/plain";
        if (ext.equals("json")) return "application/json";
        if (ext.equals("csv")) return "text/csv";
        return "application/octet-stream";
    }

    private static void copy(InputStream in, OutputStream out, long len) throws Exception {
        byte[] buf = new byte[65536];
        long left = len;
        while (left > 0) {
            int n = in.read(buf, 0, (int) Math.min(buf.length, left));
            if (n < 0) break;
            out.write(buf, 0, n);
            left -= n;
        }
    }

    private String saveBytes(InputStream in, long len, String name) throws Exception {
        if (android.os.Build.VERSION.SDK_INT >= 29) {
            return SaveApi29.write(this, in, len, name, mimeOf(name), ALBUM);
        }
        File dir = new File(getExternalFilesDir(android.os.Environment.DIRECTORY_DOWNLOADS), ALBUM);
        if (!dir.exists() && !dir.mkdirs()) throw new Exception("建目录失败");
        File f = new File(dir, name);
        String base = name, e = "";
        int d = name.lastIndexOf('.');
        if (d > 0) { base = name.substring(0, d); e = name.substring(d); }
        int i = 2;
        while (f.exists() && i < 100) f = new File(dir, base + " (" + (i++) + ")" + e);
        FileOutputStream fo = new FileOutputStream(f);
        copy(in, fo, len);
        fo.flush();
        fo.close();
        return "Android/data/" + getPackageName() + "/files/Download/" + ALBUM + "/";
    }

    /** API 29+ 单独类：老机型上不加载，免得 ART 校验碰到 MediaStore.Downloads 报错。 */
    private static class SaveApi29 {
        static String write(Activity act, InputStream in, long len,
                            String name, String mime, String album) throws Exception {
            android.content.ContentValues cv = new android.content.ContentValues();
            cv.put(android.provider.MediaStore.MediaColumns.DISPLAY_NAME, name);
            cv.put(android.provider.MediaStore.MediaColumns.MIME_TYPE, mime);
            cv.put(android.provider.MediaStore.MediaColumns.RELATIVE_PATH,
                    android.os.Environment.DIRECTORY_DOWNLOADS + "/" + album);
            cv.put(android.provider.MediaStore.MediaColumns.IS_PENDING, 1);
            Uri item = act.getContentResolver().insert(
                    android.provider.MediaStore.Downloads.EXTERNAL_CONTENT_URI, cv);
            if (item == null) throw new Exception("MediaStore 不收");
            OutputStream os = null;
            try {
                os = act.getContentResolver().openOutputStream(item);
                if (os == null) throw new Exception("打不开输出流");
                copy(in, os, len);
                os.flush();
            } catch (Throwable t) {
                try { act.getContentResolver().delete(item, null, null); } catch (Throwable x) { }
                throw new Exception(t);
            } finally {
                try { if (os != null) os.close(); } catch (Throwable x) { }
            }
            android.content.ContentValues done = new android.content.ContentValues();
            done.put(android.provider.MediaStore.MediaColumns.IS_PENDING, 0);
            act.getContentResolver().update(item, done, null, null);
            return "Download/" + album + "/";
        }
    }

    private void err(Socket c, int code, String why) {
        try {
            byte[] b = String.valueOf(why).getBytes("UTF-8");
            OutputStream out = c.getOutputStream();
            out.write(("HTTP/1.1 " + code + " Error\r\nContent-Type: text/plain; charset=utf-8\r\n"
                    + "Content-Length: " + b.length + "\r\nConnection: close\r\n\r\n").getBytes("UTF-8"));
            out.write(b);
            out.flush();
            c.close();
        } catch (Exception e) { }
    }

    // ── 生命周期 ────────────────────────────────────────────────────────

    @Override
    public boolean onKeyDown(int keyCode, KeyEvent event) {
        if (volKeys && web != null && event != null && event.getRepeatCount() == 0
                && (keyCode == KeyEvent.KEYCODE_VOLUME_UP || keyCode == KeyEvent.KEYCODE_VOLUME_DOWN)) {
            // 音量键交给页面翻页（页面在弹窗 / 编辑中会忽略）；可在页面「排版 → 音量键翻页」关掉。
            final int dir = (keyCode == KeyEvent.KEYCODE_VOLUME_DOWN) ? 1 : -1;
            try { web.evaluateJavascript("(window.__elVol&&window.__elVol(" + dir + "))||'0'", null); } catch (Throwable t) { }
            return true;
        }
        return super.onKeyDown(keyCode, event);
    }

    @Override
    public void onBackPressed() {
        if (web == null) { super.onBackPressed(); return; }
        if (finishing) return;
        // 先把返回键交给页面：关弹层 / 关侧栏 / 取消编辑，页面处理了就不退出
        web.evaluateJavascript("(window.__elBack&&window.__elBack())||'0'", new ValueCallback<String>() {
            @Override
            public void onReceiveValue(String v) {
                boolean handled = v != null && v.contains("1");
                if (handled) return;
                finishing = true;
                if (web != null && web.canGoBack()) {
                    web.goBack();
                    finishing = false;
                } else {
                    MainActivity.super.onBackPressed();
                }
            }
        });
    }

    @Override
    protected void onPause() {
        // 进后台前让页面把进度落盘（页面每翻页也会自己存，这里是双保险）
        try { if (web != null) web.evaluateJavascript("window.dispatchEvent(new Event('beforeunload'))", null); }
        catch (Throwable t) { }
        super.onPause();
    }

    @Override
    protected void onDestroy() {
        try { if (server != null) server.close(); } catch (Exception e) { }
        super.onDestroy();
    }
}
