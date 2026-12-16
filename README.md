# Emendleaf · 轻量辅助阅读器

**Emendleaf**（emend 校订 + leaf 书页）是一个单文件、离线的辅助阅读器：排版舒服，人物卡与关系图随时看清“谁是谁”，还能就地把错字改掉（也可选接自己的大模型做局部改稿）；「脉络」按章摘录出场人物、关系线索与关键句。

- 单文件 HTML：`Emendleaf.html`（约 250 KB，双击即可在浏览器打开）
- Windows 桌面版：`Emendleaf.exe`（约 12 MB，不安装、不注册，用系统自带的 WebView2 渲染）
- 安卓版：`Emendleaf.apk`（约 0.14 MB，用系统 WebView 渲染，Android 5.0+；无需存储、相机、录音权限）
- 目标：体积小于同类商业阅读器（Reeden Windows 安装包约 57.7 MB 的约 1/5）；不打包语音模型、不内置浏览器内核、不内置在线 AI（可选的自备接口 AI 改稿不占体积）

> 名字取“会校订的书页”。非官方产品，与任何阅读平台或第三方品牌无关联。

---

## 功能

| | |
|---|---|
| 📖 阅读 | TXT（UTF-8 / UTF-16 / GB18030 自动识别）、EPUB（按书脊抽文字并分章）与纯文本 MD；**ZIP 压缩包当「书箱」**：包里的 TXT / MD / EPUB 逐个解开导入（封面图、__MACOSX 自动略过；带密码 / ZIP64 / 嵌套包请先手动解压），RAR / 7Z / PDF 认出来并明确提示暂不支持；丢了后缀的文件靠文件头识别（PK → EPUB 或 ZIP，文本 → TXT）；翻页 / 滚动、单双栏、字号、行距、段距、字体、纸张宽度；点屏幕左半边上一页、右半边下一页，手机也可左右滑动翻页 |
| 🎨 主题与双语 | 8 套护眼配色：浅色 素纸 / 米黄 / 浅绿 / 雾蓝 / 暖粉，深色 夜间 / 墨黑 / 暮蓝；界面中文 / English 一键切换（文档、菜单、提示、导出跟随） |
| 👤 人物卡 | 正文人名自动标出，点名字弹出人物卡：出现次数、别名、首见章节、出场章节热力格、带原文依据的关系 |
| 🕸️ 关系图 | 4 种布局（全图 / 环形 / 星图 / 树）；实线＝原文明确关系（每条可点回原句），虚线＝同场推测（并说明不等于真实关系） |
| 🧵 故事脉络 | 按章列出出场人物、本章首次出现的明确关系线索、最多 3 句关键句；顶部“人物出场”按章热力格一览每个人在哪几章出现；点标题 / 人物 / 句子跳回原文；可导出 Markdown |
| ✏️ 就地改错字 | 正文双击任意一段直接改文字（手机在翻页模式下长按本段约半秒进入改字，底部有保存 / 取消）；查找替换、人名全书统一（异写 / 称呼改本名）；修改前自动保留导入时的原始文本，可一键还原、可下载备份 |
| ✨ AI 改稿（可选） | 默认关闭。自己在「更多 → AI 改稿设置」里填 OpenAI 兼容接口（DeepSeek / 通义千问 / Kimi / 硅基流动可一键填入，也可填本机模型）与密钥；改字时点「✦ AI 改稿」，只把**正在改的这一段**发给该接口，建议出来后你看过、可改文字，再决定「采纳并保存」；采纳前自动留原始备份。密钥只存本机、不进导出文件 |
| 📤 导出 | 当前文本 TXT、修订版 EPUB（按当前文字重新排版的新书，不碰原文件）、人物关系 Markdown、故事脉络 Markdown、原始备份 |
| 🔄 升级与直达 | 「更多 → 关于 Emendleaf」顶部有当前版本与三个按钮：**检查更新 · 升级最新版**（有新版直接给出本机对应安装包：APK / EXE / 单文件 HTML，带大小与 sha256，可换镜像或 GitHub 直连）、**兰兰软件集**、**GitHub 仓库**；平时不联网，只有点「检查更新」才读一次版本清单 |
| 🔒 隐私 | 平时不发起任何网络请求：不注册、不登录、不统计、不上传；所有解析、分析、修改、导出都在本机完成。只在你主动做两件事时才联网：点「检查更新」读取一次版本清单（不带书、不带设备标识）；或在「更多 → AI 改稿设置」里自己填了接口、又在改字时点了「✦ AI 改稿」并确认，只把正在改的那一段发给你填的接口。不配置、不点击就一个请求都没有；点下载由系统浏览器打开官方发布页（安卓版页面由本机回环 127.0.0.1 提供，仅本机可访问，服务只监听回环地址） |

说明：人物、关系、故事脉络均由离线规则抽取，**可能有错误、遗漏或误读**，只作阅读辅助线索，请以原文为准。“关系”的虚线只是同场推测，“脉络”的关键句是规则摘录而非完整摘要。

---

## 使用

- **Windows**：双击 `Emendleaf.exe` 直接使用。书籍与设置保存在 `%LOCALAPPDATA%\Emendleaf`（升级 exe 不丢书架；导出走系统“另存为”对话框）。升级：`更多 → 关于 Emendleaf → 检查更新 · 升级最新版`，下载后用新 EXE 替换旧文件即可。
- **浏览器**：双击 `Emendleaf.html`，拖入或“导入”TXT / EPUB / ZIP；数据存在当前浏览器的 IndexedDB / localStorage，换设备或清缓存前请先导出需要的书或备份。
- **安卓**：安装 `Emendleaf.apk`。书架与设置存在应用内（卸载即清空，重要书请先导出）；导出文件保存在「下载 / Emendleaf」；手机返回键先关弹层 / 侧栏 / 取消改字，再退出。升级：`更多 → 关于 Emendleaf → 检查更新 · 升级最新版`，下载 APK 后点开覆盖安装，书架、设置与进度保留。
- **示例**：欢迎页可一键打开内置示例书《雾川夜航》（10 章虚构文本，仅演示用）。

---

## 授权与署名（重要）

本项目以 **MIT License** 发布，永久免费，版权与署名：**© 2026 永远的兰兰（Lanlan Eternal）**。全文见 [LICENSE](LICENSE)，署名保留声明见 [NOTICE](NOTICE)，软件内「更多 → 开源与许可」「关于」「免责声明」三页与这里同口径。

- 你可以自由使用、复制、修改、合并、发布、分发、再授权及销售本软件（含商用）。
- **唯一的强制义务是保留版权声明与许可声明**：再分发、转载或二次开发时，请保留 `LICENSE`、`NOTICE` 与界面里的作者署名「© 2026 永远的兰兰（Lanlan Eternal）」，不得移除或替换。
- `LICENSE` 保持纯英文标准 MIT 全文，便于托管平台自动识别；中文说明放在本文件与 `NOTICE`。
- 二次开发建议在 README 或关于页留一行：「基于 Emendleaf © 2026 永远的兰兰（Lanlan Eternal）」。

---

## 免责声明

本软件为本地电子书阅读与辅助整理工具，不是任何阅读平台或作品的官方产品，与任何第三方品牌无关联。人物识别、关系抽取、同场推测与故事脉络均由离线规则自动生成，可能存在错误、遗漏或误读，仅作阅读线索，不构成对原作的权威解读；修改、导出前请自行核对并保留原始文件。软件不下载、不分发版权内容，导入的书籍由使用者自行提供，请支持正版、遵守当地法律法规。软件按「现状」提供，作者不对使用后果承担责任。

---

## English

**Emendleaf** is a single-file, offline reading companion: comfortable typesetting, character cards and a relations map that keep “who’s who” at hand, in-place typo fixes with an automatic original backup, and a chapter-by-chapter “Story” outline (who appears, relation clues, key lines — rule-based excerpts, not a full summary). Every relation clue and key line links back to the source sentence.

- `Emendleaf.html` — one self-contained HTML file (~250 KB), open in any modern browser.
- `Emendleaf.exe` — Windows desktop host (~12 MB, no installer, renders with the system WebView2).
- `Emendleaf.apk` — Android build (~0.14 MB, renders with the system WebView, Android 5.0+; no storage / camera / microphone permission).
- Offline by default: **no network requests are made unless you do it yourself** — pressing “Check for updates” in “More → About Emendleaf” fetches the version list once (no book, no device identifier); the download button then opens the official release page in your system browser, while “Lanlan’s software collection” and “GitHub repository” open those pages. An optional AI rewrite (off by default) only sends the paragraph you are editing to the OpenAI-compatible endpoint you entered yourself; leave it unconfigured and nothing goes online. Characters, relations and the story outline come from offline rules and may be wrong or incomplete — always trust the text itself. On Android the page is served from a loopback-only 127.0.0.1 listener inside the app; exports go to `Download/Emendleaf`.
- Upgrading: check for updates in About; on Android install the downloaded APK over the old one, on Windows replace the old `Emendleaf.exe` — your shelf, settings and progress stay.
- 8 eye-care themes (5 light / 3 dark), 中文 / English interface, TXT / EPUB / ZIP-archive (book box) import, TXT / revised EPUB / character-map MD / story-outline MD / original-backup export.
- Optional AI rewrite (your own key): while editing a paragraph press “✦ AI rewrite”; only that paragraph goes to your OpenAI-compatible endpoint (DeepSeek / Qwen / Kimi / SiliconFlow presets, or a local model). You review and can edit the suggestion before accepting; the original is backed up first.
- Turning pages: tap the left half for the previous page and the right half for the next (on a phone you can also swipe left / right); long-press a paragraph (~half a second) to edit it in place, then Save or Cancel from the bar at the bottom.

### Licence & attribution (important)

Released under the **MIT License**, © 2026 永远的兰兰 (Lanlan Eternal). Full text: [LICENSE](LICENSE); attribution-retention statement: [NOTICE](NOTICE).

You may use, copy, modify, merge, publish, distribute, sublicense and sell the software freely, including commercially. The one mandatory condition is keeping the copyright and licence notices: when you redistribute or adapt it, keep `LICENSE`, `NOTICE` and the author credit “© 2026 永远的兰兰 (Lanlan Eternal)” in the interface — do not remove or replace it. If you build on it, a line such as “Based on Emendleaf © 2026 永远的兰兰 (Lanlan Eternal)” is appreciated.

### Disclaimer

A local reading aid, not an official product of any reading platform or work and not affiliated with any third-party brand. Character recognition, relations and story outlines are generated by offline rules and may be wrong, incomplete or misleading; they are hints only. The software does not download or distribute copyrighted content; you supply your own books. Provided “as is”, without warranty of any kind.
