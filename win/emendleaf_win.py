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
import base64
import ctypes
import hashlib
import json
import os
import socket
import subprocess
import sys
import threading
import time
import urllib.error
import urllib.request
from pathlib import Path

APP_NAME = 'Emendleaf'
VERSION = '0.16.0'
BUILD = '2026-12-18'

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
    'https://ghfast.top/https://github.com/podcatcher962/',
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
                    lmsg = parse_llama_message(raw_msg)
                    if lmsg:
                        flog('llama message act=%s key=%s' % (lmsg.get('act'), lmsg.get('key')))
                        llama_handle(lmsg)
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
                'https://ghfast.top', 'https://ghproxy.net',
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
        frozen = bool(getattr(sys, 'frozen', False))
        info.update({
            'ok': bool(vm and dlls and (llama_info.get('runner') or not frozen)),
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
