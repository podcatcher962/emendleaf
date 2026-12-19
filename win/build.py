# -*- coding: utf-8 -*-
"""Build dist/Emendleaf.exe (PyInstaller onefile, windowed).

Run with Python 3.12 (the interpreter that has PyInstaller 6.20 + pythonnet + pywebview's WebView2 interop DLLs):
    python build.py        # Python 3.12 with the build dependencies installed
"""
import importlib.util
import os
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
        'emendleaf_win.py',
    ]
    subprocess.run(cmd, cwd=str(HERE), check=True)
    exe = HERE / 'dist' / 'Emendleaf.exe'
    print('BUILT', exe, exe.stat().st_size, 'bytes (%.2f MB)' % (exe.stat().st_size / 1048576.0))


if __name__ == '__main__':
    main()
