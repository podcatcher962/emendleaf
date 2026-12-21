# -*- coding: utf-8 -*-
"""Emendleaf - Windows desktop host (WinForms + WebView2 via pythonnet).

The reader itself is one self-contained HTML file. This host puts a native
window around it (no address bar, own taskbar icon, native Save dialog for
exports, window title follows the open book). Offline by default: the page is loaded
from a file:// URL under %LOCALAPPDATA%\\Emendleaf. Network is used only when the
user presses something: "Check for updates" (one GET of the version list), the
optional bring-your-own-key AI rewrite (only the paragraph being edited, to the
endpoint the user entered), and download / hub / repo links (opened in the system
browser via allow-listed prefixes).

CLI:
  Emendleaf.exe                        open the reader window
  Emendleaf.exe --selfcheck out.json   write a JSON health report, no window
  Emendleaf.exe --export-html out.html copy the bundled reader HTML out
  Emendleaf.exe --version              write version to stdout when attached

Opt-in env vars (off by default; used by the smoke tests):
  EMENDLEAF_DATA             override the data folder (app copy + WebView2 profile)
  EMENDLEAF_REMOTE_DEBUG_PORT local DevTools port for WebView2
  EMENDLEAF_LOG              append host diagnostics to a text file
"""
import array
import base64
import ctypes
import hashlib
import importlib.util
import json
import os
import queue
import shutil
import socket
import struct
import subprocess
import sys
import threading
import time
import urllib.error
import urllib.request
import zipfile
from pathlib import Path

APP_NAME = 'Emendleaf'
VERSION = '1.2.3'
BUILD = '2026-12-20'

BG_RGB = (246, 244, 238)
LOG_PATH = os.environ.get('EMENDLEAF_LOG', '').strip()


def flog(msg):
    if not LOG_PATH:
        return
    try:
        with open(LOG_PATH, 'a', encoding='utf-8') as f:
            f.write('%s %s\n' % (time.strftime('%H:%M:%S'), msg))
    except Exception:
        pass


def resource_dir():
    if getattr(sys, 'frozen', False) and hasattr(sys, '_MEIPASS'):
        return Path(sys._MEIPASS)
    return Path(__file__).resolve().parent


def bundled_html():
    here = resource_dir()
    for cand in (here / 'Emendleaf.html', here.parent / 'Emendleaf.html'):
        if cand.is_file():
            return cand
    raise FileNotFoundError('Emendleaf.html is missing from the bundle')


def data_root():
    override = os.environ.get('EMENDLEAF_DATA', '').strip()
    if override:
        return Path(override)
    base = os.environ.get('LOCALAPPDATA') or os.environ.get('APPDATA') or str(Path.home())
    return Path(base) / APP_NAME


def prepare_html():
    """Copy the bundled reader to a stable path so localStorage/IndexedDB
    keep the same file:// origin across launches (onefile temp dirs change)."""
    src = bundled_html()
    raw = src.read_bytes()
    app_dir = data_root() / 'app'
    app_dir.mkdir(parents=True, exist_ok=True)
    dst = app_dir / 'Emendleaf.html'
    need = True
    if dst.is_file():
        try:
            need = dst.stat().st_size != len(raw) or dst.read_bytes() != raw
        except OSError:
            need = True
    if need:
        tmp = app_dir / 'Emendleaf.html.tmp'
        tmp.write_bytes(raw)
        os.replace(tmp, dst)
    return dst, raw


def webview2_runtime():
    try:
        import winreg
        key = r'SOFTWARE\WOW6432Node\Microsoft\EdgeUpdate\Clients\{F3017226-FE2A-4295-8BDF-00C3A9A7E4C5}'
        for root in (winreg.HKEY_LOCAL_MACHINE, winreg.HKEY_CURRENT_USER):
            try:
                with winreg.OpenKey(root, key) as k:
                    pv, _ = winreg.QueryValueEx(k, 'pv')
                    if pv and pv != '0.0.0.0':
                        return str(pv)
            except OSError:
                continue
    except Exception:
        pass
    return ''


def wv_dlls():
    """Return (Core.dll, WinForms.dll, native_loader_dir) for WebView2 interop."""
    if getattr(sys, 'frozen', False) and hasattr(sys, '_MEIPASS'):
        b = Path(sys._MEIPASS) / 'wv2lib'
        return (b / 'Microsoft.Web.WebView2.Core.dll',
                b / 'Microsoft.Web.WebView2.WinForms.dll',
                b)
    import importlib.util
    spec = importlib.util.find_spec('webview')
    if not spec or not spec.origin:
        raise RuntimeError('WebView2 interop DLLs not found (pywebview package is missing)')
    lib = Path(spec.origin).parent / 'lib'
    return (lib / 'Microsoft.Web.WebView2.Core.dll',
            lib / 'Microsoft.Web.WebView2.WinForms.dll',
            lib / 'runtimes' / 'win-x64' / 'native')


# External links the in-page About / update buttons may open. Everything else is
# cancelled: the WebView never leaves the bundled reader page.
EXT_PREFIXES = (
    'https://podcatcher962.github.io/',
    'https://github.com/podcatcher962/',
    'https://raw.githubusercontent.com/podcatcher962/',
    'https://gh-proxy.com/https://github.com/podcatcher962/',
    'https://ghproxy.net/https://github.com/podcatcher962/',
    # free-key guidance in the AI settings dialog (sign-up pages, opened in the system browser)
    'https://open.bigmodel.cn/',
    'https://cloud.siliconflow.cn/',
)


def external_ok(url):
    u = str(url or '')
    return any(u.startswith(p) for p in EXT_PREFIXES)


def open_external(url):
    """Open an allow-listed link in the user's default browser."""
    if not external_ok(url):
        return False
    try:
        os.startfile(str(url))
        return True
    except Exception:
        try:
            import webbrowser
            return bool(webbrowser.open(str(url)))
        except Exception:
            return False


# ---------------- 0.14 built-in offline companion ----------------
# Half-built-in: the EXE ships the llama.cpp runner (llama-server.exe + DLLs, a
# few tens of MB); the model itself is NOT in the installer. The user presses
# one button in the settings dialog and the host downloads the GGUF into
# %LOCALAPPDATA%\Emendleaf\models, starts llama-server on 127.0.0.1 and fills
# the endpoint in the page. Nothing is downloaded or started unless the user
# presses that button (or presses an AI button after having chosen a model).
LLAMA_PRESETS = {
    'strong': {
        'key': 'strong',
        'name': 'Qwen3.5-2B',
        'quant': 'Q4_K_M',
        'size_label': '1.28 GB',
        'bytes': 1280835840,
        'file': 'Qwen3.5-2B-Q4_K_M.gguf',
        'urls': (
            'https://hf-mirror.com/unsloth/Qwen3.5-2B-GGUF/resolve/main/Qwen3.5-2B-Q4_K_M.gguf',
            'https://huggingface.co/unsloth/Qwen3.5-2B-GGUF/resolve/main/Qwen3.5-2B-Q4_K_M.gguf',
        ),
        'sha256': 'aaf42c8b7c3cab2bf3d69c355048d4a0ee9973d48f16c731c0520ee914699223',
    },
    'main': {
        'key': 'main',
        'name': 'Qwen2.5-1.5B-Instruct',
        'quant': 'Q4_K_M',
        'size_label': '0.99 GB',
        'bytes': 986048768,
        'file': 'Qwen2.5-1.5B-Instruct-Q4_K_M.gguf',
        'urls': (
            'https://hf-mirror.com/bartowski/Qwen2.5-1.5B-Instruct-GGUF/resolve/main/Qwen2.5-1.5B-Instruct-Q4_K_M.gguf',
            'https://huggingface.co/bartowski/Qwen2.5-1.5B-Instruct-GGUF/resolve/main/Qwen2.5-1.5B-Instruct-Q4_K_M.gguf',
        ),
        'sha256': '1adf0b11065d8ad2e8123ea110d1ec956dab4ab038eab665614adba04b6c3370',
    },
    'small': {
        'key': 'small',
        'name': 'Qwen3-0.6B',
        'quant': 'Q4_K_M',
        'size_label': '0.40 GB',
        'bytes': 396705472,
        'file': 'Qwen3-0.6B-Q4_K_M.gguf',
        'urls': (
            'https://hf-mirror.com/unsloth/Qwen3-0.6B-GGUF/resolve/main/Qwen3-0.6B-Q4_K_M.gguf',
            'https://huggingface.co/unsloth/Qwen3-0.6B-GGUF/resolve/main/Qwen3-0.6B-Q4_K_M.gguf',
        ),
        'sha256': 'ac2d97712095a558e31573f62f466a3f9d93990898b0ec79d7c974c1780d524a',
    },
}

LL = {
    'proc': None,
    'port': 0,
    'key': '',
    'model_id': '',
    'url': '',
    'ready': False,
    'active': '',
    'dl': None,
    'post': None,
    'dl_lock': threading.Lock(),
    'start_lock': threading.Lock(),
}

LLAMA_CONTEXT = '8192'
LLAMA_START_TIMEOUT = 150.0


def llama_emit(obj):
    cb = LL.get('post')
    if not cb:
        return
    try:
        cb(obj)
    except Exception:
        pass


def models_dir():
    d = data_root() / 'models'
    try:
        d.mkdir(parents=True, exist_ok=True)
    except OSError:
        pass
    return d


def llama_runner():
    """Path of the bundled llama-server.exe (in _MEIPASS/llama when frozen,
    _win/llama when run from source)."""
    here = resource_dir()
    for cand in (here / 'llama' / 'llama-server.exe', here.parent / 'llama' / 'llama-server.exe'):
        try:
            if cand.is_file():
                return cand
        except OSError:
            pass
    return None


def llama_active_key():
    try:
        k = (models_dir() / 'active.txt').read_text(encoding='utf-8').strip()
        if k in LLAMA_PRESETS:
            return k
    except Exception:
        pass
    return 'main'


def llama_set_active(key):
    try:
        (models_dir() / 'active.txt').write_text(str(key), encoding='utf-8')
    except Exception:
        pass


def llama_model_path(key):
    return models_dir() / LLAMA_PRESETS[key]['file']


def llama_model_ok(key):
    p = LLAMA_PRESETS.get(key)
    if not p:
        return False
    try:
        f = llama_model_path(key)
        return f.is_file() and f.stat().st_size == p['bytes']
    except OSError:
        return False


def _llama_progress(key, phase, got, total, speed=0.0, extra=None):
    o = {
        'el': 'llama', 'act': 'progress', 'key': key, 'phase': phase,
        'got': int(got), 'total': int(total),
        'pct': (100.0 * got / total) if total else 0.0,
        'speed': float(speed),
    }
    if extra:
        o.update(extra)
    try:
        d = LL.get('dl')
        if d and d.get('key') == key:
            d['last'] = {k: o.get(k) for k in ('key', 'phase', 'got', 'total', 'pct', 'speed')}
    except Exception:
        pass
    llama_emit(o)


LLAMA_CONNS = 8
LLAMA_CHUNK = 32 * 1024 * 1024


def _llama_seg_plan(total):
    """Byte ranges [(start, end_inclusive), ...] for the parallel Range download.
    Big models use ~32 MB segments; small files are split into up to 4 segments."""
    total = int(total or 0)
    if total <= 0:
        return []
    seg = LLAMA_CHUNK
    if total < seg * 2:
        seg = max(262144, (total + 3) // 4)
    n = (total + seg - 1) // seg
    return [(i * seg, min(total, (i + 1) * seg) - 1) for i in range(n)]


def _llama_parts_dir(key):
    return models_dir() / (LLAMA_PRESETS[key]['file'] + '.parts')


def _llama_seg_path(pdir, i):
    return pdir / ('%05d.part' % i)


def _llama_part_bytes(key):
    """Bytes already fetched for a preset (segment files + any legacy .part)."""
    p = LLAMA_PRESETS.get(key)
    if not p:
        return 0
    tot = 0
    m = models_dir()
    pdir = m / (p['file'] + '.parts')
    try:
        if pdir.is_dir():
            for sp in pdir.iterdir():
                if sp.name.endswith('.part'):
                    tot += sp.stat().st_size
    except OSError:
        pass
    try:
        old = m / (p['file'] + '.part')
        if old.is_file():
            tot += old.stat().st_size
    except OSError:
        pass
    return min(int(p['bytes']), tot)


def _llama_rm_parts(pdir):
    try:
        if pdir.is_dir():
            for sp in list(pdir.iterdir()):
                try:
                    sp.unlink()
                except OSError:
                    pass
            pdir.rmdir()
    except OSError:
        pass


def _llama_absorb_old_part(part, pdir, plan):
    """Migrate a legacy single-stream <file>.part (a prefix from byte 0) into
    the segment files, so an interrupted old download is not wasted."""
    try:
        if not part.is_file():
            return
        old = part.stat().st_size
        if old <= 0:
            try:
                part.unlink()
            except OSError:
                pass
            return
        with open(part, 'rb') as f:
            for i, (a, b) in enumerate(plan):
                if a >= old:
                    break
                take = min(b + 1, old) - a
                if take <= 0:
                    continue
                sp = _llama_seg_path(pdir, i)
                try:
                    have = sp.stat().st_size if sp.is_file() else 0
                except OSError:
                    have = 0
                if have >= take:
                    continue
                f.seek(a + have)
                data = f.read(take - have)
                with open(sp, 'ab' if have else 'wb') as g:
                    g.write(data)
        try:
            part.unlink()
        except OSError:
            pass
    except Exception:
        pass


def _llama_fetch_seg(urls, start, end, sp, state, idx, stop, box, cancel):
    """Fetch byte range [start, end] into sp, resuming from its current size.
    Each URL gets up to 3 tries before the next URL is used."""
    want = end - start + 1
    for url in urls:
        tries = 0
        while not stop.is_set():
            if cancel is not None and cancel.is_set():
                stop.set()
                return False
            try:
                have = sp.stat().st_size if sp.is_file() else 0
            except OSError:
                have = 0
            if have >= want:
                state['bytes'][idx] = want
                return True
            hdr = {'User-Agent': 'Emendleaf/' + VERSION, 'Accept': '*/*',
                   'Range': 'bytes=%d-%d' % (start + have, end)}
            resp = None
            try:
                resp = urllib.request.urlopen(urllib.request.Request(url, headers=hdr), timeout=40)
                code = getattr(resp, 'status', None) or resp.getcode() or 200
                if code != 206:
                    box['fatal'] = '下载源不支持分段续传（HTTP %s），请稍后重试' % code
                    stop.set()
                    return False
                with open(sp, 'ab' if have else 'wb') as f:
                    while not stop.is_set():
                        if cancel is not None and cancel.is_set():
                            stop.set()
                            return False
                        chunk = resp.read(131072)
                        if not chunk:
                            break
                        if have + len(chunk) > want:
                            chunk = chunk[:want - have]
                        f.write(chunk)
                        have += len(chunk)
                        state['bytes'][idx] = want if have >= want else have
                        if have >= want:
                            return True
                # connection closed before the range completed: retry from `have`
                tries += 1
                if tries >= 6:
                    break
                time.sleep(0.6)
            except urllib.error.HTTPError as ex:
                box['err'] = 'HTTP %s' % getattr(ex, 'code', 0)
                try:
                    ex.close()
                except Exception:
                    pass
                tries += 1
                if tries >= 3:
                    break
                time.sleep(1.2 * tries)
            except Exception as ex:
                box['err'] = type(ex).__name__ + ': ' + str(ex)[:80]
                tries += 1
                if tries >= 3:
                    break
                time.sleep(1.2 * tries)
            finally:
                if resp is not None:
                    try:
                        resp.close()
                    except Exception:
                        pass
    return False


def _llama_dl_worker(plan, pdir, state, stop, box, cancel, urls, next_idx, lock):
    while not stop.is_set():
        with lock:
            idx = next_idx[0]
            if idx >= len(plan):
                return
            next_idx[0] = idx + 1
        start, end = plan[idx]
        ok = _llama_fetch_seg(urls, start, end, _llama_seg_path(pdir, idx), state, idx, stop, box, cancel)
        if not ok:
            if not stop.is_set():
                with lock:
                    if not box.get('failed'):
                        box['failed'] = idx + 1
                stop.set()
            return


def llama_download(key, cancel=None):
    """Download one preset's GGUF with up to 8 parallel Range streams, resume
    and sha256 check. Progress lives in <file>.parts/ until the model is
    complete; cancelling or a dropped connection keeps it so the next press
    continues where it stopped. Returns {ok, path} or {ok: False, msg}."""
    p = LLAMA_PRESETS[key]
    dst = llama_model_path(key)
    total = int(p['bytes'])
    part = models_dir() / (p['file'] + '.part')
    pdir = _llama_parts_dir(key)
    if llama_model_ok(key):
        return {'ok': True, 'path': str(dst), 'already': True}
    if dst.is_file():
        try:
            dst.unlink()
        except OSError:
            pass
    plan = _llama_seg_plan(total)
    if not plan:
        return {'ok': False, 'msg': '模型信息不完整'}
    n = len(plan)
    try:
        pdir.mkdir(parents=True, exist_ok=True)
    except OSError as ex:
        return {'ok': False, 'msg': '无法创建下载目录：%s' % (ex,)}
    _llama_absorb_old_part(part, pdir, plan)
    state = {'bytes': [0] * n}
    for i, (a, b) in enumerate(plan):
        sp = _llama_seg_path(pdir, i)
        want = b - a + 1
        try:
            have = sp.stat().st_size if sp.is_file() else 0
        except OSError:
            have = 0
        if have > want:
            try:
                sp.unlink()
            except OSError:
                pass
            have = 0
        state['bytes'][i] = min(have, want)
    got0 = sum(state['bytes'])
    _llama_progress(key, 'download', got0, total, 0.0)
    stop = threading.Event()
    box = {'err': '', 'fatal': '', 'failed': 0}
    urls = tuple(p.get('urls') or ())
    lock = threading.Lock()
    next_idx = [0]
    workers = []
    for _ in range(min(LLAMA_CONNS, n)):
        t = threading.Thread(target=_llama_dl_worker,
                             args=(plan, pdir, state, stop, box, cancel, urls, next_idx, lock),
                             name='llama-part', daemon=True)
        t.start()
        workers.append(t)
    got_prev = got0
    t_prev = time.time()
    last_emit = 0.0
    while True:
        if cancel is not None and cancel.is_set():
            stop.set()
        if all(not t.is_alive() for t in workers):
            break
        now = time.time()
        got = sum(state['bytes'])
        if now - last_emit >= 0.6:
            dt = now - t_prev
            spd = (got - got_prev) / dt if dt > 0.001 else 0.0
            if spd < 0:
                spd = 0.0
            got_prev = got
            t_prev = now
            last_emit = now
            _llama_progress(key, 'download', got, total, spd)
        time.sleep(0.1)
    for t in workers:
        try:
            t.join(timeout=1.5)
        except Exception:
            pass
    if cancel is not None and cancel.is_set():
        return {'ok': False, 'cancelled': True, 'msg': 'cancelled'}
    got = sum(state['bytes'])
    if box.get('fatal'):
        return {'ok': False, 'msg': box['fatal']}
    if got != total or box.get('failed'):
        pct = int(100.0 * got / total) if total else 0
        tail = (' · ' + box['err']) if box.get('err') else ''
        return {'ok': False, 'msg': '下载中断（已下 %d%%），再点一次接着下%s' % (pct, tail)}
    sha = (p.get('sha256') or '').lower()
    if sha:
        _llama_progress(key, 'verify', total, total, 0.0)
        h = hashlib.sha256()
        try:
            for i in range(n):
                with open(_llama_seg_path(pdir, i), 'rb') as f:
                    while True:
                        b = f.read(1048576)
                        if not b:
                            break
                        h.update(b)
        except Exception as ex:
            return {'ok': False, 'msg': '校验失败：%r' % (ex,)}
        if h.hexdigest() != sha:
            _llama_rm_parts(pdir)
            return {'ok': False, 'msg': '文件校验不通过（下载可能损坏），已删除，请重试'}
    tmp = models_dir() / (p['file'] + '.join')
    _llama_progress(key, 'verify', total, total, 0.0)
    try:
        with open(tmp, 'wb') as out:
            for i in range(n):
                with open(_llama_seg_path(pdir, i), 'rb') as f:
                    while True:
                        b = f.read(1048576)
                        if not b:
                            break
                        out.write(b)
        os.replace(tmp, dst)
    except Exception as ex:
        try:
            tmp.unlink()
        except OSError:
            pass
        return {'ok': False, 'msg': '保存模型失败：%s' % (ex,)}
    _llama_rm_parts(pdir)
    _llama_progress(key, 'download', total, total, 0.0, {'done': True})
    return {'ok': True, 'path': str(dst)}


def _llama_local_json(url, timeout=1.5):
    opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))
    with opener.open(url, timeout=timeout) as r:
        raw = r.read(65536)
    return json.loads(raw.decode('utf-8', 'replace'))


def _llama_tail(path, n=280):
    try:
        raw = Path(path).read_bytes()
        txt = raw[-n:].decode('utf-8', 'replace')
        txt = ' '.join(x.strip() for x in txt.splitlines() if x.strip())
        return txt[-n:]
    except Exception:
        return ''


def _llama_kill():
    proc = LL.get('proc')
    LL.update({'proc': None, 'port': 0, 'key': '', 'model_id': '', 'url': '', 'ready': False})
    if proc is not None:
        try:
            if proc.poll() is None:
                proc.terminate()
                try:
                    proc.wait(timeout=4)
                except Exception:
                    proc.kill()
        except Exception:
            pass


def llama_stop():
    _llama_kill()
    llama_emit({'el': 'llama', 'act': 'stopped'})


def llama_find_port():
    for port in range(18434, 18484):
        s = socket.socket()
        try:
            s.bind(('127.0.0.1', port))
            return port
        except OSError:
            continue
        finally:
            try:
                s.close()
            except Exception:
                pass
    s = socket.socket()
    s.bind(('127.0.0.1', 0))
    port = s.getsockname()[1]
    s.close()
    return port


def llama_pick_key(key=None):
    """Explicit key if downloaded; otherwise last used, else any downloaded."""
    if key and key in LLAMA_PRESETS:
        return key if llama_model_ok(key) else ''
    k = llama_active_key()
    if llama_model_ok(k):
        return k
    for k in ('main', 'strong', 'small'):
        if llama_model_ok(k):
            return k
    return ''


def llama_start(key=None):
    """Start llama-server for the given preset (default: last used) and wait
    until /v1/models answers. Emits 'starting' then 'ready' or 'error'."""
    if key:
        if key not in LLAMA_PRESETS:
            key = 'main'
    else:
        key = llama_pick_key(None)
        if not key:
            llama_emit({'el': 'llama', 'act': 'stopped'})
            return False
    if not LL['start_lock'].acquire(timeout=140):
        llama_emit({'el': 'llama', 'act': 'error', 'key': key, 'stage': 'start', 'msg': '本机模型还在启动，请稍候再试。'})
        return False
    logf = None
    try:
        proc = LL.get('proc')
        if proc is not None and proc.poll() is None and LL.get('ready') and LL.get('key') == key:
            llama_emit({'el': 'llama', 'act': 'ready', 'key': key, 'url': LL['url'], 'model': LL['model_id'], 'port': LL['port']})
            return True
        _llama_kill()
        exe = llama_runner()
        if exe is None:
            llama_emit({'el': 'llama', 'act': 'error', 'key': key, 'stage': 'start', 'msg': '安装包里没有找到离线伴读运行组件（llama-server.exe）。'})
            return False
        if not llama_model_ok(key):
            llama_emit({'el': 'llama', 'act': 'error', 'key': key, 'stage': 'start', 'msg': '这个模型还没有下载完成。'})
            return False
        model = llama_model_path(key)
        port = llama_find_port()
        alias = 'emendleaf-' + key
        logp = models_dir() / 'llama-server.log'
        try:
            logf = open(logp, 'wb')
        except Exception:
            logf = None
        env = dict(os.environ)
        np = env.get('NO_PROXY') or env.get('no_proxy') or ''
        env['NO_PROXY'] = (np + ',127.0.0.1,localhost').strip(',')
        env['no_proxy'] = env['NO_PROXY']
        cmd = [str(exe), '-m', str(model), '--host', '127.0.0.1', '--port', str(port),
               '-c', LLAMA_CONTEXT, '-a', alias, '--no-webui']
        if key in ('small', 'strong'):
            cmd += ['-rea', 'off']
        flags = getattr(subprocess, 'CREATE_NO_WINDOW', 0)
        try:
            proc = subprocess.Popen(cmd, cwd=str(exe.parent), env=env, stdin=subprocess.DEVNULL,
                                    stdout=logf if logf is not None else subprocess.DEVNULL,
                                    stderr=subprocess.STDOUT, creationflags=flags)
        except Exception as ex:
            llama_emit({'el': 'llama', 'act': 'error', 'key': key, 'stage': 'start', 'msg': '启动失败：%s' % (ex,)})
            return False
        LL['proc'] = proc
        LL['port'] = port
        LL['key'] = key
        LL['url'] = 'http://127.0.0.1:%d/v1' % port
        LL['model_id'] = ''
        LL['ready'] = False
        llama_emit({'el': 'llama', 'act': 'starting', 'key': key, 'pct': 0})
        deadline = time.time() + LLAMA_START_TIMEOUT
        model_id = ''
        while time.time() < deadline:
            if proc.poll() is not None:
                tail = _llama_tail(logp, 280)
                llama_emit({'el': 'llama', 'act': 'error', 'key': key, 'stage': 'start',
                            'msg': '运行组件退出（代码 %s）%s' % (proc.returncode, ('：' + tail) if tail else '')})
                _llama_kill()
                return False
            try:
                j = _llama_local_json('http://127.0.0.1:%d/v1/models' % port, 1.2)
                arr = (j or {}).get('data') or []
                if arr:
                    model_id = str(arr[0].get('id') or alias)
                    break
            except Exception:
                time.sleep(0.35)
        if not model_id:
            _llama_kill()
            llama_emit({'el': 'llama', 'act': 'error', 'key': key, 'stage': 'start', 'msg': '等待本机模型启动超时（%d 秒）。' % int(LLAMA_START_TIMEOUT)})
            return False
        LL['model_id'] = model_id
        LL['ready'] = True
        LL['active'] = key
        llama_set_active(key)
        llama_emit({'el': 'llama', 'act': 'ready', 'key': key, 'url': LL['url'], 'model': model_id, 'port': port})
        return True
    except Exception as ex:
        _llama_kill()
        llama_emit({'el': 'llama', 'act': 'error', 'key': key, 'stage': 'start', 'msg': '启动出错：%r' % (ex,)})
        return False
    finally:
        try:
            LL['start_lock'].release()
        except Exception:
            pass
        try:
            if logf is not None:
                logf.close()
        except Exception:
            pass


def llama_begin_download(key):
    key = key or 'main'
    if key not in LLAMA_PRESETS:
        key = 'main'
    with LL['dl_lock']:
        cur = LL.get('dl')
        if cur and cur.get('key'):
            llama_emit({'el': 'llama', 'act': 'error', 'key': cur['key'], 'stage': 'download', 'msg': '已经在下载了，请稍候。'})
            return False
        cancel = threading.Event()
        LL['dl'] = {'key': key, 'cancel': cancel}

    def run():
        try:
            res = llama_download(key, cancel)
            if res.get('cancelled'):
                llama_emit({'el': 'llama', 'act': 'cancelled', 'key': key})
                return
            if not res.get('ok'):
                llama_emit({'el': 'llama', 'act': 'error', 'key': key, 'stage': 'download', 'msg': res.get('msg') or '下载失败'})
                return
            llama_emit({'el': 'llama', 'act': 'downloaded', 'key': key})
            llama_start(key)
        except Exception as ex:
            llama_emit({'el': 'llama', 'act': 'error', 'key': key, 'stage': 'download', 'msg': repr(ex)})
        finally:
            LL['dl'] = None

    threading.Thread(target=run, name='llama-download', daemon=True).start()
    return True


def llama_status():
    presets = {}
    for k, p in LLAMA_PRESETS.items():
        f = llama_model_path(k)
        part = models_dir() / (p['file'] + '.part')
        try:
            sz = f.stat().st_size if f.is_file() else 0
        except OSError:
            sz = 0
        psz = _llama_part_bytes(k)
        presets[k] = {
            'downloaded': sz == p['bytes'], 'bytes': p['bytes'], 'part': psz,
            'name': p['name'], 'quant': p['quant'], 'size': p['size_label'],
        }
    proc = LL.get('proc')
    running = bool(LL.get('ready') and proc is not None and proc.poll() is None)
    dl = LL.get('dl')
    return {
        'el': 'llama', 'act': 'status', 'presets': presets,
        'runner': llama_runner() is not None,
        'running': running,
        'key': LL.get('key') if running else '',
        'url': LL.get('url') if running else '',
        'model': LL.get('model_id') if running else '',
        'active': llama_active_key(),
        'dl': dl.get('key') if dl else '',
        'dl_info': (dl.get('last') if (dl and dl.get('last')) else None),
    }


def parse_llama_message(raw):
    try:
        obj = json.loads(str(raw))
    except Exception:
        return None
    if isinstance(obj, dict) and obj.get('el') == 'llama' and obj.get('act'):
        return obj
    return None


def llama_handle(msg):
    act = str(msg.get('act') or '')
    key = str(msg.get('key') or '')
    if act == 'status':
        llama_emit(llama_status())
    elif act == 'download':
        llama_begin_download(key or 'main')
    elif act in ('use', 'start'):
        if key and key not in LLAMA_PRESETS:
            key = 'main'
        threading.Thread(target=llama_start, args=(key or None,), name='llama-start', daemon=True).start()
    elif act == 'stop':
        llama_stop()
    elif act == 'cancel':
        d = LL.get('dl')
        if d and d.get('cancel'):
            d['cancel'].set()


# ---------------- 0.17 角色声线（半内置声线包：多角色朗读；0.20 起三包：清朗 24 kHz 已撤下） ----------------
# Half-built-in: the EXE carries the small sherpa-onnx runtime (a few DLLs,
# under _MEIPASS/voice); the voice models themselves are NOT in the installer.
# In the read-aloud settings the page lists several voice packs; pressing
# "download" fetches the matching Emendleaf-VoicePack-*.zip from this repo's
# release into %LOCALAPPDATA%\Emendleaf\voices\<pack id>, checks its sha256 and
# unzips it. Speech is synthesised on this machine on demand and posted back to
# the page as base64 WAV. Nothing is requested or loaded unless the user asks
# for a pack or reads aloud in voice mode. Only one pack is loaded at a time.
VOICE_DEFAULT = 'kokoro24hq'
VOICE_PACKS = {'kokoro24hq': {'file': 'Emendleaf-VoicePack-kokoro24hq.zip',
                'bytes': 309035656,
                'sha256': 'ba4e7f869eeff3ca97b6d1cecc34e2874340a04f7bc8bbc950fdd633400dbb53',
                'prefix': 'kokoro24hq/',
                'main': 'model.onnx',
                'size': {'LICENSE': 11358,
                         'README.md': 114,
                         'date-zh.fst': 59154,
                         'lexicon-us-en.txt': 5956885,
                         'lexicon-zh.txt': 2120131,
                         'model.onnx': 325561476,
                         'number-zh.fst': 64482,
                         'tokens.txt': 1111,
                         'voices.bin': 53790720},
                'multi': True,
                'voices': 12,
                'cfg': {'engine': 'kokoro',
                        'model': 'model.onnx',
                        'voices': 'voices.bin',
                        'tokens': 'tokens.txt',
                        'lexicons': ['lexicon-us-en.txt', 'lexicon-zh.txt'],
                        'rules': ['date-zh.fst', 'number-zh.fst']},
                'urls': ('https://github.com/podcatcher962/emendleaf/releases/latest/download/Emendleaf-VoicePack-kokoro24hq.zip',
                         'https://gh-proxy.com/https://github.com/podcatcher962/emendleaf/releases/latest/download/Emendleaf-VoicePack-kokoro24hq.zip',
                         'https://gh-proxy.org/https://github.com/podcatcher962/emendleaf/releases/latest/download/Emendleaf-VoicePack-kokoro24hq.zip')},
 'melo44': {'file': 'Emendleaf-VoicePack-melo44.zip',
            'bytes': 164483519,
            'sha256': 'f258765fc7fd2e776f3a1169ffd8d117fedc1f929cad18e12d1c9f2a22722942',
            'prefix': 'melo44/',
            'main': 'model.onnx',
            'size': {'LICENSE': 1053,
                     'README.md': 257,
                     'date.fst': 59154,
                     'dict/README.md': 683,
                     'dict/hmm_model.utf8': 519739,
                     'dict/idf.utf8': 5998717,
                     'dict/jieba.dict.utf8': 5071204,
                     'dict/pos_dict/char_state_tab.utf8': 327139,
                     'dict/pos_dict/prob_emit.utf8': 1687686,
                     'dict/pos_dict/prob_start.utf8': 4347,
                     'dict/pos_dict/prob_trans.utf8': 124159,
                     'dict/stop_words.utf8': 8974,
                     'dict/user.dict.utf8': 49,
                     'lexicon.txt': 6837671,
                     'model.onnx': 170429550,
                     'new_heteronym.fst': 21974,
                     'number.fst': 64482,
                     'phone.fst': 88630,
                     'tokens.txt': 655},
            'multi': False,
            'voices': 0,
            'cfg': {'engine': 'vits',
                    'model': 'model.onnx',
                    'lexicons': ['lexicon.txt'],
                    'tokens': 'tokens.txt',
                    'dict_dir': 'dict',
                    'rules': ['date.fst', 'phone.fst', 'number.fst', 'new_heteronym.fst']},
            'urls': ('https://github.com/podcatcher962/emendleaf/releases/latest/download/Emendleaf-VoicePack-melo44.zip',
                     'https://gh-proxy.com/https://github.com/podcatcher962/emendleaf/releases/latest/download/Emendleaf-VoicePack-melo44.zip',
                     'https://gh-proxy.org/https://github.com/podcatcher962/emendleaf/releases/latest/download/Emendleaf-VoicePack-melo44.zip')},
 'matcha16': {'file': 'Emendleaf-VoicePack-matcha16.zip',
            'bytes': 122025908,
            'sha256': '3730bebbee5e776d7003860a89c41db697ee7f1d186b50d17fc86bc26331e7a6',
            'prefix': 'matcha16/',
            'main': 'model-steps-3.onnx',
            'size': {
                     'LICENSE': 1020,
                     'README.md': 2021,
                     'date-zh.fst': 59154,
                     'english_tn.fst': 5605218,
                     'lexicon-en-us.txt': 6305773,
                     'lexicon.txt': 1400278,
                     'model-steps-3.onnx': 75717082,
                     'number-zh.fst': 64482,
                     'phone-zh.fst': 88630,
                     'tokens.txt': 21146,
                     'vocos-16khz-univ.onnx': 53882848,
                     },
            'multi': False,
            'voices': 0,
            'cfg': {'engine': 'matcha',
                    'acoustic_model': 'model-steps-3.onnx',
                    'vocoder': 'vocos-16khz-univ.onnx',
                    'lexicons': ['lexicon.txt', 'lexicon-en-us.txt'],
                    'tokens': 'tokens.txt',
                    'rules': ['english_tn.fst', 'phone-zh.fst', 'date-zh.fst', 'number-zh.fst']},
            'urls': ('https://github.com/podcatcher962/emendleaf/releases/latest/download/Emendleaf-VoicePack-matcha16.zip',
                     'https://gh-proxy.com/https://github.com/podcatcher962/emendleaf/releases/latest/download/Emendleaf-VoicePack-matcha16.zip',
                     'https://gh-proxy.org/https://github.com/podcatcher962/emendleaf/releases/latest/download/Emendleaf-VoicePack-matcha16.zip')}}
VC = {
    'post': None, 'dl': None, 'dl_lock': threading.Lock(), 'q': None,
    'worker': None, 'tts': None, 'mod': None, 'ready': False, 'loading': False,
    'load_lock': threading.Lock(), 'err': '', 'cache': {}, 'order': [],
    'pack': '', 'loading_pack': '',
}


def voice_emit(obj):
    cb = VC.get('post')
    if not cb:
        return
    try:
        cb(obj)
    except Exception:
        pass


def voices_dir():
    d = data_root() / 'voices'
    try:
        d.mkdir(parents=True, exist_ok=True)
    except OSError:
        pass
    return d


def voice_lib_dir():
    """Folder holding the bundled sherpa-onnx runtime (frozen: _MEIPASS/voice,
    from source: _win/voice)."""
    here = resource_dir()
    for cand in (here / 'voice', here.parent / 'voice'):
        try:
            if cand.is_dir() and any(p.name.startswith('_sherpa_onnx') for p in cand.iterdir()):
                return cand
        except OSError:
            pass
    return None


def voice_runtime_ok():
    return voice_lib_dir() is not None


def _voice_pack(pid):
    pid = str(pid or '')
    return VOICE_PACKS.get(pid) if pid in VOICE_PACKS else None


def voice_model_dir(pid=None):
    pid = str(pid or VOICE_DEFAULT)
    if pid not in VOICE_PACKS:
        pid = VOICE_DEFAULT
    return voices_dir() / pid


def voice_model_ok(pid=None):
    pk = _voice_pack(pid if pid else VOICE_DEFAULT)
    if not pk:
        return False
    d = voice_model_dir(pid)
    try:
        for n, sz in (pk.get('size') or {}).items():
            if not (d / n).is_file() or (d / n).stat().st_size != int(sz):
                return False
        return True
    except OSError:
        return False


def _voice_parts_dir(pid=None):
    pk = _voice_pack(pid if pid else VOICE_DEFAULT) or VOICE_PACKS[VOICE_DEFAULT]
    return voices_dir() / (pk['file'] + '.parts')


def voice_part_bytes(pid=None):
    pid = str(pid or VOICE_DEFAULT)
    pk = _voice_pack(pid)
    if not pk:
        return 0
    tot = 0
    pdir = _voice_parts_dir(pid)
    try:
        if pdir.is_dir():
            for sp in pdir.iterdir():
                if sp.name.endswith('.part'):
                    tot += sp.stat().st_size
    except OSError:
        pass
    return min(int(pk['bytes']), tot)


def _voice_progress(phase, got, total, speed=0.0, pack=''):
    o = {'el': 'voice', 'act': 'progress', 'pack': str(pack or ''), 'phase': phase, 'got': int(got), 'total': int(total),
         'pct': (100.0 * got / total) if total else 0.0, 'speed': float(speed)}
    dl = VC.get('dl')
    if dl is not None:
        dl['last'] = {'pack': str(pack or ''), 'phase': phase, 'got': int(got), 'total': int(total), 'pct': o['pct'], 'speed': float(speed)}
    voice_emit(o)


def _voice_unzip(pid, zip_path):
    """Extract the pack into <data>/voices/<pid> (every entry is under the pack prefix)."""
    pk = _voice_pack(pid)
    if not pk:
        raise RuntimeError('unknown voice pack')
    prefix = str(pk.get('prefix') or (pid + '/'))
    dst = voices_dir()
    tmp = dst / ('_unzip_' + pid)
    if tmp.is_dir():
        shutil.rmtree(tmp, ignore_errors=True)
    tmp.mkdir(parents=True, exist_ok=True)
    with zipfile.ZipFile(str(zip_path)) as z:
        for n in z.namelist():
            nn = n.replace('\\', '/')
            if nn.startswith('/') or '..' in nn.split('/') or not nn.startswith(prefix):
                raise RuntimeError('bad entry ' + nn[:40])
        z.extractall(str(tmp))
    src = tmp / prefix.rstrip('/')
    main = str(pk.get('main') or '')
    if not src.is_dir() or (main and not (src / main).is_file()):
        shutil.rmtree(tmp, ignore_errors=True)
        raise RuntimeError('pack incomplete')
    old = voice_model_dir(pid)
    if old.is_dir():
        shutil.rmtree(old, ignore_errors=True)
    os.replace(str(src), str(old))
    shutil.rmtree(tmp, ignore_errors=True)
    return voice_model_ok(pid)


VOICE_CONNS = 16
VOICE_CHUNK = 1024 * 1024
VOICE_TIMEOUT = 30


def _voice_seg_plan(total):
    """Byte ranges for the parallel voice-pack download. 1 MB segments spread a
    pack over up to VOICE_CONNS connections and keep what a dropped connection
    loses tiny (the shared 32 MB plan gave a 96 MB pack only 3 streams)."""
    total = int(total or 0)
    if total <= 0:
        return []
    seg = VOICE_CHUNK
    return [(i * seg, min(total, (i + 1) * seg) - 1) for i in range((total + seg - 1) // seg)]


def _voice_probe_urls(urls, cancel=None):
    """Probe every source at once with a 16 KB Range request. Returns
    (ranged, plain, codes): ranged = sources answering 206 sorted fastest
    first; plain = sources answering 200 (cannot split/resume); codes maps
    each url to its HTTP status or error name."""
    ranged = []
    plain = []
    codes = {}
    lock = threading.Lock()

    def one(u):
        if cancel is not None and cancel.is_set():
            return
        t0 = time.time()
        try:
            req = urllib.request.Request(u, headers={
                'User-Agent': 'Emendleaf/' + VERSION, 'Accept': '*/*',
                'Range': 'bytes=0-16383'})
            resp = urllib.request.urlopen(req, timeout=8)
            try:
                code = getattr(resp, 'status', None) or resp.getcode() or 200
                resp.read(16384)
            finally:
                try:
                    resp.close()
                except Exception:
                    pass
            dt = time.time() - t0
            with lock:
                codes[u] = code
                if code == 206:
                    ranged.append((dt, u))
                elif code == 200:
                    plain.append((dt, u))
        except urllib.error.HTTPError as ex:
            with lock:
                codes[u] = 'HTTP %s' % getattr(ex, 'code', 0)
            try:
                ex.close()
            except Exception:
                pass
        except Exception as ex:
            with lock:
                codes[u] = type(ex).__name__

    ths = []
    for u in urls:
        t = threading.Thread(target=one, args=(u,), name='voice-probe', daemon=True)
        t.start()
        ths.append(t)
    for t in ths:
        t.join(timeout=14)
    ranged.sort()
    plain.sort()
    return [u for _, u in ranged], [u for _, u in plain], codes


def _voice_fetch_seg(urls, start, end, sp, state, idx, stop, box, cancel, lock):
    """Fetch byte range [start, end] into sp, resuming from its current size.
    Always uses the fastest live source; a source that 404s, refuses Range or
    keeps failing is dropped for every worker (box['bad']) so nobody waits on
    it again."""
    want = end - start + 1
    while not stop.is_set():
        if cancel is not None and cancel.is_set():
            stop.set()
            return False
        try:
            have = sp.stat().st_size if sp.is_file() else 0
        except OSError:
            have = 0
        if have > want:
            try:
                sp.unlink()
            except OSError:
                pass
            have = 0
        if have >= want:
            state['bytes'][idx] = want
            return True
        with lock:
            live = [u for u in urls if u not in box['bad']]
        if not live:
            return False
        u = live[0]
        start_have = have
        hdr = {'User-Agent': 'Emendleaf/' + VERSION, 'Accept': '*/*',
               'Range': 'bytes=%d-%d' % (start + have, end)}
        resp = None
        fail = False
        try:
            resp = urllib.request.urlopen(urllib.request.Request(u, headers=hdr), timeout=VOICE_TIMEOUT)
            code = getattr(resp, 'status', None) or resp.getcode() or 200
            if code != 206:
                fail = True
                with lock:
                    box['bad'].add(u)
                    box['err'] = 'HTTP %s' % code
            else:
                with open(sp, 'ab' if have else 'wb') as f:
                    while not stop.is_set():
                        if cancel is not None and cancel.is_set():
                            stop.set()
                            return False
                        chunk = resp.read(131072)
                        if not chunk:
                            fail = True
                            break
                        if have + len(chunk) > want:
                            chunk = chunk[:want - have]
                        f.write(chunk)
                        have += len(chunk)
                        state['bytes'][idx] = want if have >= want else have
                        if have >= want:
                            return True
        except urllib.error.HTTPError as ex:
            code = getattr(ex, 'code', 0)
            fail = True
            try:
                ex.close()
            except Exception:
                pass
            with lock:
                box['err'] = 'HTTP %s' % code
                if code in (400, 401, 403, 404, 410, 451):
                    box['bad'].add(u)
        except Exception as ex:
            fail = True
            with lock:
                box['err'] = type(ex).__name__ + ': ' + str(ex)[:80]
        finally:
            if resp is not None:
                try:
                    resp.close()
                except Exception:
                    pass
        if fail and not stop.is_set():
            with lock:
                if have > start_have:
                    box['tries'][u] = 0          # data flowed: just a dropped connection, resume
                else:
                    box['tries'][u] = box['tries'].get(u, 0) + 1
                    if box['tries'][u] >= 4:
                        box['bad'].add(u)
            time.sleep(0.2)
    return False


def _voice_dl_worker(plan, pdir, state, stop, box, cancel, urls, next_idx, lock):
    while not stop.is_set():
        with lock:
            idx = next_idx[0]
            if idx >= len(plan):
                return
            next_idx[0] = idx + 1
        start, end = plan[idx]
        ok = _voice_fetch_seg(urls, start, end, _llama_seg_path(pdir, idx), state, idx, stop, box, cancel, lock)
        if not ok:
            with lock:
                if not stop.is_set() and not box.get('failed'):
                    box['failed'] = idx + 1
            stop.set()
            return


def _voice_download_single(pk, pid, urls, total, cancel):
    """Fallback when no source supports Range: one plain stream to
    <voices>/<file>.part (removed if it fails). Returns {ok, path} or {ok: False}."""
    tmp = voices_dir() / (pk['file'] + '.part')
    last_err = ''
    for u in urls:
        got = 0
        got_prev = 0
        t_prev = time.time()
        last_emit = 0.0
        resp = None
        try:
            req = urllib.request.Request(u, headers={'User-Agent': 'Emendleaf/' + VERSION, 'Accept': '*/*'})
            resp = urllib.request.urlopen(req, timeout=VOICE_TIMEOUT)
            with open(tmp, 'wb') as f:
                while True:
                    if cancel is not None and cancel.is_set():
                        try:
                            tmp.unlink()
                        except OSError:
                            pass
                        return {'ok': False, 'cancelled': True, 'msg': 'cancelled'}
                    chunk = resp.read(131072)
                    if not chunk:
                        break
                    f.write(chunk)
                    got += len(chunk)
                    now = time.time()
                    if now - last_emit >= 0.5:
                        spd = (got - got_prev) / max(0.001, now - t_prev)
                        got_prev = got
                        t_prev = now
                        last_emit = now
                        _voice_progress('download', got, total, max(0.0, spd), pid)
        except urllib.error.HTTPError as ex:
            last_err = 'HTTP %s' % getattr(ex, 'code', 0)
            try:
                ex.close()
            except Exception:
                pass
        except Exception as ex:
            last_err = type(ex).__name__
        finally:
            if resp is not None:
                try:
                    resp.close()
                except Exception:
                    pass
        if got == total:
            return {'ok': True, 'path': tmp}
        if got:
            last_err = '下载中断'
            break
    try:
        tmp.unlink()
    except OSError:
        pass
    return {'ok': False, 'msg': '下载没成功（%s），请稍后再试' % (last_err or '未知错误')}


def _voice_download_parts(pid, pk, pdir, total, urls, cancel):
    """Fetch the pack over parallel Range streams into <file>.parts/*.part.
    Returns {ok, path} (joined zip) or {ok: False, msg}."""
    tag = pid + ':' + pk.get('file', '')
    sig = '%s:%d:%d' % (tag, VOICE_CHUNK, total)
    sigf = pdir / '_plan.txt'
    try:
        old_sig = sigf.read_text(encoding='utf-8').strip() if sigf.is_file() else ''
    except OSError:
        old_sig = ''
    if old_sig != sig:
        _llama_rm_parts(pdir)      # parts from another layout (e.g. the 32 MB plan) cannot be reused
        try:
            pdir.mkdir(parents=True, exist_ok=True)
            sigf.write_text(sig, encoding='utf-8')
        except OSError as ex:
            return {'ok': False, 'msg': '无法创建下载目录：%s' % (ex,)}
    plan = _voice_seg_plan(total)
    n = len(plan)
    state = {'bytes': [0] * n}
    for i, (a, b) in enumerate(plan):
        sp = _llama_seg_path(pdir, i)
        want = b - a + 1
        try:
            have = sp.stat().st_size if sp.is_file() else 0
        except OSError:
            have = 0
        if have > want:
            try:
                sp.unlink()
            except OSError:
                pass
            have = 0
        state['bytes'][i] = min(have, want)
    got0 = sum(state['bytes'])
    _voice_progress('download', got0, total, 0.0, pid)
    stop = threading.Event()
    box = {'err': '', 'failed': 0, 'bad': set(), 'tries': {}}
    lock = threading.Lock()
    next_idx = [0]
    workers = []
    for _ in range(min(VOICE_CONNS, n)):
        t = threading.Thread(target=_voice_dl_worker,
                             args=(plan, pdir, state, stop, box, cancel, urls, next_idx, lock),
                             name='voice-part', daemon=True)
        t.start()
        workers.append(t)
    got_prev = got0
    t_prev = time.time()
    last_emit = 0.0
    while True:
        if cancel is not None and cancel.is_set():
            stop.set()
        if all(not t.is_alive() for t in workers):
            break
        now = time.time()
        got = sum(state['bytes'])
        if now - last_emit >= 0.5:
            spd = (got - got_prev) / max(0.001, now - t_prev)
            if spd < 0:
                spd = 0.0
            got_prev = got
            t_prev = now
            last_emit = now
            _voice_progress('download', got, total, spd, pid)
        time.sleep(0.08)
    for t in workers:
        try:
            t.join(timeout=1.5)
        except Exception:
            pass
    if cancel is not None and cancel.is_set():
        return {'ok': False, 'cancelled': True, 'msg': 'cancelled'}
    got = sum(state['bytes'])
    if got != total or box.get('failed'):
        pct = int(100.0 * got / total) if total else 0
        tail = (' · ' + box['err']) if box.get('err') else ''
        return {'ok': False, 'msg': '下载中断（已下 %d%%），再点一次接着下%s' % (pct, tail)}
    _voice_progress('verify', total, total, 0.0, pid)
    h = hashlib.sha256()
    try:
        for i in range(n):
            with open(_llama_seg_path(pdir, i), 'rb') as f:
                while True:
                    b = f.read(1048576)
                    if not b:
                        break
                    h.update(b)
    except Exception as ex:
        return {'ok': False, 'msg': '校验失败：%r' % (ex,)}
    if h.hexdigest() != pk['sha256']:
        _llama_rm_parts(pdir)
        return {'ok': False, 'msg': '文件校验不通过（下载可能损坏），已删除，请重试'}
    tmp = voices_dir() / (pk['file'] + '.join')
    try:
        with open(tmp, 'wb') as out:
            for i in range(n):
                with open(_llama_seg_path(pdir, i), 'rb') as f:
                    while True:
                        b = f.read(1048576)
                        if not b:
                            break
                        out.write(b)
    except Exception as ex:
        try:
            tmp.unlink()
        except OSError:
            pass
        return {'ok': False, 'msg': '合并文件失败：%s' % (ex,)}
    return {'ok': True, 'path': tmp}


def voice_download(pid, cancel=None):
    """Download + sha256-check + unpack one voice pack. Sources are probed in
    parallel (fastest first); the file is then fetched over up to 16 parallel
    Range streams in 1 MB segments, resumable. Returns {'ok': True} or
    {'ok': False, 'msg': ...}."""
    pk = _voice_pack(pid)
    if not pk:
        return {'ok': False, 'msg': 'unknown voice pack'}
    pid = str(pid)
    total = int(pk['bytes'])
    if voice_model_ok(pid):
        return {'ok': True, 'already': True}
    pdir = _voice_parts_dir(pid)
    try:
        pdir.mkdir(parents=True, exist_ok=True)
    except OSError as ex:
        return {'ok': False, 'msg': '无法创建下载目录：%s' % (ex,)}
    urls = tuple(pk.get('urls') or ())
    _voice_progress('probe', voice_part_bytes(pid), total, 0.0, pid)
    ranged, plain, codes = _voice_probe_urls(urls, cancel)
    if cancel is not None and cancel.is_set():
        return {'ok': False, 'cancelled': True, 'msg': 'cancelled'}
    if not ranged and not plain:
        vals = set(str(v) for v in codes.values())
        if 'HTTP 404' in vals:
            return {'ok': False, 'msg': '下载源上还没有这个声线包（HTTP 404），这个版本可能还没发布，请稍后再试'}
        tail = '、'.join(sorted(vals)[:3]) or '无响应'
        return {'ok': False, 'msg': '下载源都连不上（%s），请检查网络后再试' % tail}
    if ranged:
        res = _voice_download_parts(pid, pk, pdir, total, ranged + plain, cancel)
    else:
        res = _voice_download_single(pk, pid, plain, total, cancel)
    if not res.get('ok'):
        return res
    zip_path = res['path']
    if not ranged:
        # single-stream fallback did not hash the file yet
        _voice_progress('verify', total, total, 0.0, pid)
        h = hashlib.sha256()
        try:
            with open(zip_path, 'rb') as f:
                while True:
                    b = f.read(1048576)
                    if not b:
                        break
                    h.update(b)
        except Exception as ex:
            return {'ok': False, 'msg': '校验失败：%r' % (ex,)}
        if h.hexdigest() != pk['sha256']:
            try:
                zip_path.unlink()
            except OSError:
                pass
            return {'ok': False, 'msg': '文件校验不通过（下载可能损坏），已删除，请重试'}
    try:
        _voice_progress('unpack', total, total, 0.0, pid)
        okz = _voice_unzip(pid, zip_path)
    except Exception as ex:
        try:
            zip_path.unlink()
        except OSError:
            pass
        return {'ok': False, 'msg': '解压失败：%s' % (ex,)}
    try:
        zip_path.unlink()
    except OSError:
        pass
    if not okz:
        return {'ok': False, 'msg': '声线包解压后不完整，请重试'}
    if ranged:
        _llama_rm_parts(pdir)
    return {'ok': True}


def voice_begin_download(pid=None):
    pk = _voice_pack(pid)
    if not pk:
        voice_emit({'el': 'voice', 'act': 'downloaded', 'ok': False, 'pack': str(pid or ''), 'msg': 'unknown voice pack'})
        return
    pid = str(pid)
    with VC['dl_lock']:
        if VC.get('dl') is not None:
            return
        cancel = threading.Event()
        VC['dl'] = {'pack': pid, 'cancel': cancel, 'last': None}

    def run():
        try:
            res = voice_download(pid, cancel)
        except Exception as ex:
            res = {'ok': False, 'msg': '下载出错：%r' % (ex,)}
        VC['dl'] = None
        if res.get('ok'):
            VC['err'] = ''
            voice_emit({'el': 'voice', 'act': 'downloaded', 'ok': True, 'pack': pid})
        elif res.get('cancelled'):
            voice_emit({'el': 'voice', 'act': 'cancelled', 'pack': pid})
        else:
            msg = str(res.get('msg') or '下载失败')
            VC['err'] = msg
            voice_emit({'el': 'voice', 'act': 'downloaded', 'ok': False, 'pack': pid, 'msg': msg})

    threading.Thread(target=run, name='voice-dl', daemon=True).start()


def _voice_build_config(mod, pid, d):
    pk = VOICE_PACKS[pid]
    cg = pk.get('cfg') or {}
    eng = cg.get('engine') or pk.get('engine') or 'kokoro'
    rules = ','.join(str(d / r) for r in (cg.get('rules') or []))
    if eng == 'kokoro':
        lexis = ','.join(str(d / x) for x in (cg.get('lexicons') or []))
        kc = mod.OfflineTtsKokoroModelConfig(
            model=str(d / (cg.get('model') or 'model.onnx')), voices=str(d / (cg.get('voices') or 'voices.bin')),
            tokens=str(d / (cg.get('tokens') or 'tokens.txt')), lexicon=lexis)
        mc = mod.OfflineTtsModelConfig(kokoro=kc, num_threads=2, debug=False, provider='cpu')
    elif eng == 'matcha':
        mo = mod.OfflineTtsMatchaModelConfig(
            acoustic_model=str(d / cg['acoustic_model']), vocoder=str(d / cg['vocoder']),
            lexicon=','.join(str(d / x) for x in (cg.get('lexicons') or [])),
            tokens=str(d / cg['tokens']), dict_dir=str(d / cg['dict_dir']) if cg.get('dict_dir') else '',
            noise_scale=float(cg.get('noise_scale', 1.0)), length_scale=float(cg.get('length_scale', 1.0)))
        mc = mod.OfflineTtsModelConfig(matcha=mo, num_threads=2, debug=False, provider='cpu')
    else:
        vc = mod.OfflineTtsVitsModelConfig(
            model=str(d / cg['model']),
            lexicon=','.join(str(d / x) for x in (cg.get('lexicons') or [])),
            tokens=str(d / cg['tokens']), dict_dir=str(d / cg['dict_dir']) if cg.get('dict_dir') else '',
            noise_scale=float(cg.get('noise_scale', 0.667)), noise_scale_w=float(cg.get('noise_scale_w', 0.8)),
            length_scale=float(cg.get('length_scale', 1.0)))
        mc = mod.OfflineTtsModelConfig(vits=vc, num_threads=2, debug=False, provider='cpu')
    try:
        c = mod.OfflineTtsConfig(model=mc, rule_fsts=rules)
    except Exception:
        c = mod.OfflineTtsConfig(model=mc)
    try:
        c.max_num_sentences = 1
        c.rule_fsts = rules
    except Exception:
        pass
    return mod.OfflineTts(c)


def _voice_load(pid=None):
    """(Lazily) load the sherpa-onnx runtime + the chosen pack's model. Runs on
    a worker thread; returns the OfflineTts object."""
    pid = str(pid or VC.get('pack') or VOICE_DEFAULT)
    if pid not in VOICE_PACKS:
        pid = VOICE_DEFAULT
    with VC['load_lock']:
        if VC.get('tts') is not None and VC.get('pack') == pid:
            return VC['tts']
        lib = voice_lib_dir()
        if not lib:
            raise RuntimeError('package has no voice runtime')
        mod = VC.get('mod')
        if mod is None:
            try:
                os.add_dll_directory(str(lib))
            except Exception:
                pass
            if str(lib) not in sys.path:
                sys.path.insert(0, str(lib))
            pyd = None
            for p in lib.iterdir():
                if p.name.startswith('_sherpa_onnx') and p.suffix.lower() == '.pyd':
                    pyd = p
                    break
            if pyd is None:
                raise RuntimeError('voice runtime file missing')
            spec = importlib.util.spec_from_file_location('sherpa_onnx.lib._sherpa_onnx', str(pyd))
            m = importlib.util.module_from_spec(spec)
            spec.loader.exec_module(m)
            VC['mod'] = mod = m
        d = voice_model_dir(pid)
        # drop the previously loaded pack (only one pack stays in memory)
        VC['tts'] = None
        VC['ready'] = False
        tts = _voice_build_config(mod, pid, d)
        VC['tts'] = tts
        VC['pack'] = pid
        VC['ready'] = True
        VC['loading'] = False
        return tts


def _voice_wav_b64(samples, sr):
    """float samples -> 16-bit mono WAV -> base64 (the page plays it via Audio).
    Some speakers come out quiet, so each clip is peak-normalised to 0.8
    (gain capped at 6x so silent clips stay silent)."""
    sr = int(sr or 24000)
    n = min(len(samples), sr * 120)
    xs = [float(samples[i]) for i in range(n)]
    pk = 0.0
    for x in xs:
        ax = x if x >= 0 else -x
        if ax > pk:
            pk = ax
    g = min(6.0, 0.8 / pk) if pk > 1e-6 else 1.0
    a = array.array('h')
    for x in xs:
        v = x * g * 32767.0
        if v > 32767.0:
            v = 32767.0
        elif v < -32768.0:
            v = -32768.0
        a.append(int(v))
    pcm = a.tobytes()
    hdr = struct.pack('<4sI4s4sIHHIIHH4sI', b'RIFF', 36 + len(pcm), b'WAVE', b'fmt ', 16, 1, 1,
                      sr, sr * 2, 2, 16, b'data', len(pcm))
    return base64.b64encode(hdr + pcm).decode('ascii')


def _voice_clean_text(text, eng='kokoro'):
    """The Chinese lexicons have no typographic quotes/brackets; drop them so
    they are not reported as out-of-vocabulary tokens (pauses come from ，。？).
    MeloTTS / Matcha also skip the full-width colon, so turn it into a comma."""
    t = str(text or '')
    for ch in '\u201c\u201d\u2018\u2019\u300c\u300d\u300e\u300f"':
        t = t.replace(ch, '')
    if eng != 'kokoro':
        t = t.replace('\uff1a', '\uff0c')
    return t or str(text or '')


def _voice_synth(text, sid, speed):
    pid = str(VC.get('pack') or VOICE_DEFAULT)
    key = '%s:%d:%d:%s' % (pid, int(sid), int(round(float(speed) * 100)), text)
    hit = VC['cache'].get(key)
    if hit is not None:
        return hit
    tts = _voice_load(pid)
    pk = VOICE_PACKS.get(pid) or {}
    cg = pk.get('cfg') or {}
    eng = cg.get('engine') or pk.get('engine') or 'kokoro'
    try:
        sid = int(sid)
    except Exception:
        sid = 0
    if pk.get('multi') and int(pk.get('voices') or 0) > 0:
        sid = max(0, min(sid, int(pk.get('voices') or 0)))
    else:
        sid = 0
    txt = _voice_clean_text(text, eng)
    au = tts.generate(txt, sid=sid, speed=float(speed))
    sr = int(getattr(au, 'sample_rate', 0) or 24000)
    b64 = _voice_wav_b64(list(au.samples), sr)
    cache = VC['cache']
    cache[key] = b64
    VC['order'].append(key)
    while len(VC['order']) > 96:
        k0 = VC['order'].pop(0)
        cache.pop(k0, None)
    return b64


def _voice_worker():
    while True:
        q = VC.get('q')
        if q is None:
            return
        try:
            item = q.get(timeout=0.5)
        except queue.Empty:
            continue
        except Exception:
            return
        if item is None:
            return
        seq, text, sid, speed = item
        try:
            if VC.get('tts') is None:
                VC['loading'] = True
                VC['loading_pack'] = str(VC.get('pack') or VOICE_DEFAULT)
                voice_emit({'el': 'voice', 'act': 'loading', 'pack': VC['loading_pack']})
            b64 = _voice_synth(text, sid, speed)
            voice_emit({'el': 'voice', 'act': 'audio', 'seq': seq, 'sid': sid, 'pack': str(VC.get('pack') or ''), 'b64': b64})
        except Exception as ex:
            VC['loading'] = False
            flog('voice synth error %r' % (ex,))
            voice_emit({'el': 'voice', 'act': 'audio', 'seq': seq, 'sid': sid, 'err': str(ex)[:160]})


def voice_status():
    dl = VC.get('dl')
    packs = {}
    for pid, pk in VOICE_PACKS.items():
        packs[pid] = {'downloaded': bool(voice_model_ok(pid)), 'part': voice_part_bytes(pid), 'bytes': int(pk['bytes'])}
    info = {'ok': bool(VC.get('ready')), 'loading': bool(VC.get('loading')),
            'runtime': voice_runtime_ok(), 'pack': str(VC.get('pack') or ''), 'packs': packs}
    if dl and dl.get('last'):
        info['dl'] = dl['last']
    return info


def voice_handle(msg):
    act = str(msg.get('act') or '')
    pid = str(msg.get('pack') or '')
    if act == 'status':
        voice_emit({'el': 'voice', 'act': 'status', 'info': voice_status()})
    elif act == 'download':
        voice_begin_download(pid)
    elif act == 'cancel':
        dl = VC.get('dl')
        if dl and dl.get('cancel'):
            dl['cancel'].set()
    elif act == 'use':
        def warm():
            try:
                VC['loading'] = True
                VC['loading_pack'] = pid
                voice_emit({'el': 'voice', 'act': 'loading', 'pack': pid})
                if not _voice_pack(pid):
                    raise RuntimeError('unknown voice pack')
                if not voice_model_ok(pid):
                    raise RuntimeError('voice pack not downloaded')
                _voice_load(pid)
                VC['ready'] = True
                VC['loading'] = False
                VC['loading_pack'] = ''
                voice_emit({'el': 'voice', 'act': 'ready', 'pack': pid})
            except Exception as ex:
                VC['loading'] = False
                VC['loading_pack'] = ''
                voice_emit({'el': 'voice', 'act': 'error', 'pack': pid, 'msg': str(ex)[:160]})
        threading.Thread(target=warm, name='voice-warm', daemon=True).start()
    elif act == 'speak':
        text = str(msg.get('text') or '').strip()[:400]
        if not text:
            return
        try:
            sid = int(msg.get('sid') or 0)
        except Exception:
            sid = 0
        try:
            speed = float(msg.get('speed') or 1.0)
        except Exception:
            speed = 1.0
        speed = max(0.5, min(2.0, speed))
        if VC.get('q') is None:
            VC['q'] = queue.Queue()
        if VC.get('worker') is None or not VC['worker'].is_alive():
            VC['worker'] = threading.Thread(target=_voice_worker, name='voice-tts', daemon=True)
            VC['worker'].start()
        VC['q'].put((int(msg.get('seq') or 0), text, sid, speed))
    elif act == 'stop':
        q = VC.get('q')
        if q is not None:
            try:
                while True:
                    q.get_nowait()
            except Exception:
                pass
    elif act == 'unload':
        with VC['load_lock']:
            VC['tts'] = None
            VC['ready'] = False
            VC['pack'] = ''
        voice_emit({'el': 'voice', 'act': 'status', 'info': voice_status()})
    elif act == 'delete':
        target = pid if _voice_pack(pid) else (VC.get('pack') or '')
        if not _voice_pack(target):
            voice_emit({'el': 'voice', 'act': 'status', 'info': voice_status()})
            return
        with VC['load_lock']:
            if VC.get('pack') == target:
                VC['tts'] = None
                VC['ready'] = False
                VC['pack'] = ''
        shutil.rmtree(str(voice_model_dir(target)), ignore_errors=True)
        _llama_rm_parts(_voice_parts_dir(target))
        try:
            (voices_dir() / (VOICE_PACKS[target]['file'] + '.join')).unlink()
        except OSError:
            pass
        voice_emit({'el': 'voice', 'act': 'status', 'info': voice_status()})


def parse_voice_message(raw):
    try:
        obj = json.loads(str(raw))
    except Exception:
        return None
    if isinstance(obj, dict) and obj.get('el') == 'voice' and obj.get('act'):
        return obj
    return None


# ── 1.1.0：OCR 组件内置在 EXE 里（_MEIPASS/ocr）；页面按块来读，经 PostWebMessageAsJson 回给页面 ──
OCR_KEYS = ('pdf.min.js', 'pdf.worker.min.js', 'tesseract.min.js', 'worker.min.js',
            'core.js', 'chi_sim.traineddata.gz', 'eng.traineddata.gz')
OC = {'post': None}


def ocr_bundled_dir():
    here = resource_dir()
    for cand in (here / 'ocr', here.parent / 'ocr'):
        if cand.is_dir():
            return cand
    return None


def ocr_bundled_info():
    d = ocr_bundled_dir()
    if not d:
        return {'dir': '', 'ok': False, 'files': {}}
    files = {}
    for k in OCR_KEYS:
        p = d / k
        files[k] = p.stat().st_size if p.is_file() else 0
    return {'dir': str(d), 'ok': all(files.get(k, 0) > 0 for k in OCR_KEYS), 'files': files}


def ocr_handle(msg):
    """Read one chunk of a bundled OCR file and post it back as base64."""
    out = {'el': 'ocr', 'act': 'data', 'id': msg.get('id'), 'key': str(msg.get('key') or '')}
    try:
        key = out['key']
        if key not in OCR_KEYS:
            out['err'] = 'bad key'
        else:
            d = ocr_bundled_dir()
            p = (d / key) if d else None
            if not p or not p.is_file():
                out['err'] = 'missing'
            else:
                total = p.stat().st_size
                try:
                    off = int(msg.get('off') or 0)
                    ln = int(msg.get('len') or 0)
                except Exception:
                    off, ln = 0, 0
                if off < 0:
                    off = 0
                if off > total:
                    off = total
                if ln <= 0 or ln > 2097152:
                    ln = 393216
                with open(p, 'rb') as f:
                    f.seek(off)
                    raw = f.read(ln)
                out['total'] = total
                out['off'] = off
                out['b64'] = base64.b64encode(raw).decode('ascii') if raw else ''
    except Exception as ex:
        out['err'] = 'read error: %r' % (ex,)
    post = OC.get('post')
    if post:
        post(out)


def filter_for(ext):
    ext = (ext or '').lower()
    if ext == '.txt':
        return 'Text files (*.txt)|*.txt|All files (*.*)|*.*'
    if ext == '.md':
        return 'Markdown (*.md)|*.md|All files (*.*)|*.*'
    if ext == '.epub':
        return 'EPUB (*.epub)|*.epub|All files (*.*)|*.*'
    return 'All files (*.*)|*.*'


def parse_save_message(raw):
    try:
        obj = json.loads(str(raw))
    except Exception:
        return None
    if not isinstance(obj, dict) or obj.get('el') != 'save':
        return None
    name = os.path.basename(str(obj.get('name') or '')) or 'emendleaf-export.txt'
    b64 = obj.get('b64') or ''
    return name, str(b64)


# Runs at document creation in every page: turns the app's <a download> exports
# (blob URLs) into a native "Save as" dialog through the WebView2 message channel.
HOOK_JS = r"""
(function () {
  if (window.__elShellHooked) return;
  window.__elShellHooked = true;
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[download]') : null;
    if (!a) return;
    var wv = window.chrome && window.chrome.webview;
    if (!wv || !wv.postMessage) return;
    e.preventDefault();
    e.stopPropagation();
    var name = a.getAttribute('download') || 'emendleaf-export.txt';
    var href = a.href;
    fetch(href).then(function (r) { return r.blob(); }).then(function (b) {
      var fr = new FileReader();
      fr.onload = function () {
        var s = String(fr.result || '');
        var b64 = s.indexOf(',') >= 0 ? s.slice(s.indexOf(',') + 1) : '';
        try { wv.postMessage(JSON.stringify({ el: 'save', name: name, b64: b64 })); } catch (err) {}
      };
      fr.readAsDataURL(b);
    }).catch(function () {});
  }, true);
})();
"""


def _set_dpi_aware():
    try:
        ctypes.windll.user32.SetProcessDPIAware()
    except Exception:
        pass


def run_gui():
    _set_dpi_aware()
    html_path, raw = prepare_html()
    storage = data_root() / 'webview2'
    storage.mkdir(parents=True, exist_ok=True)
    frame_url = html_path.as_uri()
    dbg_port = os.environ.get('EMENDLEAF_REMOTE_DEBUG_PORT', '').strip()

    import clr
    core_dll, wf_dll, native_dir = wv_dlls()
    os.environ['Path'] = os.environ.get('Path', '') + ';' + str(native_dir)
    clr.AddReference('System.Windows.Forms')
    clr.AddReference('System.Drawing')
    clr.AddReference(str(core_dll))
    clr.AddReference(str(wf_dll))
    import System.Windows.Forms as WinForms
    from System import Action, String, Object
    from System.Drawing import Color, Size, Icon
    from System.Threading import Thread, ThreadStart, ApartmentState
    from System.Threading.Tasks import Task, TaskScheduler
    from Microsoft.Web.WebView2.WinForms import CoreWebView2CreationProperties, WebView2

    state = {'loaded': False, 'failed': None, 'wd': None, 'form': None}

    def base_title():
        return 'Emendleaf'

    def run_ui():
        try:
            WinForms.Application.EnableVisualStyles()
            WinForms.Application.SetCompatibleTextRenderingDefault(False)
            scale = 1.0
            try:
                dpi = ctypes.windll.user32.GetDpiForSystem()
                if dpi:
                    scale = dpi / 96.0
            except Exception:
                pass
            form = WinForms.Form()
            form.Text = base_title()
            form.ClientSize = Size(int(1180 * scale), int(820 * scale))
            form.MinimumSize = Size(int(380 * scale), int(560 * scale))
            form.StartPosition = WinForms.FormStartPosition.CenterScreen
            form.BackColor = Color.FromArgb(255, BG_RGB[0], BG_RGB[1], BG_RGB[2])
            try:
                form.Icon = Icon.ExtractAssociatedIcon(WinForms.Application.ExecutablePath)
            except Exception:
                pass
            state['form'] = form

            wv = WebView2()
            wv.Dock = WinForms.DockStyle.Fill
            props = CoreWebView2CreationProperties()
            props.UserDataFolder = str(storage)
            extra = ''
            if dbg_port.isdigit():
                extra += ' --remote-debugging-port=%s' % dbg_port
            props.AdditionalBrowserArguments = '--disable-features=ElasticOverscroll' + extra
            wv.CreationProperties = props
            try:
                wv.DefaultBackgroundColor = Color.FromArgb(255, BG_RGB[0], BG_RGB[1], BG_RGB[2])
            except Exception:
                pass
            form.Controls.Add(wv)

            wd = WinForms.Timer()
            wd.Interval = 60000
            state['wd'] = wd

            def show_load_error():
                try:
                    msg = (
                        '页面没有在窗口里加载出来。\n\n'
                        '可以试试：\n'
                        '1. 用 Edge 浏览器打开 Emendleaf.html（随程序一起提供的那个文件）也能正常阅读；\n'
                        '2. 在 Windows 设置里修复 Microsoft Edge WebView2 运行时；\n'
                        '3. 重启电脑后再打开。\n\n'
                        'The page did not load in the window.\n'
                        'Try opening Emendleaf.html in Microsoft Edge, or repair the Microsoft Edge WebView2 Runtime.'
                    )
                    WinForms.MessageBox.Show(form, msg, 'Emendleaf', WinForms.MessageBoxButtons.OK, WinForms.MessageBoxIcon.Warning)
                except Exception:
                    pass
                try:
                    form.Close()
                except Exception:
                    pass

            def on_wd(sender, e):
                wd.Stop()
                if state['loaded']:
                    return
                flog('watchdog fired, failed=%r' % (state['failed'],))
                show_load_error()

            def arm_watchdog(ms):
                try:
                    wd.Stop()
                    wd.Interval = int(ms)
                    wd.Start()
                except Exception:
                    pass

            wd.Tick += on_wd

            # ---------------- dialogs / messages ----------------
            def do_save(name, b64):
                try:
                    data = base64.b64decode(b64 or '')
                except Exception:
                    return False
                try:
                    ext = os.path.splitext(name)[1].lower()
                    dlg = WinForms.SaveFileDialog()
                    dlg.Title = '保存导出文件 / Save export'
                    dlg.FileName = name
                    dlg.AddExtension = True
                    dlg.OverwritePrompt = True
                    dlg.Filter = filter_for(ext)
                    if dlg.ShowDialog(form) != WinForms.DialogResult.OK:
                        return False
                    path = str(dlg.FileName)
                    if not os.path.splitext(path)[1]:
                        path += (ext or '.txt')
                    Path(path).write_bytes(data)
                    flog('saved %s (%d bytes)' % (path, len(data)))
                    return True
                except Exception as ex:
                    flog('save error %r' % (ex,))
                    return False

            def on_msg(sender, a):
                try:
                    raw_msg = ''
                    try:
                        raw_msg = a.TryGetWebMessageAsString() or ''
                    except Exception:
                        raw_msg = ''
                    if not raw_msg:
                        try:
                            j = a.get_WebMessageAsJson()
                            obj = json.loads(j)
                            raw_msg = obj if isinstance(obj, str) else j
                        except Exception:
                            raw_msg = ''
                    parsed = parse_save_message(raw_msg)
                    if parsed:
                        flog('save message name=%s b64len=%d' % (parsed[0], len(parsed[1])))
                        do_save(parsed[0], parsed[1])
                        return
                    omsg = None
                    if '"ocr"' in raw_msg:
                        try:
                            omsg = json.loads(raw_msg)
                        except Exception:
                            omsg = None
                    if isinstance(omsg, dict) and omsg.get('el') == 'ocr':
                        ocr_handle(omsg)
                        return
                    lmsg = parse_llama_message(raw_msg)
                    if lmsg:
                        flog('llama message act=%s key=%s' % (lmsg.get('act'), lmsg.get('key')))
                        llama_handle(lmsg)
                        return
                    vmsg = parse_voice_message(raw_msg)
                    if vmsg:
                        flog('voice message act=%s' % vmsg.get('act'))
                        voice_handle(vmsg)
                except Exception as ex:
                    flog('msg error %r' % (ex,))

            def on_download(sender, a):
                # fallback when the JS hook is not active: still give a Save dialog
                try:
                    name = os.path.basename(str(a.ResultFilePath)) or 'emendleaf-export.bin'
                    ext = os.path.splitext(name)[1].lower()
                    dlg = WinForms.SaveFileDialog()
                    dlg.Title = '保存导出文件 / Save export'
                    dlg.FileName = name
                    dlg.AddExtension = True
                    dlg.OverwritePrompt = True
                    dlg.Filter = filter_for(ext)
                    if dlg.ShowDialog(form) == WinForms.DialogResult.OK:
                        a.ResultFilePath = str(dlg.FileName)
                    else:
                        a.Cancel = True
                except Exception as ex:
                    flog('download error %r' % (ex,))

            # ---------------- core events ----------------
            def set_title(sender, a=None):
                try:
                    t = str(sender.DocumentTitle or '').strip()
                    if t:
                        form.Text = t
                except Exception:
                    pass

            def on_nav_done(sender, a):
                try:
                    if a.IsSuccess:
                        state['loaded'] = True
                        try:
                            wd.Stop()
                        except Exception:
                            pass
                        flog('navigation ok')
                    else:
                        state['failed'] = 'nav: %s' % (a.WebErrorStatus,)
                        flog('navigation failed: %s' % (a.WebErrorStatus,))
                except Exception as ex:
                    flog('nav handler error %r' % (ex,))

            def navigate(core):
                try:
                    core.Navigate(frame_url)
                    flog('navigate %s' % frame_url)
                except Exception as ex:
                    state['failed'] = 'navigate %r' % (ex,)
                    flog('navigate error %r' % (ex,))
                    arm_watchdog(800)

            def on_init(sender, a):
                try:
                    if not a.IsSuccess:
                        state['failed'] = 'init: %r' % (a.InitializationException,)
                        flog(state['failed'])
                        arm_watchdog(600)
                        return
                    core = wv.CoreWebView2
                    if core is None:
                        state['failed'] = 'init: no CoreWebView2'
                        flog(state['failed'])
                        arm_watchdog(600)
                        return
                    state['core'] = core

                    def _post_llama(obj):
                        try:
                            js = json.dumps(obj, ensure_ascii=False)
                        except Exception:
                            return

                        def _do():
                            try:
                                core.PostWebMessageAsJson(js)
                            except Exception as ex2:
                                flog('post error %r' % (ex2,))
                        try:
                            form.BeginInvoke(Action(_do))
                        except Exception:
                            _do()

                    LL['post'] = _post_llama
                    VC['post'] = _post_llama
                    OC['post'] = _post_llama

                    try:
                        st = core.Settings
                        st.AreDefaultContextMenusEnabled = True
                        st.AreDevToolsEnabled = bool(dbg_port.isdigit())
                        st.AreBrowserAcceleratorKeysEnabled = True
                        st.IsStatusBarEnabled = False
                        st.IsZoomControlEnabled = True
                        st.IsScriptEnabled = True
                        st.IsWebMessageEnabled = True
                    except Exception as ex:
                        flog('settings error %r' % (ex,))
                    core.DocumentTitleChanged += set_title
                    core.NavigationCompleted += on_nav_done
                    core.WebMessageReceived += on_msg
                    core.DownloadStarting += on_download

                    def on_new_window(s, ea):
                        # window.open(url, '_blank') from the page: hand allow-listed
                        # links (update download / hub / repo) to the system browser,
                        # never create a second WebView.
                        try:
                            u = str(ea.Uri or '')
                            if open_external(u):
                                flog('new window -> browser %s' % u)
                        except Exception as ex:
                            flog('new window error %r' % (ex,))
                        try:
                            ea.set_Handled(True)
                        except Exception:
                            pass

                    def on_nav_start(s, ea):
                        # Keep the frame on the bundled reader page: any non-file
                        # navigation (e.g. location.href to a download or the hub)
                        # is cancelled here and opened in the system browser.
                        try:
                            u = str(ea.Uri or '')
                            if u.startswith('file:') or u.startswith('about:') or u.startswith('data:'):
                                return
                            try:
                                ea.Cancel = True
                            except Exception:
                                pass
                            if open_external(u):
                                flog('navigation -> browser %s' % u)
                            else:
                                flog('blocked navigation %s' % u)
                        except Exception as ex:
                            flog('nav start error %r' % (ex,))

                    def on_proc_failed(s, ea):
                        try:
                            state['failed'] = 'process: %s' % (ea.ProcessFailedKind,)
                            flog('process failed: %s %s' % (ea.ProcessFailedKind, ea.Reason))
                            if not state['loaded']:
                                arm_watchdog(600)
                        except Exception:
                            pass

                    core.NewWindowRequested += on_new_window
                    core.NavigationStarting += on_nav_start
                    core.ProcessFailed += on_proc_failed

                    try:
                        task = core.AddScriptToExecuteOnDocumentCreatedAsync(HOOK_JS)
                        sched = TaskScheduler.FromCurrentSynchronizationContext()
                        task.ContinueWith(Action[Task[String]](lambda _t: navigate(core)), sched)
                        flog('hook registered, navigating after registration')
                    except Exception as ex:
                        flog('hook register error %r' % (ex,))
                        navigate(core)
                except Exception as ex:
                    state['failed'] = 'init handler %r' % (ex,)
                    flog(state['failed'])
                    arm_watchdog(800)

            wv.CoreWebView2InitializationCompleted += on_init

            def on_shown(sender, e):
                try:
                    if wv.CoreWebView2 is None:
                        wv.EnsureCoreWebView2Async(None)
                    arm_watchdog(60000)
                except Exception as ex:
                    state['failed'] = 'ensure %r' % (ex,)
                    flog(state['failed'])
                    arm_watchdog(800)

            def on_closed(sender, e):
                try:
                    wd.Stop()
                except Exception:
                    pass
                try:
                    _llama_kill()
                except Exception:
                    pass
                try:
                    WinForms.Application.Exit()
                except Exception:
                    pass

            form.Shown += on_shown
            form.FormClosed += on_closed
            flog('form created, running')
            WinForms.Application.Run(form)
            flog('message loop ended')
        except Exception as ex:
            flog('fatal ui error %r' % (ex,))
            try:
                WinForms.MessageBox.Show('Emendleaf could not start: %r' % (ex,), 'Emendleaf')
            except Exception:
                pass

    th = Thread(ThreadStart(run_ui))
    th.SetApartmentState(ApartmentState.STA)
    th.Start()
    th.Join()


NET_HOSTS_OK = ('https://podcatcher962.github.io', 'https://github.com',
                'https://raw.githubusercontent.com', 'https://gh-proxy.com',
                'https://ghproxy.net',
                # optional AI rewrite: quick-fill presets only; nothing is sent unless
                # the user saves an endpoint and presses "AI rewrite" (their own key)
                'https://api.deepseek.com', 'https://dashscope.aliyuncs.com',
                'https://api.moonshot.cn', 'https://api.siliconflow.cn',
                'https://open.bigmodel.cn', 'https://cloud.siliconflow.cn')


def _net_hosts(text):
    import re as _re
    return sorted(set(_re.findall(r'https://[A-Za-z0-9.\-]+', text)))


def _net_hosts_ok(text):
    hosts = _net_hosts(text)
    return bool(hosts) and set(hosts) <= set(NET_HOSTS_OK) and 'fetch(' in text


def selfcheck(outfile):
    info = {'app': APP_NAME, 'version': VERSION, 'build': BUILD, 'frozen': bool(getattr(sys, 'frozen', False))}
    try:
        html_path, raw = prepare_html()
        text = raw.decode('utf-8', 'replace')
        import re as _re
        i0 = text.find('window.EL')
        vm = _re.search(r"VERSION:\s*'([^']+)'", text[i0:i0 + 400]) if i0 >= 0 else None
        try:
            c, w, n = wv_dlls()
            loader = n / 'WebView2Loader.dll'
            dll_info = {'core': c.is_file(), 'winforms': w.is_file(), 'loader': loader.is_file()}
            dlls = all(dll_info.values())
        except Exception as ex:
            dll_info = {'error': repr(ex)}
            dlls = False
        try:
            exe = llama_runner()
            llama_info = {'runner': bool(exe), 'path': str(exe) if exe else ''}
        except Exception as ex2:
            llama_info = {'runner': False, 'error': repr(ex2)}
        try:
            vo_info = {'runtime': voice_runtime_ok(), 'lib': str(voice_lib_dir() or ''),
                       'packs': list(VOICE_PACKS.keys()),
                       'pack_bytes': VOICE_PACKS[VOICE_DEFAULT]['bytes'], 'pack_sha256': VOICE_PACKS[VOICE_DEFAULT]['sha256'],
                       'model_present': voice_model_ok(VOICE_DEFAULT)}
        except Exception as ex3:
            vo_info = {'runtime': False, 'error': repr(ex3)}
        try:
            oc_info = ocr_bundled_info()
        except Exception as ex4:
            oc_info = {'ok': False, 'error': repr(ex4)}
        frozen = bool(getattr(sys, 'frozen', False))
        info.update({
            'ok': bool(vm and dlls and (llama_info.get('runner') or not frozen)
                       and (vo_info.get('runtime') or not frozen)
                       and (oc_info.get('ok') or not frozen)),
            'html_path': str(html_path),
            'html_bytes': len(raw),
            'html_sha256': hashlib.sha256(raw).hexdigest(),
            'html_version': vm.group(1) if vm else '?',
            'net_hosts': _net_hosts(text),
            'offline_except_updater': (_net_hosts_ok(text) and 'XMLHttpRequest' not in text
                                       and 'WebSocket' not in text and '<script src' not in text),
            'webview2': webview2_runtime(),
            'dlls': dll_info,
            'llama': llama_info,
            'voice': vo_info,
            'ocr': oc_info,
            'data_dir': str(data_root()),
        })
    except Exception as ex:
        info.update({'ok': False, 'error': repr(ex)})
    Path(outfile).write_text(json.dumps(info, ensure_ascii=False, indent=2), encoding='utf-8')
    return 0 if info.get('ok') else 1


def main(argv):
    args = argv[1:]
    if '--version' in args:
        try:
            sys.stdout.write('%s %s\n' % (APP_NAME, VERSION))
            sys.stdout.flush()
        except Exception:
            pass
        return 0
    if '--export-html' in args:
        idx = args.index('--export-html')
        if idx + 1 < len(args):
            Path(args[idx + 1]).write_bytes(bundled_html().read_bytes())
            return 0
        return 2
    if '--selfcheck' in args:
        idx = args.index('--selfcheck')
        if idx + 1 < len(args):
            return selfcheck(args[idx + 1])
        return 2
    try:
        run_gui()
        return 0
    except Exception as ex:
        try:
            ctypes.windll.user32.MessageBoxW(None, 'Emendleaf could not start.\n\n%r' % (ex,), 'Emendleaf', 0x10)
        except Exception:
            pass
        return 1


if __name__ == '__main__':
    sys.exit(main(sys.argv))
