package com.lanlan.emendleaf;

import android.app.Activity;
import android.content.ContentResolver;
import android.content.Intent;
import android.database.Cursor;
import android.net.Uri;
import android.os.Bundle;
import android.provider.DocumentsContract;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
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
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Collections;
import java.util.HashSet;
import java.util.Set;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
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
    private static final int REQ_DIR = 4002;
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
    // ── 1.5 文件夹导入：系统文件夹选择器 + 只读枚举已选文件夹里的书（不扫描别的目录）──
    private volatile String dirState = "idle";   // idle | pending | ok | cancel | err
    private volatile String dirMsg = "";
    private volatile String dirFolder = "";
    private volatile String dirJson = "[]";
    private volatile boolean dirBusy = false;
    private final Map<String, Long> docSizes = new HashMap<String, Long>();
    private final Set<String> docAllow = new HashSet<String>();
    private volatile boolean volKeys = false;   // 音量键是否交给页面翻页（页面 /__vol 开关控制，默认关）

    // ── 1.2 系统语音朗读：Android WebView 不带 speechSynthesis，由壳接手机自带的 TextToSpeech ──
    private final Object ttsLk = new Object();
    private TextToSpeech tts = null;
    private int ttsInit = 0;            // 0 未建 / 1 初始化中 / 2 可用 / 3 不可用
    private final Map<String, android.speech.tts.Voice> ttsVoiceMap = new HashMap<String, android.speech.tts.Voice>();
    private volatile String ttsSt = ""; // queued | speaking | done | error | stopped
    private volatile String ttsStId = "";
    private volatile String ttsErr = "";

    // ── 1.3 离线声线包：原生运行时（lib/arm64-v8a）+ 按需下载的模型，由 VoiceHost 管 ──
    private VoiceHost voice = null;
    // ── 1.4 半内置离线伴读：llama.cpp 运行组件（lib/arm64-v8a）+ 按需下载的 GGUF，由 AiHost 管 ──
    private AiHost ai = null;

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
        try { voice = new VoiceHost(getApplicationContext()); } catch (Throwable t) { voice = null; }
        try { ai = new AiHost(getApplicationContext()); } catch (Throwable t) { ai = null; }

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
                    injectTtsShim();
                    injectVoiceShim();
                    injectDirBridge();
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

    // ── 1.2 页面侧 shim：把 window.speechSynthesis 接到上面的 /__tts ───────────────────
    //  只在安卓 WebView + 回环 http 下注入；其它环境（网页 / Windows / file:// 兜底）一概不动。
    //  页面原有朗读逻辑（逐句、断点、暂停=取消可重读、声线选择）一行不用改。
    private void injectTtsShim() {
        if (saveToken == null) return;
        String js =
            "(function(){"
          + "try{"
          + "if(window.__elTtsShim)return;"
          + "if(location.protocol!=='http:')return;"
          + "if(!/Android/i.test(navigator.userAgent||''))return;"
          + "window.__elTtsShim=1;"
          + "var TK='" + saveToken + "';"
          + "var cur=null,seq=0,tmr=null,voices=[],vlis=[];"
          + "function fire(){for(var i=0;i<vlis.length;i++){try{vlis[i]();}catch(e){}}}"
          + "function loadV(){try{fetch('/__tts?token='+TK).then(function(r){return r.json();}).then(function(d){"
          + "if(d&&d.ok&&d.voices&&d.voices.length){voices=d.voices.map(function(v){return {name:v.name,voiceURI:v.name,lang:v.lang,'default':!!v.def,localService:true};});fire();}}).catch(function(){});}catch(e){}}"
          + "function stopT(){if(tmr){clearTimeout(tmr);tmr=null;}}"
          + "function poll(u,id){stopT();var started=false,dead=false;"
          + "function tick(){if(dead||cur!==u)return;"
          + "fetch('/__ttsstate?token='+TK+'&id='+encodeURIComponent(id)).then(function(r){return r.json();}).then(function(d){"
          + "if(dead||cur!==u)return;var st=(d&&d.st)||'';"
          + "if(!started&&(st==='speaking'||st==='done')){started=true;try{if(u.onstart)u.onstart({});}catch(e){}}"
          + "if(st==='done'){dead=true;cur=null;try{if(u.onend)u.onend({});}catch(e){}return;}"
          + "if(st==='error'){dead=true;cur=null;try{if(u.onerror)u.onerror({error:'synthesis-failed'});}catch(e){}return;}"
          + "tmr=setTimeout(tick,120);}).catch(function(){if(!dead&&cur===u)tmr=setTimeout(tick,260);});}"
          + "tmr=setTimeout(tick,50);}"
          + "var SS={speaking:false,paused:false,"
          + "getVoices:function(){return voices.slice();},"
          + "addEventListener:function(t,fn){if(t==='voiceschanged'&&fn)vlis.push(fn);},"
          + "removeEventListener:function(t,fn){if(t==='voiceschanged'){var i=vlis.indexOf(fn);if(i>=0)vlis.splice(i,1);}},"
          + "cancel:function(){stopT();cur=null;try{fetch('/__tts?token='+TK+'&act=stop',{method:'POST',body:'{}'});}catch(e){}},"
          + "pause:function(){},resume:function(){},"
          + "speak:function(u){stopT();cur=u;var id=String(++seq);"
          + "var o={id:id,text:String(u.text||''),rate:u.rate||1,pitch:u.pitch||1,lang:u.lang||'',voice:(u.voice&&(u.voice.name||u.voice.voiceURI))||''};"
          + "try{fetch('/__tts?token='+TK,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(o)}).then(function(r){return r.json();}).then(function(d){"
          + "if(cur!==u)return;if(!d||!d.ok){cur=null;try{if(u.onerror)u.onerror({error:'synthesis-unavailable'});}catch(e){}return;}poll(u,id);"
          + "}).catch(function(){if(cur===u){cur=null;try{if(u.onerror)u.onerror({error:'network'});}catch(e){}}});}catch(e){cur=null;try{if(u.onerror)u.onerror({error:'exception'});}catch(x){}}}};"
          + "var UU=function(text){this.text=String(text||'');this.lang='';this.rate=1;this.pitch=1;this.voice=null;this.onstart=null;this.onend=null;this.onerror=null;};"
          + "try{Object.defineProperty(window,'speechSynthesis',{value:SS,configurable:true,writable:true});}catch(e){try{window.speechSynthesis=SS;}catch(x){}}"
          + "try{Object.defineProperty(window,'SpeechSynthesisUtterance',{value:UU,configurable:true,writable:true});}catch(e){try{window.SpeechSynthesisUtterance=UU;}catch(x){}}"
          + "loadV();setTimeout(loadV,1500);"
          + "}catch(e){}"
          + "})();";
        try { web.evaluateJavascript(js, null); } catch (Throwable t) { }
    }

    // ── 1.5 文件夹导入 ────────────────────────────────────────────────
    //  /__pickfolder（POST，带令牌）→ 调系统 ACTION_OPEN_DOCUMENT_TREE，一次只选一个文件夹；
    //  /__pickfolder/state（GET，带令牌）→ 页面轮询结果：ok 时附该文件夹内可读书籍的相对路径与 SAF uri；
    //  /__doc（GET，带令牌 + uri）→ 只读打开「这次枚举出来的」文件，给页面 arrayBuffer 用。
    //  范围只用用户亲手选中的那棵文件夹树；不扫其它目录，不复制、不改动原文件。
    private void handlePickFolder(Socket c, String[] lines, String method, String query) {
        if (!ttsTokOk(lines, query)) { err(c, 403, "令牌不对"); return; }
        if (!"POST".equals(method)) { err(c, 405, "只收 POST"); return; }
        if (dirBusy) { sendJson(c, "{\"ok\":false,\"msg\":\"busy\"}"); return; }
        dirBusy = true; dirState = "pending"; dirMsg = ""; dirJson = "[]"; dirFolder = "";
        runOnUiThread(new Runnable() {
            public void run() {
                try {
                    Intent i = new Intent(Intent.ACTION_OPEN_DOCUMENT_TREE);
                    i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_GRANT_PERSISTABLE_URI_PERMISSION);
                    startActivityForResult(i, REQ_DIR);
                } catch (Throwable t) {
                    dirBusy = false; dirState = "err"; dirMsg = "无法打开系统的文件夹选择器";
                }
            }
        });
        sendJson(c, "{\"ok\":true}");
    }

    private void handlePickState(Socket c, String query) {
        if (!ttsTokOk(null, query)) { err(c, 403, "令牌不对"); return; }
        sendJson(c, "{\"state\":" + jstr(dirState) + ",\"msg\":" + jstr(dirMsg)
                + ",\"folder\":" + jstr(dirFolder) + ",\"files\":" + dirJson + "}");
    }

    private void handleDoc(Socket c, String method, String query) {
        if (!ttsTokOk(null, query)) { err(c, 403, "令牌不对"); return; }
        if (!"GET".equals(method)) { err(c, 405, "只读"); return; }
        String uri = qval(query, "uri");
        if (uri == null || !docAllow.contains(uri)) { err(c, 403, "不在已选文件夹里"); return; }
        InputStream in = null;
        try {
            Long so = docSizes.get(uri);
            long size = so == null ? -1L : so.longValue();
            long off = 0;
            String os = qval(query, "off");
            if (os != null) { try { off = Math.max(0, Long.parseLong(os.trim())); } catch (Throwable t) { off = 0; } }
            if (size >= 0 && off >= size) { err(c, 416, "超出文件范围"); return; }
            in = getContentResolver().openInputStream(Uri.parse(uri));
            if (in == null) { err(c, 404, "打不开文件"); return; }
            long skipped = 0;
            while (skipped < off) { long s = in.skip(off - skipped); if (s <= 0) break; skipped += s; }
            long remain = size >= 0 ? size - off : -1L;
            OutputStream out = c.getOutputStream();
            StringBuilder h = new StringBuilder("HTTP/1.1 200 OK\r\nContent-Type: application/octet-stream\r\n");
            if (remain >= 0) h.append("Content-Length: ").append(remain).append("\r\n");
            h.append("Cache-Control: no-store\r\nConnection: close\r\n\r\n");
            out.write(h.toString().getBytes("UTF-8"));
            byte[] buf = new byte[65536];
            long left = remain;
            while (left != 0) {
                int want = (left > 0 && left < buf.length) ? (int) left : buf.length;
                int n = in.read(buf, 0, want);
                if (n <= 0) break;
                out.write(buf, 0, n);
                if (left > 0) left -= n;
            }
            out.flush();
            c.close();
        } catch (Throwable t) {
            try { c.close(); } catch (Throwable x) { }
        } finally {
            try { if (in != null) in.close(); } catch (Throwable x) { }
        }
    }

    private static String jstr(String s) {
        if (s == null) return "\"\"";
        StringBuilder sb = new StringBuilder("\"");
        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
            if (ch == '"' || ch == '\\') sb.append('\\').append(ch);
            else if (ch == '\n') sb.append("\\n");
            else if (ch == '\r') sb.append("\\r");
            else if (ch == '\t') sb.append("\\t");
            else if (ch < 0x20) sb.append(' ');
            else sb.append(ch);
        }
        return sb.append('"').toString();
    }

    private static boolean docExtOk(String name) {
        if (name == null) return false;
        String n = name.toLowerCase(Locale.ROOT);
        return n.endsWith(".txt") || n.endsWith(".text") || n.endsWith(".md") || n.endsWith(".markdown")
                || n.endsWith(".epub") || n.endsWith(".pdf") || n.endsWith(".mobi") || n.endsWith(".azw")
                || n.endsWith(".azw3") || n.endsWith(".prc") || n.endsWith(".docx") || n.endsWith(".html")
                || n.endsWith(".htm") || n.endsWith(".xhtml");
    }

    /** 递归枚举用户选中的文件夹树（只读）：收集可读书籍的 SAF uri 与相对路径（根文件夹名/子路径/文件名）。 */
    private void scanTree(Uri tree) {
        String rootName = "文件夹";
        try {
            String did = DocumentsContract.getTreeDocumentId(tree);
            if (did != null) {
                int sl = Math.max(did.lastIndexOf('/'), did.lastIndexOf(':'));
                String nm = sl >= 0 ? did.substring(sl + 1) : did;
                if (nm != null && nm.trim().length() > 0) rootName = nm.trim();
            }
        } catch (Throwable t) { }
        final String root = rootName;
        ArrayList<String> rels = new ArrayList<String>();
        ArrayList<String> uris = new ArrayList<String>();
        ArrayList<String> names = new ArrayList<String>();
        ArrayList<Long> sizes = new ArrayList<Long>();
        docAllow.clear(); docSizes.clear();
        final int limit = 4000;
        boolean capped = false;
        try {
            ArrayDeque<String[]> q = new ArrayDeque<String[]>();
            q.add(new String[] { DocumentsContract.getTreeDocumentId(tree), "" });
            ContentResolver cr = getContentResolver();
            while (!q.isEmpty()) {
                String[] nd = q.poll();
                Uri ch = DocumentsContract.buildChildDocumentsUriUsingTree(tree, nd[0]);
                Cursor cur = null;
                try {
                    cur = cr.query(ch, new String[] {
                            DocumentsContract.Document.COLUMN_DOCUMENT_ID,
                            DocumentsContract.Document.COLUMN_DISPLAY_NAME,
                            DocumentsContract.Document.COLUMN_MIME_TYPE,
                            DocumentsContract.Document.COLUMN_SIZE
                    }, null, null, null);
                    if (cur == null) continue;
                    while (cur.moveToNext()) {
                        String cid = cur.getString(0);
                        String cnm = cur.getString(1);
                        String mime = cur.getString(2);
                        long csz = cur.isNull(3) ? -1L : cur.getLong(3);
                        if (cid == null || cnm == null || cnm.startsWith(".")) continue;
                        if (mime != null && DocumentsContract.Document.MIME_TYPE_DIR.equals(mime)) {
                            if (cnm.equals("__MACOSX") || cnm.equals("node_modules") || cnm.equals("$RECYCLE.BIN")) continue;
                            int depth = nd[1].isEmpty() ? 0 : nd[1].split("/").length;
                            if (depth >= 10) continue;
                            q.add(new String[] { cid, nd[1].isEmpty() ? cnm : (nd[1] + "/" + cnm) });
                            continue;
                        }
                        if (!docExtOk(cnm)) continue;
                        if (rels.size() >= limit) { capped = true; continue; }
                        String rel = root + "/" + (nd[1].isEmpty() ? "" : nd[1] + "/") + cnm;
                        String uri = DocumentsContract.buildDocumentUriUsingTree(tree, cid).toString();
                        rels.add(rel); uris.add(uri); names.add(cnm); sizes.add(csz);
                        docAllow.add(uri); docSizes.put(uri, csz);
                    }
                } catch (Throwable t) {
                } finally {
                    try { if (cur != null) cur.close(); } catch (Throwable t) { }
                }
            }
        } catch (Throwable t) { }
        StringBuilder sb = new StringBuilder("[");
        for (int i = 0; i < rels.size(); i++) {
            if (i > 0) sb.append(',');
            sb.append("{\"name\":").append(jstr(names.get(i)))
              .append(",\"rel\":").append(jstr(rels.get(i)))
              .append(",\"uri\":").append(jstr(uris.get(i)))
              .append(",\"size\":").append(sizes.get(i)).append('}');
        }
        sb.append(']');
        dirFolder = root;
        dirJson = sb.toString();
        dirMsg = capped ? "文件超过 4000 个，只取了前 4000 个" : "";
        dirState = "ok";
    }

    //  页面侧目录桥：只在安卓 WebView + 回环 http 下注入；window.__elDirBridge.pick() 弹出系统文件夹选择器，
    //  决议后返回与 <input webkitdirectory> 同形状的伪文件数组（name / webkitRelativePath / size / arrayBuffer）。
    private void injectDirBridge() {
        if (saveToken == null) return;
        String js =
            "(function(){try{"
          + "if(window.__elDirBridge)return;"
          + "if(location.protocol!=='http:')return;"
          + "if(!/Android/i.test(navigator.userAgent||''))return;"
          + "var TK='" + saveToken + "';"
          + "function get(u){return fetch(u,{cache:'no-store'}).then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r.json();});}"
          + "window.__elDirBridge={pick:function(){"
          + "return fetch('/__pickfolder?token='+TK,{method:'POST'}).then(function(r){return r.json();}).then(function(){"
          + "return new Promise(function(res,rej){var t=0;"
          + "function poll(){get('/__pickfolder/state?token='+TK).then(function(d){"
          + "if(d&&d.state==='pending'){if(++t>2400){rej(new Error('选择超时'));return;}setTimeout(poll,300);return;}"
          + "if(d&&d.state==='ok'){var fs=(d.files||[]).map(function(x){return {name:x.name,webkitRelativePath:x.rel,size:x.size,arrayBuffer:function(){"
          + "return fetch('/__doc?token='+TK+'&uri='+encodeURIComponent(x.uri)).then(function(r){if(!r.ok)throw new Error('读取失败 '+r.status);return r.arrayBuffer();});}};});"
          + "if(d.msg){try{if(window.console&&console.log)console.log('[dir] '+d.msg);}catch(e){}}res(fs);return;}"
          + "if(d&&d.state==='cancel'){res(null);return;}"
          + "rej(new Error((d&&d.msg)||'没能读取文件夹'));"
          + "}).catch(function(e){if(++t>60){rej(e);}else setTimeout(poll,500);});}"
          + "poll();});});}};"
          + "}catch(e){}})();";
        try { web.evaluateJavascript(js, null); } catch (Throwable t) { }
    }

    // ── 1.3 离线声线包：/__voice（POST 页面消息）与 /__voice/events（GET 拉事件）──
    //  与 /__tts 一样要本次启动令牌 + 同源校验。合成/下载都在 VoiceHost 里另起线程，这里马上返回。
    private void handleVoice(Socket c, InputStream in, String[] lines, String method, String query) {
        if (!ttsTokOk(lines, query)) { err(c, 403, "令牌不对"); return; }
        if (!"POST".equals(method)) { err(c, 405, "只收 POST"); return; }
        String body = readBody(in, lines, 131072);
        org.json.JSONObject o = null;
        try { o = new org.json.JSONObject(body); } catch (Throwable t) { }
        if (o == null || voice == null) { sendJson(c, "{\"ok\":false}"); return; }
        try { voice.handle(o); } catch (Throwable t) { }
        sendJson(c, "{\"ok\":true}");
    }

    private void handleVoiceEvents(Socket c, String query) {
        if (!ttsTokOk(null, query)) { err(c, 403, "令牌不对"); return; }
        long since = 0;
        try { since = Long.parseLong(String.valueOf(qval(query, "since")).trim()); } catch (Throwable t) { since = 0; }
        sendJson(c, voice == null ? "{\"ok\":true,\"seq\":0,\"events\":[]}" : voice.poll(since));
    }

    // ── 1.4 半内置离线伴读：/__llama（POST 页面消息）与 /__llama/events（GET 拉事件）──
    //  与 /__voice 一样要本次启动令牌 + 同源校验；下载 / 启动都在 AiHost 里另起线程，这里马上返回。
    private void handleLlama(Socket c, InputStream in, String[] lines, String method, String query) {
        if (!ttsTokOk(lines, query)) { err(c, 403, "令牌不对"); return; }
        if (!"POST".equals(method)) { err(c, 405, "只收 POST"); return; }
        String body = readBody(in, lines, 131072);
        org.json.JSONObject o = null;
        try { o = new org.json.JSONObject(body); } catch (Throwable t) { }
        if (o == null || ai == null) { sendJson(c, "{\"ok\":false}"); return; }
        try { ai.handle(o); } catch (Throwable t) { }
        sendJson(c, "{\"ok\":true}");
    }

    private void handleLlamaEvents(Socket c, String query) {
        if (!ttsTokOk(null, query)) { err(c, 403, "令牌不对"); return; }
        long since = 0;
        try { since = Long.parseLong(String.valueOf(qval(query, "since")).trim()); } catch (Throwable t) { since = 0; }
        sendJson(c, ai == null ? "{\"ok\":true,\"seq\":0,\"events\":[]}" : ai.poll(since));
    }

    // ── 页面侧影子桥：把 window.chrome.webview 接到 /__voice 与 /__llama ──────────────
    //  安卓 WebView 没有 chrome.webview；页面找声线宿主 / 本机模型宿主只看它，所以页面加载完后补一个
    //  走 voice 与 llama 的（带 __elVoice 标记：页面据此不把 OCR / 云端设置误认成有桌面宿主；
    //  __elLlama=1 表示本壳支持半内置离线伴读）。
    private void injectVoiceShim() {
        if (saveToken == null) return;
        String hl = (ai != null) ? "true" : "false";
        String js =
            "(function(){try{"
          + "if(window.__elVoiceShim)return;"
          + "if(location.protocol!=='http:')return;"
          + "if(!/Android/i.test(navigator.userAgent||''))return;"
          + "if(window.chrome&&window.chrome.webview)return;"
          + "window.__elVoiceShim=1;"
          + "var TK='" + saveToken + "';"
          + "var HL=" + hl + ";"
          + "var lis=[],since=0,lsince=0,busy=false;"
          + "function fire(m){for(var i=0;i<lis.length;i++){try{lis[i]({data:JSON.stringify(m)});}catch(e){}}}"
          + "function poll(){if(busy)return;if(!lis.length){setTimeout(poll,400);return;}busy=true;"
          + "fetch('/__voice/events?token='+TK+'&since='+since,{cache:'no-store'}).then(function(r){return r.json();}).then(function(d){"
          + "if(d&&typeof d.seq==='number'&&d.seq>since)since=d.seq;"
          + "if(d&&d.events&&d.events.length){for(var i=0;i<d.events.length;i++)fire(d.events[i]);}"
          + "if(!HL)return null;"
          + "return fetch('/__llama/events?token='+TK+'&since='+lsince,{cache:'no-store'}).then(function(r){return r.json();}).then(function(e){"
          + "if(e&&typeof e.seq==='number'&&e.seq>lsince)lsince=e.seq;"
          + "if(e&&e.events&&e.events.length){for(var i=0;i<e.events.length;i++)fire(e.events[i]);}});"
          + "}).then(function(){busy=false;setTimeout(poll,80);}).catch(function(){busy=false;setTimeout(poll,500);});}"
          + "var WV={__elVoice:1,__elLlama:HL?1:0,"
          + "addEventListener:function(t,fn){if(t==='message'&&fn&&lis.indexOf(fn)<0){lis.push(fn);if(lis.length===1)setTimeout(poll,20);}},"
          + "removeEventListener:function(t,fn){var i=lis.indexOf(fn);if(i>=0)lis.splice(i,1);},"
          + "postMessage:function(s){var o;try{o=(typeof s==='string')?JSON.parse(s):s;}catch(e){return;}if(!o||!o.el)return;"
          + "var ep=(o.el==='voice')?'/__voice':((o.el==='llama'&&HL)?'/__llama':'');if(!ep)return;"
          + "try{fetch(ep+'?token='+TK,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(o)}).catch(function(){});}catch(e){}}};"
          + "try{window.chrome=window.chrome||{};}catch(e){}"
          + "try{Object.defineProperty(window.chrome,'webview',{value:WV,configurable:true,writable:true});}catch(e){try{window.chrome.webview=WV;}catch(x){}}"
          + "}catch(e){}})();";
        try { web.evaluateJavascript(js, null); } catch (Throwable t) { }
    }

    @Override
    protected void onActivityResult(int req, int res, Intent data) {
        if (req == REQ_DIR) {
            try {
                if (res == RESULT_OK && data != null && data.getData() != null) {
                    final Uri tree = data.getData();
                    try { getContentResolver().takePersistableUriPermission(tree, Intent.FLAG_GRANT_READ_URI_PERMISSION); }
                    catch (Throwable t) { }
                    new Thread(new Runnable() {
                        public void run() {
                            try { scanTree(tree); }
                            catch (Throwable t) { dirState = "err"; dirMsg = "读取文件夹失败"; }
                            dirBusy = false;
                        }
                    }).start();
                } else {
                    dirState = "cancel"; dirBusy = false;
                }
            } catch (Throwable t) { dirState = "err"; dirMsg = "读取文件夹失败"; dirBusy = false; }
            return;
        }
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
        // 刚强制关掉旧进程 / 重装后马上重开时，旧监听可能还没完全释放：重试几次再认输
        ServerSocket ss = null;
        for (int attempt = 0; attempt < 12 && ss == null; attempt++) {
            try {
                ss = new ServerSocket(PORT, 16, InetAddress.getByName("127.0.0.1"));
            } catch (Exception e) {
                ss = null;
                try { Thread.sleep(300); } catch (InterruptedException ie) { }
            }
        }
        if (ss == null) {
            server = null;
            port = 0;
            return;
        }
        try {
            server = ss;
            port = ss.getLocalPort();
            try { if (ai != null) ai.setPagePort(port); } catch (Throwable t) { }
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
                    // 每个连接一条线程：本机模型的回答可能耗时几十秒，不能堵住事件轮询 / 静态文件
                    final Socket cc = c;
                    try {
                        Thread wt = new Thread(new Runnable() {
                            public void run() { serve(cc); }
                        }, "el-http");
                        wt.setDaemon(true);
                        wt.start();
                    } catch (Throwable t) { serve(cc); }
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
            if (path.equals("/__pickfolder")) { handlePickFolder(c, lines, method, query); return; }
            if (path.equals("/__pickfolder/state")) { handlePickState(c, query); return; }
            if (path.equals("/__doc")) { handleDoc(c, method, query); return; }
            if (path.equals("/__save")) { handleSave(c, in, lines, method, query); return; }
            if (path.equals("/__tts")) { handleTts(c, in, lines, method, query); return; }
            if (path.equals("/__ttsstate")) { handleTtsState(c, query); return; }
            if (path.equals("/__voice")) { handleVoice(c, in, lines, method, query); return; }
            if (path.equals("/__voice/events")) { handleVoiceEvents(c, query); return; }
            if (path.equals("/__llama")) { handleLlama(c, in, lines, method, query); return; }
            if (path.equals("/__llama/events")) { handleLlamaEvents(c, query); return; }
            if (path.startsWith("/__llama/v1")) { if (ai != null) ai.proxy(c, in, lines, method, path, query); else err(c, 503, "本机模型没有启动"); return; }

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

    // ── 1.2 系统语音朗读：/__tts 与 /__ttsstate ─────────────────────────
    //  只驱动手机自带的 TextToSpeech（离线、不联网、不写文件）。
    //  WebView 没有 speechSynthesis：页面加载完后壳注入一小段 shim，把 speechSynthesis 接到这里。
    //  两个口都要本次启动的令牌 + 同源校验，别的应用连不上来。
    private boolean ttsTokOk(String[] lines, String query) {
        String token = qval(query, "token");
        if (saveToken == null || token == null || !saveToken.equals(token)) return false;
        String origin = lines == null ? null : header(lines, "origin");
        if (origin != null && !origin.equals("http://127.0.0.1:" + port)) return false;
        return true;
    }

    private void ttsEnsure() {
        synchronized (ttsLk) {
            if (ttsInit != 0) return;
            ttsInit = 1;
        }
        runOnUiThread(new Runnable() {
            public void run() {
                try {
                    TextToSpeech x = new TextToSpeech(MainActivity.this, new TextToSpeech.OnInitListener() {
                        public void onInit(int status) {
                            synchronized (ttsLk) {
                                if (status == TextToSpeech.SUCCESS && tts != null) {
                                    ttsInit = 2;
                                    try {
                                        tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                                            public void onStart(String uid) {
                                                if (uid != null && uid.equals(ttsStId)) ttsSt = "speaking";
                                            }
                                            public void onDone(String uid) {
                                                if (uid != null && uid.equals(ttsStId)) ttsSt = "done";
                                            }
                                            @SuppressWarnings("deprecation")
                                            public void onError(String uid) {
                                                if (uid != null && uid.equals(ttsStId)) { ttsSt = "error"; ttsErr = "tts_error"; }
                                            }
                                            public void onError(String uid, int code) {
                                                if (uid != null && uid.equals(ttsStId)) { ttsSt = "error"; ttsErr = "code_" + code; }
                                            }
                                            public void onStop(String uid, boolean interrupted) {
                                                if (uid != null && uid.equals(ttsStId) && !"done".equals(ttsSt)) ttsSt = "stopped";
                                            }
                                        });
                                    } catch (Throwable t) { }
                                } else {
                                    ttsInit = 3;
                                }
                                ttsLk.notifyAll();
                            }
                        }
                    });
                    tts = x;
                } catch (Throwable t) {
                    synchronized (ttsLk) { ttsInit = 3; ttsLk.notifyAll(); }
                }
            }
        });
    }

    private boolean ttsWait(long ms) {
        synchronized (ttsLk) {
            long end = System.currentTimeMillis() + ms;
            while (ttsInit == 1) {
                long left = end - System.currentTimeMillis();
                if (left <= 0) break;
                try { ttsLk.wait(Math.min(left, 200)); } catch (Exception e) { break; }
            }
            return ttsInit == 2;
        }
    }

    private static String jesc(String s) {
        if (s == null) return "";
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
            if (ch == '"' || ch == '\\') sb.append('\\').append(ch);
            else if (ch == '\n') sb.append("\\n");
            else if (ch == '\r') sb.append("\\r");
            else if (ch == '\t') sb.append("\\t");
            else if (ch < 0x20) sb.append(String.format("\\u%04x", (int) ch));
            else sb.append(ch);
        }
        return sb.toString();
    }

    private void sendJson(Socket c, String s) {
        try {
            byte[] bb = s.getBytes("UTF-8");
            OutputStream out = c.getOutputStream();
            out.write(("HTTP/1.1 200 OK\r\nContent-Type: application/json; charset=utf-8\r\n"
                    + "Content-Length: " + bb.length + "\r\nCache-Control: no-store\r\nConnection: close\r\n\r\n").getBytes("UTF-8"));
            out.write(bb);
            out.flush();
            c.close();
        } catch (Exception e) { try { c.close(); } catch (Exception x) { } }
    }

    private void handleTtsState(Socket c, String query) {
        if (!ttsTokOk(null, query)) { err(c, 403, "令牌不对"); return; }
        String id = qval(query, "id");
        String st = (id != null && id.equals(ttsStId)) ? ttsSt : "";
        sendJson(c, "{\"st\":\"" + jesc(st) + "\",\"err\":\"" + jesc(ttsErr) + "\"}");
    }

    private String readBody(InputStream in, String[] lines, int max) {
        try {
            long len = Long.parseLong(String.valueOf(header(lines, "content-length")).trim());
            if (len <= 0 || len > max) return "";
            byte[] buf = new byte[(int) len];
            int got = 0;
            while (got < len) {
                int n = in.read(buf, got, (int) (len - got));
                if (n < 0) break;
                got += n;
            }
            return new String(buf, 0, got, "UTF-8");
        } catch (Throwable t) { return ""; }
    }

    private void handleTts(Socket c, InputStream in, String[] lines, String method, String query) {
        if (!ttsTokOk(lines, query)) { err(c, 403, "令牌不对"); return; }
        String qact = qval(query, "act");
        if ("stop".equals(qact)) {
            ttsStopSpeak();
            try { if ("POST".equals(method)) readBody(in, lines, 4096); } catch (Throwable t) { }
            sendJson(c, "{\"ok\":true}");
            return;
        }
        if (!"POST".equals(method)) {
            // GET = 列出手机自带的本地语音（需要联网的、没装数据的一律不列）
            ttsEnsure();
            boolean ok = ttsWait(6000);
            StringBuilder sb = new StringBuilder("{\"ok\":true,\"ready\":");
            sb.append(ok ? "true" : "false").append(",\"voices\":[");
            boolean first = true;
            if (ok && tts != null) {
                try {
                    List<android.speech.tts.Voice> vs = new ArrayList<android.speech.tts.Voice>();
                    java.util.Set<android.speech.tts.Voice> all = tts.getVoices();
                    if (all != null) {
                        for (android.speech.tts.Voice v : all) {
                            if (v == null) continue;
                            try {
                                if (v.isNetworkConnectionRequired()) continue;
                                java.util.Set<String> ft = v.getFeatures();
                                if (ft != null && (ft.contains("notInstalled") || ft.contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED))) continue;
                            } catch (Throwable t) { }
                            vs.add(v);
                        }
                    }
                    Collections.sort(vs, new Comparator<android.speech.tts.Voice>() {
                        public int compare(android.speech.tts.Voice a, android.speech.tts.Voice b) {
                            String la = a.getLocale() == null ? "" : a.getLocale().getLanguage();
                            String lb = b.getLocale() == null ? "" : b.getLocale().getLanguage();
                            boolean za = "zh".equals(la), zb = "zh".equals(lb);
                            if (za != zb) return za ? -1 : 1;
                            return String.valueOf(a.getName()).compareTo(String.valueOf(b.getName()));
                        }
                    });
                    synchronized (ttsVoiceMap) {
                        ttsVoiceMap.clear();
                        int lim = Math.min(vs.size(), 40);
                        for (int i = 0; i < lim; i++) {
                            android.speech.tts.Voice v = vs.get(i);
                            ttsVoiceMap.put(v.getName(), v);
                            if (!first) sb.append(',');
                            first = false;
                            String lg = v.getLocale() != null ? v.getLocale().toLanguageTag() : "";
                            sb.append("{\"name\":\"").append(jesc(v.getName())).append("\",\"lang\":\"").append(jesc(lg))
                              .append("\",\"def\":").append(i == 0 ? "true" : "false").append('}');
                        }
                    }
                } catch (Throwable t) { }
            }
            if (first) {
                String lg = Locale.getDefault().toLanguageTag();
                sb.append("{\"name\":\"系统默认语音\",\"lang\":\"").append(jesc(lg)).append("\",\"def\":true}");
            }
            sb.append("]}");
            sendJson(c, sb.toString());
            return;
        }
        String body = readBody(in, lines, 65536);
        String id = "", text = "", lang = "", voice = "";
        float rate = 1.0f, pitch = 1.0f;
        try {
            org.json.JSONObject o = new org.json.JSONObject(body);
            id = o.optString("id", "");
            text = o.optString("text", "");
            lang = o.optString("lang", "");
            voice = o.optString("voice", "");
            rate = (float) o.optDouble("rate", 1.0);
            pitch = (float) o.optDouble("pitch", 1.0);
        } catch (Throwable t) { }
        if (text.length() == 0 || text.length() > 4000 || id.length() == 0) { sendJson(c, "{\"ok\":false,\"err\":\"text\"}"); return; }
        if (!(rate >= 0.3 && rate <= 3)) rate = 1.0f;
        if (!(pitch >= 0.3 && pitch <= 2)) pitch = 1.0f;
        ttsEnsure();
        if (!ttsWait(6000)) { sendJson(c, "{\"ok\":false,\"err\":\"no_tts\"}"); return; }
        final String fid = id, ftext = text, flang = lang, fvoice = voice;
        final float frate = rate, fpitch = pitch;
        ttsErr = "";
        ttsStId = fid;
        ttsSt = "queued";
        runOnUiThread(new Runnable() {
            public void run() {
                try {
                    final TextToSpeech t = tts;
                    if (t == null) throw new Exception("no tts");
                    boolean voiceSet = false;
                    if (fvoice.length() > 0) {
                        android.speech.tts.Voice v = null;
                        synchronized (ttsVoiceMap) { v = ttsVoiceMap.get(fvoice); }
                        if (v != null) {
                            try { voiceSet = (t.setVoice(v) == TextToSpeech.SUCCESS); } catch (Throwable x) { voiceSet = false; }
                        }
                    }
                    if (!voiceSet) {
                        Locale loc = null;
                        try { if (flang.length() > 0) loc = Locale.forLanguageTag(flang); } catch (Throwable x) { }
                        if (loc == null) loc = Locale.getDefault();
                        int r = t.setLanguage(loc);
                        if (r == TextToSpeech.LANG_MISSING_DATA || r == TextToSpeech.LANG_NOT_SUPPORTED) {
                            t.setLanguage(Locale.getDefault());
                        }
                    }
                    t.setSpeechRate(frate);
                    t.setPitch(fpitch);
                    int q = t.speak(ftext, TextToSpeech.QUEUE_FLUSH, null, fid);
                    if (fid.equals(ttsStId)) {
                        if (q != TextToSpeech.SUCCESS) { ttsSt = "error"; ttsErr = "queue"; }
                    }
                } catch (Throwable x) {
                    if (fid.equals(ttsStId)) { ttsSt = "error"; ttsErr = String.valueOf(x.getMessage()); }
                }
            }
        });
        sendJson(c, "{\"ok\":true}");
    }

    private void ttsStopSpeak() {
        final TextToSpeech t = tts;
        if (t == null) return;
        if (ttsStId != null && !"".equals(ttsStId) && !"done".equals(ttsSt)) ttsSt = "stopped";
        runOnUiThread(new Runnable() {
            public void run() { try { t.stop(); } catch (Throwable x) { } }
        });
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
        try { if (tts != null) { tts.stop(); tts.shutdown(); } } catch (Throwable t) { }
        try { if (voice != null) voice.shutdown(); } catch (Throwable t) { }
        try { if (ai != null) ai.shutdown(); } catch (Throwable t) { }
        super.onDestroy();
    }
}
