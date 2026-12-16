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
import sys
import time
from pathlib import Path

APP_NAME = 'Emendleaf'
VERSION = '0.11.0'
BUILD = '2026-12-16'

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
        info.update({
            'ok': bool(vm and dlls),
            'html_path': str(html_path),
            'html_bytes': len(raw),
            'html_sha256': hashlib.sha256(raw).hexdigest(),
            'html_version': vm.group(1) if vm else '?',
            'net_hosts': _net_hosts(text),
            'offline_except_updater': (_net_hosts_ok(text) and 'XMLHttpRequest' not in text
                                       and 'WebSocket' not in text and '<script src' not in text),
            'webview2': webview2_runtime(),
            'dlls': dll_info,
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
