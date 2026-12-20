# -*- coding: utf-8 -*-
"""Build dist/Emendleaf.exe (PyInstaller onefile, windowed).

Run with Python 3.12 (the interpreter that has PyInstaller 6.20 + pythonnet + pywebview's WebView2 interop DLLs):
    python build.py        # Python 3.12 with the build dependencies installed
"""
import hashlib
import importlib.util
import os
import re
import shutil
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent


def main():
    spec = importlib.util.find_spec('webview')
    if not spec or not spec.origin:
        raise SystemExit('pywebview package not found; it supplies the WebView2 interop DLLs')
    lib = Path(spec.origin).parent / 'lib'
    core = lib / 'Microsoft.Web.WebView2.Core.dll'
    wf = lib / 'Microsoft.Web.WebView2.WinForms.dll'
    loader = lib / 'runtimes' / 'win-x64' / 'native' / 'WebView2Loader.dll'
    for p in (core, wf, loader):
        if not p.is_file():
            raise SystemExit('missing ' + str(p))
    html = ROOT / 'Emendleaf.html'
    if not html.is_file():
        raise SystemExit('missing ' + str(html))
    # 0.14: the llama.cpp runner ships inside the EXE (llama-server.exe + DLLs).
    # Put the unzipped llama.cpp win-cpu-x64 build in _win/llama/ before building.
    llama_dir = HERE / 'llama'
    if not (llama_dir / 'llama-server.exe').is_file():
        raise SystemExit('missing llama runner: unzip llama.cpp win-cpu-x64 into ' + str(llama_dir))
    # 0.17: the sherpa-onnx voice runtime (pyd + DLLs) ships inside the EXE;
    # the voice model itself (the pack) is downloaded on demand.
    voice_dir = HERE / 'voice'
    if not voice_dir.is_dir() or not any(p.name.startswith('_sherpa_onnx') for p in voice_dir.iterdir()):
        raise SystemExit('missing voice runtime (sherpa-onnx pyd + DLLs) in ' + str(voice_dir))
    # 1.1: the OCR pack (pdf.js + tesseract.js + language data, ~28.8 MB) ships inside the EXE,
    # like the Android APK; the single-file HTML build still fetches it on demand.
    # Source files: the same ocrlibs/ folder android/build_apk.py uses; the mapping and the
    # expected size / sha256 come from OCR_FILES in build_apk.py (single source of truth).
    ocr_dir = HERE / 'ocr'
    if ocr_dir.is_dir():
        shutil.rmtree(ocr_dir)
    src_ocr = next((c for c in (ROOT / '_android' / 'ocrlibs', ROOT / 'android' / 'ocrlibs') if c.is_dir()), None)
    bap = next((c for c in (ROOT / '_android' / 'build_apk.py', ROOT / 'android' / 'build_apk.py') if c.is_file()), None)
    if src_ocr is None or bap is None:
        raise SystemExit('missing OCR pack sources: need ocrlibs/ (7 pdf.js / tesseract.js files) and build_apk.py')
    m = re.search(r'OCR_FILES = \[(.*?)\n\]', bap.read_text(encoding='utf-8'), re.S)
    rows = re.findall(r'\("([^"]+)", "([^"]+)", (\d+), "([0-9a-f]{64})"\)', m.group(1) if m else '')
    if len(rows) != 7:
        raise SystemExit('OCR_FILES in build_apk.py: expected 7 entries, got %d' % len(rows))
    ocr_dir.mkdir(parents=True, exist_ok=True)
    for src_name, key, size, sha in rows:
        sp = src_ocr / src_name
        if not sp.is_file():
            raise SystemExit('missing OCR file ' + str(sp))
        raw = sp.read_bytes()
        if len(raw) != int(size) or hashlib.sha256(raw).hexdigest() != sha:
            raise SystemExit('OCR file size/sha mismatch: ' + src_name)
        (ocr_dir / key).write_bytes(raw)
    print('OCR pack staged for the EXE:', sorted(p.name for p in ocr_dir.iterdir()), sum(p.stat().st_size for p in ocr_dir.iterdir()), 'bytes')

    cmd = [
        sys.executable, '-m', 'PyInstaller',
        '--noconfirm', '--clean', '--onefile', '--windowed',
        '--name', 'Emendleaf',
        '--icon', str(HERE / 'emendleaf.ico'),
        '--version-file', str(HERE / 'version_info.txt'),
        '--add-data', '%s%s%s' % (html, os.pathsep, '.'),
        '--add-data', '%s%s%s' % (core, os.pathsep, 'wv2lib'),
        '--add-data', '%s%s%s' % (wf, os.pathsep, 'wv2lib'),
        '--add-data', '%s%s%s' % (loader, os.pathsep, 'wv2lib'),
        '--add-data', '%s%s%s' % (llama_dir, os.pathsep, 'llama'),
        '--add-data', '%s%s%s' % (voice_dir, os.pathsep, 'voice'),
        '--add-data', '%s%s%s' % (ocr_dir, os.pathsep, 'ocr'),
        'emendleaf_win.py',
    ]
    subprocess.run(cmd, cwd=str(HERE), check=True)
    exe = HERE / 'dist' / 'Emendleaf.exe'
    print('BUILT', exe, exe.stat().st_size, 'bytes (%.2f MB)' % (exe.stat().st_size / 1048576.0))


if __name__ == '__main__':
    main()
