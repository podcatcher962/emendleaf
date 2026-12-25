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
import re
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
if not AB:/n    raise SystemExit("Set EMENDLEAF_ANDROID_BUILD to the folder holding dl/ sdk/ and your keystore")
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

# 1.3 安卓离线声线：sherpa-onnx 2.0.4（与 Windows 版 2.0.1 同为 2.x）的 arm64-v8a 原生库（打进 APK lib/arm64-v8a/）、
# 官方 Java 包装 classes.jar、以及它运行时需要的 kotlin 标准库（两者只进 dex，约 1.9 MB）。
VOICELIBS = os.path.join(HERE, "voicelibs")
VOICE_SOS = [
    ("libonnxruntime.so", 22249560, "33847ad43bffe204699fd4a27f7f3603452a8cdaf2f9a44983a0bc31ffcf2da1"),
    ("libsherpa-onnx-c-api.so", 6535656, "bec2eeb657c96ed3bc50c309f7b3b7056d388d3cdc657f9404905f9069553751"),
    ("libsherpa-onnx-cxx-api.so", 1490296, "365a6af356ab2932dbaaa1712a759f507ef75788248c2ddc5b6b82d2c02affab"),
    ("libsherpa-onnx-jni.so", 6957408, "1df70a2f964d0a5d0ecc91c68fb989c2d3e65a012da20d64e7118994dac49853"),
]
VOICE_JARS = [
    ("sherpa-classes.jar", 263418, "9a265f3a7f9e3c28aaa2f7922f4725d33b4b0b7e72f565851b841e0333dfd4b3"),
    ("kotlin-stdlib.jar", 1718956, "858b902696da9cf585ab9d98ffc1c2712269828354dfe9107e3711b084a36468"),
]
JAVA2 = os.path.join(HERE, "VoiceHost.java")
JAVA3 = os.path.join(HERE, "AiHost.java")

# 1.4 安卓半内置离线伴读：llama.cpp b13565 的 arm64-v8a 运行组件（只留 llama-server 及其依赖，去掉调试段；
# 不打模型）。模型由用户在页面点「下载并使用」时从 hf-mirror / huggingface 下载，存应用私有目录 files/models/。
LLAMALIBS = os.path.join(HERE, "llamalibs")
LLAMA_SOS = [
    ("libllama-server.so", 5800, "18224e69bddcf3c373acd836d261fb513fba78ad549a5a34381271ad053dc572"),
    ("libllama-server-impl.so", 8480736, "1ca6018e39da802dcaec58fbfcf60b8ce03cc9406189a246c6d005ea365a9105"),
    ("libllama-common.so", 6502368, "19be52f7c0c865845f682995e64c1ab8f1083bb370b4fcbe27939b46f6f04c73"),
    ("libllama.so", 4823008, "5bf697d49b9f6d29d21dd8eed75f3c5a0421fe7b9b69fc724e59fe3cca8760cd"),
    ("libmtmd.so", 2619360, "dc6c14994a977dd03ae414130381221e3c9a787f36967e1f425c27fd5d1d9750"),
    ("libggml.so", 669664, "70a9fdaff85f6f01e8c0fe9e6431c7eb4afd7f742809212d5dfe24b5fbe150dd"),
    ("libggml-base.so", 1116208, "a3234669d7a4ac8a314fc8502936923d5e8c38769289dda5bdc178e0af6651ca"),
    ("libggml-cpu-android_armv8.0_1.so", 1075168, "0b67c4f8da7ccb7e6d0e465b100512b9095f11e028448e74c6727a62860aa2f7"),
    ("libggml-cpu-android_armv8.2_1.so", 1107856, "8a30f12dfa37667c273be5aa3c21128c9cede53d44d76cf5bd4415aeb2bd7b99"),
    ("libggml-cpu-android_armv8.2_2.so", 1111952, "dc550453bdd5b349d035316e37e155155df86a940be785266a04bea219deb3dd"),
    ("libggml-cpu-android_armv8.6_1.so", 1124240, "7ea7c82528fc96d92e59fd656e1916718728112e3c3755145670cbbb00304509"),
    ("libggml-cpu-android_armv9.0_1.so", 1136528, "46e7d5537ff61f5e808fcae7767f03f1008819078353bb18f9985a8673e4bc04"),
    ("libggml-cpu-android_armv9.2_1.so", 1136528, "4c1e363731b8f802d1b7c98769f62877e139f1d1cdf2e071246fcd4742e830c1"),
    ("libggml-cpu-android_armv9.2_2.so", 1136528, "10d5ccc782722f907377d6a1dde722edba549d446d3a5a5ea27eb3a0acff065d"),
]

PKG = "com.lanlan.emendleaf"
APP_NAME = "Emendleaf"
VER_NAME = "1.8.1"
VER_CODE = 181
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

    <!-- 1.2：绑定手机自带的朗读引擎（TextToSpeech）。Android 11+ 需要声明可见性，否则 onInit 直接失败。 -->
    <queries>
        <intent>
            <action android:name="android.intent.action.TTS_SERVICE" />
        </intent>
    </queries>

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
    for p in (HTML, ICO, JAVA, JAVA2, JAVA3):
        if not os.path.isfile(p):
            print("!! 缺少", p)
            sys.exit(1)
    for nm, size, sha in VOICE_SOS + VOICE_JARS:
        fp = os.path.join(VOICELIBS, nm)
        if not os.path.isfile(fp):
            print("!! 缺少声线运行时", fp)
            sys.exit(1)
        _b = open(fp, "rb").read()
        if len(_b) != size or hashlib.sha256(_b).hexdigest() != sha:
            print("!! 声线运行时不符（大小或 sha256）：", nm, len(_b))
            sys.exit(1)
    for nm, size, sha in LLAMA_SOS:
        fp = os.path.join(LLAMALIBS, nm)
        if not os.path.isfile(fp):
            print("!! 缺少离线伴读运行组件", fp)
            sys.exit(1)
        _b = open(fp, "rb").read()
        if len(_b) != size or hashlib.sha256(_b).hexdigest() != sha:
            print("!! 离线伴读运行组件不符（大小或 sha256）：", nm, len(_b))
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
    java2_dst = os.path.join(src_pkg, "VoiceHost.java")
    java3_dst = os.path.join(src_pkg, "AiHost.java")
    shutil.copy2(JAVA, java_dst)
    shutil.copy2(JAVA2, java2_dst)
    shutil.copy2(JAVA3, java3_dst)
    cls = os.path.join(WD, "classes")
    jars = [os.path.join(VOICELIBS, nm) for nm, _s, _h in VOICE_JARS]
    cp = ANDROID_JAR + os.pathsep + os.pathsep.join(jars)
    sh([JAVAC, "-encoding", "UTF-8", "-source", "8", "-target", "8",
        "-classpath", cp, "-d", cls, java_dst, java2_dst, java3_dst])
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
    sh([D8, "--release", "--lib", ANDROID_JAR, "--output", dex_dir] + cls_files + jars)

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
        for nm, _s, _h in VOICE_SOS:
            z.write(os.path.join(VOICELIBS, nm), "lib/arm64-v8a/" + nm)
        for nm, _s, _h in LLAMA_SOS:
            z.write(os.path.join(LLAMALIBS, nm), "lib/arm64-v8a/" + nm)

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
    ck("没有统计/广告 SDK（dex 只有本包、sherpa-onnx 官方包装与 kotlin 标准库）",
       not any(k in _dex_txt for k in ("Lcom/umeng", "Lcom/tencent", "Lcom/qq/e", "Lcom/bytedance",
                                        "Lcom/alibaba", "Lcom/google/android/gms", "io/reactivex",
                                        "okhttp3", "Lcom/facebook"))
       and "Lcom/k2fsa/sherpa/onnx/OfflineTts;" in _dex_txt
       and "Lkotlin/jvm/internal/Intrinsics;" in _dex_txt)
    ck("有启动图标入口", "launchable-activity" in badging)
    ck("最低支持 Android 5.0", "sdkVersion:'21'" in badging)

    with zipfile.ZipFile(OUT_APK) as z:
        names = z.namelist()
        ck("assets 里有 index.html", "assets/index.html" in names)
        _omiss = [k for _s, k, sz, _h in OCR_FILES
                  if ("assets/ocr/" + k) not in names or z.getinfo("assets/ocr/" + k).file_size != sz]
        ck("assets/ocr/ 内置 OCR 组件齐全（7 个文件、大小一致）", not _omiss, _omiss if _omiss else "%d B" % sum(x[2] for x in OCR_FILES))
        _smiss = [nm for nm, sz, _h in VOICE_SOS
                  if ("lib/arm64-v8a/" + nm) not in names
                  or z.getinfo("lib/arm64-v8a/" + nm).file_size != sz]
        ck("lib/arm64-v8a 内置声线运行时（sherpa-onnx 2.0.4 四个 .so，大小一致）", not _smiss,
           _smiss if _smiss else "%d B" % sum(x[1] for x in VOICE_SOS))
        _lmiss = [nm for nm, sz, _h in LLAMA_SOS
                  if ("lib/arm64-v8a/" + nm) not in names
                  or z.getinfo("lib/arm64-v8a/" + nm).file_size != sz]
        ck("lib/arm64-v8a 内置离线伴读运行组件（llama.cpp b13565：libllama-server.so + 依赖 13 个，去调试段，不含模型）",
           not _lmiss, _lmiss if _lmiss else "%d B（约 %.1f MB）" % (sum(x[1] for x in LLAMA_SOS), sum(x[1] for x in LLAMA_SOS) / 1048576.0))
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
        ck("页里是 1.8.1", "VERSION: '1.8.1'" in txt)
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
        ck("页里有 0.14 离线伴读一键下载入口（半内置 · Windows 版与安卓版都有运行组件）",
           all(k in txt for k in ('function lxBuiltinBlockHTML', 'function lxUsePreset', 'function lxEnsure',
                                  'id="lxBox"', 'data-act="lxUse"', 'Qwen2.5-1.5B-Instruct',
                                  'Qwen3-0.6B', 'Qwen3.5-2B', '0.99 GB', '0.40 GB', '1.28 GB', '半内置')))
        ck("页里有 0.15 顶栏主题 / 语言 / 沉浸与朗读",
           all(k in txt for k in ('data-act="toggleThemePop"', 'data-act="toggleLang"', 'aria-hidden="true">EN</span>', 'data-act="toggleImmersive"', 'data-act="openBandu"',
                                  'data-act="ttsToggle"', 'id="ttsVoiceSel"', 'data-key="ttsRate"',
                                  'function ttsStart', 'function setImmersive', 'function ttsSents',
                                  'data-act="selColor"', 'data-act="sbSelPara"', 'function ctxTtsRun', 'function selInfo', 'function applySelMark'))
           and 'EN中文' not in txt)
        ck("页里有 1.3 安卓声线桥钩子（vpBind 等 shim 出现再绑、__elVoice 标记不冒充桌面宿主）",
           all(k in txt for k in ('function vpBind', 'VP.bound', '__elVoice', '__elVoiceShim')) is False
           and all(k in txt for k in ('function vpBind', 'VP.bound', '__elVoice')))
        ck("页里有 0.16 更强档 Qwen3.5-2B（三档）、0.17 角色声线 / 人物对话、0.18–0.20 导师团、1.0 人物/关系强化（三包，清朗已撤下）、1.1 扫描版 PDF 本机 OCR 与 1.2 安卓朗读 / 声线包文案",
           all(k in txt for k in ('v1.8.1 · 单文件 HTML', '扫描版 PDF 本机 OCR', '1.2 做的是<b>安卓版的朗读</b>', '安卓 APK 与 Windows 版里内置', '安卓版接入手机自带的系统语音', 'pdfjs-dist', 'tesseract.js', "max: { name: 'Qwen3.5-4B'", "strong: { name: 'Qwen3.5-2B'", '2740937888', 'aiLocalBig', '1280835840',
                                  "['max', 'strong']", 'Qwen3.5-2B Q4_K_M 约 1.28 GB',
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
    ck("1.5 安卓文件夹导入：系统文件夹选择器 /__pickfolder 与 /__doc 要令牌、只读、只放行本次枚举的 uri", 
       all(k in _code for k in ("/__pickfolder", "/__pickfolder/state", "/__doc", "ACTION_OPEN_DOCUMENT_TREE",
                               "docAllow", "docExtOk", "injectDirBridge", "takePersistableUriPermission"))
       and 'if (!ttsTokOk(lines, query)) { err(c, 403' in _code)
    ck("1.5 页面侧：四种关系图 + 缩放平移 + 导出 PNG/SVG + 安卓文件夹桥 + 返回键回主页", 
       all(k in txt for k in ('id="gStage"', 'function gBuildFocus', 'function gBuildGroup', 'function gBuildForce',
                              'function gBuildTree', 'function gBindView', 'function gViewInit', 'graphExportPNG',
                              'graphExportSVG', 'id="gPager"', 'id="gLegend"', '__elDirBridge', 'gPage'))
       and "VERSION: '1.8.1'" in txt)
    ck("音量键交给页面：/__vol 开关 + onKeyDown 调 __elVol",
       "/__vol" in _code and "volKeys" in _code and "onKeyDown" in _code and "__elVol" in _code)
    ck("1.2 安卓壳接系统语音：/__tts 要令牌、只用本机 TTS、页面注入 shim 替代 speechSynthesis",
       "/__tts" in _code and "/__ttsstate" in _code and "ttsTokOk" in _code
       and "TextToSpeech" in _code and "injectTtsShim" in _code and "speechSynthesis" in _code
       and "getNetworkConnectionRequired" not in _code and "setVoice" in _code
       and "android.intent.action.TTS_SERVICE" in MANIFEST)
    ck("TTS 只列本地语音（不联网），不新增任何权限",
       "isNetworkConnectionRequired" in _code and _got == {"android.permission.INTERNET"})
    ck("文件选择器白名单含 PDF / DOCX / HTML / MOBI（缺 PDF 时系统选择器里是灰色不可选）",
       "EXTRA_MIME_TYPES" in _code and '"application/pdf"' in _code
       and "officedocument.wordprocessingml.document" in _code and '"text/html"' in _code
       and "x-mobipocket-ebook" in _code)
    _vh = io.open(JAVA2, encoding="utf-8").read()
    _vcode = "\n".join(l for l in _vh.splitlines()
                        if not l.strip().startswith(("*", "//", "/*", "*/")))
    _urls = re.findall(r'https://[A-Za-z0-9./_-]+', _vcode)
    _base = "https://github.com/podcatcher962/emendleaf/releases/latest/download/"
    ck("1.3 安卓离线声线：VoiceHost 用 sherpa-onnx 本机合成；下载只连三个固定源（github 直连 / gh-proxy.com / gh-proxy.org）",
       "OfflineTts" in _vcode and "generate(" in _vcode and _base in _vcode
       and '"https://gh-proxy.com/" + REL + zip' in _vcode and '"https://gh-proxy.org/" + REL + zip' in _vcode
       and len(_urls) > 0 and all(u.startswith(_base) or u in ("https://gh-proxy.com/", "https://gh-proxy.org/") for u in _urls),
       "%d 个地址" % len(set(_urls)))
    ck("声线模型只落应用私有目录 files/voices，校验 sha256 后才解压；只解 prefix/ 下文件、拒 .. 与反斜杠",
       '"voices"' in _vcode and "getFilesDir()" in _vcode and "sha256(" in _vcode
       and "MessageDigest" in _vcode and "ZipInputStream" in _vcode and 'contains("..")' in _vcode
       and "startsWith(p.prefix)" in _vcode)
    ck("声线桥 /__voice 要令牌 + 只走 voice（__elVoice 标记：OCR / 本机模型不把安卓当桌面宿主）",
       "/__voice" in _code and "/__voice/events" in _code and "injectVoiceShim" in _code
       and "__elVoice" in _code and "ttsTokOk" in _code)
    ck("主程序（MainActivity）仍无任何外连；外连只在 VoiceHost（声线包）与 AiHost（离线模型下载 / 本机服务探测）里",
       "HttpURLConnection" not in _code and "openConnection" not in _code and "new Socket(" not in _code
       and "HttpURLConnection" in _vcode and "openConnection" in _vcode)
    _ah = io.open(JAVA3, encoding="utf-8").read()
    _acode = "\n".join(l for l in _ah.splitlines()
                         if not l.strip().startswith(("*", "//", "/*", "*/")))
    _aurls = re.findall(r'https://[A-Za-z0-9./_-]+', _acode)
    ck("1.4 安卓半内置离线伴读：AiHost 三档模型与 Windows 一致、只留 Qwen3.5-2B 一档、只连 hf-mirror / huggingface 固定两源",
       all(k in _acode for k in ("Qwen3.5-2B",
                                  "1280835840",
                                  "aaf42c8b7c3cab2bf3d69c355048d4a0ee9973d48f16c731c0520ee914699223"))
       and all(k not in _acode for k in ("Qwen2.5-1.5B-Instruct", "Qwen3-0.6B", "986048768", "396705472",
                                         "1adf0b11065d8ad2e8123ea110d1ec956dab4ab038eab665614adba04b6c3370",
                                         "ac2d97712095a558e31573f62f466a3f9d93990898b0ec79d7c974c1780d524a",
                                         "\"main\"", "\"small\""))
       and _aurls and all(u in ("https://hf-mirror.com/", "https://huggingface.co/") for u in set(_aurls)),
       "%d 个地址" % len(set(_aurls)))
    ck("离线伴读模型只落应用私有目录 files/models，校验 sha256 后才改名；运行组件从 nativeLibraryDir 的 libllama-server.so 起、只绑 127.0.0.1",
       '"models"' in _acode and "getFilesDir()" in _acode and "sha256(" in _acode and "MessageDigest" in _acode
       and "nativeLibraryDir" in _acode and "libllama-server.so" in _acode
       and "127.0.0.1" in _acode and "\"--host\"" in _acode)
    ck("本机模型代理 /__llama/v1 只放行本壳来源（Origin / Referer 同源），其它来源 403",
       "/__llama/v1" in _code and "ai.proxy(" in _code
       and 'origin:' in _acode and 'referer:' in _acode and "403" in _acode and "来源不对" in _acode)
    ck("影子桥同时接 voice 与 llama（__elLlama 标记），事件轮询 /__llama/events 要令牌",
       "__elLlama" in _code and "/__llama/events" in _code and "handleLlama" in _code
       and "injectVoiceShim" in _code and "__elVoice" in _code)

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
