# -*- coding: utf-8 -*-
"""把 Emendleaf 单文件 HTML 打成安卓 APK（WebView 壳 + 回环只读服务，免 Gradle 手工链）。

  javac -> d8(dex) -> aapt2(资源+assets) -> 合并 dex -> zipalign -> apksigner

用法（Python312）：
  python build_apk.py            产出 _android/Emendleaf.apk 并跑全部校验
  python build_apk.py --install  另外 adb install -r 到已连接的手机
"""
import hashlib
import io
import os
import shutil
import subprocess
import sys
import time
import zipfile

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)                      # Emendleaf/
# Android toolchain folder (JDK 17 + Android SDK build-tools 34 + platform android-34 +
# a release keystore). Point EMENDLEAF_ANDROID_BUILD at your own copy before running.
AB = os.environ.get("EMENDLEAF_ANDROID_BUILD", "").strip()
if not AB:
    raise SystemExit("Set EMENDLEAF_ANDROID_BUILD to the folder holding dl/ sdk/ and your keystore")
JDK = os.path.join(AB, "dl", "jdk-17.0.13+11")
SDK = os.path.join(AB, "sdk")
BT = os.path.join(SDK, "build-tools", "34.0.0")
ANDROID_JAR = os.path.join(SDK, "platforms", "android-34", "android.jar")
ADB = os.path.join(SDK, "platform-tools", "adb.exe")
KS = os.path.join(AB, "lanlan.keystore")
KS_PASS = os.environ.get("EMENDLEAF_KS_PASS", "lanlan2026")

HTML = os.path.join(ROOT, "Emendleaf.html")
ICO = os.path.join(ROOT, "_win", "emendleaf.ico")
JAVA = os.path.join(HERE, "MainActivity.java")
# 安卓 APK 内置 OCR 组件（assets/ocr/）：扫描版 PDF 导入即可识别，首次不用联网下载（约 28.8 MB）
# 元组：(ocrlibs 源文件名, assets/ocr/ 下的文件名 = app.js OCR_FILES 的 k, 大小, sha256)
OCRLIBS = os.path.join(HERE, "ocrlibs")
OCR_FILES = [
    ("pdf.min.js", "pdf.min.js", 377116, "978fd1b2d134a98e98966186a97777bebf87d8e770dadab1ece3687e21a5aa6c"),
    ("pdf.worker.min.js", "pdf.worker.min.js", 1133660, "38cde5311957b86bc3669f93e7d2566de333a90055ed6635bef60d9bf00e96f2"),
    ("tesseract.min.js", "tesseract.min.js", 66695, "a8e29918d098b2b06e1012bdaeffb4aec0445c5d5654709023e0bd1f442a80e8"),
    ("worker.min.js", "worker.min.js", 123724, "aca1229639fc9907d86f96e825955a2b7c5716d17f3bc3acd71f9c7ab66181fc"),
    ("tesseract-core-simd-lstm.wasm.js", "core.js", 3938657, "ce20eda9533cbed1e6c2b4276fbae1e0adc61b6754b5513084be601787b457cf"),
    ("chi_sim_std.traineddata.gz", "chi_sim.traineddata.gz", 20159757, "59388039851e4d1293d729c183fd8c1fa9bbbb959eed996e945024671e68c1d6"),
    ("eng.traineddata.gz", "eng.traineddata.gz", 2952873, "45b4cb346724ac1774f1c36f42f182b887bcdb28ebe63e6fff90ac41f3fcff91"),
]

PKG = "com.lanlan.emendleaf"
APP_NAME = "Emendleaf"
VER_NAME = "1.1.0"
VER_CODE = 110
# --debug：另装一个并存包（com.lanlan.emendleaf.dbg），debuggable + WebView 远程调试，
# 供 adb forward + CDP 在真机上跑真实触摸事件；正式包不受影响。
DBG = "--debug" in sys.argv
PKG_EFF = PKG + ".dbg" if DBG else PKG
LABEL_EFF = "Emendleaf 调试" if DBG else APP_NAME
ACT_NAME = PKG + ".MainActivity" if DBG else ".MainActivity"
DEBUGGABLE = 'android:debuggable="true"' if DBG else ""
OUT_PATH = os.path.join(HERE, "Emendleaf-dbg.apk" if DBG else "Emendleaf.apk")

os.environ["JAVA_HOME"] = JDK
os.environ["ANDROID_HOME"] = SDK
JAVAC = os.path.join(JDK, "bin", "javac.exe")
AAPT2 = os.path.join(BT, "aapt2.exe")
D8 = os.path.join(BT, "d8.bat")
ZIPALIGN = os.path.join(BT, "zipalign.exe")
APKSIGNER = os.path.join(BT, "apksigner.bat")

STAMP = int(time.time())
WD = os.path.join(AB, "build_tmp", "emendleaf_%d" % STAMP)

sys.path.insert(0, AB)
from _dex_class_list import classes_in_dex as dex_classes

MANIFEST = '''<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    package="{PKG}"
    android:versionCode="{VER_CODE}"
    android:versionName="{VER_NAME}"
    {DEBUGGABLE}>

    <uses-sdk android:minSdkVersion="21" android:targetSdkVersion="34" />

    <!-- 只有一条：WebView 加载 http://127.0.0.1:<port> 需要 INTERNET。
         应用层不发任何外网请求，服务只 bind 127.0.0.1（见 MainActivity 顶部说明）。 -->
    <uses-permission android:name="android.permission.INTERNET" />

    <application
        android:label="{APP_NAME}"
        android:icon="@mipmap/ic_launcher"
        android:debuggable="{DEBUGGABLE_BOOL}"
        android:allowBackup="false"
        android:hardwareAccelerated="true"
        android:usesCleartextTraffic="true"
        android:theme="@style/LanTheme">

        <activity
            android:name="{ACT_NAME}"
            android:exported="true"
            android:configChanges="orientation|screenSize|keyboardHidden|smallestScreenSize|screenLayout"
            android:windowSoftInputMode="adjustResize"
            android:screenOrientation="unspecified">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
    </application>
</manifest>
'''


def sh(cmd, ok_codes=(0,)):
    if cmd[0].endswith(".bat"):
        cmd = ["cmd", "/c"] + cmd
    r = subprocess.run(cmd, capture_output=True, text=True,
                       encoding="utf-8", errors="replace")
    if r.returncode not in ok_codes:
        raise RuntimeError("命令失败: %s\n%s\n%s" % (" ".join(cmd),
                                                    r.stdout[-1500:], r.stderr[-1500:]))
    return (r.stdout or "") + (r.stderr or "")


def md5(p):
    return hashlib.md5(open(p, "rb").read()).hexdigest()


def check_tools():
    need = [(JAVAC, "javac"), (AAPT2, "aapt2"), (D8, "d8.bat"),
            (ZIPALIGN, "zipalign"), (APKSIGNER, "apksigner.bat"),
            (ANDROID_JAR, "android.jar"), (KS, "lanlan.keystore"),
            (ADB, "adb")]
    miss = [n for p, n in need if not os.path.exists(p)]
    if miss:
        print("!! 缺构建工具:", ", ".join(miss))
        sys.exit(1)
    print("构建工具齐备 ✓")


def main():
    check_tools()
    for p in (HTML, ICO, JAVA):
        if not os.path.isfile(p):
            print("!! 缺少", p)
            sys.exit(1)
    for src, key, size, sha in OCR_FILES:
        fp = os.path.join(OCRLIBS, src)
        if not os.path.isfile(fp):
            print("!! 缺少 OCR 组件", fp)
            sys.exit(1)
        _b = open(fp, "rb").read()
        if len(_b) != size or hashlib.sha256(_b).hexdigest() != sha:
            print("!! OCR 组件不符合预期（大小或 sha256）：", src, len(_b))
            sys.exit(1)

    if os.path.exists(WD):
        shutil.rmtree(WD, ignore_errors=True)
    os.makedirs(WD, exist_ok=True)

    # 1. manifest
    man = (MANIFEST.replace("{PKG}", PKG_EFF).replace("{APP_NAME}", LABEL_EFF)
           .replace("{VER_NAME}", VER_NAME).replace("{VER_CODE}", str(VER_CODE))
           .replace("{DEBUGGABLE_BOOL}", "true" if DBG else "false")
           .replace("{ACT_NAME}", ACT_NAME).replace("{DEBUGGABLE}", DEBUGGABLE))
    io.open(os.path.join(WD, "AndroidManifest.xml"), "w", encoding="utf-8").write(man)

    # 2. res（浅色纸底，与页面默认主题一致，避免启动白闪）
    res = os.path.join(WD, "res")
    os.makedirs(os.path.join(res, "values"), exist_ok=True)
    io.open(os.path.join(res, "values", "colors.xml"), "w", encoding="utf-8").write(
        '<?xml version="1.0" encoding="utf-8"?>\n<resources>\n'
        '    <color name="bg">#F6F4EE</color>\n</resources>\n')
    io.open(os.path.join(res, "values", "themes.xml"), "w", encoding="utf-8").write(
        '<?xml version="1.0" encoding="utf-8"?>\n<resources>\n'
        '    <style name="LanTheme" parent="android:Theme.Material.Light.NoActionBar">\n'
        '        <item name="android:windowBackground">@color/bg</item>\n'
        '        <item name="android:statusBarColor">@color/bg</item>\n'
        '        <item name="android:navigationBarColor">@color/bg</item>\n'
        '    </style>\n</resources>\n')
    v23 = os.path.join(res, "values-v23")
    os.makedirs(v23, exist_ok=True)
    io.open(os.path.join(v23, "themes.xml"), "w", encoding="utf-8").write(
        '<?xml version="1.0" encoding="utf-8"?>\n<resources>\n'
        '    <style name="LanTheme" parent="android:Theme.Material.Light.NoActionBar">\n'
        '        <item name="android:windowBackground">@color/bg</item>\n'
        '        <item name="android:statusBarColor">@color/bg</item>\n'
        '        <item name="android:navigationBarColor">@color/bg</item>\n'
        '        <item name="android:windowLightStatusBar">true</item>\n'
        '    </style>\n</resources>\n')

    # 3. 图标（由 _win/emendleaf.ico 生成各 dpi）
    from PIL import Image
    im = Image.open(ICO).convert("RGBA")
    for dpi, size in {"mdpi": 48, "hdpi": 72, "xhdpi": 96,
                      "xxhdpi": 144, "xxxhdpi": 192}.items():
        d = os.path.join(res, "mipmap-" + dpi)
        os.makedirs(d, exist_ok=True)
        im.resize((size, size), Image.LANCZOS).save(os.path.join(d, "ic_launcher.png"))
    print("图标已生成（源 emendleaf.ico %s）" % (im.size,))

    # 4. assets
    assets = os.path.join(WD, "assets")
    os.makedirs(assets, exist_ok=True)
    shutil.copy2(HTML, os.path.join(assets, "index.html"))
    print("内嵌页面 index.html  %d B  md5 %s" % (os.path.getsize(HTML), md5(HTML)[:8]))
    ocr_dir = os.path.join(assets, "ocr")
    os.makedirs(ocr_dir, exist_ok=True)
    ocr_bytes = 0
    for src, key, size, sha in OCR_FILES:
        shutil.copy2(os.path.join(OCRLIBS, src), os.path.join(ocr_dir, key))
        ocr_bytes += size
    print("内嵌 OCR 组件 assets/ocr/  %d 个文件 %d B（约 %.1f MB）" % (len(OCR_FILES), ocr_bytes, ocr_bytes / 1048576.0))

    # 5. javac -> d8
    src_pkg = os.path.join(WD, "src", "com", "lanlan", "emendleaf")
    os.makedirs(src_pkg, exist_ok=True)
    java_dst = os.path.join(src_pkg, "MainActivity.java")
    shutil.copy2(JAVA, java_dst)
    cls = os.path.join(WD, "classes")
    sh([JAVAC, "-encoding", "UTF-8", "-source", "8", "-target", "8",
        "-classpath", ANDROID_JAR, "-d", cls, java_dst])
    dex_dir = os.path.join(WD, "dex")
    os.makedirs(dex_dir, exist_ok=True)
    cls_files = []
    for dp, dn, fn in os.walk(cls):
        for f in fn:
            if f.endswith(".class"):
                cls_files.append(os.path.join(dp, f))
    cls_files.sort()
    print("javac 产出 %d 个 class：%s" % (
        len(cls_files), ", ".join(os.path.basename(x) for x in cls_files)))
    sh([D8, "--release", "--lib", ANDROID_JAR, "--output", dex_dir] + cls_files)

    # 6. aapt2 link
    reszip = os.path.join(WD, "res.zip")
    sh([AAPT2, "compile", "--dir", res, "-o", reszip])
    base = os.path.join(WD, "base.apk")
    sh([AAPT2, "link", "-o", base, "--manifest", os.path.join(WD, "AndroidManifest.xml"),
        "-I", ANDROID_JAR, "-A", assets, reszip])

    # 7. 合并 dex
    dexfile = os.path.join(dex_dir, "classes.dex")
    if not os.path.exists(dexfile):
        dexfile = os.path.join(dex_dir, [f for f in os.listdir(dex_dir)
                                         if f.endswith(".dex")][0])
    with zipfile.ZipFile(base, "a", zipfile.ZIP_DEFLATED) as z:
        z.write(dexfile, "classes.dex")

    # 8. zipalign + 签名
    aligned = os.path.join(WD, "aligned.apk")
    sh([ZIPALIGN, "-f", "4", base, aligned])
    tmp_out = os.path.join(WD, "Emendleaf-signed.apk")
    sh([APKSIGNER, "sign", "--ks", KS, "--ks-pass", "pass:" + KS_PASS,
        "--out", tmp_out, aligned])
    OUT_APK = OUT_PATH
    shutil.copy2(tmp_out, OUT_APK)

    # ── 校验 ──────────────────────────────────────────────────────────
    print("\n" + "=" * 74)
    ok, bad = [], []

    def ck(name, cond, extra=""):
        (ok if cond else bad).append(name)
        print("  %s %-44s %s" % ("OK  " if cond else "FAIL", name, extra))

    ck("APK 产出", os.path.isfile(OUT_APK), "%.2f MB / %d B" % (os.path.getsize(OUT_APK) / 1048576.0, os.path.getsize(OUT_APK)))

    v = sh([APKSIGNER, "verify", "--print-certs", OUT_APK])
    ck("签名有效", "Signer #1 certificate DN" in v,
       [l.strip()[:60] for l in v.splitlines() if "DN:" in l][:1])

    badging = sh([AAPT2, "dump", "badging", OUT_APK])
    ck("包名对", "package: name='%s'" % PKG_EFF in badging, PKG_EFF)
    ck("应用名对", "application-label:'%s'" % LABEL_EFF in badging, LABEL_EFF)
    ck("版本名/版本号 %s / %d" % (VER_NAME, VER_CODE),
       "versionName='%s'" % VER_NAME in badging and "versionCode='%d'" % VER_CODE in badging)
    _allow = {"android.permission.INTERNET"}
    _got = {l.split("'")[1] for l in badging.splitlines() if "uses-permission:" in l}
    ck("权限恰好 1 条（仅 INTERNET，无存储/相机/录音/定位）",
       _got == _allow, sorted(_got) if _got == _allow else ("实测: %s" % sorted(_got)))
    ck("不开 adb backup（allowBackup=false）",
       "allowBackup(0x01010280)=false" in sh([AAPT2, "dump", "xmltree", OUT_APK,
                                              "--file", "AndroidManifest.xml"]))
    _dex_txt = open(dexfile, "rb").read().decode("utf-8", "ignore")
    ck("没有第三方 SDK（dex 里只有本包类）",
       not any(k in _dex_txt for k in ("Lcom/umeng", "Lcom/tencent", "Lcom/qq/e", "Lcom/bytedance",
                                        "Lcom/alibaba", "Lcom/google/android/gms", "io/reactivex",
                                        "okhttp3", "Lcom/facebook")))
    ck("有启动图标入口", "launchable-activity" in badging)
    ck("最低支持 Android 5.0", "sdkVersion:'21'" in badging)

    with zipfile.ZipFile(OUT_APK) as z:
        names = z.namelist()
        ck("assets 里有 index.html", "assets/index.html" in names)
        _omiss = [k for _s, k, sz, _h in OCR_FILES
                  if ("assets/ocr/" + k) not in names or z.getinfo("assets/ocr/" + k).file_size != sz]
        ck("assets/ocr/ 内置 OCR 组件齐全（7 个文件、大小一致）", not _omiss, _omiss if _omiss else "%d B" % sum(x[2] for x in OCR_FILES))
        ck("dex 在里面", any(n.startswith("classes") and n.endswith(".dex") for n in names))
        _defined = set(dex_classes(z.read("classes.dex")))
        _want = {"L" + os.path.relpath(f, cls).replace(os.sep, "/")[:-6] + ";"
                 for f in cls_files}
        _miss = sorted(_want - _defined)
        ck("dex 定义了全部类（含匿名内部类 $1..$N）", not _miss,
           _miss if _miss else "%d 个" % len(_defined))
        raw = z.read("assets/index.html")
        ck("内嵌页面与源文件逐字节一致", raw == open(HTML, "rb").read(),
           "%d B / md5 %s" % (len(raw), hashlib.md5(raw).hexdigest()[:8]))
        txt = raw.decode("utf-8", "replace")
        ck("页里是 1.1.0", "VERSION: '1.1.0'" in txt)
        ck("页里有段距设置", 'data-key="ps"' in txt)
        ck("页里有左右半屏翻页与长按编辑", "readerZone" in txt and "tapTurn" in txt)
        ck("页里有返回键钩子 __elBack", "__elBack" in txt)
        ck("页里有 0.12 简繁 / 点击区域 / 文件夹导入 / 音量键钩子",
           all(k in txt for k in ('data-key="trad"', 'data-key="tapZone"', 'id="optSysTheme"',
                                  'id="optIndent"', 'id="optJustify"', 'id="optVolTurn"',
                                  'id="dirFile"', 'webkitdirectory', 'importFolderList',
                                  'function shCoverHTML', 'function tradOf', 'window.__elVol')))
        ck("页里有 0.13 右键菜单 / 快捷键 / 本机模型入口 / 解释人物",
           all(k in txt for k in ('id="ctxMenu"', 'function onCtxMenu', 'function ctxSBarHTML',
                                  'function ctxPageHTML', 'function ctxShelfHTML', 'function explainPerson',
                                  'function aiProbeRun', 'id="aiLocalBox"', 'OLLAMA_ORIGINS')))
        ck("页里有 0.14 离线伴读一键下载入口（半内置 · 仅 Windows 有运行组件）",
           all(k in txt for k in ('function lxBuiltinBlockHTML', 'function lxUsePreset', 'function lxEnsure',
                                  'id="lxBox"', 'data-act="lxUse"', 'Qwen2.5-1.5B-Instruct',
                                  'Qwen3-0.6B', 'Qwen3.5-2B', '0.99 GB', '0.40 GB', '1.28 GB', '半内置')))
        ck("页里有 0.15 顶栏主题 / 语言 / 沉浸与朗读",
           all(k in txt for k in ('data-act="toggleThemePop"', 'data-act="toggleLang"', 'aria-hidden="true">EN</span>', 'data-act="toggleImmersive"', 'data-act="openBandu"',
                                  'data-act="ttsToggle"', 'id="ttsVoiceSel"', 'data-key="ttsRate"',
                                  'function ttsStart', 'function setImmersive', 'function ttsSents',
                                  'data-act="selColor"', 'data-act="sbSelPara"', 'function ctxTtsRun', 'function selInfo', 'function applySelMark'))
           and 'EN中文' not in txt)
        ck("页里有 0.16 更强档 Qwen3.5-2B（三档）、0.17 角色声线 / 人物对话、0.18–0.20 导师团、1.0 人物/关系强化（三包，清朗已撤下）与 1.1 扫描版 PDF 本机 OCR",
           all(k in txt for k in ('v1.1.0 · 单文件 HTML', '扫描版 PDF 本机 OCR', 'pdfjs-dist', 'tesseract.js', "strong: { name: 'Qwen3.5-2B'", '1280835840',
                                  "['strong', 'main', 'small']", 'Qwen3.5-2B Q4_K_M 约 1.28 GB',
                                  'function vpOnMsg', 'function vttsSidFor', 'function roleSend',
                                  'data-act="vpDownload"', '和 TA 对话',
                                  'function mtBanduHTML', 'function mtAskOpen', 'function mtRoundOpen',
                                  'function mtSocOpen', 'function mtQuizOpen', 'function mtReviewOpen',
                                  'MENTORS: MENTORS', '导师圆桌', '问导师',
                                  'function bioOpen', 'function relRead', 'function paOpen',
                                  'function stNoteHTML', 'function dayReview', 'function exportStudy',
                                  '人物小传', '关系解读', '整书学习卡')) 
           and 'Emendleaf-VoicePack-kokoro24.zip' not in txt
           and '高保真 · 24 kHz' in txt and 'kokoro24hq' in txt
           and '清朗 · 24 kHz' in txt and '撤下' in txt)

    # ── 安全断言（只看有效代码行）────────────────────────────────────
    _java = io.open(JAVA, encoding="utf-8").read()
    _code = "\n".join(l for l in _java.splitlines()
                      if not l.strip().startswith(("*", "//", "/*", "*/")))
    ck("不用 addJavascriptInterface（不留 JS 桥）",
       "addJavascriptInterface" not in _code and "addJavascriptInterface" not in _dex_txt)
    ck("写口 /__save 必须带令牌", "/__save" in _code and "saveToken" in _code and "令牌不对" in _code)
    ck("令牌每次启动随机生成", "UUID.randomUUID()" in _code and "saveToken = " in _code)
    ck("写口校验同源 Origin", "来源不对" in _code and "origin" in _code.lower())
    ck("文件名净化 + 后缀白名单（epub/txt/md/json/csv）",
       "safeName" in _code and "DOC_EXT" in _code and "|epub|txt|md|json|csv|" in _code)
    ck("只往「下载」目录写", "DIRECTORY_DOWNLOADS" in _code and 'ALBUM = "Emendleaf"' in _code)
    ck("权限请求一律拒绝", "r.deny()" in _code)
    ck("服务只 bind 127.0.0.1", 'getByName("127.0.0.1")' in _code)
    ck("没有任何外连（无 URLConnection / HttpClient / Socket 连接）",
       "HttpURLConnection" not in _code and "openConnection" not in _code
       and "new Socket(" not in _code and "android.net.http" not in _code)
    ck("返回键交给页面 __elBack", "__elBack" in _code and "onBackPressed" in _code)
    ck("音量键交给页面：/__vol 开关 + onKeyDown 调 __elVol",
       "/__vol" in _code and "volKeys" in _code and "onKeyDown" in _code and "__elVol" in _code)
    ck("文件选择器白名单含 PDF / DOCX / HTML / MOBI（缺 PDF 时系统选择器里是灰色不可选）",
       "EXTRA_MIME_TYPES" in _code and '"application/pdf"' in _code
       and "officedocument.wordprocessingml.document" in _code and '"text/html"' in _code
       and "x-mobipocket-ebook" in _code)

    print("-" * 74)
    print("通过 %d / %d" % (len(ok), len(ok) + len(bad)))
    for b in bad:
        print("  · ", b)
    print("\n产物: %s  %d B  md5 %s" % (OUT_APK, os.path.getsize(OUT_APK), md5(OUT_APK)[:8]))

    if DBG:
        print("【调试包】包名 %s，debuggable + WebView 远程调试；正式包另见 Emendleaf.apk" % PKG_EFF)
    if "--install" in sys.argv and not bad:
        devs = sh([ADB, "devices"])
        print("adb devices:\n" + devs.strip())
        if "\tdevice" not in devs:
            print("!! 没有已授权的设备，跳过安装")
        else:
            r = subprocess.run([ADB, "install", "-r", OUT_APK], capture_output=True,
                               text=True, encoding="utf-8", errors="replace")
            print("adb install:", (r.stdout or "").strip(), (r.stderr or "").strip())
    return 0 if not bad else 3


if __name__ == "__main__":
    sys.exit(main())
