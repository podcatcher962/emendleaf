# Emendleaf · 轻量辅助阅读器

**Emendleaf**（emend 校订 + leaf 书页）是一个单文件、平时离线的辅助阅读器：排版舒服，能导入单个文件或整个文件夹（每个一级子文件夹自动建成同名书架），书架有封面缩略图、可改书名作者、可批量归架与删除、一个搜索框同时搜书名作者与所有划线和想法；能读 TXT / MD / EPUB / PDF / MOBI / AZW3 / DOCX / HTML；排版可切简繁显示（只改显示不改原文）、首行缩进两字、两端对齐、点击区域三档、跟随系统浅色 / 深色，安卓上还能用音量键翻页；人物卡与关系图随时看清“谁是谁”，点一句话就能划线、写想法、加标签、查生词；可以给页面或句子加书签、按 1–10 档自动阅读、切换翻页动画；「伴读」可按章预读，先告诉你这一章讲什么、有哪些生词典故，也能就地解释这一句、解释人物、追问、问词；错字可以就地改掉（也可选接自己的接口做局部改稿）；「脉络」按章摘录出场人物、关系线索与关键句；右键菜单与单键快捷键（B / F / T / M、Ctrl+F）把常用动作收紧；接口设置里留了本机模型入口（Ollama / LM Studio，不内置模型）。

- 单文件 HTML：`Emendleaf.html`（约 560 KB，双击即可在浏览器打开）
- Windows 桌面版：`Emendleaf.exe`（约 12 MB，不安装、不注册，用系统自带的 WebView2 渲染）
- 安卓版：`Emendleaf.apk`（约 0.24 MB，用系统 WebView 渲染，Android 5.0+；无需存储、相机、录音权限）
- 目标：体积小于同类商业阅读器（Reeden Windows 安装包约 57.7 MB 的约 1/5）；不打包语音模型、不内置浏览器内核、不打包本地模型、不捆绑任何密钥

> 名字取“会校订的书页”。非官方产品，与任何阅读平台或第三方品牌无关联。

---

## 功能

| | |
|---|---|
| 📖 阅读与长书 | **格式**：TXT（UTF-8 / UTF-16 / GB18030 自动识别）、MD、EPUB（按书脊抽文字并分章，读取自带封面）、**PDF**（只取文字层；扫描版 / 图片型 PDF 会明确提示读不了，本软件不做 OCR）、**MOBI / AZW / AZW3 / PRC**（PalmDOC 未压缩与 LZ77 压缩；带 DRM、纯 KF8 或 Huff/CDIC 压缩的会说明原因并建议先用 Calibre 免费转 EPUB）、**DOCX**、**HTML / XHTML**；**ZIP 压缩包当「书箱」**：包里的书逐个解开导入（封面图、`__MACOSX` 自动略过；带密码 / ZIP64 / 嵌套包请先手动解压），RAR / 7Z 认出来并明确提示暂不支持；丢了后缀的文件靠文件头识别（EPUB / DOCX / ZIP / MOBI / PDF）。**排版**：翻页 / 滚动、翻页动画三档（滑动 / 淡入淡出 / 无动画，滚动模式下不可选）、单双栏、字号、行距、段距、字体、纸张宽度、**点击区域三档**（标准：点左半边上一页、右半边下一页；窄边：只认左右各 18% 的边来上一页 / 下一页，中间点句子；不轻点翻页：只选中句子不翻页）、**简繁显示**（原文 / 繁体，只改显示不改原文，划线与句读偏移不变）、**首行缩进两字**与**两端对齐**开关、**跟随系统浅色 / 深色**（系统亮暗切换时自动换到上次用的浅色或深色主题，关掉后保持手选主题）、界面语言（中文 / English / 中英双语）；**自动阅读**可定速度（1–10 档：翻页模式约 2.5–25 秒翻一页、滚动模式约 10–64 像素/秒平滑滚动，章末自动进下一章、全书末自停；手动翻页、点句子、滚轮、开弹窗或侧栏都会暂停）；**书签**：底栏 ☆ 给当前页加书签（翻页模式记页码与段落，滚动模式记位置比例与段落）、句读卡上给某一句加书签、目录面板顶部列出全部书签可一键跳回或删除、章节行显示 ★ 计数；**音量键翻页（安卓）**：阅读时按音量 + / − 翻页（滚动模式为向下 / 向上滚动一屏），弹窗、改字或关掉这个开关时不响应。**长书优化**：「卷一 第一章」类标题正确分章、超长章自动分节、人物与关系分片整理并缓存，几百万字（实测 378 万字 / 1214 章）的《大魏芳华》在手机上打开约 0.7 秒、后台整理约 1 秒，期间界面不卡 |
| 🗂️ 书架 · 文件夹导入 · 批量 | **导入文件夹**：点书架里的「导入文件夹」或把文件夹直接拖进窗口，递归导入其中的书；**每个一级子文件夹自动建成同名书架**（已有同名书架就并入），更深子文件夹里的书归到那个一级书架，根目录的书与 ZIP 书箱里的书留在「全部」；隐藏文件、`__MACOSX`、`node_modules` 与非书文件自动跳过，导入结果提示成功 / 建成书架 / 跳过 / 失败数。**封面缩略图**：EPUB 自带封面自动读取并缩小保存，其它书用首字加格式的纯色书脊。**改书名 / 作者**：只改书架里显示的书名与作者，不动正文。**批量管理**：勾选多本后可全选 / 清空选择、批量归入一个或多个书架（可顺手新建书架）、从当前书架移出、批量删除（只删本机副本，连同修改、划线与书签）。**分类书架**：可新建、改名、清空、删除书架，一本书可同时属于多个；删书架或清空书架不动书，书始终留在「全部」。**搜索**：一个搜索框同时过滤书名、作者（简繁体都认）并搜全书架所有书的划线与想法（命中列表带书名、章节、颜色点、标签与想法，点一下打开那本书并跳到那一句）。可按最近阅读 / 最近导入 / 书名 / 大小排序 |
| 🎨 主题与双语 | 8 套护眼配色：浅色 素纸 / 米黄 / 浅绿 / 雾蓝 / 暖粉，深色 夜间 / 墨黑 / 暮蓝；界面中文 / English / **中英双语**（中文为主、英文小字叠排）一键切换（菜单、提示、导出跟随）；**首页欢迎屏就有三组开关**：主题 浅色 / 深色、阅读模式 滚动 / 翻页、语言 中文 / English / 双语 |
| 🖱️ 右键菜单 · 快捷键 | **右键菜单**（四类目标）：正文句子——解释这句 / 解释人物 / 问词 / 四色划线 / 写想法 / 加句书签 / 复制这句 / 书内查找 / 伴读与 AI 接口设置；选中的文字——复制选中的文字 / 问伴读这段文字 / 书内查找；正文空白或底栏——本页书签 / 目录 / 上一页·下一页（滚动模式为上一章·下一章）/ 浅色·夜间切换 / 翻页·滚动模式 / 排版 / 全书查找 / 接口设置；书架里的书——打开 / 改书名作者 / 归入书架 / 移出当前书架 / 批量管理 / 删除（只删本机副本）。**单键快捷键**（不在输入框里时）：`B` 本页书签、`F` 或 `Ctrl+F` 全书查找、`T` 排版面板、`M` 浅色 / 夜间切换；`Esc`、点别处或滚动即收起菜单 |
| 👤 人物卡 | 正文人名自动标出，点名字弹出人物卡：出现次数、别名、首见章节、出场章节热力格、带原文依据的关系；人物面板可搜索、可把不是人名的词「忽略」；容易认错的常见词不列 |
| 🕸️ 关系图 | 4 种布局（全图 / 环形 / 星图 / 树）；**默认只画 30 位核心人物**，可切「只看有关系的 / 全部人物」，顶部写明当前画了多少位、总数多少；实线＝原文明确关系（每条可点回原句），虚线＝同场推测（并说明不等于真实关系） |
| 🧵 故事脉络 | 按章列出出场人物、本章首次出现的明确关系线索、最多 3 句关键句；顶部「人物出场」是全书章节热力条（canvas 绘制，点任意位置跳到那一章），分章卡片按当前章的窗口显示（前 20 章 / 后 20 章 / 回到当前章），大书不卡；可导出 Markdown |
| ✍️ 划线 · 想法 · 句读卡 | 在阅读页轻点（手机在翻页模式下点屏幕中间区域）或选中一句话，弹出「句读卡」：四色划线、写想法 / 改想法、复制、取消划线、给这一句加书签；写想法弹窗里有 5 个快捷标签（伏笔 / 人物 / 疑问 / 好句 / 背景）、弹窗内可直接改颜色或删除划线、带字数计数；句读卡上显示标签与想法预览；已划线处点一下可重新选中；所有划线按章归档在「伴读」面板的「划线笔记」里，可按文字 / 标签搜索、按颜色筛选、只看有想法或标签的条目，每条可跳回原句、「改想法」或删除 |
| 📚 离线小词典 | 内置约 220 条古人名、官职、制度、地名、民族等常见词（不联网）；选中句子时，句子里命中的词在句读卡上列出，点一下看释义，也可「在书里找」或「问伴读」 |
| ✦ 伴读预读（可选 · 自备接口） | 默认不配置、不联网。在「更多 → AI 接口设置」里填一个 OpenAI 兼容接口（DeepSeek、通义千问、Kimi、硅基流动，或本机 Ollama / LM Studio 等）和密钥（只存在这台设备上）；没有密钥时设置页有「没有 key？先用免费的」引导，可去智谱（GLM-4-Flash）或硅基流动领一个免费 key 再回来填：**预读本章 / 预读后 5 章 / 整本预读**（可暂停、可清空），按章生成导读、原文里真出现的词条（附释义与类别）、旁注（带可点回原文的句子）、本章小结；当前章预读好后，正文里有词条的词带点状下划线，目录里已预读的章带 ✦；句读卡上可对任意一句「解释这句」（带上下文，结果缓存）、「问词」、「追问」（多轮）；预读时只发当前章原文与上一章小结，不发全书。**解释人物**：在句读卡或右键菜单上对文中人物点「解释人物」，自动附上书中提到该人物的原句与离线关系摘要，结果本机缓存，可再解释一次或追问。**本机模型入口**：「伴读与 AI · 接口设置」里可直接填入本机 Ollama（`http://127.0.0.1:11434/v1`）或 LM Studio（`http://127.0.0.1:1234/v1`）地址、探测本机已装模型并点选，附 5 款小模型推荐表（Spark-X2.6-1.7B / Spark-X2.6-4B / Qwen3.5-2B / Qwen3.5-0.8B / GujinBridge-Qwen3-1.7B：量化、体积、建议内存、许可与可复制的安装命令；软件不内置模型，需自己装 Ollama 或 LM Studio） |
| ✏️ 就地改错字 | 正文双击任意一段直接改文字（手机在翻页模式下长按本段约半秒进入改字，底部有保存 / 取消）；查找替换、人名全书统一（异写 / 称呼改本名）；修改前自动保留导入时的原始文本，可一键还原、可下载备份 |
| ✨ AI 改稿（可选） | 默认关闭。与伴读共用「更多 → AI 接口设置」里的自备接口；改字时点「✦ AI 改稿」，只把**正在改的这一段**发给该接口，建议出来后你看过、可改文字，再决定「采纳并保存」；采纳前自动留原始备份。密钥只存本机、不进导出文件 |
| 📤 导出 | 当前文本 TXT、**修订版 EPUB（任何书都能导，TXT 也行：按当前文字重新排版的新书，不碰原文件）**、人物关系 Markdown、故事脉络 Markdown、**划线笔记与伴读 Markdown**（按章列出你的划线与想法及颜色 / 标签，单列「书签」一节，并附上各章伴读预读）、原始备份 |
| 🔄 升级与直达 | 「更多 → 关于 Emendleaf」顶部有当前版本与三个按钮：**检查更新 · 升级最新版**（有新版直接给出本机对应安装包：APK / EXE / 单文件 HTML，带大小与 sha256，可换镜像或 GitHub 直连）、**兰兰软件集**、**GitHub 仓库**；平时不联网，只有点「检查更新」才读一次版本清单 |
| 🔒 隐私 | 平时不发起任何网络请求：不注册、不登录、不统计、不上传；所有解析、分析、划线、词典、导出都在本机完成。只在你主动做这些事时才联网：点「检查更新」读取一次版本清单（约 100 KB，不带书、不带设备标识）；或在「更多 → AI 接口设置」里自己填了接口、又主动点了 AI 功能——AI 改稿只发正在改的那一段，伴读预读只发那一章原文与上一章小结，解释 / 问词 / 追问只发那一句与你的问题，解释人物只发人物名、离线关系摘要与书中相关原句；连本机 127.0.0.1 的 Ollama / LM Studio 时内容不出这台电脑；不发全书、不带设备标识。不配置、不点击就一个请求都没有；点下载由系统浏览器打开官方发布页（安卓版页面由本机回环 127.0.0.1 提供，仅本机可访问，服务只监听回环地址） |

说明：人物、关系、故事脉络由离线规则抽取，**可能有错误、遗漏或误读**；伴读预读、解释人物、解释、问词、追问由你自行配置的 AI 接口（或你本机的小模型）生成，**同样可能有错误、遗漏或误读**，且以你所用接口的计费规则为准；离线小词典词条有限，只作提示。以上均只作阅读辅助线索，请以原文为准。“关系”的虚线只是同场推测，“脉络”的关键句是规则摘录而非完整摘要。简繁显示用 OpenCC 常用单字对照表做一字对一字的映射（只转显示不改原文），个别字词可能有别字或未转；PDF / MOBI / DOCX / HTML 解析为尽力而为，复杂排版、扫描图片、公式与图文混排可能丢失或乱序，请以原文为准。本软件不从任何阅读平台抓取数据。

---

## 使用

- **Windows**：双击 `Emendleaf.exe` 直接使用。导入单个文件可多选，也可在书架里「导入文件夹」或把文件夹直接拖进窗口（每个一级子文件夹会自动建成同名书架）。书籍与设置保存在 `%LOCALAPPDATA%\Emendleaf`（升级 exe 不丢书架；导出走系统“另存为”对话框）。升级：`更多 → 关于 Emendleaf → 检查更新 · 升级最新版`，下载后用新 EXE 替换旧文件即可。
- **浏览器**：双击 `Emendleaf.html`，拖入或“导入”TXT / MD / EPUB / PDF / MOBI / AZW3 / DOCX / HTML / ZIP，或在书架里「导入文件夹」/ 把文件夹拖进窗口；数据存在当前浏览器的 IndexedDB / localStorage，换设备或清缓存前请先导出需要的书或备份。
- **安卓**：安装 `Emendleaf.apk`。阅读时可用音量键翻页（「排版」里可关）；导入文件夹可在系统文件选择器里选多个文件，或把文件夹打包成 ZIP 书箱导入。书架与设置存在应用内（卸载即清空，重要书请先导出）；导出文件保存在「下载 / Emendleaf」；手机返回键先收句读卡 / 关弹层 / 关侧栏 / 取消改字，再退出。升级：`更多 → 关于 Emendleaf → 检查更新 · 升级最新版`，下载 APK 后点开覆盖安装，书架、设置与进度保留。
- **右键与快捷键**：Windows 桌面版与浏览器里，在正文句子、选中的文字、正文空白处或书架里的书上点右键即可用；手机没有右键，用句读卡与底栏按钮。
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

本软件为本地电子书阅读与辅助整理工具，不是任何阅读平台或作品的官方产品，与任何第三方品牌无关联，不抓取任何阅读平台的数据。人物识别、关系抽取、同场推测与故事脉络均由离线规则自动生成；伴读预读、解释人物、解释、问词、追问由使用者自行配置的 AI 接口或本机小模型生成——两者均可能存在错误、遗漏或误读，仅作阅读线索，不构成对原作的权威解读；修改、导出前请自行核对并保留原始文件。软件不下载、不分发版权内容，导入的书籍由使用者自行提供，请支持正版、遵守当地法律法规。软件按「现状」提供，作者不对使用后果承担责任。

---

## English

**Emendleaf** is a single-file, offline-by-default reading companion: comfortable typesetting; import a single file or a whole folder (each top-level subfolder becomes a shelf of its own), with cover thumbnails, editable title / author, batch shelf assignment and deletion, and one search box across titles, authors and every highlight and note; reads TXT / MD / EPUB / PDF / MOBI / AZW3 / DOCX / HTML; traditional / simplified display (display only — the text itself never changes), first-line indent, justified text, three tap-zone modes and following the system light / dark theme, plus volume-key page turns on Android; character cards and a relations map that keep “who’s who” at hand; tap a sentence to highlight it in four colours, add a note, look up a word in the offline mini dictionary, or have the companion explain it, explain a character, take a follow-up or gloss a word; the companion can pre-read chapter by chapter (a guide, hard words and allusions, margin notes and a summary — using an OpenAI-compatible endpoint you configure yourself, off by default); in-place typo fixes with an automatic original backup; and a chapter-by-chapter “Story” outline. Right-click menus (on a sentence, on selected text, on blank text, or on a book in the shelf) and single-key shortcuts (B / F / T / M, Ctrl+F) put the common actions within reach, and the endpoint settings include a local-model entry for Ollama / LM Studio (Emendleaf itself bundles no model). Every relation clue and key line links back to the source sentence.

- `Emendleaf.html` — one self-contained HTML file (~560 KB), open in any modern browser.
- `Emendleaf.exe` — Windows desktop host (~12 MB, no installer, renders with the system WebView2).
- `Emendleaf.apk` — Android build (~0.24 MB, renders with the system WebView, Android 5.0+; no storage / camera / microphone permission).
- Offline by default: **no network requests are made unless you do it yourself** — pressing “Check for updates” in “More → About Emendleaf” fetches the version list once (about 100 KB; no book, no device identifier); the download button then opens the official release page in your system browser, while “Lanlan’s software collection” and “GitHub repository” open those pages. If (and only if) you enter your own OpenAI-compatible endpoint under “AI settings” and press an AI feature yourself: AI rewrite sends the paragraph you are editing; a companion pre-read sends that chapter and the previous summary; explain / ask a word / follow-up send that sentence and your question; explaining a character sends the name, the offline relation summary and the related sentences from the book. With a local Ollama / LM Studio model on 127.0.0.1 nothing leaves your computer. Never the whole book, no device identifiers. Configure nothing, press nothing — no request at all. Characters, relations and the story outline come from offline rules; companion output comes from the third-party endpoint you configured — both may be wrong, incomplete or misleading, so trust the text itself. On Android the page is served from a loopback-only 127.0.0.1 listener inside the app; exports go to `Download/Emendleaf`.
- Upgrading: check for updates in About; on Android install the downloaded APK over the old one, on Windows replace the old `Emendleaf.exe` — your shelf, settings and progress stay.
- 8 eye-care themes (5 light / 3 dark) with an optional follow-system light / dark switch, 中文 / English / bilingual interface (English set smaller under the Chinese), three sets of switches right on the welcome screen (theme light / dark, reading mode scroll / paged, language). Formats: TXT / MD / EPUB / PDF (text layer only — scanned PDFs are refused, no OCR) / MOBI / AZW3 (PalmDOC plain and LZ77; DRM, KF8-only and Huff/CDIC are explained, convert with Calibre first) / DOCX / HTML, plus ZIP-archive (book box) import; files without a suffix are sniffed by their header. Layout: paged / scroll, page-turn animation (slide / fade / none), one or two columns, font size, line and paragraph spacing, font family, paper width, text-indent and justified-text toggles, traditional / simplified display (display only, never changes the text or highlight offsets), three tap-zone modes (standard / edges only / no tap-turn), Android volume-key page turns, export TXT / revised EPUB (any book, TXT included) / character-map MD / story-outline MD / highlights-and-companion MD / original-backup.
- Folder import: use “Import folder” on the shelf or drag a folder into the window; import is recursive and **each top-level subfolder becomes a shelf of the same name** (an existing shelf of that name is reused), books in deeper subfolders join that top-level shelf, while books in the root and inside ZIP archives stay in “All”; hidden files, `__MACOSX`, `node_modules` and non-book files are skipped. Cover thumbnails (EPUB covers are read and downscaled; other books get a coloured spine with the first character and format), editable title / author (display only), batch select → add to one or more shelves (or create a new one), remove from the current shelf, or delete local copies (with their edits, highlights and bookmarks). Custom shelves (create, rename, clear, delete, assign, search, sort); one search box filters titles and authors (simplified or traditional) and searches highlights and notes across every book, with hits that open the book at that sentence. Large books (millions of characters) open in under a second on a phone with analysis running in the background without freezing the UI.
- Highlights & notes: tap a sentence (or the middle of the page) to open the sentence card — four highlight colours, notes, copy, explain, ask a word, follow-up, bookmark this sentence; the note dialog offers five quick tags (Foreshadow / Character / Question / Quote / Context), recolouring and deleting the highlight right there, and a character counter; the note list can be searched by text or tag, filtered by colour or “has a note or tag only”, and each entry can jump back, be re-edited or deleted; all of it exports as Markdown with colours, tags and a Bookmarks section.
- Bookmarks: the ☆ button in the bottom bar bookmarks the current page (or scroll position), the sentence card can bookmark a sentence; the contents panel lists every bookmark at the top with jump-to and delete, and chapter rows show a ★ count.
- Page turns: slide / fade / none; auto-read with 10 speeds (about 2.5–25 s per page in paged mode, a smooth 10–64 px/s scroll in scroll mode; advancing to the next chapter at a chapter end, stopping at the end of the book, pausing on any manual turn, tap, wheel, dialog or side panel).
- Companion pre-read (bring your own endpoint, off by default): pre-read this chapter / the next 5 / the whole book (pausable, clearable); guide, verified terms with glosses, margin notes and a chapter summary; terms underlined in the text, pre-read chapters marked ✦ in the contents; explain-this-sentence with context and caching; ask-a-word; multi-turn follow-up.
- Explain a character: use “Explain character” on the sentence card or the right-click menu; the prompt carries the character’s name, the offline relation summary and the sentences in the book that mention them; the answer is cached locally, and you can ask again or follow up.
- Local model entry (no bundled model): in “Companion & AI · endpoint settings” you can fill in a local Ollama (`http://127.0.0.1:11434/v1`) or LM Studio (`http://127.0.0.1:1234/v1`) address with one click, probe the models installed on this computer and pick one, and see a table of five small models (Spark-X2.6-1.7B / Spark-X2.6-4B / Qwen3.5-2B / Qwen3.5-0.8B / GujinBridge-Qwen3-1.7B) with quantisation, size, suggested memory, licence and a copyable install command. You install Ollama or LM Studio yourself; the software ships with no model.
- Right-click menus & shortcuts: right-click a sentence (explain, explain a character, ask a word, four highlight colours, note, bookmark, copy, find in book), selected text (copy, ask the companion about it, find in book), blank text or the bottom bar (bookmark this page, contents, page turn, light / night, paged / scroll, typography, find in book), or a book in the shelf (open, edit title / author, shelves, remove from shelf, batch, delete). Single keys outside input boxes: B bookmark page, F or Ctrl+F find in book, T typography, M light / night; Esc, clicking elsewhere or scrolling closes the menu.
- Offline mini dictionary: about 220 entries for offices, institutions, places and peoples commonly met in historical fiction.
- Optional AI rewrite (your own key): while editing a paragraph press “✦ AI rewrite”; only that paragraph goes to your endpoint. You review and can edit the suggestion before accepting; the original is backed up first.
- Turning pages: tap the left half for the previous page and the right half for the next (on a phone you can also swipe left / right; tap the middle to open the sentence card); long-press a paragraph (~half a second) to edit it in place, then Save or Cancel from the bar at the bottom.

### Licence & attribution (important)

Released under the **MIT License**, © 2026 永远的兰兰 (Lanlan Eternal). Full text: [LICENSE](LICENSE); attribution-retention statement: [NOTICE](NOTICE).

You may use, copy, modify, merge, publish, distribute, sublicense and sell the software freely, including commercially. The one mandatory condition is keeping the copyright and licence notices: when you redistribute or adapt it, keep `LICENSE`, `NOTICE` and the author credit “© 2026 永远的兰兰 (Lanlan Eternal)” in the interface — do not remove or replace it. If you build on it, a line such as “Based on Emendleaf © 2026 永远的兰兰 (Lanlan Eternal)” is appreciated.

### Disclaimer

A local reading aid, not an official product of any reading platform or work and not affiliated with any third-party brand; it does not scrape data from any reading platform. Traditional / simplified display is a one-character-to-one-character mapping from the OpenCC common-character table (display only) and may miss or mis-convert rare characters; PDF / MOBI / DOCX / HTML parsing is best-effort and complex layouts, scanned pages, formulas or mixed text-and-image pages may be lost or reordered. Character recognition, relations and story outlines are generated by offline rules; companion pre-reads, character explanations, explanations, word questions and follow-ups are generated by the AI endpoint or local model you configure — both may be wrong, incomplete or misleading; they are hints only. The software does not download or distribute copyrighted content; you supply your own books. Provided “as is”, without warranty of any kind.
