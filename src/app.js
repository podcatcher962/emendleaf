/*!
 * Emendleaf 1.5.1 — a local reading companion with AI-assisted reading (single-file HTML, bilingual zh / en)
 * Copyright (c) 2026 永远的兰兰 (Lanlan Eternal)
 * Released under the MIT License. Keep this copyright notice and the licence
 * notice in all copies or substantial portions of the Software.
 * 本软件以 MIT 许可发布；复制、修改或再分发时请务必保留以上版权与署名声明。
 */
(function(){
'use strict';

/* ================= i18n ================= */
var LANG = 'zh';
var BILINGUAL = false;
function T(zh, en, a, b, c, d, e, f){
  var s = (LANG === 'en' ? en : ((BILINGUAL && zh !== en) ? (zh + ' ｜ ' + en) : zh));
  if (arguments.length > 2){
    if (a !== undefined) s = s.split('{1}').join(String(a));
    if (b !== undefined) s = s.split('{2}').join(String(b));
    if (c !== undefined) s = s.split('{3}').join(String(c));
    if (d !== undefined) s = s.split('{4}').join(String(d));
    if (e !== undefined) s = s.split('{5}').join(String(e));
    if (f !== undefined) s = s.split('{6}').join(String(f));
  }
  return s;
}
var REL_EN = {
  '师父':'mentor','师傅':'master','徒弟':'apprentice','弟子':'disciple','老师':'teacher','学生':'student',
  '师兄':'senior brother','师弟':'junior brother','师姐':'senior sister','师妹':'junior sister',
  '父亲':'father','母亲':'mother','儿子':'son','女儿':'daughter','哥哥':'elder brother','姐姐':'elder sister','弟弟':'younger brother','妹妹':'younger sister',
  '丈夫':'husband','妻子':'wife','未婚妻':'fiancée','未婚夫':'fiancé','爷爷':'grandfather','奶奶':'grandmother','孙子':'grandson','孙女':'granddaughter',
  '外公':'maternal grandfather','外婆':'maternal grandmother','表哥':'cousin','表姐':'cousin','表弟':'cousin','表妹':'cousin',
  '舅舅':'uncle','舅妈':'aunt','叔叔':'uncle','阿姨':'aunt','朋友':'friend','好友':'close friend','邻居':'neighbor','对手':'rival','仇人':'enemy',
  '恩人':'benefactor','管家':'steward','主人':'master','仆人':'servant','上司':'superior','下属':'subordinate','侍卫':'guard','随从':'attendant',
  '养父':'adoptive father','养母':'adoptive mother','养子':'adopted son','养女':'adopted daughter','同门':'fellow disciple','搭档':'partner','孙辈':'grandchild','祖辈':'grandparent',
  '情侣':'couple','恋人':'lover','青梅竹马':'childhood sweetheart','结拜兄弟':'sworn brother','结拜姐妹':'sworn sister','义父':'godfather','义母':'godmother','义子':'godson','义女':'goddaughter',
  '救命恩人':'life-saver','杀父仇人':'father’s killer','情敌':'love rival','仇敌':'enemy','同学':'schoolmate','同事':'colleague','同乡':'fellow townsman','盟友':'ally','部下':'subordinate','同僚':'colleague'
};
function relLabel(r){ return LANG === 'en' ? (REL_EN[r] || r) : r; }
function qt(t){ return LANG === 'en' ? ('“' + t + '”') : ('《' + t + '》'); }
var STATIC_EN = {
  '目录':'Contents','人物':'People','关系':'Relations','脉络':'Story','伴读':'Companion','查找':'Find','修改':'Edit',
  '导师团':'Mentors','导师团 · 问导师与领读员圆桌':'Mentor circle · mentor Q&A and the lead-reader roundtable',
  '小传':'Portraits','人物小传 · 一键打开列表':'Character portraits · open the list','导出人物小传 Markdown':'Export portraits as Markdown','已写的小传':'written portraits','朗读（系统语音或声线包）':'Read aloud (system voice or voice pack)',
  '书架':'Shelf','导入':'Import','导入文件夹':'Import folder','导入文件':'Import files','递归导入 · 子文件夹建书架':'Recursive · shelves by folder','可多选 · 单本书':'Multi-select · one book','导入文件夹（递归导入，按子文件夹建书架）':'Import folder (recursive; each subfolder becomes a shelf)','排版':'Layout','更多':'More','未打开书籍':'No book open',
  '阅读辅助':'Reading tools','辅助面板':'Side panel','收起面板':'Collapse panel','人物卡':'Character card','句读卡':'Sentence card','伴读词条':'Companion term','关闭':'Close',
  '中心图':'Focus map','分组图':'Groups','全景图':'Network','树状图':'Tree','中心':'Center','显示同场推测（虚线）':'Co-mention guesses (dashed)',
  '导出图片 PNG':'Export PNG','导出 SVG':'Export SVG','浅色纸底 · 含图例':'Light paper · with legend','选择要导入的文件夹':'Choose a folder to import',
  '显示':'Show','前 30 位核心人物':'Top 30 core characters','只看有关系的':'With relations','全部人物':'All characters',
  '在当前书里查找任意字词。点结果跳到对应段落。':'Search this book for any word. Click a result to jump to that paragraph.',
  '输入要找的字词，回车查找':'Type a word, press Enter',
  '‹ 上一章':'‹ Prev ch.','打开一本书开始阅读':'Open a book to start reading','‹ 上一页':'‹ Prev','下一页 ›':'Next ›','下一章 ›':'Next ch. ›',
  '阅读模式':'Reading mode','滚动':'Scroll','翻页':'Pages','翻页列数':'Columns','单栏':'Single','双栏':'Two',
  '纸张宽度':'Page width','窄':'Narrow','中':'Medium','宽':'Wide','主题':'Theme',
  '素纸':'Paper','米黄':'Sepia','浅绿':'Green','雾蓝':'Mist','暖粉':'Rose','夜间':'Night','墨黑':'Ink','暮蓝':'Dusk',
  '字体':'Font','宋体':'Song','黑体':'Sans','楷体':'Kai','字号':'Size','行距':'Line height','段距':'Para gap','紧凑':'Tight','适中':'Normal','舒展':'Relaxed',
  '减小字号':'Smaller text','增大字号':'Larger text','语言':'Language',
  '正文人名高亮，点名字看人物卡':'Highlight names in text; click a name for its card',
  '改动即时生效并记住':'Changes apply at once and are remembered','恢复默认':'Reset defaults',
  '使用说明':'User guide','常见问题':'FAQ','免责声明':'Disclaimer','开源与许可':'Open source & licence','关于 Emendleaf':'About Emendleaf',
  '导出故事脉络 Markdown':'Export story outline (MD)','分章脉络':'chapter threads',
  '导出本书 TXT':'Export this book as TXT','按当前文字':'current text',
  '导出 EPUB':'Export EPUB','修订版 · TXT 也能导':'revised · TXT too','双语':'Bilingual',
  '翻页动画':'Page turn','滑动':'Slide','淡入淡出':'Fade','无动画':'None',
  '自动阅读':'Auto-read','自动':'Auto','暂停':'Pause','慢一点':'Slower','快一点':'Faster','浅色':'Light','深色':'Dark',
  '导出人物关系 Markdown':'Export character map (MD)','人物+关系':'people + relations',
  '导出划线笔记与伴读 Markdown':'Export highlights &amp; companion (MD)','笔记+伴读':'notes + companion',
  'AI 接口设置':'AI settings','可选 · 自备接口':'optional · bring your own',
  '离线模型下载':'Offline model download','三档 · 一键下载并使用':'three tiers · one-click download',
  '下载原始备份':'Download original backup','导入时的文本':'text as imported',
  '简繁':'Script','原文':'Original','繁体':'Traditional',
  '点击区域':'Tap zones','标准':'Standard','窄边':'Edges','不轻点翻页':'No tap-turn',
  '首行缩进两字':'Indent first line','两端对齐':'Justify text',
  '跟随系统浅色 / 深色':'Follow system light / dark','音量键翻页（安卓）':'Volume-key turn (Android)',
  '界面语言':'Language','沉浸阅读':'Immersive','退出沉浸':'Exit','退出沉浸阅读':'Exit immersive mode','退出沉浸阅读（Esc）':'Exit immersive mode (Esc)',
  '朗读语速':'Reading speed','朗读音色':'Voice','慢':'Slow','适中':'Medium','快':'Fast',
  '朗读':'Read','停止朗读':'Stop reading','中英双语':'Bilingual',
  '朗读设置':'Read-aloud settings','系统语音或角色声线':'system voice or character voices','声线包 · 语速':'voice packs & speed',
  '朗读方式':'Read aloud with','系统语音':'System voice','角色声线':'Character voices',
  '简体中文界面':'Simplified Chinese interface','English interface':'English interface','中文为主 · 英文小字':'Chinese first, English in smaller type'
};
function applyLang(){
  LANG = (S.lang === 'en') ? 'en' : 'zh';
  BILINGUAL = (S.lang === 'both');
  var h = document.documentElement;
  h.setAttribute('lang', LANG === 'en' ? 'en' : 'zh-CN');
  h.setAttribute('data-lang', LANG === 'en' ? 'en' : (BILINGUAL ? 'both' : 'zh'));
  function tr(el, att, k){
    var en = STATIC_EN[k] || k;
    var v = LANG === 'en' ? en : ((BILINGUAL && en !== k) ? (k + ' ｜ ' + en) : k);
    if (att) el.setAttribute(att, v);
    else if (BILINGUAL && LANG !== 'en' && en !== k && el.tagName !== 'OPTION'){
      el.innerHTML = escHtml(k) + '<span class="bi-en">' + escHtml(en) + '</span>';
    } else el.textContent = v;
  }
  $$('[data-i18n]').forEach(function(el){ tr(el, '', el.getAttribute('data-i18n')); });
  $$('[data-i18n-ph]').forEach(function(el){ tr(el, 'placeholder', el.getAttribute('data-i18n-ph')); });
  $$('[data-i18n-title]').forEach(function(el){ tr(el, 'title', el.getAttribute('data-i18n-title')); });
  $$('[data-i18n-aria]').forEach(function(el){ tr(el, 'aria-label', el.getAttribute('data-i18n-aria')); });
  if (!BOOK){
    document.title = T('Emendleaf · 轻量辅助阅读器', 'Emendleaf · a light reading companion');
    renderWelcome();
  } else {
    hidePop();
    updateTitle(); updateBar();
    if (SIDE_OPEN) renderPane(SIDE_TAB);
  }
  try{ syncAutoUI(); syncHomeUI(); ttsSyncUI(); ttsVoicesInit(); syncTopUI(); vpRefreshUI(); }catch(e){}
}

/* ================= utils ================= */
function $(sel, root){ return (root || document).querySelector(sel); }
function $$(sel, root){ return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
function escHtml(s){
  return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
}
var escAttr = escHtml;
function escRe(s){ return String(s).replace(/[.*+?^${}()|[\]\\]/g,'\\$&'); }
function byLenDesc(a,b){ return b.length - a.length; }
function trunc(s, n){ s = String(s || ''); return s.length > n ? s.slice(0, n) + '…' : s; }
function cloneChapters(arr){ return (arr || []).map(function(c){ return {title: c.title, text: c.text}; }); }
function uid(p){ return (p||'b') + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
function safeName(s){ return String(s || 'book').replace(/[\\/:*?"<>|\r\n]/g, '_').slice(0, 60) || 'book'; }
function fmtDate(ts){ try{ var d = new Date(ts); return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0'); }catch(e){ return ''; } }
function fmtTime(ts){ try{ var d = new Date(ts); return (d.getMonth()+1) + '月' + d.getDate() + '日 ' + String(d.getHours()).padStart(2,'0') + ':' + String(d.getMinutes()).padStart(2,'0'); }catch(e){ return ''; } }

var toastTimer = null;
function toast(msg, ms){
  var el = $('#toast'); if (!el) return;
  el.textContent = msg; el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ el.classList.remove('show'); }, ms || 2300);
}

/* ================= settings ================= */
var LS_KEY = 'emendleaf_settings_v1';
var LAST_KEY = 'emendleaf_last_v1';
var PROG_KEY = 'emendleaf_progress_v1';
var DEF = { theme:'paper', font:'serif', size:19, lh:1.85, ps:0.5, width:'720', mode:'paged', anim:'slide', cols:1, autoSpeed:4, highlight:true, coShow:false, graphMode:'force', graphCenter:'', lang:'zh', trad:false, sysTheme:false, volTurn:true, indent:true, justify:true, tapZone:'std', lastLight:'paper', lastDark:'night', ttsRate:'1', ttsVoice:'', ttsEngine:'sys', ttsPack:'', gmV:2, coV:2 };
var S = loadSettings();
function loadSettings(){
  try{ var o = JSON.parse(localStorage.getItem(LS_KEY) || '{}'); var out = {}; for (var k in DEF) out[k] = (o[k] !== undefined ? o[k] : DEF[k]); if (o.gmV === undefined) out.graphMode = DEF.graphMode; if (o.coV === undefined) out.coShow = DEF.coShow; return out; }
  catch(e){ var out2 = {}; for (var k2 in DEF) out2[k2] = DEF[k2]; return out2; }
}
function saveSettings(){ try{ localStorage.setItem(LS_KEY, JSON.stringify(S)); }catch(e){} }
function applySettings(){
  var h = document.documentElement;
  h.setAttribute('data-theme', S.theme);
  h.setAttribute('data-font', S.font);
  h.setAttribute('data-hl', S.highlight ? '1' : '0');
  h.setAttribute('data-mode', S.mode);
  h.style.setProperty('--fs', S.size + 'px');
  h.style.setProperty('--lh', String(S.lh));
  h.style.setProperty('--ps', String(S.ps) + 'em');
  h.style.setProperty('--pw', S.width + 'px');
  h.setAttribute('data-trad', S.trad ? '1' : '0');
  h.setAttribute('data-indent', S.indent === false ? '0' : '1');
  h.setAttribute('data-justify', S.justify === false ? '0' : '1');
  syncTypeUI();
  try{ syncHomeUI(); syncAutoUI(); syncSysThemeUI(); syncTopUI(); }catch(e){}
}
function syncTypeUI(){
  $$('#typePop .seg, #ttsPop .seg').forEach(function(seg){
    var key = seg.getAttribute('data-key');
    $$('button', seg).forEach(function(b){
      b.classList.toggle('on', String(S[key]) === b.getAttribute('data-val'));
    });
  });
  var avail = 260;
  try{ var rb = $('#reader'); if (rb && rb.clientWidth) avail = Math.max(260, rb.clientWidth - 40); }catch(e){}
  var canTwo = avail >= 420;
  $$('#typePop .seg[data-key="cols"] button').forEach(function(b){
    var two = b.getAttribute('data-val') === '2';
    b.disabled = (S.mode !== 'paged') || (two && !canTwo);
    b.title = (two && !canTwo) ? T('屏幕或纸张不够宽，双栏会自动退回单栏', 'Screen or page too narrow for two columns') : '';
  });
  $$('#typePop .seg[data-key="anim"] button').forEach(function(b){
    b.disabled = (S.mode !== 'paged');
    b.title = (S.mode !== 'paged') ? T('翻页动画只在翻页模式下生效', 'Page-turn animation applies in paged mode only') : '';
  });
  var narrow = avail < 620;
  $$('#typePop .seg[data-key="width"] button').forEach(function(b){
    b.disabled = narrow;
    b.title = narrow ? T('屏幕较窄，纸张宽度已按屏宽铺满', 'On a narrow screen the page fills the width') : '';
  });
  var nn = $('#tpNarrow');
  if (nn){
    nn.style.display = narrow ? '' : 'none';
    if (narrow) nn.textContent = T('屏幕较窄：纸张宽度已按屏宽铺满，双栏在窄屏下不可用。', 'Narrow screen: the page fills the width and two columns are unavailable here.');
  }
  $$('#themeBtns button, #topThemeBtns button').forEach(function(b){ b.classList.toggle('on', b.getAttribute('data-theme') === S.theme); });
  var sz = $('#szVal'); if (sz) sz.textContent = String(S.size);
  var hl = $('#optHL'); if (hl) hl.checked = !!S.highlight;
  var oi = $('#optIndent'); if (oi) oi.checked = S.indent !== false;
  var oj = $('#optJustify'); if (oj) oj.checked = S.justify !== false;
  var ov = $('#optVolTurn'); if (ov) ov.checked = S.volTurn !== false;
  try{ syncSysThemeUI(); }catch(e){}
}

/* ================= touch / tap to turn ================= */
var COARSE = false;
try{ COARSE = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches); }catch(e){}
var TOUCH_MODE = COARSE, TAP_TIMER = null;
function cancelTapTurn(){ if (TAP_TIMER){ clearTimeout(TAP_TIMER); TAP_TIMER = null; } }
function dropsOpen(){ var list = ['#typePop', '#ttsPop', '#menuPop', '#themePop']; for (var i = 0; i < list.length; i++){ var el = $(list[i]); if (el && !el.classList.contains('hidden')) return true; } return false; }
function popShown(){ var p = $('#pop'); return !!(p && !p.classList.contains('hidden')); }
function clearNameOn(){ $$('#reader .cname.on').forEach(function(x){ x.classList.remove('on'); }); }
function readerZone(clientX, clientY){
  var box = $('#reader'); if (!box) return 0;
  var r = box.getBoundingClientRect();
  if (clientY < r.top || clientY > r.bottom || clientX < r.left || clientX > r.right) return 0;
  var x = (clientX - r.left) / Math.max(1, r.width);
  if (S.tapZone === 'off') return 0;
  if (S.tapZone === 'edge'){ if (x < 0.18) return -1; if (x > 0.82) return 1; return 0; }
  return clientX < r.left + r.width / 2 ? -1 : 1;
}
function tapTurn(dir){
  if (!BOOK || S.mode !== 'paged') return;
  if (dir < 0) prevPg(); else if (dir > 0) nextPg();
}

/* ================= IndexedDB ================= */
var DB_NAME = 'emendleaf_db', dbp = null, MEM = {};
function openDB(){
  return new Promise(function(res, rej){
    if (!window.indexedDB){ rej(new Error('no indexedDB')); return; }
    var r;
    try{ r = indexedDB.open(DB_NAME, 2); }catch(e){ rej(e); return; }
    r.onupgradeneeded = function(){
      var db = r.result;
      if (!db.objectStoreNames.contains('books')) db.createObjectStore('books', {keyPath:'id'});
      if (!db.objectStoreNames.contains('aux')) db.createObjectStore('aux', {keyPath:'k'});
    };
    r.onsuccess = function(){ dbp = r.result; res(dbp); };
    r.onerror = function(){ rej(r.error || new Error('idb error')); };
  });
}
/* aux：辅助数据（模型缓存 md:、划线 mk:、伴读包 bd:、解释缓存 bq:）。老库升级后才有这个 store；没有就退回内存。 */
var AUXMEM = {};
function auxHas(){ try{ return !!(dbp && dbp.objectStoreNames && dbp.objectStoreNames.contains('aux')); }catch(e){ return false; } }
function auxPut(k, v){
  return new Promise(function(res, rej){
    if (!auxHas()){ AUXMEM[k] = v; res(); return; }
    try{
      var tx = dbp.transaction('aux', 'readwrite'); tx.objectStore('aux').put({k: k, v: v});
      tx.oncomplete = function(){ res(); }; tx.onerror = function(){ rej(tx.error); }; tx.onabort = function(){ rej(tx.error || new Error('abort')); };
    }catch(e){ rej(e); }
  });
}
function auxGet(k){
  return new Promise(function(res, rej){
    if (!auxHas()){ res(AUXMEM[k] === undefined ? null : AUXMEM[k]); return; }
    try{
      var tx = dbp.transaction('aux', 'readonly'); var rq = tx.objectStore('aux').get(k);
      rq.onsuccess = function(){ res(rq.result ? rq.result.v : null); }; rq.onerror = function(){ rej(rq.error); };
    }catch(e){ rej(e); }
  });
}
function auxDel(k){
  return new Promise(function(res, rej){
    if (!auxHas()){ delete AUXMEM[k]; res(); return; }
    try{
      var tx = dbp.transaction('aux', 'readwrite'); tx.objectStore('aux').delete(k);
      tx.oncomplete = function(){ res(); }; tx.onerror = function(){ rej(tx.error); };
    }catch(e){ rej(e); }
  });
}
function auxKeys(prefix){
  return new Promise(function(res, rej){
    prefix = String(prefix || '');
    if (!auxHas()){ res(Object.keys(AUXMEM).filter(function(k){ return k.indexOf(prefix) === 0; })); return; }
    try{
      var tx = dbp.transaction('aux', 'readonly'); var rq = tx.objectStore('aux').getAllKeys();
      rq.onsuccess = function(){ res((rq.result || []).filter(function(k){ return String(k).indexOf(prefix) === 0; })); }; rq.onerror = function(){ rej(rq.error); };
    }catch(e){ rej(e); }
  });
}
function dbPut(rec){
  return new Promise(function(res, rej){
    if (!dbp){ MEM[rec.id] = rec; res(); return; }
    try{
      var tx = dbp.transaction('books', 'readwrite'); tx.objectStore('books').put(rec);
      tx.oncomplete = function(){ res(); }; tx.onerror = function(){ rej(tx.error); }; tx.onabort = function(){ rej(tx.error || new Error('abort')); };
    }catch(e){ rej(e); }
  });
}
function dbGet(id){
  return new Promise(function(res, rej){
    if (!dbp){ res(MEM[id] || null); return; }
    try{
      var tx = dbp.transaction('books', 'readonly'); var rq = tx.objectStore('books').get(id);
      rq.onsuccess = function(){ res(rq.result || null); }; rq.onerror = function(){ rej(rq.error); };
    }catch(e){ rej(e); }
  });
}
function dbAll(){
  return new Promise(function(res, rej){
    if (!dbp){ res(Object.keys(MEM).map(function(k){ return MEM[k]; })); return; }
    try{
      var tx = dbp.transaction('books', 'readonly'); var rq = tx.objectStore('books').getAll();
      rq.onsuccess = function(){ res(rq.result || []); }; rq.onerror = function(){ rej(rq.error); };
    }catch(e){ rej(e); }
  });
}
function dbDel(id){
  return new Promise(function(res, rej){
    if (!dbp){ delete MEM[id]; res(); return; }
    try{
      var tx = dbp.transaction('books', 'readwrite'); tx.objectStore('books').delete(id);
      tx.oncomplete = function(){ res(); }; tx.onerror = function(){ rej(tx.error); };
    }catch(e){ rej(e); }
  });
}

/* ================= progress ================= */
var progTimer = null;
function progAll(){ try{ return JSON.parse(localStorage.getItem(PROG_KEY) || '{}'); }catch(e){ return {}; } }
function loadProgress(id){ var p = progAll(); return p[id] || null; }
function saveProgressSoon(){ clearTimeout(progTimer); progTimer = setTimeout(saveProgressNow, 300); }
function saveProgressNow(){
  if (!BOOK) return;
  try{ var p = progAll(); p[BOOK.id] = {ch: cur.ch, page: cur.page, frac: cur.frac || 0, ts: Date.now()}; localStorage.setItem(PROG_KEY, JSON.stringify(p)); }catch(e){}
}

/* ================= text decode & TXT split ================= */
function decodeText(buf){
  var u8 = new Uint8Array(buf);
  if (u8.length >= 3 && u8[0] === 0xEF && u8[1] === 0xBB && u8[2] === 0xBF) return new TextDecoder('utf-8').decode(u8.subarray(3));
  if (u8.length >= 2 && u8[0] === 0xFF && u8[1] === 0xFE) return new TextDecoder('utf-16le').decode(u8.subarray(2));
  if (u8.length >= 2 && u8[0] === 0xFE && u8[1] === 0xFF) return new TextDecoder('utf-16be').decode(u8.subarray(2));
  var s8 = new TextDecoder('utf-8', {fatal:false}).decode(u8);
  var bad = (s8.match(/\uFFFD/g) || []).length;
  if (bad > 2 && bad > s8.length / 2500){
    try{ return new TextDecoder('gb18030').decode(u8); }catch(e){}
  }
  return s8;
}
function normParas(text){
  return String(text || '').replace(/\r\n?/g, '\n').split('\n').map(function(l){ return l.replace(/^[\s\u3000]+|[\s\u3000]+$/g, ''); }).filter(Boolean).join('\n');
}
var CH_RE = /^\s*((?:卷[零〇一二三四五六七八九十百千万两\d]+[\s　·、:：\-—]*)?第[零〇一二三四五六七八九十百千万两\d]+[章节回卷部篇集话](?:[\s　:：·、\-—]*[^\n]{0,40})?)\s*$/;
var CH_MAX = 18000, CH_PART = 12000;
function splitLongChapters(chs){
  var out = [];
  chs.forEach(function(ch){
    var text = ch.text || '';
    if (text.length <= CH_MAX){ out.push({title: ch.title, text: text}); return; }
    var paras = text.split('\n'), parts = [], buf = [], n = 0;
    function pushPart(){ if (buf.length){ parts.push(buf.join('\n')); buf = []; n = 0; } }
    paras.forEach(function(pa){
      if (n > 0 && n + pa.length > CH_PART) pushPart();
      buf.push(pa); n += pa.length + 1;
    });
    pushPart();
    if (!parts.length) parts.push(text);
    for (var k = 0; k < parts.length; k++){
      out.push({title: ch.title + (parts.length > 1 ? T('（{1}/{2}）', ' ({1}/{2})', k + 1, parts.length) : ''), text: parts[k]});
    }
  });
  return out;
}
function splitChapters(raw, fallbackTitle){
  raw = String(raw || '').replace(/\uFEFF/g, '').replace(/\r\n?/g, '\n');
  var lines = raw.split('\n');
  var chs = [], curTitle = null, buf = [];
  function flush(){
    var txt = normParas(buf.join('\n'));
    if (curTitle !== null || txt) chs.push({title: curTitle || fallbackTitle || '正文', text: txt});
    buf = [];
  }
  for (var i = 0; i < lines.length; i++){
    var ln = lines[i].replace(/^[\s\u3000]+|[\s\u3000]+$/g, '');
    if (ln && ln.length <= 56 && CH_RE.test(ln)){
      if (curTitle !== null || normParas(buf.join('\n'))) flush();
      curTitle = ln.replace(/\s+/g, ' ');
    } else {
      buf.push(lines[i]);
    }
  }
  flush();
  if (!chs.length) chs.push({title: fallbackTitle || '正文', text: ''});
  return splitLongChapters(chs);
}

/* ================= ZIP (read / write) ================= */
function unzip(u8){
  return new Promise(function(resolve, reject){
    try{
      if (!(u8 instanceof Uint8Array)) u8 = new Uint8Array(u8);
      var dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
      var eocd = -1;
      for (var i = u8.length - 22; i >= Math.max(0, u8.length - 65558); i--){
        if (dv.getUint32(i, true) === 0x06054b50){ eocd = i; break; }
      }
      if (eocd < 0) throw new Error(T('不是有效的 EPUB / ZIP 文件', 'Not a valid EPUB / ZIP file'));
      var count = dv.getUint16(eocd + 10, true), cdOff = dv.getUint32(eocd + 16, true);
      if (count === 0xFFFF || cdOff === 0xFFFFFFFF) throw new Error(T('暂不支持 ZIP64 格式的 EPUB', 'ZIP64 EPUB files are not supported yet'));
      var files = new Map(), p = cdOff, jobs = [], dec = new TextDecoder('utf-8');
      for (var k = 0; k < count; k++){
        if (dv.getUint32(p, true) !== 0x02014b50) throw new Error(T('ZIP 目录损坏', 'Damaged ZIP directory'));
        var method = dv.getUint16(p + 10, true), csize = dv.getUint32(p + 20, true);
        var nlen = dv.getUint16(p + 28, true), elen = dv.getUint16(p + 30, true), clen = dv.getUint16(p + 32, true);
        var lho = dv.getUint32(p + 42, true);
        var name = dec.decode(u8.subarray(p + 46, p + 46 + nlen));
        p += 46 + nlen + elen + clen;
        if (name.slice(-1) === '/') continue;
        if (lho + 30 > u8.length || dv.getUint32(lho, true) !== 0x04034b50) throw new Error(T('ZIP 文件头损坏', 'Damaged ZIP header'));
        var ln = dv.getUint16(lho + 26, true), le = dv.getUint16(lho + 28, true);
        var data = u8.subarray(lho + 30 + ln + le, lho + 30 + ln + le + csize);
        if (method === 0) files.set(name, data);
        else if (method === 8) jobs.push({name:name, data:data});
        else throw new Error(T('不支持的 ZIP 压缩方式（', 'Unsupported ZIP compression method (') + method + ')');
      }
      var chain = Promise.resolve();
      jobs.forEach(function(j){
        chain = chain.then(function(){
          if (typeof DecompressionStream === 'undefined') throw new Error(T('当前浏览器不支持解压 EPUB（需要较新的 Edge / Chrome / WebView）', 'This browser cannot unpack EPUB (a recent Edge / Chrome / WebView is required)'));
          var ds = new DecompressionStream('deflate-raw');
          var stream = new Blob([j.data]).stream().pipeThrough(ds);
          return new Response(stream).arrayBuffer().then(function(ab){ files.set(j.name, new Uint8Array(ab)); });
        });
      });
      chain.then(function(){ resolve(files); }, reject);
    }catch(e){ reject(e); }
  });
}
var CRC_T = null;
function crc32(u8){
  if (!CRC_T){ CRC_T = new Uint32Array(256); for (var n = 0; n < 256; n++){ var c = n; for (var k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1); CRC_T[n] = c >>> 0; } }
  var crc = 0xFFFFFFFF;
  for (var i = 0; i < u8.length; i++) crc = CRC_T[(crc ^ u8[i]) & 0xFF] ^ (crc >>> 8);
  return (crc ^ 0xFFFFFFFF) >>> 0;
}
function dosTime(d){ d = d || new Date(); return { t: ((d.getHours() & 31) << 11) | ((d.getMinutes() & 63) << 5) | ((d.getSeconds() >> 1) & 31), d: (((d.getFullYear() - 1980) & 127) << 9) | (((d.getMonth() + 1) & 15) << 5) | (d.getDate() & 31) }; }
function makeZip(entries){
  var enc = new TextEncoder(), parts = [], central = [], offset = 0, dt = dosTime(new Date());
  entries.forEach(function(e){
    var nb = enc.encode(e.name), d = e.data, crc = crc32(d);
    var lh = new Uint8Array(30 + nb.length), v = new DataView(lh.buffer);
    v.setUint32(0, 0x04034b50, true); v.setUint16(4, 20, true); v.setUint16(6, 0x0800, true); v.setUint16(8, 0, true);
    v.setUint16(10, dt.t, true); v.setUint16(12, dt.d, true);
    v.setUint32(14, crc, true); v.setUint32(18, d.length, true); v.setUint32(22, d.length, true);
    v.setUint16(26, nb.length, true); v.setUint16(28, 0, true);
    lh.set(nb, 30);
    parts.push(lh, d);
    central.push({nb: nb, crc: crc, size: d.length, off: offset});
    offset += lh.length + d.length;
  });
  var cdParts = [], cdSize = 0;
  central.forEach(function(c){
    var ch = new Uint8Array(46 + c.nb.length), v = new DataView(ch.buffer);
    v.setUint32(0, 0x02014b50, true); v.setUint16(4, 20, true); v.setUint16(6, 20, true); v.setUint16(8, 0x0800, true); v.setUint16(10, 0, true);
    v.setUint16(12, dt.t, true); v.setUint16(14, dt.d, true);
    v.setUint32(16, c.crc, true); v.setUint32(20, c.size, true); v.setUint32(24, c.size, true);
    v.setUint16(28, c.nb.length, true); v.setUint32(42, c.off, true);
    ch.set(c.nb, 46);
    cdParts.push(ch); cdSize += ch.length;
  });
  var eocd = new Uint8Array(22), ev = new DataView(eocd.buffer);
  ev.setUint32(0, 0x06054b50, true); ev.setUint16(8, central.length, true); ev.setUint16(10, central.length, true);
  ev.setUint32(12, cdSize, true); ev.setUint32(16, offset, true);
  var all = parts.concat(cdParts, [eocd]), total = 0;
  all.forEach(function(p){ total += p.length; });
  var out = new Uint8Array(total), pos = 0;
  all.forEach(function(p){ out.set(p, pos); pos += p.length; });
  return out;
}

/* ================= ZIP book box & file-kind sniffing (0.6.0) ================= */
/* ZIP 当「书箱」：只读目录、只解压书（TXT / MD / EPUB）到内存，不写盘；
   一次解出多本后逐个走正常导入流程（分章、解析与单独导入完全一样）。
   带密码、ZIP64、不支持的压缩方式（非 store / deflate）都单独说明原因。 */
var ZIP_BOX_IN = /\.(txt|text|md|markdown|epub|pdf|mobi|azw3?|prc|docx|html|htm|xhtml)$/i;
var ZIP_MAX_ONE = 128 * 1048576;   // 单个文件解压后上限 128 MB
var ZIP_MAX_N = 200;               // 一次最多解出这么多本，防止超大合集把界面顶死
function zipEntries(u8){
  if (!(u8 instanceof Uint8Array)) u8 = new Uint8Array(u8);
  var dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength), eocd = -1, i;
  for (i = u8.length - 22; i >= Math.max(0, u8.length - 65558); i--){ if (dv.getUint32(i, true) === 0x06054b50){ eocd = i; break; } }
  if (eocd < 0) throw new Error(T('不是有效的 EPUB / ZIP 文件', 'Not a valid EPUB / ZIP file'));
  var count = dv.getUint16(eocd + 10, true), cdOff = dv.getUint32(eocd + 16, true);
  if (count === 0xFFFF || cdOff === 0xFFFFFFFF) throw new Error(T('暂不支持 ZIP64 的大压缩包：请先解压，再导入里面的书', 'ZIP64 archives are not supported yet: unpack it first, then import the books inside'));
  var out = [], p = cdOff;
  for (var k = 0; k < count; k++){
    if (p + 46 > u8.length || dv.getUint32(p, true) !== 0x02014b50) throw new Error(T('ZIP 目录损坏', 'Damaged ZIP directory'));
    var flags = dv.getUint16(p + 8, true), method = dv.getUint16(p + 10, true);
    var csize = dv.getUint32(p + 20, true), usize = dv.getUint32(p + 24, true);
    var nlen = dv.getUint16(p + 28, true), elen = dv.getUint16(p + 30, true), clen = dv.getUint16(p + 32, true);
    var lho = dv.getUint32(p + 42, true);
    var nb = u8.subarray(p + 46, p + 46 + nlen), name;
    if (flags & 0x800){ name = new TextDecoder('utf-8').decode(nb); }
    else {
      // Windows 中文压缩包常不带 UTF-8 标志：先按严格 UTF-8，不像 UTF-8 再按 GB18030
      try{ name = new TextDecoder('utf-8', {fatal: true}).decode(nb); }
      catch(e){ try{ name = new TextDecoder('gb18030').decode(nb); }catch(e2){ name = new TextDecoder('utf-8').decode(nb); } }
    }
    p += 46 + nlen + elen + clen;
    if (name.slice(-1) === '/') continue;
    out.push({name: name, flags: flags, method: method, csize: csize, usize: usize, lho: lho});
  }
  return out;
}
function zipEntryData(u8, e){
  var dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
  if (e.lho + 30 > u8.length || dv.getUint32(e.lho, true) !== 0x04034b50) throw new Error(T('ZIP 文件头损坏', 'Damaged ZIP header'));
  var ln = dv.getUint16(e.lho + 26, true), le = dv.getUint16(e.lho + 28, true), off = e.lho + 30 + ln + le;
  if (off + e.csize > u8.length) throw new Error(T('ZIP 数据不完整', 'Truncated ZIP data'));
  var raw = u8.subarray(off, off + e.csize);
  if (e.method === 0) return Promise.resolve(raw);
  if (e.method !== 8) return Promise.reject(new Error(T('不支持的压缩方式（', 'Unsupported compression method (') + e.method + '）'));
  if (typeof DecompressionStream === 'undefined') return Promise.reject(new Error(T('当前浏览器不支持解压 ZIP（需要较新的 Edge / Chrome / WebView）', 'This browser cannot unpack ZIP (a recent Edge / Chrome / WebView is required)')));
  var stream = new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
  return new Response(stream).arrayBuffer().then(function(ab){ return new Uint8Array(ab); });
}
function zipJunk(n){
  if (/(^|\/)(__MACOSX|\.git|\.Trashes?|\.Spotlight-V100)(\/|$)/i.test(n)) return true;
  var bn = n.split('/').pop() || '';
  if (!bn || bn.charAt(0) === '.' || bn.charAt(0) === '~') return true;
  return /^(Thumbs\.db|desktop\.ini)$/i.test(bn);
}
async function zipBooks(u8, base){
  var ents = zipEntries(u8), books = [], skipped = 0, errs = [], k;
  for (k = 0; k < ents.length; k++){
    var n = ents[k].name;
    if (zipJunk(n)) continue;
    var bn = n.split('/').pop();
    if (/\.zip$/i.test(bn)){ skipped++; continue; }      // 嵌套压缩包不展开：请用户先解一层
    if (!ZIP_BOX_IN.test(bn)){ skipped++; continue; }    // 封面图、说明等非书文件：静默略过
    if (books.length >= ZIP_MAX_N){ skipped++; continue; }
    if (ents[k].flags & 1){ errs.push(base + ' › ' + bn + T('：压缩包有密码，读不了（请先解压再导入）', ': encrypted archive, cannot read (unpack it first)')); skipped++; continue; }
    if (ents[k].usize > ZIP_MAX_ONE){ errs.push(base + ' › ' + bn + T('：单个文件超过 128 MB，没有导入', ': larger than 128 MB, skipped')); skipped++; continue; }
    try{ books.push({name: bn, data: await zipEntryData(u8, ents[k])}); }
    catch(e){ errs.push(base + ' › ' + bn + T('：', ': ') + ((e && e.message) ? e.message : T('解压失败', 'could not unpack'))); skipped++; }
  }
  return {books: books, skipped: skipped, errs: errs};
}
function looksLikeText(u8){
  if (!u8 || !u8.length) return false;
  if (u8.length >= 2 && ((u8[0] === 0xFF && u8[1] === 0xFE) || (u8[0] === 0xFE && u8[1] === 0xFF))) return true;
  var n = Math.min(u8.length, 4096), nul = 0, ctl = 0;
  for (var i = 0; i < n; i++){ var c = u8[i]; if (c === 0) nul++; else if (c < 9 || (c > 13 && c < 32)) ctl++; }
  return !nul && ctl <= n * 0.02;
}
/* 看文件头认格式（不靠后缀）：有的安卓文件管理器给 WebView 的文件名会丢后缀。
   PK 开头再分 EPUB（有 META-INF/container.xml）、DOCX（有 word/document.xml）与普通 ZIP；
   MOBI / AZW / AZW3（BOOKMOBI）、PDF 认出来；RAR / 7Z 认出来，导入时说明读不了。 */
function sniffKind(u8){
  if (!u8 || !u8.length) return '';
  if (u8.length >= 4 && u8[0] === 0x50 && u8[1] === 0x4B){
    var ents;
    try{ ents = zipEntries(u8); }catch(e){ return ''; }
    var hasC = false, hasD = false;
    for (var i = 0; i < ents.length; i++){
      var en = ents[i].name || '';
      if (/^META-INF\/container\.xml$/i.test(en)) hasC = true;
      else if (/^word\/document\.xml$/i.test(en)) hasD = true;
    }
    if (hasC) return 'epub';
    if (hasD) return 'docx';
    return 'zip';
  }
  if (u8.length >= 68 && u8[60] === 0x42 && u8[61] === 0x4F && u8[62] === 0x4F && u8[63] === 0x4B && u8[64] === 0x4D && u8[65] === 0x4F && u8[66] === 0x42 && u8[67] === 0x49) return 'mobi';
  if (u8.length >= 7 && u8[0] === 0x52 && u8[1] === 0x61 && u8[2] === 0x72 && u8[3] === 0x21 && u8[4] === 0x1A && u8[5] === 0x07) return 'rar';
  if (u8.length >= 6 && u8[0] === 0x37 && u8[1] === 0x7A && u8[2] === 0xBC && u8[3] === 0xAF && u8[4] === 0x27 && u8[5] === 0x1C) return '7z';
  if (u8.length >= 4 && u8[0] === 0x25 && u8[1] === 0x50 && u8[2] === 0x44 && u8[3] === 0x46) return 'pdf';
  if (looksLikeText(u8)) return 'txt';
  return '';
}
function kindOfName(low){
  if (!low) return '';
  if (low.slice(-5) === '.epub') return 'epub';
  if (low.slice(-4) === '.zip') return 'zip';
  if (low.slice(-4) === '.rar') return 'rar';
  if (low.slice(-3) === '.7z') return '7z';
  if (low.slice(-4) === '.pdf') return 'pdf';
  if (low.slice(-5) === '.docx') return 'docx';
  if (low.slice(-5) === '.mobi' || low.slice(-4) === '.azw' || low.slice(-5) === '.azw3' || low.slice(-4) === '.prc') return 'mobi';
  if (low.slice(-5) === '.html' || low.slice(-6) === '.xhtml' || low.slice(-4) === '.htm') return 'html';
  if (low.slice(-4) === '.txt' || low.slice(-5) === '.text' || low.slice(-3) === '.md' || low.slice(-9) === '.markdown') return 'txt';
  return '';
}
function importableKind(nameLow, u8){
  var sk = sniffKind(u8);
  if (sk === 'epub' || sk === 'zip' || sk === 'rar' || sk === '7z' || sk === 'pdf' || sk === 'docx' || sk === 'mobi') return sk;
  var nk = kindOfName(nameLow);
  if (nk === 'html') return 'html';
  if (nk === 'epub' || nk === 'zip' || nk === 'rar' || nk === '7z' || nk === 'pdf' || nk === 'docx' || nk === 'mobi') return nk;
  if (sk === 'txt') return 'txt';
  if (nk === 'txt' && (!u8 || !u8.length)) return 'txt';
  return '';
}
async function bookFromKind(name, u8, kind){
  if (kind === 'epub'){
    var ep = await parseEpub(u8, name);
    var prec = makeBook(ep.title, ep.author, 'epub', ep.chapters);
    if (ep.cover) prec.cover = ep.cover;
    return prec;
  }
  if (kind === 'txt'){
    var txt = decodeText(u8);
    var title = name.replace(/\.[^.]+$/, '') || T('未命名', 'Untitled');
    return makeBook(title, '', 'txt', splitChapters(txt, title));
  }
  if (kind === 'docx') return await parseDocx(u8, name);
  if (kind === 'html') return await parseHtmlBook(u8, name);
  if (kind === 'mobi') return parseMobi(u8, name);
  if (kind === 'pdf') return await parsePdfBook(u8, name);
  if (kind === 'rar') throw new Error(T('RAR 压缩包暂不支持，请先解压，再导入里面的书', 'RAR archives are not supported yet — unpack it first, then import the books inside'));
  if (kind === '7z') throw new Error(T('7Z 压缩包暂不支持，请先解压，再导入里面的书', '7z archives are not supported yet — unpack it first, then import the books inside'));
  if (kind === 'zip') throw new Error(T('嵌套的 ZIP 压缩包请先解压，再导入里面的书', 'For a ZIP inside a ZIP, unpack it first and import the books inside'));
  throw new Error(T('暂不支持这种格式（支持 TXT、MD、EPUB、PDF、MOBI、AZW3、DOCX、HTML 和 ZIP 书箱）', 'unsupported format (TXT, MD, EPUB, PDF, MOBI, AZW3, DOCX, HTML and ZIP archives are supported)'));
}

/* ================= EPUB parse / build ================= */
function extractChapter(html){
  var doc = new DOMParser().parseFromString(html, 'text/html');
  var body = doc.body || doc.documentElement;
  if (!body) return {heading:'', paras:[]};
  Array.prototype.forEach.call(body.querySelectorAll('script,style,svg,noscript,rt,rp,audio,video'), function(n){ if (n.parentNode) n.parentNode.removeChild(n); });
  Array.prototype.forEach.call(body.querySelectorAll('br'), function(n){ if (n.parentNode) n.parentNode.replaceChild(doc.createTextNode('\n'), n); });
  function textOf(el){ return (el.textContent || '').replace(/\u00a0/g, ' ').replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n').trim(); }
  var blocks = Array.prototype.slice.call(body.querySelectorAll('h1,h2,h3,h4,h5,h6,p,li,blockquote,pre,div'));
  var paras = [], heading = '';
  var blockTag = /^(H[1-6]|P|LI|BLOCKQUOTE|PRE|DIV)$/;
  blocks.forEach(function(el){
    var hasBlockChild = Array.prototype.some.call(el.children, function(k){ return blockTag.test(k.tagName); });
    if (hasBlockChild) return;
    var t = textOf(el); if (!t) return;
    var tag = el.tagName;
    if (/^H[1-6]$/.test(tag) && !heading && t.length <= 40) heading = t.replace(/\s+/g, ' ');
    t.split('\n').forEach(function(line){ line = line.trim(); if (line) paras.push(line); });
  });
  if (!paras.length){ textOf(body).split(/\n+/).forEach(function(l){ l = l.trim(); if (l) paras.push(l); }); }
  return {heading: heading, paras: paras};
}
async function parseEpub(u8, fname){
  var files = await unzip(u8);
  var dec = new TextDecoder('utf-8');
  function read(name){ var b = files.get(name); if (!b) return ''; try{ return dec.decode(b); }catch(e){ return ''; } }
  var cont = read('META-INF/container.xml');
  var opfPath = (cont.match(/full-path\s*=\s*["']([^"']+)["']/) || [])[1] || '';
  if (!opfPath){ files.forEach(function(v, k){ if (!opfPath && /\.opf$/i.test(k)) opfPath = k; }); }
  if (!opfPath) throw new Error(T('EPUB 缺少内容清单（OPF）', 'EPUB is missing its package document (OPF)'));
  var opfDir = opfPath.indexOf('/') >= 0 ? opfPath.slice(0, opfPath.lastIndexOf('/') + 1) : '';
  function resolvePath(href){
    var decoded = href; try{ decoded = decodeURIComponent(href); }catch(e){}
    var stack = opfDir.split('/').filter(Boolean), parts = decoded.split('/');
    parts.forEach(function(p){ if (p === '..') stack.pop(); else if (p && p !== '.') stack.push(p); });
    return stack.join('/');
  }
  var opfTxt = read(opfPath);
  if (!opfTxt) throw new Error(T('EPUB 的 OPF 清单读不出来', 'Could not read the EPUB package document (OPF)'));
  var opf = new DOMParser().parseFromString(opfTxt, 'application/xml');
  if (opf.getElementsByTagName('parsererror').length) opf = new DOMParser().parseFromString(opfTxt, 'text/html');
  function tags(local){
    var out = [], a = [], b = [];
    try{ a = Array.prototype.slice.call(opf.getElementsByTagNameNS('*', local)); }catch(e){}
    try{ b = Array.prototype.slice.call(opf.getElementsByTagName(local)); }catch(e){}
    a.concat(b).forEach(function(e){ if (out.indexOf(e) < 0) out.push(e); });
    return out;
  }
  function txtOf(el){ return (el.textContent || '').replace(/\s+/g, ' ').trim(); }
  var metaTitle = (tags('title')[0] && txtOf(tags('title')[0])) || '';
  var metaAuthor = tags('creator').map(txtOf).filter(Boolean).join('、');
  var manifest = {};
  tags('item').forEach(function(it){
    var id = it.getAttribute('id');
    if (id) manifest[id] = {href: it.getAttribute('href') || '', type: it.getAttribute('media-type') || ''};
  });
  var spine = [];
  tags('itemref').forEach(function(ir){
    var m = manifest[ir.getAttribute('idref') || ''];
    if (m && m.href && (/xhtml|html/i.test(m.type) || /\.x?html?$/i.test(m.href))) spine.push(m);
  });
  if (!spine.length){
    files.forEach(function(v, k){ if (/\.x?html?$/i.test(k)) spine.push({href: k.slice(opfDir.length), type:'application/xhtml+xml'}); });
  }
  var chapters = [];
  spine.forEach(function(it){
    var path = resolvePath(it.href);
    var html = read(path);
    if (!html) return;
    var r = extractChapter(html);
    if (!r.paras.length) return;
    var heading = r.heading || T('第 {1} 节', 'Section {1}', chapters.length + 1);
    chapters.push({title: heading, text: r.paras.join('\n')});
  });
  if (!chapters.length) throw new Error(T('EPUB 里没有读到可显示的文字（可能是纯图片或特殊格式）', 'No displayable text found in this EPUB (it may be image-only or an unusual format)'));
  var coverHref = '';
  try{
    tags('meta').forEach(function(mt){ if (!coverHref && String(mt.getAttribute('name') || '').toLowerCase() === 'cover'){ var cid = mt.getAttribute('content') || ''; if (manifest[cid] && manifest[cid].href) coverHref = manifest[cid].href; } });
    if (!coverHref){
      tags('item').forEach(function(it){
        if (coverHref) return;
        if (/\bcover-image\b/i.test(it.getAttribute('properties') || '')) coverHref = it.getAttribute('href') || '';
      });
    }
  }catch(e){}
  var cover = '';
  if (coverHref){
    try{
      var cpath = resolvePath(coverHref), cb = files.get(cpath);
      if (cb){
        var lowc = cpath.toLowerCase(), mime = 'image/jpeg';
        if (/\.png$/.test(lowc)) mime = 'image/png'; else if (/\.gif$/.test(lowc)) mime = 'image/gif'; else if (/\.webp$/.test(lowc)) mime = 'image/webp'; else if (/\.svg$/.test(lowc)) mime = 'image/svg+xml';
        cover = await shrinkCover(cb, mime);
      }
    }catch(e2){ cover = ''; }
  }
  var title = metaTitle || fname.replace(/\.epub$/i, '') || T('未命名', 'Untitled');
  return {title: title, author: metaAuthor, chapters: chapters, cover: cover};
}
function buildEpub(book){
  function xml(s){ return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
  var enc = new TextEncoder();
  var uidStr = 'urn:uuid:' + book.id + '-' + (book.modified ? 'rev' : 'orig');
  var modified = new Date().toISOString().replace(/\.\d+Z$/, 'Z');
  var chapFiles = [], manifestItems = [], spineItems = [];
  (book.chapters || []).forEach(function(ch, i){
    var id = 'ch' + (i + 1), fn = 'chap' + (i + 1) + '.xhtml';
    var body = String(ch.text || '').split('\n').filter(Boolean).map(function(l){ return '    <p>' + xml(l) + '</p>'; }).join('\n');
    var xhtml = '<?xml version="1.0" encoding="utf-8"?>\n<!DOCTYPE html>\n<html xmlns="http://www.w3.org/1999/xhtml" xml:lang="zh-CN" lang="zh-CN">\n<head>\n<meta charset="utf-8"/>\n<title>' + xml(ch.title) + '</title>\n<link rel="stylesheet" type="text/css" href="style.css"/>\n</head>\n<body>\n    <h2>' + xml(ch.title) + '</h2>\n' + body + '\n</body>\n</html>\n';
    chapFiles.push({name:'OEBPS/' + fn, data: enc.encode(xhtml)});
    manifestItems.push('<item id="' + id + '" href="' + fn + '" media-type="application/xhtml+xml"/>');
    spineItems.push('<itemref idref="' + id + '"/>');
  });
  var navItems = (book.chapters || []).map(function(ch, i){ return '      <li><a href="chap' + (i + 1) + '.xhtml">' + xml(ch.title) + '</a></li>'; }).join('\n');
  var nav = '<?xml version="1.0" encoding="utf-8"?>\n<!DOCTYPE html>\n<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" xml:lang="zh-CN" lang="zh-CN">\n<head><meta charset="utf-8"/><title>目录</title></head>\n<body>\n  <nav epub:type="toc" id="toc">\n    <h1>目录</h1>\n    <ol>\n' + navItems + '\n    </ol>\n  </nav>\n</body>\n</html>\n';
  var opf = '<?xml version="1.0" encoding="utf-8"?>\n<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="bookid" xml:lang="zh-CN">\n  <metadata xmlns:dc="http://purl.org/dc/elements/1.1/">\n    <dc:identifier id="bookid">' + xml(uidStr) + '</dc:identifier>\n    <dc:title>' + xml(book.title) + '</dc:title>\n    <dc:language>zh-CN</dc:language>\n' + (book.author ? '    <dc:creator>' + xml(book.author) + '</dc:creator>\n' : '') + '    <meta property="dcterms:modified">' + modified + '</meta>\n  </metadata>\n  <manifest>\n    <item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>\n    <item id="css" href="style.css" media-type="text/css"/>\n    ' + manifestItems.join('\n    ') + '\n  </manifest>\n  <spine>\n    ' + spineItems.join('\n    ') + '\n  </spine>\n</package>\n';
  var container = '<?xml version="1.0" encoding="utf-8"?>\n<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container">\n  <rootfiles>\n    <rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/>\n  </rootfiles>\n</container>\n';
  var css = 'body{font-family:serif;line-height:1.8;margin:5%;} h2{text-align:center;font-weight:bold;margin:1.2em 0;} p{text-indent:2em;margin:0 0 .5em;text-align:justify;}';
  var entries = [
    {name:'mimetype', data: enc.encode('application/epub+zip')},
    {name:'META-INF/container.xml', data: enc.encode(container)},
    {name:'OEBPS/content.opf', data: enc.encode(opf)},
    {name:'OEBPS/nav.xhtml', data: enc.encode(nav)},
    {name:'OEBPS/style.css', data: enc.encode(css)}
  ].concat(chapFiles);
  return makeZip(entries);
}

/* ================= character & relation analysis ================= */
var SURNAMES = '王李张刘陈杨黄赵吴周徐孙马朱胡郭何高林罗郑梁谢宋唐许韩冯邓曹彭曾肖田董袁潘于蒋蔡余杜叶程苏魏吕丁任沈姚卢姜崔钟谭陆汪范金石廖贾夏韦付方白邹孟熊秦邱江尹薛闫段雷侯龙史陶黎贺顾毛郝龚邵万钱严覃武戴莫孔向汤常温康施文牛樊葛邢安齐易乔伍庞颜倪庄聂章鲁岳翟殷詹申欧耿关兰焦俞左柳甘祝包宁尚符舒阮柯纪梅童凌毕单季裴霍涂成苗谷盛曲翁冉骆蓝路游辛靳管柴蒙鲍华喻祁蒲房滕屈饶解牟艾尤阳时穆农司卓古吉缪简车项连芦麦褚娄窦戚岑景党宫费卜冷晏席卫米柏宗瞿桂全佟应臧闵苟邬边卞姬师和仇栾隋商刁沙荣巫寇桑郎甄丛仲虞敖巩明佘池查麻苑迟邝';
var COMPOUND = ['欧阳','太史','端木','上官','司马','东方','独孤','南宫','万俟','闻人','夏侯','诸葛','尉迟','公羊','赫连','澹台','皇甫','宗政','濮阳','公冶','太叔','申屠','公孙','慕容','仲孙','钟离','长孙','宇文','司徒','鲜于','司空','闾丘','子车','亓官','司寇','巫马','公西','颛孙','壤驷','公良','漆雕','乐正','宰父','谷梁','拓跋','夹谷','轩辕','令狐','段干','百里','呼延','东郭','南门','羊舌','微生','公户','公玉','公仪','梁丘','公仲','公上','公门','公山','公坚','左丘','公伯','西门','公祖','第五','公乘','贯丘','公皙','南荣','东里','东宫','仲长','子书','子桑','即墨','达奚','褚师'];
var STOP_CHARS = '的了是在和与把被就都也又还只吗呢吧啊他她它我你们这那哪着过地得个之其此么呀哦嗯嘛啦哈';
var NAME_BLACK = {'房子':1,'高嗓门':1,'常一样':1,'向母亲':1,'高声':1,'低声':1,'轻声':1,'大声':1,'小声':1,'沉声':1,'冷声':1,'柔声':1,'白天':1,'白色':1,'黄金':1,'石头':1,'马上':1,'方才':1,'江湖':1,'林子':1,'高兴':1,'为何':1,'何时':1,'何处':1,'老人':1,'少年':1,'船夫':1,'师父':1,'师兄':1,'师弟':1,'师姐':1,'师妹':1,'应该':1,'时间':1,'时候':1,'毕竟':1,'已经':1,'可能':1,'当然':1,'于是':1,'只是':1,'不过':1,'现在':1,'此时':1,'当年':1,'刚才':1,'忽然':1,'突然':1,'立刻':1,'连忙':1,'赶紧':1,'似乎':1,'仿佛':1,'好像':1,'终于':1,'居然':1,'竟然':1,'果然':1,'仍然':1,'依然':1,'还是':1,'或者':1,'而且':1,'并且':1,'因为':1,'所以':1,'但是':1,'可是':1,'然而':1,'如果':1,'假如':1,'虽然':1,'即使':1,'无论':1,'不管':1,'除了':1,'关于':1,'对于':1,'由于':1,'为了':1,'按照':1,'根据':1,'通过':1,'经过':1,'随着':1,'面对':1,'来到':1,'走到':1,'坐在':1,'站在':1,'看了':1,'听了':1,'想了':1,'说着':1,'看着':1,'一时':1,'一边':1,'一直':1,'一起':1,'一般':1,'一定':1,'一切':1,'一些':1,'一样':1,'一点':1,'两人':1,'三人':1,'众人':1,'有人':1,'没人':1,'别人':1,'自己':1,'大家':1,'我们':1,'你们':1,'他们':1,'她们':1,'咱们':1,'什么':1,'怎么':1,'这么':1,'那么':1,'怎样':1,'哪里':1,'这儿':1,'那儿':1,'这里':1,'那里':1,'这时':1,'那时':1,'此刻':1,'半晌':1,'良久':1,'片刻':1,'许久':1,'随后':1,'接着':1,'然后':1,'最后':1,'结果':1,'原来':1,'其实':1,'自然':1,'显然':1,'幸亏':1,'难道':1,'究竟':1,'到底':1,'大约':1,'大概':1,'也许':1,'恐怕':1,'几乎':1,'差点':1,'刚刚':1,'正好':1,'恰好':1,'正在':1,'曾经':1,'早已':1,'早就':1,'向来':1,'从来':1,'总是':1,'老是':1,'常常':1,'经常':1,'往往':1,'有时':1,'偶尔':1,'通常':1,'多半':1,'大都':1,'差不多':1,'东西':1,'事情':1,'问题':1,'办法':1,'样子':1,'声音':1,'目光':1,'脸色':1,'心中':1,'心里':1,'身上':1,'手中':1,'眼中':1,'面前':1,'身后':1,'旁边':1,'外面':1,'里面':1,'天下':1,'世界':1,'朝廷':1,'大人':1,'公子':1,'将军':1,'先生':1,'夫人':1,'小姐':1,'姑娘':1,'陛下':1,'殿下':1,'阁下':1,'足下':1,'诸位':1,'各位':1,'诸君':1,'兄弟':1,'朋友':1,'老者':1,'青年':1,'中年':1,'汉子':1,'女子':1,'男人':1,'女人':1,'孩子':1,'百姓':1,'士兵':1,'官员':1,'使者':1,'门客':1,'家仆':1,'丫鬟':1,'侍卫':1,'随从':1,'大夫':1,'郎中':1,'县令':1,'太守':1,'刺史':1,'这时':1,'哪里':1,'大师':1,'和尚':1,'道士':1,'掌柜':1,'小二':1,'老板':1,'师父':1,'陛下':1,'娘娘':1,'公主':1,'王爷':1,'世子':1,'郡主':1,'丞相':1,'尚书':1,'皇帝':1,'天子':1,'太后':1,'皇后':1,'太子':1,'主人':1,'管家':1,'令君':1,'明公':1,'使君':1,'府君':1,'君侯':1,'主公':1,'都督':1,'校尉':1,'长史':1,'别驾':1,'主簿':1,'功曹':1,'从事':1,'祭酒':1,'军师':1,'参军':1,'监军':1,'中郎将':1,'校事':1,'廷尉':1,'御史':1,'侍中':1,'黄门':1,'常侍':1,'大司马':1,'大将军':1,'太傅':1,'太保':1,'太师':1,'太常':1,'光禄':1,'卫尉':1,'太仆':1,'鸿胪':1,'宗正':1,'司农':1,'少府':1,'京兆':1,'皇太后':1,'太后':1,'皇后':1,'太上皇':1,'方向':1,'武将':1,'吴国':1,'魏国':1,'蜀国':1,'大汉':1,'胡床':1,'陆续':1,'简单':1,'许多':1,'明月':1,'金乡':1,'莫邪':1,'师母':1,'应当':1,'从前':1,'从来':1,'从此':1,'当初':1,'当时':1,'当天':1,'当下':1,'方便':1,'万一':1,'万分':1,'冷静':1,'缓缓':1,'慢慢':1,'轻轻':1,'淡淡':1,'微微':1,'冷冷':1,'默默':1,'静静':1,'匆匆':1,'顿时':1,'随即':1,'旋即':1,'原本':1,'本来':1,'后来':1,'此后':1,'之间':1,'之中':1,'以上':1,'以下':1,'前后':1,'左右':1,'内外':1,'上下':1,'多少':1,'人人':1,'处处':1,'再三':1,'十分':1,'非常':1,'格外':1,'更加':1,'越发':1,'稍稍':1,'略微':1,'将近':1,'足足':1,'整整':1,'恰恰':1,'偏偏':1,'仍旧':1,'依旧':1,'时而':1,'间或':1,'莫非':1,'何必':1,'何况':1,'况且':1,'再说':1,'此外':1,'另外':1,'总之':1,'例如':1,'比如':1,'譬如':1,'等等':1,'宫女':1,'宫人':1,'侍女':1,'宦官':1,'内侍':1,'婢女':1,'妇人':1,'女子':1,'少年':1,'公主':1,'王子':1,'王孙':1,'公子':1,'小姐':1};
var RELS = ['师父','师傅','徒弟','弟子','老师','学生','师兄','师弟','师姐','师妹','父亲','母亲','儿子','女儿','哥哥','姐姐','弟弟','妹妹','丈夫','妻子','未婚妻','未婚夫','爷爷','奶奶','孙子','孙女','外公','外婆','表哥','表姐','表弟','表妹','舅舅','舅妈','叔叔','阿姨','朋友','好友','邻居','对手','仇人','恩人','管家','主人','仆人','上司','下属','侍卫','随从','养父','养母','养子','养女','同门','搭档','情侣','恋人','青梅竹马','结拜兄弟','结拜姐妹','义父','义母','义子','义女','救命恩人','杀父仇人','情敌','仇敌','同学','同事','同乡','盟友','部下','同僚'];
var INV = {'师父':'徒弟','师傅':'徒弟','徒弟':'师父','弟子':'师父','老师':'学生','学生':'老师','丈夫':'妻子','妻子':'丈夫','未婚妻':'未婚夫','未婚夫':'未婚妻','爷爷':'孙辈','奶奶':'孙辈','孙子':'祖辈','孙女':'祖辈','养父':'养子','养母':'养女','养子':'养父','养女':'养母','上司':'下属','下属':'上司','主人':'仆人','仆人':'主人'};
var SPEECH_VERBS = ['说道','问道','答道','喊道','笑道','叫道','吼道','骂道','叹道','低声道','轻声道','沉声道','冷声道','大声道','小声道','笑着说','冷笑着说','冷笑道','喝道','应道','怒道','喜道','急道','开口道','回答','喝问','追问','反问','开口','嘟囔','嘀咕','喃喃','自语','应声','点头','摇头','皱眉','笑了笑','笑了','看着','望着','看向','回头','转身','站起','站起身','坐下','走进','走出','走过来','走过去','叹了口气','想了想','问','说','道','喊','答','叫','笑','叹','哭','愣','瞪','望'];
var VERB_RE = new RegExp(SPEECH_VERBS.slice().sort(byLenDesc).map(escRe).join('|'), 'g');
// 证据分三档：说话类（最可信）、动作类（次之）、单字（最弱，只作辅证，不能单独认定为人名）
var SAY_V = ['说道','问道','答道','喊道','笑道','叫道','吼道','骂道','叹道','低声道','轻声道','沉声道','冷声道','大声道','小声道','笑着说','冷笑着说','冷笑道','喝道','应道','怒道','喜道','急道','开口道','回答','喝问','追问','反问','开口','嘟囔','嘀咕','喃喃','自语','应声'];
var ACT_V = ['点头','摇头','皱眉','笑了笑','笑了','看着','望着','看向','回头','转身','站起','站起身','坐下','走进','走出','走过来','走过去','叹了口气','想了想'];
var ONE_V = ['问','说','道','喊','答','叫','笑','叹','哭','愣','瞪','望'];
var SAY_RE = new RegExp('([\u4e00-\u9fa5]{2,4})(?:' + SAY_V.slice().sort(byLenDesc).map(escRe).join('|') + ')', 'g');
var ACT_RE = new RegExp('([\u4e00-\u9fa5]{2,4})(?:' + ACT_V.slice().sort(byLenDesc).map(escRe).join('|') + ')', 'g');
var WEAK_RE = new RegExp('([\u4e00-\u9fa5]{2,4})(?:' + ONE_V.slice().sort(byLenDesc).map(escRe).join('|') + ')', 'g');
var XRE = /(?:名叫|叫做|叫作|唤作|名为|人称|绰号叫|外号叫)([\u4e00-\u9fa5]{2,4})/g;
var REL_SRC = RELS.slice().sort(byLenDesc).map(escRe).join('|');
var RREL1_RE = new RegExp('([\\u4e00-\\u9fa5]{2,4})(?:是|乃是|正是|就是|乃|为)([\\u4e00-\\u9fa5]{2,4})的(' + REL_SRC + ')', 'g');
var RREL2_RE = new RegExp('([\\u4e00-\\u9fa5]{2,4})的(' + REL_SRC + ')(?:是|叫|名叫|正是|乃是|为)([\\u4e00-\\u9fa5]{2,4})', 'g');

// 音译名（外国小说里没有中文姓氏的名字，如乌苏娜、奥雷连诺、阿玛兰塔、菲兰达）：
// 旧规则只认「常见中文姓氏开头」，会把它们截成「苏娜 / 雷连诺 / 兰达」这种短一截的错名。
// 这里用「音译常用字」识别完整形，再由前缀 / 后缀消歧把被包含的碎形丢掉。
var TRANSLIT_CHARS = '娅娜妮莎丝琳珀塔黛蕾茜缇蒂芭姆娃斯尔德特亚迪克诺卡托索拉蒙罗摩纳莉莲塞缪涅顿基夫伦兰乌霍阿布恩梅菲达洛尼加毛里西巴佩苔列圣女柯约若';
var TRNAME_RE = /[\u4e00-\u9fa5]{1,6}(?:·[\u4e00-\u9fa5]{1,6})+/g;
var TRANSLIT_TAILS = ['上校','先生','夫人','小姐','太太','大爷','老爷','医生','神父','老师','师傅','教授','老板','队长','将军','司令','总统','法官','律师','警察','士兵','姑娘','奶奶','爷爷','叔叔','阿姨','哥哥','姐姐','弟弟','妹妹','母亲','父亲','房子'];
function validNameBase(c){
  if (!c || c.length < 2 || c.length > 4) return false;
  var isComp = COMPOUND.indexOf(c.slice(0, 2)) >= 0;
  var rest;
  if (isComp){ if (c.length < 3) return false; rest = c.slice(2); }
  else if (SURNAMES.indexOf(c.charAt(0)) >= 0) rest = c.slice(1);
  else return false;
  if (rest.length < 1 || rest.length > 2) return false;
  for (var i = 0; i < c.length; i++) if (STOP_CHARS.indexOf(c.charAt(i)) >= 0) return false;
  if (NAME_BLACK[c]) return false;
  // avoid words ending with common verb/particle characters
  if ('的了着过性地得'.indexOf(c.charAt(c.length - 1)) >= 0) return false;
  if ('点摇皱笑看望转站坐走开叹想应回低轻大小冷喊说道问答叫哭愣瞪头'.indexOf(c.charAt(c.length - 1)) >= 0) return false;
  if ('上中下里外内间边前后时便却才又也都就还只正刚已未不很最更太好呢吗吧啊么们家国氏军府宫殿房跪赔强人'.indexOf(c.charAt(c.length - 1)) >= 0) return false;
  if (c.length === 2 && '城州郡县门堂室楼阁院寺庙庄店铺坊'.indexOf(c.charAt(1)) >= 0) return false;
  return true;
}
function validTranslit(c){
  if (!c || c.length < 2 || c.length > 5) return false;
  if (NAME_BLACK[c]) return false;
  for (var i = 0; i < c.length; i++) if (STOP_CHARS.indexOf(c.charAt(i)) >= 0) return false;
  var last = c.charAt(c.length - 1);
  if ('的了着过性地得点摇皱笑看望转站坐走开叹想应回低轻大小冷喊说道问答叫哭愣瞪头'.indexOf(last) >= 0) return false;
  if ('上中下里外内间边前后时便却才又也都就还只正刚已未不很最更太好呢吗吧啊么们家国氏军府宫殿房跪赔强人'.indexOf(last) >= 0) return false;
  for (var q = 0; q < TRANSLIT_TAILS.length; q++){ var tl = TRANSLIT_TAILS[q]; if (c.length > tl.length && c.slice(c.length - tl.length) === tl) return false; }
  var hit = 0;
  for (var j = 0; j < c.length; j++) if (TRANSLIT_CHARS.indexOf(c.charAt(j)) >= 0) hit++;
  if (c.length === 2) return hit >= 2;
  return hit >= 1;
}
function validName(c){
  if (!c || c.indexOf('·') >= 0) return false;
  if (validNameBase(c)) return true;
  return validTranslit(c);
}
// 带间隔号的名字（霍·阿·布恩蒂亚）：TRNAME_RE 会把前后粘着的汉字一起吞进来（「把霍·阿卡蒂奥第二」「布恩蒂亚认为」），
// 先剥掉粘在前一段前面的虚词、截掉最后一段尾巴上的动词/虚词，再当名字投票。
var TR_PRE = '的把是被让叫对向给从到与跟同和在了是有又也都就还只便却再才不没很最更太当我你他她它咱们这那个些每而使哥弟姐妹';
var TR_PREW = ['搬进','告诉','叫做','叫作','提到','看见','遇见','抓住','拉着','带着','领着','跟着','望着','看着','听了','说了','来自','他是','她是','我是','这是','那是','哥哥','弟弟','姐姐','妹妹'];
var TR_CUTW = ['先生','夫人','小姐','太太','大爷','老爷','医生','神父','老师','师傅','教授','老板','队长','将军','司令','总统','法官','律师','警察','士兵','姑娘','上校','上尉','已经','正在','没有','认为','看见','反驳','继续','发现','甚至','非常','回到','经过','精神','向她','向他','和他','和她','和我','和你','是个','却又','并没','又来','却不','的话','时说','说道','问道','叫道','笑道','喊道'];
var TR_CUT = '的了着过地是在和与把被就都也又还只便却再才不没很最更太好呢吗吧啊他她它我你们这那哪其此个们已正刚能会要想说问答叫哭笑看望听转站坐走开叹点摇皱头手身心见解到让给从向对经回进出现认发觉精继甚非并推来感跟去使而哥家叫带';
var TR_STOPS = '的和与跟同把被向给从到对让叫是在了也又都就还只';
function trNameClean(k){
  k = String(k || '');
  if (k.indexOf('·') < 0) return '';
  var segs = k.split('·');
  if (segs.length < 2) return '';
  var s0 = segs[0];
  for (var t0 = 0; t0 < 4; t0++){
    var hitp = false;
    for (var w = 0; w < TR_PREW.length; w++){ var pw = TR_PREW[w]; if (s0.length > pw.length && s0.indexOf(pw) === 0){ s0 = s0.slice(pw.length); hitp = true; break; } }
    if (hitp) continue;
    if (s0.length > 1 && TR_PRE.indexOf(s0.charAt(0)) >= 0){ s0 = s0.slice(1); hitp = true; }
    if (!hitp) break;
  }
  var ls0 = -1;
  for (var q0 = 0; q0 < s0.length - 1; q0++) if (TR_STOPS.indexOf(s0.charAt(q0)) >= 0) ls0 = q0;
  if (ls0 >= 0) s0 = s0.slice(ls0 + 1);
  var sLast = segs[segs.length - 1], cutAt = sLast.length;
  for (var w2 = 0; w2 < TR_CUTW.length; w2++){ var cw = TR_CUTW[w2]; var p2 = sLast.indexOf(cw); if (p2 > 0 && p2 < cutAt) cutAt = p2; }
  for (var j = 1; j < sLast.length; j++){ if (TR_CUT.indexOf(sLast.charAt(j)) >= 0 && j < cutAt) cutAt = j; }
  sLast = sLast.slice(0, cutAt);
  if (!s0 || !sLast) return '';
  segs[0] = s0; segs[segs.length - 1] = sLast;
  var out = segs.join('·');
  if (out.length > 24) return '';
  var ss = out.split('·');
  for (var q = 0; q < ss.length; q++){ if (!/^[\u4e00-\u9fa5]{1,5}$/.test(ss[q])) return ''; }
  return out;
}
function sentAt(text, pos){
  var a = pos, b = pos;
  while (a > 0 && '。！？!?\n'.indexOf(text.charAt(a - 1)) < 0) a--;
  while (b < text.length && '。！？!?\n'.indexOf(text.charAt(b)) < 0) b++;
  if (b < text.length && text.charAt(b) !== '\n') b++;
  return text.slice(a, b).replace(/^[\s“”"‘’']+/, '').trim();
}
/* analyzeBookGen：分片产出（每 16 章 yield 一次），同步版 analyzeBook 直接跑完；
   异步版 analyzeBookAsync 每片给主线程留出时间，长书打开不卡。 */
function* analyzeBookGen(book){
  var chapters = (book && book.chapters) || [];
  var manual = (book && book.manual) || {};
  var ignore = (book && book.ignore) || [];
  var ig = {}; ignore.forEach(function(n){ ig[n] = 1; });
  var vs = {}, va = {}, vw = {}, vx = {}, vr = {}, vt = {};
  var m, ci, i, j;
  function addVotes(map, text, mm){
    var g = mm[1], end = mm.index + g.length;
    for (var k = 2; k <= g.length; k++){
      var st = end - k;
      // 复合姓被切掉一半的（如「司马师」里的「马师」）不要
      if (st > 0 && COMPOUND.indexOf(text.charAt(st - 1) + text.charAt(st)) >= 0) continue;
      var c = g.slice(g.length - k);
      if (validName(c)) map[c] = (map[c] || 0) + 1;
    }
  }
  function relVote(map, text, g, at, v, mode){
    // mode: 'suf' = 名字紧贴在「是 / 的」前面（可能带前置虚词，取后缀）；
    //       'pre' = 名字紧跟在「是 / 乃 / 叫」后面（取前缀）
    function ok(c, st){
      if (!validName(c)) return false;
      if (st > 0 && COMPOUND.indexOf(text.charAt(st - 1) + text.charAt(st)) >= 0) return false;
      return true;
    }
    if (mode === 'suf'){
      for (var k = 2; k <= g.length; k++){ var c1 = g.slice(g.length - k); if (ok(c1, at + g.length - k)) map[c1] = (map[c1] || 0) + v; }
    } else {
      for (var k2 = 2; k2 <= g.length; k2++){ var c2 = g.slice(0, k2); if (ok(c2, at)) map[c2] = (map[c2] || 0) + v; }
    }
  }
  for (ci = 0; ci < chapters.length; ci++){
    var text = chapters[ci].text || '';
    if (text.length >= 4){
      TRNAME_RE.lastIndex = 0;
      while ((m = TRNAME_RE.exec(text))){ var tk = trNameClean(m[0]); if (tk) vt[tk] = (vt[tk] || 0) + 1; }
      SAY_RE.lastIndex = 0;
      while ((m = SAY_RE.exec(text))) addVotes(vs, text, m);
      ACT_RE.lastIndex = 0;
      while ((m = ACT_RE.exec(text))) addVotes(va, text, m);
      WEAK_RE.lastIndex = 0;
      while ((m = WEAK_RE.exec(text))) addVotes(vw, text, m);
      XRE.lastIndex = 0;
      while ((m = XRE.exec(text))){ relVote(vx, text, m[1], m.index + m[0].length - m[1].length, 1, 'pre'); }
      RREL1_RE.lastIndex = 0;
      while ((m = RREL1_RE.exec(text))){
        var sep1 = m[0].length - m[1].length - m[2].length - 1 - m[3].length;
        relVote(vr, text, m[1], m.index, 1, 'suf');
        relVote(vr, text, m[2], m.index + m[1].length + sep1, 1, 'pre');
      }
      RREL2_RE.lastIndex = 0;
      while ((m = RREL2_RE.exec(text))){
        var sep2 = m[0].length - m[1].length - 1 - m[2].length - m[3].length;
        relVote(vr, text, m[1], m.index, 1, 'suf');
        relVote(vr, text, m[3], m.index + m[1].length + 1 + m[2].length + sep2, 1, 'pre');
      }
    }
    if ((ci & 15) === 15) yield {phase: 0, done: ci + 1, total: chapters.length};
  }
  var mergedFrom = {};
  var manualKeys = Object.keys(manual);
  Object.keys(manual).forEach(function(to){ (manual[to] || []).forEach(function(from){ mergedFrom[from] = to; }); });
  var cands = {};
  [vs, va, vw, vx, vr, vt].forEach(function(o){ Object.keys(o).forEach(function(n){ cands[n] = 1; }); });
  function vscore(n){ return (vs[n] || 0) * 2 + (va[n] || 0) + (vw[n] || 0) + (vx[n] || 0) * 3 + (vr[n] || 0) * 3 + (vt[n] || 0) * 2; }
  var pool = Object.keys(cands).filter(function(n){
    if (ig[n] || mergedFrom[n]) return false;
    if (n.indexOf('·') >= 0) return (vt[n] || 0) >= 2;
    var s = vs[n] || 0, x = vx[n] || 0, r2 = vr[n] || 0, w0 = vw[n] || 0;
    // 要有「硬证据」：说话类提示词、「名叫…」、或明确的亲属/关系句；单字提示词只作辅证
    if (!(x || s || r2)) return false;
    return vscore(n) >= 2;
  });
  // 前缀/后缀消歧：如「谢临舟」与「谢临」、「张妃」与「张妃子」、「孙鲁班」与「鲁班」。
  // 看原文（整本）里谁更常独立出现：短的那个若几乎总是嵌在长名字里（独立出现次数还不如长名字多），
  // 就丢掉短的；反之丢掉长的。
  (function(){
    if (pool.length < 2) return;
    var all = '';
    for (var t = 0; t < chapters.length; t++) all += (chapters[t].text || '') + '\n';
    var cc = {};
    function cnt(s){
      if (cc[s] !== undefined) return cc[s];
      var c = 0, p = all.indexOf(s);
      while (p >= 0){ c++; p = all.indexOf(s, p + s.length); }
      return (cc[s] = c);
    }
    var cover = {};
    for (var a = 0; a < pool.length; a++){
      var b = pool[a];
      for (var z = 0; z < pool.length; z++){
        var n = pool[z];
        if (n === b || n.length <= b.length) continue;
        if (n.indexOf('·') >= 0) continue;
        if (n.indexOf(b) === 0) (cover[b] || (cover[b] = [])).push({ rest: n.slice(b.length), big: n, pre: 1 });
        else if (n.lastIndexOf(b) === n.length - b.length) (cover[b] || (cover[b] = [])).push({ rest: n.slice(0, n.length - b.length), big: n, pre: 0 });
      }
    }
    var dead = {};
    pool.forEach(function(b){
      if (b.indexOf('·') >= 0) return;
      var cv = cover[b]; if (!cv) return;
      var lose = 0, p = all.indexOf(b);
      while (p >= 0){
        for (var u = 0; u < cv.length; u++){
          var o = cv[u];
          if (o.pre ? all.substr(p + b.length, o.rest.length) === o.rest : (p >= o.rest.length && all.substr(p - o.rest.length, o.rest.length) === o.rest)){ lose++; break; }
        }
        p = all.indexOf(b, p + b.length);
      }
      var ab = cnt(b) - lose;
      for (var w = 0; w < cv.length; w++){
        if (ab < cnt(cv[w].big)) dead[b] = 1; else dead[cv[w].big] = 1;
      }
    });
    if (Object.keys(dead).length) pool = pool.filter(function(n){ return !dead[n]; });
  })();
  pool.sort(function(a, b){ return a.length - b.length || vscore(b) - vscore(a); });
  var accepted = [], accSet = {};
  pool.forEach(function(n){ if (n.indexOf('·') >= 0){ accepted.push(n); accSet[n] = 1; } });
  pool.forEach(function(n){
    if (n.indexOf('·') >= 0) return;
    // 若它包含一个更短、且证据相当的候选（如「秦亮一」里的「秦亮」），多半是粘连了虚词：丢掉长的
    for (var q = 0; q < accepted.length; q++){
      var b = accepted[q];
      if (b.length < n.length && n.indexOf(b) >= 0 && vscore(b) * 2 >= vscore(n)) return;
    }
    accepted.push(n); accSet[n] = 1;
  });
  var names = accepted;
  Object.keys(manual).forEach(function(to){ if (names.indexOf(to) < 0 && !ig[to] && !mergedFrom[to]) names.push(to); });

  var fullText = '';
  for (ci = 0; ci < chapters.length; ci++) fullText += (chapters[ci].text || '') + '\n';
  var aliasOf = {};
  if (names.length){
    var NP0 = names.slice().sort(byLenDesc).map(escRe).join('|');
    function addAlias(n, a){
      a = String(a || '').replace(/[，。、；：！？,.;:!?\s]/g, '');
      if (!a || a.length > 4 || a === n) return;
      if (mergedFrom[a]) return;
      for (var q = 0; q < a.length; q++) if ('的了是在和与把被就都也又还只吗呢吧啊他她它我你们这那哪着过地得个之其么'.indexOf(a.charAt(q)) >= 0) return;
      var arr = aliasOf[n] || (aliasOf[n] = []);
      if (arr.indexOf(a) < 0) arr.push(a);
    }
    var ra = new RegExp('(' + NP0 + ')(?:的)?(?:绰号|外号|别名)(?:叫做|叫|是|为)?[“"「『]?([\\u4e00-\\u9fa5]{1,4})', 'g');
    while ((m = ra.exec(fullText))) addAlias(m[1], m[2]);
    var rb = new RegExp('(?:都|常|总|大伙|大家)(?:叫|喊|称)(' + NP0 + ')[“"「『]([^”"」』]{1,4})[”"」』]', 'g');
    while ((m = rb.exec(fullText))) addAlias(m[1], m[2]);
  }
  fullText = '';
  names.forEach(function(n){ (manual[n] || []).forEach(function(f){ var arr = aliasOf[n] || (aliasOf[n] = []); if (arr.indexOf(f) < 0) arr.push(f); }); });
  // 1.5.1：用户移除过的别名（BOOK.aliasDel）不再计入
  var aliasDel = (book && book.aliasDel) || {};
  names.forEach(function(n){
    var hd = aliasDel[n]; if (!hd || !hd.length || !aliasOf[n]) return;
    aliasOf[n] = aliasOf[n].filter(function(a){ return hd.indexOf(a) < 0; });
  });
  // 自动识别出的绰号/别名（如「陆半城」）不再单列为人物，统一计入本名
  var aliasAuto = {};
  names.forEach(function(n){ (aliasOf[n] || []).forEach(function(a){ aliasAuto[a] = 1; }); });
  names = names.filter(function(n){ return !aliasAuto[n] || manualKeys.indexOf(n) >= 0; });

  var aliasMap = {};
  names.forEach(function(n){
    aliasMap[n] = n;
    (aliasOf[n] || []).forEach(function(a){ if (!aliasMap[a]) aliasMap[a] = n; });
    (manual[n] || []).forEach(function(f){ if (aliasDel[n] && aliasDel[n].indexOf(f) >= 0) return; if (!aliasMap[f]) aliasMap[f] = n; });
  });
  var tokens = Object.keys(aliasMap).sort(byLenDesc);
  var TOK_SRC = tokens.map(escRe).join('|');

  var counts = {}, first = {}, chCounts = {};
  names.forEach(function(n){ counts[n] = 0; });
  var TOK = TOK_SRC ? new RegExp(TOK_SRC, 'g') : null;
  if (TOK){
    for (ci = 0; ci < chapters.length; ci++){
      var t2 = chapters[ci].text || '';
      TOK.lastIndex = 0;
      while ((m = TOK.exec(t2))){
        var id = aliasMap[m[0]];
        if (!id) continue;
        counts[id] = (counts[id] || 0) + 1;
        var cmap = chCounts[id] || (chCounts[id] = {});
        cmap[ci] = (cmap[ci] || 0) + 1;
        if (!first[id]) first[id] = {ch: ci, quote: sentAt(t2, m.index)};
      }
      if ((ci & 7) === 7) yield {phase: 1, done: ci + 1, total: chapters.length};
    }
  }
  var chars = names.filter(function(n){ return counts[n] > 0 || (manualKeys.indexOf(n) >= 0 && !mergedFrom[n]); }).map(function(n){
    return {id: n, name: n, aliases: (aliasOf[n] || []).slice(), count: counts[n] || 0, first: first[n] || null};
  });
  chars.sort(function(a, b){ return b.count - a.count || ((a.first && a.first.ch || 0) - (b.first && b.first.ch || 0)); });
  var byId = {};
  chars.forEach(function(c){ byId[c.id] = c; });

  var facts = [], factIdx = {}, co = [], coIdx = {};
  function addFact(sub, obj, rel, chi, quote){
    var key = sub + '|' + rel + '|' + obj;
    if (!factIdx[key]){ factIdx[key] = facts.length; facts.push({sub: sub, obj: obj, rel: rel, ev: []}); }
    var f = facts[factIdx[key]];
    if (f.ev.length < 4 && !f.ev.some(function(x){ return x.quote === quote; })) f.ev.push({ch: chi, quote: quote});
  }
  if (names.length && TOK){
    var NP = names.slice().sort(byLenDesc).map(escRe).join('|');
    var RE1 = new RegExp('(' + NP + ')(?:是|乃是|正是|就是|乃|为)(' + NP + ')[的之](' + REL_SRC + ')', 'g');
    var RE2 = new RegExp('(' + NP + ')[的之](' + REL_SRC + ')(?:是|叫|名叫|正是|乃是|为)(' + NP + ')', 'g');
    var ZR_MAP = {'妻':'妻子','夫':'丈夫','子':'儿子','女':'女儿','长子':'儿子','次子':'儿子','小儿子':'儿子','长女':'女儿','次女':'女儿','小女儿':'女儿','情妇':'情妇','情人':'情人','父':'父亲','母':'母亲','兄':'哥哥','弟':'弟弟','姐':'姐姐','妹':'妹妹'};
    var TT = '(?:上校|上尉|少校|将军|大夫|医生|先生|夫人|小姐|太太|姑娘|神父|第二|第一|第三)?';
    var RE3 = new RegExp('(' + NP + ')' + TT + '(?:（[^）]{1,10}）)?[\\s\\u3000]+(' + NP + ')' + TT + '之(长子|次子|小儿子|长女|次女|小女儿|情妇|妻|夫|子|女|父|母)', 'g');
    var SRE = /[^。！？!?…\n]+[。！？!?…]*/g;
    for (ci = 0; ci < chapters.length; ci++){
      var t3 = chapters[ci].text || '';
      if (!t3) continue;
      SRE.lastIndex = 0;
      while ((m = SRE.exec(t3))){
        var s = m[0];
        var quote = s.replace(/^[\s“”"‘’']+/, '').trim();
        if (!quote) continue;
        var mm;
        if (s.indexOf('的') >= 0 || s.indexOf('之') >= 0){
          RE1.lastIndex = 0;
          while ((mm = RE1.exec(s))){ var sub = mm[1], obj = mm[2], rel = mm[3]; if (sub !== obj) addFact(sub, obj, rel, ci, quote); }
          RE2.lastIndex = 0;
          while ((mm = RE2.exec(s))){ var sub2 = mm[3], obj2 = mm[1], rel2 = mm[2]; if (sub2 !== obj2) addFact(sub2, obj2, rel2, ci, quote); }
          RE3.lastIndex = 0;
          while ((mm = RE3.exec(s))){ var a3 = mm[1], b3 = mm[2], r3 = ZR_MAP[mm[3]] || mm[3]; if (a3 !== b3) addFact(a3, b3, r3, ci, quote); }
        }
        TOK.lastIndex = 0;
        var ids = null, tm;
        while ((tm = TOK.exec(s))){ var tid = aliasMap[tm[0]]; if (tid){ if (!ids) ids = {}; ids[tid] = 1; } }
        if (ids){
          var idl = Object.keys(ids);
          if (idl.length >= 2){
            idl.sort();
            for (i = 0; i < idl.length; i++) for (j = i + 1; j < idl.length; j++){
              var pa = idl[i], pb = idl[j], pk = pa + '|' + pb;
              if (!coIdx[pk]){ coIdx[pk] = co.length; co.push({a: pa, b: pb, n: 0, ch: ci, quote: quote}); }
              co[coIdx[pk]].n++;
            }
          }
        }
      }
      if ((ci & 3) === 3) yield {phase: 2, done: ci + 1, total: chapters.length};
    }
  }
  co.sort(function(a, b){ return b.n - a.n; });
  return {chars: chars, byId: byId, facts: facts, co: co, aliasMap: aliasMap, tokens: tokens, _src: TOK_SRC, names: names, chCounts: chCounts};
}
function analyzeBook(book){
  var it = analyzeBookGen(book), r;
  while (!(r = it.next()).done){}
  return r.value;
}
function analyzeBookAsync(book, onProg, alive){
  return new Promise(function(resolve, reject){
    var it;
    try{ it = analyzeBookGen(book); }catch(e){ reject(e); return; }
    function step(){
      if (alive && !alive()){ resolve(null); return; }
      var t0 = Date.now(), r;
      try{
        do { r = it.next(); if (!r.done && onProg) onProg(r.value); } while (!r.done && Date.now() - t0 < 24);
      }catch(e){ reject(e); return; }
      if (r.done){ resolve(r.value); return; }
      setTimeout(step, 0);
    }
    step();
  });
}

/* ================= story outline (脉络) ================= */
function _storyNorm(s){ return String(s || '').replace(/^[\s“”"‘’'「『]+|[\s]+$/g, ''); }
function buildStory(book, model){
  model = model || {chars: [], facts: [], chCounts: {}, aliasMap: {}, _src: ''};
  var chs = (book && book.chapters) || [];
  var chars = model.chars || [];
  var chCounts = model.chCounts || {};
  var CUE = /(忽然|突然|原来|终于|决定|发现|其实|没想到|结果|最后|从此|后来|直到|却|但是|可是|然而|为了|必须|不能|不肯|答应|发誓|告诉|救|恨|离开|回来|找到|丢了|失踪|秘密|真相|当年|年前)/;
  var out = {chapters: [], cast: []};
  var factByCh = {};
  (model.facts || []).forEach(function(f, idx){
    var ev = f.ev && f.ev[0]; if (!ev || typeof ev.ch !== 'number') return;
    (factByCh[ev.ch] || (factByCh[ev.ch] = [])).push({idx: idx, fact: f});
  });
  // 只出现一次的正则，整本复用（旧版每句都 new RegExp，长篇要 1 秒多）
  var TOK = model._src ? new RegExp(model._src, 'g') : null;
  var SRE = /[^。！？!?…\n]+[。！？!?…]*/g;
  var RELCHK = /(?:是|乃是|正是|就是|为)[^，。]{1,8}的|的[^，。]{1,4}(?:是|叫|正是)/;
  var hasChars = chars.length > 0;
  // 每章出现在场人物：直接从 chars 里取（1005 章 × N 人是 O(N·C)，先建反查表更快）
  var charByCh = {}, charIdList = [];
  chars.forEach(function(c){
    charIdList.push(c);
    var cc = chCounts[c.id] || {};
    Object.keys(cc).forEach(function(k){ var n = cc[k]; if (n > 0){ var ci = parseInt(k, 10); (charByCh[ci] || (charByCh[ci] = [])).push({id: c.id, name: c.name, n: n}); } });
  });
  chs.forEach(function(ch, ci){
    var text = ch.text || '';
    var cList = (charByCh[ci] || []).slice();
    cList.sort(function(a, b){ return b.n - a.n; });
    var fl = (factByCh[ci] || []).slice(0, 4);
    var sents = [], sm;
    SRE.lastIndex = 0;
    while ((sm = SRE.exec(text))){
      var ss = sm[0].replace(/^[\s“”"‘’'「『]+|[\s]+$/g, '');
      if (ss.length < 8 || ss.length > 96) continue;
      var nIds = 0;
      if (TOK){
        TOK.lastIndex = 0;
        var seen = {}, tn;
        while ((tn = TOK.exec(ss))){ var tid = model.aliasMap[tn[0]]; if (tid) seen[tid] = 1; }
        for (var kk in seen) nIds++;
      }
      var score = 0;
      if (nIds) score += 2 + Math.min(2, nIds - 1);
      if (CUE.test(ss)) score += 1;
      if (RELCHK.test(ss)) score += 1;
      if (!nIds && hasChars) score -= 2;
      sents.push({q: ss, i: sm.index, score: score});
    }
    fl.forEach(function(x){
      var evq = _storyNorm((x.fact.ev[0] && x.fact.ev[0].quote) || '');
      if (!evq) return;
      for (var q = 0; q < sents.length; q++){
        var q2 = _storyNorm(sents[q].q);
        if (q2 === evq || (q2.length >= 8 && evq.indexOf(q2) >= 0)) sents[q].score += 3;
      }
    });
    var minScore = hasChars ? 3 : 1;
    var ranked = [];
    for (var si = 0; si < sents.length; si++) if (sents[si].score >= minScore) ranked.push(sents[si]);
    if (!ranked.length){
      var best = null;
      for (var sj = 0; sj < sents.length; sj++) if (!best || sents[sj].score > best.score) best = sents[sj];
      if (best && best.score > 0) ranked = [best];
    }
    ranked.sort(function(a, b){ return b.score - a.score || a.i - b.i; });
    var pick = ranked.slice(0, 3).sort(function(a, b){ return a.i - b.i; });
    var seenQ = {}, keys = [];
    pick.forEach(function(x){ if (!seenQ[x.q]){ seenQ[x.q] = 1; keys.push(x.q); } });
    out.chapters.push({ci: ci, title: ch.title || ('#' + (ci + 1)), chars: cList, facts: fl, keys: keys});
  });
  chars.forEach(function(c){
    var cc = chCounts[c.id] || {}, arr = [];
    Object.keys(cc).forEach(function(k){ if (cc[k] > 0) arr.push({ci: parseInt(k, 10), n: cc[k]}); });
    arr.sort(function(a, b){ return a.ci - b.ci; });
    out.cast.push({id: c.id, name: c.name, count: c.count, chs: arr});
  });
  return out;
}
function buildStoryMd(book, model){
  var st = buildStory(book, model), en = LANG === 'en', L = [];
  if (en){
    L.push('# Story outline — ' + book.title, '');
    L.push('> Organised offline by Emendleaf 0.4. Assisted reading only. Chapter-by-chapter excerpts of who appears, relation clues and key lines (rule-based) — not a full summary, and clues may be missed. Please refer to the original text.', '');
    L.push('## Who appears where', '');
    if (!st.cast.length) L.push('(no characters recognised)');
    st.cast.forEach(function(c){
      L.push('- **' + c.name + '** — mentioned ' + c.count + ' time(s); chapters: ' + (c.chs.length ? c.chs.map(function(x){ return x.ci + 1; }).join(', ') : '—'));
    });
    L.push('', '## Chapter threads', '');
    st.chapters.forEach(function(sc){
      L.push('### ' + sc.title, '');
      if (sc.chars.length) L.push('- In this chapter: ' + sc.chars.map(function(x){ return '**' + x.name + '** ×' + x.n; }).join(', '));
      sc.facts.forEach(function(x){
        var f = x.fact, ev = f.ev && f.ev[0];
        L.push('- Relation clue: ' + f.sub + ' is ' + f.obj + '’s **' + relLabel(f.rel) + '**' + (ev ? ' — “' + ev.quote + '”' : ''));
      });
      if (sc.keys.length){ L.push('- Key lines:'); sc.keys.forEach(function(q){ L.push('  - “' + q + '”'); }); }
      L.push('');
    });
    L.push('', '---', '© 永远的兰兰 (Lanlan Eternal)');
    return L.join('\n');
  }
  L.push('# 《' + book.title + '》故事脉络', '');
  L.push('> 由 Emendleaf 0.4 离线整理，仅供辅助阅读。按章摘录出场人物、关系线索与关键句（离线规则抽取）——不是完整摘要，可能有遗漏，请以原文为准。', '');
  L.push('## 人物出场', '');
  if (!st.cast.length) L.push('（未识别到人物）');
  st.cast.forEach(function(c){
    L.push('- **' + c.name + '** — 出现 ' + c.count + ' 次；出场章节：' + (c.chs.length ? c.chs.map(function(x){ return x.ci + 1; }).join('、') : '—'));
  });
  L.push('', '## 分章脉络', '');
  st.chapters.forEach(function(sc){
    L.push('### ' + sc.title, '');
    if (sc.chars.length) L.push('- 出场：' + sc.chars.map(function(x){ return '**' + x.name + '** ×' + x.n; }).join('、'));
    sc.facts.forEach(function(x){
      var f = x.fact, ev = f.ev && f.ev[0];
      L.push('- 关系线索：' + f.sub + ' 是 ' + f.obj + ' 的 **' + f.rel + '**' + (ev ? ' ——「' + ev.quote + '」' : ''));
    });
    if (sc.keys.length){ L.push('- 关键句：'); sc.keys.forEach(function(q){ L.push('  - “' + q + '”'); }); }
    L.push('');
  });
  L.push('', '---', '© 永远的兰兰（Lanlan Eternal）');
  return L.join('\n');
}

/* ================= book records ================= */
var BOOK = null, MODEL = null, BASE_MODEL = null;
var cur = {ch: 0, page: 0, pages: 1, frac: 0, edit: null};
var PG = {pw: 720, gap: 52, cols: 1};
var FIND = [], GINFO = null, GCO = [], SIDE_OPEN = false, SIDE_TAB = 'toc';

function makeBook(title, author, format, chapters){
  return {id: uid('b'), title: title || T('未命名', 'Untitled'), author: author || '', format: format || 'txt', added: Date.now(), chapters: cloneChapters(chapters), orig: cloneChapters(chapters), modified: false, manual: {}, backupTs: null};
}
function demoRecord(){
  var D = window.__DEMO_BOOK__ || {title: '示例书', author: '', chapters: [{title:'正文', text:'（没有示例内容）'}]};
  var rec = makeBook(D.title, D.author || '', 'demo', D.chapters);
  rec.id = 'demo'; rec.added = 1734000000000;
  return rec;
}
async function seedDemo(){
  var rec = demoRecord(); await dbPut(rec); return rec;
}
function bookIsBig(book){ return !!(book && ((book.chapters || []).length > 120 || totalChars(book) > 200000)); }
function reanalyze(){
  GINFO = null; STORY_CACHE = null;
  if (!BOOK){ MODEL = null; BASE_MODEL = null; return; }
  if (!MODEL) MODEL = emptyModel();
  if (bookIsBig(BOOK)){ startAnalysis(BOOK, modelSig(BOOK)); return; }
  cancelAnalysis();
  BASE_MODEL = hydrateModel(analyzeBook(BOOK));
  MODEL = relApplyExtras(BASE_MODEL);
  cacheModelSoon();
}

/* ================= 0.11 书签 / 自动阅读 / 首页开关 / 笔记标签 ================= */
var BMARKS = [];
function bmSave(){ if (!BOOK) return; try{ auxPut('bm:' + BOOK.id, BMARKS).catch(function(){}); }catch(e){} }
function bmLoad(id){
  BMARKS = [];
  return auxGet('bm:' + id).then(function(a){
    if (Array.isArray(a)) BMARKS = a.filter(function(b){ return b && typeof b.ch === 'number'; });
  }).catch(function(){});
}
function bmById(id){ for (var i = 0; i < BMARKS.length; i++) if (BMARKS[i].id === id) return BMARKS[i]; return null; }
function bmExcerpt(ch, p){
  var lines = String((BOOK && BOOK.chapters[ch] && BOOK.chapters[ch].text) || '').split('\n');
  var t = String(p >= 0 ? (lines[p] || '') : '').replace(/\s+/g, ' ').trim();
  if (!t){ for (var i = 0; i < lines.length; i++){ var l = String(lines[i] || '').trim(); if (l){ t = l; break; } } }
  return trunc(t, 60);
}
function bmPageFirstPara(){
  if (!BOOK || S.mode !== 'paged') return -1;
  var box = $('#reader'); if (!box) return -1;
  var step = PG.pw + PG.gap, paras = $$('#reader .para[data-p]', box);
  if (!paras.length) return -1;
  var boxRect = box.getBoundingClientRect();
  var baseLeft = boxRect.left + (box.clientWidth - PG.pw) / 2;
  var best = -1, bestP = -1;
  for (var i = 0; i < paras.length; i++){
    var pr = parseInt(paras[i].getAttribute('data-p'), 10);
    var r = paras[i].getBoundingClientRect();
    var col = Math.round((r.left - baseLeft + cur.page * step) / step);
    if (col < 0) col = 0;
    var pg = PG.cols === 2 ? Math.floor(col / 2) : col;
    if (pg >= cur.page && (best < 0 || pg < best || (pg === best && (bestP < 0 || pr < bestP)))){ best = pg; bestP = pr; }
  }
  if (bestP < 0){ for (var k = 0; k < paras.length; k++){ var pk = parseInt(paras[k].getAttribute('data-p'), 10); if (pk > bestP) bestP = pk; } }
  return bestP;
}
function bmScrollPara(){
  if (!BOOK || S.mode !== 'scroll') return -1;
  var box = $('#reader'); if (!box) return -1;
  var top = box.scrollTop + 6, paras = $$('#reader .para[data-p]', box), last = -1;
  for (var i = 0; i < paras.length; i++){
    var pr = parseInt(paras[i].getAttribute('data-p'), 10);
    if (paras[i].offsetTop >= top - 1) return pr;
    last = pr;
  }
  return last;
}
function bmAtPos(){
  if (!BOOK) return null;
  for (var i = 0; i < BMARKS.length; i++){
    var b = BMARKS[i]; if (b.ch !== cur.ch || b.s >= 0) continue;
    var bm = b.mode || 'paged';
    if (S.mode === 'paged'){ if (bm !== 'scroll' && b.page === cur.page) return b; }
    else if (bm === 'scroll' && Math.abs((b.frac || 0) - (cur.frac || 0)) < 0.015) return b;
  }
  return null;
}
function bmAtSent(){
  if (!BOOK || !SENT) return null;
  for (var i = 0; i < BMARKS.length; i++){
    var b = BMARKS[i];
    if (b.ch === SENT.ch && b.p === SENT.p && b.s === SENT.s && b.e === SENT.e) return b;
  }
  return null;
}
function bmMake(o){
  var b = {id: uid('k'), ch: o.ch, mode: o.mode || S.mode, page: (typeof o.page === 'number' && o.page >= 0) ? o.page : 0, frac: (typeof o.frac === 'number' ? o.frac : 0), p: (typeof o.p === 'number' ? o.p : -1), s: (typeof o.s === 'number' ? o.s : -1), e: (typeof o.e === 'number' ? o.e : -1), text: o.text || '', ts: Date.now()};
  BMARKS.push(b); return b;
}
function bmRefreshUI(){
  updateBar();
  if (SENT) showSBar();
  if (SIDE_OPEN && SIDE_TAB === 'toc') renderTOC();
}
function bmToggleCurrent(){
  if (!BOOK) return null;
  var hit = bmAtPos();
  if (hit){ bmDel(hit.id); return null; }
  var p = (S.mode === 'paged') ? bmPageFirstPara() : bmScrollPara();
  var b = bmMake({ch: cur.ch, page: cur.page, frac: (cur.frac || 0), p: p, text: bmExcerpt(cur.ch, p)});
  bmSave(); bmRefreshUI();
  toast(T('已加书签：第 {1} 章 · {2}', 'Bookmarked: ch. {1} · {2}', cur.ch + 1, trunc(b.text || BOOK.chapters[cur.ch].title, 16)));
  return b;
}
function bmToggleSent(){
  if (!BOOK || !SENT) return null;
  var hit = bmAtSent();
  if (hit){ bmDel(hit.id); return null; }
  var b = bmMake({ch: SENT.ch, p: SENT.p, s: SENT.s, e: SENT.e, page: (SENT.ch === cur.ch ? cur.page : 0), frac: (SENT.ch === cur.ch ? (cur.frac || 0) : 0), text: trunc(SENT.text, 80)});
  bmSave(); bmRefreshUI();
  toast(T('已给这句加书签', 'Bookmarked this sentence.'));
  return b;
}
function bmDel(id){
  var b = bmById(id); if (!b) return;
  BMARKS = BMARKS.filter(function(x){ return x.id !== id; });
  bmSave(); bmRefreshUI();
  toast(T('已删除书签', 'Bookmark removed.'));
}
function bmPageOfPara(pIdx){
  if (!BOOK || S.mode !== 'paged') return -1;
  var box = $('#reader'), el = $('#reader .para[data-p="' + pIdx + '"]');
  if (!box || !el) return -1;
  var step = PG.pw + PG.gap, boxRect = box.getBoundingClientRect(), r = el.getBoundingClientRect();
  var baseLeft = boxRect.left + (box.clientWidth - PG.pw) / 2;
  var col = Math.round((r.left - baseLeft) / step);
  if (col < 0) col = 0;
  var pg = PG.cols === 2 ? Math.floor(col / 2) : col;
  return Math.max(0, Math.min(cur.pages - 1, pg));
}
function bmGo(id){
  var b = bmById(id); if (!b || !BOOK) return;
  hidePop(); closeDrops(); clearNameOn(); cancelTapTurn();
  if (window.innerWidth <= 820 && SIDE_OPEN) closeSide();
  autoStop(true);
  goChapter(b.ch);
  if (S.mode === 'paged'){
    var pg = -1;
    if (b.p >= 0) pg = bmPageOfPara(b.p);
    if (pg < 0) pg = Math.min(cur.pages - 1, Math.max(0, b.page || 0));
    cur.page = pg; applyPage(true); updateBar(); saveProgressSoon();
    if (b.p >= 0){ var el = $('#reader .para[data-p="' + b.p + '"]'); if (el){ el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash'); setTimeout(function(){ el.classList.remove('flash'); }, 1700); } }
  } else {
    if (b.p >= 0){ revealPara(b.p, true); }
    else { var box = $('#reader'); box.scrollTop = (b.frac || 0) * Math.max(0, box.scrollHeight - box.clientHeight); cur.frac = b.frac || 0; updateBar(); saveProgressSoon(); }
  }
  updateBar();
}

/* ---------- 自动阅读（可调速，翻页按页停、滚动平滑滚） ---------- */
var AUTO = { on: false, timer: 0, raf: 0, last: 0, acc: 0, step: false };
function autoSpeed(){ var v = parseInt(S.autoSpeed, 10); if (!(v >= 1)) v = 4; return Math.max(1, Math.min(10, v)); }
function autoPageSec(){ return Math.max(2.5, 25 - (autoSpeed() - 1) * 2.5); }
function autoPxPerSec(){ return 4 + autoSpeed() * 6; }
function autoNoteText(){
  var sec = Math.round(autoPageSec() * 10) / 10, px = autoPxPerSec();
  if (S.mode === 'paged') return T('速度 {1} / 10：翻页模式约每 {2} 秒翻一页（滚动模式约每秒 {3} 像素）。', 'Speed {1} / 10: about {2} s per page in paged mode (about {3} px/s in scroll mode).', autoSpeed(), sec, px);
  return T('速度 {1} / 10：滚动模式约每秒 {2} 像素（翻页模式约每 {3} 秒翻一页）。', 'Speed {1} / 10: about {2} px/s in scroll mode (about {3} s per page in paged mode).', autoSpeed(), px, sec);
}
function syncAutoUI(){
  var on = !!AUTO.on;
  var b1 = $('#autoToggle');
  if (b1){ b1.textContent = on ? '⏸' : '▶'; b1.classList.toggle('on', on); b1.title = on ? T('暂停自动阅读', 'Pause auto-read') : T('开始自动阅读', 'Start auto-read'); b1.setAttribute('aria-label', b1.title); }
  var b2 = $('#autoBtn2');
  if (b2){ b2.textContent = on ? '⏸ ' + T('暂停', 'Pause') : '▶ ' + T('自动', 'Auto'); b2.classList.toggle('primary', on); }
  var sv = $('#autoVal'); if (sv) sv.textContent = String(autoSpeed());
  var nt = $('#autoNote'); if (nt) nt.textContent = autoNoteText();
}
function autoStop(silent){
  if (!AUTO.on && !AUTO.timer && !AUTO.raf) return;
  AUTO.on = false;
  if (AUTO.timer){ clearTimeout(AUTO.timer); AUTO.timer = 0; }
  if (AUTO.raf){ try{ cancelAnimationFrame(AUTO.raf); }catch(e){} AUTO.raf = 0; }
  syncAutoUI();
  if (!silent && BOOK) toast(T('自动阅读已暂停', 'Auto-read paused.'));
}
function autoSchedulePage(){
  if (AUTO.timer){ clearTimeout(AUTO.timer); AUTO.timer = 0; }
  if (!AUTO.on || !BOOK || S.mode !== 'paged') return;
  AUTO.timer = setTimeout(function(){
    AUTO.timer = 0;
    if (!AUTO.on || !BOOK || S.mode !== 'paged') return;
    var last = (cur.ch >= BOOK.chapters.length - 1) && (cur.page >= cur.pages - 1);
    if (last){ autoStop(true); toast(T('已经到全书末尾，自动阅读已停', 'Reached the end of the book; auto-read stopped.')); return; }
    AUTO.step = true;
    try{ nextPg(); } catch(e){} finally { AUTO.step = false; }
    if (AUTO.on) autoSchedulePage();
  }, Math.round(autoPageSec() * 1000));
}
function autoScrollTick(ts){
  if (!AUTO.on || !BOOK || S.mode !== 'scroll'){ AUTO.raf = 0; return; }
  var box = $('#reader');
  if (!box){ AUTO.raf = 0; return; }
  var now = (typeof ts === 'number') ? ts : ((window.performance && performance.now) ? performance.now() : Date.now());
  if (!AUTO.last) AUTO.last = now;
  var dt = Math.min(0.25, Math.max(0, (now - AUTO.last) / 1000));
  AUTO.last = now;
  AUTO.acc += autoPxPerSec() * dt;
  var move = Math.floor(AUTO.acc);
  if (move > 0){
    AUTO.acc -= move;
    var max = Math.max(0, box.scrollHeight - box.clientHeight);
    if (box.scrollTop + move >= max - 1){
      box.scrollTop = max;
      if (cur.ch < BOOK.chapters.length - 1){
        AUTO.acc = 0; AUTO.step = true;
        try{ goChapter(cur.ch + 1); } catch(e){} finally { AUTO.step = false; }
        if (AUTO.on){ AUTO.last = 0; AUTO.raf = requestAnimationFrame(autoScrollTick); }
        return;
      }
      autoStop(true);
      toast(T('已经到全书末尾，自动阅读已停', 'Reached the end of the book; auto-read stopped.'));
      return;
    }
    box.scrollTop += move;
  }
  AUTO.raf = requestAnimationFrame(autoScrollTick);
}
function autoStart(silent){
  if (!BOOK){ toast(T('先打开一本书', 'Open a book first.')); return; }
  if (TTS.on) ttsStop(true);
  closeDrops(); hidePop(); clearNameOn();
  if (S.mode === 'paged' && cur.ch >= BOOK.chapters.length - 1 && cur.page >= cur.pages - 1){ toast(T('已经是最后一页了', 'Already on the last page.')); return; }
  if (AUTO.on){ if (S.mode === 'paged') autoSchedulePage(); return; }
  AUTO.on = true; AUTO.acc = 0; AUTO.last = 0;
  syncAutoUI();
  if (!silent) toast(T('自动阅读已开始（{1} / 10 档，可在「排版」里调速）', 'Auto-read started (speed {1} / 10; adjust it in Layout).', autoSpeed()));
  if (S.mode === 'paged') autoSchedulePage(); else { AUTO.raf = requestAnimationFrame(autoScrollTick); }
}
function autoToggle(){ if (AUTO.on) autoStop(); else autoStart(); }
function autoStepSpeed(delta){
  S.autoSpeed = Math.max(1, Math.min(10, autoSpeed() + delta));
  saveSettings(); syncAutoUI();
  if (AUTO.on && S.mode === 'paged') autoSchedulePage();
  toast(T('自动阅读速度：{1} / 10', 'Auto-read speed: {1} / 10', autoSpeed()), 1400);
}

/* ---------- 顶栏快捷开关：主题 / 语言 / 沉浸阅读 ---------- */
var IMM = false;
function syncTopUI(){
  var th = $('#topTheme'); if (th) th.classList.toggle('dark', themeFam(S.theme) === 'dark');
  var im = $('#topImm'); if (im) im.classList.toggle('on', !!IMM);
  syncLangBtn();
}
function syncLangBtn(){
  var b = $('#topLang'); if (!b) return;
  var en = (S.lang === 'en');
  var lab = b.querySelector('.lg-ico') || b;
  lab.textContent = en ? '中文' : 'EN';
  var ttl = en ? 'Switch to Chinese' : '切换到 English';
  b.setAttribute('title', ttl); b.setAttribute('aria-label', ttl);
}
function setImmersive(on){
  if (on && !BOOK){ toast(T('先打开一本书', 'Open a book first.')); return; }
  IMM = !!on;
  document.documentElement.classList.toggle('immersive', IMM);
  var ex = $('#immExit'); if (ex) ex.classList.toggle('hidden', !IMM);
  if (IMM){ closeDrops(); hidePop(); }
  syncTopUI();
  if (BOOK){
    setTimeout(function(){
      if (S.mode === 'paged'){ try{ pgReset(true); }catch(e){} }
      else { try{ updateBar(); }catch(e){} }
    }, 70);
  }
}
function toggleImmersive(){ setImmersive(!IMM); }

/* ---------- 朗读（系统自带语音，本机发声，不联网） ---------- */
var TTS = { on:false, paused:false, gen:0, ch:-1, p:0, si:0, sents:[], sentsP:-1, utter:null, step:false };
function ttsSupported(){ try{ return !!(window.speechSynthesis && window.SpeechSynthesisUtterance); }catch(e){ return false; } }
function ttsVoices(){ try{ return window.speechSynthesis.getVoices() || []; }catch(e){ return []; } }
function ttsLangOf(text){ return /[\u3400-\u9fff]/.test(String(text || '')) ? 'zh' : 'en'; }
function ttsPickVoice(text){
  var vs = ttsVoices(); if (!vs.length) return null;
  var lang = ttsLangOf(text);
  var want = S.ttsVoice || '';
  if (want){
    for (var i = 0; i < vs.length; i++){
      if ((vs[i].voiceURI || vs[i].name) === want){
        var vl = String(vs[i].lang || '').toLowerCase();
        if (lang === 'zh' ? /^zh|cmn|yue/.test(vl) : /^en/.test(vl)) return vs[i];
      }
    }
  }
  var pref = lang === 'zh' ? /^(zh|cmn|yue)/i : /^en/i;
  var cands = vs.filter(function(v){ return pref.test(String(v.lang || '')); });
  if (!cands.length) return vs[0];
  for (var j = 0; j < cands.length; j++){ if (cands[j]['default']) return cands[j]; }
  return cands[0];
}
function ttsSents(text){
  var out = [], cur = '';
  var s = String(text || '').replace(/\s+/g, ' ').trim();
  if (!s) return out;
  var TERM = '。！？!?；;…';
  var CLOSE = '”’"\'」』）)》';
  for (var i = 0; i < s.length; i++){
    var ch = s.charAt(i);
    cur += ch;
    var end = TERM.indexOf(ch) >= 0;
    if (!end && ch === '.'){
      var nx0 = s.charAt(i + 1);
      end = (!nx0 || nx0 === ' ' || CLOSE.indexOf(nx0) >= 0);
      if (/[0-9]/.test(s.charAt(i - 1)) && /[0-9]/.test(nx0)) end = false;
    }
    if (end){
      while (i + 1 < s.length){
        var n1 = s.charAt(i + 1);
        if (CLOSE.indexOf(n1) >= 0 || n1 === '…' || (n1 === '。' && ch === '…')){ cur += s.charAt(++i); continue; }
        break;
      }
      out.push(cur); cur = '';
    }
  }
  if (cur.trim()) out.push(cur);
  var res = [];
  out.forEach(function(x){
    x = String(x || '').trim(); if (!x) return;
    while (x.length > 120){
      var cut = -1, j;
      for (j = 70; j < Math.min(x.length - 1, 130); j++){
        var c = x.charAt(j);
        if (c === '，' || c === ',' || c === '、' || c === '：' || c === ':' || c === ' '){ cut = j + 1; break; }
      }
      if (cut < 0) cut = 120;
      res.push(x.slice(0, cut).trim()); x = x.slice(cut).trim();
    }
    if (x) res.push(x);
  });
  return res;
}
function ttsSentIdxOf(para, sentText){
  var arr = ttsSents(para || '');
  if (!arr.length) return 0;
  var probe = String(sentText || '').replace(/\s+/g, ' ').trim();
  if (!probe) return 0;
  var p16 = probe.slice(0, 16);
  for (var i = 0; i < arr.length; i++){
    if (arr[i] === probe || arr[i].indexOf(p16) >= 0 || probe.indexOf(arr[i].slice(0, 16)) >= 0) return i;
  }
  return 0;
}
function clearSelNow(){
  try{ var s = window.getSelection(); if (s && s.removeAllRanges) s.removeAllRanges(); }catch(e){}
}
function hasSelNow(){
  try{ return !!(window.getSelection && String(window.getSelection()).length); }catch(e){ return false; }
}
function ttsSyncUI(){
  var b = $('#ttsToggle');
  if (b){
    var on = !!TTS.on, lab;
    if (!on) lab = T('朗读', 'Read');
    else if (TTS.paused) lab = T('继续', 'Resume');
    else lab = T('暂停', 'Pause');
    b.textContent = (on && !TTS.paused ? '⏸ ' : '▶ ') + lab;
    b.classList.toggle('on', on);
    b.title = on ? (TTS.paused ? T('点一下继续朗读', 'Click to resume reading aloud') : T('点一下暂停朗读', 'Click to pause reading aloud')) : T('从这一页开始朗读（系统自带语音，离线）', 'Read aloud from this page (system voice, offline)');
    b.setAttribute('aria-label', b.title);
  }
  var s = $('#ttsStop'); if (s) s.classList.toggle('hidden', !TTS.on);
  var tb = $('#topTts'); if (tb) tb.classList.toggle('on', !!TTS.on);
}
function ttsWithVoices(cb){
  if (!ttsSupported()){ cb(false); return; }
  if (ttsVoices().length){ cb(true); return; }
  var fin = false, n = 0;
  var tryNow = function(){
    if (fin) return;
    if (ttsVoices().length){ fin = true; cb(true); return; }
    if (++n >= 12){ fin = true; cb(false); }
  };
  try{ window.speechSynthesis.addEventListener('voiceschanged', tryNow); }catch(e){}
  var iv = setInterval(function(){
    tryNow();
    if (fin){ clearInterval(iv); try{ window.speechSynthesis.removeEventListener('voiceschanged', tryNow); }catch(e){} }
  }, 250);
}
function ttsStartPara(){
  if (!BOOK) return 0;
  var p = bmPageFirstPara();
  if (p >= 0) return p;
  var box = $('#reader'); if (!box) return 0;
  var ps = $$('#reader .para[data-p]', box);
  if (!ps.length) return 0;
  if (S.mode !== 'paged'){
    var top = box.getBoundingClientRect().top + 4;
    for (var i = 0; i < ps.length; i++){ if (ps[i].getBoundingClientRect().bottom > top) return parseInt(ps[i].getAttribute('data-p'), 10); }
  }
  return 0;
}
function ttsShowPara(p){
  $$('#reader .para.tts-on').forEach(function(x){ x.classList.remove('tts-on'); });
  var el = $('#reader .para[data-p="' + p + '"]');
  if (!el) return;
  el.classList.add('tts-on');
  if (S.mode === 'paged'){ try{ revealPara(p, false); }catch(e){} return; }
  var box = $('#reader'); if (!box) return;
  var r = el.getBoundingClientRect(), br = box.getBoundingClientRect();
  if (r.top < br.top + 8 || r.bottom > br.bottom - 16){
    box.scrollTop += (r.top - br.top) - Math.max(24, box.clientHeight * 0.26);
  }
}
function ttsPump(){
  if (!TTS.on || TTS.paused) return;
  if (!BOOK || !ttsSupported()){ ttsStop(true); return; }
  var paras = String(BOOK.chapters[TTS.ch].text || '').split('\n');
  for (;;){
    while (TTS.p < paras.length && !String(paras[TTS.p] || '').trim()){ TTS.p++; TTS.si = 0; TTS.sents = []; TTS.sentsP = -1; }
    if (TTS.p < paras.length) break;
    if (TTS.ch < BOOK.chapters.length - 1){
      var nxt = TTS.ch + 1;
      TTS.step = true;
      try{ goChapter(nxt); } catch(e){} finally { TTS.step = false; }
      if (!TTS.on || TTS.paused) return;
      if (cur.ch !== nxt){ ttsStop(true); return; }
      TTS.ch = nxt; TTS.p = 0; TTS.si = 0; TTS.sents = []; TTS.sentsP = -1;
      paras = String(BOOK.chapters[TTS.ch].text || '').split('\n');
      continue;
    }
    toast(T('已读到全书末尾', 'Reached the end of the book.'), 1800);
    ttsStop(true);
    return;
  }
  if (TTS.sentsP !== TTS.p){ TTS.sents = ttsSents(paras[TTS.p]); TTS.sentsP = TTS.p; TTS.si = 0; }
  if (TTS.si >= TTS.sents.length){ TTS.p++; TTS.si = 0; TTS.sents = []; TTS.sentsP = -1; return ttsPump(); }
  var text = TTS.sents[TTS.si];
  if (!text) return ttsPump();
  ttsShowPara(TTS.p);
  var gen = TTS.gen;
  if (vttsUse()){ vttsSpeak(text, gen, TTS.p, TTS.si); return; }
  var u = new SpeechSynthesisUtterance(text);
  var v = ttsPickVoice(text);
  if (v){ u.voice = v; u.lang = v.lang || (ttsLangOf(text) === 'zh' ? 'zh-CN' : 'en-US'); }
  else u.lang = ttsLangOf(text) === 'zh' ? 'zh-CN' : 'en-US';
  var rate = parseFloat(S.ttsRate); if (!(rate >= 0.5 && rate <= 2)) rate = 1;
  u.rate = rate;
  u.onend = function(){
    if (gen !== TTS.gen || !TTS.on || TTS.paused) return;
    TTS.si++;
    ttsPump();
  };
  u.onerror = function(ev){
    if (gen !== TTS.gen || !TTS.on || TTS.paused) return;
    var er = (ev && ev.error) || 'error';
    if (er === 'interrupted' || er === 'canceled') return;
    TTS.on = false; TTS.gen++;
    $$('#reader .para.tts-on').forEach(function(x){ x.classList.remove('tts-on'); });
    ttsSyncUI();
    toast(T('朗读被系统拦住了（{1}），再点一次「朗读」试试', 'The system stopped speech ({1}); press Read again to retry.', er), 3600);
  };
  TTS.utter = u;
  try{ window.speechSynthesis.speak(u); }
  catch(e){
    TTS.on = false; TTS.gen++; ttsSyncUI();
    toast(T('朗读启动失败：{1}', 'Could not start reading aloud: {1}', e.message));
  }
}
function ttsStart(paraIdx, sentIdx){
  if (!BOOK){ toast(T('先打开一本书', 'Open a book first.')); return; }
  if (!vttsUse() && !ttsSupported()){ toast(T('这台设备没有系统朗读功能，暂时读不了。', 'This device has no system speech synthesis, so reading aloud is unavailable.'), 2800); return; }
  ttsStop(true);
  var startP = (typeof paraIdx === 'number') ? paraIdx : ttsStartPara();
  if (!(startP >= 0)) startP = 0;
  var paras = String(BOOK.chapters[cur.ch].text || '').split('\n');
  if (startP >= paras.length) startP = Math.max(0, paras.length - 1);
  TTS.on = true; TTS.paused = false; TTS.gen++; TTS.ch = cur.ch; TTS.p = startP; TTS.si = 0; TTS.sents = []; TTS.sentsP = -1;
  if (typeof sentIdx === 'number' && sentIdx > 0){
    TTS.sents = ttsSents(paras[startP] || ''); TTS.sentsP = startP;
    TTS.si = Math.min(sentIdx, Math.max(0, TTS.sents.length - 1));
  }
  if (AUTO.on) autoStop(true);
  closeDrops(); hidePop(); clearNameOn(); cancelTapTurn(); hideSelBar();
  ttsSyncUI();
  if (vttsUse()){ try{ vpSend('stop'); }catch(e){} ttsPump(); return; }
  ttsWithVoices(function(ok){
    if (!TTS.on) return;
    if (!ok){
      toast(T('没有找到可用的系统语音。请检查系统里有没有安装语音包（Windows：设置 → 时间和语言 → 语音）。', 'No system voice is available. Check that a speech voice is installed on this device.'), 4200);
      ttsStop(true); return;
    }
    ttsPump();
  });
}
function ttsToggle(){
  if (!BOOK){ toast(T('先打开一本书', 'Open a book first.')); return; }
  if (!TTS.on){ ttsStart(); return; }
  if (TTS.paused){
    TTS.paused = false; TTS.gen++;
    ttsSyncUI();
    if (vttsUse()){ ttsPump(); return; }
    ttsWithVoices(function(ok){
      if (!TTS.on || TTS.paused) return;
      if (!ok){ toast(T('没有找到可用的系统语音', 'No system voice is available.'), 2600); ttsStop(true); return; }
      ttsPump();
    });
  } else {
    TTS.paused = true; TTS.gen++;
    try{ window.speechSynthesis.cancel(); }catch(e){}
    TTS.utter = null;
    vttsStop();
    ttsSyncUI();
  }
}
function ttsStop(silent){
  if (!TTS.on && !TTS.utter) return;
  TTS.on = false; TTS.paused = false; TTS.gen++;
  try{ if (window.speechSynthesis) window.speechSynthesis.cancel(); }catch(e){}
  TTS.utter = null;
  vttsStop();
  $$('#reader .para.tts-on').forEach(function(x){ x.classList.remove('tts-on'); });
  ttsSyncUI();
  if (!silent) toast(T('已停止朗读', 'Stopped reading aloud.'), 1400);
}
function ttsVoiceNote(n){
  var nt = $('#ttsNote'); if (!nt) return;
  if (!ttsSupported()){ nt.textContent = T('这台设备 / 浏览器没有系统朗读功能。', 'This device or browser has no system speech synthesis.'); return; }
  if (!n){ nt.textContent = T('还没有读到系统语音（稍等片刻，或检查系统是否装了语音包）。', 'No system voice found yet (wait a moment, or check that a speech voice is installed).'); return; }
  nt.textContent = T('朗读用系统自带语音，离线、不联网；音色取决于系统里装了哪些语音（当前读到 {1} 个）。', 'Reading aloud uses the system voices, offline; the list depends on voices installed here ({1} found).', n);
}
function ttsVoicesInit(){
  if (!ttsSupported()){ ttsVoiceNote(0); return; }
  var fill = function(){
    var sel = $('#ttsVoiceSel'); if (!sel) return;
    var vs = ttsVoices();
    var cur = S.ttsVoice || '';
    var h = '<option value="">' + escHtml(T('自动（按文字语种）', 'Auto (by text language)')) + '</option>';
    vs.forEach(function(v){
      var id = v.voiceURI || v.name || '';
      h += '<option value="' + escAttr(id) + '">' + escHtml(String(v.name || id) + ' · ' + String(v.lang || '')) + '</option>';
    });
    var found = false;
    for (var i = 0; i < vs.length; i++){ if ((vs[i].voiceURI || vs[i].name || '') === cur) found = true; }
    if (!found) cur = '';
    sel.innerHTML = h;
    try{ sel.value = cur; }catch(e){}
    ttsVoiceNote(vs.length);
  };
  fill();
  try{ if (ttsVoicesInit._fill) window.speechSynthesis.removeEventListener('voiceschanged', ttsVoicesInit._fill); }catch(e){}
  ttsVoicesInit._fill = fill;
  try{ window.speechSynthesis.addEventListener('voiceschanged', fill); }catch(e){}
  setTimeout(fill, 400);
  setTimeout(fill, 1500);
}

/* ---------- 0.17 角色声线（半内置声线包，Windows 桌面版） ----------
   安装包不带声线模型；在「朗读设置」（底栏 ▶ 朗读旁的小齿轮，或 更多 → 朗读设置）
   里按需下载声线包（现为三包：高保真 24 kHz / 温润 44 kHz / 自然 16 kHz）：校验 sha256 后解到
  本机数据目录 voices/<包名>，之后由桌面壳在
   这台设备上合成语音、把 WAV 交给页面播放——不联网、不上传。网页版与安卓版仍用
   系统语音。几个声线包可任选、可删除，同时只启用一个。 */
var VP_PACKS = [
  { id: 'kokoro24hq', nm: ['高保真 · 24 kHz', 'Hi-fi · 24 kHz'], short: ['高保真 24 kHz', 'Hi-fi 24 kHz'],
    desc: ['同样的旁白 + 12 种角色声线，中英混读，改用未压缩的原版模型，吐字更清楚，合成反而更快（实测每句 0.7–3 秒）。', 'The same narrator + 12 character voices, Chinese and English, with the uncompressed original model: clearer diction and, in our tests, faster (0.7–3 s per sentence).'],
    bytes: 309035656, voices: 12, multi: true, mb: '' },
  { id: 'melo44', nm: ['温润 · 44 kHz', 'Warm · 44 kHz'], short: ['温润 44 kHz', 'Warm 44 kHz'],
    desc: ['中英混读的柔和女声，44.1 kHz 采样率最高；旁白与对白同一声线，不分角色。', 'A soft voice for mixed Chinese and English at the highest sample rate (44.1 kHz); one voice for everything.'],
    bytes: 164483519, voices: 0, multi: false, mb: '' },
  { id: 'matcha16', nm: ['自然 · 16 kHz', 'Natural · 16 kHz'], short: ['自然 16 kHz', 'Natural 16 kHz'],
    desc: ['中英混读的轻快女声，速度最快（实测每句 0.1–0.3 秒）；采样率 16 kHz，是三包里最低的；旁白与对白同一声线，不分角色。', 'A brisk voice for mixed Chinese and English and the fastest of the packs (0.1–0.3 s per sentence in our tests); its 16 kHz sample rate is the lowest of the three; one voice for everything.'],
    bytes: 122025908, voices: 0, multi: false, mb: '' }
];
var VP_POOLS = { kokoro24hq: [1,2,3,4,5,6,7,8,9,10,11,12] };
var VP = { inited: false, runtime: false, ready: false, loading: false, loadingPack: '', active: '', packs: {}, dl: null, err: '', seq: 0, cur: 0, audio: null, url: '' };
var VP_PACK = VP_PACKS[0];
var VP_NARR = 0;
function vpPack(id){ for (var i = 0; i < VP_PACKS.length; i++){ if (VP_PACKS[i].id === id) return VP_PACKS[i]; } return null; }
function vpPackBytes(id){ var p = vpPack(id); var s = (VP.packs[id] && VP.packs[id].bytes) || 0; return (p && p.bytes) || s || 0; }
function vpPackName(id, short){ var p = vpPack(id); if (!p) return id || ''; return short ? T(p.short[0], p.short[1]) : T(p.nm[0], p.nm[1]); }
function vpPackDesc(id){ var p = vpPack(id); return p ? T(p.desc[0], p.desc[1]) : ''; }
function vpPackMB(id){ var p = vpPack(id); return (p && p.mb) || lxFmtBytes(vpPackBytes(id)); }
function vpPoolNow(){ var id = VP.active || S.ttsPack || ''; return VP_POOLS[id] || []; }
function vpPacksEnsure(id){ if (!VP.packs[id]) VP.packs[id] = { downloaded: false, part: 0, bytes: 0 }; return VP.packs[id]; }
function vpPackDownloaded(id){ return !!(id && VP.packs[id] && VP.packs[id].downloaded); }
function vpPackPart(id){ return (id && VP.packs[id] && Number(VP.packs[id].part)) || 0; }
var VP_CAST = { bid: '', p: -1, map: {}, next: 0, last: '' };
var VP_STOP_NAMES = { '他':1, '她':1, '它':1, '我':1, '你':1, '您':1, '他们':1, '她们':1, '我们':1, '你们':1, '大家':1, '众人':1, '有人':1, '两人':1, '二人':1, '几人':1, '那人':1, '此人':1, '对方':1, '自己':1, '别人':1, '听见':1, '只见':1 };

function vpBridge(){ try{ return !!(window.chrome && window.chrome.webview && window.chrome.webview.postMessage && window.chrome.webview.addEventListener); }catch(e){ return false; } }
function vpSend(act, extra){
  if (!vpBridge()) return false;
  var o = { el: 'voice', act: act };
  if (extra) for (var k in extra) o[k] = extra[k];
  try{ window.chrome.webview.postMessage(JSON.stringify(o)); return true; }catch(e){ return false; }
}
function vpBind(){
  if (VP.bound) return;
  VP.bound = true;
  try{
    window.chrome.webview.addEventListener('message', function(ev){
      var d = ev && ev.data;
      if (typeof d === 'string'){ try{ d = JSON.parse(d); }catch(e){ return; } }
      if (d && d.el === 'voice') vpOnMsg(d);
    });
  }catch(e){}
  vpSend('status');
}
function vpInit(){
  if (VP.inited) return;
  VP.inited = true;
  vpMount();
  if (vpBridge()){ vpBind(); return; }
  vpRefreshUI();
  /* 安卓壳在页面加载完之后才注入声线桥（window.chrome.webview），等它出现就接上 */
  var tries = 0;
  var vtm = setInterval(function(){
    tries += 1;
    if (vpBridge()){ clearInterval(vtm); vpBind(); vpRefreshUI(); }
    else if (tries >= 120) clearInterval(vtm);
  }, 250);
}
function vpOnMsg(d){
  var act = String(d.act || '');
  if (act === 'status'){
    var i = d.info || {};
    VP.runtime = !!i.runtime; VP.ready = !!i.ok; VP.loading = !!i.loading;
    VP.active = String(i.pack || '');
    VP.loadingPack = VP.loading ? VP.active : '';
    VP.packs = {};
    var pk = i.packs || {};
    for (var id in pk){
      if (!pk.hasOwnProperty(id)) continue;
      VP.packs[id] = { downloaded: !!pk[id].downloaded, part: Number(pk[id].part) || 0, bytes: Number(pk[id].bytes) || 0 };
    }
    VP.dl = null;
    if (i.dl && i.dl.phase && i.dl.pack) VP.dl = { pack: String(i.dl.pack), phase: i.dl.phase, got: i.dl.got || 0, total: i.dl.total || 0, pct: i.dl.pct || 0, speed: i.dl.speed || 0 };
    if (S.ttsEngine === 'voice' && !VP.ready && !VP.loading && VP.runtime && vpPack(S.ttsPack) && vpPackDownloaded(S.ttsPack)) vpUse(S.ttsPack);
    vpRefreshUI();
  } else if (act === 'progress'){
    var pid = String(d.pack || '');
    VP.dl = { pack: pid, phase: d.phase || 'download', got: d.got || 0, total: d.total || 0, pct: d.pct || 0, speed: d.speed || 0 };
    if (d.phase === 'download' && pid){ var st = vpPacksEnsure(pid); st.part = d.got || 0; st.bytes = d.total || st.bytes; }
    vpRefreshUI();
  } else if (act === 'downloaded'){
    var dp = String(d.pack || (VP.dl && VP.dl.pack) || '');
    VP.dl = null;
    if (d.ok){
      var st2 = vpPacksEnsure(dp); st2.downloaded = true; st2.part = vpPackBytes(dp);
      toast(T('声线包已下载好，正在载入…', 'Voice pack downloaded; loading it…'), 2600);
      vpUse(dp);
    } else {
      VP.err = String(d.msg || '');
      toast(T('声线包下载没成功：{1}', 'Voice pack download failed: {1}', VP.err), 4200);
      vpRefreshUI();
    }
  } else if (act === 'cancelled'){
    VP.dl = null;
    toast(T('已取消下载，已下的部分会保留，下次接着下。', 'Download cancelled; the part already fetched is kept for next time.'), 2600);
    vpRefreshUI();
  } else if (act === 'loading'){
    VP.loading = true; VP.err = '';
    VP.loadingPack = String(d.pack || S.ttsPack || '');
    vpRefreshUI();
  } else if (act === 'ready'){
    VP.loading = false; VP.ready = true;
    var rp = String(d.pack || S.ttsPack || '');
    if (vpPack(rp)){ VP.active = rp; S.ttsPack = rp; var st3 = vpPacksEnsure(rp); st3.downloaded = true; }
    S.ttsEngine = 'voice'; VP_CAST = { bid: '', p: -1, map: {}, next: 0, last: '' }; saveSettings();
    vpRefreshUI();
    toast(T('已启用「{1}」声线包。', 'Voice pack “{1}” is on.', vpPackName(rp, true)), 2600);
  } else if (act === 'error'){
    VP.loading = false;
    VP.err = String(d.msg || '');
    if (S.ttsEngine === 'voice' && !VP.ready){ S.ttsEngine = 'sys'; saveSettings(); }
    vpRefreshUI();
    toast(T('角色声线载入失败：{1}', 'Could not load the voice pack: {1}', VP.err), 3600);
  } else if (act === 'audio'){
    vttsOnAudio(d);
  }
}
function vpUse(pid){
  if (!vpBridge()) return;
  pid = pid || S.ttsPack || (VP_PACKS[0] && VP_PACKS[0].id);
  if (!vpPack(pid)) return;
  if (!vpPackDownloaded(pid)){ vpDownload(pid); return; }
  if (TTS.on) ttsStop(true);
  VP.loading = true; VP.loadingPack = pid; VP.err = '';
  vpRefreshUI();
  vpSend('use', { pack: pid });
}
function vpDownload(pid){
  if (!vpBridge() || VP.dl) return;
  pid = pid || S.ttsPack || (VP_PACKS[0] && VP_PACKS[0].id);
  if (!vpPack(pid)) return;
  var tot = vpPackBytes(pid), part = vpPackPart(pid);
  VP.err = '';
  VP.dl = { pack: pid, phase: 'download', got: part, total: tot, pct: tot ? 100 * part / tot : 0, speed: 0 };
  vpRefreshUI();
  if (!vpSend('download', { pack: pid })){ VP.dl = null; vpRefreshUI(); }
}
function vpCancel(){ if (VP.dl && VP.dl.pack) vpSend('cancel', { pack: VP.dl.pack }); }
function vpSel(eng){
  if (eng === 'voice'){
    if (S.ttsEngine === 'voice' && VP.ready) return;
    if (VP.loading) return;
    var pid = (S.ttsPack && vpPack(S.ttsPack)) ? S.ttsPack : '';
    if (!pid || (!vpPackDownloaded(pid) && VP.active && vpPackDownloaded(VP.active))) pid = VP.active || pid;
    if (!pid) pid = VP_PACKS[0] && VP_PACKS[0].id;
    if (!VP.runtime || !vpPack(pid)) return;
    if (vpPackDownloaded(pid)) vpUse(pid); else vpDownload(pid);
    return;
  }
  if (TTS.on) ttsStop(true);
  S.ttsEngine = 'sys'; saveSettings(); vpRefreshUI();
}
function vpOff(){
  if (TTS.on) ttsStop(true);
  S.ttsEngine = 'sys'; saveSettings();
  vpSend('unload');
  VP.ready = false; VP.loading = false; VP.active = ''; VP.loadingPack = '';
  vpRefreshUI();
  toast(T('已切回系统语音。声线包还留在本机，随时可以再启用。', 'Back to system voices. Voice packs stay on this device and can be enabled again any time.'), 2600);
}
function vpDelete(pid){
  pid = pid || S.ttsPack || VP.active;
  if (!pid || !vpPack(pid)) return;
  openConfirm(T('删除「{1}」声线包？', 'Delete the “{1}” voice pack?', vpPackName(pid, true)),
    T('会删掉本机数据目录 voices/{1} 里的声线模型文件；要用时再下载一次即可。', 'This removes the voice model files in voices/{1} on this device; you can download them again whenever you need them.', pid),
    T('删除', 'Delete'), function(){
      var was = (pid === VP.active) || (S.ttsPack === pid && VP.ready);
      if (was && TTS.on) ttsStop(true);
      if (was){ VP.ready = false; VP.loading = false; S.ttsEngine = 'sys'; saveSettings(); }
      if (S.ttsPack === pid) S.ttsPack = '';
      if (VP.active === pid) VP.active = '';
      if (VP.dl && VP.dl.pack === pid) VP.dl = null;
      VP.packs[pid] = { downloaded: false, part: 0, bytes: 0 };
      vpSend('delete', { pack: pid });
      vpRefreshUI();
    });
}
function vpMount(){
  var nt = $('#ttsNote');
  if (!nt || $('#vpBox')) return;
  var box = document.createElement('div');
  box.id = 'vpBox';
  box.className = 'vp-box';
  nt.parentNode.insertBefore(box, nt);
  vpRefreshUI();
}
function vpRefreshUI(){
  var box = $('#vpBox');
  if (box) box.innerHTML = vpInnerHTML();
  var voiceOn = S.ttsEngine === 'voice' && VP.ready;
  var nt = $('#ttsNote');
  if (nt) nt.style.display = voiceOn ? 'none' : '';
  var sr = $('#ttsSysRow');
  if (sr) sr.style.display = voiceOn ? 'none' : '';
  $$('#ttsEngineSeg button').forEach(function(b){
    var v = b.getAttribute('data-v');
    b.classList.toggle('on', v === 'voice' ? voiceOn : !voiceOn);
  });
  var cb = $('#ttsCfgBtn');
  if (cb) cb.classList.toggle('on', voiceOn);
}
function vpPackCard(p){
  var id = p.id, st = VP.packs[id] || { downloaded: false, part: 0, bytes: p.bytes || 0 };
  var on = VP.ready && VP.active === id;
  var loading = VP.loading && (VP.loadingPack === id || (!VP.loadingPack && S.ttsPack === id));
  var dl = (VP.dl && VP.dl.pack === id) ? VP.dl : null;
  var otherDl = !!(VP.dl && !dl);
  var bytes = vpPackBytes(id), part = st.part || 0;
  var dis = (otherDl || VP.loading) ? ' disabled' : '';
  var h = '<div class="vp-card' + (on ? ' on' : '') + '" data-pack="' + escAttr(id) + '">';
  h += '<div class="vp-card-h"><span class="vp-card-nm">' + escHtml(vpPackName(id)) + '</span>'
     + '<span class="vp-card-tag">' + escHtml(p.multi ? T('旁白 + {1} 种角色声线', 'narrator + {1} character voices', p.voices) : T('单人声线', 'single voice')) + '</span>'
     + '<span class="vp-card-sz">' + escHtml(vpPackMB(id)) + '</span></div>';
  h += '<div class="vp-card-desc">' + escHtml(vpPackDesc(id)) + '</div>';
  if (dl){
    var d = dl, pct = Math.max(0, Math.min(100, Number(d.pct) || 0));
    var spdTxt = d.speed >= 1048576 ? ((d.speed / 1048576).toFixed(2) + ' MB/s')
      : d.speed > 0 ? (Math.max(1, Math.round(d.speed / 1024)) + ' KB/s') : '';
    var ph = d.phase === 'probe' ? T('正在探测下载源（挑最快的）…', 'Probing the download sources (fastest first)…')
      : d.phase === 'verify' ? T('正在校验下载的文件…', 'Verifying the download…')
      : d.phase === 'unpack' ? T('正在解压声线模型…', 'Unpacking the voice model…')
      : T('正在下载 · {1} / {2}（{3}%）{4}', 'Downloading · {1} / {2} ({3}%){4}', lxFmtBytes(d.got), lxFmtBytes(d.total), pct.toFixed(0), spdTxt ? (' · ' + spdTxt) : '');
    h += '<div class="lx-prog"><div class="lx-bar"><i style="width:' + pct.toFixed(1) + '%"></i></div><div class="lx-pinfo">' + escHtml(ph) + '</div></div>'
       + '<div class="vp-card-acts"><button type="button" class="btn small" data-act="vpCancel">' + T('取消', 'Cancel') + '</button></div>';
  } else if (loading){
    h += '<div class="vp-card-st">' + T('正在载入声线模型（第一次约一两秒）…', 'Loading the voice model (about a second or two the first time)…') + '</div>';
  } else if (on){
    h += '<div class="vp-card-st">' + (p.multi
        ? T('正在使用：旁白用旁白声线，引号里的对白按说话人自动分配角色声线（自动分配，可能与角色性别 / 年龄不完全一致）。', 'In use: narration uses the narrator voice and quoted dialogue gets a character voice per speaker (assigned automatically and may not match every character’s gender or age).')
        : T('正在使用：旁白与对白都用这一种声线。', 'In use: one voice for both narration and dialogue.')) + '</div>'
       + '<div class="vp-card-acts"><button type="button" class="btn small" data-act="vpOff">' + T('停用（切回系统语音）', 'Turn off (back to system voices)') + '</button>'
       + '<button type="button" class="btn small danger" data-act="vpDelete" data-pack="' + escAttr(id) + '">' + T('删除', 'Delete') + '</button></div>';
  } else if (st.downloaded){
    h += '<div class="vp-card-st">' + T('已下载到本机，还没载入。', 'Downloaded to this device, not loaded yet.') + '</div>'
       + '<div class="vp-card-acts"><button type="button" class="btn small primary" data-act="vpUse" data-pack="' + escAttr(id) + '"' + dis + '>' + T('使用这个声线包', 'Use this pack') + '</button>'
       + '<button type="button" class="btn small danger" data-act="vpDelete" data-pack="' + escAttr(id) + '">' + T('删除', 'Delete') + '</button></div>';
  } else {
    var pct2 = bytes ? Math.floor(100 * part / bytes) : 0;
    if (part > 0 && part < bytes) h += '<div class="vp-card-st">' + T('已下 {1}%，再点接着下。', '{1}% fetched; press to resume.', pct2) + '</div>';
    h += '<div class="vp-card-acts"><button type="button" class="btn small primary" data-act="vpDownload" data-pack="' + escAttr(id) + '"' + dis + '>' + (part > 0 ? T('继续下载（{1}）', 'Resume download ({1})', vpPackMB(id)) : T('下载（{1}）', 'Download ({1})', vpPackMB(id))) + '</button></div>';
  }
  h += '</div>';
  return h;
}
function vpInnerHTML(){
  var h = '<div class="vp-h">' + T('声线包', 'Voice packs') + ' <span class="vp-tag">' + T('半内置 · 按需下载', 'half-built-in · on demand') + '</span></div>';
  if (!vpBridge()){
    return h + '<div class="tp-note">' + T('声线包在 Windows 桌面版与安卓版里可用；网页版朗读用浏览器自带的系统语音。声线是本地合成的，不联网、不上传。', 'Voice packs are available in the Windows desktop and Android builds; the web build reads aloud with the browser’s system voices. Speech is synthesized locally — offline, nothing uploaded.') + '</div>';
  }
  if (!VP.runtime){
    return h + '<div class="tp-note">' + T('这个安装包没带声线引擎；请用官方完整桌面版。', 'This build has no voice engine; please use the official desktop build.') + '</div>';
  }
  h += '<div class="tp-note">' + T('每个包用的时候才下载，校验 sha256 后解到本机数据目录的 voices 文件夹；同一时间只启用一个，随时可换或删除。', 'Each pack is downloaded on demand, checked by sha256 and unpacked into the voices folder of Emendleaf’s data directory; one is active at a time and you can switch or delete any time.') + '</div>';
  for (var i = 0; i < VP_PACKS.length; i++) h += vpPackCard(VP_PACKS[i]);
  if (VP.err) h += '<div class="tp-note vp-err">' + escHtml(VP.err) + '</div>';
  return h;
}

function vttsUse(){ return S.ttsEngine === 'voice' && vpBridge() && VP.ready; }
function vttsCanon(name){
  name = String(name || '');
  try{
    if (MODEL && MODEL.chars){
      for (var i = 0; i < MODEL.chars.length; i++){
        var x = MODEL.chars[i];
        if (x.name === name || (x.aliases && x.aliases.indexOf(name) >= 0)) return x.name;
      }
    }
  }catch(e){}
  return name;
}
function vttsNameIn(s){
  s = String(s || '');
  if (!s) return '';
  var qi = s.search(/[\u201c"\u300c\u300e]/); if (qi < 0) qi = s.length;
  var best = '', bestI = -1, first = '';
  try{
    var cs = (typeof charsInText === 'function') ? charsInText(s) : [];
    for (var i = 0; i < cs.length; i++){
      var nm = String(cs[i].name || '');
      if (!nm || nm.length < 2) continue;
      var re = new RegExp(escRe(nm) + '[^\uff0c\u3002\uff01\uff1f\uff1a\uff1b\u3001\u201c\u201d"\u300c\u300d]{0,5}(\u8bf4|\u9053|\u95ee|\u7b54|\u558a|\u53eb|\u7b11|\u5f00\u53e3|\u56de\u7b54|\u4f4e\u58f0|\u6c89\u58f0|\u5c0f\u58f0|\u5927\u58f0|\u70b9\u5934|\u6447\u5934|\u56b7|\u5600\u5490|\u53f9|\u5e94|\u559d)');
      if (re.test(s)) return vttsCanon(nm);
      var at = s.indexOf(nm);
      if (at >= 0){
        if (!first) first = nm;
        if (at < qi && at > bestI){ bestI = at; best = nm; }
      }
    }
  }catch(e){}
  if (best) return vttsCanon(best);
  if (first) return vttsCanon(first);
  var m = s.match(/([\u4e00-\u9fa5]{2,3})(?:\u8bf4\u9053|\u95ee\u9053|\u7b54\u9053|\u7b11\u9053|\u558a\u9053|\u53eb\u9053|\u5e94\u9053|\u4f4e\u58f0\u9053|\u6c89\u58f0\u9053|\u5c0f\u58f0\u8bf4|\u5927\u58f0\u8bf4|\u5f00\u53e3|\u56de\u7b54|\u53cd\u95ee|\u8bf4|\u9053|\u95ee|\u7b54)/);
  if (m){
    var cand = m[1];
    if (!VP_STOP_NAMES[cand] && !/[\u7684\u4e86\u662f\u5728\u6709\u548c\u5c31\u90fd\u4e5f\u53c8\u4fbf\u5374\u628a\u88ab\u8ba9\u5411\u8ddf\u7740\u8fc7\u5730\u5f97\u4e0d\u5f88\u8fd8\u53ea\u624d\u5df2\u7ecf\u4e2a\u8fd9\u90a3\u5176\u4e4b\u6240\u4ee5\u4e3a\u800c\u4e14\u6216\u4f46\u4ed6\u5979\u5b83\u6211\u4f60\u60a8]/.test(cand)) return vttsCanon(cand);
  }
  return '';
}
function vttsQuoteShare(text){
  var t = String(text || '').trim();
  if (!t) return false;
  var m = t.match(/[“"「『]([^”"」』]+)[”"」』]/);
  if (!m) return false;
  var ql = m[1].length;
  if (/^[“"「『]/.test(t)) return true;
  if (ql < 4) return false;
  if (ql * 2 >= t.length) return true;
  return !!vttsNameIn(t);
}
function vttsSidFor(text, p){
  if (BOOK && VP_CAST.bid !== BOOK.id){ VP_CAST.bid = BOOK.id; VP_CAST.map = {}; VP_CAST.next = 0; VP_CAST.last = ''; VP_CAST.p = -1; }
  if (VP_CAST.p !== p){ VP_CAST.p = p; VP_CAST.last = ''; }
  var pool = vpPoolNow(); if (!pool.length) return VP_NARR;
  if (!vttsQuoteShare(text)) return VP_NARR;
  var sents = (TTS && TTS.sents) || [], si = TTS.si | 0;
  var name = vttsNameIn(text);
  if (!name){
    for (var k = 1; k <= 2 && !name; k++){
      var a = (si - k >= 0) ? sents[si - k] : '';
      if (a) name = vttsNameIn(a);
      if (name) break;
      var b = (si + k < sents.length) ? sents[si + k] : '';
      if (b) name = vttsNameIn(b);
    }
  }
  if (!name) name = VP_CAST.last;
  if (!name) return VP_NARR;
  name = vttsCanon(name);
  VP_CAST.last = name;
  var m = VP_CAST.map;
  if (m[name] !== undefined) return m[name];
  var used = {};
  for (var kk in m) used[m[kk]] = 1;
  var sid = 0;
  for (var i = 0; i < pool.length; i++){
    var cand = pool[(VP_CAST.next + i) % pool.length];
    if (!used[cand]){ sid = cand; VP_CAST.next = (VP_CAST.next + i + 1) % pool.length; break; }
  }
  if (!sid){ sid = pool[VP_CAST.next % pool.length]; VP_CAST.next++; }
  m[name] = sid;
  return sid;
}
function vttsSpeak(text, gen, p, si){
  var sid = vttsSidFor(text, p);
  var seq = ++VP.seq;
  VP.cur = seq;
  var speed = parseFloat(S.ttsRate); if (!(speed >= 0.5 && speed <= 2)) speed = 1;
  if (!vpSend('speak', { seq: seq, text: text, sid: sid, speed: speed })){
    S.ttsEngine = 'sys'; saveSettings(); vpRefreshUI();
    TTS.si++; ttsPump();
  }
}
function vttsOnAudio(d){
  if (!TTS.on || TTS.paused || d.seq !== VP.cur) return;
  VP.cur = 0;
  if (d.err || !d.b64){
    toast(T('这句用角色声线没合成出来，已跳过。', 'This sentence could not be synthesized with the voice pack; skipped.'), 2400);
    TTS.si++; ttsPump(); return;
  }
  var url = '', au = null;
  try{
    var bin = atob(d.b64), u8 = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
    url = URL.createObjectURL(new Blob([u8], { type: 'audio/wav' }));
    au = new Audio(url);
  }catch(e){ TTS.si++; ttsPump(); return; }
  vttsClean();
  VP.audio = au; VP.url = url;
  var g0 = TTS.gen, fin = false;
  function vDone(){
    if (fin) return;
    fin = true;
    vttsClean();
    if (g0 !== TTS.gen || !TTS.on || TTS.paused) return;
    TTS.si++; ttsPump();
  }
  au.onended = vDone;
  au.onerror = vDone;
  try{
    var pr = au.play();
    if (pr && pr.catch) pr.catch(vDone);
  }catch(e){ vDone(); }
}
function vttsClean(){
  try{ if (VP.audio){ VP.audio.onended = null; VP.audio.onerror = null; VP.audio.pause(); } }catch(e){}
  VP.audio = null;
  try{ if (VP.url){ URL.revokeObjectURL(VP.url); } }catch(e){}
  VP.url = '';
}
function vttsStop(){
  VP.cur = 0;
  vttsClean();
  try{ vpSend('stop'); }catch(e){}
}

/* ---------- 0.17 角色对话（让伴读用书中人物的口吻和读者说话） ---------- */
var RC = { seq: 0, req: 0, name: '', bid: '', msgs: [], busy: false, err: '' };
function roleCharOf(name){
  name = String(name || '');
  try{
    if (MODEL && MODEL.chars){
      for (var i = 0; i < MODEL.chars.length; i++){
        var x = MODEL.chars[i];
        if (x.name === name || (x.aliases && x.aliases.indexOf(name) >= 0)) return x;
      }
    }
  }catch(e){}
  return null;
}
function roleKey(name){ return 'rc:' + ((BOOK && BOOK.id) || '') + ':' + name; }
function roleSysPrompt(name, c){
  var qs = [];
  try{ qs = personQuotes(c || { name: name, aliases: [] }, null, 10); }catch(e){ qs = []; }
  var facts = [];
  try{ if (c && typeof factsFor === 'function') facts = factsFor(c.id).slice(0, 6); }catch(e){ facts = []; }
  if (LANG === 'en'){
    var en = ['You are a character from a novel, speaking in the first person with a reader who is reading the book.',
      'Book: ' + (BOOK.title || '') + (BOOK.author ? ' by ' + BOOK.author : ''),
      'You are playing: ' + name + (c && c.aliases && c.aliases.length ? ' (also called ' + c.aliases.join(' / ') + ')' : '') + '.',
      'Stay in this character’s voice, position and manner as the text suggests. Keep replies short and natural (about 30–90 words), like speech, not an essay; no headings, no lists, no emoji.',
      'Use only the excerpts below and what the book plainly says; if the book does not say, admit it (“the book does not say”) rather than inventing plot or facts.',
      'This is an AI role-play: never mention being an AI or a model; do not use modern slang.'];
    if (facts.length){
      en.push('Relations seen in the text:');
      facts.forEach(function(f){ var f0 = f.fact || {}; en.push('- ' + (f0.rel || '') + ' · ' + (f0.obj || '')); });
    }
    if (qs.length){
      en.push('Sentences from the book about ' + name + ':');
      qs.forEach(function(q){ en.push('- [' + ((BOOK.chapters[q.ch] && BOOK.chapters[q.ch].title) || '') + '] ' + q.q); });
    }
    return en.join('\n');
  }
  var L = ['你正在扮演小说《' + (BOOK.title || '') + (BOOK.author ? '》（' + BOOK.author + '）' : '》') + '里的人物「' + name + '」，和正在读这本书的读者说话。',
    '请始终用第一人称、贴着原文给你的身份、口气、见识和立场来回答；不知道的、书里没写的，就照人物会有的样子说不知道或“书里没提”，不要编造书里没有的情节或事实。',
    '回答要像这个人在说话：短、自然（一般 40–120 字），可以带一点括号里的神态或动作；不要用标题、列表或 Markdown，不要提“AI”“模型”“系统提示”。',
    '读者问到书外的道理或事物，可以按这个人物的见识和时代去答，拿不准就说不准。'];
  if (c && c.aliases && c.aliases.length) L.push('别人也叫你：' + c.aliases.join('、') + '。');
  if (facts.length){
    L.push('原文里能看出的关系：');
    facts.forEach(function(f){ var f0 = f.fact || {}; L.push('- ' + (f0.sub || '') + ' · ' + relLabel(f0.rel || '') + ' · ' + (f0.obj || '')); });
  }
  if (qs.length){
    L.push('书中提到你的原句：');
    qs.forEach(function(q){ L.push('- [' + ((BOOK.chapters[q.ch] && BOOK.chapters[q.ch].title) || '') + '] ' + q.q); });
  }
  return L.join('\n');
}
function roleOpen(name){
  if (!BOOK || !name) return;
  if (!aiReady()){
    toast(T('角色对话要用伴读接口：先配置 AI 接口，或下载离线伴读模型。', 'Character chat uses the companion endpoint: configure an AI endpoint or download the offline companion first.'), 3600);
    aiConfigModal(false); return;
  }
  var seq = ++RC.seq;
  RC.name = String(name); RC.bid = BOOK.id; RC.msgs = []; RC.busy = false; RC.err = ''; RC.req = 0;
  roleModal();
  (async function(){
    var saved = null;
    try{ saved = await auxGet(roleKey(name)); }catch(e){}
    if (seq !== RC.seq) return;
    if (saved && saved.msgs && saved.msgs.length) RC.msgs = saved.msgs.slice(-40);
    roleLog();
  })();
}
function roleModal(){
  var sub = T('伴读用书中人物的口吻回你。AI 扮演，可能偏离原文，可能有错误、遗漏或误读，请以原书为准。', 'The companion answers in the character’s voice. AI role-play may drift from the text and may be wrong, incomplete or misleading — trust the book.');
  var body = '<p class="muted rc-sub">' + escHtml(sub) + '</p>'
    + '<div class="rc-log" id="rcLog"></div>'
    + '<div class="rc-input"><textarea id="rcIn" rows="2" placeholder="' + escAttr(T('想对{1}说什么？回车发送，Shift+回车换行', 'Say something to {1}… Enter sends, Shift+Enter for a new line', RC.name)) + '"></textarea>'
    + '<button type="button" class="btn primary" data-act="rcSend" id="rcSend">' + T('发送', 'Send') + '</button></div>'
    + '<div class="modal-foot"><button type="button" class="btn small" data-act="rcClear">' + T('清空对话', 'Clear chat') + '</button>'
    + '<span class="muted rc-foot">' + T('只把这段对话、人物名与书中相关原句发给伴读接口或本机模型，不带设备标识。', 'Only this conversation, the character’s name and related sentences from the book are sent to your endpoint or local model; no device identifiers.') + '</span>'
    + '<button type="button" class="btn" data-act="closeModal">' + T('关闭', 'Close') + '</button></div>';
  openModal(T('和 {1} 对话', 'Chat with {1}', RC.name), body);
  roleLog();
  setTimeout(function(){ var t = $('#rcIn'); if (t){ try{ t.focus(); }catch(e){} } }, 60);
}
function roleLog(){
  var box = $('#rcLog'); if (!box) return;
  var h = '';
  if (!RC.msgs.length && !RC.busy){
    h = '<div class="rc-empty">' + escHtml(T('还没有对话。可以问 TA 的身世、心里怎么想、对某个人怎么看——TA 会用自己的口吻回答。', 'No messages yet. Ask about their life, what they think, or how they see someone — they will answer in their own voice.')) + '</div>';
  }
  RC.msgs.forEach(function(m){
    if (!m || !m.t) return;
    h += '<div class="rc-msg ' + (m.r === 'u' ? 'u' : 'a') + '"><div class="rc-who">' + escHtml(m.r === 'u' ? T('我', 'You') : RC.name) + '</div><div class="rc-tx">' + escHtml(String(m.t)).replace(/\n+/g, '<br>') + '</div></div>';
  });
  if (RC.busy){
    h += '<div class="rc-msg a wait"><div class="rc-who">' + escHtml(RC.name) + '</div><div class="rc-tx">' + escHtml(T('正在想怎么回答…', 'Thinking how to answer…')) + '</div></div>';
  }
  if (RC.err){
    h += '<div class="rc-msg err"><div class="rc-tx">' + escHtml(RC.err) + '</div></div>';
  }
  box.innerHTML = h;
  box.scrollTop = box.scrollHeight;
  var btn = $('#rcSend'); if (btn) btn.disabled = !!RC.busy;
}
function roleSend(){
  if (RC.busy || !RC.name || !BOOK) return;
  var ta = $('#rcIn'); if (!ta) return;
  var txt = String(ta.value || '').trim();
  if (!txt){ try{ ta.focus(); }catch(e){} return; }
  if (!aiReady()){
    RC.err = T('还没有配置伴读接口。点「更多 → AI 接口设置」填一个，或在 Windows 版或安卓版里下载离线伴读模型。', 'No companion endpoint yet. Set one in “More → AI settings”, or download the offline companion in the Windows or Android build.');
    roleLog(); return;
  }
  ta.value = '';
  RC.err = '';
  var nm = RC.name;
  RC.msgs.push({ r: 'u', t: txt.slice(0, 400) });
  RC.busy = true;
  var seq = ++RC.req;
  roleLog();
  var sys = roleSysPrompt(nm, roleCharOf(nm));
  var msgs = [{ role: 'system', content: sys }];
  RC.msgs.slice(-14).forEach(function(m){ msgs.push({ role: m.r === 'u' ? 'user' : 'assistant', content: m.t }); });
  aiChat(msgs, { temperature: 0.85, timeout: 120000 }).then(function(r){
    if (seq !== RC.req || RC.name !== nm) return;
    RC.busy = false;
    var out = String((r && r.text) || '').replace(/\r\n?/g, '\n').trim();
    if (!out) RC.err = T('这次没等到回答（内容为空），可以再发一次。', 'No answer came back this time (empty); try sending again.');
    else { RC.msgs.push({ r: 'a', t: out.slice(0, 1200) }); try{ auxPut(roleKey(nm), { name: nm, msgs: RC.msgs.slice(-40), ts: Date.now() }); }catch(e){} }
    if ($('#rcLog')) roleLog(); else if (RC.err) toast(RC.err, 3600);
  }).catch(function(err){
    if (seq !== RC.req || RC.name !== nm) return;
    RC.busy = false;
    RC.err = aiErrText(err);
    if ($('#rcLog')) roleLog(); else toast(RC.err, 3600);
  });
}
function roleClear(){
  if (!RC.name || !BOOK) return;
  RC.msgs = []; RC.err = '';
  try{ auxDel(roleKey(RC.name)); }catch(e){}
  roleLog();
  toast(T('对话已清空', 'Chat cleared'), 1600);
}

/* ---------- 首页快捷开关（浅色 / 深色 · 滚动 / 翻页 · 语言） ---------- */
function homeThemeFamily(){ return (S.theme === 'night' || S.theme === 'ink' || S.theme === 'dusk') ? 'dark' : 'light'; }
function syncHomeUI(){
  var box = document.querySelector('.w-toggles'); if (!box) return;
  var fam = homeThemeFamily();
  $$('.w-toggles [data-home="theme"] button').forEach(function(b){ b.classList.toggle('on', b.getAttribute('data-val') === fam); });
  $$('.w-toggles [data-home="mode"] button').forEach(function(b){ b.classList.toggle('on', b.getAttribute('data-val') === S.mode); });
  $$('.w-toggles [data-home="lang"] button').forEach(function(b){ b.classList.toggle('on', b.getAttribute('data-val') === S.lang); });
}

/* ---------- 笔记标签 / 筛选 ---------- */
var MK_TAGS = [['伏笔', 'Foreshadow'], ['人物', 'Character'], ['疑问', 'Question'], ['好句', 'Quote'], ['背景', 'Context'], ['导师', 'Mentor']];
var NTQ = { q: '', col: 'all', only: false, tag: '' };
function mkTagLabel(t){ for (var i = 0; i < MK_TAGS.length; i++) if (MK_TAGS[i][0] === t) return LANG === 'en' ? MK_TAGS[i][1] : MK_TAGS[i][0]; return t; }
function mkTagEn(t){ for (var i = 0; i < MK_TAGS.length; i++) if (MK_TAGS[i][0] === t) return MK_TAGS[i][1]; return t; }
function mkTagsHtml(m){
  if (!m || !m.tags || !m.tags.length) return '';
  return (m.tags || []).map(function(t){ return '<span class="mk-tag ro">' + escHtml(mkTagLabel(t)) + '</span>'; }).join('');
}

/* ================= reader rendering ================= */
function paraHTML(text){
  if (!MODEL || !MODEL._src || !S.highlight) return escHtml(text);
  var re = new RegExp(MODEL._src, 'g'), out = '', last = 0, m;
  while ((m = re.exec(text))){
    if (m.index > last) out += escHtml(text.slice(last, m.index));
    var id = MODEL.aliasMap[m[0]] || '';
    out += '<span class="cname" data-cid="' + escAttr(id) + '">' + escHtml(m[0]) + '</span>';
    last = m.index + m[0].length;
    if (m[0].length === 0) re.lastIndex++;
  }
  if (last < text.length) out += escHtml(text.slice(last));
  return out;
}
function renderWelcome(){
  var box = $('#reader');
  box.style.clipPath = '';
  box.className = 'scrollbox';
  box.removeAttribute('data-anim');
  box.innerHTML = '<div class="welcome">'
    + '<div class="w-mark"><span class="leaf"></span>Emendleaf</div>'
    + '<h1>' + T('一个陪你和导师团把书读进去的本地阅读器', 'A local reader where mentors read the book with you') + '</h1>'
    + '<p>' + T('导入 <b>TXT</b>、<b>EPUB</b>、<b>PDF</b>、<b>MOBI</b>、<b>DOCX</b>、<b>HTML</b> 或 <b>ZIP</b> 书箱（也能一次导入整个文件夹，每个子文件夹建成一个书架，单层文件夹本身建成一个书架），舒适地读。正文里的人名自动标出；<b>点一句话</b>可划四色线、写想法、加书签，或让<b>伴读</b>解释这一句、追问、查词；「伴读」还能按章预读，先告诉你这一章讲什么、有哪些生词与典故；内置离线小词典，另有自定义书架、人物 / 关系 / 脉络、就地改字与查找替换。',
        'Import <b>TXT</b>, <b>EPUB</b>, <b>PDF</b>, <b>MOBI</b>, <b>DOCX</b>, <b>HTML</b> or a <b>ZIP</b> book box (or a whole folder — each subfolder becomes a shelf; a one-level folder becomes a shelf of its own) and read comfortably. Names are marked automatically; <b>tap a sentence</b> to highlight it in four colours, add a note, bookmark it, or ask the <b>companion</b> to explain it, take a follow-up or gloss a word. The companion can also pre-read chapter by chapter (what happens, hard words and allusions), and there is an offline mini dictionary, custom shelves, people / relations / story threads, in-place editing and find &amp; replace.') + '</p>'
    + '<div class="w-btns"><button class="btn primary" data-act="import">' + T('导入一本书', 'Import a book') + '</button><button class="btn" data-act="importDir">' + T('导入文件夹', 'Import a folder') + '</button><button class="btn" data-act="addDemoOpen">' + T('打开示例书《雾川夜航》', 'Open the sample book') + '</button><button class="btn" data-act="shelf">' + T('书架', 'Shelf') + '</button></div>'
    + '<div class="w-focus" role="group" aria-label="' + escAttr(T('这一版的重点', 'Highlights of this version')) + '">'
    + (lxBridge() ? '<button type="button" class="w-fc w-fc-lx" data-act="homeModel"><span class="w-fc-ico" aria-hidden="true">⬇</span><span class="w-fc-tx"><b>' + T('离线模型', 'Offline model') + '</b><small id="lxHomeSub">' + escHtml(lxHomeSub()) + '</small></span></button>' : '')
    + '<button type="button" class="w-fc" data-act="homeMentor"><span class="w-fc-ico" aria-hidden="true">✦</span><span class="w-fc-tx"><b>' + T('导师团', 'Mentor circle') + '</b><small>' + T('历史 · 文学 · 科学，围着这一句读', 'History · Literature · Science around one passage') + '</small></span></button>'
    + '<button type="button" class="w-fc" data-act="homeLead"><span class="w-fc-ico" aria-hidden="true">⚖</span><span class="w-fc-tx"><b>' + T('领读员', 'Lead reader') + '</b><small>' + T('导师圆桌 · 互评一轮 · 归纳共识与分歧', 'Roundtable · peer review · consensus &amp; disputes') + '</small></span></button>'
    + '<button type="button" class="w-fc" data-act="homeRead"><span class="w-fc-ico" aria-hidden="true">▶</span><span class="w-fc-tx"><b>' + T('朗读', 'Read aloud') + '</b><small>' + T('系统语音，或角色声线包', 'System voice, or character voice packs') + '</small></span></button>'
    + '</div>'
    + '<div class="w-toggles">'
    + '<div class="w-tg"><span class="w-tg-lab">' + T('主题', 'Theme') + '</span><div class="seg" data-home="theme"><button data-act="homeTheme" data-val="light">' + T('浅色', 'Light') + '</button><button data-act="homeTheme" data-val="dark">' + T('深色', 'Dark') + '</button></div></div>'
    + '<div class="w-tg"><span class="w-tg-lab">' + T('阅读模式', 'Reading mode') + '</span><div class="seg" data-home="mode"><button data-act="homeMode" data-val="scroll">' + T('滚动', 'Scroll') + '</button><button data-act="homeMode" data-val="paged">' + T('翻页', 'Pages') + '</button></div></div>'
    + '<div class="w-tg"><span class="w-tg-lab">' + T('语言', 'Language') + '</span><div class="seg" data-home="lang"><button data-act="homeLang" data-val="zh">中文</button><button data-act="homeLang" data-val="en">English</button><button data-act="homeLang" data-val="both">' + T('双语', 'Bilingual') + '</button></div></div>'
    + '</div>'
    + '<p class="w-note">' + T('更多排版（字体、字号、行距、翻页动画、自动阅读速度、8 套配色）在打开书后的「排版」里。', 'More layout options (typeface, size, line height, page-turn animation, auto-read speed, 8 colour schemes) are under “Layout” once a book is open.') + '</p>'
    + '<p class="w-note">' + T('平时离线：不注册、不收集、不上传 · 只有点「检查更新」、在 Windows 版或安卓版点「下载并使用」下载离线伴读模型、点声线包的「下载」下载声线包、在网页版导入扫描版 PDF 时点「下载并识别」下载 OCR 组件（约 29 MB，只下载组件、不上传 PDF；安卓 APK 与 Windows 版均已内置），或你配置接口后点 AI 功能（AI 改稿 / 伴读预读 / 解释 / 问词 / 解释人物 / 追问 / 和人物对话 / 导师团 / 人物小传 / 关系解读 / 人物追问 / 人物动向）时才联网，且只发该段、该章、该句或那段对话', 'offline by default: no sign-up, no tracking, nothing uploaded · online only when you press “Check for updates”, press “Download &amp; use” to fetch an offline companion model, press “Download” on a voice pack in Read-aloud settings, press “Download &amp; OCR” when importing a scanned PDF on the web build to fetch the OCR pack (about 29 MB — only the components are downloaded, the PDF is not uploaded; the Android APK and the Windows build bundle it), or press an AI feature (rewrite / companion pre-read / explain / ask a word / explain character / follow-up / chat with a character / mentor circle / character portrait / relation reading / questions about a character / chapter movements) after you configure an endpoint — and only that paragraph, chapter, sentence or dialogue is sent') + '</p>'
    + '<p class="w-note w-sign"><button class="lnk" data-act="doc" data-doc="open">' + T('© 2026 永远的兰兰（Lanlan Eternal）· MIT 开源许可 · 保留署名', '© 2026 Lanlan Eternal · MIT licence · attribution kept') + '</button></p>'
    + '</div>';
  syncHomeUI();
  updateTitle(); updateBar();
}
function renderReader(keep){
  if (!BOOK){ renderWelcome(); return; }
  if (cur.edit === null) hideEditFloat();
  if (cur.ch < 0) cur.ch = 0; if (cur.ch >= BOOK.chapters.length) cur.ch = BOOK.chapters.length - 1;
  var box = $('#reader'), ch = BOOK.chapters[cur.ch];
  var st = box.scrollTop;
  var paras = String(ch.text || '').split('\n');
  var html = '<h1 class="ch-title">' + escHtml(disp(ch.title)) + '</h1>';
  if (!ch.text || !ch.text.trim()) html += '<p class="para empty">' + T('（本章暂无文字）', '(No text in this chapter yet)') + '</p>';
  else paras.forEach(function(p, i){ html += '<p class="para" data-p="' + i + '">' + paraHTML(p, i) + '</p>'; });
  if (S.mode === 'paged'){
    box.className = 'pagedbox';
    box.innerHTML = '<div class="paged-inner" id="pgInner"><article class="page">' + html + '</article></div>';
    pgReset(keep ? true : false);
    if (!keep) cur.page = 0;
  } else {
    box.style.clipPath = '';
    box.className = 'scrollbox';
    box.innerHTML = '<article class="page">' + html + '</article>';
    if (keep) box.scrollTop = st; else box.scrollTop = 0;
  }
  updateBar();
}
function pgReset(keepPage){
  var inner = $('#pgInner'); if (!inner) return;
  var box = $('#reader'), gap = 52;
  var pw = parseInt(S.width, 10) || 720;
  var avail = Math.max(260, box.clientWidth - 40);
  pw = Math.min(pw, avail);
  inner.style.width = pw + 'px';
  inner.style.columnGap = gap + 'px';
  var cols = (S.cols === 2 && pw >= 420) ? 2 : 1;
  inner.style.columnWidth = (cols === 2 ? ((pw - gap) / 2) : pw) + 'px';
  PG.pw = pw; PG.gap = gap; PG.cols = cols;
  try{ var _side = Math.max(0, (box.clientWidth - pw) / 2); box.style.clipPath = _side > 0.5 ? 'inset(0 ' + _side + 'px 0 ' + _side + 'px)' : ''; }catch(e){}
  var sw = inner.scrollWidth, pages;
  if (cols === 2){
    var c = (pw - gap) / 2;
    var M = Math.max(1, Math.round((sw + gap) / (c + gap)));
    pages = Math.ceil(M / 2);
  } else {
    pages = Math.max(1, Math.round((sw + gap) / (pw + gap)));
  }
  cur.pages = Math.max(1, pages);
  if (!keepPage) cur.page = 0;
  if (cur.page > cur.pages - 1) cur.page = cur.pages - 1;
  if (cur.page < 0) cur.page = 0;
  applyPage(true);
}
function applyPage(instant){
  var inner = $('#pgInner'); if (!inner) return;
  var step = PG.pw + PG.gap;
  var anim = (S.anim === 'fade' || S.anim === 'none') ? S.anim : 'slide';
  var box = $('#reader'); if (box) box.setAttribute('data-anim', anim);
  if (instant || anim !== 'slide'){
    inner.style.transition = 'none';
    inner.style.transform = 'translateX(' + (-cur.page * step) + 'px)';
    if (anim === 'fade' && !instant){
      inner.classList.remove('pgturn'); void inner.offsetWidth; inner.classList.add('pgturn');
    }
    void inner.offsetWidth;
    if (anim === 'slide') inner.style.transition = '';
  } else {
    inner.style.transform = 'translateX(' + (-cur.page * step) + 'px)';
  }
  inner.setAttribute('data-page', String(cur.page));
}
function goPage(p){
  if (!BOOK || S.mode !== 'paged') return;
  if (AUTO.on && !AUTO.step) autoStop();
  if (TTS.on && !TTS.step) ttsStop(true);
  if (p < 0) p = 0; if (p > cur.pages - 1) p = cur.pages - 1;
  if (p === cur.page) return;
  hidePop(); clearNameOn(); hideSelBar();
  cur.page = p; applyPage(false); updateBar(); saveProgressSoon();
}
function nextPg(){
  if (!BOOK) return;
  if (AUTO.on && !AUTO.step) autoStop();
  if (TTS.on && !TTS.step) ttsStop(true);
  if (S.mode !== 'paged'){ nextCh(); return; }
  if (cur.page < cur.pages - 1) goPage(cur.page + 1);
  else if (cur.ch < BOOK.chapters.length - 1) goChapter(cur.ch + 1);
  else toast(T('已经是最后一页了', 'Already on the last page.'));
}
function prevPg(){
  if (!BOOK) return;
  if (AUTO.on && !AUTO.step) autoStop();
  if (TTS.on && !TTS.step) ttsStop(true);
  if (S.mode !== 'paged'){ prevCh(); return; }
  if (cur.page > 0) goPage(cur.page - 1);
  else if (cur.ch > 0){
    goChapter(cur.ch - 1);
    if (S.mode === 'paged'){ cur.page = cur.pages - 1; applyPage(true); updateBar(); saveProgressSoon(); }
  }
}
function goChapter(i){
  if (!BOOK) return;
  if (AUTO.on && !AUTO.step) autoStop();
  if (TTS.on && !TTS.step) ttsStop(true);
  if (i < 0 || i >= BOOK.chapters.length){ return; }
  cancelTapTurn(); cancelEditSilent(); hideSelBar();
  cur.ch = i; cur.page = 0; cur.frac = 0; hidePop();
  renderReader(false);
  if (S.mode === 'scroll'){ var box = $('#reader'); box.scrollTop = 0; }
  refreshTOCActive();
  saveProgressNow();
}
function nextCh(){ if (BOOK && cur.ch < BOOK.chapters.length - 1) goChapter(cur.ch + 1); else if (BOOK) toast(T('已经是最后一章了', 'Already on the last chapter.')); }
function prevCh(){ if (BOOK && cur.ch > 0) goChapter(cur.ch - 1); }

function updateTitle(){
  var el = $('#bookTitle');
  if (!BOOK){ el.textContent = T('未打开书籍', 'No book open'); document.title = T('Emendleaf · 轻量辅助阅读器', 'Emendleaf · a light reading companion'); return; }
  el.textContent = qt(disp(BOOK.title)) + (BOOK.modified ? T(' · 已修改', ' · edited') : '');
  document.title = (LANG === 'en' ? (disp(BOOK.title) + ' · ') : ('《' + disp(BOOK.title) + '》 · ')) + 'Emendleaf';
}
function updateBar(){
  var pfill = $('#pfill'), binfo = $('#binfo'), pginfo = $('#pginfo');
  var prevP = $('#bar [data-act="prevPg"]'), nextP = $('#bar [data-act="nextPg"]');
  if (!BOOK){ binfo.textContent = T('打开一本书开始阅读', 'Open a book to start reading'); pfill.style.width = '0%'; pginfo.textContent = '1 / 1'; return; }
  var bmB = $('#bmToggle');
  if (bmB){ var bmOn = !!bmAtPos(); bmB.textContent = bmOn ? '★' : '☆'; bmB.classList.toggle('on', bmOn); bmB.title = bmOn ? T('取消本页书签', 'Remove bookmark for this page') : T('给本页加书签', 'Bookmark this page'); bmB.setAttribute('aria-label', bmB.title); }
  var n = BOOK.chapters.length, pct;
  if (S.mode === 'paged'){
    pct = ((cur.ch + (cur.page + 1) / cur.pages) / n) * 100;
    pginfo.textContent = (cur.page + 1) + ' / ' + cur.pages;
  } else {
    pct = ((cur.ch + (cur.frac || 0)) / n) * 100;
  }
  pct = Math.max(0, Math.min(100, pct));
  pfill.style.width = pct.toFixed(1) + '%';
  binfo.textContent = T('第 {1} / {2} 章 · {3}%', 'Chapter {1} of {2} · {3}%', cur.ch + 1, n, Math.round(pct));
  var bPrevCh = $('#bar [data-act="prevCh"]'), bNextCh = $('#bar [data-act="nextCh"]');
  bPrevCh.disabled = (cur.ch === 0 && (S.mode !== 'paged' || cur.page === 0));
  bNextCh.disabled = (cur.ch === n - 1 && (S.mode !== 'paged' || cur.page === cur.pages - 1));
  if (prevP) prevP.disabled = (cur.ch === 0 && cur.page === 0);
  if (nextP) nextP.disabled = (cur.ch === n - 1 && cur.page >= cur.pages - 1);
}

/* ================= reveal / jump ================= */
function revealPara(pIdx, flash){
  if (!BOOK) return;
  var el = $('#reader .para[data-p="' + pIdx + '"]');
  if (!el) return;
  var box = $('#reader');
  if (S.mode === 'scroll'){
    var top = el.offsetTop - box.clientHeight / 3;
    box.scrollTop = Math.max(0, top);
  } else {
    var inner = $('#pgInner');
    if (inner){
      var step = PG.pw + PG.gap;
      var boxRect = box.getBoundingClientRect();
      var r = el.getBoundingClientRect();
      var baseLeft = boxRect.left + (box.clientWidth - PG.pw) / 2;
      var col = Math.round((r.left - baseLeft + cur.page * step) / step);
      if (col < 0) col = 0;
      var pg = PG.cols === 2 ? Math.floor(col / 2) : col;
      pg = Math.max(0, Math.min(cur.pages - 1, pg));
      cur.page = pg; applyPage(true); updateBar(); saveProgressSoon();
    }
  }
  if (flash !== false){
    el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash');
    setTimeout(function(){ el.classList.remove('flash'); }, 1700);
  }
}
function jumpToQuote(chIdx, quote, pIdx){
  if (!BOOK) return;
  goChapter(chIdx);
  var para = (typeof pIdx === 'number') ? pIdx : -1;
  if (para < 0 && quote){
    var q = String(quote).replace(/^[\s“”"‘’']+/, '');
    var probe = q.slice(0, Math.min(10, q.length));
    var lines = String(BOOK.chapters[chIdx].text || '').split('\n');
    for (var i = 0; i < lines.length; i++){
      if (lines[i].indexOf(q) >= 0 || (probe && lines[i].indexOf(probe) >= 0)){ para = i; break; }
    }
  }
  if (para >= 0) setTimeout(function(){ revealPara(para, true); }, 30);
}

/* ================= edit helpers ================= */
function markBackup(){
  if (!BOOK) return;
  if (!BOOK.orig) BOOK.orig = cloneChapters(BOOK.chapters);
  if (!BOOK.backupTs) BOOK.backupTs = Date.now();
}
function saveBookRemote(){
  if (!BOOK) return;
  dbPut(BOOK).catch(function(e){ toast(T('保存到本机失败：{1}', 'Could not save on this device: {1}', (e && e.message ? e.message : e))); });
}
function afterMutation(msg){
  if (!BOOK) return;
  hidePop(); hideEditFloat();
  if (SENT) clearSentence();
  try{ marksReconcileAll(); }catch(e){}
  reanalyze();
  renderReader(true);
  updateTitle();
  if (SIDE_OPEN){ renderPane(SIDE_TAB); }
  refreshTOCActive();
  saveBookRemote();
  saveProgressNow();
  if (msg) toast(msg);
}
function beginEdit(pIdx, el){
  if (!BOOK || cur.edit !== null || !el) return;
  cur.edit = pIdx;
  try{ el.contentEditable = 'plaintext-only'; }catch(e){ el.contentEditable = 'true'; }
  if (el.contentEditable !== 'plaintext-only') el.setAttribute('contenteditable', 'true');
  el.classList.add('editing');
  el.spellcheck = false;
  try{
    var range = document.createRange(); range.selectNodeContents(el); range.collapse(false);
    var sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(range);
  }catch(e){}
  var bar = document.createElement('div');
  bar.className = 'editbar'; bar.id = 'editBar';
  bar.innerHTML = '<span class="grow">' + T('正在就地修改本段（只改文字）。保存前会自动记下原始备份。', 'Editing this paragraph in place (text only). The original is backed up before your first save.') + '</span><button class="btn small" data-act="aiRewrite" title="' + escAttr(T('把正在改的这一段发给你配置的接口改稿（可选）', 'Send this paragraph to your configured endpoint (optional)')) + '">✦ ' + T('AI 改稿', 'AI rewrite') + '</button><button class="btn primary small" data-act="savePara">' + T('保存修改', 'Save') + '</button><button class="btn small" data-act="cancelPara">' + T('取消', 'Cancel') + '</button>';
  el.parentNode.insertBefore(bar, el.nextSibling);
  var fl = $('#editFloat');
  if (fl){
    fl.innerHTML = '<span class="grow">' + T('正在改本段（只改文字）', 'Editing this paragraph (text only).') + '</span><button class="btn" data-act="aiRewrite">✦ ' + T('AI 改稿', 'AI rewrite') + '</button><button class="btn primary" data-act="savePara">' + T('保存修改', 'Save') + '</button><button class="btn" data-act="cancelPara">' + T('取消', 'Cancel') + '</button>';
    fl.classList.remove('hidden');
  }
}
function hideEditFloat(){ var fl = $('#editFloat'); if (fl){ fl.classList.add('hidden'); fl.innerHTML = ''; } }
function cancelEditSilent(){
  if (cur.edit === null) return;
  cur.edit = null;
  var bar = $('#editBar'); if (bar && bar.parentNode) bar.parentNode.removeChild(bar);
  hideEditFloat();
  var p = $('#reader .para.editing');
  if (p){ p.classList.remove('editing'); p.removeAttribute('contenteditable'); }
}
function cancelPara(){ if (cur.edit === null) return; cur.edit = null; hidePop(); hideEditFloat(); renderReader(true); }
function savePara(){
  if (!BOOK || cur.edit === null) return;
  var p = $('#reader .para.editing');
  if (!p){ cur.edit = null; return; }
  var txt = (p.textContent || '').replace(/\r?\n/g, ' ').replace(/[ \t]+/g, ' ').trim();
  var pIdx = cur.edit;
  var arr = String(BOOK.chapters[cur.ch].text || '').split('\n');
  var old = arr[pIdx] == null ? '' : arr[pIdx];
  if (txt === old){ cancelPara(); return; }
  markBackup();
  if (txt === ''){
    for (var mi = MARKS.length - 1; mi >= 0; mi--){ var mkx = MARKS[mi]; if (mkx.ch !== cur.ch) continue; if (mkx.p > pIdx) mkx.p--; else if (mkx.p === pIdx) MARKS.splice(mi, 1); }
    markSave(); arr.splice(pIdx, 1);
  } else { arr[pIdx] = txt; marksAfterParaEdit(cur.ch, pIdx, old, txt); }
  BOOK.chapters[cur.ch].text = arr.join('\n');
  BOOK.modified = true; cur.edit = null;
  afterMutation(T('已保存本段修改（原始备份已保留）', 'Paragraph saved (original backup kept).'));
}

/* ================= replace / unify ================= */
function countOcc(text, q){
  var c = 0, i = 0; if (!q) return 0;
  while ((i = text.indexOf(q, i)) >= 0){ c++; i += q.length; }
  return c;
}
function replaceAllLiteral(text, q, r){ return text.split(q).join(r); }
function replaceAllFlow(q, r, labelZh, labelEn){
  if (!BOOK) return;
  q = String(q || ''); r = String(r || '');
  if (!q){ toast(T('请先填写要查找的内容', 'Type something to find first.')); return; }
  if (q === r){ toast(T('查找内容和替换内容一样，不用替换', 'The search and replacement text are identical — nothing to do.')); return; }
  var total = 0, chsHit = 0;
  BOOK.chapters.forEach(function(ch){ var c = countOcc(ch.text || '', q); total += c; if (c) chsHit++; });
  if (!total){ toast(T('全书没有找到「{1}」', 'Not found anywhere in this book: “{1}”', trunc(q, 18))); return; }
  openConfirm(T('确认替换', 'Confirm replace'),
    T('全书共 <b>{1}</b> 章里的 <b>{2}</b> 处会被替换：<br><br>「{3}」 → 「{4}」<br><br>只改本机副本，改前会自动保留导入时的原始文本作为备份。',
      '<b>{2}</b> occurrence(s) in <b>{1}</b> chapter(s) will be replaced:<br><br>“{3}” → “{4}”<br><br>Only the copy on this device changes; the text as imported is kept as a backup first.',
      chsHit, total, escHtml(trunc(q, 40)), escHtml(trunc(r, 40) || T('（删除）', '(delete)'))),
    T('确认替换', 'Replace'), function(){
      markBackup();
      BOOK.chapters.forEach(function(ch){ ch.text = replaceAllLiteral(ch.text || '', q, r); });
      BOOK.modified = true;
      afterMutation(LANG === 'en' ? ((labelEn || 'Replaced') + ' ' + total + ' occurrence(s).') : ('已' + (labelZh || '替换') + ' ' + total + ' 处'));
      if (SIDE_OPEN && SIDE_TAB === 'find' && $('#findInput') && $('#findInput').value.trim()) runFind(true);
    });
}
function replaceOneFromFind(i){
  var res = FIND[i]; if (!res || !BOOK) return;
  var arr = String(BOOK.chapters[res.ch].text || '').split('\n');
  var pt = arr[res.p] || '';
  var q2 = $('#repFind') ? $('#repFind').value : res.q;
  var r2 = $('#repWith') ? $('#repWith').value : '';
  if (!q2 || pt.substr(res.inP, q2.length) !== q2){ toast(T('原结果已变化，请重新查找', 'The earlier result has changed — please search again.')); runFind(); return; }
  markBackup();
  arr[res.p] = pt.slice(0, res.inP) + r2 + pt.slice(res.inP + q2.length);
  BOOK.chapters[res.ch].text = arr.join('\n');
  BOOK.modified = true;
  afterMutation(T('已替换这 1 处', 'Replaced 1 occurrence.'));
  if ($('#findInput')) runFind(true);
}

/* ================= find ================= */
function runFind(silent){
  var input = $('#findInput'); if (!input) return;
  var q = input.value;
  FIND = [];
  if (!BOOK){ renderFindResults(); if (!silent) toast(T('先打开一本书', 'Open a book first.')); return; }
  q = q.trim();
  if (!q){ renderFindResults(); return; }
  var limitPer = 300, total = 0;
  for (var ci = 0; ci < BOOK.chapters.length && total < 500; ci++){
    var text = String(BOOK.chapters[ci].text || ''), idx = 0, n = 0;
    while ((idx = text.indexOf(q, idx)) >= 0 && n < limitPer && total < 500){
      var before = text.slice(0, idx);
      var p = (before.match(/\n/g) || []).length;
      var lines = text.split('\n');
      FIND.push({ch: ci, p: p, pt: lines[p] || '', inP: idx - (before.lastIndexOf('\n') + 1), q: q});
      idx += q.length; n++; total++;
    }
  }
  renderFindResults();
}
function renderFindResults(){
  var box = $('#findRes'); if (!box) return;
  if (!BOOK){ box.innerHTML = '<div class="empty">' + T('打开一本书后可以查找。', 'Open a book to search in it.') + '</div>'; return; }
  var q = $('#findInput') ? $('#findInput').value.trim() : '';
  if (!q){ box.innerHTML = '<div class="empty">' + T('输入字词后点「查找」或按回车。', 'Type a word, then press Enter or click Search.') + '</div>'; return; }
  if (!FIND.length){
    var nf = (LANG === 'en' && q.length > 40) ? (q.slice(0, 40) + '…') : q;
    box.innerHTML = '<div class="empty">' + T('没有找到「{1}」。', 'Nothing found for “{1}”.', escHtml(nf)) + '</div>'; return;
  }
  var rows = FIND.map(function(r, i){
    var pt = r.pt;
    var s = Math.max(0, r.inP - 18), e = Math.min(pt.length, r.inP + q.length + 26);
    var pre = escHtml((s > 0 ? '…' : '') + pt.slice(s, r.inP));
    var mid = '<mark>' + escHtml(pt.slice(r.inP, r.inP + q.length)) + '</mark>';
    var post = escHtml(pt.slice(r.inP + q.length, e) + (e < pt.length ? '…' : ''));
    var chTitle = BOOK.chapters[r.ch] ? BOOK.chapters[r.ch].title : '';
    return '<button class="f-item" data-act="findGoRes" data-i="' + i + '"><span class="meta">' + T('第 {1} 章 · {2}', 'Ch. {1} · {2}', r.ch + 1, escHtml(chTitle)) + '</span><span class="snip">' + pre + mid + post + '</span></button>';
  }).join('');
  var more = FIND.length >= 500 ? T('（仅显示前 500 处）', ' (first 500 shown)') : '';
  box.innerHTML = '<p class="pane-note" style="margin:10px 0 2px">' + T('共 {1} 处{2}，点一条跳过去。', '{1} match(es){2}. Click one to jump there.', FIND.length, more) + '</p><div class="f-res">' + rows + '</div>';
}
/* ================= side panes ================= */
function renderPane(tab){
  if (!BOOK){ return; }
  $$('.stab').forEach(function(b){ b.classList.toggle('on', b.getAttribute('data-stab') === tab); });
  $$('.pane').forEach(function(p){ p.classList.toggle('on', p.id === 'pane-' + tab); });
  if (tab === 'toc') renderTOC();
  else if (tab === 'chars') renderPeople();
  else if (tab === 'graph') renderGraph();
  else if (tab === 'story') renderStory();
  else if (tab === 'find'){ renderFindResults(); setTimeout(function(){ var el = $('#findInput'); if (el) el.focus(); }, 30); }
  else if (tab === 'edit') renderEditPane();
  else if (tab === 'bandu') renderBandu();
}
function openSide(tab){
  if (!BOOK){ toast(T('先导入或打开一本书', 'Import or open a book first.')); return; }
  if (SIDE_OPEN && SIDE_TAB === tab){ closeSide(); return; }
  if (AUTO.on) autoStop(true);
  SIDE_OPEN = true; SIDE_TAB = tab;
  $('#side').classList.add('open');
  if (window.innerWidth <= 820) $('#scrim').classList.add('show');
  $$('#nav .tb').forEach(function(b){ b.classList.toggle('on', b.getAttribute('data-tab') === tab); });
  var tm0 = $('#topMentor'); if (tm0) tm0.classList.toggle('on', tab === 'bandu');
  renderPane(tab);
  hidePop(); closeDrops();
  setTimeout(function(){ if (BOOK && S.mode === 'paged' && $('#pgInner')) pgReset(true); }, 40);
}
function closeSide(){
  if (!SIDE_OPEN) return;
  SIDE_OPEN = false;
  $('#side').classList.remove('open');
  $('#scrim').classList.remove('show');
  $$('#nav .tb').forEach(function(b){ b.classList.remove('on'); });
  hidePop();
  if (BOOK && S.mode === 'paged' && $('#pgInner')) setTimeout(function(){ pgReset(true); }, 40);
}
function renderTOC(){
  var box = $('#pane-toc'); if (!box || !BOOK) return;
  box.innerHTML = '<p class="pane-note">' + T('共 {1} 章，点标题跳转。', '{1} chapter(s). Click a title to jump.', BOOK.chapters.length) + '</p>' + BOOK.chapters.map(function(ch, i){
    return '<button class="toc-item' + (i === cur.ch ? ' on' : '') + '" data-act="goCh" data-i="' + i + '"><span class="toc-num">' + (i + 1) + '</span><span>' + escHtml(disp(ch.title)) + '</span></button>';
  }).join('');
}
function refreshTOCActive(){
  $$('#pane-toc .toc-item').forEach(function(b){ b.classList.toggle('on', parseInt(b.getAttribute('data-i'), 10) === cur.ch); });
  var on = $('#pane-toc .toc-item.on'); if (on && on.scrollIntoView) { try{ on.scrollIntoView({block:'nearest'}); }catch(e){} }
}
function renderPeople(){
  var box = $('#pane-chars'); if (!box) return;
  if (!MODEL || !MODEL.chars.length){
    box.innerHTML = '<div class="empty">' + T('还没识别到人物。<br>离线规则依据「对话 / 动作提示词前的姓名」与常见姓氏统计；篇幅太短或人名太少时可能为空。导入更多章节后再看。',
      'No characters recognised yet.<br>The offline rule looks at names in front of speech / action cues and at common surnames; very short texts or very few names may yield nothing. Import more chapters and check again.') + '</div>';
    return;
  }
  var rows = MODEL.chars.map(function(c){
    var alias = c.aliases.length ? T('别名：{1}', 'Also known as: {1}', c.aliases.join(LANG === 'en' ? ', ' : '、')) : T('点开看人物卡与关系', 'Open for card & relations');
    var fc = c.first && BOOK.chapters[c.first.ch] ? BOOK.chapters[c.first.ch].title : '';
    return '<button class="p-item" data-act="charPop" data-cid="' + escAttr(c.id) + '"><span class="p-ava">' + escHtml(c.name.charAt(0)) + '</span><span class="p-main"><span class="p-name">' + escHtml(c.name) + '</span><span class="p-sub">' + escHtml(alias) + (fc ? T(' · 首见 {1}', ' · first in {1}', escHtml(fc)) : '') + '</span></span><span class="p-cnt">' + T('{1} 次', '×{1}', c.count) + '</span><span class="p-bio" data-act="bioOpen" data-cid="' + escAttr(c.id) + '" title="' + escAttr(T('直接写人物小传', 'Open the character portrait')) + '">✦ ' + T('小传', 'Bio') + '</span></button>';
  }).join('');
  box.innerHTML = '<p class="pane-note">' + T('共识别出 <b>{1}</b> 个人物（离线规则，可能出现误识；可在人物卡里把误拆的人合并）。数字为全书出现次数（含别名）。',
      '<b>{1}</b> character(s) recognised (offline rule, may misread; merge split characters in their card). The number counts mentions across the book, aliases included.', MODEL.chars.length) + '</p><div class="p-list">' + rows + '</div>'
    + '<div class="divider"></div><p class="pane-note" style="margin:0">' + T('想看谁和谁有什么牵连？到「关系」里看关系图，每条线都能点回原文句子。', 'Want to see who is tied to whom? Open “Relations” for the map — every line links back to the sentence it came from.') + '</p>';
}

/* ================= story pane ================= */
function renderStory(){
  var box = $('#pane-story'); if (!box || !BOOK) return;
  if (!MODEL){ box.innerHTML = ''; return; }
  var st = buildStory(BOOK, MODEL);
  var nCh = BOOK.chapters.length;
  var castHtml = st.cast.slice(0, 10).map(function(c){
    var cc = {};
    c.chs.forEach(function(x){ cc[x.ci] = x.n; });
    var cells = '';
    for (var i = 0; i < nCh; i++){
      var n = cc[i] || 0;
      cells += n
        ? '<button class="sm-cell l' + (n >= 5 ? 3 : (n >= 3 ? 2 : 1)) + '" data-act="goCh" data-i="' + i + '" title="' + escAttr(T('{1} · 第 {2} 章 ×{3}', '{1} · ch. {2} ×{3}', c.name, i + 1, n)) + '">' + (i + 1) + '</button>'
        : '<span class="sm-cell off">' + (i + 1) + '</span>';
    }
    return '<div class="sm-row"><button class="sm-name" data-act="charPop" data-cid="' + escAttr(c.id) + '" title="' + escAttr(c.name) + '">' + escHtml(c.name) + '</button><div class="sm-cells">' + cells + '</div></div>';
  }).join('');
  var chHtml = st.chapters.map(function(sc){
    var chips = sc.chars.slice(0, 8).map(function(x){
      return '<button class="st-chip" data-act="charPop" data-cid="' + escAttr(x.id) + '">' + escHtml(x.name) + ' <i>×' + x.n + '</i></button>';
    }).join('');
    var facts = sc.facts.map(function(x){
      return '<button class="st-fact" data-act="factGo" data-i="' + x.idx + '">' + stmtHTML(x.fact, null) + '</button>';
    }).join('');
    var keys = sc.keys.map(function(q){
      return '<button class="st-key" data-act="quoteGo" data-ch="' + sc.ci + '" data-q="' + escAttr(q) + '">“' + escHtml(q) + '”</button>';
    }).join('');
    return '<div class="story-ch">'
      + '<button class="story-title' + (sc.ci === cur.ch ? ' on' : '') + '" data-act="goCh" data-i="' + sc.ci + '"><span class="toc-num">' + (sc.ci + 1) + '</span><span>' + escHtml(sc.title) + '</span></button>'
      + (chips ? '<div class="st-line"><span class="st-lab">' + T('出场', 'Here') + '</span><div class="st-chips">' + chips + '</div></div>' : '')
      + (facts ? '<div class="st-line"><span class="st-lab">' + T('关系线索', 'Clue') + '</span><div class="st-chips">' + facts + '</div></div>' : '')
      + (keys ? '<div class="st-line st-keys"><span class="st-lab">' + T('关键句', 'Key line') + '</span><div class="st-quotes">' + keys + '</div></div>' : '')
      + '</div>';
  }).join('');
  box.innerHTML = '<p class="pane-note">' + T('按章梳理「谁出场 · 关系线索 · 关键句」，由离线规则摘录，只作阅读回顾与定位，<b>不是完整摘要</b>，可能漏掉线索，请以原文为准。点标题、人物或句子可跳转。', 'Chapter by chapter: who appears, relation clues and key lines, excerpted by offline rules for review and navigation. <b>Not a full summary</b> — clues may be missed; trust the text itself. Click a title, name or line to jump.') + '</p>'
    + (castHtml ? '<div class="sec-title">' + T('人物出场', 'Who appears where') + '</div><div class="story-cast">' + castHtml + '</div>' : '')
    + '<div class="sec-title" style="margin-top:14px">' + T('分章脉络', 'Chapter threads') + '</div>'
    + (chHtml || '<div class="empty">' + T('这本书还没有章节。', 'This book has no chapters yet.') + '</div>');
}
/* ================= 1.3 人物关系图：模型抽取 + 手动编辑 =================
   离线规则打底；可以用伴读接口 / 本机模型按章分批抽取人物与关系（每条关系都要能在原文找到原句），
   也可以手动添加人物、别名、关系，删除任何一条关系。模型结果存在书里（BOOK.relAI），手动编辑存 BOOK.relUser。
   合并后的模型只体现在 MODEL 上，离线基础模型保留在 BASE_MODEL；md: 缓存只存基础模型。 */
var RELAI = {run: false, stop: false, stopped: false, seq: 0, chunks: [], idx: 0, ok: 0, fail: 0, dropped: 0, addedP: 0, addedR: 0, err: '', abort: null, done: null};
var REL_AI_CHUNK = 1800, REL_AI_MAX = 40;

function relKey(sub, rel, obj){ return String(sub) + '|' + String(rel) + '|' + String(obj); }
function relUserStore(){
  if (!BOOK) return {rels: [], del: []};
  if (!BOOK.relUser) BOOK.relUser = {rels: [], del: []};
  if (!BOOK.relUser.rels) BOOK.relUser.rels = [];
  if (!BOOK.relUser.del) BOOK.relUser.del = [];
  return BOOK.relUser;
}
function relAIStore(){
  if (!BOOK) return null;
  if (!BOOK.relAI) BOOK.relAI = {ts: 0, model: '', chars: [], rels: [], chapters: {}};
  var a = BOOK.relAI;
  if (!a.chars) a.chars = [];
  if (!a.rels) a.rels = [];
  if (!a.chapters) a.chapters = {};
  return a;
}
function relSrcList(f){
  return (f && f.srcs && f.srcs.length) ? f.srcs : [((f && f.src) || 'offline')];
}
function relSrcLabel(f, short){
  var m = {offline: ['离线规则', 'rule'], ai: ['模型', 'model'], user: ['手动', 'manual']};
  return relSrcList(f).map(function(s){ var x = m[s] || [s, s]; return short ? x[1] : x[0]; }).join('+');
}
function relSrcTag(f){
  var ss = relSrcList(f), main = ss.indexOf('user') >= 0 ? 'user' : (ss.indexOf('ai') >= 0 ? 'ai' : 'offline');
  return '<span class="rel-src s-' + main + '" title="' + escAttr(T('这条关系的来源', 'Where this relation comes from')) + '">' + escHtml(relSrcLabel(f, false)) + '</span>';
}
function relDelBtn(idx){
  return '<button type="button" class="lnk rel-x" data-act="relDel" data-i="' + idx + '" title="' + escAttr(T('删除这条关系', 'Remove this relation')) + '">' + T('删除', 'Remove') + '</button>';
}
function relEditBtn(idx){
  return '<button type="button" class="lnk rel-e" data-act="relEdit" data-i="' + idx + '" title="' + escAttr(T('修改这条关系', 'Edit this relation')) + '">' + T('编辑', 'Edit') + '</button>';
}
function relBase(){ return BASE_MODEL || MODEL || emptyModel(); }
function relCloneBase(base){
  base = base || emptyModel();
  var m = {};
  for (var k in base){ if (k === '_re') continue; m[k] = base[k]; }
  m.chars = (base.chars || []).map(function(c){ return {id: c.id, name: c.name, aliases: (c.aliases || []).slice(), count: c.count || 0, first: c.first || null, src: c.src || 'offline'}; });
  m.byId = {}; m.chars.forEach(function(c){ m.byId[c.id] = c; });
  m.names = m.chars.map(function(c){ return c.id; });
  m.facts = (base.facts || []).map(function(f){
    return {sub: f.sub, obj: f.obj, rel: f.rel, ev: (f.ev || []).map(function(e){ return {ch: e.ch, quote: e.quote}; }), src: 'offline', srcs: ['offline']};
  });
  m.co = base.co || [];
  m.aliasMap = {}; var am = base.aliasMap || {}; for (var a in am) m.aliasMap[a] = am[a];
  m.chCounts = {}; var cc = base.chCounts || {}; for (var id in cc) m.chCounts[id] = Object.assign({}, cc[id]);
  m.tokens = (base.tokens || []).slice();
  m._src = base._src || '';
  return m;
}
function relAddAliasTo(m, c, a){
  a = String(a || '').trim(); if (!a || a === c.id) return;
  if (m.aliasMap[a] && m.aliasMap[a] !== c.id) return;
  if (m.byId[a] && a !== c.id) return;
  if (c.aliases.indexOf(a) < 0) c.aliases.push(a);
  m.aliasMap[a] = c.id;
}
function relEnsureChar(m, name, aliases, note){
  name = String(name || '').trim(); if (!name || name.length > 24) return '';
  var c = m.byId[name];
  if (!c && m.aliasMap[name]) c = m.byId[m.aliasMap[name]];
  if (!c){
    var als = (aliases || []).map(function(x){ return String(x || '').trim(); }).filter(Boolean);
    for (var i = 0; i < als.length && !c; i++){ if (m.byId[als[i]]) c = m.byId[als[i]]; else if (m.aliasMap[als[i]]) c = m.byId[m.aliasMap[als[i]]]; }
  }
  if (c){
    relAddAliasTo(m, c, name);
    (aliases || []).forEach(function(x){ relAddAliasTo(m, c, x); });
    if (note && !c.note) c.note = String(note).slice(0, 60);
    return c.id;
  }
  c = {id: name, name: name, aliases: [], count: 0, first: null, src: 'ai', note: note ? String(note).slice(0, 60) : ''};
  m.chars.push(c); m.byId[name] = c; m.names.push(name); m.aliasMap[name] = name;
  (aliases || []).forEach(function(x){ relAddAliasTo(m, c, x); });
  return name;
}
function relApplyExtras(base){
  var m = relCloneBase(base || emptyModel());
  if (!BOOK) return m;
  var ur = BOOK.relUser || null, ai = BOOK.relAI || null;
  var del = {}; if (ur && ur.del) ur.del.forEach(function(k){ del[k] = 1; });
  var factMap = {}, facts = [];
  function addSrc(f, s){ if (f.srcs.indexOf(s) < 0) f.srcs.push(s); if (s === 'user') f.src = 'user'; else if (f.src === 'offline' && s === 'ai') f.src = 'ai'; }
  function addEv(f, ch, quote){ quote = String(quote || '').trim(); if (!quote) return; if (f.ev.length >= 6) return; if (f.ev.some(function(e){ return e.quote === quote; })) return; f.ev.push({ch: (typeof ch === 'number' ? ch : -1), quote: quote}); }
  (m.facts || []).forEach(function(f){
    var k = relKey(f.sub, f.rel, f.obj); if (del[k]) return;
    if (factMap[k]) return;
    factMap[k] = f; facts.push(f);
  });
  function resolve(name){
    name = String(name || '').trim(); if (!name) return '';
    if (m.byId[name]) return name;
    if (m.aliasMap[name] && m.byId[m.aliasMap[name]]) return m.aliasMap[name];
    return '';
  }
  var ign = {}; if (BOOK.ignore) BOOK.ignore.forEach(function(n){ ign[n] = 1; });
  if (ai && ai.chars) ai.chars.forEach(function(p){ if (p && p.name && !ign[p.name]) relEnsureChar(m, p.name, p.aliases || [], p.note || ''); });
  // 1.5.1：用户移除过的别名不再计入（含模型带来的别名）
  var adf = BOOK.aliasDel || {};
  Object.keys(adf).forEach(function(cid){
    var c = m.byId[cid]; if (!c) return;
    var hd = adf[cid] || []; if (!hd.length) return;
    c.aliases = (c.aliases || []).filter(function(a){ return hd.indexOf(a) < 0; });
    hd.forEach(function(a){ if (m.aliasMap[a] === cid) delete m.aliasMap[a]; });
  });
  var newOnes = m.chars.filter(function(c){ return c.src === 'ai'; });
  if (newOnes.length){
    var newMap = {};
    newOnes.forEach(function(c){ newMap[c.id] = c.id; (c.aliases || []).forEach(function(a){ if (!newMap[a]) newMap[a] = c.id; }); });
    var ntoks = Object.keys(newMap).sort(byLenDesc);
    if (ntoks.length && BOOK.chapters){
      var nre = new RegExp(ntoks.map(escRe).join('|'), 'g');
      for (var ci = 0; ci < BOOK.chapters.length; ci++){
        var tx = String(BOOK.chapters[ci].text || ''); if (!tx) continue;
        nre.lastIndex = 0; var mm;
        while ((mm = nre.exec(tx))){
          var cid = newMap[mm[0]]; if (!cid) continue;
          var c = m.byId[cid]; if (!c) continue;
          c.count++;
          var cm = m.chCounts[cid] || (m.chCounts[cid] = {}); cm[ci] = (cm[ci] || 0) + 1;
          if (!c.first) c.first = {ch: ci, quote: sentAt(tx, mm.index)};
        }
      }
    }
  }
  function putRel(subName, rel, objName, evs, src){
    var sub = resolve(subName), obj = resolve(objName);
    rel = String(rel || '').trim();
    if (!sub || !obj || sub === obj || !rel) return;
    var k = relKey(sub, rel, obj); if (del[k]) return;
    var f = factMap[k];
    if (!f){ f = {sub: sub, obj: obj, rel: rel, ev: [], src: src, srcs: [src]}; factMap[k] = f; facts.push(f); }
    addSrc(f, src);
    (evs || []).forEach(function(e){ addEv(f, e && e.ch, e && e.quote); });
  }
  if (ai && ai.rels) ai.rels.forEach(function(r){ putRel(r.a, r.rel, r.b, r.ev || [], 'ai'); });
  if (ur && ur.rels) ur.rels.forEach(function(r){ putRel(r.sub, r.rel, r.obj, (r.quote ? [{ch: r.ch, quote: r.quote}] : []), 'user'); });
  m.facts = facts;
  m.tokens = Object.keys(m.aliasMap).sort(byLenDesc);
  m._src = m.tokens.map(escRe).join('|');
  delete m._re;
  m.chars.sort(function(a, b){ return (b.count || 0) - (a.count || 0) || String(a.name).localeCompare(String(b.name)); });
  m.names = m.chars.map(function(c){ return c.id; });
  return m;
}
function relRefreshModel(full){
  if (!BOOK || !BASE_MODEL) return;
  MODEL = relApplyExtras(BASE_MODEL);
  STORY_CACHE = null; GINFO = null;
  if (full){
    hidePop();
    try{ renderReader(true); }catch(e){}
    if (SIDE_OPEN) renderPane(SIDE_TAB);
  }
}

/* ---------- 手动：添加人物、加别名、加关系、删关系 ---------- */
function relSplitAliases(s){
  return String(s || '').split(/[、,，;；\n]+/).map(function(x){ return String(x || '').trim(); }).filter(function(x){ return x && x.length <= 24; });
}
function relAfterDataChange(){
  GINFO = null; STORY_CACHE = null;
  hidePop();
  try{ renderReader(true); }catch(e){}
  try{ updateTitle(); }catch(e){}
  if (SIDE_OPEN) renderPane(SIDE_TAB);
  try{ saveBookRemote(); }catch(e){}
}
function relAddPersonRecord(name, aliases){
  if (!BOOK) return {ok: false, err: T('先打开一本书', 'Open a book first.')};
  name = String(name || '').trim().replace(/\s+/g, ' ');
  if (!name || name.length > 24) return {ok: false, err: T('名字请填 1–24 个字', 'Enter a name of 1–24 characters.')};
  var al = relSplitAliases(aliases).filter(function(a){ return a !== name; });
  var ex = (MODEL && MODEL.byId[name]) ? MODEL.byId[name] : ((MODEL && charByName) ? charByName(name) : null);
  if (ex && !al.length) return {ok: false, err: T('「{1}」已经在人物列表里了；要加别名请点人物卡里的「编辑别名」', '“{1}” is already in the list; use “Edit aliases” on the character card to add other names.', ex.name)};
  BOOK.manual = BOOK.manual || {};
  if (ex){
    var arr0 = BOOK.manual[ex.id] || (BOOK.manual[ex.id] = []);
    if (name !== ex.id && arr0.indexOf(name) < 0) arr0.push(name);
    al.forEach(function(a){ if (a !== ex.id && arr0.indexOf(a) < 0) arr0.push(a); });
  } else {
    var arr = BOOK.manual[name] || (BOOK.manual[name] = []);
    al.forEach(function(a){ if (arr.indexOf(a) < 0) arr.push(a); });
  }
  if (BOOK.ignore && BOOK.ignore.length){
    var drop = {}; drop[name] = 1; al.forEach(function(a){ drop[a] = 1; });
    BOOK.ignore = BOOK.ignore.filter(function(x){ return !drop[x]; });
  }
  if (BOOK.aliasDel) relClearHiddenAlias(ex ? ex.id : name, [name].concat(al));
  try{ reanalyze(); }catch(e){ return {ok: false, err: String((e && e.message) || e)}; }
  relAfterDataChange();
  return {ok: true, id: ex ? ex.id : name, n: al.length};
}
function relClearHiddenAlias(cid, words){
  if (!BOOK.aliasDel || !BOOK.aliasDel[cid]) return;
  var hd = BOOK.aliasDel[cid];
  (words || []).forEach(function(a){ var i = hd.indexOf(a); if (i >= 0) hd.splice(i, 1); });
  if (!hd.length) delete BOOK.aliasDel[cid];
}
function relAddAliases(cid, aliases){
  if (!BOOK || !MODEL || !MODEL.byId[cid]) return {ok: false, err: T('找不到这个人物', 'Character not found.')};
  var c = MODEL.byId[cid];
  var al = relSplitAliases(aliases).filter(function(a){ return a && a !== cid; });
  if (!al.length) return {ok: false, err: T('请填别名', 'Enter an alias.')};
  BOOK.manual = BOOK.manual || {};
  var arr = BOOK.manual[cid] || (BOOK.manual[cid] = []);
  var added = 0;
  al.forEach(function(a){
    if (arr.indexOf(a) < 0) arr.push(a);
    if (c.aliases.indexOf(a) < 0) added++;
    if (BOOK.manual[a]){ BOOK.manual[a].forEach(function(x){ if (x !== cid && arr.indexOf(x) < 0) arr.push(x); }); delete BOOK.manual[a]; }
  });
  if (!added) return {ok: false, err: T('这些称呼已经在人物卡里了', 'Already listed for this character.')};
  if (BOOK.ignore && BOOK.ignore.length) BOOK.ignore = BOOK.ignore.filter(function(x){ return al.indexOf(x) < 0; });
  relClearHiddenAlias(cid, al);
  try{ reanalyze(); }catch(e){ return {ok: false, err: String((e && e.message) || e)}; }
  relAfterDataChange();
  return {ok: true, n: added};
}
/* 1.5.1：整体保存某个人的别名列表（新增 / 改名 / 移除）；移除过的记进 BOOK.aliasDel，不再被规则或模型认回来 */
function relSetAliases(cid, aliases){
  if (!BOOK || !MODEL || !MODEL.byId[cid]) return {ok: false, err: T('找不到这个人物', 'Character not found.')};
  var c = MODEL.byId[cid];
  var raw = relSplitAliases(aliases), want = [];
  raw.forEach(function(a){ if (a && a !== cid && want.indexOf(a) < 0) want.push(a); });
  var cur = (c.aliases || []).slice();
  var removed = cur.filter(function(a){ return want.indexOf(a) < 0; });
  var added = want.filter(function(a){ return cur.indexOf(a) < 0; });
  if (!removed.length && !added.length) return {ok: true, same: true};
  BOOK.manual = BOOK.manual || {};
  BOOK.aliasDel = BOOK.aliasDel || {};
  removed.forEach(function(a){
    var arr = BOOK.manual[cid];
    if (arr){ var i = arr.indexOf(a); if (i >= 0) arr.splice(i, 1); }
    var hd = BOOK.aliasDel[cid] || (BOOK.aliasDel[cid] = []);
    if (hd.indexOf(a) < 0) hd.push(a);
  });
  var arr = BOOK.manual[cid] || (BOOK.manual[cid] = []);
  var addN = 0;
  added.forEach(function(a){
    relClearHiddenAlias(cid, [a]);
    if (arr.indexOf(a) < 0){ arr.push(a); addN++; }
    if (BOOK.manual[a] && a !== cid){
      BOOK.manual[a].forEach(function(x){ if (x !== cid && arr.indexOf(x) < 0) arr.push(x); });
      delete BOOK.manual[a];
    }
  });
  if (BOOK.ignore && BOOK.ignore.length) BOOK.ignore = BOOK.ignore.filter(function(x){ return added.indexOf(x) < 0; });
  if (BOOK.aliasDel[cid] && !BOOK.aliasDel[cid].length) delete BOOK.aliasDel[cid];
  try{ reanalyze(); }catch(e){ return {ok: false, err: String((e && e.message) || e)}; }
  relAfterDataChange();
  return {ok: true, added: addN, removed: removed.length};
}
function relFindQuoteInBook(q){
  if (!BOOK) return null;
  q = String(q || '').trim(); if (!q) return null;
  var probe = q.length > 48 ? q.slice(0, 48) : q;
  function scan(ci){
    var t = String(BOOK.chapters[ci].text || '');
    var at = t.indexOf(q); if (at < 0) at = t.indexOf(probe);
    if (at < 0) return null;
    var sn = sentAt(t, at) || q;
    if (sn.length > 160) sn = sn.slice(0, 160);
    return {ch: ci, quote: sn};
  }
  var r = scan(cur.ch); if (r) return r;
  for (var ci = 0; ci < BOOK.chapters.length; ci++){ if (ci === cur.ch) continue; r = scan(ci); if (r) return r; }
  return null;
}
function relDeleteKey(sub, rel, obj){
  if (!BOOK) return;
  var ur = relUserStore(), key = relKey(sub, rel, obj);
  ur.rels = ur.rels.filter(function(r){ return relKey(r.sub, r.rel, r.obj) !== key; });
  if (ur.del.indexOf(key) < 0) ur.del.push(key);
  if (BOOK.relAI && BOOK.relAI.rels) BOOK.relAI.rels = BOOK.relAI.rels.filter(function(r){ return relKey(r.a, r.rel, r.b) !== key; });
  relRefreshModel(true);
  try{ saveBookRemote(); }catch(e){}
  toast(T('已删除「{1} 是 {2} 的 {3}」；需要的话可手动加回，或用模型重新分析', 'Removed “{1} is {2}’s {3}”; add it back by hand or re-run the model if needed.', sub, obj, rel), 2600);
}
function relDeleteFactAt(idx){
  if (!MODEL) return;
  var f = MODEL.facts[idx]; if (!f) return;
  relDeleteKey(f.sub, f.rel, f.obj);
}
function relAddManual(a, b, word, quote){
  if (!BOOK || !MODEL || !MODEL.byId[a] || !MODEL.byId[b]) return {ok: false, err: T('请选择两个人物', 'Pick two characters.')};
  if (a === b) return {ok: false, err: T('两边不能是同一个人', 'Pick two different characters.')};
  word = String(word || '').trim().replace(/^的+|的+$/g, '').slice(0, 12);
  if (!word) return {ok: false, err: T('请填关系词', 'Enter a relation word.')};
  var loc = null; quote = String(quote || '').trim();
  if (quote) loc = relFindQuoteInBook(quote);
  var ur = relUserStore(), key = relKey(a, word, b);
  ur.del = ur.del.filter(function(k){ return k !== key; });
  if (ur.rels.some(function(r){ return relKey(r.sub, r.rel, r.obj) === key; })) return {ok: true, dup: true, notFound: !!quote && !loc};
  ur.rels.push({id: uid('ur'), sub: a, rel: word, obj: b, quote: quote, ch: (loc ? loc.ch : -1), ts: Date.now()});
  relRefreshModel(true);
  try{ saveBookRemote(); }catch(e){}
  return {ok: true, notFound: !!quote && !loc};
}
/* 1.4.1 加关系弹窗：人物可打字搜索（含手动加的人物与别名），默认带出当前人物 */
var RPICK = {a: '', b: ''};
var REDIT = null;
function relPickName(cid){
  var c = MODEL && MODEL.byId && MODEL.byId[cid];
  return c ? c.name : '';
}
function relPickMatch(q){
  var chars = (MODEL && MODEL.chars) || [];
  q = String(q || '').trim().toLowerCase();
  var out = [];
  for (var i = 0; i < chars.length; i++){
    var c = chars[i];
    if (!c || !c.name) continue;
    var nm = String(c.name), low = nm.toLowerCase();
    var hay = (low + ' ' + (c.aliases || []).join(' ')).toLowerCase();
    var sc = -1;
    if (!q) sc = 0;
    else if (low === q) sc = 100;
    else if (low.indexOf(q) === 0) sc = 80;
    else if (low.indexOf(q) > 0) sc = 60;
    else if (hay.indexOf(q) >= 0) sc = 40;
    if (sc < 0) continue;
    if (c.count === 0) sc += 8; // 手动添加、还没在正文出现的排前些
    out.push({c: c, s: sc});
  }
  out.sort(function(x, y){ return (y.s - x.s) || ((y.c.count || 0) - (x.c.count || 0)); });
  return out.slice(0, 60).map(function(x){ return x.c; });
}
function relPickListHTML(which, q){
  var cs = relPickMatch(q);
  if (!cs.length){
    return '<div class="rel-pick-empty">' + T('没找到这个名字。名单里真没有的话，先关掉这个窗口点「＋ 加人物」；正文里选中名字也可以直接标为人名。', 'No match. To add a new character, close this and press “Add character”; you can also mark a selected name in the text.') + '</div>';
  }
  var cur = RPICK[which] || '';
  return cs.map(function(c){
    var man = c.count === 0;
    var al = (c.aliases && c.aliases.length) ? '<span class="ali">' + escHtml(c.aliases.slice(0, 4).join(LANG === 'en' ? ', ' : '、')) + '</span>' : '';
    return '<button type="button" class="rel-pick-item' + (c.id === cur ? ' on' : '') + '" data-act="relPickItem" data-which="' + which + '" data-cid="' + escAttr(c.id) + '"><span>' + escHtml(c.name) + (man ? ' <em class="rel-pick-man">' + T('手动', 'manual') + '</em>' : '') + '</span>' + al + '</button>';
  }).join('');
}
function relPickRender(which){
  var inp = $(which === 'a' ? '#relEditA' : '#relEditB');
  var box = $(which === 'a' ? '#relPickListA' : '#relPickListB');
  if (!inp || !box) return;
  var ob = $(which === 'a' ? '#relPickListB' : '#relPickListA');
  if (ob) ob.classList.remove('open');
  // 输入框里还是默认带出的人名（用户没改过）时，列出全部候选；用户一改字就按输入过滤
  var q = inp.value;
  if (RPICK[which] && relPickName(RPICK[which]) === q) q = '';
  box.innerHTML = relPickListHTML(which, q);
  box.classList.add('open');
}
function relPickClose(){
  $$('.rel-pick-list.open').forEach(function(b){ b.classList.remove('open'); });
}
function relPickChoose(which, cid){
  var c = MODEL && MODEL.byId && MODEL.byId[cid];
  if (!c) return;
  var inp = $(which === 'a' ? '#relEditA' : '#relEditB');
  if (inp) inp.value = c.name;
  RPICK[which] = cid;
  relPickClose();
}
/* 1.5.1：通用的人物搜索选择器（「标为人名 / 别名」→ 并入已有人物；人物卡 → 把 TA 并入所选人物） */
var CPK = {cur: {}, excl: {}};
function cpickInputId(key){ return key === 'merge' ? 'mergeSel' : 'mkNameTarget'; }
function cpickListId(key){ return key === 'merge' ? 'mergePickList' : 'mkPickList'; }
function cpickMatch(key, q){
  var ex = CPK.excl[key] || '';
  return relPickMatch(q).filter(function(c){ return c.id !== ex; });
}
function cpickListHTML(key, q){
  var cs = cpickMatch(key, q);
  if (!cs.length){
    return '<div class="rel-pick-empty">' + T('没找到这个名字。名单里真没有的话，先关掉这个窗口点「＋ 加人物」手动添加。', 'No match. If the character is not in the list yet, close this and press “Add character”.') + '</div>';
  }
  var cur = CPK.cur[key] || '';
  return cs.map(function(c){
    var man = c.count === 0;
    var al = (c.aliases && c.aliases.length) ? '<span class="ali">' + escHtml(c.aliases.slice(0, 4).join(LANG === 'en' ? ', ' : '、')) + '</span>' : '';
    return '<button type="button" class="rel-pick-item' + (c.id === cur ? ' on' : '') + '" data-act="cpickItem" data-key="' + key + '" data-cid="' + escAttr(c.id) + '"><span>' + escHtml(c.name) + (man ? ' <em class="rel-pick-man">' + T('手动', 'manual') + '</em>' : '') + '</span>' + al + '</button>';
  }).join('');
}
function cpickRender(key){
  var inp = $('#' + cpickInputId(key)), box = $('#' + cpickListId(key));
  if (!inp || !box) return;
  var ob = $('#' + cpickListId(key === 'merge' ? 'mk' : 'merge')); if (ob) ob.classList.remove('open');
  var q = inp.value;
  if (CPK.cur[key] && relPickName(CPK.cur[key]) === q) q = '';
  box.innerHTML = cpickListHTML(key, q);
  box.classList.add('open');
}
function cpickClose(key){ var box = $('#' + cpickListId(key)); if (box) box.classList.remove('open'); }
function cpickChoose(key, cid){
  var c = MODEL && MODEL.byId && MODEL.byId[cid]; if (!c) return;
  var inp = $('#' + cpickInputId(key)); if (inp) inp.value = c.name;
  CPK.cur[key] = cid;
  cpickClose(key);
}
function cpickResolve(key){
  var inp = $('#' + cpickInputId(key));
  var txt = String((inp && inp.value) || '').trim();
  if (!txt) return '';
  var cur = CPK.cur[key];
  if (cur && MODEL.byId && MODEL.byId[cur] && MODEL.byId[cur].name === txt) return cur;
  var c = (MODEL.byId && MODEL.byId[txt]) || charByName(txt);
  if (c) return c.id;
  var cs = cpickMatch(key, txt), seen = {}, one = null, n = 0;
  cs.forEach(function(x){ if (!seen[x.id]){ seen[x.id] = 1; n++; one = x; } });
  return n === 1 ? one.id : '';
}
function relPickResolve(which){
  var inp = $(which === 'a' ? '#relEditA' : '#relEditB');
  var txt = String((inp && inp.value) || '').trim();
  if (!txt) return '';
  var cur = RPICK[which];
  if (cur && MODEL.byId && MODEL.byId[cur] && MODEL.byId[cur].name === txt) return cur;
  var c = (MODEL.byId && MODEL.byId[txt]) || charByName(txt);
  if (c){ RPICK[which] = c.id; return c.id; }
  var cs = relPickMatch(txt), hit = {}, one = null, n = 0;
  cs.forEach(function(x){ if (!hit[x.id]){ hit[x.id] = 1; n++; one = x; } });
  if (n === 1){ RPICK[which] = one.id; return one.id; }
  return '';
}
function relPickBind(){
  ['a', 'b'].forEach(function(which){
    var inp = $(which === 'a' ? '#relEditA' : '#relEditB');
    if (!inp) return;
    inp.addEventListener('input', function(){
      if (RPICK[which] && relPickName(RPICK[which]) !== inp.value) RPICK[which] = '';
      relPickRender(which);
    });
    inp.addEventListener('focus', function(){
      // 全选已带出的人名：手机键盘一打字就直接替换，不用先手删
      try{ inp.select(); }catch(e){}
      relPickRender(which);
    });
  });
  var mb = $('#modalMask .modal-body');
  if (mb) mb.addEventListener('click', function(e){
    var t = e.target;
    if (!t || !t.closest || !t.closest('.rel-pick')) relPickClose();
  });
}
function relEditOpen(a, b, editIdx){
  if (!BOOK || !MODEL || !MODEL.chars.length){ toast(T('先打开一本书，并至少有一个可识别（或手动添加）的人物', 'Open a book with at least one character first.')); return; }
  var chars = MODEL.chars;
  var ed = null;
  if (typeof editIdx === 'number' && editIdx >= 0 && MODEL.facts && MODEL.facts[editIdx]) ed = MODEL.facts[editIdx];
  if (ed){ a = ed.sub; b = ed.obj; }
  if (!a || !MODEL.byId[a]) a = (b && MODEL.byId[b]) ? b : chars[0].id;
  if (!b || !MODEL.byId[b]) b = (chars[0].id === a ? (chars[1] ? chars[1].id : a) : chars[0].id);
  REDIT = ed ? editIdx : null;
  RPICK = {a: a, b: b};
  var wtip = T('关系词：师父、表妹、仇人…可自己填', 'Relation: mentor, cousin, enemy… or type your own');
  var chips = ['师父', '父亲', '母亲', '儿子', '女儿', '哥哥', '姐姐', '弟弟', '妹妹', '丈夫', '妻子', '朋友', '仇人', '邻居'];
  var chipHtml = LANG === 'en' ? '' : '<div class="rel-word-chips">' + chips.map(function(w){ return '<button type="button" class="rel-word-chip" data-act="relWordPick" data-w="' + escAttr(w) + '">' + escHtml(w) + '</button>'; }).join('') + '</div>';
  var note = ed
    ? T('修改这条关系：可以改人物、关系词或原文依据；保存后会替换原来那条（改过的关系来源标为「手动」，以后随时可再改或删）。', 'Edit this relation: change the people, the relation word or the quoted evidence; saving replaces the old one (an edited relation is marked “manual” and can be edited or removed again any time).')
    : T('手动补一条关系：先在「谁 / 谁的」里打字搜名字（点候选即可；只对得上一个人时不点也行），再填关系词，可附一句原文依据（会检查是否在书里）。保存后马上画进关系图，来源标为「手动」，随时可改可删。', 'Add a relation by hand: type to search a name in “who / whose” (tap a suggestion, or leave it when only one matches), fill in the relation word, optionally with a sentence from the book (checked against the text). It shows on the map right away, marked “manual”, and can be edited or removed any time.');
  var w0 = ed ? String(ed.rel || '') : '';
  var q0 = ed && ed.ev && ed.ev[0] ? String(ed.ev[0].quote || '') : '';
  var html = '<p class="pane-note">' + note + '</p>'
    + '<div class="rel-pick-row">'
    + '<div class="rel-pick"><input type="text" id="relEditA" class="rel-pick-in" autocomplete="off" maxlength="24" value="' + escAttr(relPickName(a)) + '" placeholder="' + escAttr(T('谁：打字搜名字', 'Who: type to search')) + '" aria-label="' + escAttr(T('人物一', 'First character')) + '"><div class="rel-pick-list" id="relPickListA"></div></div>'
    + '<span class="rel-mid">' + T('是', 'is') + '</span>'
    + '<div class="rel-pick rp-b"><input type="text" id="relEditB" class="rel-pick-in" autocomplete="off" maxlength="24" value="' + escAttr(relPickName(b)) + '" placeholder="' + escAttr(T('谁的：打字搜名字', 'Whose: type to search')) + '" aria-label="' + escAttr(T('人物二', 'Second character')) + '"><div class="rel-pick-list" id="relPickListB"></div></div>'
    + '<span class="rel-mid">' + T('的', '’s') + '</span>'
    + '</div>'
    + '<div class="field-row"><input type="text" id="relEditWord" list="relWords" maxlength="12" value="' + escAttr(w0) + '" placeholder="' + escAttr(wtip) + '"><datalist id="relWords">' + RELS.map(function(r){ return '<option value="' + escAttr(r) + '"></option>'; }).join('') + '</datalist></div>'
    + chipHtml
    + '<div class="field-row"><input type="text" id="relEditQuote" maxlength="160" value="' + escAttr(q0) + '" placeholder="' + escAttr(T('原文依据（可选）：从书里复制一句', 'Evidence sentence from the book (optional)')) + '"></div>'
    + '<div class="modal-foot"><button class="btn" data-act="closeModal">' + T('取消', 'Cancel') + '</button><button class="btn primary" data-act="relEditSave">' + (ed ? T('保存修改', 'Save changes') : T('保存关系', 'Save relation')) + '</button></div>';
  openModal(ed ? T('编辑关系', 'Edit relation') : T('手动添加关系', 'Add a relation by hand'), html);
  relPickBind();
}
function relEditFactOpen(idx){
  if (!MODEL || !MODEL.facts || !MODEL.facts[idx]){ toast(T('找不到这条关系，可能已被删除', 'Relation not found (it may have been removed).')); return; }
  var f = MODEL.facts[idx];
  relEditOpen(f.sub, f.obj, idx);
}
function relEditSave(){
  var a = relPickResolve('a'), b = relPickResolve('b');
  if (!a || !b){ toast(T('两个人物都要从名单里选：在「谁 / 谁的」框里打字，再点一下候选名字', 'Pick both characters from the list: type in the “who / whose” fields and tap a suggestion.'), 3200); return; }
  var w = ($('#relEditWord') || {}).value, q = ($('#relEditQuote') || {}).value;
  if (REDIT !== null && typeof REDIT === 'number'){
    var idx = REDIT; REDIT = null;
    var r2 = relEditFact(idx, a, b, w, q);
    if (!r2.ok){ toast(r2.err || T('保存失败', 'Could not save.')); return; }
    closeModal();
    if (r2.same) toast(T('没有改动', 'No changes.'));
    else if (r2.dup) toast(T('已保存；新的关系词和另一条关系重复了，请在图上确认', 'Saved; the new wording matches another relation — check the map.'), 3000);
    else if (r2.notFound) toast(T('已保存修改；引用的原句没在书里找到，所以没有「看原文」链接', 'Saved; the quoted sentence was not found in the text, so there is no “show in text” link.'), 3000);
    else toast(T('已保存修改', 'Relation updated.'), 2400);
    return;
  }
  var r = relAddManual(a, b, w, q);
  if (!r.ok){ toast(r.err || T('保存失败', 'Could not save.')); return; }
  closeModal();
  if (r.dup) toast(T('这条关系已经有了', 'That relation already exists.'));
  else toast(r.notFound ? T('已添加关系；引用的原句没在书里找到，所以没有「看原文」链接', 'Relation added; the quoted sentence was not found in the text, so there is no “show in text” link.') : T('已添加关系并画进关系图', 'Relation added to the map.'), 2800);
}
function relEditFact(idx, a, b, word, quote){
  if (!BOOK || !MODEL || !MODEL.byId[a] || !MODEL.byId[b]) return {ok: false, err: T('请选择两个人物', 'Pick two characters.')};
  if (a === b) return {ok: false, err: T('两边不能是同一个人', 'Pick two different characters.')};
  var f = MODEL.facts && MODEL.facts[idx]; if (!f) return {ok: false, err: T('找不到这条关系，可能已被删除', 'Relation not found (it may have been removed).')};
  word = String(word || '').trim().replace(/^的+|的+$/g, '').slice(0, 12);
  if (!word) return {ok: false, err: T('请填关系词', 'Enter a relation word.')};
  quote = String(quote || '').trim();
  var oldEv = f.ev && f.ev[0] ? String(f.ev[0].quote || '') : '';
  if (f.sub === a && f.obj === b && f.rel === word && oldEv === quote) return {ok: true, same: true};
  var ur = relUserStore();
  var oldKey = relKey(f.sub, f.rel, f.obj);
  ur.rels = ur.rels.filter(function(r){ return relKey(r.sub, r.rel, r.obj) !== oldKey; });
  if (ur.del.indexOf(oldKey) < 0) ur.del.push(oldKey);
  if (BOOK.relAI && BOOK.relAI.rels) BOOK.relAI.rels = BOOK.relAI.rels.filter(function(r){ return relKey(r.a, r.rel, r.b) !== oldKey; });
  var loc = null; if (quote) loc = relFindQuoteInBook(quote);
  var key = relKey(a, word, b);
  ur.del = ur.del.filter(function(k){ return k !== key; });
  if (ur.rels.some(function(r){ return relKey(r.sub, r.rel, r.obj) === key; })){
    relRefreshModel(true);
    try{ saveBookRemote(); }catch(e){}
    return {ok: true, dup: true, notFound: !!quote && !loc};
  }
  ur.rels.push({id: uid('ur'), sub: a, rel: word, obj: b, quote: quote, ch: (loc ? loc.ch : -1), ts: Date.now()});
  relRefreshModel(true);
  try{ saveBookRemote(); }catch(e){}
  return {ok: true, notFound: !!quote && !loc};
}
function pplAddOpen(){
  if (!BOOK){ toast(T('先打开一本书', 'Open a book first.')); return; }
  var html = '<p class="pane-note">' + T('离线规则认不出的人物（少见姓氏、西幻或音译名、只以称呼出现的人）可以在这里手动添上：填本名，再填别名 / 其他称呼（用顿号、逗号分开）。添加后正文里会标出这个名字，人物列表与关系图里也会出现。', 'If the offline rule missed someone (uncommon or translated names, characters only ever called by a title), add them here: the name, then any aliases separated by commas. The name is then marked in the text and appears in People and the relations map.') + '</p>'
    + '<div class="field-row"><input type="text" id="pplAddName" maxlength="24" placeholder="' + escAttr(T('本名，如 阿青 / 哈利·波特', 'Name, e.g. Harry Potter')) + '"></div>'
    + '<div class="field-row"><input type="text" id="pplAddAlias" maxlength="80" placeholder="' + escAttr(T('别名 / 其他称呼（可选），如 哈利、救世主', 'Aliases (optional), e.g. Harry, the Chosen One')) + '"></div>'
    + '<p class="pane-note">' + T('提示：也可以直接在正文里选中名字，右键选「标为人名 / 别名」。', 'Tip: you can also select a name in the text and right-click “Mark as a character name”.') + '</p>'
    + '<div class="modal-foot"><button class="btn" data-act="closeModal">' + T('取消', 'Cancel') + '</button><button class="btn primary" data-act="pplAddSave">' + T('添加人物', 'Add character') + '</button></div>';
  openModal(T('手动添加人物', 'Add a character'), html);
  var el = $('#pplAddName'); if (el) setTimeout(function(){ try{ el.focus(); }catch(e){} }, 40);
}
function pplAddSave(){
  var nm = ($('#pplAddName') || {}).value || '', al = ($('#pplAddAlias') || {}).value || '';
  var r = relAddPersonRecord(nm, al);
  if (!r.ok){ toast(r.err || T('添加失败', 'Could not add.')); return; }
  closeModal();
  toast(T('已添加人物「{1}」：正文里会标出这个名字', 'Added “{1}”: the name is now marked in the text.', r.id), 2600);
}
function aliasEditOpen(cid){
  var c = MODEL && MODEL.byId[cid]; if (!c) return;
  var rows = (c.aliases || []).map(function(a){
    return '<div class="alias-row"><input type="text" class="alias-row-in" maxlength="24" autocomplete="off" value="' + escAttr(a) + '" placeholder="' + escAttr(T('别名', 'Alias')) + '"><button type="button" class="alias-row-x" data-act="aliasRowDel" aria-label="' + escAttr(T('移除这个别名', 'Remove this alias')) + '" title="' + escAttr(T('移除这个别名', 'Remove this alias')) + '">×</button></div>';
  }).join('');
  var html = '<p class="pane-note">' + T('别名是「{1}」的其他称呼（小名、绰号、简称…），不是新建人物。正文里出现这些称呼会弹出同一个人的卡片；改成另一个人物的本名时会把他并进「{1}」。可以直接在框里改字，点右边的 × 移除某个别名，再点「＋ 添加别名」加新的。', 'Aliases are other names for “{1}” (pet names, nicknames, short forms…) — not new characters. In the text they open the same card; entering another character’s name merges that character into “{1}”. Edit the boxes directly, tap × to remove one, or “Add alias” to add more.', escHtml(c.name)) + '</p>'
    + '<div class="alias-list" id="aliasList">' + rows + '</div>'
    + '<div class="pane-note alias-empty" id="aliasEmpty"' + (rows ? ' style="display:none"' : '') + '>' + T('现在还没有别名。点下面「＋ 添加别名」添一个。', 'No aliases yet — press “Add alias” below.') + '</div>'
    + '<div class="btn-row"><button type="button" class="btn small" data-act="aliasRowAdd">＋ ' + T('添加别名', 'Add alias') + '</button></div>'
    + '<div class="modal-foot"><button class="btn" data-act="closeModal">' + T('取消', 'Cancel') + '</button><button class="btn primary" data-act="aliasSave" data-cid="' + escAttr(cid) + '">' + T('保存别名', 'Save aliases') + '</button></div>';
  openModal(T('「{1}」的别名', 'Aliases for “{1}”', c.name), html);
  if (!c.aliases || !c.aliases.length) aliasRowAdd();
}
function aliasRowAdd(){
  var list = $('#aliasList'); if (!list) return;
  var row = document.createElement('div'); row.className = 'alias-row';
  row.innerHTML = '<input type="text" class="alias-row-in" maxlength="24" autocomplete="off" placeholder="' + escAttr(T('如：黛玉、林妹妹（多个用顿号或逗号分开）', 'e.g. Beth, little sister (separate with commas)')) + '"><button type="button" class="alias-row-x" data-act="aliasRowDel" aria-label="' + escAttr(T('移除这个别名', 'Remove this alias')) + '">×</button>';
  list.appendChild(row);
  aliasRowsSyncEmpty();
  var inp = row.querySelector('input'); if (inp) setTimeout(function(){ try{ inp.focus(); }catch(e){} }, 30);
}
function aliasRowDel(btn){
  var row = btn && btn.closest ? btn.closest('.alias-row') : null;
  if (row && row.parentNode) row.parentNode.removeChild(row);
  aliasRowsSyncEmpty();
}
function aliasRowsSyncEmpty(){
  var list = $('#aliasList'), emp = $('#aliasEmpty');
  if (!list || !emp) return;
  emp.style.display = list.querySelectorAll('.alias-row').length ? 'none' : '';
}
function aliasSave(el){
  var cid = el.getAttribute('data-cid') || '';
  if (!BOOK || !MODEL || !MODEL.byId[cid]){ toast(T('找不到这个人物', 'Character not found.')); return; }
  var rows = $$('#aliasList .alias-row'), vals = [];
  rows.forEach(function(r){ var v = r.querySelector('input'); if (v) vals.push(v.value); });
  var r = relSetAliases(cid, vals.join('、'));
  if (!r.ok){ toast(r.err || T('保存失败', 'Could not save.')); return; }
  closeModal();
  if (r.same) toast(T('没有改动', 'No changes.'), 1800);
  else toast(T('已保存「{1}」的别名（改 / 删 {2} 个、新增 {3} 个）：正文与人物卡会一并识别', 'Saved aliases for “{1}” ({2} changed/removed, {3} added): recognised in the text and card.', cid, r.removed || 0, r.added || 0), 2800);
}
function markNameOpen(word){
  if (!BOOK || !MODEL){ toast(T('先打开一本书', 'Open a book first.')); return; }
  word = String(word || '').trim(); if (!word) return;
  var hasChars = !!(MODEL.chars && MODEL.chars.length);
  var html = '<p class="pane-note">' + T('把选中的「{1}」标成人物。离线规则没认出的人名，可以在下面作为新人物加入（全书会标出它）；如果它其实是某个人物的别称或被误拆出来的，直接并入那位人物。', 'Mark the selected “{1}” as a character. If the offline rule missed the name, add it as a new character below; if it is really an alias of someone already listed, merge it into that character.', escHtml(word)) + '</p>'
    + '<div class="sec-title">' + T('作为新人物', 'As a new character') + '</div>'
    + '<div class="field-row"><input type="text" id="mkNameMain" maxlength="24" value="' + escAttr(word) + '" placeholder="' + escAttr(T('本名', 'Name')) + '"><input type="text" id="mkNameAlias" maxlength="80" placeholder="' + escAttr(T('别名 / 其他称呼（可选）', 'Aliases (optional)')) + '"></div>'
    + '<div class="btn-row"><button class="btn primary" data-act="markNameSave">' + T('加为新人物', 'Add as a new character') + '</button></div>'
    + (hasChars ? '<div class="sec-title">' + T('或作为别名并入已有人物', 'Or merge as an alias of an existing character') + '</div>' + '<p class="pane-note">' + T('别名就是同一个人的另一个称呼（小名、绰号、简称），不是新建人物：并入后点这个词也会弹出那个人的卡片。', 'An alias is another name for the same person (pet name, nickname, short form…) — not a new character: once merged, tapping this word opens that person’s card too.') + '</p>'
      + '<div class="field-row"><div class="rel-pick"><input type="text" id="mkNameTarget" class="rel-pick-in" autocomplete="off" maxlength="24" placeholder="' + escAttr(T('打字搜人物名或别名，点候选选中', 'Type to search a name or alias, tap a suggestion')) + '"><div class="rel-pick-list" id="mkPickList"></div></div></div>'
      + '<div class="btn-row"><button class="btn" data-act="markNameMerge">' + T('并入所选人物', 'Merge into the chosen character') + '</button></div>' : '')
    + '<div class="modal-foot"><button class="btn" data-act="closeModal">' + T('取消', 'Cancel') + '</button></div>';
  CPK.cur.mk = ''; CPK.excl.mk = '';
  openModal(T('标为人名 / 别名', 'Mark as a character or alias'), html);
}
function markNameSave(){
  var nm = ($('#mkNameMain') || {}).value || '', al = ($('#mkNameAlias') || {}).value || '';
  var r = relAddPersonRecord(nm, al);
  if (!r.ok){ toast(r.err || T('添加失败', 'Could not add.')); return; }
  closeModal();
  toast(T('已把「{1}」标为人物：全书会标出这个名字', 'Marked “{1}” as a character.', r.id), 2600);
}
function markNameMerge(){
  var cid = cpickResolve('mk');
  var w = ($('#mkNameMain') || {}).value || '';
  if (!w.trim()){ toast(T('先填别名（要并入的词）', 'Enter the name to merge first.')); return; }
  if (!cid){ toast(T('先在框里打字搜名字，点候选选中要并入的人物，再点「并入所选人物」', 'Type in the box, tap a suggestion to pick the character, then press “Merge into the chosen character”.'), 3400); return; }
  var r = relAddAliases(cid, w);
  if (!r.ok){ toast(r.err || T('并入失败', 'Could not merge.')); return; }
  closeModal();
  toast(T('已把「{1}」并入「{2}」：之后点这个词会弹出同一个人的卡片', 'Merged “{1}” into “{2}”: clicking it now opens the same card.', w.trim(), cid), 2600);
}

/* ---------- 用模型抽取 / 修正关系（按章分批，只收原文找得到原句的关系） ---------- */
function relAISys(){
  var known = '';
  if (MODEL && MODEL.chars){
    if (LANG === 'en') known = MODEL.chars.slice(0, 40).map(function(c){ return c.name + ((c.aliases && c.aliases.length) ? ' (aka ' + c.aliases.slice(0, 3).join('/') + ')' : ''); }).join('; ');
    else known = MODEL.chars.slice(0, 40).map(function(c){ return c.name + ((c.aliases && c.aliases.length) ? '（' + c.aliases.slice(0, 3).join('/') + '）' : ''); }).join('、');
  }
  if (LANG === 'en'){
    var ev = RELS.map(function(r){ return REL_EN[r] || ''; }).filter(Boolean).join(', ');
    return [
      'You are a close-reading assistant analysing a passage of a novel or historical narrative. You will receive part of one chapter. Using ONLY the passage, list the characters present and the relations between them.',
      'Reply with ONLY a JSON object (no Markdown fence, no commentary):',
      '{"people":[{"name":"full name or the most complete form used","aliases":["other names, short forms, nicknames in the passage"],"note":"one short phrase on who they are (max 15 words, from the passage only)"}],"relations":[{"a":"","b":"","rel":"","quote":"a sentence copied verbatim from the passage"}]}',
      'Rules:',
      '- "a is b\'s rel": e.g. {"a":"Jon","b":"Eddard","rel":"son"} means Jon is Eddard\'s son. Do not reverse it.',
      '- Prefer these relation words: ' + ev + '. If none fits, use a short phrase (2-4 words).',
      '- quote MUST appear word for word in the passage; do not paraphrase or splice. Omit any relation you cannot support with a quoted sentence from the passage.',
      '- Only state relations explicitly written or directly implied by the wording (family, mentor, servant, spouse, friend, enemy, etc.). No guessing hidden feelings, no later chapters, no outside knowledge.',
      '- a and b must be names listed in people. One relation per entry; use [] when none.',
      (known ? ('- Names already found in this book (use the same full name when the passage refers to the same person; put variants in aliases): ' + known) : ''),
      '- If the passage has no characters or no clear relations, return {"people":[],"relations":[]}.'
    ].join('\n');
  }
  var vocab = RELS.join('、');
  return [
    '你是细读小说与史传的文本分析助手。你会收到一本书某一章的片段（可能是一章的一部分）。请只根据片段原文，列出出场人物和他们之间的关系。',
    '只输出一个 JSON 对象，不要 Markdown 代码块，不要任何解释文字。格式如下：',
    '{"people":[{"name":"人物本名或最完整的称呼","aliases":["片段里出现的其他称呼、简称、绰号、小名"],"note":"一句话说明身份（15 字以内，只据原文，不确定就留空）"}],"relations":[{"a":"","b":"","rel":"","quote":"证明这条关系的原文原句"}]}',
    '规则：',
    '- relation 的意思是「a 是 b 的 rel」。例如 {"a":"杨过","b":"小龙女","rel":"徒弟"} 表示杨过是小龙女的徒弟；不要把方向写反。',
    '- rel 优先用这些词：' + vocab + '。词表里没有的，用 2–6 字的短语（如「青梅竹马」「杀父仇人」）。',
    '- quote 必须是片段里逐字出现的一句原文，不要改写、不要拼接；片段里找不到原句支撑的关系不要输出。',
    '- 只写原文明确写出或字面上能直接认定的关系（亲属、师徒、主仆、夫妻、朋友、仇敌等）；不要推测暗恋、隐晦情感或后文；不要引入片段以外的知识。',
    '- a、b 必须用 people 里列出的 name；一个人有多个关系就写多条；没有关系就返回空数组。',
    (known ? ('- 本书已识别的部分人物（供对齐名字：片段里指同一个人时请用这里的本名，其别称放进 aliases；片段里没有的不要硬写）：' + known) : ''),
    '- 片段里没有人物或没有明确关系时，返回 {"people":[],"relations":[]}。'
  ].join('\n');
}
function relAIMessages(ck){
  var ch = (BOOK.chapters[ck.ci]) || {};
  var head = (LANG === 'en'
    ? ('Book: ' + (BOOK.title || '') + '\nChapter ' + (ck.ci + 1) + (ch.title ? ' — ' + ch.title : '') + (ck.n > 1 ? ' (part ' + (ck.k + 1) + ' of ' + ck.n + ')' : '') + '\n----- passage begins -----\n')
    : ('书名：《' + (BOOK.title || '') + '》\n章节：第 ' + (ck.ci + 1) + ' 章' + (ch.title ? '「' + ch.title + '」' : '') + (ck.n > 1 ? '（本批为第 ' + (ck.k + 1) + ' / ' + ck.n + ' 段）' : '') + '\n----- 原文开始 -----\n'));
  var tail = LANG === 'en' ? '\n----- passage ends -----' : '\n----- 原文结束 -----';
  return [{role: 'system', content: relAISys()}, {role: 'user', content: head + ck.text + tail}];
}
function relAIChunks(list, size){
  var out = [];
  list.forEach(function(ci){
    var ch = BOOK.chapters[ci]; if (!ch) return;
    var t = String(ch.text || '').replace(/\r/g, '');
    var parts = [], cur = '';
    t.split(/\n+/).forEach(function(raw){
      var p = String(raw || '').trim(); if (!p) return;
      while (p.length > size){ if (cur){ parts.push(cur); cur = ''; } parts.push(p.slice(0, size)); p = p.slice(size); }
      if (!p) return;
      if (cur && cur.length + 1 + p.length > size){ parts.push(cur); cur = p; }
      else cur = cur ? (cur + '\n' + p) : p;
    });
    if (cur) parts.push(cur);
    parts.forEach(function(txt, k){ if (txt.trim()) out.push({ci: ci, k: k, n: parts.length, text: txt}); });
  });
  return out;
}
function relAIParseScope(v){
  v = String(v || '').trim(); if (!v || !BOOK) return null;
  var out = {}, n = (BOOK.chapters || []).length;
  v.split(/[,，、\s]+/).forEach(function(part){
    if (!part) return;
    var m = /^(\d+)\s*[-~–—到至]\s*(\d+)$/.exec(part);
    if (m){
      var a = Math.max(1, parseInt(m[1], 10)), b = Math.min(n, parseInt(m[2], 10));
      for (var i = a; i <= b; i++) out[i - 1] = 1;
    } else if (/^\d+$/.test(part)){
      var k = parseInt(part, 10); if (k >= 1 && k <= n) out[k - 1] = 1;
    }
  });
  return Object.keys(out).map(Number).sort(function(x, y){ return x - y; });
}
function relAIPlan(){
  if (!BOOK) return {chunks: [], total: 0, capped: false, scopeChars: 0};
  var mode = 'first', custom = '';
  if (typeof document !== 'undefined'){
    var rs = document.querySelectorAll('input[name="relScope"]');
    for (var ri = 0; ri < rs.length; ri++) if (rs[ri].checked) mode = rs[ri].value;
    var ciEl = document.getElementById('relScopeIn'); if (ciEl) custom = ciEl.value;
  }
  var nCh = (BOOK.chapters || []).length, list = [], i;
  if (mode === 'all'){ for (i = 0; i < nCh; i++) list.push(i); }
  else if (mode === 'custom'){ list = relAIParseScope(custom) || []; }
  else { for (i = 0; i < Math.min(6, nCh); i++) list.push(i); }
  var all = relAIChunks(list, REL_AI_CHUNK);
  var capped = false, chunks = all;
  if (all.length > REL_AI_MAX){
    capped = true;
    var cnts = (MODEL && MODEL.chars) ? MODEL.chars.slice(0, 80) : [];
    all.forEach(function(ck){
      var sc = 0;
      for (var q = 0; q < cnts.length; q++){
        var nm = cnts[q].name; if (!nm) continue;
        var at = ck.text.indexOf(nm), hits = 0;
        while (at >= 0 && hits < 3){ hits++; at = ck.text.indexOf(nm, at + nm.length); }
        sc += hits + ((cnts[q].aliases || []).some(function(a){ return a && ck.text.indexOf(a) >= 0; }) ? 1 : 0);
      }
      ck.sc = sc;
    });
    chunks = all.slice().sort(function(a, b){ return (b.sc || 0) - (a.sc || 0) || a.ci - b.ci || a.k - b.k; }).slice(0, REL_AI_MAX);
    chunks.sort(function(a, b){ return a.ci - b.ci || a.k - b.k; });
  }
  var charsN = 0; chunks.forEach(function(c){ charsN += c.text.length; });
  return {chunks: chunks, total: all.length, capped: capped, scopeChars: all.reduce(function(s, c){ return s + c.text.length; }, 0), charsN: charsN};
}
function relAIHint(){
  var el = document.getElementById('relScopeHint'); if (!el || !BOOK) return;
  var plan = relAIPlan();
  if (!plan.chunks.length){ el.textContent = T('这个范围里没有可读的章节（请检查章节号）。', 'No readable chapters in this range (check the chapter numbers).'); return; }
  var extra = plan.capped ? T('；全书共 {1} 批，只挑了人物最集中的 {2} 批', '; the book has {1} batches in all, the {2} with the most character mentions are used', plan.total, plan.chunks.length) : '';
  el.textContent = T('将分 {1} 批发送（共约 {2} 字，{3} 次请求）{4}。', '{1} batch(es) (about {2} characters, {3} request(s)){4}.', plan.chunks.length, plan.charsN, plan.chunks.length, extra);
}
function relAINormParsed(o){
  var ppl = [], rels = [], seenP = {};
  var rawP = (o && (o.people || o.characters || o.chars)) || [];
  if (!Array.isArray(rawP)) rawP = [];
  rawP.forEach(function(p){
    if (typeof p === 'string') p = {name: p};
    if (!p || typeof p !== 'object') return;
    var nm = String(p.name || '').trim(); if (!nm || nm.length > 24) return;
    var als = p.aliases || p.alias || p.aka || [];
    if (typeof als === 'string') als = als.split(/[、,，/|;；]+/);
    if (!Array.isArray(als)) als = [];
    als = als.map(function(x){ return String(x || '').trim(); }).filter(function(x){ return x && x !== nm && x.length <= 24; }).slice(0, 8);
    if (!seenP[nm]){ seenP[nm] = {name: nm, aliases: [], note: ''}; ppl.push(seenP[nm]); }
    var e = seenP[nm];
    als.forEach(function(x){ if (e.aliases.indexOf(x) < 0) e.aliases.push(x); });
    if (p.note && !e.note) e.note = String(p.note).slice(0, 60);
  });
  var rawR = (o && (o.relations || o.rels || o.relation)) || [];
  if (!Array.isArray(rawR)) rawR = [];
  rawR.forEach(function(r){
    if (!r || typeof r !== 'object') return;
    var a = String(r.a || r.sub || r.subj || r.from || '').trim();
    var b = String(r.b || r.obj || r.object || r.to || '').trim();
    var rel = String(r.rel || r.relation || r.label || '').trim();
    var q = String(r.quote || r.evidence || '').trim();
    if (!a || !b || !rel || a === b) return;
    rels.push({a: a, b: b, rel: rel, quote: q});
  });
  return {people: ppl, relations: rels};
}
function relAIParse(raw){
  var t = String(raw || '').trim(); if (!t) return null;
  t = t.replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/, '').trim();
  var cands = [t];
  var i = t.indexOf('{'), j = t.lastIndexOf('}'); if (i >= 0 && j > i) cands.push(t.slice(i, j + 1));
  var ia = t.indexOf('['), ja = t.lastIndexOf(']'); if (ia >= 0 && ja > ia) cands.push(t.slice(ia, ja + 1));
  for (var k = 0; k < cands.length; k++){
    var s = cands[k].replace(/,\s*([}\]])/g, '$1');
    var o = null; try{ o = JSON.parse(s); }catch(e){ o = null; }
    if (!o) continue;
    if (Array.isArray(o)){
      var ppl = [], rel = [];
      o.forEach(function(x){
        if (!x || typeof x !== 'object') return;
        if (x.a || x.sub) rel.push(x); else if (x.name) ppl.push(x);
      });
      if (ppl.length || rel.length) return relAINormParsed({people: ppl, relations: rel});
      continue;
    }
    if (typeof o === 'object') return relAINormParsed(o);
  }
  return null;
}
function relAIFindQuote(q, text){
  q = String(q || '').trim(); if (!q || q.length < 4) return '';
  var at = text.indexOf(q);
  if (at >= 0) return sentAt(text, at) || q;
  function normArr(s){
    var out = [], map = [];
    for (var i = 0; i < s.length; i++){
      var ch = s.charAt(i);
      if ('“”"\'‘’「」『』 \t\r\n'.indexOf(ch) >= 0) continue;
      out.push(ch); map.push(i);
    }
    return {s: out.join(''), map: map};
  }
  var na = normArr(text), nq = normArr(q).s;
  if (nq.length < 4) return '';
  var p = na.s.indexOf(nq);
  if (p < 0){
    for (var L = Math.min(nq.length - 1, 24); L >= 10; L -= 3){ p = na.s.indexOf(nq.slice(0, L)); if (p >= 0) break; }
  }
  if (p < 0) return '';
  return sentAt(text, na.map[p]) || q;
}
function relAIMerge(parsed, ci, chunkText){
  var a = relAIStore(); if (!a) return {p: 0, r: 0, d: 0};
  var st = {p: 0, r: 0, d: 0};
  var nm2 = {};
  (parsed.people || []).forEach(function(p){
    var nm = String(p.name || '').trim(); if (!nm || nm.length > 24) return;
    var als = (p.aliases || []).map(function(x){ return String(x || '').trim(); }).filter(function(x){ return x && x !== nm; }).slice(0, 8);
    nm2[nm] = nm; als.forEach(function(x){ if (!nm2[x]) nm2[x] = nm; });
    var ex = null;
    for (var i = 0; i < a.chars.length; i++){ var c0 = a.chars[i]; if (c0.name === nm || (c0.aliases || []).indexOf(nm) >= 0){ ex = c0; break; } }
    if (!ex){ ex = {name: nm, aliases: [], note: ''}; a.chars.push(ex); st.p++; }
    als.forEach(function(x){ if (x !== ex.name && ex.aliases.indexOf(x) < 0) ex.aliases.push(x); });
    if (p.note && !ex.note) ex.note = String(p.note).slice(0, 60);
  });
  function canon(x){ x = String(x || '').trim(); return nm2[x] || x; }
  (parsed.relations || []).forEach(function(r){
    var sub = canon(r.a || r.sub || ''), obj = canon(r.b || r.obj || ''), rel = String(r.rel || '').trim().replace(/^的+|的+$/g, '');
    if (!sub || !obj || sub === obj || !rel || rel.length > 12) return;
    var ev = relAIFindQuote(r.quote, chunkText);
    if (!ev){ st.d++; return; }
    if (ev.length > 150) ev = ev.slice(0, 150);
    var key = relKey(sub, rel, obj), hit = null;
    for (var i = 0; i < a.rels.length; i++) if (relKey(a.rels[i].a, a.rels[i].rel, a.rels[i].b) === key){ hit = a.rels[i]; break; }
    if (!hit){ hit = {a: sub, b: obj, rel: rel, ev: []}; a.rels.push(hit); st.r++; }
    if (hit.ev.length < 4 && !hit.ev.some(function(e){ return e.ch === ci && e.quote === ev; })) hit.ev.push({ch: ci, quote: ev});
  });
  return st;
}
function relAIStateRender(){
  var box = document.getElementById('relAIStateBox'); if (!box) return;
  var tot = RELAI.chunks.length || 0, idx = Math.min(RELAI.idx, tot);
  var h = '';
  if (RELAI.run){
    var pct = tot ? Math.round(idx / tot * 100) : 0;
    var ck = RELAI.chunks[idx];
    h = '<div class="ai-state"><div class="rel-bar"><i style="width:' + pct + '%"></i></div>'
      + '<div>' + T('正在分析第 {1} / {2} 批{3}…', 'Analysing batch {1} / {2}{3}…', Math.min(idx + 1, tot), tot, ck ? T('（第 {1} 章）', ' (ch. {1})', ck.ci + 1) : '') + '</div>'
      + '<div class="muted">' + T('已完成 {1} 批 · 新增 {2} 位人物、{3} 条关系', '{1} done · +{2} character(s), +{3} relation(s)', RELAI.ok, RELAI.addedP, RELAI.addedR)
      + (RELAI.fail ? T(' · {1} 批没解析出结果', ' · {1} unusable', RELAI.fail) : '')
      + (RELAI.dropped ? T(' · 丢弃 {1} 条找不到原句的关系', ' · {1} unsupported dropped', RELAI.dropped) : '') + '</div>'
      + (RELAI.err ? '<div class="ai-err">' + escHtml(RELAI.err) + '</div>' : '')
      + '</div><div class="btn-row"><button type="button" class="btn small danger" data-act="relAIStop">' + T('停止（保留已抽到的）', 'Stop (keep what was found)') + '</button></div>';
  } else if (RELAI.done){
    var d0 = RELAI.done;
    h = '<div class="ai-state ' + ((d0.addedR || d0.addedP) ? 'ok' : 'warn') + '">'
      + (d0.stopped ? T('已停止。', 'Stopped.') : '')
      + T('本次完成 {1} 批（{2} 批没解析出结果），新增 {3} 位人物、{4} 条关系；{5} 条因原文里找不到对应原句被丢弃。已并入关系图，标为「模型」；可在图里逐条删除，或手动添加。', 'Finished {1} batch(es) ({2} unusable): +{3} character(s), +{4} relation(s); {5} dropped because the quoted sentence was not found in the text. They are on the map marked “model”; remove any line or add relations by hand.', d0.ok, d0.fail, d0.addedP, d0.addedR, d0.dropped) + '</div>';
  } else {
    var a = (BOOK && BOOK.relAI) || null;
    if (a && a.rels && a.rels.length){
      h = '<div class="ai-state ok">' + T('已有模型结果：{1} 位人物、{2} 条关系{3}{4}。再次分析会并入已有结果（重复的自动合并）。', 'Model results so far: {1} character(s), {2} relation(s){3}{4}. Running again merges into them (duplicates merged).', (a.chars || []).length, a.rels.length, a.model ? T(' · 模型 {1}', ' · model {1}', escHtml(String(a.model))) : '', a.ts ? T(' · {1}', ' · {2}', fmtTime(a.ts), fmtTime(a.ts)) : '') + '</div>';
    }
  }
  box.innerHTML = h;
  var b = document.getElementById('relAIStartBtn'); if (b) b.style.display = RELAI.run ? 'none' : '';
}
function relAIOpen(){
  if (!BOOK){ toast(T('先打开一本书', 'Open a book first.')); return; }
  if (RELAI.run){ toast(T('模型分析还在进行中，请稍候或先停止。', 'A model run is still going — wait or stop it first.')); return; }
  var a = BOOK.relAI || null;
  var has = !!(a && a.rels && a.rels.length);
  var html = '<p class="pane-note">' + T('让模型读原文，按章分批找出人物和他们之间的关系，每条关系都要附一句<b>能在原文里找到的原句</b>，找不到原句的会被丢掉。只发所选章节的原文与已识别的人名，不发全书其他内容、不带设备标识；费用由你选的接口计。抽取结果标为「模型」，可能仍有错漏——可以在关系图里逐条删除，或手动添加、修改。', 'The model reads the text chapter by chapter to find characters and their relations; every relation must come with a sentence that <b>exists in the text</b>, otherwise it is dropped. Only the selected chapters and the names already found are sent — not the rest of the book, no device identifiers; your provider bills you. Results are marked “model” and may still be wrong: remove any line in the map, or add and edit relations by hand.') + '</p>'
    + '<div id="relAIStateBox"></div>'
    + '<div class="sec-title">' + T('分析范围', 'Scope') + '</div>'
    + '<div class="rel-scope">'
    + '<label class="rel-opt"><input type="radio" name="relScope" value="first" checked> ' + T('前 6 章（先看效果）', 'First 6 chapters (quick try)') + '</label>'
    + '<label class="rel-opt"><input type="radio" name="relScope" value="all"> ' + T('全书（自动分批；超过 {1} 批时只挑人物最集中的 {1} 批）', 'Whole book (batched; if over {1} batches, the {1} with the most character mentions are used)', REL_AI_MAX) + '</label>'
    + '<label class="rel-opt"><input type="radio" name="relScope" value="custom"> ' + T('指定章节：', 'Chapters: ') + '<input type="text" id="relScopeIn" maxlength="60" placeholder="' + escAttr(T('如 1-12 或 1,3,5', 'e.g. 1-12 or 1,3,5')) + '"></label>'
    + '</div>'
    + '<p class="pane-note" id="relScopeHint"></p>'
    + '<p class="pane-note">' + T('每批约 {1} 字，一次请求；用本机离线模型或很便宜的在线接口都可以。中途可随时停止，已抽到的会保留。', '{1} characters per batch, one request each; works with the local offline model or a cheap online endpoint. You can stop at any time and keep what was found.', REL_AI_CHUNK) + '</p>'
    + '<div class="modal-foot">' + (has ? '<button type="button" class="btn" data-act="relAIClear">' + T('清除模型结果', 'Clear model results') + '</button>' : '') + '<button type="button" class="btn" data-act="closeModal">' + T('关闭', 'Close') + '</button><button type="button" class="btn primary" data-act="relAIRun" id="relAIStartBtn">' + T('开始分析', 'Start') + '</button></div>';
  RELAI.done = null;
  openModal('✦ ' + T('用模型修正人物关系', 'Refine relations with the model'), html);
  relAIStateRender();
  relAIHint();
}
function relAIRun(){
  if (!BOOK || RELAI.run) return;
  if (!aiReady()){ mtEnsureAi(); return; }
  var plan = relAIPlan();
  if (!plan.chunks.length){ toast(T('所选范围没有可读的章节原文', 'No readable text in the chosen range.')); return; }
  RELAI.run = true; RELAI.stop = false; RELAI.stopped = false; RELAI.seq++;
  RELAI.chunks = plan.chunks; RELAI.idx = 0; RELAI.ok = 0; RELAI.fail = 0; RELAI.dropped = 0; RELAI.addedP = 0; RELAI.addedR = 0; RELAI.err = ''; RELAI.abort = null; RELAI.done = null;
  relAIStore();
  relAIStateRender();
  relAIStep();
}
function relAIStep(){
  if (!RELAI.run) return;
  if (RELAI.stop || RELAI.idx >= RELAI.chunks.length){ relAIFinish(); return; }
  var ck = RELAI.chunks[RELAI.idx], seq = RELAI.seq;
  relAIStateRender();
  var loc = false; try{ loc = !!(lxBridge() && LX.ready); }catch(e){}
  aiChat(relAIMessages(ck), {temperature: 0.1, timeout: 120000, max_tokens: loc ? 1200 : 0, bindStop: function(fn){ RELAI.abort = fn; }}).then(function(r){
    if (seq !== RELAI.seq || !RELAI.run) return;
    RELAI.abort = null;
    var parsed = null; try{ parsed = relAIParse(r.text); }catch(e){ parsed = null; }
    if (!parsed){ RELAI.fail++; }
    else {
      var st = relAIMerge(parsed, ck.ci, ck.text);
      RELAI.ok++; RELAI.addedP += st.p; RELAI.addedR += st.r; RELAI.dropped += st.d;
      var a = relAIStore(); if (a){ a.ts = Date.now(); if (AI && AI.model) a.model = AI.model; a.chapters[ck.ci] = 1; }
    }
    RELAI.idx++;
    try{ saveBookRemote(); }catch(e){}
    relAIStateRender();
    if (RELAI.fail >= 4 && RELAI.ok === 0){ RELAI.err = RELAI.err || T('连续几批都解析不出结果，先停下。可以换一个更强的模型或在线接口再试。', 'Several batches in a row gave nothing usable; stopping. Try a stronger model or an online endpoint.'); relAIFinish(); return; }
    setTimeout(relAIStep, 40);
  }).catch(function(err){
    if (seq !== RELAI.seq || !RELAI.run) return;
    RELAI.abort = null;
    RELAI.fail++; RELAI.err = aiErrText(err);
    RELAI.idx++;
    relAIStateRender();
    if (RELAI.fail >= 4 && RELAI.ok === 0){ relAIFinish(); return; }
    setTimeout(relAIStep, 120);
  });
}
function relAIStop(){
  if (!RELAI.run) return;
  RELAI.stop = true; RELAI.stopped = true;
  try{ if (RELAI.abort) RELAI.abort(); }catch(e){}
  RELAI.abort = null;
  relAIFinish();
}
function relAIFinish(){
  if (!RELAI.run) return;
  RELAI.run = false; RELAI.seq++; RELAI.stop = false;
  RELAI.done = {ok: RELAI.ok, fail: RELAI.fail, addedP: RELAI.addedP, addedR: RELAI.addedR, dropped: RELAI.dropped, stopped: !!RELAI.stopped};
  RELAI.stopped = false;
  if (BOOK){
    var a = relAIStore();
    if (a && (RELAI.ok || RELAI.addedP || RELAI.addedR)){ a.ts = Date.now(); if (AI && AI.model) a.model = AI.model; }
    relRefreshModel(true);
    try{ saveBookRemote(); }catch(e){}
  }
  relAIStateRender();
  toast(RELAI.done.stopped ? T('已停止：保留了已抽到的 {1} 条关系', 'Stopped: kept the {1} relation(s) found so far', RELAI.done.addedR) : T('模型分析完成：新增 {1} 位人物、{2} 条关系', 'Model finished: +{1} character(s), +{2} relation(s)', RELAI.done.addedP, RELAI.done.addedR), 3000);
}
function relAIClear(){
  if (!BOOK || RELAI.run) return;
  BOOK.relAI = null;
  relRefreshModel(true);
  try{ saveBookRemote(); }catch(e){}
  closeModal();
  toast(T('已清除模型抽取的人物与关系（离线规则与手动添加的保留）', 'Cleared the model’s characters and relations (rule-based and manual ones are kept).'), 2800);
}
function renderGraphEditBar(){
  var bar = document.getElementById('gEditBar'); if (!bar) return;
  if (!BOOK){ bar.innerHTML = ''; return; }
  var a = BOOK.relAI || null;
  var st = (a && a.rels && a.rels.length) ? T('模型已抽 {1} 条', 'model: {1}', a.rels.length) : '';
  bar.innerHTML = '<button type="button" class="btn small primary" data-act="relAIOpen">✦ ' + T('用模型修正关系', 'Refine with model') + '</button>'
    + '<button type="button" class="btn small" data-act="relEditOpen">＋ ' + T('加关系', 'Add relation') + '</button>'
    + '<button type="button" class="btn small" data-act="pplAddOpen">＋ ' + T('加人物', 'Add character') + '</button>'
    + (st ? '<span class="g-ai-tag">' + escHtml(st) + '</span>' : '');
}

/* ================= relation graph (1.5.0) ================= */
function buildPairs(model){
  var map = {}, list = [];
  (model.facts || []).forEach(function(f, i){
    var a = f.sub, b = f.obj; var k = a < b ? a + '|' + b : b + '|' + a;
    if (!map[k]){ map[k] = {a: a, b: b, label: f.rel, rels: [f.rel], facts: [i], key: k}; list.push(map[k]); }
    else { map[k].facts.push(i); if (map[k].rels.indexOf(f.rel) < 0) map[k].rels.push(f.rel); }
  });
  return list;
}
function pairKey(a, b){ return a < b ? a + '|' + b : b + '|' + a; }

var G_COLORS = ['#C0613F','#2F7F6E','#3F6FA8','#9A6A2E','#7A5AA6','#2E8A9A','#A8577A','#5C7A3A'];
var G_CATS = [
  {id:'kin', zh:'亲属', en:'Family', color:'#B85C3E'},
  {id:'love', zh:'感情', en:'Romance', color:'#A8577A'},
  {id:'mentor', zh:'师友', en:'Mentor / friend', color:'#2F7F6E'},
  {id:'foe', zh:'对立', en:'Rivals / foes', color:'#7A5AA6'},
  {id:'other', zh:'其他', en:'Other', color:'#5B7186'}
];
var G_KIN = '父亲,母亲,儿子,女儿,哥哥,姐姐,弟弟,妹妹,爷爷,奶奶,孙子,孙女,外公,外婆,表哥,表姐,表弟,表妹,舅舅,舅妈,叔叔,阿姨,养父,养母,养子,养女,义父,义母,义子,义女,孙辈,祖辈,管家,主人,仆人,侍卫,随从,上司,下属,部下,儿媳,女婿,嫂,弟媳,姐夫,妹夫,亲戚,伯父,伯母,姑妈,姑父,姨妈,姨父,继父,继母,岳父,岳母,公公,婆婆,长子,次子,长女,次女,侄子,侄女,外甥,外甥女'.split(',');
var G_LOVE = '丈夫,妻子,未婚妻,未婚夫,情侣,恋人,青梅竹马,情敌,情人,前妻,前夫,暗恋,心上人'.split(',');
var G_MENTOR = '师父,师傅,徒弟,弟子,老师,学生,师兄,师弟,师姐,师妹,朋友,好友,邻居,同门,搭档,同学,同事,同乡,盟友,同僚,结拜兄弟,结拜姐妹,恩人,救命恩人'.split(',');
var G_FOE = '对手,仇人,仇敌,杀父仇人,敌人,反派,死敌'.split(',');
function gCatOf(rel){
  rel = String(rel || '');
  if (G_KIN.indexOf(rel) >= 0) return 0;
  if (G_LOVE.indexOf(rel) >= 0) return 1;
  if (G_MENTOR.indexOf(rel) >= 0) return 2;
  if (G_FOE.indexOf(rel) >= 0) return 3;
  if (/父|母|兄|弟|姐|妹|爷|奶|孙|叔|伯|姑|舅|姨|嫂|婿|媳|侄|甥|祖|亲/.test(rel)) return 0;
  if (/妻|夫|恋|情|婚/.test(rel)) return 1;
  if (/师|徒|友|朋|邻|同|伴|恩/.test(rel)) return 2;
  if (/仇|敌|叛/.test(rel)) return 3;
  return 4;
}
function gCatLabel(i){ var c = G_CATS[i] || G_CATS[4]; return T(c.zh, c.en); }
function gCatColor(i){ var c = G_CATS[i] || G_CATS[4]; return c.color; }
function gIsManual(cid){ try{ return !!(BOOK && BOOK.manual && Object.prototype.hasOwnProperty.call(BOOK.manual, cid)); }catch(e){ return false; } }
function gTextW(s, fs){
  var a = Array.from(String(s == null ? '' : s)), w = 0;
  for (var i = 0; i < a.length; i++){
    var code = a[i].codePointAt(0);
    w += code > 0x2E80 ? fs * 1.0 : (a[i] === ' ' ? fs * 0.34 : fs * 0.6);
  }
  return w;
}
function gSplitName(name, fs, maxW){
  name = String(name || '');
  if (gTextW(name, fs) <= maxW) return [name];
  var a = Array.from(name), half = Math.ceil(a.length / 2), best = half;
  for (var i = 1; i < a.length; i++){
    if ((a[i-1] === '·' || a[i-1] === ' ' || a[i-1] === '・' || a[i-1] === '•') && Math.abs(i - half) <= 2){ best = i; break; }
  }
  var l1 = a.slice(0, best).join('').trim(), l2 = a.slice(best).join('').trim();
  return [l1, l2].filter(Boolean);
}
function gNodeBox(c, tier, leadSub){
  var en = LANG === 'en';
  var fs = tier === 'lead' ? (en ? 15 : 16.5) : (tier === 'major' ? (en ? 12.5 : 14) : (en ? 11.5 : 12.5));
  var name = c.name || '';
  var maxW = tier === 'lead' ? 122 : (tier === 'major' ? 86 : 72);
  var lines = tier === 'lead' ? gSplitName(name, fs, maxW) : gSplitName(name, fs, maxW);
  var tw = 0; lines.forEach(function(l){ tw = Math.max(tw, gTextW(l, fs)); });
  var lh = Math.round(fs * 1.22);
  if (tier === 'lead'){
    var sub = leadSub || (en ? ('Lead · ×' + (c.count || 0)) : ('主角 · 出现 ' + (c.count || 0) + ' 次'));
    var subW = gTextW(sub, 10.5);
    var w = Math.max(128, 50 + Math.max(tw, subW) + 12);
    var h = Math.max(58, lines.length * lh + 12 + 17);
    return {w: Math.ceil(w), h: Math.ceil(h), fs: fs, lines: lines, lh: lh, tier: tier, sub: sub};
  }
  if (tier === 'major'){
    return {w: Math.ceil(Math.max(58, tw + 28)), h: Math.ceil(Math.max(32, lines.length * lh + 14)), fs: fs, lines: lines, lh: lh, tier: tier};
  }
  return {w: Math.ceil(Math.max(44, tw + 24)), h: Math.ceil(Math.max(26, lines.length * lh + 10)), fs: fs, lines: lines, lh: lh, tier: tier};
}
function gNodeSVG(c, box, x, y, tier, color, clsExtra){
  var nm = escAttr(c.name || '');
  var cls = 'gnode g-' + tier + (clsExtra ? ' ' + clsExtra : '');
  var s = '<g class="' + cls + '" data-gnode="' + nm + '" transform="translate(' + x.toFixed(1) + ',' + y.toFixed(1) + ')" style="--nc:' + (color || 'var(--acc)') + '">'
    + '<title>' + escHtml(c.name + (tier === 'lead' ? (LANG === 'en' ? ' (lead)' : '（主角）') : (tier === 'major' ? (LANG === 'en' ? ' (major)' : '（主要人物）') : ''))) + '</title>';
  if (tier === 'lead'){
    s += '<rect class="gcard" x="' + (-box.w / 2) + '" y="' + (-box.h / 2) + '" width="' + box.w + '" height="' + box.h + '" rx="14"/>';
    s += '<circle class="gava" cx="' + (-box.w / 2 + 26) + '" cy="0" r="15"/>';
    var tx = -box.w / 2 + 50;
    var top = -((box.lines.length * box.lh + 16) / 2);
    box.lines.forEach(function(l, i){
      s += '<text class="gname" style="font-size:' + box.fs + 'px" x="' + tx + '" y="' + (top + box.lh * (i + 0.5)).toFixed(1) + '">' + escHtml(l) + '</text>';
    });
    s += '<text class="gsub" x="' + tx + '" y="' + (top + box.lines.length * box.lh + 9).toFixed(1) + '">' + escHtml(box.sub || '') + '</text>';
    s += '<text class="gava-t" x="' + (-box.w / 2 + 26) + '" y="0">' + escHtml(Array.from(String(c.name || '?'))[0] || '?') + '</text>';
  } else if (tier === 'major'){
    s += '<rect class="gcard" x="' + (-box.w / 2) + '" y="' + (-box.h / 2) + '" width="' + box.w + '" height="' + box.h + '" rx="' + Math.min(12, box.h / 2) + '"/>';
    s += '<rect class="gaccent" x="' + (-box.w / 2 + 1) + '" y="' + (-box.h / 2 + 7) + '" width="3" height="' + Math.max(8, box.h - 14) + '" rx="1.5"/>';
    var y0 = -((box.lines.length - 1) * box.lh) / 2;
    box.lines.forEach(function(l, i){
      s += '<text class="gname" style="font-size:' + box.fs + 'px" x="3" y="' + (y0 + i * box.lh).toFixed(1) + '">' + escHtml(l) + '</text>';
    });
  } else {
    s += '<rect class="gcard" x="' + (-box.w / 2) + '" y="' + (-box.h / 2) + '" width="' + box.w + '" height="' + box.h + '" rx="' + (box.lines.length > 1 ? 10 : Math.min(14, box.h / 2)) + '"/>';
    s += '<circle class="gdot" cx="' + (-box.w / 2 + 10) + '" cy="0" r="2.7"/>';
    var y1 = -((box.lines.length - 1) * box.lh) / 2;
    box.lines.forEach(function(l, i){
      s += '<text class="gname" style="font-size:' + box.fs + 'px" x="5" y="' + (y1 + i * box.lh).toFixed(1) + '">' + escHtml(l) + '</text>';
    });
  }
  s += '</g>';
  return s;
}
function gRectT(box, dx, dy){
  var hw = box.w / 2 + 2, hh = box.h / 2 + 2;
  var tx = Math.abs(dx) > 1e-6 ? hw / Math.abs(dx) : 1e9;
  var ty = Math.abs(dy) > 1e-6 ? hh / Math.abs(dy) : 1e9;
  return Math.min(tx, ty);
}
function gEdgeGeom(ax, ay, boxA, bx, by, boxB){
  var dx = bx - ax, dy = by - ay, d = Math.sqrt(dx * dx + dy * dy) || 1, ux = dx / d, uy = dy / d;
  var tA = gRectT(boxA, ux, uy) + 3, tB = gRectT(boxB, -ux, -uy) + 3;
  if (tA + tB > d){ tA = Math.min(tA, d * 0.45); tB = Math.min(tB, d * 0.45); }
  return {x1: ax + ux * tA, y1: ay + uy * tA, x2: bx - ux * tB, y2: by - uy * tB, ux: ux, uy: uy};
}
function gPlaceLabels(items, nodeBoxes, W, H){
  var placed = [], fs = 10.8, th = 18;
  items.forEach(function(it){
    var tw = gTextW(it.text, fs) + 14;
    var dx = it.x2 - it.x1, dy = it.y2 - it.y1, d = Math.sqrt(dx * dx + dy * dy) || 1;
    var nx = -dy / d, ny = dx / d;
    var cands = [[0.5,0],[0.44,0],[0.56,0],[0.38,0],[0.62,0],[0.32,0],[0.68,0],[0.26,0],[0.74,0],[0.2,0],[0.8,0],[0.5,16],[0.5,-16],[0.5,26],[0.5,-26],[0.42,16],[0.42,-16],[0.58,16],[0.58,-16],[0.34,16],[0.34,-16],[0.66,16],[0.66,-16],[0.34,26],[0.34,-26],[0.66,26],[0.66,-26],[0.26,22],[0.74,22],[0.26,-22],[0.74,-22],[0.5,36],[0.5,-36]];
    var best = null, bestSc = 1e9;
    for (var i = 0; i < cands.length; i++){
      var t = cands[i][0], off = cands[i][1];
      var x = it.x1 + dx * t + nx * off, y = it.y1 + dy * t + ny * off;
      if (x - tw / 2 < 4 || x + tw / 2 > W - 4 || y - th / 2 < 4 || y + th / 2 > H - 4) continue;
      var hits = 0, j, b;
      for (j = 0; j < nodeBoxes.length; j++){
        b = nodeBoxes[j];
        if (x + tw / 2 > b.x - b.w / 2 - 3 && x - tw / 2 < b.x + b.w / 2 + 3 && y + th / 2 > b.y - b.h / 2 - 3 && y - th / 2 < b.y + b.h / 2 + 3) hits++;
      }
      for (j = 0; j < placed.length; j++){
        var q = placed[j];
        if (Math.abs(x - q.x) < (tw + q.w) / 2 + 3 && Math.abs(y - q.y) < th - 1) hits++;
      }
      var sc = hits * 10 + Math.abs(t - 0.5) * 3 + Math.abs(off) * 0.03;
      if (sc < bestSc){ bestSc = sc; best = {x: x, y: y, w: tw, h: th, text: it.text, color: it.color}; }
      if (hits === 0 && Math.abs(t - 0.5) < 1e-6 && off === 0) break;
    }
    if (!best){
      var mx = it.x1 + dx * 0.5, my = it.y1 + dy * 0.5;
      best = {x: Math.max(tw / 2 + 4, Math.min(W - tw / 2 - 4, mx)), y: Math.max(th / 2 + 4, Math.min(H - th / 2 - 4, my)), w: tw, h: th, text: it.text, color: it.color};
    }
    placed.push(best);
  });
  return placed;
}
function gLabelSVG(L){
  return '<g class="glab-g"><rect class="glab-bg" x="' + (L.x - L.w / 2).toFixed(1) + '" y="' + (L.y - L.h / 2).toFixed(1) + '" width="' + L.w.toFixed(1) + '" height="' + L.h + '" rx="' + (L.h / 2) + '" style="stroke:' + L.color + '"/><text class="elab" x="' + L.x.toFixed(1) + '" y="' + L.y.toFixed(1) + '">' + escHtml(L.text) + '</text></g>';
}
function gEdgeLabelShort(p){
  var rs = (p.rels && p.rels.length ? p.rels : [p.label || '']);
  var out = rs.slice(0, 2).map(function(r){ return relLabel(r); });
  return out.join(LANG === 'en' ? ' / ' : '、') + (rs.length > 2 ? ' +' + (rs.length - 2) : '');
}
function gFocusRelText(p, center){
  var en = LANG === 'en', out = [];
  (p.facts || []).forEach(function(fi){
    var f = MODEL.facts[fi]; if (!f) return;
    var r = f.rel || '', lab = '';
    if (f.obj === center && f.sub !== center){
      lab = en ? (REL_EN[r] || r) : r;
    } else if (f.sub === center && f.obj !== center){
      var inv = INV[r];
      if (inv) lab = en ? (REL_EN[inv] || inv) : inv;
      else lab = en ? ('TA is their ' + (REL_EN[r] || r)) : ('TA 是此人的' + r);
    } else {
      lab = en ? (REL_EN[r] || r) : r;
    }
    if (lab && out.indexOf(lab) < 0) out.push(lab);
  });
  if (!out.length){
    var r0 = (p.rels && p.rels[0]) || p.label || '';
    out.push(en ? (REL_EN[r0] || r0) : r0);
  }
  return out.join(en ? ' / ' : '、');
}

/* ---------- communities (label propagation on the relation graph) ---------- */
function gCommunities(names, pairs){
  var adj = {};
  names.forEach(function(n){ adj[n] = {}; });
  pairs.forEach(function(p){
    if (!adj[p.a] || !adj[p.b]) return;
    var w = 1 + (p.rels ? p.rels.length : 0);
    adj[p.a][p.b] = (adj[p.a][p.b] || 0) + w;
    adj[p.b][p.a] = (adj[p.b][p.a] || 0) + w;
  });
  var lab = {};
  names.forEach(function(n){ lab[n] = n; });
  for (var it = 0; it < 16; it++){
    var changed = false;
    names.forEach(function(n){
      var nb = adj[n], ks = Object.keys(nb); if (!ks.length) return;
      var sc = {}, k;
      for (k = 0; k < ks.length; k++){ var l = lab[ks[k]]; sc[l] = (sc[l] || 0) + nb[ks[k]]; }
      var best = lab[n], bv = sc[best] || 0;
      // 0.001 inertia keeps the current label on ties
      var bkeys = Object.keys(sc).sort();
      for (k = 0; k < bkeys.length; k++){
        var lk = bkeys[k], v = sc[lk] + (lk === lab[n] ? 0.001 : 0);
        if (v > bv + 1e-9){ bv = v; best = lk; }
      }
      if (best !== lab[n]){ lab[n] = best; changed = true; }
    });
    if (!changed) break;
  }
  var groups = {};
  names.forEach(function(n){ (groups[lab[n]] = groups[lab[n]] || []).push(n); });
  return Object.keys(groups).map(function(l){ return groups[l]; });
}
function gGroupSets(names, pairs, scoreFn){
  var comm = gCommunities(names, pairs);
  var hasEdge = {};
  pairs.forEach(function(p){ hasEdge[p.a] = 1; hasEdge[p.b] = 1; });
  var main = [], lone = [];
  comm.forEach(function(g){
    if (g.length === 1 && !hasEdge[g[0]]) lone.push(g[0]);
    else main.push(g.slice());
  });
  function gScore(g){ var s = 0; g.forEach(function(id){ s += scoreFn(id); }); return s; }
  main.sort(function(a, b){ return gScore(b) - gScore(a); });
  var others = lone.slice();
  if (main.length > 5){
    main.slice(5).forEach(function(g){ others = others.concat(g); });
    main = main.slice(0, 5);
  }
  main.forEach(function(g){ g.sort(function(a, b){ return scoreFn(b) - scoreFn(a); }); });
  var res = main.map(function(g){ return {members: g, merged: false}; });
  if (others.length){
    others.sort(function(a, b){ return scoreFn(b) - scoreFn(a); });
    res.push({members: others, merged: true});
  }
  return res;
}

/* ---------- focus (star) diagram: one centre + up to 6 direct relations per sheet ---------- */
function gBuildFocus(scoreFn){
  var chars = (MODEL && MODEL.chars) || [];
  if (!chars.length) return null;
  var pairsAll = buildPairs(MODEL);
  var center = S.graphCenter;
  if (!MODEL.byId[center]) center = chars[0].id;
  S.graphCenter = center;
  var byOther = {};
  pairsAll.forEach(function(p){
    if (p.a === center && p.b !== center) byOther[p.b] = p;
    else if (p.b === center && p.a !== center) byOther[p.a] = p;
  });
  var otherIds = Object.keys(byOther);
  function catOf(id){ var p = byOther[id]; return gCatOf(p.rels && p.rels[0] ? p.rels[0] : p.label); }
  otherIds.sort(function(a, b){
    var ca = catOf(a), cb = catOf(b);
    if (ca !== cb) return ca - cb;
    return scoreFn(b) - scoreFn(a);
  });
  var per = 6, total = otherIds.length, pageCount = Math.max(1, Math.ceil(total / per));
  if (GPAGE < 0) GPAGE = 0;
  if (GPAGE > pageCount - 1) GPAGE = pageCount - 1;
  var pageIds = otherIds.slice(GPAGE * per, GPAGE * per + per);
  var byScore = otherIds.slice().sort(function(a, b){ return scoreFn(b) - scoreFn(a); });
  var majorSet = {};
  byScore.slice(0, 4).forEach(function(id){ majorSet[id] = 1; });

  var W = 380, H = 360, cx = 190, cy = 180, rx = 134, ry = 126;
  var cLead = MODEL.byId[center];
  var leadSub = LANG === 'en' ? ('Focus · ×' + (cLead.count || 0)) : ('中心人物 · 出现 ' + (cLead.count || 0) + ' 次');
  var leadBox = gNodeBox(cLead, 'lead', leadSub);
  var n = pageIds.length, angles = [];
  if (n === 1) angles = [0];
  else if (n === 2) angles = [Math.PI, 0];
  else for (var i = 0; i < n; i++) angles.push(-Math.PI / 2 + i * 2 * Math.PI / n);
  var pos = {}, boxes = {}, nodes = [], nodeBoxes = [];
  pos[center] = {x: cx, y: cy}; boxes[center] = leadBox;
  nodes.push({id: center, box: leadBox, x: cx, y: cy, tier: 'lead', color: null});
  nodeBoxes.push({x: cx, y: cy, w: leadBox.w, h: leadBox.h});
  pageIds.forEach(function(id, i){
    var c = MODEL.byId[id];
    var tier = majorSet[id] ? 'major' : 'minor';
    var b = gNodeBox(c, tier);
    var ang = angles[i];
    var x = cx + rx * Math.cos(ang), y = cy + ry * Math.sin(ang);
    var xl = b.w / 2 + 6, xh = W - b.w / 2 - 6, yl = b.h / 2 + 6, yh = H - b.h / 2 - 6;
    x = Math.max(xl, Math.min(xh, x)); y = Math.max(yl, Math.min(yh, y));
    for (var k = 0; k < 3; k++){
      var eg = gEdgeGeom(cx, cy, leadBox, x, y, b);
      var gx = eg.x2 - eg.x1, gy = eg.y2 - eg.y1, gl = Math.sqrt(gx * gx + gy * gy);
      if (gl >= 32) break;
      var ux = gl > 0.5 ? gx / gl : (x - cx), uy = gl > 0.5 ? gy / gl : (y - cy), ul = Math.sqrt(ux * ux + uy * uy) || 1;
      var push = 32 - gl;
      x = Math.max(xl, Math.min(xh, x + ux / ul * push)); y = Math.max(yl, Math.min(yh, y + uy / ul * push));
    }
    pos[id] = {x: x, y: y}; boxes[id] = b;
    nodes.push({id: id, box: b, x: x, y: y, tier: tier, color: gCatColor(catOf(id))});
    nodeBoxes.push({x: x, y: y, w: b.w, h: b.h});
  });

  var scene = '', edges = [], usedCats = {};
  pageIds.forEach(function(id){
    var p = byOther[id], bn = boxes[id];
    var g = gEdgeGeom(cx, cy, leadBox, pos[id].x, pos[id].y, bn);
    var cat = catOf(id), col = gCatColor(cat);
    usedCats[cat] = 1;
    var txt = gFocusRelText(p, center);
    edges.push({x1: g.x1, y1: g.y1, x2: g.x2, y2: g.y2, key: p.key, text: txt, color: col});
    scene += '<g class="gedge-g" data-gedge="' + escAttr(p.key) + '"><path class="gedge-hit" d="M' + g.x1.toFixed(1) + ' ' + g.y1.toFixed(1) + 'L' + g.x2.toFixed(1) + ' ' + g.y2.toFixed(1) + '"/><path class="gedge" style="stroke:' + col + '" d="M' + g.x1.toFixed(1) + ' ' + g.y1.toFixed(1) + 'L' + g.x2.toFixed(1) + ' ' + g.y2.toFixed(1) + '"/></g>';
  });
  gPlaceLabels(edges, nodeBoxes, W, H).forEach(function(L){ scene += gLabelSVG(L); });
  // draw the lead first, then the others, so other cards are never covered by the big one
  nodes.forEach(function(nd){
    var c = MODEL.byId[nd.id];
    var extra = (nd.id === center ? 'root' : '') + (gIsManual(nd.id) ? ' g-manual' : '');
    scene += gNodeSVG(c, nd.box, nd.x, nd.y, nd.tier, nd.color, extra);
  });

  var legend = [];
  G_CATS.forEach(function(cat, i){ if (usedCats[i]) legend.push({color: cat.color, label: gCatLabel(i)}); });
  var tierNote = T('大卡＝当前中心人物；中卡＝主要人物；小标签＝其他人物。连线颜色按关系类别。',
                   'Big card = the focus character; medium = major figures; small tags = others. Line colour = kind of relation.');
  var note = T('关系词从中心人物这一侧读（如「儿子」＝ TA 的儿子；「TA 是此人的师父」＝ 对方是 TA 的师父）。点人物看卡片，点连线看原文依据。',
               'Labels read from the focus character’s side (“son” = their son; “TA is their mentor” = the other one is TA’s mentor). Tap a character for the card, a line for the evidence.');
  if (total > per) note += T(' 直接关系共 {1} 位，每张最多 6 位，点上方翻页。', ' {1} direct relations in all; up to 6 per sheet — use the pager above.', total);
  else if (!total) note = T('这位人物还没有明确的原文关系。可点上方「＋ 加关系」，或切到「分组图 / 全景图 / 树状图」看全书人物。', 'No explicit relation found for this character yet. Add one with “＋ Add relation” above, or switch to Groups / Network / Tree to see the whole cast.');
  var subtitle = T('中心：{1} · 直接关系 {2} 位', 'Focus: {1} · {2} direct relation(s)', cLead.name, total) + (pageCount > 1 ? T(' · 第 {1} / {2} 张', ' · sheet {1}/{2}', GPAGE + 1, pageCount) : '');
  var tiersNote = T('大卡 = 当前中心 · 中卡 = 主要人物 · 小标签 = 其他人物', 'Big = focus · medium = major · small = other');
  return {W: W, H: H, scene: scene, legend: legend, tierNote: tiersNote, note: note, subtitle: subtitle, page: GPAGE, pageCount: pageCount, total: total};
}

/* ---------- grouped diagram: relation circles as boxes, flow rows inside ---------- */
function gBuildGroup(names, pairs, scoreFn){
  var groups = gGroupSets(names, pairs, scoreFn);
  var ordered = names.slice().sort(function(a, b){ return scoreFn(b) - scoreFn(a); });
  var leadId = ordered[0];
  var majorSet = {};
  ordered.slice(1, 5).forEach(function(id){ majorSet[id] = 1; });
  var W = 380, padX = 8, innerPad = 14, top = 10, y = top, scene = '', legend = [];
  groups.forEach(function(g, gi){
    var col = g.merged ? '#6B7280' : G_COLORS[gi % G_COLORS.length];
    var members = g.members, boxes = {}, rows = [], cur = [], curW = 0;
    var innerW = W - padX * 2 - innerPad * 2;
    members.forEach(function(id){
      var c = MODEL.byId[id];
      var tier = id === leadId ? 'lead' : (majorSet[id] ? 'major' : 'minor');
      var sub = tier === 'lead' ? (LANG === 'en' ? ('Lead · ×' + (c.count || 0)) : ('主角 · 出现 ' + (c.count || 0) + ' 次')) : null;
      var b = gNodeBox(c, tier, sub);
      boxes[id] = {box: b, tier: tier, w: b.w, h: b.h};
      if (cur.length && curW + 12 + b.w > innerW){ rows.push({items: cur, w: curW}); cur = []; curW = 0; }
      cur.push(id); curW += (cur.length > 1 ? 12 : 0) + b.w;
    });
    if (cur.length) rows.push({items: cur, w: curW});
    var rowGap = 10, rowsH = 0;
    rows.forEach(function(r){ var rh = 0; r.items.forEach(function(id){ rh = Math.max(rh, boxes[id].h); }); r.h = rh; rowsH += rh + rowGap; });
    rowsH = Math.max(0, rowsH - rowGap);
    var boxH = 40 + rowsH + 14;
    scene += '<rect class="ggroup" x="' + padX + '" y="' + y.toFixed(1) + '" width="' + (W - padX * 2) + '" height="' + boxH.toFixed(1) + '" rx="14" fill="' + col + '" fill-opacity="0.06" stroke="' + col + '" stroke-opacity="0.55" stroke-width="1.2"/>';
    var gname = g.merged ? T('其他人物', 'Others') : (members.length === 1 ? MODEL.byId[members[0]].name : (MODEL.byId[members[0]].name + T(' 等 {1} 人', ' + {1} others', members.length - 1)));
    scene += '<circle cx="' + (padX + 20) + '" cy="' + (y + 20) + '" r="4.5" fill="' + col + '"/>';
    scene += '<text class="ggtitle" x="' + (padX + 31) + '" y="' + (y + 20) + '" fill="' + col + '">' + escHtml(gname) + '</text>';
    var ry = y + 40;
    rows.forEach(function(r){
      var rx = padX + ((W - padX * 2) - r.w) / 2;
      r.items.forEach(function(id){
        var nb = boxes[id], nx = rx + nb.w / 2, ny = ry + nb.h / 2;
        var nodeCol = g.merged ? '#6B7280' : col;
        scene += gNodeSVG(MODEL.byId[id], nb.box, nx, ny, nb.tier, nodeCol, (gIsManual(id) ? 'g-manual ' : '') + 'g-in-group');
        rx += nb.w + 12;
      });
      ry += r.h + rowGap;
    });
    legend.push({color: col, label: g.merged ? T('其他人物', 'Others') : (members[0] + (members.length > 1 ? T(' 等 {1} 人', ' + {1}', members.length - 1) : ''))});
    y += boxH + 12;
  });
  var H = Math.max(140, y + 2);
  var tierNote = T('同色卡片在同一关系圈（卡片上的大 / 中 / 小仍分主角、主要人物与其他人物）。', 'Cards of the same colour share one relation circle (big / medium / small still mark lead, major and other characters).');
  var note = T('点人物看卡片与关系条目；要看连线请切到「中心图 / 全景图 / 树状图」。', 'Tap a character for the card and its relations; switch to Focus / Network / Tree to see the lines.');
  var subtitle = T('共 {1} 人 · {2} 个关系圈', '{1} character(s) · {2} relation circle(s)', names.length, groups.length);
  return {W: W, H: H, scene: scene, legend: legend, tierNote: tierNote, note: note, subtitle: subtitle, page: 0, pageCount: 1};
}

/* ---------- network (overview): rings around the centre + tidy clusters & tray ---------- */
function gBuildForce(names, pairs, scoreFn, center){
  var ordered = names.slice().sort(function(a, b){ return scoreFn(b) - scoreFn(a); });
  if (!center || names.indexOf(center) < 0) center = ordered[0];
  if (!center) return null;
  var leadId = center, majorSet = {};
  ordered.forEach(function(id){ if (id !== leadId && Object.keys(majorSet).length < 4) majorSet[id] = 1; });
  var groups = gGroupSets(names, pairs, scoreFn), colorOf = {}, legend = [];
  groups.forEach(function(g, gi){
    var col = g.merged ? '#6B7280' : G_COLORS[gi % G_COLORS.length];
    g.members.forEach(function(id){ colorOf[id] = col; });
    legend.push({color: col, label: g.merged ? T('其他人物', 'Others') : (g.members[0] + (g.members.length > 1 ? T(' 等 {1} 人', ' + {1}', g.members.length - 1) : ''))});
  });
  var tiers = {}, boxes = {};
  names.forEach(function(id){
    var c = MODEL.byId[id], tier = id === leadId ? 'lead' : (majorSet[id] ? 'major' : 'minor');
    var sub = tier === 'lead' ? (LANG === 'en' ? ('Centre · ×' + (c.count || 0)) : ('中心 · 出现 ' + (c.count || 0) + ' 次')) : null;
    tiers[id] = tier; boxes[id] = gNodeBox(c, tier, sub);
  });
  var adj = {}; names.forEach(function(id){ adj[id] = []; });
  pairs.forEach(function(p){ if (adj[p.a] && adj[p.b]){ adj[p.a].push(p.b); adj[p.b].push(p.a); } });
  var parent = {}, depth = {}, seen = {}, rootOf = {};
  function bfs(root){
    var q = [root], ord = []; parent[root] = ''; depth[root] = 0; seen[root] = 1; rootOf[root] = root;
    while (q.length){
      var x = q.shift(); ord.push(x);
      adj[x].slice().sort(function(a, b){ return scoreFn(b) - scoreFn(a); }).forEach(function(y){
        if (!seen[y]){ seen[y] = 1; parent[y] = x; depth[y] = depth[x] + 1; rootOf[y] = root; q.push(y); }
      });
    }
    return ord;
  }
  var mainOrd = bfs(center), secComps = [], iso = [];
  ordered.forEach(function(id){
    if (seen[id]) return;
    var comp = bfs(id);
    comp.sort(function(a, b){ return scoreFn(b) - scoreFn(a); });
    if (comp.length > 1) secComps.push(comp); else iso.push(comp[0]);
  });
  secComps.forEach(function(comp){
    comp.forEach(function(id, i){
      var tier = i === 0 ? 'major' : 'minor';
      tiers[id] = tier; boxes[id] = gNodeBox(MODEL.byId[id], tier);
    });
  });
  iso.forEach(function(id){ tiers[id] = 'minor'; boxes[id] = gNodeBox(MODEL.byId[id], 'minor'); });

  var TWO = Math.PI * 2;
  function angNorm(a){ while (a < -Math.PI) a += TWO; while (a > Math.PI) a -= TWO; return a; }
  function clearR(rp, pa, ca, pbox, cbox, gap){
    var px = rp * Math.cos(pa), py = rp * Math.sin(pa);
    var ux = Math.cos(ca), uy = Math.sin(ca);
    var dxn = (pbox.w + cbox.w) / 2 + gap, dyn = (pbox.h + cbox.h) / 2 + gap;
    var rx = 1e9, ry = 1e9;
    if (Math.abs(ux) > 0.08) rx = (px + (ux > 0 ? dxn : -dxn)) / ux;
    if (Math.abs(uy) > 0.08) ry = (py + (uy > 0 ? dyn : -dyn)) / uy;
    var r = Math.min(rx, ry);
    return (r > rp ? r : rp + 12);
  }
  function radialFor(comp, root, gapR, gapT){
    var by = {}, maxD = 0;
    comp.forEach(function(id){ var d = depth[id] || 0; (by[d] = by[d] || []).push(id); if (d > maxD) maxD = d; });
    var ang = {}; ang[root] = -Math.PI / 2;
    var d, i, k, arr, t, off;
    for (d = 1; d <= maxD; d++){
      arr = by[d] || []; if (!arr.length) continue;
      if (d === 1) arr.sort(function(a, b){ return scoreFn(b) - scoreFn(a); });
      else arr.sort(function(a, b){
        var pa = ang[parent[a]], pb = ang[parent[b]];
        if (pa !== pb) return pa - pb;
        return scoreFn(b) - scoreFn(a);
      });
      by[d] = arr; k = arr.length;
      if (k === 1){ ang[arr[0]] = ang[parent[arr[0]]]; continue; }
      var start = -Math.PI / 2;
      if (d > 1){
        var bestOff = 0, bestCost = 1e18;
        for (t = 0; t < 72; t++){
          off = t * TWO / 72; var cost = 0;
          for (i = 0; i < k; i++){
            var tp = ang[parent[arr[i]]];
            var da = angNorm(start + off + i * TWO / k - tp);
            cost += da * da;
          }
          if (cost < bestCost){ bestCost = cost; bestOff = off; }
        }
        start += bestOff;
      }
      for (i = 0; i < k; i++) ang[arr[i]] = start + i * TWO / k;
    }
    var rad = {0: 0}, pos = {};
    for (d = 1; d <= maxD; d++){
      arr = by[d] || []; k = arr.length; if (!k) continue;
      var rp = rad[d - 1] || 0;
      var need = rp + 6;
      for (i = 0; i < k; i++){
        var nid = arr[i], pid = parent[nid];
        var pb0 = (d === 1) ? boxes[root] : boxes[pid];
        var pr0 = (d === 1) ? 0 : rp;
        var reqP = clearR(pr0, (d === 1) ? 0 : (ang[pid] || 0), ang[nid], pb0, boxes[nid], gapR);
        if (reqP > need) need = reqP;
      }
      if (k > 1){
        for (i = 0; i < k; i++){
          var ia = arr[i], ib = arr[(i + 1) % k];
          var dt = Math.abs(angNorm(ang[ib] - ang[ia])); if (dt < 0.05) dt = 0.05;
          var half = (boxes[ia].w + boxes[ib].w) / 2 + gapT;
          var req = half / (2 * Math.sin(Math.min(Math.PI, dt) / 2));
          if (req > need) need = req;
        }
      }
      rad[d] = Math.ceil(need);
    }
    comp.forEach(function(id){
      var dd = depth[id] || 0, r = rad[dd] || 0, a = ang[id] || 0;
      pos[id] = {x: r * Math.cos(a), y: r * Math.sin(a)};
    });
    return pos;
  }

  var mainPos = radialFor(mainOrd, center, 44, 16);
  var mx0 = 1e9, mx1 = -1e9, my0 = 1e9, my1 = -1e9;
  mainOrd.forEach(function(id){
    var b = boxes[id], p = mainPos[id];
    if (p.x - b.w / 2 < mx0) mx0 = p.x - b.w / 2;
    if (p.x + b.w / 2 > mx1) mx1 = p.x + b.w / 2;
    if (p.y - b.h / 2 < my0) my0 = p.y - b.h / 2;
    if (p.y + b.h / 2 > my1) my1 = p.y + b.h / 2;
  });
  var PAD = 14;
  var W = Math.max(380, Math.ceil(mx1 - mx0) + PAD * 2);
  var offX = PAD + (W - PAD * 2 - (mx1 - mx0)) / 2 - mx0, offY = PAD - my0;
  var pos = {};
  mainOrd.forEach(function(id){ pos[id] = {x: mainPos[id].x + offX, y: mainPos[id].y + offY}; });
  var yCur = PAD + (my1 - my0);

  // 其他互不相连的小关系圈：各自成小卡片，按行摆放
  var clusterInfo = [];
  if (secComps.length){
    yCur += 16;
    var cx = PAD, rowY = yCur, rowH = 0, maxAvail = W - PAD * 2;
    secComps.forEach(function(comp){
      var lp = radialFor(comp, comp[0], 26, 10);
      var bx0 = 1e9, bx1 = -1e9, by0 = 1e9, by1 = -1e9;
      comp.forEach(function(id){
        var b = boxes[id], p = lp[id];
        if (p.x - b.w / 2 < bx0) bx0 = p.x - b.w / 2;
        if (p.x + b.w / 2 > bx1) bx1 = p.x + b.w / 2;
        if (p.y - b.h / 2 < by0) by0 = p.y - b.h / 2;
        if (p.y + b.h / 2 > by1) by1 = p.y + b.h / 2;
      });
      var bw = bx1 - bx0, bh = by1 - by0;
      var title = MODEL.byId[comp[0]].name + T(' 等 {1} 人', ' + {1}', comp.length - 1);
      var hw = 26 + gTextW(title, 12.5);
      var cw = Math.ceil(Math.max(bw, hw)) + 22, ch = Math.ceil(30 + bh + 10);
      if (cx > PAD && cx + cw > PAD + maxAvail + 1){ cx = PAD; rowY += rowH + 10; rowH = 0; }
      var card = {left: cx, top: rowY, w: cw, h: ch, title: title, col: colorOf[comp[0]] || '#6B7280'};
      comp.forEach(function(id){
        var b = boxes[id], p = lp[id];
        pos[id] = {x: card.left + 11 + (cw - 22 - bw) / 2 + (p.x - bx0), y: card.top + 30 + (p.y - by0)};
      });
      clusterInfo.push(card);
      cx += cw + 10; if (ch > rowH) rowH = ch;
    });
    yCur = rowY + rowH;
  }

  // 未连入任何关系的人物：下方虚线框里按行排开
  var isoBox = null;
  if (iso.length){
    yCur += 16;
    var bp = PAD, innerW = W - PAD * 2, ip = 12;
    var rows = [], cur = [], cw2 = 0;
    iso.forEach(function(id){
      var b = boxes[id];
      if (cur.length && cw2 + 8 + b.w > innerW - ip * 2){ rows.push({items: cur, w: cw2}); cur = []; cw2 = 0; }
      cur.push(id); cw2 += (cur.length > 1 ? 8 : 0) + b.w;
    });
    if (cur.length) rows.push({items: cur, w: cw2});
    var rowsH = 0;
    rows.forEach(function(r){
      var m = 0; r.items.forEach(function(id){ if (boxes[id].h > m) m = boxes[id].h; });
      r.h = m; rowsH += m + 9;
    });
    rowsH -= 9;
    var boxH = 36 + rowsH + 10;
    isoBox = {x: bp, y: yCur, w: innerW, h: boxH};
    var yy = yCur + 34;
    rows.forEach(function(r){
      var xx = bp + ip + (innerW - ip * 2 - r.w) / 2;
      r.items.forEach(function(id){
        var b = boxes[id];
        pos[id] = {x: xx + b.w / 2, y: yy + r.h / 2};
        xx += b.w + 8;
      });
      yy += r.h + 9;
    });
    yCur = isoBox.y + isoBox.h;
  }
  var H = Math.ceil(yCur + PAD);

  // 背景：其他关系圈小卡片、未连入人物虚线框
  var bgScene = '';
  clusterInfo.forEach(function(card){
    bgScene += '<rect class="ggroup" x="' + card.left + '" y="' + card.top.toFixed(1) + '" width="' + card.w + '" height="' + card.h + '" rx="12" fill="' + card.col + '" fill-opacity="0.05" stroke="' + card.col + '" stroke-opacity="0.42" stroke-width="1.1"/>';
    bgScene += '<circle cx="' + (card.left + 14) + '" cy="' + (card.top + 17).toFixed(1) + '" r="3.8" fill="' + card.col + '"/>';
    bgScene += '<text class="ggtitle" x="' + (card.left + 23) + '" y="' + (card.top + 17).toFixed(1) + '" fill="' + card.col + '" style="font-size:12px">' + escHtml(card.title) + '</text>';
  });
  if (isoBox){
    bgScene += '<rect class="ggroup" x="' + isoBox.x + '" y="' + isoBox.y.toFixed(1) + '" width="' + isoBox.w + '" height="' + isoBox.h.toFixed(1) + '" rx="14" fill="#8A8478" fill-opacity="0.05" stroke="#8A8478" stroke-opacity="0.5" stroke-width="1.1"/>';
    bgScene += '<text class="ggtitle" x="' + (isoBox.x + 14) + '" y="' + (isoBox.y + 20).toFixed(1) + '" fill="#6F685C" style="font-size:12.5px">' + escHtml(T('未连入关系网的人物 · {1} 人', 'Not linked to the network · {1}', iso.length)) + '</text>';
  }

  var edgeScene = '', labelItems = [], nodeBoxes = [];
  names.forEach(function(id){ if (pos[id]) nodeBoxes.push({x: pos[id].x, y: pos[id].y, w: boxes[id].w, h: boxes[id].h}); });
  var showLabels = pairs.length <= 24;
  function addExplicit(p, isTree){
    var a = pos[p.a], b = pos[p.b]; if (!a || !b) return;
    var g = gEdgeGeom(a.x, a.y, boxes[p.a], b.x, b.y, boxes[p.b]);
    var d, vseg;
    if (isTree){
      d = 'M' + g.x1.toFixed(1) + ' ' + g.y1.toFixed(1) + 'L' + g.x2.toFixed(1) + ' ' + g.y2.toFixed(1);
      vseg = {x1: g.x1, y1: g.y1, x2: g.x2, y2: g.y2};
    } else {
      var rp = pos[rootOf[p.a]] || {x: W / 2, y: 0};
      var midx = (g.x1 + g.x2) / 2, midy = (g.y1 + g.y2) / 2;
      var dx = midx - rp.x, dy = midy - rp.y, dl = Math.sqrt(dx * dx + dy * dy) || 1;
      var chord = Math.sqrt((g.x2 - g.x1) * (g.x2 - g.x1) + (g.y2 - g.y1) * (g.y2 - g.y1)) || 1;
      if (dl < 30){ dx = -(g.y2 - g.y1); dy = (g.x2 - g.x1); dl = Math.sqrt(dx * dx + dy * dy) || 1; }
      var bow = Math.min(42, 16 + chord * 0.10);
      var cxq = midx + dx / dl * bow, cyq = midy + dy / dl * bow;
      d = 'M' + g.x1.toFixed(1) + ' ' + g.y1.toFixed(1) + 'Q' + cxq.toFixed(1) + ' ' + cyq.toFixed(1) + ' ' + g.x2.toFixed(1) + ' ' + g.y2.toFixed(1);
      var ax = 0.25 * g.x1 + 0.5 * cxq + 0.25 * g.x2, ay = 0.25 * g.y1 + 0.5 * cyq + 0.25 * g.y2;
      var ux = (g.x2 - g.x1) / chord, uy = (g.y2 - g.y1) / chord;
      vseg = {x1: ax - ux * 8, y1: ay - uy * 8, x2: ax + ux * 8, y2: ay + uy * 8};
    }
    edgeScene += '<g class="gedge-g' + (isTree ? '' : ' extra') + '" data-gedge="' + escAttr(p.key) + '"><path class="gedge-hit" d="' + d + '"/><path class="gedge" d="' + d + '"/></g>';
    if (showLabels) labelItems.push({x1: vseg.x1, y1: vseg.y1, x2: vseg.x2, y2: vseg.y2, text: gEdgeLabelShort(p), color: 'var(--tx2)'});
  }
  var treePairs = [], extraPairs = [];
  pairs.forEach(function(p){
    if (!pos[p.a] || !pos[p.b]) return;
    var isTree = (parent[p.a] === p.b || parent[p.b] === p.a);
    (isTree ? treePairs : extraPairs).push(p);
  });
  treePairs.forEach(function(p){ addExplicit(p, true); });
  extraPairs.forEach(function(p){ addExplicit(p, false); });
  var labScene = '';
  gPlaceLabels(labelItems, nodeBoxes, W, H).forEach(function(L){ labScene += gLabelSVG(L); });

  // 同场推测（可选，默认关；只在主关系网里画，免得把下方框也连乱）
  var coScene = '', isMain = {};
  mainOrd.forEach(function(id){ isMain[id] = 1; });
  if (S.coShow && GCO.length){
    GCO.forEach(function(c, k){
      if (!pos[c.a] || !pos[c.b] || !isMain[c.a] || !isMain[c.b]) return;
      var g = gEdgeGeom(pos[c.a].x, pos[c.a].y, boxes[c.a], pos[c.b].x, pos[c.b].y, boxes[c.b]);
      var d = 'M' + g.x1.toFixed(1) + ' ' + g.y1.toFixed(1) + 'L' + g.x2.toFixed(1) + ' ' + g.y2.toFixed(1);
      coScene += '<g class="gedge-g co" data-gco="' + k + '"><path class="gedge-hit" d="' + d + '"/><path class="coedge" d="' + d + '"/></g><text class="colab" x="' + ((g.x1 + g.x2) / 2).toFixed(1) + '" y="' + ((g.y1 + g.y2) / 2 + 10).toFixed(1) + '">×' + c.n + '</text>';
    });
  }

  var nodeScene = '';
  ordered.forEach(function(id){
    if (!pos[id]) return;
    var ext = (id === center ? 'root' : '') + (gIsManual(id) ? ' g-manual' : '');
    nodeScene += gNodeSVG(MODEL.byId[id], boxes[id], pos[id].x, pos[id].y, tiers[id], colorOf[id], ext);
  });

  var tierNote = T('以中心人物为圆心，一圈圈向外排开：越靠内关系越直接；同色卡片在同一关系圈，大卡是中心人物，中卡是主要人物，小标签是其他人物。',
    'Rings radiate from the centre character — the closer the ring, the more direct the link; same colour = one relation circle, big card = centre, medium = major figures, small tags = other characters.');
  var note = T('点人物卡看卡片与依据，点连线看原文依据与来源（离线规则 / 模型 / 手动），每条关系都能删除；双指缩放、拖动平移。',
    'Tap a character card for its card, a line for the evidence and its source (rule / model / manual); every relation can be removed. Pinch to zoom, drag to pan.');
  if (iso.length) note += T(' 没连进关系网的人物收在下方虚线框里。', ' People not linked to the network sit in the dashed box below.');
  if (!showLabels && pairs.length) note += T(' 连线较多，这里先不标线上的关系词，点连线可看。', ' Many lines here — relation words are hidden until you tap a line.');
  if (S.coShow && GCO.length) note += T(' 虚线是「同场推测」（只在同一句出现，不等于有关系）。', ' Dashed lines are co-mention guesses (appear in the same sentence — not a relation).');
  var subtitle = T('共 {1} 人 · {2} 条明确关系 · 以 {3} 为中心', '{1} character(s) · {2} explicit relation(s) · centred on {3}', names.length, pairs.length, MODEL.byId[center].name);
  return {W: W, H: H, scene: bgScene + edgeScene + labScene + coScene + nodeScene, legend: legend, tierNote: tierNote, note: note, subtitle: subtitle, page: 0, pageCount: 1};
}

/* ---------- tree diagram: rooted hierarchy from the centre ---------- */
function gBuildTree(names, pairs, center, scoreFn){
  var ordered = names.slice().sort(function(a, b){ return scoreFn(b) - scoreFn(a); });
  if (names.indexOf(center) < 0) center = ordered[0];
  var leadId = center, majorSet = {};
  ordered.slice(0, 6).forEach(function(id){ if (id !== leadId && Object.keys(majorSet).length < 4) majorSet[id] = 1; });
  var groups = gGroupSets(names, pairs, scoreFn), colorOf = {}, legend = [];
  groups.forEach(function(g, gi){
    var col = g.merged ? '#6B7280' : G_COLORS[gi % G_COLORS.length];
    g.members.forEach(function(id){ colorOf[id] = col; });
    legend.push({color: col, label: g.merged ? T('其他人物', 'Others') : (g.members[0] + (g.members.length > 1 ? T(' 等 {1} 人', ' + {1}', g.members.length - 1) : ''))});
  });
  var info = {};
  names.forEach(function(id){
    var c = MODEL.byId[id], tier = id === leadId ? 'lead' : (majorSet[id] ? 'major' : 'minor');
    var sub = tier === 'lead' ? (LANG === 'en' ? ('Lead · ×' + (c.count || 0)) : ('主角 · 出现 ' + (c.count || 0) + ' 次')) : null;
    info[id] = {box: gNodeBox(c, tier, sub), tier: tier};
  });
  var adj = {}; names.forEach(function(id){ adj[id] = []; });
  var pairByKey = {}; pairs.forEach(function(p){ pairByKey[p.key] = p; if (adj[p.a] && adj[p.b]){ adj[p.a].push(p.b); adj[p.b].push(p.a); } });
  // 从中心人物做 BFS，得到层级主干（父 → 子）
  var parent = {}, depth = {}, order = [], seen = {}, kids = {};
  (function bfs(){
    var q = [center]; depth[center] = 0; parent[center] = ''; seen[center] = 1;
    while (q.length){
      var x = q.shift(); order.push(x);
      adj[x].sort(function(a, b){ return scoreFn(b) - scoreFn(a); }).forEach(function(y){
        if (!seen[y]){ seen[y] = 1; depth[y] = depth[x] + 1; parent[y] = x; (kids[x] = kids[x] || []).push(y); q.push(y); }
      });
    }
  })();
  var maxDepth = 0; order.forEach(function(id){ maxDepth = Math.max(maxDepth, depth[id]); });
  var extra = ordered.filter(function(id){ return !seen[id]; });
  // 折叠子树布局：每棵子树是一个块，子块在块内按行折返；连线走块左侧的竖轨，不穿卡片
  var W = 380, MARGIN = 10, AVAIL = W - MARGIN * 2;
  var GUTTER = 14, PADT = 4, PADB = 10, GAPN = 34, VGAP = 34, HGAP = 10, FEED = 12;
  function lay(id, avail){
    var nb = info[id].box, ks = kids[id] || [];
    if (!ks.length) return {id: id, nw: nb.w, nh: nb.h, w: Math.max(nb.w, 20), h: PADT + nb.h + PADB, rows: [], rowH: []};
    var inner = avail - GUTTER;
    var cbs = ks.map(function(k){ return lay(k, inner); });
    var rows = [], cur = [], cw = 0;
    cbs.forEach(function(b){
      if (cur.length && cw + HGAP + b.w > inner){ rows.push({items: cur, w: cw}); cur = []; cw = 0; }
      cur.push(b); cw += (cur.length > 1 ? HGAP : 0) + b.w;
    });
    if (cur.length) rows.push({items: cur, w: cw});
    var contentW = 0; rows.forEach(function(r){ contentW = Math.max(contentW, r.w); });
    var rowH = rows.map(function(r){ var m = 0; r.items.forEach(function(b){ m = Math.max(m, b.h); }); return m; });
    var w = Math.max(GUTTER + contentW, nb.w + 6);
    var total = 0; rowH.forEach(function(h){ total += h; });
    var h = PADT + nb.h + GAPN + total + VGAP * (rows.length - 1) + PADB;
    return {id: id, nw: nb.w, nh: nb.h, w: w, h: h, rows: rows, rowH: rowH, contentW: contentW};
  }
  var root = lay(center, AVAIL);
  var pos = {};
  (function place(b, left, top){
    b.left = left; b.top = top;
    pos[b.id] = {x: left + b.w / 2, y: top + PADT + b.nh / 2};
    if (!b.rows.length) return;
    var innerLeft = left + GUTTER, innerW = b.w - GUTTER;
    var y = top + PADT + b.nh + GAPN;
    b.rowTops = [];
    b.rows.forEach(function(r, ri){
      b.rowTops.push(y);
      var x = innerLeft + (innerW - r.w) / 2;
      r.items.forEach(function(cb){ place(cb, x, y); x += cb.w + HGAP; });
      y += b.rowH[ri] + VGAP;
    });
  })(root, (W - root.w) / 2, 12);
  function branchPath(tx, fy, cx, cy){
    var d = 'M' + tx.toFixed(1) + ' ' + fy.toFixed(1);
    if (Math.abs(cx - tx) < 7) return d + 'L' + cx.toFixed(1) + ' ' + cy.toFixed(1);
    var dir = cx > tx ? 1 : -1, r = Math.min(6, Math.abs(cx - tx) / 2, Math.max(1, (cy - fy) / 2));
    return d + 'L' + (cx - dir * r).toFixed(1) + ' ' + fy.toFixed(1) + 'Q' + cx.toFixed(1) + ' ' + fy.toFixed(1) + ' ' + cx.toFixed(1) + ' ' + (fy + r).toFixed(1) + 'L' + cx.toFixed(1) + ' ' + cy.toFixed(1);
  }
  var sceneEdges = '', labels = [], placedLabs = [];
  function walk(b){
    if (!b.rows.length) return;
    var pb = info[b.id].box, pcx = pos[b.id].x, pbot = pos[b.id].y + pb.h / 2;
    var turnY = pbot + 8, trunkX = b.left + 6, lastFy = b.rowTops[b.rowTops.length - 1] - FEED;
    var td = 'M' + pcx.toFixed(1) + ' ' + pbot.toFixed(1) + 'L' + pcx.toFixed(1) + ' ' + turnY.toFixed(1) + 'L' + (trunkX + 4).toFixed(1) + ' ' + turnY.toFixed(1) + 'Q' + trunkX.toFixed(1) + ' ' + turnY.toFixed(1) + ' ' + trunkX.toFixed(1) + ' ' + (turnY + 4).toFixed(1) + 'L' + trunkX.toFixed(1) + ' ' + lastFy.toFixed(1);
    sceneEdges += '<g class="gedge-g gtrunk"><path class="gedge" d="' + td + '"/></g>';
    b.rows.forEach(function(r, ri){
      var fy = b.rowTops[ri] - FEED, prevLab = [];
      r.items.forEach(function(cb){
        var p = pairByKey[pairKey(b.id, cb.id)];
        var ccx = cb.left + cb.w / 2, ctop = cb.top + PADT;
        var d = branchPath(trunkX, fy, ccx, ctop);
        var key = p ? p.key : pairKey(b.id, cb.id);
        sceneEdges += '<g class="gedge-g" data-gedge="' + escAttr(key) + '"><path class="gedge-hit" d="' + d + '"/><path class="gedge" d="' + d + '"/></g>';
        if (p){
          var txt = gEdgeLabelShort(p), lw = gTextW(txt, 10.8) + 14, ly = fy, guard = 0;
          while (guard < 2){
            var clash = false;
            for (var i = 0; i < prevLab.length; i++){
              var q = prevLab[i];
              if (Math.abs(ccx - q.x) < (lw + q.w) / 2 + 2 && Math.abs(ly - q.y) < 19){ clash = true; break; }
            }
            if (!clash) break;
            ly -= 6; guard++;
          }
          var L = {x: ccx, y: ly, w: lw, h: 18, text: txt, color: 'var(--tx2)'};
          prevLab.push(L); labels.push(L);
        }
        walk(cb);
      });
    });
  }
  walk(root);
  var mainBottom = 12 + root.h;
  var scene = sceneEdges;
  labels.forEach(function(L){ scene += gLabelSVG(L); });
  order.forEach(function(id){
    var c = MODEL.byId[id];
    var ext = (id === center ? 'root' : '') + (gIsManual(id) ? ' g-manual' : '');
    scene += gNodeSVG(c, info[id].box, pos[id].x, pos[id].y, info[id].tier, colorOf[id], ext);
  });
  // 没连进主干的人物：收进下方虚线框，按行排开
  var H = mainBottom + 14;
  if (extra.length){
    var bp = 10, innerW0 = W - bp * 2, rows2 = [], cur2 = [], cw2 = 0;
    extra.forEach(function(id){
      var bb = info[id].box;
      if (cur2.length && cw2 + 8 + bb.w > innerW0 - 28){ rows2.push({items: cur2, w: cw2}); cur2 = []; cw2 = 0; }
      cur2.push(id); cw2 += (cur2.length > 1 ? 8 : 0) + bb.w;
    });
    if (cur2.length) rows2.push({items: cur2, w: cw2});
    var rh = 0; rows2.forEach(function(r){ var m = 0; r.items.forEach(function(id){ m = Math.max(m, info[id].box.h); }); r.h = m; rh += m + 10; });
    var boxY = mainBottom + 16, boxH = 36 + rh + 8;
    scene += '<rect class="ggroup" x="' + bp + '" y="' + boxY.toFixed(1) + '" width="' + innerW0 + '" height="' + boxH.toFixed(1) + '" rx="14" fill="#8A8478" fill-opacity="0.05" stroke="#8A8478" stroke-opacity="0.5" stroke-width="1.1"/>';
    scene += '<text class="ggtitle" x="' + (bp + 14) + '" y="' + (boxY + 21).toFixed(1) + '" fill="#6F685C">' + escHtml(T('未连入主干的人物 · {1} 人', 'Not linked to the main tree · {1}', extra.length)) + '</text>';
    var yy = boxY + 36;
    rows2.forEach(function(r){
      var xx = bp + 14 + (innerW0 - 28 - r.w) / 2;
      r.items.forEach(function(id){
        var bb = info[id].box;
        pos[id] = {x: xx + bb.w / 2, y: yy + r.h / 2};
        xx += bb.w + 8;
      });
      yy += r.h + 10;
    });
    extra.forEach(function(id){
      var c = MODEL.byId[id];
      scene += gNodeSVG(c, info[id].box, pos[id].x, pos[id].y, info[id].tier, colorOf[id], gIsManual(id) ? ' g-manual' : '');
    });
    H = boxY + boxH + 12;
  }
  var tierNote = T('以中心人物为根、按层级自上而下排开（子辈在父辈下方）；同色卡片在同一关系圈，大卡为主角，中卡为主要人物，小标签为其他人物；没连进主干的人物收在下方虚线框里。',
    'Laid out level by level from the focus character (children sit below their parent); same colour = one circle, big = lead, medium = major, small = other; people not linked to the main tree sit in the dashed box below.');
  var note = T('带字的连线是主干上的层级关系（父辈→子辈）；其他明确关系请看「全景图」或「中心图」。点人物或连线看原文依据。',
    'Labelled connectors are the tree’s parent → child links; for other explicit relations see Network or Focus. Tap a character or line for the evidence.');
  var subtitle = T('以 {1} 为根 · 共 {2} 人 · {3} 层', 'Rooted at {1} · {2} character(s) · {3} level(s)', MODEL.byId[center].name, names.length, maxDepth + 1);
  return {W: W, H: Math.ceil(H), scene: scene, legend: legend, tierNote: tierNote, note: note, subtitle: subtitle, page: 0, pageCount: 1};
}

/* ---------- view state, pan & zoom ---------- */
var GPAGE = 0, GLAST = null, GEDGE_MAP = null, GVIEW = {k: 1, tx: 0, ty: 0, vw: 380, vh: 420, W: 520, H: 460, minK: 0.4, maxK: 3.6};
var GDRAG = {moved: false, dragging: false, suppressUntil: 0};
function gApplyView(){
  var sc = $('#gScene'); if (!sc) return;
  sc.setAttribute('transform', 'translate(' + GVIEW.tx.toFixed(2) + ',' + GVIEW.ty.toFixed(2) + ') scale(' + GVIEW.k.toFixed(4) + ')');
}
function gClampPan(){
  var k = GVIEW.k, sw = GVIEW.W * k, sh = GVIEW.H * k;
  var mx = Math.min(60, GVIEW.vw * 0.16), my = 40;
  if (sw <= GVIEW.vw) GVIEW.tx = (GVIEW.vw - sw) / 2;
  else GVIEW.tx = Math.min(mx, Math.max(GVIEW.vw - sw - mx, GVIEW.tx));
  if (sh <= GVIEW.vh) GVIEW.ty = (GVIEW.vh - sh) / 2;
  else GVIEW.ty = Math.min(my, Math.max(GVIEW.vh - sh - my, GVIEW.ty));
}
function gViewInit(){
  var box = $('#graphBox'), svg = $('#graphSvg'), st = $('#gStage');
  if (!box || !svg || !GLAST) return;
  var ref = st || box;
  var vw = Math.max(220, ref.clientWidth || 380), vh = Math.max(220, ref.clientHeight || 420);
  GVIEW.vw = vw; GVIEW.vh = vh; GVIEW.W = GLAST.W; GVIEW.H = GLAST.H;
  svg.setAttribute('viewBox', '0 0 ' + vw + ' ' + vh);
  var k = Math.min(1.25, vw / GLAST.W, vh / GLAST.H);
  GVIEW.k = k;
  var fitAll = Math.min(vw / GLAST.W, vh / GLAST.H);
  GVIEW.minK = Math.max(0.18, Math.min(k, fitAll) * 0.85);
  GVIEW.maxK = 3.6;
  GVIEW.tx = (vw - GLAST.W * k) / 2;
  GVIEW.ty = (GLAST.H * k <= vh) ? (vh - GLAST.H * k) / 2 : 4;
  gClampPan();
  gApplyView();
}
function gZoomBy(f, px, py){
  if (!GLAST) return;
  if (px == null){ px = GVIEW.vw / 2; py = GVIEW.vh / 2; }
  var sx = (px - GVIEW.tx) / GVIEW.k, sy = (py - GVIEW.ty) / GVIEW.k;
  var nk = Math.max(GVIEW.minK, Math.min(GVIEW.maxK, GVIEW.k * f));
  GVIEW.k = nk; GVIEW.tx = px - sx * nk; GVIEW.ty = py - sy * nk;
  gClampPan(); gApplyView();
}
function gBindView(){
  var box = $('#graphBox'); if (!box || box.__gvBound) return;
  box.__gvBound = 1;
  var ptrs = {}, pinch0 = null, on = false;
  function loc(e){ var r = ($('#gStage') || box).getBoundingClientRect(); return {x: e.clientX - r.left, y: e.clientY - r.top, cx: e.clientX, cy: e.clientY}; }
  function keys(){ return Object.keys(ptrs); }
  function onMove(e){
    if (!ptrs[e.pointerId] || !GLAST) return;
    ptrs[e.pointerId] = loc(e);
    var ks = keys();
    if (ks.length >= 2 && pinch0){
      var a = ptrs[ks[0]], b = ptrs[ks[1]];
      var d = Math.sqrt(Math.pow(a.x - b.x, 2) + Math.pow(a.y - b.y, 2)) || 1;
      var mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
      var nk = Math.max(GVIEW.minK, Math.min(GVIEW.maxK, pinch0.k0 * d / pinch0.d0));
      var sx = (pinch0.cx - pinch0.tx0) / pinch0.k0, sy = (pinch0.cy - pinch0.ty0) / pinch0.k0;
      GVIEW.k = nk; GVIEW.tx = mx - sx * nk; GVIEW.ty = my - sy * nk;
      gClampPan(); gApplyView();
    } else if (ks.length === 1){
      var dx = e.clientX - GDRAG.x0, dy = e.clientY - GDRAG.y0;
      if (!GDRAG.dragging && Math.sqrt(dx * dx + dy * dy) < 6) return;
      GDRAG.dragging = true; GDRAG.moved = true;
      GVIEW.tx = GDRAG.tx0 + dx; GVIEW.ty = GDRAG.ty0 + dy;
      gClampPan(); gApplyView();
    }
    if (e.cancelable && e.pointerType !== 'mouse') e.preventDefault();
  }
  function off(e){
    if (!ptrs[e.pointerId]) return;
    delete ptrs[e.pointerId];
    var ks = keys();
    if (ks.length === 1){
      // one finger stays down after a pinch: restart dragging from where it is, without a jump
      pinch0 = null;
      var p = ptrs[ks[0]];
      GDRAG.x0 = p.cx; GDRAG.y0 = p.cy; GDRAG.tx0 = GVIEW.tx; GDRAG.ty0 = GVIEW.ty; GDRAG.dragging = false;
      return;
    }
    if (!ks.length){
      pinch0 = null;
      if (on){ window.removeEventListener('pointermove', onMove, true); window.removeEventListener('pointerup', off, true); window.removeEventListener('pointercancel', off, true); on = false; }
      if (GDRAG.moved) GDRAG.suppressUntil = Date.now() + 320;
      GDRAG.moved = false; GDRAG.dragging = false;
    }
  }
  box.addEventListener('pointerdown', function(e){
    if (!GLAST) return;
    if (e.target && e.target.closest && e.target.closest('.g-zoom')) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    ptrs[e.pointerId] = loc(e);
    var ks = keys();
    GDRAG.x0 = e.clientX; GDRAG.y0 = e.clientY; GDRAG.tx0 = GVIEW.tx; GDRAG.ty0 = GVIEW.ty;
    if (ks.length === 1){ GDRAG.moved = false; GDRAG.dragging = false; }
    if (ks.length >= 2){
      var a = ptrs[ks[0]], b = ptrs[ks[1]];
      pinch0 = {d0: Math.sqrt(Math.pow(a.x - b.x, 2) + Math.pow(a.y - b.y, 2)) || 1, k0: GVIEW.k, cx: (a.x + b.x) / 2, cy: (a.y + b.y) / 2, tx0: GVIEW.tx, ty0: GVIEW.ty};
      GDRAG.moved = true; GDRAG.dragging = false;
    }
    if (!on){
      on = true;
      window.addEventListener('pointermove', onMove, true);
      window.addEventListener('pointerup', off, true);
      window.addEventListener('pointercancel', off, true);
    }
  });
  // swallow the click that follows a drag / pinch
  box.addEventListener('click', function(e){
    if (Date.now() < GDRAG.suppressUntil){ e.stopPropagation(); e.preventDefault(); }
  }, true);
  box.addEventListener('wheel', function(e){
    if (!GLAST) return;
    if (e.target && e.target.closest && e.target.closest('.g-zoom')) return;
    e.preventDefault();
    var p = loc(e);
    gZoomBy(e.deltaY < 0 ? 1.14 : 1 / 1.14, p.x, p.y);
  }, {passive: false});
}

/* ---------- export (PNG / SVG) ---------- */
var G_EXPORT_CSS = ''
  + ':root{--acc:#2D6189;--acc-soft:#E8EEF4;--acc-tx:#FFFFFF;--tx:#25221D;--tx2:#6F685C;--paper:#F6F4EE;--panel:#FFFDF8}'
  + '.gnode text{font-family:"Microsoft YaHei","PingFang SC","Noto Sans CJK SC","Noto Sans SC",sans-serif;dominant-baseline:central;user-select:none}'
  + '.gnode .gcard{stroke:var(--nc,#2D6189);stroke-width:1.5px}'
  + '.gnode .gname{fill:#25221D;font-weight:600;text-anchor:middle}'
  + '.gnode.g-lead .gcard{fill:#2D6189;stroke:#2D6189}'
  + '.gnode.g-lead .gname{fill:#FFFFFF;font-weight:700;text-anchor:start}'
  + '.gnode.g-lead .gsub{fill:#FFFFFF;fill-opacity:.88;font-size:10.5px;text-anchor:start}'
  + '.gnode.g-lead .gava{fill:#FFFFFF;fill-opacity:.2;stroke:#FFFFFF;stroke-opacity:.7;stroke-width:1.2}'
  + '.gnode.g-lead .gava-t{fill:#FFFFFF;font-weight:700;font-size:14px;text-anchor:middle}'
  + '.gnode.g-major .gcard{fill:#2D6189;fill-opacity:.13;stroke-width:1.6}'
  + '.gnode.g-major .gaccent{fill:#2D6189}'
  + '.gnode.g-minor .gcard{fill:#FFFDF8;stroke-opacity:.62;stroke-width:1.25}'
  + '.gnode.g-minor .gdot{fill:#2D6189}'
  + '.gnode.g-manual .gcard{stroke-dasharray:4 2.6}'
  + '.gedge{fill:none;stroke:#6F685C;stroke-width:1.6;stroke-opacity:.7;stroke-linecap:round}'
  + '.gedge-hit{fill:none;stroke:transparent;stroke-width:14}'
  + '.coedge{fill:none;stroke:#6F685C;stroke-width:1;stroke-dasharray:4 4;stroke-opacity:.45}'
  + '.glab-bg{fill:#FFFDF8;stroke-width:1;fill-opacity:.94}'
  + '.elab{fill:#25221D;font-size:10.8px;font-weight:600;text-anchor:middle;dominant-baseline:central;font-family:"Microsoft YaHei","PingFang SC","Noto Sans CJK SC","Noto Sans SC",sans-serif}'
  + '.colab{fill:#6F685C;font-size:10px;text-anchor:middle;dominant-baseline:central;paint-order:stroke;stroke:#F6F4EE;stroke-width:3px}'
  + '.ggroup{stroke-dasharray:none}'
  + '.ggtitle{font-family:"Microsoft YaHei","PingFang SC","Noto Sans CJK SC","Noto Sans SC",sans-serif;font-size:13px;font-weight:700;dominant-baseline:central}';

function gWrapText(s, fs, maxW){
  s = String(s == null ? '' : s);
  var lines = [], cur = '', w = 0, arr = Array.from(s);
  for (var i = 0; i < arr.length; i++){
    var ch = arr[i];
    if (ch === '\n'){ lines.push(cur); cur = ''; w = 0; continue; }
    var cw = gTextW(ch, fs);
    if (w + cw > maxW && cur){
      if (/[A-Za-z0-9,.;:!?'’)\]]/.test(ch) && cur.lastIndexOf(' ') > cur.length * 0.5){
        var cut = cur.lastIndexOf(' ');
        lines.push(cur.slice(0, cut)); cur = cur.slice(cut + 1); w = gTextW(cur, fs);
      } else { lines.push(cur); cur = ''; w = 0; }
    }
    cur += ch; w += cw;
  }
  if (cur) lines.push(cur);
  return lines.length ? lines : [''];
}
function gExportStandalone(){
  if (!GLAST) return '';
  var W = GLAST.W, H = GLAST.H, pad = 22, headH = 72, maxW = W - pad * 2;
  var legend = GLAST.legend || [], F = '"Microsoft YaHei","PingFang SC","Noto Sans CJK SC","Noto Sans SC",sans-serif';
  var title = (LANG === 'en' ? 'Character map · ' + (BOOK ? BOOK.title : '') : '《' + (BOOK ? BOOK.title : '') + '》人物关系图');
  var sub = GLAST.subtitle || '';
  if (gTextW(title, 21) > maxW) title = (LANG === 'en' ? 'Character map' : '人物关系图');
  var body = '';
  var y = headH + H;
  var tierNote = GLAST.tierNote || '';
  if (tierNote){
    var tl = gWrapText(tierNote, 11, maxW);
    y += 22;
    tl.forEach(function(line, i){ body += '<text x="' + pad + '" y="' + (y + i * 16) + '" font-family=\'' + F + '\' font-size="11" fill="#6F685C">' + escHtml(line) + '</text>'; });
    y += (tl.length - 1) * 16;
  }
  if (legend.length){
    var ly = y + 28, lx = pad;
    legend.forEach(function(it){
      var w = 22 + gTextW(it.label, 12) + 18;
      if (lx + w > W - pad && lx > pad){ lx = pad; ly += 22; }
      body += '<circle cx="' + (lx + 5) + '" cy="' + (ly - 4) + '" r="5" fill="' + it.color + '"/><text x="' + (lx + 16) + '" y="' + ly + '" font-family=\'' + F + '\' font-size="12" fill="#25221D">' + escHtml(it.label) + '</text>';
      lx += w;
    });
    y = ly;
  }
  y += 28;
  var note = T('由 Emendleaf 离线整理；人物、关系与推断可能有遗漏或错误，请以原文为准。', 'Organised offline by Emendleaf; characters and relations may be incomplete or wrong — please rely on the original text.');
  var nl = gWrapText(note, 10.5, maxW);
  var noteY = y;
  var sigY = noteY + (nl.length - 1) * 15 + 19;
  var gh = sigY + 12;
  var noteSvg = '';
  nl.forEach(function(line, i){ noteSvg += '<text x="' + pad + '" y="' + (noteY + i * 15) + '" font-family=\'' + F + '\' font-size="10.5" fill="#6F685C">' + escHtml(line) + '</text>'; });
  return '<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + gh + '" viewBox="0 0 ' + W + ' ' + gh + '">'
    + '<style>' + G_EXPORT_CSS + '</style>'
    + '<rect x="0" y="0" width="' + W + '" height="' + gh + '" fill="#F6F4EE"/>'
    + '<text x="' + pad + '" y="34" font-family=\'' + F + '\' font-size="21" font-weight="700" fill="#25221D">' + escHtml(title) + '</text>'
    + '<text x="' + pad + '" y="55" font-family=\'' + F + '\' font-size="11.5" fill="#6F685C">' + escHtml(sub) + '</text>'
    + '<g transform="translate(0,' + headH + ')">' + GLAST.scene + '</g>'
    + body + noteSvg
    + '<text x="' + (W - pad) + '" y="' + sigY + '" font-family="Georgia,serif" font-size="10.5" fill="#6F685C" text-anchor="end">Emendleaf</text>'
    + '</svg>';
}
function graphPngBlob(){
  return new Promise(function(resolve, reject){
    try{
      var svg = gExportStandalone();
      if (!svg){ reject(new Error('no graph')); return; }
      var mw = /width="(\d+)"/.exec(svg), mh = /height="(\d+)"/.exec(svg);
      var gw = parseInt(mw[1], 10), gh = parseInt(mh[1], 10), scale = 2;
      var blob = new Blob([svg], {type: 'image/svg+xml;charset=utf-8'});
      var url = URL.createObjectURL(blob), img = new Image();
      img.onload = function(){
        try{
          var cv = document.createElement('canvas'); cv.width = gw * scale; cv.height = gh * scale;
          var ctx = cv.getContext('2d');
          ctx.fillStyle = '#F6F4EE'; ctx.fillRect(0, 0, cv.width, cv.height);
          ctx.drawImage(img, 0, 0, cv.width, cv.height);
          try{ URL.revokeObjectURL(url); }catch(x){}
          cv.toBlob(function(b){ if (b) resolve(b); else reject(new Error('toBlob failed')); }, 'image/png');
        }catch(e){ try{ URL.revokeObjectURL(url); }catch(x){} reject(e); }
      };
      img.onerror = function(){ try{ URL.revokeObjectURL(url); }catch(x){} reject(new Error('svg load failed')); };
      img.src = url;
    }catch(e){ reject(e); }
  });
}
function graphExportPNG(){
  if (!GLAST || !BOOK){ toast(T('先打开一本书', 'Open a book first.')); return; }
  toast(T('正在生成关系图图片…', 'Rendering the map image…'), 2600);
  graphPngBlob().then(function(blob){
    var nm = safeName(BOOK.title) + T('-人物关系图', '-character-map') + (GLAST.pageCount > 1 ? '-P' + (GLAST.page + 1) : '') + '.png';
    downloadBlob(nm, blob);
    toast(T('已导出人物关系图图片（PNG，高清；浅色纸底，含图例）', 'Exported the character map as a high-resolution PNG (light paper, legend included).'), 3000);
  }).catch(function(e){
    toast(T('导出图片失败：{1}', 'Could not export the image: {1}', (e && e.message) || e), 3400);
  });
}
function graphExportSVG(){
  if (!GLAST || !BOOK){ toast(T('先打开一本书', 'Open a book first.')); return; }
  var svg = gExportStandalone();
  var nm = safeName(BOOK.title) + T('-人物关系图', '-character-map') + (GLAST.pageCount > 1 ? '-P' + (GLAST.page + 1) : '') + '.svg';
  downloadBytes(nm, new TextEncoder().encode(svg), 'image/svg+xml;charset=utf-8');
  toast(T('已导出人物关系图（SVG 矢量，可放大打印）', 'Exported the character map as a scalable SVG.'), 2800);
}
function gPagerHTML(b){
  if (!b || !(b.pageCount > 1)) return '';
  var pg = b.page || 0;
  return '<div class="g-pager"><button type="button" class="btn small gpg" data-act="gPage" data-p="-1"' + (pg <= 0 ? ' disabled' : '') + '>‹ ' + T('上一张', 'Prev') + '</button>'
    + '<span class="gpg-info">' + T('第 {1} / {2} 张', 'Sheet {1} / {2}', pg + 1, b.pageCount) + '</span>'
    + '<button type="button" class="btn small gpg" data-act="gPage" data-p="1"' + (pg >= b.pageCount - 1 ? ' disabled' : '') + '>' + T('下一张', 'Next') + ' ›</button></div>';
}
function gLegendHTML(b){
  var s = '';
  if (b.legend && b.legend.length){
    s += '<div class="g-lg-row">' + b.legend.map(function(x){ return '<span class="g-lg"><i style="background:' + x.color + '"></i>' + escHtml(x.label) + '</span>'; }).join('') + '</div>';
  }
  if (b.tierNote) s += '<div class="g-lg-note">' + escHtml(b.tierNote) + '</div>';
  if (b.note) s += '<div class="g-lg-note">' + escHtml(b.note) + '</div>';
  return s;
}

/* ---------- render ---------- */
function renderGraph(){
  var box = $('#graphBox'); if (!box) return;
  try{ renderGraphEditBar(); }catch(e){}
  var chars = (MODEL && MODEL.chars) || [];
  var sel = $('#gCenter');
  if (sel){
    var sopt = chars.map(function(c){ return '<option value="' + escAttr(c.id) + '">' + escHtml(c.name) + '</option>'; }).join('');
    if (sel.getAttribute('data-opts') !== sopt){ sel.innerHTML = sopt; sel.setAttribute('data-opts', sopt); }
    var cid = S.graphCenter;
    if (!MODEL || !MODEL.byId[cid]){ cid = chars.length ? chars[0].id : ''; S.graphCenter = cid; }
    sel.value = cid;
  }
  var mode = S.graphMode;
  if (mode !== 'circle' && mode !== 'force' && mode !== 'tree') mode = 'star';
  S.graphMode = mode;
  $$('#gModeSeg button').forEach(function(b){ b.classList.toggle('on', b.getAttribute('data-gmode') === mode); });
  var coBox = $('#gCo'); if (coBox) coBox.checked = !!S.coShow;
  var coRow = $('#gCoRow'); if (coRow) coRow.style.display = (mode === 'force') ? '' : 'none';
  var limRow = $('#gLimitRow'); if (limRow) limRow.style.display = (mode === 'star') ? 'none' : '';
  var legendBox = $('#gLegend'), pagerBox = $('#gPager');
  if (!BOOK){
    box.innerHTML = '<div class="empty" style="padding:18px">' + T('打开一本书后，这里会画出人物关系。', 'Open a book and its relations map will be drawn here.') + '</div>';
    $('#gInfo').innerHTML = ''; if (legendBox) legendBox.innerHTML = ''; if (pagerBox) pagerBox.innerHTML = ''; GLAST = null; return;
  }
  if (!chars.length){
    box.innerHTML = '<div class="empty" style="padding:18px">' + T('这本书里还没有识别到人物，暂时画不出关系图。', 'No characters recognised in this book yet, so there is no map to draw.') + '</div>';
    $('#gInfo').innerHTML = ''; if (legendBox) legendBox.innerHTML = ''; if (pagerBox) pagerBox.innerHTML = ''; GLAST = null; return;
  }
  var allNames = chars.map(function(c){ return c.id; });
  var pairsAll = buildPairs(MODEL);
  GEDGE_MAP = {};
  pairsAll.forEach(function(p){ GEDGE_MAP[p.key] = p; });
  var deg = {}; pairsAll.forEach(function(p){ deg[p.a] = (deg[p.a] || 0) + 1; deg[p.b] = (deg[p.b] || 0) + 1; });
  function score(id){ var c = MODEL.byId[id]; return (c ? (c.count || 0) : 0) + (deg[id] || 0) * 12 + (gIsManual(id) ? 4 : 0); }
  var gmod = GLIMIT || 'top', names;
  if (gmod === 'all') names = allNames.slice();
  else if (gmod === 'rel') names = allNames.filter(function(id){ return deg[id]; });
  else names = allNames.slice().sort(function(a, b){ return score(b) - score(a); }).slice(0, 30);
  if (!names.length) names = allNames.slice(0, 30);
  var center = (MODEL.byId[S.graphCenter]) ? S.graphCenter : (names[0] || allNames[0]);
  if (mode !== 'star' && names.indexOf(center) < 0) names.push(center);
  names = names.slice().sort(function(a, b){ return score(b) - score(a); });
  var nameSet = {}; names.forEach(function(n){ nameSet[n] = 1; });
  var pairs = pairsAll.filter(function(p){ return nameSet[p.a] && nameSet[p.b]; });
  var pairSet = {}; pairs.forEach(function(p){ pairSet[p.key] = 1; });
  GCO = (MODEL.co || []).filter(function(c){ return c.n >= 2 && nameSet[c.a] && nameSet[c.b] && !pairSet[pairKey(c.a, c.b)]; }).slice(0, 12);

  var built = null;
  if (mode === 'star') built = gBuildFocus(score);
  else if (mode === 'circle') built = gBuildGroup(names, pairs, score);
  else if (mode === 'tree') built = gBuildTree(names, pairs, center, score);
  else built = gBuildForce(names, pairs, score, center);
  if (!built){
    box.innerHTML = '<div class="empty" style="padding:18px">' + T('这本书里还没有识别到人物，暂时画不出关系图。', 'No characters recognised in this book yet, so there is no map to draw.') + '</div>';
    if (legendBox) legendBox.innerHTML = ''; if (pagerBox) pagerBox.innerHTML = ''; GLAST = null; return;
  }
  GLAST = built;
  box.innerHTML = '<div class="g-stage" id="gStage"><svg id="graphSvg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + escAttr(T('人物关系图', 'Relations map')) + '" preserveAspectRatio="xMidYMid meet"><g id="gScene">' + built.scene + '</g></svg>'
    + '<div class="g-pinch-hint">' + T('双指缩放 · 拖动平移', 'Pinch to zoom · drag to pan') + '</div></div>'
    + '<div class="g-zoom" role="group" aria-label="' + escAttr(T('缩放', 'Zoom')) + '"><button type="button" class="gz" data-act="gZoom" data-z="in" aria-label="' + escAttr(T('放大', 'Zoom in')) + '" title="' + escAttr(T('放大', 'Zoom in')) + '">＋</button><button type="button" class="gz" data-act="gZoom" data-z="out" aria-label="' + escAttr(T('缩小', 'Zoom out')) + '" title="' + escAttr(T('缩小', 'Zoom out')) + '">－</button><button type="button" class="gz gz-fit" data-act="gZoom" data-z="fit" title="' + escAttr(T('回到合适大小', 'Reset view')) + '" aria-label="' + escAttr(T('回到合适大小', 'Reset view')) + '">⤢</button></div>';
  var stEl0 = $('#gStage');
  if (stEl0){
    var bw0 = Math.max(260, box.clientWidth || 340);
    var th0 = Math.round(Math.min((window.innerHeight || 720) * 0.68, Math.max(272, Math.min(620, (built.H / built.W) * bw0))));
    stEl0.style.height = th0 + 'px';
  }
  if (pagerBox) pagerBox.innerHTML = gPagerHTML(built);
  if (legendBox) legendBox.innerHTML = gLegendHTML(built);
  gViewInit();
  if (GINFO) showGraphInfo(GINFO.type, GINFO.key, true); else setGraphHint();
}
function setGraphHint(){
  GINFO = null;
  var info = $('#gInfo'); if (!info) return;
  if (!BOOK || !MODEL || !MODEL.chars.length){ info.innerHTML = ''; return; }
  var gnote = '';
  try{
    var shownN = $$('#graphSvg .gnode').length, totN = (MODEL.chars || []).length;
    if (totN > shownN && S.graphMode !== 'star') gnote = '<div class="g-limit">' + T('当前选出 <b>{1}</b> 位人物（共 {2} 位）。可在上方「显示」里切换「只看有关系的 / 全部人物」。', 'Showing <b>{1}</b> selected characters (of {2}). Switch “with relations / all” under Show above.', shownN, totN) + '</div>';
  }catch(e){}
  info.innerHTML = gnote + T('点<b>人物卡</b>看卡片与依据，点<b>连线</b>看原文依据与来源（离线规则 / 模型 / 手动），每条关系都能编辑或删除。<br>大卡是主角 / 当前中心，中卡是主要人物，小标签是配角；中心图的连线颜色按关系类别（亲属 / 感情 / 师友 / 对立 / 其他），虚线只是同场推测，不等于有关系。<br>双指或滚轮缩放、拖动平移（画布下方右侧也有 ＋ / － / ⤢）；「中心图」每张最多 6 人，人多可翻页；「分组图」按关系圈分组；「全景图」以中心为圆心一圈圈向外排开；「树状图」按层级排开主干（其他关系看全景图）。识别不全或不准？点上方「✦ 用模型修正关系」或「＋ 加人物 / ＋ 加关系」自己改。',
    'Click a <b>character card</b> for its card, a <b>line</b> for the evidence and its source (rule / model / manual); every relation can be edited or removed.<br>Big card = lead / focus, medium = major, small tag = supporting; in Focus, line colours follow the kind of relation (family / romance / mentor-friend / rival / other); dashed lines are co-mention guesses, not relations.<br>Pinch or wheel to zoom, drag to pan (or use ＋ / － / ⤢ below the map on the right); Focus shows up to 6 people per sheet with paging, Groups clusters relation circles, Network lays the cast out in rings around the centre, Tree lays out the parent → child trunk (see Network for other links). Missing or wrong? Press “✦ Refine with model” above, or “＋ Add character / ＋ Add relation” to fix it by hand.');
}
function showGraphInfo(type, key, silent){
  var info = $('#gInfo'); if (!info || !MODEL) return;
  GINFO = {type: type, key: key};
  if (type === 'node'){
    var c = MODEL.byId[key]; if (!c){ setGraphHint(); return; }
    var fl = factsFor(key);
    var fc = c.first && BOOK.chapters[c.first.ch] ? BOOK.chapters[c.first.ch].title : '';
    var html = '<b>' + escHtml(c.name) + '</b>' + (c.aliases.length ? T('（{1}）', ' (aka {1})', escHtml(c.aliases.join(LANG === 'en' ? ', ' : '、'))) : '') + T(' · 出现 {1} 次', ' · mentioned ×{1}', c.count) + (fc ? T(' · 首见「{1}」', ' · first in “{1}”', escHtml(fc)) : '');
    if (fl.length){
      fl.slice(0, 6).forEach(function(f){
        html += '<div class="fact">' + stmtHTML(f.fact, key) + ' ' + relSrcTag(f.fact) + (f.fact.ev[0] ? '<div class="quote">“' + escHtml(trunc(f.fact.ev[0].quote, 70)) + '”</div>' : '') + ' ' + relEditBtn(f.idx) + relDelBtn(f.idx) + '</div>';
      });
    } else html += '<div class="fact">' + T('还没有这条人物的关系。可看虚线推测或原文，也可以点下面「＋ 加关系」手动补一条。', 'No relations for this character yet. Check the dashed guesses or the text, or add one by hand below.') + '</div>';
    html += (c.note ? '<div class="pane-note" style="margin:4px 0 0">' + escHtml(c.note) + '</div>' : '');
    html += '<div class="pop-row"><button type="button" class="btn small primary" data-act="bioOpen" data-cid="' + escAttr(key) + '">✦ ' + T('人物小传', 'Portrait') + '</button><button type="button" class="btn small" data-act="setCenter" data-cid="' + escAttr(key) + '">' + T('以 TA 为中心', 'Center on them') + '</button><button class="btn small" data-act="charPopFromGraph" data-cid="' + escAttr(key) + '">' + T('打开人物卡', 'Open card') + '</button><button type="button" class="btn small" data-act="relEditOpen" data-cid="' + escAttr(key) + '">＋ ' + T('加关系', 'Add relation') + '</button></div>';
    info.innerHTML = html;
  } else if (type === 'edge'){
    var p = (GEDGE_MAP && GEDGE_MAP[key]) || null;
    if (!p){
      var pairs = buildPairs(MODEL);
      for (var i = 0; i < pairs.length; i++) if (String(pairs[i].key) === String(key)){ p = pairs[i]; break; }
      if (!p && /^\d+$/.test(String(key)) && pairs[Number(key)]) p = pairs[Number(key)];
    }
    if (!p){ setGraphHint(); return; }
    var h = '<b>' + escHtml(p.a) + T(' 与 ', ' &amp; ') + escHtml(p.b) + '</b>' + T(' 的原文依据：', ' — evidence from the text:');
    p.facts.forEach(function(fi){
      var f = MODEL.facts[fi]; if (!f) return;
      h += '<div class="fact">' + stmtHTML(f) + ' ' + relSrcTag(f) + (f.ev[0] ? '<div class="quote">“' + escHtml(trunc(f.ev[0].quote, 80)) + '”</div>' : '') + '<button class="lnk" data-act="factGo" data-i="' + fi + '">' + T('看原文', 'Show in text') + '</button>' + relEditBtn(fi) + relDelBtn(fi) + '</div>';
    });
    h += '<div class="pop-row"><button type="button" class="btn small primary" data-act="relRead" data-a="' + escAttr(p.a) + '" data-b="' + escAttr(p.b) + '">✦ ' + T('关系解读', 'Read this relation') + '</button><button type="button" class="btn small" data-act="relEditOpen" data-cid="' + escAttr(p.a) + '">＋ ' + T('再加一条', 'Add another') + '</button></div>';
    info.innerHTML = h;
  } else if (type === 'co'){
    var c2 = GCO[key]; if (!c2){ setGraphHint(); return; }
    var chT = BOOK.chapters[c2.ch] ? BOOK.chapters[c2.ch].title : '';
    info.innerHTML = '<b>' + T('同场推测（不是明确关系）', 'Co-mention guess (not a relation)') + '</b><div class="fact">' + T('「{1}」与「{2}」在原文同一句中出现 <b>{3}</b> 次，例如{4}：<div class="quote">“{5}”</div>仅说明两人常被一起提到，不等于师徒、亲友等关系。</div>',
      '“{1}” and “{2}” appear in the same sentence <b>{3}</b> time(s), e.g. {4}:<div class="quote">“{5}”</div>This only means they are mentioned together often — it does not imply mentor, family or any other relation.</div>',
      escHtml(c2.a), escHtml(c2.b), c2.n, (chT ? '“' + escHtml(chT) + '”' : T('（本句）', '(this one)')), escHtml(trunc(c2.quote, 90)));
  }
}

function charNamesOfId(id){
  var c = (typeof MODEL !== 'undefined' && MODEL && MODEL.byId) ? MODEL.byId[id] : null;
  if (!c) return [String(id == null ? '' : id)];
  return [String(c.name || '')].concat((c.aliases || []).map(String));
}
function charNameById(id){
  var c = (typeof MODEL !== 'undefined' && MODEL && MODEL.byId) ? MODEL.byId[id] : null;
  return c ? String(c.name || '') : String(id == null ? '' : id);
}
function stmtHTML(f, focusId){
  var sub = escHtml(f.sub), obj = escHtml(f.obj), rel = '<b>' + escHtml(relLabel(f.rel)) + '</b>';
  var fn = focusId ? charNamesOfId(focusId) : [];
  if (LANG === 'en'){
    if (fn.indexOf(String(f.sub)) >= 0) return 'is ' + obj + '’s ' + rel;
    if (fn.indexOf(String(f.obj)) >= 0) return sub + ' is their ' + rel;
    return sub + ' is ' + obj + '’s ' + rel;
  }
  if (fn.indexOf(String(f.sub)) >= 0) return '是 ' + obj + ' 的 ' + rel;
  if (fn.indexOf(String(f.obj)) >= 0) return sub + ' 是 TA 的 ' + rel;
  return sub + ' 是 ' + obj + ' 的 ' + rel;
}
function factsFor(id){
  var out = [], nms = {};
  var c = (typeof MODEL !== 'undefined' && MODEL && MODEL.byId) ? MODEL.byId[id] : null;
  if (c){ nms[String(c.name)] = 1; (c.aliases || []).forEach(function(a){ nms[String(a)] = 1; }); }
  (MODEL.facts || []).forEach(function(f, i){
    if (f.sub === id || f.obj === id || nms[String(f.sub)] || nms[String(f.obj)]) out.push({idx: i, fact: f});
  });
  out.sort(function(a, b){ return (b.fact.ev.length) - (a.fact.ev.length); });
  return out;
}

/* ================= edit pane ================= */
function renderEditPane(){
  var box = $('#pane-edit'); if (!box || !BOOK) return;
  var list = '';
  if (MODEL){
    var seen = {};
    MODEL.tokens.forEach(function(t){ if (!seen[t]){ seen[t] = 1; list += '<option value="' + escAttr(t) + '">'; } });
  }
  box.innerHTML = '<p class="pane-note">' + T('所有修改只作用于本机副本，不写回你的原文件；第一次修改会自动保留导入时的原始文本作备份。', 'All edits apply to the copy on this device only — your original file is never written to. The text as imported is backed up automatically before your first change.') + '</p>'
    + '<div class="help-tip">✎ ' + T('<b>就地改错字</b>：在正文里<b>双击任意一段</b>即可直接编辑（只改文字），改完点「保存修改」，按 Esc 取消。', '<b>Fix typos in place</b>: <b>double-click any paragraph</b> in the text to edit it (text only), then click “Save”; press Esc to cancel.') + '</div>'
    + '<div class="sec-title">' + T('查找与替换', 'Find &amp; replace') + '</div>'
    + '<div class="field-row"><input type="text" id="repFind" placeholder="' + escAttr(T('查找内容', 'Find')) + '"></div>'
    + '<div class="field-row"><input type="text" id="repWith" placeholder="' + escAttr(T('替换为（可留空＝删除）', 'Replace with (empty = delete)')) + '"><button class="btn primary" data-act="repAll">' + T('全部替换', 'Replace all') + '</button></div>'
    + '<div class="sec-title" style="margin-top:16px">' + T('人名全书统一', 'Unify a name across the book') + '</div>'
    + '<p class="pane-note" style="margin-bottom:8px">' + T('修正错字、统一异写或把称呼改为本名，全书一次性替换。', 'Fix a typo, settle a variant spelling or change a nickname to the real name everywhere at once.') + '</p>'
    + '<div class="field-row"><input type="text" id="uniFrom" list="charList" placeholder="' + escAttr(T('原写法', 'As written now')) + '"><input type="text" id="uniTo" list="charList" placeholder="' + escAttr(T('统一为', 'Change to')) + '"></div>'
    + '<div class="btn-row"><button class="btn primary" data-act="uniGo">' + T('全书统一', 'Unify all') + '</button><button class="btn" data-act="mergeHint">' + T('合并误拆的人物？', 'Merge a split character?') + '</button></div>'
    + '<datalist id="charList">' + list + '</datalist>'
    + '<div class="divider"></div>'
    + '<div class="sec-title">' + T('AI 局部改稿（可选）', 'AI rewrite (optional)') + '</div>'
    + '<p class="pane-note" style="margin-bottom:8px">' + T('默认关闭。自己填接口与密钥后，改字时点「✦ AI 改稿」，只把<b>正在改的这一段</b>发给该接口；不配置就完全不联网。', 'Off by default. Add your own endpoint and key, then press “✦ AI rewrite” while editing — only <b>the paragraph you are editing</b> is sent; leave it unconfigured and nothing goes online.') + '</p>'
    + '<div class="ai-state" id="aiState"></div>'
    + '<div class="btn-row"><button class="btn small" data-act="aiCfg">' + T('AI 接口设置', 'AI settings') + '</button></div>'
    + '<div class="divider"></div>'
    + '<div class="sec-title">' + T('备份与还原', 'Backup &amp; restore') + '</div>'
    + '<div id="bakState" class="backup-state"></div>'
    + '<div class="btn-row"><button class="btn small" data-act="expBackup">' + T('下载原始备份', 'Download original backup') + '</button><button class="btn small danger" data-act="restoreOrig">' + T('还原为原始文本', 'Restore original text') + '</button></div>'
    + '<div class="divider"></div>'
    + '<div class="sec-title">' + T('导出', 'Export') + '</div>'
    + '<div class="btn-row"><button class="btn small" data-act="expTxt">' + T('本书 TXT', 'Book as TXT') + '</button>' + (BOOK.format === 'epub' ? '<button class="btn small" data-act="expEpub">' + T('修订版 EPUB', 'Revised EPUB') + '</button>' : '') + '<button class="btn small" data-act="expMd">' + T('人物关系 Markdown', 'Relations (Markdown)') + '</button><button class="btn small" data-act="expLeadNote">' + T('阅读笔记 Markdown', 'Reading notes (Markdown)') + '</button><button class="btn small" data-act="expStudy">' + T('整书学习卡 Markdown', 'Study pack (Markdown)') + '</button></div>';
  renderBakState();
  renderAiState();
}
function renderBakState(){
  var el = $('#bakState'); if (!el) return;
  if (!BOOK){ el.innerHTML = ''; return; }
  if (BOOK.backupTs){
    el.className = 'backup-state';
    el.innerHTML = T('<b>已保留原始备份</b>（{1}）· 当前：{2}', '<b>Original backup kept</b> ({1}) · now: {2}', escHtml(fmtTime(BOOK.backupTs)), BOOK.modified ? T('已修改', 'edited') : T('与原始相同', 'identical to the original'));
  } else {
    el.className = 'backup-state warn';
    el.innerHTML = T('<b>尚未修改</b> · 原始文本已随书保存，第一次修改时会自动记下备份时间。', '<b>No edits yet</b> · the original text is stored with the book; the backup time is recorded automatically on your first change.');
  }
}
function restoreOrigFlow(){
  if (!BOOK) return;
  if (!BOOK.modified && JSON.stringify(BOOK.chapters) === JSON.stringify(BOOK.orig)){ toast(T('当前就是原始文本，不用还原', 'This already is the original text — nothing to restore.')); return; }
  openConfirm(T('还原为原始文本', 'Restore the original text'),
    T('会丢弃导入后做的所有修改，恢复成导入时的原始文本。<br><br>（原始文本本来就没有被动过，当前修改版如需保留请先用「导出」另存。）',
      'All edits made since import will be discarded and the text as imported is restored.<br><br>(The original was never altered; if you want to keep the edited version, export it first.)'),
    T('确认还原', 'Restore'), function(){
      BOOK.chapters = cloneChapters(BOOK.orig);
      BOOK.modified = false;
      cur.edit = null;
      afterMutation(T('已还原为原始文本', 'Restored to the original text.'));
    });
}

/* ================= popover ================= */
function cardHTML(id){
  var c = MODEL && MODEL.byId[id]; if (!c) return '';
  var fl = factsFor(id);
  var relHtml = fl.map(function(f){
    var ev = f.fact.ev[0] || {ch: 0, quote: ''};
    return '<li><span class="rel-tx">' + stmtHTML(f.fact, id) + '</span> ' + relSrcTag(f.fact) + (ev.quote ? '<span class="quote">“' + escHtml(trunc(ev.quote, 56)) + '”</span>' : '') + '<button class="lnk" data-act="factGo" data-i="' + f.idx + '">' + T('看原文', 'Show in text') + '</button>' + relEditBtn(f.idx) + relDelBtn(f.idx) + '</li>';
  }).join('');
  var aliases = c.aliases.length ? '<div class="pop-alias">' + c.aliases.map(function(a){ return '<button type="button" class="chip chip-btn" data-act="aliasEditOpen" data-cid="' + escAttr(id) + '" title="' + escAttr(T('点别名可改 / 删', 'Tap an alias to edit or remove')) + '">' + escHtml(a) + '</button>'; }).join('') + '</div>' : '';
  var chc = (MODEL.chCounts && MODEL.chCounts[id]) || {};
  var nCh = (BOOK && BOOK.chapters) ? BOOK.chapters.length : 0;
  var cells = '';
  for (var ci = 0; ci < nCh; ci++){
    var nn = chc[ci] || 0;
    cells += nn
      ? '<button class="sm-cell l' + (nn >= 5 ? 3 : (nn >= 3 ? 2 : 1)) + '" data-act="goCh" data-i="' + ci + '" title="' + escAttr(T('第 {1} 章 ×{2}', 'Ch. {1} ×{2}', ci + 1, nn)) + '">' + (ci + 1) + '</button>'
      : '<span class="sm-cell off">' + (ci + 1) + '</span>';
  }
  var chLine = nCh ? '<div class="pop-sec">' + T('出场章节', 'APPEARS IN CHAPTERS') + '</div><div class="sm-cells pop-cells">' + cells + '</div>' : '';
  var fc = c.first && BOOK.chapters[c.first.ch] ? BOOK.chapters[c.first.ch].title : '';
  var others = MODEL.chars.filter(function(x){ return x.id !== id; });
  var opts = others.map(function(x){ return '<option value="' + escAttr(x.id) + '">' + escHtml(x.name) + '</option>'; }).join('');
  return '<div class="pop-head"><div><div class="pop-name">' + escHtml(c.name) + '</div><div class="pop-sub">' + T('出现 {1} 次', 'Mentioned ×{1}', c.count) + (fc ? T(' · 首见「{1}」', ' · first in “{1}”', escHtml(fc)) : '') + (c.note ? ' · ' + escHtml(trunc(c.note, 36)) : '') + '</div></div><button class="pop-x" data-act="closePop" aria-label="' + escAttr(T('关闭', 'Close')) + '">×</button></div>'
    + aliases
    + chLine
    + '<div class="pop-sec">' + T('人物关系（原文依据）', 'RELATIONS (WITH EVIDENCE)') + '</div>'
    + (relHtml ? '<ul class="rel-list">' + relHtml + '</ul>' : '<div class="pane-note" style="margin:0">' + T('还没有这条人物的关系。点下面「＋ 加关系」手动补一条，或用「✦ 用模型修正关系」让模型读原文补全。', 'No relations for this character yet. Add one by hand below, or refine with the model.') + '</div>')
    + '<div class="pop-sec">' + T('操作', 'ACTIONS') + '</div>'
    + '<div class="pop-row"><button class="btn small primary" data-act="bioOpen" data-cid="' + escAttr(id) + '">✦ ' + T('人物小传', 'Portrait') + '</button><button class="btn small" data-act="paOpen" data-cid="' + escAttr(id) + '">✦ ' + T('问 TA 的事', 'Ask about them') + '</button><button class="btn small" data-act="relEditOpen" data-cid="' + escAttr(id) + '">＋ ' + T('加关系', 'Add relation') + '</button><button class="btn small" data-act="aliasEditOpen" data-cid="' + escAttr(id) + '">' + T('编辑别名', 'Edit aliases') + '</button><button class="btn small" data-act="centerGo" data-cid="' + escAttr(id) + '">' + T('关系图居中', 'Center in map') + '</button><button class="btn small" data-act="findGo" data-cid="' + escAttr(id) + '">' + T('查找此人', 'Find this name') + '</button><button class="btn small" data-act="roleChat" data-cid="' + escAttr(id) + '">' + T('和 TA 对话', 'Chat with them') + '</button><button class="btn small" data-act="ignoreName" data-cid="' + escAttr(id) + '">' + T('不是人名（忽略）', 'Not a name (ignore)') + '</button></div>'
    + (others.length ? '<div class="pop-row"><div class="rel-pick" style="flex:1 1 130px"><input type="text" id="mergeSel" class="rel-pick-in" autocomplete="off" maxlength="24" placeholder="' + escAttr(T('打字搜要并入的人物', 'Type to search the character to merge into')) + '" aria-label="' + escAttr(T('选择要并入的人物', 'Choose the character to merge into')) + '"><div class="rel-pick-list" id="mergePickList"></div></div><button class="btn small" data-act="mergeGo" data-cid="' + escAttr(id) + '">' + T('把 TA 并入所选人物', 'Merge into chosen') + '</button></div><p class="pane-note" style="margin:5px 0 0;font-size:11.5px">' + T('若同一个人被误拆成两条，可在这里合并（保留所选人物的本名）：在框里打字搜名字，点候选选中后点右边按钮。', 'If one person was split into two entries, merge them here (the selected name is kept): type to search in the box, tap a suggestion, then press the button.') + '</p>' : '');
}
function showCharPop(id, rect){
  if (!MODEL || !MODEL.byId[id]) return;
  var pop = $('#pop');
  pop.setAttribute('data-cid', id);
  CPK.cur.merge = ''; CPK.excl.merge = id;
  pop.innerHTML = cardHTML(id);
  pop.classList.remove('hidden');
  var w = pop.offsetWidth, h = pop.offsetHeight, vw = window.innerWidth, vh = window.innerHeight;
  var left = rect ? rect.left + rect.width / 2 - w / 2 : vw / 2 - w / 2;
  var top = rect ? rect.bottom + 10 : 80;
  if (top + h > vh - 10){ top = rect ? rect.top - h - 10 : Math.max(10, vh - h - 10); }
  top = Math.max(10, Math.min(top, vh - h - 10));
  left = Math.max(8, Math.min(left, vw - w - 8));
  pop.style.left = left + 'px'; pop.style.top = top + 'px';
}
function hidePop(){ var pop = $('#pop'); if (pop) pop.classList.add('hidden'); }

/* ================= export helpers ================= */
function downloadBlob(name, blob){
  var a = document.createElement('a');
  var url = URL.createObjectURL(blob);
  a.href = url; a.download = name; a.style.display = 'none';
  document.body.appendChild(a); a.click();
  setTimeout(function(){ try{ URL.revokeObjectURL(url); }catch(e){} if (a.parentNode) a.parentNode.removeChild(a); }, 1600);
}
function downloadBytes(name, bytes, mime){ downloadBlob(name, new Blob([bytes], {type: mime || 'application/octet-stream'})); }
function downloadText(name, text, mime){ downloadBytes(name, new TextEncoder().encode('\uFEFF' + text), mime || 'text/plain;charset=utf-8'); }
function buildTxt(book, useOrig){
  var chs = (useOrig ? book.orig : book.chapters) || [];
  return chs.map(function(ch){
    var body = String(ch.text || '').split('\n').filter(Boolean).join('\r\n\r\n');
    return (ch.title ? ch.title + '\r\n\r\n' : '') + body + '\r\n';
  }).join('\r\n\r\n');
}
function buildCharactersMd(book, model){
  var L = [], en = LANG === 'en';
  if (en){
    L.push('# Characters & relations — ' + book.title, '');
    L.push('> Organised offline by Emendleaf 0.4. Assisted reading only. Rule-based extraction can be wrong; please refer to the original text.', '');
    L.push('## Characters (' + model.chars.length + ')', '');
    model.chars.forEach(function(c){
      var fc = c.first && book.chapters[c.first.ch] ? ', first in “' + book.chapters[c.first.ch].title + '”' : '';
      L.push('- **' + c.name + '**' + (c.aliases.length ? ' (aka ' + c.aliases.join(', ') + ')' : '') + ' — mentioned ' + c.count + ' time(s)' + fc);
    });
    L.push('', '## Explicit relations (with evidence)', '');
    if (!model.facts.length) L.push('(no explicit relation sentence extracted)');
    model.facts.forEach(function(f){
      var ev = f.ev[0];
      var chT = ev && book.chapters[ev.ch] ? book.chapters[ev.ch].title : '';
      L.push('- ' + f.sub + ' is ' + f.obj + '’s **' + relLabel(f.rel) + '**' + (ev ? ' — “' + ev.quote + '”' + (chT ? ' (' + chT + ')' : '') : ''));
    });
    L.push('', '## Co-mention guesses (not relations)', '');
    var pairSetE = {};
    model.facts.forEach(function(f){ pairSetE[pairKey(f.sub, f.obj)] = 1; });
    var cosE = model.co.filter(function(c){ return c.n >= 2 && !pairSetE[pairKey(c.a, c.b)]; }).slice(0, 20);
    if (!cosE.length) L.push('(none)');
    cosE.forEach(function(c){
      L.push('- ' + c.a + ' ↔ ' + c.b + ': in the same sentence ' + c.n + ' time(s) (e.g. “' + trunc(c.quote, 48) + '”)');
    });
    L.push('', '---', 'Rule note: explicit relations only come from sentences shaped like “A is B’s …” or “A’s … is B”; co-mention only means appearing in nearby text together — it is a guess.');
    L.push('', '© 永远的兰兰 (Lanlan Eternal)');
    return L.join('\n');
  }
  L.push('# 《' + book.title + '》人物与关系', '');
  L.push('> 由 Emendleaf 0.4 离线整理，仅供辅助阅读。规则抽取可能有误，请以原文为准。', '');
  L.push('## 人物（' + model.chars.length + '）', '');
  model.chars.forEach(function(c){
    var fc = c.first && book.chapters[c.first.ch] ? '，首见「' + book.chapters[c.first.ch].title + '」' : '';
    L.push('- **' + c.name + '**' + (c.aliases.length ? '（别名：' + c.aliases.join('、') + '）' : '') + ' — 出现 ' + c.count + ' 次' + fc);
  });
  L.push('', '## 明确关系（有原文依据）', '');
  if (!model.facts.length) L.push('（未抽取到明确关系句）');
  model.facts.forEach(function(f){
    var ev = f.ev[0];
    var chT = ev && book.chapters[ev.ch] ? book.chapters[ev.ch].title : '';
    L.push('- ' + f.sub + ' 是 ' + f.obj + ' 的 **' + f.rel + '**' + (ev ? ' —「' + ev.quote + '」' + (chT ? '（' + chT + '）' : '') : ''));
  });
  L.push('', '## 同场推测（不是明确关系）', '');
  var pairSet = {};
  model.facts.forEach(function(f){ pairSet[pairKey(f.sub, f.obj)] = 1; });
  var cos = model.co.filter(function(c){ return c.n >= 2 && !pairSet[pairKey(c.a, c.b)]; }).slice(0, 20);
  if (!cos.length) L.push('（暂无）');
  cos.forEach(function(c){
    L.push('- ' + c.a + ' ↔ ' + c.b + '：同一句出现 ' + c.n + ' 次（例：「' + trunc(c.quote, 48) + '」）');
  });
  L.push('', '---', '规则说明：明确关系只取「A 是 B 的某某」「A 的某某是 B」句式；同场只表示常在相邻文字中出现，属于推测。');
  L.push('', '© 永远的兰兰（Lanlan Eternal）');
  return L.join('\n');
}
function doExport(kind){
  if (!BOOK){ toast(T('先打开一本书', 'Open a book first.')); return; }
  closeDrops();
  if (kind === 'txt'){
    downloadText(safeName(BOOK.title) + (BOOK.modified ? T('-修订版', '-revised') : '') + '.txt', buildTxt(BOOK, false));
    toast(T('已导出 TXT（UTF-8）', 'Exported as TXT (UTF-8).'));
  } else if (kind === 'epub'){
    var isEp = (BOOK.format === 'epub');
    downloadBytes(safeName(BOOK.title) + (isEp ? T('-修订版.epub', '-revised.epub') : T('-EPUB.epub', '.epub')), buildEpub(BOOK), 'application/epub+zip');
    toast(isEp ? T('已导出修订版 EPUB（按当前文字重新排版）', 'Exported the revised EPUB (re-typeset from the current text).') : T('已把这本书导出为 EPUB（按当前文字，章节保留）', 'Exported this book as EPUB (current text, chapters kept).'));
  } else if (kind === 'md'){
    if (!MODEL || !MODEL.chars.length){ toast(T('这本书还没有识别到人物', 'No characters recognised in this book yet.')); return; }
    downloadText(safeName(BOOK.title) + T('-人物关系.md', '-characters.md'), buildCharactersMd(BOOK, MODEL), 'text/markdown;charset=utf-8');
    toast(T('已导出人物关系 Markdown', 'Exported the character map as Markdown.'));
  } else if (kind === 'story'){
    if (!BOOK.chapters.length){ toast(T('这本书还没有章节', 'This book has no chapters yet.')); return; }
    downloadText(safeName(BOOK.title) + T('-故事脉络.md', '-story-outline.md'), buildStoryMd(BOOK, MODEL), 'text/markdown;charset=utf-8');
    toast(T('已导出故事脉络 Markdown（规则摘录）', 'Exported the story outline as Markdown (rule-based excerpts).'));
  } else if (kind === 'backup'){
    var orig = BOOK.orig || BOOK.chapters;
    downloadText(safeName(BOOK.title) + T('-原始备份.txt', '-original-backup.txt'), buildTxt({title: BOOK.title, chapters: orig}, false));
    toast(T('已下载原始备份', 'Original backup downloaded.'));
  }
}

/* ================= modal / docs ================= */
var MODAL_CB = null;
function openModal(title, bodyHTML, opts){
  opts = opts || {};
  if (AUTO.on) autoStop(true);
  var mask = $('#modalMask');
  mask.innerHTML = '<div class="modal' + (opts.small ? ' small' : '') + '" role="dialog" aria-modal="true"><div class="modal-head"><h2 class="modal-title">' + escHtml(title) + '</h2><button class="modal-x" data-act="closeModal" aria-label="' + escAttr(T('关闭', 'Close')) + '">×</button></div><div class="modal-body">' + bodyHTML + '</div></div>';
  mask.classList.remove('hidden');
  hidePop(); closeDrops(); if (typeof ctxHide === 'function') ctxHide();
}
function closeModal(){ var mask = $('#modalMask'); if (!mask) return; var wasTerm = !!mask.querySelector('.bd-term-w'); mask.classList.add('hidden'); mask.innerHTML = ''; MODAL_CB = null; if (wasTerm){ try{ clearSentence(); }catch(e){} } if (OCR && OCR.wait){ var ocrCW = OCR.wait; OCR.wait = null; try{ ocrCW(false); }catch(ocrE){} } else if (OCR && OCR.phase){ OCR.stop = true; } aiAbortIfBusy(); try{ if (typeof mtOnClose === 'function') mtOnClose(); }catch(e){} }
function openConfirm(title, msg, okLabel, cb){
  MODAL_CB = cb;
  openModal(title, '<p>' + msg + '</p><div class="modal-foot"><button class="btn" data-act="closeModal">' + T('取消', 'Cancel') + '</button><button class="btn primary" data-act="confirmOK">' + escHtml(okLabel || T('确认', 'Confirm')) + '</button></div>', {small: true});
}
var MIT_LIC_TXT = 'MIT License\n\nCopyright (c) 2026 Lanlan Eternal\n\nPermission is hereby granted, free of charge, to any person obtaining a copy\nof this software and associated documentation files (the "Software"), to deal\nin the Software without restriction, including without limitation the rights\nto use, copy, modify, merge, publish, distribute, sublicense, and/or sell\ncopies of the Software, and to permit persons to whom the Software is\nfurnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all\ncopies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\nIMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\nFITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\nAUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\nLIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\nOUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE\nSOFTWARE.';
var DOCS = {
  help: { title: ['使用说明', 'User guide'], html: [
    '<p class="muted">Emendleaf 1.0 · 本地阅读器（以 AI 伴读为辅）· 单文件 HTML / Windows 桌面版 / 安卓 APK</p>'
    + '<h3>三步上手</h3><ol>'
    + '<li><b>导入</b>：点顶栏「导入」选 TXT、EPUB、PDF、MOBI / AZW3、DOCX、HTML 或 ZIP 书箱（ZIP 会解开逐本导入；也可以把文件直接拖进窗口）。点「书架 → 导入文件夹」或把文件夹直接拖进窗口，可以一次导入整个文件夹：每个一级子文件夹自动建成同名书架，子文件夹里的书归到对应书架；选中的文件夹根下直接放书（没有子文件夹）时，用这个文件夹名建一个书架；ZIP 里的书进「全部」。电脑版（网页版 / Windows 桌面版）点顶栏「导入文件夹」（窄窗口时在「更多」菜单顶部，欢迎屏和书架里也有）会打开系统的文件夹选择器；安卓版点「导入文件夹」会打开系统的文件夹选择器，选中的文件夹同样会逐层读出书（1.5.0）。已有的书在「书架」里：有封面缩略图，点「书名 / 作者」可改书架显示的书名与作者（不改正文），点「批量管理」可勾选多本批量归架或删除，搜索框同时搜书名、作者与所有书的划线和想法。</li>'
    + '<li><b>阅读</b>：默认翻页——<b>点屏幕左侧上一页、右侧下一页</b>（手机也可左右滑动；底栏按钮与 <span class="kbd">←</span> <span class="kbd">→</span>、<span class="kbd">PageUp</span> <span class="kbd">PageDown</span>、空格同样能翻；安卓版可用音量键翻页）；<b>点屏幕正中（或滚动模式下直接点句子）</b>会选中这一句，弹出句读卡。「排版」里可改滚动 / 翻页、翻页动画（滑动 / 淡入淡出 / 无动画）、单双栏、字号、行距、段距、字体、主题、纸张宽度、点击区域（标准 / 窄边 / 不轻点翻页）、简繁显示（只改显示，不改原文）、首行缩进两字、两端对齐、跟随系统浅色 / 深色、界面语言（中文 / English / 中英双语）和自动阅读速度；底栏 ☆ 给当前页加书签、▶ 开始 / 暂停自动阅读，「目录」面板顶部列出书签，句读卡里也能给选中的句子加书签。</li>'
    + '<li><b>辅助阅读</b>：正文人名自动标出，点名字弹人物卡；顶栏「人物」可搜索、可忽略不是人名的词，「关系」是关系图（1.5.0 重做：默认「全景图」——以中心人物为圆心、按关系远近把人物一圈圈向外排开，同一关系圈同色，没连进关系网的人物收在下方虚线框，同场推测虚线默认关闭、勾选后才画；从左到右还能切「分组图 / 树状图 / 中心图」——分组图把同一关系圈的人框在一起，树状图以中心人物为根按层级展开，中心图以大卡突出当前中心人物、中卡是主要人物、小标签是其他人物，关系词从中心人物这一侧读，每张最多 6 人、人多可翻页；双指捏合或滚轮缩放、拖动平移，「＋ / － / ⤢」在画布下方右侧，并可导出图片 PNG 或 SVG；上方可用「✦ 用模型修正关系」或手动加人物 / 加别名 / 加关系（人物卡里点别名可改可删，每条关系都能「编辑」或删除，1.5.1），见下文 1.3 小节），「脉络」按章列出出场人物、关系线索与关键句（离线规则摘录），「伴读」见下。</li>'
    + '</ol>'
    + '<h3>书架、文件夹与格式</h3><ul>'
    + '<li><b>封面与书名</b>：书架里每本书显示封面缩略图——EPUB 自带封面会自动读取并缩小保存，其它书用首字加格式的纯色书脊；点「书名 / 作者」只改书架里显示的书名与作者，不改正文。</li>'
    + '<li><b>批量管理</b>：点「批量管理」勾选多本，可全选 / 清空选择、批量归入一个或多个书架、从当前书架移出、批量删除（只删本机副本，含修改、划线与书签，不动原始文件）。</li>'
    + '<li><b>跨书搜索</b>：书架搜索框同时搜书名、作者，以及所有书的划线、想法和标签；点结果直接打开那本书并跳到那一句。</li>'
    + '<li><b>支持的格式</b>：TXT、MD、EPUB、PDF（文字层；扫描版 / 纯图片型可本机 OCR 识别）、MOBI / AZW / AZW3（未加密、非 Huff/CDIC 压缩）、DOCX、HTML 和 ZIP 书箱；RAR / 7Z 请先解压。<b>扫描版 PDF</b>：安卓 APK 与 Windows 版已内置 OCR 组件（约 29 MB），导入后直接逐页识别、不用下载；网页版导入后提示「下载并识别」，确认后下载一次 OCR 组件（约 29 MB，PDF 页面渲染 + 中英文识别引擎 + 标准精度语言数据），之后离线可用；识别逐页在本机完成，约每页 1–3 秒，进度条显示当前页与预计剩余、可随时停止；结果可能错字、漏字或串行，可随时就地改字；识别只在这台设备上做，不上传 PDF。纯 KF8 的 AZW3 或 Huff/CDIC 压缩的 MOBI 可先用 Calibre 免费转成 EPUB 再导入；带 DRM 的读不了。</li>'
    + '</ul>'
    + '<h3>划线 · 想法 · 句读卡</h3><ul>'
    + '<li><b>自由划线</b>：在正文里直接拖选任意字词、句子或整段（可跨段），会浮出一条小工具条：点四色圆点即划黄 / 绿 / 蓝 / 粉线；「✎ 想法」给选中的文字写想法；「▶ 朗读」从选中的地方读起；也能复制、问伴读。触屏：滚动模式长按选字；翻页模式点句子后，句读卡里点「选整段」，或直接在句读卡给整句划线。选中文字后右键同样有四色划线、写想法与朗读。</li>'
    + '<li>点一句话弹出底部<b>句读卡</b>：四色圆形按钮划黄 / 绿 / 蓝 / 粉线；「写想法」记笔记（可加伏笔 / 人物 / 疑问 / 好句 / 背景标签，弹窗里也能改色）；「取消划线」「复制」「☆ 加书签」；有疑问点「✦ 解释这句」「问词」「追问」。</li>'
    + '<li>划线和想法只存在本机，随书保存；在「伴读」面板下半部分或「导出」里可看全部划线笔记（可按颜色筛选、只看有想法、按文字 / 标签搜索，还能直接「改想法」），并导出 Markdown（连同伴读预读、书签一起）。</li>'
    + '<li>改字后，对不上原文的划线会自动移除并提示。</li>'
    + '</ul>'
    + '<h3>伴读预读（可选 · 自备接口）</h3><ul>'
    + '<li>在「更多 → AI 接口设置」填一个 OpenAI 兼容接口和密钥，只存在这台设备上。<b>没有 key？设置里有免费引导</b>：智谱 GLM-4-Flash（长期免费、中文好）、硅基流动免费模型，注册就能领，不用充值；也可用 DeepSeek、通义千问、Kimi 等按量付费接口或本机 Ollama / LM Studio。</li>'
    + '<li>打开「伴读」面板：「预读本章」「预读后 5 章」或「整本预读」。每一章只发<b>当前章原文</b>和<b>上一章小结</b>，不发全书、不带设备标识。预读包有导读、生词与典故（词条在正文里有下划点，点一下弹出解释，不会翻页，也不会弹出句读卡；点弹窗外任意处即可关闭）、旁注、小结；目录里带 ✦ 的是已预读的章。</li>'
    + '<li>读的时候点句子，可让伴读<b>解释这句</b>（只发这一句与前后一点上下文）、<b>问词</b>、<b>解释人物</b>、<b>追问</b>；解释结果会缓存在本机。</li>'
    + '<li><b>解释人物</b>：句读卡里句中出现已识别人名时会出现「解释人物：某某」按钮，右键菜单里也能点。只发人物名、别称、关系摘要与书中提到 TA 的原句（最多几段）；只给名字时小模型容易把书外信息混进来，所以会一起附上原句。结果同样可能有错误、遗漏或误读，请以原文为准。</li>'
    + '<li><b>想完全离线？用本机小模型</b>：Windows 桌面版（EXE）与安卓版在「更多 → 伴读与 AI 接口设置」里点「下载并使用」，就能把离线伴读模型直接下到本机——三档任选：更强档 Qwen3.5-2B Q4_K_M 约 1.28 GB（内存 4 GB 起，默认不思考）、主力档 Qwen2.5-1.5B-Instruct Q4_K_M 约 0.99 GB（内存 3 GB 起）、最小档 Qwen3-0.6B Q4_K_M 约 0.40 GB（只够短词短句）；下完自动启动并接好，不用另装 Ollama、不填 key，书里的内容不出这台设备。安装包不含模型，运行组件（llama.cpp）随 Windows 版与安卓版提供（安卓版模型下到应用私有目录）。网页版没有运行组件：可以自己装 Ollama / LM Studio 并把模型下载好，再在同一个设置里「填入 Ollama 地址」或「填入 LM Studio 地址」，点「探测本机模型」点选；面板里附了三档推荐（Qwen2.5-1.5B-Instruct 0.99 GB、Gemma-3-1B QAT 0.72 GB、Qwen3-0.6B 0.40 GB）的大小、内存要求与命令。</li>'
    + '<li>伴读内容由 AI 生成，<b>可能有错误、遗漏或误读</b>，只是提示，请以原文与可靠资料为准；费用按你选的接口计。预读可随时暂停、清空本书伴读。</li>'
    + '<li><b>离线小词典</b>：内置约 170 条常见官职、地名、称谓与典故的解释，不联网；句读卡里会出现「词典」词条按钮。</li>'
    + '</ul>'
    + '<h3>和人物对话（可选 · 用同一个伴读接口或本机模型）</h3><ul>'
    + '<li>点正文里的人名弹出<b>人物卡</b>，或顶栏「人物」打开人物面板再点开人物卡，点底部<b>「和 TA 对话」</b>：打开一个对话窗，可以用书中人物的口吻问 TA 的身世、心里怎么想、对别人怎么看。回答由伴读用的同一个接口或本机小模型生成（先在「更多 → AI 接口设置」配好接口，或在 Windows 版或安卓版下载离线伴读模型；都没配会提示去配置）。</li>'
    + '<li>每次发送的内容是：扮演要求，加上这个人物在书里的别名、离线抽出的关系摘要、书中提到 TA 的最多 10 句原句，以及最近 14 条对话（一问一答算两条）。不发全书、不带设备标识；用软件内离线伴读模型或你本机 Ollama / LM Studio 时不出这台设备。对话按「书 + 人物」存在本机，下次打开接着聊，最多保留最近 40 条，可随时「清空对话」。</li>'
    + '<li>这是 AI 扮演：<b>可能偏离原文里的人物，也可能有错误、遗漏或误读</b>，只是伴读玩法，不是原著内容，请以原书为准。</li>'
    + '</ul>'
    + '<h3>导师团（0.18–0.20 · 可选 · 用伴读接口或本机模型）</h3><ul>'
    + '<li><b>入口</b>：首页「这一版的重点」的「导师团」「领读员」、顶栏「导师团」、句读卡「✦ 问导师」、选中文字后的浮条「导 问导师」、正文或选中的文字右键「问导师」「用导师读这段文字」、右键空白处「本章思考题…」「读后复盘…」，以及「伴读」面板顶部的「导师团」卡片（问导师 / 导师圆桌 / 苏格拉底追问 / 章节思考题 / 读后复盘 / 导师记录）。</li>'
    + '<li><b>三位现代学科导师</b>：历史（时代 · 制度 · 礼俗）、文学（叙述 · 意象 · 结构）、科学（事实 · 因果 · 证据），每位有一组固定问题可点选；不是书中人物，也不是名人扮演。还能加<b>自定义导师</b>：起个名字、写一句侧重点，存在本机，随时可选。</li>'
    + '<li><b>问导师（0.18）</b>：先在<b>本机离线</b>收集依据——所在段与前后段、章节标题、这一章已有的预读导读 / 旁注 / 词条、相关人物与关系摘要，再用词频与人名在全书里挑出最多 12 句相关原句；然后只把<b>所选句段 + 这些少量原句 + 已有预读 + 你的问题</b>发给导师（不发全书、不带设备标识）。回答流式出现，可「停止」「复制」「存成想法（带「导师」标签）」「看依据」；依据里的原句点一下回到原文。回答按「书 + 章 + 句」自动存在本机，「导师记录」里可回看、跳回原句、导出 Markdown。</li>'
    + '<li><b>导师圆桌（0.19）</b>：三位导师先各自独立作答 → 可选「互评一轮」（三位互相回应）→ <b>领读员</b>归纳共识、分歧与侧重、值得回读的 2–3 句（可点回原文）和留给读者的一个问题。面板上先写明预计调用数：不互评 4 次（3 次看法 + 1 次归纳），互评 7 次（加 3 次互评）。随时可停止，已出的部分保留并存入本机记录；圆桌结果可复制纪要、存成想法、导出 Markdown。<b>选区直达</b>：在正文里选中一段，点选区浮条或右键里的「导师圆桌」会立刻以这段为引子开谈（不用先点句子）；领读员归纳卡片下方可「复制归纳」「导出归纳 Markdown」；导师记录与「修改 → 导出」还能把整本书的领读员归纳汇总成一份<b>阅读笔记 Markdown</b>（按章节与原文顺序，同一句多次圆桌取最新一次）。</li>'
    + '<li><b>章节思考题（0.20）</b>：按当前章出 3 道由浅入深的题（发生了什么 / 为什么这样写 / 你怎么看），每题可先看提示、再看导师参考思路（参考不是标准答案）；只发本章原文节选与这一章已有的预读材料，题目存在本机，下次打开直接可看。</li>'
    + '<li><b>读后复盘（0.20）</b>：只发书名、作者、目录、主要人物与已有预读小结／旁注，<b>不发全书原文</b>；给出主线回顾、线索与主题、人物、值得回读的句子（点回原文）、留给你的问题和下一步，存在本机。</li>'
    + '<li><b>苏格拉底式追问（0.20）</b>：导师不直接把答案讲完，每次只问你一个小问题，顺着你的回答追问一层；想收尾可点「帮我总结」。</li>'
    + '<li><b>边界</b>：以上全部由 AI 生成，<b>可能有错误、遗漏或误读</b>，只是陪读视角，请以原书与可靠资料为准；费用按你选的接口计。本机离线小模型只适合单导师短问答与追问，圆桌、章节思考题与读后复盘建议用在线接口（界面会提示）。导师记录与自定义导师存在这台设备上，清理应用数据会一起清掉。</li>'
    + '</ul>'
    + '<h3>人物与关系强化（1.0 · 可选 · 用伴读接口或本机模型）</h3><ul>'
    + '<li><b>用模型修正关系（1.3）</b>：关系图上方或人物面板点「✦ 用模型修正关系」，用伴读接口或本机模型按章分批读原文，抽出人物（本名、别名、一句身份短注）与明确关系；每条关系都要附一句能在原文里逐字找到的原句，找不到就丢弃。可选前 6 章、全书（自动分批，最多 40 批）或指定章节（如 1-12、1,3,5），每批约 1800 字，可随时停止并保留已抽到的；结果来源标为「模型」，可在关系图 / 人物卡里逐条删除，或在对话框里「清除模型结果」（只清模型的）。也可手动加人物、加别名、加关系（可附原文依据，会检查是否在书里）；正文里选中名字右键可「标为人名 / 别名」。别名是同一个人物的其他称呼（小名、绰号、简称），不是新建人物：人物卡里点别名或「编辑别名」可以逐个改、删、加，删掉的别名不会被规则或模型再认回来；每条关系都能点「编辑」改人物、关系词或原文依据（1.5.1）。只发所选章节的原文与已识别人名，不发全书其他内容、不带设备标识。</li>'
    + '<li><b>人物小传</b>：入口有四处——顶栏「小传」（一键列出人物并标出已写 / 未写，点一行直接写或看，还可「导出全部小传 Markdown」）、「人物」面板每行右侧「✦ 小传」、人物卡里「✦ 人物小传」、正文里选中人名时浮条或右键菜单的「小传 / 人物卡」。先在本机离线整理人物名与别名、出现次数与章节、原文抽出的关系句与最多 12 句相关原句，再交给伴读接口或本机模型写「身份与处境 / 关系与变化 / 读时留意」三段；只发这些资料与少量已有预读片段，不发全书、不带设备标识。写出后存在本机，可重新生成、复制、存成想法（带「人物」标签）、<b>导出 .md</b>（单篇在人物小传弹窗里点「导出 .md」；全部在「更多 → 导出人物小传 Markdown」、人物面板或顶栏「小传」里导出），也能点「看依据」回原文。</li>'
    + '<li><b>关系解读</b>：在关系图里点一条实线 → 点「✦ 关系解读」。只发两人之间原文抽出的关系句、同场句与各自资料，请模型说清关系怎么呈现、前后有没有变化、有没有反证或原文没写明的地方；虚线只是同场推测，不算关系。</li>'
    + '<li><b>问 TA 的事</b>：人物卡点「✦ 问 TA 的事」，可点快捷问题或自己写（回车发送）；只发 TA 的资料、相关原句与你的问题，回答下方有可点回原文的「看依据」。</li>'
    + '<li><b>脉络 · 本章人物动向</b>：在「脉络」每章末尾点「✦ 补写本章人物动向」，只发本章关键句、出场与关系线索、已有预读，写 80–160 字；每章一次调用，可停止、可重写，写在对应章下并缓存本机。</li>'
    + '<li><b>离线小加强</b>：「伴读」面板的划线笔记可「今日回顾」（按当天日期挑几条划线 / 想法回看，纯离线，不发请求），也可按标签（伏笔 / 人物 / 疑问 / 好句 / 背景 / 导师）筛选；「修改 → 导出」可导出「整书学习卡 Markdown」（人物、关系、脉络、已缓存的小传 / 关系解读 / 人物动向、划线笔记与导师记录合在一份），也可导出只收领读员归纳的「阅读笔记 Markdown」。</li>'
    + '<li>以上 AI 内容同样<b>可能有错误、遗漏或误读</b>，只是陪读提示，请以原文为准；费用按你选的接口计。</li>'
    + '</ul>'
    + '<h3>改错字与修订</h3><ul>'
    + '<li>正文里<b>双击任意一段</b>（手机 / 触屏上<b>长按段落约半秒</b>）即可就地改字（只改文字），点「保存修改」；Esc 取消。</li>'
    + '<li>「修改」面板：查找替换、人名全书统一、下载原始备份、一键还原原始文本。</li>'
    + '<li><b>AI 改稿</b>：改字时点「✦ AI 改稿」，只把<b>正在改的这一段</b>发给接口，给出建议后你看过再采纳。</li>'
    + '<li>「更多」里可导出 TXT、EPUB（修订版；TXT 书也能导出为 EPUB）、人物关系 Markdown、故事脉络 Markdown、划线笔记与伴读 Markdown、原始备份。</li>'
    + '</ul>'
    + '<h3>鼠标与快捷键</h3><ul>'
    + '<li>翻页模式：点阅读区左侧上一页、右侧下一页，正中选句（点哪儿翻页、哪儿选句可在「排版 → 点击区域」改）；<span class="kbd">←</span> <span class="kbd">→</span> <span class="kbd">↑</span> <span class="kbd">↓</span> <span class="kbd">PageUp</span> <span class="kbd">PageDown</span> <span class="kbd">空格</span> 翻页；滚动模式：<span class="kbd">←</span> <span class="kbd">→</span> 切换上下章，点句子打开句读卡。</li>'
    + '<li>安卓版：音量减 / 音量加翻页（滚动模式下向下 / 向上滚一屏），可在「排版 → 音量键翻页」关掉；返回键先关闭弹窗、人物卡、句读卡与侧栏。</li>'
    + '<li>Esc：关闭右键菜单 / 弹窗 / 人物卡 / 句读卡 / 侧栏，取消正在进行的就地编辑；沉浸阅读时退出沉浸。</li>'
    + '<li><b>右键菜单</b>：在某一句上右键 → 解释这句、解释人物、问词、从这句起朗读、四色划线、想法、书签、复制这句、书内查找；在正文空白处右键 → 本页书签、目录、上一页 / 下一页（滚动模式是上一章 / 下一章）、从本页开头朗读、切换浅色 / 夜间、翻页 / 滚动模式、排版面板、全书查找。在书架的书上右键 → 打开、改书名 / 作者、归入书架、移出当前书架、批量管理、删除。选中一段文字后右键 → 四色划线、写想法、从选中的地方朗读、复制、问伴读、书内查找。</li>'
    + '<li>单键快捷键（不在输入框里时）：<span class="kbd">B</span> 本页书签、<span class="kbd">F</span> 或 <span class="kbd">Ctrl</span>+<span class="kbd">F</span> 全书查找、<span class="kbd">T</span> 排版面板、<span class="kbd">M</span> 浅色 / 夜间切换、<span class="kbd">R</span> 开始 / 暂停朗读、<span class="kbd">I</span> 进入 / 退出沉浸阅读。</li>'
    + '</ul>'
    + '<h3>顶栏按钮 · 朗读 · 沉浸阅读</h3><ul>'
    + '<li><b>主题与语言就在顶栏</b>：顶栏右侧的 ◐ 打开主题面板（8 套配色 + 跟随系统浅色 / 深色）；语言按钮只写<b>切换目标</b>——中文界面显示「EN」，点一下切到 English；英文界面显示「中文」，点一下切回中文；「中英双语」仍在「排版 → 界面语言」里选。不打开「排版」也能换，英文用户不用在中文菜单里找开关。</li>'
    + '<li><b>朗读</b>：顶栏「朗读」或底栏「▶ 朗读」（或按 <span class="kbd">R</span>）从当前页第一段开始逐句朗读，当前段落会高亮，翻页模式自动翻页、滚动模式自动滚动。再点一下变「⏸ 暂停」，「▶ 继续」接着读，「■」停止。语速（慢 / 适中 / 快）、系统语音音色与声线包都在底栏「▶ 朗读」旁的小齿轮「朗读设置」里（也可以从 更多 → 朗读设置，或右键菜单 → 朗读设置…打开）；默认用<b>系统自带语音</b>（离线、不联网，音色取决于系统里装了哪些语音）；Windows 桌面版与安卓版还可以在「朗读设置」里下载并切到<b>角色声线包</b>（见下一条）。读到章末自动接下一章，读到全书末尾停下；没有可用声线时不会发声，会提示检查系统语音包。朗读时改点句子、开启自动阅读或手动翻页，会先停掉朗读。右键正文、选中的文字或句子，也能分别选「从本页开头朗读」「从选中的地方朗读」「从这句起朗读」。</li>'
    + '<li><b>角色声线（Windows 桌面版 / 安卓版）</b>：点底栏「▶ 朗读」旁的小齿轮（或 更多 → 朗读设置、右键菜单 → 朗读设置…）打开「朗读设置」，在<b>声线包</b>里选<b>系统语音</b>或一个声线包。声线包是<b>半内置</b>的：不随安装包附带，点「下载」才从 GitHub 发布页或其镜像下载（多路并发、可断点续传、校验 sha256，解到本机 Emendleaf 数据目录的 voices 文件夹，安卓版在应用私有目录；同一时间只启用一个，可随时换或删除）。一共三个包，按需选一个或几个，每个包都能读中文和英文：<b>高保真 · 24 kHz</b>（309.0 MB，旁白 + 12 种角色声线，中英混读，未压缩原版模型）、<b>温润 · 44 kHz</b>（164.5 MB，中英混读单人女声）、<b>自然 · 16 kHz</b>（122.0 MB，中英混读单人女声，速度最快，采样率 16 kHz 是三包里最低的）。带多角色的包朗读时，<b>旁白用旁白声线，引号里的对白按说话人分配各自的角色声线</b>：靠书中人名和「说 / 道 / 问 / 答…」判断这句是谁在说，同一本书里同一个角色固定用同一种声线，最多 12 位；单人声线包与判不出说话人的句子都用旁白声线。说话人认错时这一句的声线会分错，声线的性别 / 年龄 / 语气也可能和角色对不上，这是朗读效果，以原文为准。声线由 CPU 逐句在软件内合成（比系统语音慢一些，读到哪句合到哪句），不联网、不上传；「停用」只切回系统语音，包还留在本机。</li>'
    + '<li><b>沉浸阅读</b>：顶栏的四角按钮或按 <span class="kbd">I</span> 收起顶栏和底栏，只留正文（右上角留「退出沉浸」按钮，按 <span class="kbd">Esc</span> 也能退出）；翻页模式会自动重排。</li>'
    + '</ul>'
    + '<h3>数据与隐私</h3>'
    + '<p>所有文字、解析、分析、划线与修改都在本机完成；系统语音朗读在本机发声、不联网；声线包下到本机后也在本机合成、不联网。<b>平时不发起任何网络请求</b>：不注册、不登录、不统计、不收集。只在你主动做这些事时才联网：一是在「更多 → 关于 Emendleaf」里点「检查更新」，读取一次版本清单（约 100 KB，不传书、不带设备标识）；二是在 Windows 版或安卓版点「下载并使用」下载离线伴读模型（从 hf-mirror / Hugging Face 下载模型文件本身），或在 Windows 版或安卓版的「朗读设置」里点某个声线包的「下载」（从 GitHub 发布页或其镜像下载压缩包本身，122–309 MB 不等），都不传书、不带设备标识；在网页版导入没有文字层的 PDF 时点「下载并识别」，从 npm 公共 CDN 镜像下载 OCR 组件本身（约 28.8 MB，校验大小与 sha256；安卓 APK 与 Windows 版已内置，不下载），只下组件、不上传 PDF；三是你在「AI 接口设置」里填了接口并主动点 AI 功能——AI 改稿只发<b>正在改的那一段</b>；伴读预读只发<b>那一章原文与上一章小结</b>；解释、问词、追问只发<b>那一句与问题</b>；解释人物只发<b>人物名、关系摘要与书中相关原句</b>；和人物对话只发<b>该人物名、别名、关系摘要、书中相关原句与最近 14 条对话</b>；连接本机 127.0.0.1 模型（软件内离线伴读或 Ollama / LM Studio）时内容不出这台设备。不发全书、不发其它段落、不带设备标识。人物小传只发人物名、别名、出现章节、离线关系摘要、相关原句与少量已有预读；关系解读只发两人关系句、同场句与各自资料；问 TA 的事再带你的问题；「用模型修正关系」只发所选章节的原文片段与已识别的人名（按章分批），不发其他章节；每章人物动向只发本章关键句、出场与关系线索、已有预读；今日回顾完全离线。不配置、不点击就一个请求都没有；点「下载」由系统浏览器打开官方发布页。数据存本机 IndexedDB / localStorage，AI 密钥单独存在本机 localStorage 里、不进导出文件；声线包在 Emendleaf 数据目录的 voices 文件夹（安卓版在应用私有目录）；换浏览器、换设备或清缓存前请先导出需要的书或备份。安卓版里「音量键翻页」开关只通知同一应用的本机壳（回环地址 127.0.0.1，不出设备、不连外网）。</p>'
    + '<p class="sign">© 永远的兰兰（Lanlan Eternal）</p>',
    '<p class="muted">Emendleaf 1.0 · a local reader with AI-assisted reading · single-file HTML / Windows desktop build / Android APK</p>'
    + '<h3>Three steps</h3><ol>'
    + '<li><b>Import</b>: click “Import” on the top bar and choose a TXT, EPUB, PDF, MOBI / AZW3, DOCX, HTML or ZIP book box (ZIP archives are unpacked book by book; you can also drag a file into the window). On the web and Windows builds the top bar also has “Import folder” (in the “More” menu on narrow windows), and the welcome screen and shelf offer it; use either or drag a folder into the window to bring in a whole folder at once: each top-level subfolder becomes a shelf of the same name and books in its subfolders join that shelf; if the picked folder holds books directly (no subfolder), a shelf named after that folder is made; books inside ZIP archives stay in “All”. Books already here are in “Shelf”: each has a cover thumbnail, “Title / author” edits only what the shelf shows (never the text), “Select” lets you tick several books to add them to shelves or delete them together, and the search box looks through titles, authors and every book’s highlights and notes.</li>'
    + '<li><b>Read</b>: page-turning is the default — <b>tap the left side for the previous page, the right side for the next</b> (swiping left / right works on a phone; the bottom buttons and <span class="kbd">←</span> <span class="kbd">→</span>, <span class="kbd">PageUp</span> <span class="kbd">PageDown</span>, Space work too; on Android the volume keys turn pages as well); <b>tap the middle of the screen</b> (or just tap a sentence in scroll mode) to pick that sentence and open the sentence card. “Layout” holds scroll/paged, page-turn animation (slide / fade / none), columns, font size, line height, paragraph gap, typeface, theme, page width, tap zones (standard / edges / no tap-turn), script display (traditional characters shown only, the text is untouched), first-line indent, justified text, follow system light / dark, language (中文 / English / bilingual) and auto-read speed; the ☆ button on the bottom bar bookmarks the current page and ▶ starts / pauses auto-read; the “Contents” panel lists your bookmarks, and the sentence card can bookmark the chosen sentence.</li>'
    + '<li><b>Reading aids</b>: names are marked automatically — click one for its character card. “People” can be searched and non-name words ignored; “Relations” draws the map (rebuilt in 1.5.0: “Network” by default — rings radiate from the centre character, the closer the ring the more direct the link, same colour = one relation circle, characters not linked to the network sit in a dashed box below, co-mention dashes are off unless ticked; “Focus” draws a big card for the focus character, medium cards for major figures and small tags for the rest, lines coloured by kind of relation, relation words read from the focus side, up to 6 people per sheet with paging; also “Groups / Tree”, pinch or wheel to zoom, drag to pan, ＋ / － / reset below the map on the right, and export as PNG or SVG; above it you can press “✦ Refine relations with the model” or add characters / aliases / relations by hand (aliases can be edited or removed on a character card, and every relation has “Edit” or Delete — 1.5.1) — see 1.3 below); “Story” outlines each chapter by offline rules; “Companion” is described below.</li>'
    + '</ol>'
    + '<h3>Shelf, folders &amp; formats</h3><ul>'
    + '<li><b>Covers and titles</b>: every book on the shelf shows a cover thumbnail — an EPUB cover image is read and shrunk automatically, other books get a coloured spine with the first character and format; “Title / author” only changes what the shelf shows, never the text.</li>'
    + '<li><b>Batch actions</b>: press “Select”, tick several books, then select all / clear, add them to one or more shelves, remove them from the current shelf, or delete them together (local copies only, with edits, highlights and bookmarks; original files untouched).</li>'
    + '<li><b>Cross-book search</b>: the shelf search box looks through titles, authors and every book’s highlights, notes and tags; a hit opens that book and jumps to the sentence.</li>'
    + '<li><b>Supported formats</b>: TXT, MD, EPUB, PDF (text layer; scanned / image-only PDFs can be read with on-device OCR), MOBI / AZW / AZW3 (unencrypted, not Huff/CDIC), DOCX, HTML and ZIP book boxes; RAR / 7Z archives should be unpacked first. <b>Scanned PDFs</b>: the Android APK and the Windows build bundle the OCR pack (about 29 MB), so scanned PDFs are recognised right after import with no download; the web build offers “Download &amp; OCR” after import, and once confirmed an OCR pack (about 29 MB: PDF page rendering, a Chinese/English recognition engine and standard-accuracy language data) is downloaded once and then works offline. Pages are recognised one by one on this device at about 1–3 seconds per page, with a progress bar showing the page and time left, and you can stop at any time; results may contain misread, missing or out-of-order characters that you can correct in place; OCR runs locally and the PDF is never uploaded. KF8-only AZW3 or Huff/CDIC MOBI can be converted to EPUB with Calibre (free) first; DRM-protected files cannot be read.</li>'
    + '</ul>'
    + '<h3>Highlights · notes · sentence card</h3><ul>'
    + '<li><b>Free highlighting</b>: drag to select any word, sentence or whole paragraph (across paragraphs too) and a small bar floats up — tap a colour dot to highlight yellow / green / blue / pink, “✎ Note” to annotate the selection, “▶ Read” to read aloud from there, plus copy and ask the companion. On touch: long-press to select in scroll mode; in paged mode tap a sentence and press “Whole para” on the sentence card, or highlight the whole sentence there. Right-clicking selected text also offers the four colours, note and reading aloud.</li>'
    + '<li>Tap a sentence and a <b>sentence card</b> rises from the bottom: four colour dots (yellow / green / blue / pink), “Add note” (with quick tags: foreshadow / character / question / quote / context; the dialog also recolours), “Remove”, “Copy”, “Bookmark”, and the companion buttons “✦ Explain this sentence”, “Ask a word”, “Follow-up”.</li>'
    + '<li>Highlights and notes stay on this device with the book; the lower half of the “Companion” panel lists them all (filter by colour, notes only, or search text / tags; “Edit” reopens the note) and exports them as Markdown (together with the pre-read packs and bookmarks).</li>'
    + '<li>After a paragraph is edited, highlights that no longer match the text are removed with a notice.</li>'
    + '</ul>'
    + '<h3>Companion pre-read (optional · bring your own endpoint)</h3><ul>'
    + '<li>In “More → AI settings” enter an OpenAI-compatible endpoint and key. They stay on this device. <b>No key? The settings walk you through free ones</b>: Zhipu GLM-4-Flash (free for good, good at Chinese) and SiliconFlow’s free model — sign up and copy a key, no top-up; or use pay-as-you-go DeepSeek / Qwen / Kimi, or a local Ollama / LM Studio.</li>'
    + '<li>Open the “Companion” panel: “Pre-read this chapter”, “Next 5 chapters” or “Whole book”. Each call sends only <b>that chapter’s text</b> and the <b>previous chapter’s summary</b> — never the whole book, no device identifiers. A pack has a guide, terms and allusions (dotted in the text; tapping one only opens its gloss — it never turns the page or opens the sentence card, and tapping anywhere outside closes it), margin notes and a summary; a ✦ in the contents marks pre-read chapters.</li>'
    + '<li>While reading, tap a sentence to have the companion <b>explain</b> it (only that sentence and a little context), gloss a <b>word</b>, <b>explain a character</b> or take a <b>follow-up</b>; explanations are cached on this device.</li>'
    + '<li><b>Explaining a character</b>: when a recognised name appears in the tapped sentence the sentence card shows an “Explain: name” button, and the right-click menu offers it too. It sends the name, aliases, relation notes and sentences from the book that mention that character (a few at most) — a small model given a bare name tends to mix in outside facts, so the quotes are included. Output may still be wrong, incomplete or misleading; trust the text.</li>'
    + '<li><b>Fully offline? Use a local small model</b>: in the Windows desktop (EXE) and Android builds, open “More → Companion &amp; AI settings” and press “Download &amp; use” to fetch an offline companion model right inside the app — three tiers to pick from: the stronger Qwen3.5-2B Q4_K_M (about 1.28 GB, 4 GB RAM+, non-thinking by default), the main Qwen2.5-1.5B-Instruct Q4_K_M (about 0.99 GB, 3 GB RAM+), and the smallest Qwen3-0.6B Q4_K_M (about 0.40 GB, short words and sentences only). It starts and connects itself: no Ollama, no key, and book text never leaves this device. The installer does not include a model; the runner (llama.cpp) ships with the Windows and Android builds. The web build has no runner: install Ollama / LM Studio yourself and download a model, then use “Fill Ollama URL” / “Fill LM Studio URL” and “Detect local models” in the same dialog; the panel lists three picks (Qwen2.5-1.5B-Instruct 0.99 GB, Gemma-3-1B QAT 0.72 GB, Qwen3-0.6B 0.40 GB) with size, RAM and commands.</li>'
    + '<li>Companion output is AI-generated and <b>may be wrong, incomplete or misleading</b> — hints only; trust the text and reliable references. Billing follows the provider you chose. Pre-reading can be paused, and packs cleared per book.</li>'
    + '<li><b>Offline mini dictionary</b>: about 170 built-in glosses of common official titles, places, forms of address and allusions; no network. The sentence card shows “dict” chips when it recognises a word.</li>'
    + '</ul>'
    + '<h3>Chatting with a character (optional · uses the same companion endpoint or local model)</h3><ul>'
    + '<li>Tap a name in the text to open its <b>character card</b>, or open “People” and then a character card, and press <b>“Chat with them”</b> at the bottom: a chat window opens where you can ask, in the character’s own voice, about their past, what they think or how they see someone else. Replies come from the same endpoint or local model the companion uses (set it up in “More → AI settings”, or download the offline companion model in the Windows or Android build; otherwise you are told to configure one first).</li>'
    + '<li>Each message sends: the role instruction, the character’s aliases, the relation notes drawn offline, up to 10 sentences from the book that mention them, and the last 14 chat messages (a question and an answer count as two). Never the whole book, no device identifiers; with the in-app offline companion model or your own Ollama / LM Studio on this device nothing leaves it. Chats are stored on this device per book and character, the last 40 messages are kept for next time, and “Clear chat” wipes them at any time.</li>'
    + '<li>This is AI role-play: it <b>may drift from the character in the text and may be wrong, incomplete or misleading</b>. It is a reading game, not the original work — trust the book.</li>'
    + '</ul>'
    + '<h3>Mentor circle (0.18–0.20 · optional · uses the companion endpoint or local model)</h3><ul>'
    + '<li><b>Where to find it</b>: “Mentor circle” and “Lead reader” under “Highlights of this version” on the welcome page, “Mentors” on the top bar, “✦ Mentor” on the sentence card, “Mentor” on the selection bar, right-click on a sentence or selected text (“Ask a mentor”, “Read this passage with a mentor”), right-click on blank text (“Questions for this chapter…”, “Book review…”), and the “Mentor circle” card at the top of the “Companion” panel (Ask a mentor / Roundtable / Socratic / Chapter questions / Book review / Records).</li>'
    + '<li><b>Three modern subject mentors</b>: History (era · institutions · customs), Literature (voice · imagery · form) and Science (facts · causes · evidence), each with a fixed set of starter questions. They are modern subject lenses, not characters in the book and not celebrity role-play. You can add a <b>custom mentor</b>: a name and one line of focus, stored on this device.</li>'
    + '<li><b>Ask a mentor (0.18)</b>: first, <b>offline on this device</b>, it gathers evidence — the paragraph and its neighbours, the chapter title, any pre-read guide / notes / terms for that chapter, related characters and relation notes, plus up to 12 related sentences from the whole book picked by word frequency and names. Then only <b>the chosen passage, those few sentences, existing pre-read material and your question</b> are sent (never the whole book, no device identifiers). The answer streams in; you can “Stop”, “Copy”, “Save as note (tagged Mentor)” or “Sources”; tapping a source sentence jumps back to the text. Answers are saved on this device per book + chapter + sentence and can be reopened, jumped from and exported as Markdown under “Mentor records”.</li>'
    + '<li><b>Mentor roundtable (0.19)</b>: three mentors answer independently → optional “one peer-review round” (each responds to the other two) → a <b>lead reader</b> sums up consensus, disagreements and emphases, 2–3 sentences worth re-reading (click to jump) and a question for the reader. The call count is shown up front: 4 calls without peer review (3 views + 1 summary), 7 with it (3 more reviews). You can stop any time; what has arrived is kept and saved to the on-device record. <b>Straight from a selection</b>: select a passage and tap “Mentor roundtable” in the selection bar or right-click menu — it uses that passage and starts brainstorming right away. Under the lead reader card you can “Copy summary” or “Export summary (Markdown)”; “Mentor records” and “Edit → Export” can also compile every lead-reader summary in the book, in chapter and text order (latest roundtable per passage), into one <b>Reading notes (Markdown)</b>.</li>'
    + '<li><b>Chapter questions (0.20)</b>: three questions of increasing depth for the current chapter (what happens / why it is written this way / what you make of it), each with a hint and a mentor’s reference line (a reference, not the one right answer). Only an excerpt of the chapter and existing pre-read material are sent; questions are saved on this device.</li>'
    + '<li><b>Post-reading review (0.20)</b>: sends only the title, author, chapter list, main characters and existing pre-read summaries/notes — <b>never the full text</b>; gives an overview, threads and themes, people, sentences worth re-reading (tap to jump), questions for you and a next step; saved on this device.</li>'
    + '<li><b>Socratic questioning (0.20)</b>: the mentor does not hand over a finished answer; it asks one small question at a time and follows up on what you actually said. Press “Summarise” for a short wrap-up.</li>'
    + '<li><b>Limits</b>: all of it is AI-generated and <b>may be wrong, incomplete or misleading</b> — a reading lens only; trust the book and reliable references. Your provider bills you. A small local model suits single-mentor short Q&amp;A and Socratic turns; the roundtable, chapter questions and review are better on an online endpoint (the dialog says so). Mentor records and custom mentors live on this device and go with cleared app data.</li>'
    + '</ul>'
    + '<h3>Characters &amp; relations, stronger (1.0 · optional · uses the companion endpoint or local model)</h3><ul>'
    + '<li><b>Refine relations with the model (1.3)</b>: press “✦ Refine relations with the model” above the relations map or in the People panel; your companion endpoint or local model reads the text in chapter batches and returns characters (name, aliases, a short note) and explicit relations, each with a sentence that must appear word for word in the passage (otherwise dropped). Pick the first 6 chapters, the whole book (batched, at most 40 batches) or specific chapters (e.g. 1-12 or 1,3,5); about 1,800 characters per batch; stop any time and keep what was found. Results are marked “model” and can be removed one by one from the map or a character card, or cleared together (“Clear model results”; rule-based and manual ones stay). You can also add characters, aliases and relations by hand (an optional quoted sentence is checked against the text), and select a name in the text and right-click “Mark as a character name”. An alias is another name for the same character (pet name, nickname, short form…), not a new character: on a character card, tap an alias chip or “Edit aliases” to change, remove or add them one by one, and a removed alias is not brought back by the rules or the model; every relation has “Edit” for the two people, the relation word or the quoted sentence (1.5.1). Only the selected chapters’ passages and the names found so far are sent — never the rest of the book, no device identifiers.</li>'
    + '<li><b>Character portrait</b>: press “✦ Portrait” on a character card. The app first gathers notes offline — name and aliases, mention counts and chapters, relation sentences from the text and up to 12 related sentences — then asks the companion endpoint or local model for three short paragraphs: “Identity &amp; situation: / Relationships &amp; change: / What to watch:”. Only those notes and a little existing pre-read are sent; never the whole book, no device identifiers. Results are cached on this device; regenerate, copy, save as a note (Character tag), or open “Sources” to jump back to the text.</li>'
    + '<li><b>Relation reading</b>: click a solid edge in the map, then “✦ Read this relation”. Only the explicit relation sentences between the two, co-mention sentences and each character’s notes are sent; the model says how the relation is framed, whether it changes across the book, and any counter-evidence or gaps. Dashed lines remain co-mention guesses only.</li>'
    + '<li><b>Ask about them</b>: press “✦ Ask about them” on a character card, tap a quick question or type your own (Enter sends); only their notes, related sentences and your question are sent, with clickable “Sources” underneath.</li>'
    + '<li><b>Story · chapter movements</b>: at the end of each chapter block in “Story”, press “✦ Add AI movements”. Only that chapter’s key lines, cast and relation clues and its pre-read are sent; it writes 80–160 characters, one call per chapter, stoppable and rewritable, shown under that chapter and cached on this device.</li>'
    + '<li><b>Offline extras</b>: highlights in the “Companion” panel now have “Today’s review” (a few highlights and notes picked for the day — fully offline, no request) and tag filters (foreshadow / character / question / quote / context / mentor); “Edit → Export” adds “Study pack (Markdown)” gathering characters, relations, the outline, cached portraits / relation readings / chapter movements, highlights and mentor records in one file, plus “Reading notes (Markdown)” gathering all of the book’s roundtable lead-reader summaries by chapter.</li>'
    + '<li>All of it is AI-generated and <b>may be wrong, incomplete or misleading</b>; hints only — trust the text. Your provider bills you.</li>'
    + '</ul>'
    + '<h3>Fixing typos &amp; revising</h3><ul>'
    + '<li><b>Double-click any paragraph</b> in the text to edit it in place (text only), then click “Save”; press Esc to cancel. On a phone / touch screen, <b>press and hold a paragraph for about half a second</b> instead.</li>'
    + '<li>The “Edit” panel has find &amp; replace, unify-a-name across the book, download the original backup and restore the original text in one click.</li>'
    + '<li><b>AI rewrite</b>: while editing a paragraph press “✦ AI rewrite” and only <b>that paragraph</b> is sent to your endpoint; you review the suggestion before accepting.</li>'
    + '<li>“More” exports the book as TXT, EPUB (revised; TXT books can be exported as EPUB too), a character-map Markdown file, a story-outline Markdown file, highlights + companion Markdown, and the original backup.</li>'
    + '</ul>'
    + '<h3>Mouse &amp; keyboard</h3><ul>'
    + '<li>Paged mode: click the left side for the previous page, the right side for the next, the middle to pick a sentence (change which part turns pages under “Layout → Tap zones”); <span class="kbd">←</span> <span class="kbd">→</span> <span class="kbd">↑</span> <span class="kbd">↓</span> <span class="kbd">PageUp</span> <span class="kbd">PageDown</span> <span class="kbd">Space</span> turn pages; scroll mode: <span class="kbd">←</span> <span class="kbd">→</span> go to the previous / next chapter, and clicking a sentence opens the sentence card.</li>'
    + '<li>Android: volume-down / volume-up turn pages (in scroll mode they scroll one screen down / up); switch this off under “Layout → Volume-key turn”. Back closes a dialog, character card, sentence card or the side panel first.</li>'
    + '<li>Esc closes the right-click menu, a dialog, character card, sentence card or the side panel, and cancels an in-place edit; in immersive mode it also leaves immersive mode.</li>'
    + '<li><b>Right-click menu</b>: on a sentence → explain this sentence, explain a character, ask a word, read aloud from here, four highlight colours, note, bookmark, copy sentence, find in book; on blank text → bookmark this page, contents, previous / next page (previous / next chapter in scroll mode), read aloud from this page, switch light / night, paged / scroll mode, typography, find in book. On a book in the shelf → open, title / author, shelves, remove from this shelf, batch select, delete. With text selected → four highlight colours, add note, read aloud from here, copy, ask the companion, find in book.</li>'
    + '<li>Single-key shortcuts (outside text fields): <span class="kbd">B</span> bookmark this page, <span class="kbd">F</span> or <span class="kbd">Ctrl</span>+<span class="kbd">F</span> find in book, <span class="kbd">T</span> typography panel, <span class="kbd">M</span> light / night, <span class="kbd">R</span> start / pause reading aloud, <span class="kbd">I</span> enter / leave immersive mode.</li>'
    + '</ul>'
    + '<h3>Top-bar buttons · reading aloud · immersive mode</h3><ul>'
    + '<li><b>Theme and language right on the top bar</b>: ◐ on the right of the top bar opens the theme panel (8 schemes + follow system light / dark); the language button shows only the language it switches to — “EN” in the Chinese interface (tap for English), “中文” in the English interface (tap back to Chinese); bilingual stays under “Layout → Language”. No need to open “Layout”, so English readers never have to hunt through Chinese menus.</li>'
    + '<li><b>Reading aloud</b>: the top-bar “Read” button or the bottom-bar “▶ Read” button (or <span class="kbd">R</span>) reads sentence by sentence from the first paragraph on the page; the current paragraph is highlighted and pages turn / the view scrolls by itself. Press again for “⏸ Pause”, “▶ Resume” to continue, “■” to stop. Speed (slow / medium / fast) is under “Layout → Reading speed”; by default the <b>system voices</b> are used (offline; which voices exist depends on the system — pick one under “Layout → Voice”); the Windows desktop and Android builds can also download and switch to <b>character voice packs</b> (next item). At a chapter end it moves on to the next chapter and stops at the end of the book; with no usable voice it stays silent and suggests checking the speech pack. Changing pages, tapping a sentence or starting auto-read stops it first. Right-clicking the page, selected text or a sentence also offers “Read aloud from this page / from here”.</li>'
    + '<li><b>Character voices (Windows desktop and Android builds)</b>: click the small gear next to “▶ Read” on the bottom bar (or “More → Read-aloud settings”, or the right-click menu) to open <b>Read-aloud settings</b>, then pick <b>system voices</b> or a voice pack under <b>Voice packs</b>. Packs are <b>half-built-in</b>: not shipped with the installer — press “Download” and the pack is fetched from the GitHub release or its mirrors (parallel streams, resumable, sha256-checked, unpacked into the voices folder of Emendleaf’s data directory (in the app’s private storage on Android); one pack is active at a time, and you can switch or delete any time). There are three packs; take one or several — every one reads Chinese and English: <b>Hi-fi · 24 kHz</b> (309.0 MB, narrator + 12 character voices, Chinese and English, the uncompressed model), <b>Warm · 44 kHz</b> (164.5 MB, single soft female voice), <b>Natural · 16 kHz</b> (122.0 MB, single voice for Chinese and English, the fastest, at the lowest sample rate of the three). With a multi-voice pack, <b>narration uses the narrator voice and quoted dialogue is given a character voice per speaker</b>: the app works out who is speaking from names in the book and cues such as “said / asked / answered…”, keeps one fixed voice per character within a book (up to 12), and single-voice packs or sentences without a clear speaker use the narrator voice. A misread speaker gets the wrong voice for that sentence, and a voice’s gender, age or tone may not match the character — it is a reading effect only; trust the text. Voices are synthesised on this device on CPU sentence by sentence (slower than system voices), offline, nothing uploaded; “Turn off” only goes back to system voices — the pack stays on this device and can be deleted separately.</li>'
    + '<li><b>Immersive reading</b>: the four-corner button on the top bar or <span class="kbd">I</span> hides the top and bottom bars, leaving only the text (an “Exit immersive” button stays at the top right; <span class="kbd">Esc</span> also leaves); paged mode re-paginates automatically.</li>'
    + '</ul>'
    + '<h3>Data &amp; privacy</h3>'
    + '<p>All text, parsing, analysis, highlights and edits are done on this device; reading aloud with system voices happens on this device and offline, and voice packs, once downloaded to this device, are synthesised here offline too. <b>No network requests are made by default</b>: no sign-up, no login, no analytics, no collection. Only things you do yourself go online: pressing “Check for updates” in “More → About Emendleaf” fetches the version list once (about 100 KB; no book, no device identifiers); pressing “Download &amp; use” in the Windows or Android build fetches the offline companion model file itself from hf-mirror / Hugging Face, and pressing “Download” on a voice pack in “Read-aloud settings” (Windows and Android builds) fetches that pack archive itself from the GitHub release or its mirrors (122–309 MB) — neither sends your books or device identifiers; in the web build, pressing “Download &amp; OCR” for a scanned PDF fetches the OCR pack itself (pdf.js, tesseract.js, its core and Chinese/English language data, about 28.8 MB in all, size- and sha256-checked, downloaded once and cached locally) from public npm CDN mirrors (npmmirror / unpkg / jsDelivr) — the Android APK and the Windows build bundle the same pack, so nothing is fetched there; only the component files are ever requested, never your PDF, books or device identifiers; and if you enter your own endpoint in “AI settings” and press an AI feature yourself — AI rewrite sends <b>the paragraph you are editing</b>; a pre-read pack sends <b>that chapter’s text and the previous summary</b>; explain / ask a word / follow-up send <b>that sentence and your question</b>; explaining a character sends the name, relation summary and related sentences from the book; chatting with a character sends <b>the character’s name, aliases, relation notes, related sentences from the book and the last 14 chat messages</b>. With a local 127.0.0.1 model (the in-app offline companion, or Ollama / LM Studio) nothing leaves this device (on Android the page talks to an in-app 127.0.0.1 proxy that forwards to the local llama-server). Never the whole book, never other paragraphs, no device identifiers. A character portrait sends only the name and aliases, chapter mentions, offline relation notes, related sentences and a little existing pre-read; a relation reading sends the relation sentences between the two, co-mention sentences and each character’s notes; asking about a character adds your question; “Refine relations with the model” sends only the selected chapters’ passages and the names found so far, one chapter batch at a time, never other chapters; a chapter’s movements note sends only that chapter’s key lines, cast and relation clues and its pre-read; Today’s review is fully offline. Configure nothing, press nothing — no request at all. “Download” opens the official release page in your system browser. Data lives in the local IndexedDB / localStorage; the AI key is kept separately in local storage and never written to exports; voice packs live in the voices folder of Emendleaf’s data directory (in the app’s private storage on Android) — export the books or backups you need before switching browsers or devices, or before clearing site data. On Android the “Volume-key turn” switch only talks to the app’s own loopback shell (127.0.0.1, nothing leaves the device, no external connection).</p>'
    + '<p class="sign">© 永远的兰兰 (Lanlan Eternal)</p>'
  ] },
  faq: { title: ['常见问题', 'FAQ'], html: [
    '<h3>支持什么格式？</h3><p>TXT（UTF-8 / UTF-16 / GB18030 自动识别）、EPUB（按书脊顺序抽取文字，自动分章）、PDF（文字层；扫描版可用本机 OCR 识别）、MOBI / AZW / AZW3（未加密、非 Huff/CDIC 压缩的版本）、DOCX、HTML 和纯文本的 MD。也可以把 <b>ZIP 压缩包</b>直接当「书箱」导入：包里的书会逐个解开导入，图片、系统缩略图这类非书文件自动略过；带密码、ZIP64 或压缩包套压缩包的要先手动解压。RAR / 7Z 暂不支持，会提示「请先解压再导入」。PDF 先读文字层；没有文字层或文字极少的（扫描版 / 纯图片型）由本机 OCR 逐页识别成文字——安卓 APK 与 Windows 版已内置 OCR 组件（约 29 MB），导入后直接识别；网页版首次会提示「下载并识别」，确认后下载约 29 MB 的 OCR 组件（只下这一次，之后离线可用）。识别只在这台设备上进行、不上传 PDF，可随时停止，结果可能有错字、漏字或串行，可就地修改；带文字层的 PDF 不走 OCR，和以前一样；纯 KF8 的 AZW3 或 Huff/CDIC 压缩的 MOBI 需要先用 Calibre 免费转成 EPUB；带 DRM 的读不了。EPUB 的图片、复杂排版暂不还原；导出 EPUB（修订版）时按当前文字重新生成一本新 EPUB，TXT 书也能导出为 EPUB；都不会碰你的原文件。</p>'
    + '<h3>导入文件夹后书架怎么分？</h3><p>点顶栏「导入文件夹」（窄窗口里在「更多」菜单顶部）或「书架 → 导入文件夹」（或把文件夹直接拖进窗口；电脑版与安卓版都会用系统文件夹选择器让你选一个文件夹），会递归读取该文件夹和所有子文件夹里的书：每个<b>一级子文件夹</b>自动建成一个同名书架（已有同名书架就并入），更深层子文件夹里的书都归到那个一级书架；选中的文件夹根下直接放书（没有子文件夹）时，用这个文件夹名建一个书架；ZIP 书箱里的书留在「全部」。隐藏文件、__MACOSX、node_modules 这类系统目录会自动跳过；不认识的格式会提示跳过了几个。</p>'
    + '<h3>怎么划线、写想法？</h3><p>两种方式：① <b>点一句话</b>——翻页模式下点屏幕正中间（两侧仍是翻页），滚动模式直接点句子；底部弹出句读卡，点四色圆点划整句，点「写想法」记笔记，点「复制」复制这句，句读卡里还有「选整段」；② <b>自由选</b>——在正文里拖选任意字词、句子或整段（可跨段），浮条上点四色圆点即划，也能写想法、朗读、复制、问伴读（触屏滚动模式长按选字；翻页模式点句子后在句读卡点「选整段」，再挑颜色）。选中文字后右键同样有四色划线、写想法与朗读。手机上点左侧 / 右侧翻页，左右滑动也可翻页；正文里带下划点的伴读词条在屏幕哪一侧点都只弹出解释、不翻页，点弹窗外任意处即可关闭（连句读卡一起收起）。划线可以改色、取消，也能给这句加书签；写想法可加伏笔 / 人物 / 疑问 / 好句 / 背景标签，之后还能回来改想法或删除。在「伴读」面板下半部分看全部笔记，可按颜色筛选、只看有想法或按关键词搜索，点「跳转」回到原文、「改想法」直接编辑。</p>'
    + '<h3>伴读预读是什么？会错吗？</h3><p>伴读用<b>你自己填的</b> OpenAI 兼容接口，在正式读一章前先「预读」这一章：给一段导读、圈出可能不懂的词（官职、地名、称谓、典故）并解释、写几条旁注（背景、伏笔、人物关系）、给一句小结供下一章衔接。它由 AI 生成，<b>可能有错误、遗漏或误读</b>，只是提示，请以原文与可靠资料为准。每章只发当前章原文（过长会截取前一部分）和上一章小结；点「解释这句」只发那一句与前后一点上下文。</p>'
    + '<h3>伴读要花钱吗？</h3><p>软件本身免费且不内置任何密钥；预读和解释走你自己的接口账号，按对方的价目计费。面板里会按「1 字≈1 token」粗估整本剩余章节的输入量，实际以接口账单为准。可以随时「暂停」，也可以只预读当前章或后 5 章；「清空本书伴读」只删伴读包，不动划线和正文。</p>'
    + '<h3>想完全离线，用本机小模型怎么弄？</h3><p>Windows 桌面版（EXE）与安卓版最省事：安装包不带模型，但自带运行组件（llama.cpp）；打开「更多 → 伴读与 AI 接口设置」，在「离线伴读 · 在软件里一键下载」里点「下载并使用」——三档任选一档：更强档 Qwen3.5-2B Q4_K_M 约 1.28 GB（1,280,835,840 字节，内存 4 GB 起，默认不思考）、主力档 Qwen2.5-1.5B-Instruct Q4_K_M 约 0.99 GB（986,048,768 字节，内存 3 GB 起）、最小档 Qwen3-0.6B Q4_K_M 约 0.40 GB（396,705,472 字节，只够短词短句，调用时会自动关掉思考）。模型只下一次，保存在本机 Emendleaf 数据目录的 models 文件夹（安卓版在应用私有目录）；下完会自动启动本机 127.0.0.1 服务并填好接口与模型名，不用另装 Ollama、不填 key，书里的内容不出这台设备；不下载也照常用阅读功能，伴读仍默认关闭。网页版没有运行组件：可以先装 Ollama 或 LM Studio 并下载模型，再在设置里「填入 Ollama 地址」或「填入 LM Studio 地址」、「探测本机模型」点选。本机服务要允许跨域：Ollama 启动前设 OLLAMA_ORIGINS=*，LM Studio 在 Server 里打开 CORS。小模型质量有限，解释与人物可能有错误、遗漏或误读。</p>'
    + '<h3>离线小词典收了什么？</h3><p>内置约 170 条常见条目：官职（太守、刺史、尚书令、中郎将…）、制度（察举、九品中正、屯田…）、地理（关中、江东、荆州、洛阳…）、民族与器物等，全部离线，不联网。句读卡会自动认出句中的词条并给出「词典」按钮。没有收录的词可以点「问伴读」让 AI 结合上下文解释。</p>'
    + '<h3>人物是怎么识别出来的？</h3><p>完全离线：常见姓氏 + 对话/动作提示词前的姓名出现次数统计，加上「名叫…」「A 是 B 的某某」这类句式；别名来自「绰号叫…」「都叫某某…」。不是大模型，不联网；可能出现漏识或误识，可在人物卡里合并被误拆的人、把不是人名的词「忽略」，或用「修改」统一人名。长书（如几百万字、上千章）会先在后台分片整理，界面不会卡住，整理完再提示识别到多少人物。</p>'
    + '<h3>关系图为什么只画了 30 个人？人物太多看不全怎么办？</h3><p>大书人物成百上千，全画出来会糊成一团。「全景图」（默认）以中心人物为圆心，按关系远近把人物一圈圈向外排开：越靠内关系越直接，同一关系圈同色，没连进关系网的人物收在下方虚线框；同场推测虚线默认关闭，勾选「显示同场推测（虚线）」才画；「全景图」「分组图」「树状图」默认只画前 30 位核心人物（按出现次数与关系数量挑），可在上方「显示」里切到「只看有关系的」或「全部人物」；「分组图」按关系圈分组，没有关系的收进「其他人物」；「树状图」以中心人物为根逐层展开；「中心图」只看当前中心人物和 TA 的直接关系，每张最多 6 人，人多时用上方「上一张 / 下一张」翻页。四种图都可以双指捏合 / 滚轮缩放、拖动平移，画布下方右侧的「＋ / － / ⤢」用来放大、缩小和回到合适大小；每个人物卡里仍有完整的出场章节与关系依据。想存下来：图下「导出图片 PNG」（2 倍高清、浅色纸底，含标题、图例与脚注）或「导出 SVG」（矢量，可放大打印）。</p>'
    + '<h3>关系准吗？</h3><p>默认的明确关系只抽取「A 是 B 的某某」「A 的某某是 B」这类句子，并附原文原句，点一下就能跳回原文；关系图里的<b>虚线</b>只是同场推测（常出现在同一句），不等于真的有关系。觉得关系线太少或不准，可以点关系图上方的「✦ 用模型修正关系」（1.3）：让伴读接口或本机模型按章读原文，补充人物与关系，每条关系都必须附一句能在原文里逐字找到的原句，找不到就丢弃；抽到的结果标为「模型」，可逐条删除；也可以手动加人物、加别名、加关系（1.3）；每条关系都能「编辑」或删除，人物卡里的别名能改能删（1.5.1）。模型仍可能看错或漏掉，重要人物设定请以原文为准。</p>'
    + '<h3>「别名」是什么？和“手动添加人物”有什么区别？</h3><p><b>别名是同一个人物的其他称呼</b>（小名、绰号、简称、尊称…），不是新建人物，也不是「手动添加人物」里的「自定义人物」：把「小雾」填成沈晚的别名后，正文里点到「小雾」或「沈晚」弹出的都是沈晚的卡片，人物列表和关系图里仍然只有沈晚一个人。「手动添加人物」是给离线规则没认出来的人<b>新加一位人物</b>（可以顺手填 TA 的别名）；正文里选中名字右键「标为人名 / 别名」→「并入所选人物」，则适合把被误拆成两个人的称呼并回那个人。改别名：点人物卡里的别名小片或「编辑别名」，在弹窗里一行行改字、点右边的 × 删除、点「＋ 添加别名」添新的，最后「保存别名」；删掉的别名不会被离线规则或模型再认回来（1.5.1）。</p>'
    + '<h3>「脉络」是怎么来的？</h3><p>按章列出出场人物、把本章第一次出现的明确关系作为线索，再从原文里挑出最多 3 句关键句——全部是离线规则摘录，<b>不是完整摘要</b>，会漏掉线索，也不能代替读原文；顶部有前 8 位人物的出场热力条，可以一眼看到全书谁在场，点任意位置跳到那一章；下方每次显示当前章前后 20 章，可前后翻动。</p>'
    + '<h3>自定义书架怎么用？</h3><p>点顶栏「书架」→「＋ 新建书架」起名；在「全部」里点某本书的「书架」按钮，把它归到一个或多个书架；选中某个书架后可改名、清空、删除书架（只动分类，不删书）、把书移出，也可按书名/作者/划线想法搜索、按最近阅读/导入时间/书名/大小排序。点「批量管理」可勾选多本一次归入书架或删除；点「书名 / 作者」可改书架显示的书名与作者（不改正文）；每本书有封面缩略图（EPUB 自带封面会自动读取并缩小保存）。</p>'
    + '<h3>会改坏原书吗？</h3><p>不会直接写回你的文件：修改只发生在本机副本。第一次修改前会自动保留导入时的原始文本（可在「修改」或「更多」里下载原始备份，也可一键还原）。</p>'
    + '<h3>数据存在哪？</h3><p>IndexedDB（书架、正文、修改、模型缓存、划线、书签、伴读包、解释缓存）与 localStorage（设置、进度、自定义书架、AI 接口配置）。清浏览器/应用数据会一起清掉；换设备前请导出需要的书或备份。</p>'
    + '<h3>有哪些主题和语言？</h3><p>顶栏右侧的 ◐ 直接选 8 套配色——浅色系素纸、米黄、浅绿、雾蓝、暖粉，深色系夜间、墨黑、暮蓝，还能勾选「跟随系统浅色 / 深色」自动在最近用过的浅色和深色之间切换；语言按钮只写切换目标——中文界面显示「EN」、点一下变 English，英文界面显示「中文」、点一下变回中文；「中英双语」（中文为主、英文并列）仍在「排版 → 界面语言」里选；「简繁」可把正文与标题临时显示为繁体（只改显示，不改原文、划线位置与导出内容）；还有首行缩进两字、两端对齐开关、点击区域（标准 / 窄边 / 不轻点翻页）。首页也能直接切换浅色 / 深色、滚动 / 翻页和语言。自动阅读在底栏 ▶ 或「排版 → 自动阅读」：1–10 档调速，翻页模式按页停、滚动模式平滑滚动，手动翻页或点句子会暂停；安卓版可用音量键翻页。</p>'
    + '<h3>朗读要联网吗？怎么用？</h3><p>不联网。底栏点「▶ 朗读」（或按 R 键）开始，从当前页第一段起逐句朗读，当前段落高亮并自动翻页 / 滚动；再点暂停，点「继续」接着读，「■」停止。语速（慢 / 适中 / 快）与音色在底栏「▶ 朗读」旁的小齿轮「朗读设置」里选（更多 → 朗读设置、右键菜单 → 朗读设置…也能打开）。默认用<b>系统自带语音</b>（音色取决于系统里装了哪些语音）；Windows 桌面版与安卓版还可以在「朗读设置」的「声线包」里下载声线包（按需下载，三个包任选），切到<b>角色声线</b>后（多角色声线包）旁白与对白会用不同声线（见下一条）。读到章末自动接下一章，全书末尾停下；如果提示「被系统拦住了」或没有声音，先检查系统里是否装了语音包（Windows：设置 → 时间和语言 → 语音），或把朗读声线切回系统语音试试。</p>'
    + '<h3>怎么升级到最新版？</h3><p>打开「更多 → 关于 Emendleaf」，点<b>「检查更新 · 升级最新版」</b>：有新版本会直接给出这台设备对应的安装包（安卓 APK / Windows EXE / 单文件 HTML），点下载后由系统浏览器下载，再覆盖安装或替换旧文件即可——书架、设置、划线笔记与进度都会保留。平时不联网，只有点检查更新、在 Windows 版或安卓版下载离线伴读模型、下载声线包、在网页版导入扫描版 PDF 时点「下载并识别」下载 OCR 组件（安卓 APK 与 Windows 版已内置，不下载），或你主动用 AI 功能时才联网；也可以点「兰兰软件集」看全部工具和最新版本。</p>'
    + '<h3>AI 功能要联网吗？安全吗？</h3><p>AI 改稿、伴读预读、解释、问词、解释人物、追问都是<b>默认关闭</b>且<b>不捆密钥</b>：可以用你自备的 OpenAI 兼容接口（在「更多 → AI 接口设置」填地址、模型和密钥，密钥只存在本机、不写进导出文件），或 Windows 版 / 安卓版软件内一键下载的离线伴读模型。只有你点了相应按钮才会把那一小段（那一段 / 那一章 / 那一句或人物相关原句 + 你的问题）发出去，不发全书、不带设备标识；用本机 127.0.0.1 小模型（软件内离线伴读，或你自己装的 Ollama / LM Studio）时内容不出这台设备。不填不点就一个请求都不发；点「下载并使用」只会从 hf-mirror / Hugging Face 下载模型文件本身，不传书、不带设备标识。AI 给的是提示和建议，采纳或参考前由你判断。</p>'
    + '<h3>角色声线是什么？要下载吗？</h3><p>角色声线是给朗读换一套更好听、更像“几个人在念”的声音。共三个半内置声线包，在底栏「▶ 朗读」旁的小齿轮「朗读设置」里按需下载（同一时间只启用一个），每个包都能读中文和英文：<b>高保真 · 24 kHz</b>（309.0 MB，24 kHz 采样，旁白 + 12 种角色声线，中英混读，未压缩的原版模型；解压约 388 MB）、<b>温润 · 44 kHz</b>（164.5 MB，44.1 kHz 中英混读单人女声，不分角色；解压约 191 MB）、<b>自然 · 16 kHz</b>（122.0 MB，16 kHz 中英混读单人女声，不分角色，速度最快；解压约 143 MB）。三个包合计约 596 MB（595,545,083 字节；「清朗 · 24 kHz」因 int8 量化底噪偏重已撤下，不再提供），都放在 GitHub 发布页，下载可断点续传、校验 sha256，解到本机 Emendleaf 数据目录的 voices 文件夹（安卓版在应用私有目录）；Windows 桌面版与安卓版可用（网页版用浏览器自带的系统语音）。带多角色的包朗读时旁白用旁白声线，引号里的对白按说话人分配：靠书中人名和「说 / 道 / 问 / 答…」判断，同一本书里一个角色固定一种声线、互不复用（最多 12 位），判不出说话人的句子用旁白声线。说话人可能认错，声线的性别 / 年龄 / 语气也可能和角色对不上，只是朗读效果，请以原文为准。声线在软件内用 CPU 逐句合成（比系统语音慢一些），不联网、不上传；「停用」只切回系统语音，包还留在本机，也可以删除。</p>'
    + '<h3>和人物对话是怎么来的？准吗？</h3><p>在人物卡上点「和 TA 对话」，伴读会用书中人物的口吻回答你；用的是你在「AI 接口设置」里配的接口，或 Windows 版 / 安卓版里下载的离线伴读模型（都没配会提示先配置）。每次只发：扮演要求、人物名与别名、离线抽出的关系摘要、书里提到 TA 的最多 10 句原句、最近 14 条对话；不发全书、不带设备标识，用本机 127.0.0.1 模型时内容不出这台设备。对话按「书 + 人物」存在本机，最多保留最近 40 条，可随时清空。<b>这是 AI 扮演，可能偏离原文里的人物，也可能有错误、遗漏或误读</b>，不是原著内容，请以原书为准。</p>'
    + '<h3>导师团是什么？和「和人物对话」有什么不同？</h3><p>导师团是 0.18–0.20 加的陪读视角：历史、文学、科学三位<b>现代学科导师</b>（可自定义），围着眼前这一句、这一段或这一章来读，不是书中人物也不是名人扮演；「和人物对话」则是用书中人物的口吻聊天。入口在首页「这一版的重点」与顶栏「导师团」、句读卡 / 选区浮条 / 右键的「问导师」以及「伴读」面板顶部的导师团卡片，里面有问导师、导师圆桌、苏格拉底追问、章节思考题、读后复盘和导师记录。</p>'
    + '<h3>导师团会发全书吗？要花几次调用？</h3><p>不会发全书：问导师只发所选句段、离线检索到的至多 12 句相关原句、已有预读与你的问题；圆桌另发三位导师自己的看法；章节思考题只发本章原文节选与已有预读；读后复盘只发书名、作者、目录、主要人物与已有预读小结，不发原文；追问带上前几轮对话。不带设备标识；用本机离线模型时内容不出这台设备。调用次数：单导师 1 次；圆桌不互评 4 次（3 看法 + 1 归纳）、互评 7 次（加 3 次互评），面板上会先写明，随时可停止；思考题 / 复盘各 1 次。费用由你选的接口按账单收取；结果多为 AI 推断，可能有错误、遗漏或误读，请以原书为准。</p>'
    + '<h3>自定义导师存在哪？本机小模型能开圆桌吗？</h3><p>自定义导师只存名字与一句侧重点，放在本机 localStorage，换设备或清数据前请留意。Windows 版与安卓版的离线小模型可以开单导师问答与苏格拉底追问；圆桌要 4–7 次较长调用、思考和复盘也要读较长的材料，建议用在线接口（界面会提示先配置或换接口）。</p>'
    + '<h3>人物小传、关系解读和「问 TA 的事」会发什么？准吗？</h3><p>都走同一个伴读接口或本机模型，默认不配置就不联网。人物小传发送人物名与别名、出场次数与章节、离线抽出的关系摘要、书中提到 TA 的最多 12 句相关原句与少量已有预读片段；关系解读发送两人之间的明确关系句、同场句与各自资料；「问 TA 的事」发送这些资料与你的问题；脉络里每章的「人物动向」只发送本章关键句、出场与关系线索、已有预读。都不发全书、不带设备标识；用本机 127.0.0.1 模型时内容不出这台设备。结果由 AI 推断，<b>可能有错误、遗漏或误读</b>，请以原书为准；缓存只存在本机，可在对应窗口重新生成。</p>'
    + '<h3>今日回顾和整书学习卡是什么？</h3><p>「今日回顾」在「伴读」面板的划线笔记区，按当天日期从你的划线、想法和标签里挑至多 8 条回看，纯离线、不发请求；「整书学习卡 Markdown」在「修改 → 导出」，把人物、关系、脉络、已缓存的小传 / 关系解读 / 人物动向、划线笔记与导师记录合成一份 Markdown 方便带走（其中 AI 生成的内容同样可能有错误、遗漏或误读）。想只看领读员的归纳，可用「导师记录」或「修改 → 导出」里的「阅读笔记 Markdown」：把全书圆桌的领读员归纳按章节汇成一本阅读笔记。</p>'
    + '<p class="sign">还有没写到的，请直接反馈；这一版先这样，按你的意见继续改。</p>',
    '<h3>Which formats are supported?</h3><p>TXT (UTF-8 / UTF-16 / GB18030 detected automatically), EPUB (text extracted in spine order and split into chapters), PDF (text layer; on-device OCR for scanned copies), MOBI / AZW / AZW3 (unencrypted, not Huff/CDIC), DOCX, HTML and plain-text Markdown. A <b>ZIP archive</b> also works as a book box: the books inside are unpacked and imported one by one, while images and system thumbnails are skipped; password-protected, ZIP64 or nested archives need to be unpacked by hand first. RAR / 7Z archives are not supported yet — you are told to unpack them first. PDF is read from its text layer first; when there is no text layer (scanned or image-only), the pages are OCR-ed on this device — the Android APK and the Windows build bundle the OCR pack (about 29 MB), so it works right after import with no download; the web build offers “Download &amp; OCR” and downloads the pack of about 29 MB once, then works offline; OCR runs locally and the PDF is never uploaded; you can stop at any time, and results may contain misread, missing or out-of-order characters that you can correct in place; PDFs that do have a text layer skip OCR as before; KF8-only AZW3 or Huff/CDIC MOBI should be converted to EPUB with Calibre (free) first; DRM-protected files cannot be read. Images and complex layout inside EPUB are not restored yet; “Export EPUB” builds a fresh EPUB (revised) from the current text — TXT books can be exported as EPUB too — and never touches your original file.</p>'
    + '<h3>How are books shelved when I import a folder?</h3><p>“Import folder” on the top bar (or at the top of the “More” menu on narrow windows), “Shelf → Import folder”, or dragging a folder into the window (on the web, Windows and Android builds the system folder picker lets you choose one) walks that folder and all its subfolders: each <b>top-level subfolder</b> becomes a shelf of the same name (an existing shelf with that name is reused), and books in deeper subfolders join that shelf; if the picked folder holds books directly (no subfolder), a shelf named after that folder is made; books inside ZIP archives stay in “All”. Hidden files and system folders such as __MACOSX or node_modules are skipped; you are told how many unsupported files were skipped.</p>'
    + '<h3>How do I highlight a sentence or add a note?</h3><p>Two ways: ① <b>Tap a sentence</b> in the text: in paged mode tap the middle of the screen (the sides still turn pages; a dotted companion term never turns the page — tapping one only opens its gloss, and tapping anywhere outside closes it together with the sentence card); in scroll mode just tap the sentence — a sentence card rises from the bottom; tap one of the four colour dots to highlight, “Add note” to write, “Copy” to copy, or “Whole para” to select the paragraph. ② <b>Select freely</b>: drag to select any word, sentence or whole paragraph (across paragraphs too) and a small bar floats up — tap a colour dot to highlight, or add a note, read aloud, copy or ask the companion (on touch: long-press to select in scroll mode; in paged mode tap a sentence, press “Whole para” on the sentence card, then pick a colour). Right-clicking selected text also offers the four colours, note and reading aloud. On a phone, tap the left / right side to turn pages or swipe. Highlights can be recoloured or removed, and a sentence can be bookmarked; notes take quick tags (foreshadow / character / question / quote / context) and can be edited later. The lower half of the “Companion” panel lists every highlight and note — filter by colour, notes only, or search by keyword — with “Jump” back to the sentence and “Edit” to change the note.</p>'
    + '<h3>What is a companion pre-read? Can it be wrong?</h3><p>The companion uses the OpenAI-compatible endpoint <b>you</b> entered to pre-read a chapter before you read it: a short guide, hard words (official titles, places, forms of address, allusions) with glosses, margin notes (background, echoes, who is who) and a one-line summary to carry into the next chapter. It is AI-generated and <b>may be wrong, incomplete or misleading</b> — hints only; trust the text and reliable references. Each call sends only that chapter’s text (trimmed if very long) and the previous summary; “Explain this sentence” sends only that sentence with a little context.</p>'
    + '<h3>Does the companion cost money?</h3><p>The app is free and bundles no key; pre-reading and explanations run on your own endpoint account and are billed by that provider. The panel shows a rough input estimate (“1 character ≈ 1 token”) for the chapters left; the provider’s bill is the source of truth. You can pause at any time, pre-read just this chapter or the next five, and “Clear packs” removes only companion packs — highlights and the text stay.</p>'
    + '<h3>How do I run it fully offline with a local model?</h3><p>The Windows desktop (EXE) and Android builds are the easiest: the installer carries no model but ships the runner (llama.cpp). Open “More → Companion &amp; AI settings” and press “Download &amp; use” under “Offline companion · one-click download in the app” — pick one of three tiers: the stronger Qwen3.5-2B Q4_K_M (about 1.28 GB, 1,280,835,840 bytes, 4 GB RAM+, non-thinking by default), the main Qwen2.5-1.5B-Instruct Q4_K_M (about 0.99 GB, 986,048,768 bytes, 3 GB RAM+) and the smallest Qwen3-0.6B Q4_K_M (about 0.40 GB, 396,705,472 bytes, short words and sentences only; thinking is turned off automatically). The model downloads once into the models folder of Emendleaf’s data directory (app-private storage on Android); then the app starts a local 127.0.0.1 server and fills in the endpoint and model name — no Ollama, no key, and book text never leaves this device. Not downloading anything still leaves reading fully usable; the companion stays off by default. The web build has no runner: install Ollama or LM Studio and download a model yourself, then use “Fill Ollama URL” / “Fill LM Studio URL” and “Detect local models”. The local server must allow CORS: set OLLAMA_ORIGINS=* before starting Ollama, or turn on CORS in LM Studio’s Server tab. A small local model is limited — explanations and characters may be wrong, incomplete or misleading.</p>'
    + '<h3>What is in the offline mini dictionary?</h3><p>About 170 built-in entries: official titles (governor, inspector, 尚书令, 中郎将…), institutions (recommendation system, nine-rank system, military colonies…), regions (Guanzhong, Jiangdong, Jingzhou, Luoyang…), peoples and objects — all offline. The sentence card recognises entries in a sentence and shows “dict” chips. If a word is missing, tap “Ask companion” to have the AI explain it in context.</p>'
    + '<h3>How are characters recognised?</h3><p>Fully offline: common Chinese surnames plus a count of names appearing in front of speech / action cues, along with patterns such as “named …” and “A is B’s …”; aliases come from “nicknamed …” and “everyone calls him …”. No large language model, no network; misreads and misses happen — merge a split character in its card, “ignore” words that are not names, or unify a name with “Edit”. Large books (millions of characters, over a thousand chapters) are organised in the background in slices so the interface stays responsive, then a notice tells you how many characters were found.</p>'
    + '<h3>Why does the map show only 30 people? What if the cast is too big to see?</h3><p>Big books have hundreds of characters and drawing them all makes a tangle. “Network” (the default) draws the top 30 core characters (by mentions and relations) in rings radiating from the centre character — the closer the ring, the more direct the link, same colour = one relation circle, unconnected characters gathered in a dashed box below; co-mention dashes are off unless you tick “Show co-mention guesses (dashed)”. Switch “Show” above to “with relations” or “all”. “Groups” clusters relation circles and puts unconnected characters under “Others”. “Tree” spreads level by level from the focus character. “Focus” draws the current focus character and their direct relations, up to 6 people per sheet — page with Prev / Next above when there are more. All four zoom with pinch or wheel and pan by dragging, and the ＋ / － / ⤢ buttons below the map on the right zoom in, zoom out and reset the view. Each character card still has the full chapter strip and relation evidence. To keep a copy: “Export PNG” under the map (2× crisp, light paper, title, legend and footnote included) or “Export SVG” (scalable, printable).</p>'
    + '<h3>How reliable are the relations?</h3><p>By default, explicit relations are only taken from sentences shaped like “A is B’s …” or “A’s … is B”, and each one comes with its original sentence — click it to jump back to the text. <b>Dashed</b> lines in the map are only co-mention guesses (often in the same sentence) and do not mean a real relation. If the map feels sparse or wrong, press “✦ Refine relations with the model” above the map (1.3): your companion endpoint or local model reads the text chapter by chapter to add characters and relations, and every relation must come with a sentence that appears word for word in the text, otherwise it is dropped. Results are marked “model” and can be removed one by one; you can also add characters, aliases and relations by hand (1.3); every relation can be edited or removed and aliases on a character card can be changed or removed (1.5.1). A model can still misread or miss things — for anything that matters, trust the text itself.</p>'
    + '<h3>What is an “alias”? How is it different from “Add a character”?</h3><p><b>An alias is another name for the same character</b> (a pet name, nickname, short form or honorific). It is not a new character and not a “custom character” from “Add a character”: once “小雾” is an alias of 沈晚, tapping either name in the text opens 沈晚’s card, and People and the map still list 沈晚 only once. “Add a character” is for <b>adding someone the offline rule missed</b> (you can fill in their aliases there too); right-click “Mark as a character or alias” → “Merge into the chosen character” is for folding a wrongly split name back into the right person. To change aliases: tap an alias chip on the character card or “Edit aliases”, edit the lines, tap × to remove one, “Add alias” for a new one, then “Save aliases”; a removed alias is not brought back by the offline rules or the model (1.5.1).</p>'
    + '<h3>How is the “Story” outline made?</h3><p>Per chapter it lists who appears, the explicit relations first stated there, and up to 3 key lines picked from the text — all excerpted by offline rules. It is <b>not a full summary</b>, will miss things, and is no substitute for the text; click any line to jump back and check it. A heat strip at the top shows where the top 8 characters appear across the book (click to jump to that chapter), and the list below shows 20 chapters before and after the current one.</p>'
    + '<h3>How do custom shelves work?</h3><p>Press “Shelf” on the top bar → “New shelf” and name it; in “All”, press a book’s “Shelves” button to put it on one or more shelves. With a shelf selected you can rename it, clear it, delete it (labels only — books stay), remove books from it, search by title / author / highlights and notes, and sort by recently read, recently added, title or size. “Select” ticks several books at once to add them to shelves or delete them; “Title / author” edits what the shelf shows (not the text); every book has a cover thumbnail (an EPUB cover image is read and shrunk automatically).</p>'
    + '<h3>Will it damage my book?</h3><p>No: edits go to the copy on this device, never back to your file. The text as imported is kept automatically before your first change (download it from “Edit” or “More”, or restore it in one click).</p>'
    + '<h3>Where is my data stored?</h3><p>IndexedDB (shelf, text, edits, model cache, highlights, bookmarks, companion packs, explanation cache) and localStorage (settings, progress, custom shelves, AI endpoint settings). Clearing browser or app data removes them too — export what you need before switching devices.</p>'
    + '<h3>Themes and languages?</h3><p>On the top bar, ◐ picks the 8 colour schemes directly — light: Paper, Sepia, Green, Mist, Rose; dark: Night, Ink, Dusk — plus “Follow system light / dark”, which switches between the light and dark theme you used last; the language button shows what it switches to — “EN” in the Chinese interface, “中文” in English (tap to switch; bilingual — Chinese with English alongside — stays under “Layout → Language”); “Script” can show the text and titles in traditional characters temporarily (display only — the text, highlight positions and exports stay untouched). There are also first-line indent, justified text and tap zones (standard / edges / no tap-turn). The home screen also switches light / dark, scroll / paged and language directly. Auto-read lives on the bottom-bar ▶ button or “Layout → Auto-read”: 10 speeds, timed page turns in paged mode and smooth scrolling in scroll mode; turning a page or tapping a sentence pauses it. On Android the volume keys can turn pages.</p>'
    + '<h3>Does reading aloud need the internet? How do I use it?</h3><p>No. Press “▶ Read” on the bottom bar (or <span class="kbd">R</span>) and it reads sentence by sentence from the first paragraph on the page; the current paragraph is highlighted and pages turn / the view scrolls by itself. Press again to pause, “Resume” to continue, “■” to stop. Speed (slow / medium / fast) and the voice are chosen in <b>Read-aloud settings</b> — the small gear next to “▶ Read” on the bottom bar (also under “More → Read-aloud settings” or the right-click menu). By default it uses the <b>system voices</b>, offline (which voices exist depends on what is installed). The Windows desktop and Android builds can also download voice packs under “Voice packs” in Read-aloud settings (on demand; three packs to pick from) and switch to <b>character voices</b> — with a multi-voice pack, narration and dialogue use different voices (see the next entry). It moves on to the next chapter at a chapter end and stops at the end of the book. If it says the system stopped speech or stays silent, check that a speech voice is installed (Windows: Settings → Time &amp; language → Speech), or switch the voice source back to system voices.</p>'
    + '<h3>How do I upgrade to the latest version?</h3><p>Open “More → About Emendleaf” and press <b>“Check for updates”</b>. When a newer version exists it offers the package for this device (Android APK / Windows EXE / single-file HTML); pressing download opens your system browser, then install over the old copy or replace the old file — your shelf, settings, highlights, notes and progress stay. The app is offline by default: it goes online only for a manual update check, a local companion model download (Windows and Android builds) or a voice pack download (Windows and Android builds), an OCR pack download when you press “Download &amp; OCR” for a scanned PDF in the web build (the Android APK and the Windows build bundle it), or an AI action you press. “Lanlan’s software collection” opens the full catalogue with the latest versions.</p>'
    + '<h3>Do the AI features need the internet? Are they safe?</h3><p>AI rewrite, companion pre-read, explain, ask a word, explain character and follow-up are all <b>off by default</b> and <b>carry no key</b>: use your own OpenAI-compatible endpoint (enter URL, model and key in “More → Companion &amp; AI settings”; the key stays on this device and is never written into exports), or the offline companion model downloaded inside the Windows or Android build. Only when you press the button is that small piece (the paragraph / the chapter / the sentence or character-related quotes plus your question) sent out — never the whole book, no device identifiers; with a local 127.0.0.1 model (the in-app offline companion, or Ollama / LM Studio that you installed) nothing leaves this device. Configure nothing, press nothing — no request at all; “Download &amp; use” only fetches the model file itself from hf-mirror / Hugging Face, never your books, and sends no device identifiers. AI output is a hint; you decide how to use it.</p>'
    + '<h3>What are character voices? Do I need to download them?</h3><p>Character voices give reading aloud a better-sounding, “several people reading” feel. There are three half-built-in voice packs, downloaded on demand from <b>Read-aloud settings</b> (the gear next to “▶ Read” on the bottom bar; one pack active at a time), and every pack reads both Chinese and English: <b>Hi-fi · 24 kHz</b> (309.0 MB, 24 kHz, narrator + 12 character voices, the uncompressed model; about 388 MB unpacked), <b>Warm · 44 kHz</b> (164.5 MB, 44.1 kHz single soft female voice; about 191 MB unpacked), <b>Natural · 16 kHz</b> (122.0 MB, 16 kHz single voice for Chinese and English, the fastest; about 143 MB unpacked). All three together are about 596 MB (595,545,083 bytes; “Clear · 24 kHz” was withdrawn over quantization noise and is no longer offered) on the GitHub release; downloads are resumable and sha256-checked and unpack into the voices folder of Emendleaf’s data directory (app-private storage on Android); available in the Windows desktop and Android builds (the web build uses the browser’s system voices). With a multi-voice pack, narration uses the narrator voice and quoted dialogue is assigned per speaker from names and cues such as “said / asked / answered…”; within a book each character keeps one voice and voices are not reused (up to 12), and sentences without a clear speaker use the narrator. A misread speaker gets the wrong voice, and a voice’s gender, age or tone may not match the character — it is a reading effect only; trust the text. Voices are synthesised on this device on CPU sentence by sentence (slower than system voices), offline, nothing uploaded; “Turn off” only goes back to system voices, and the pack stays on this device until you delete it.</p>'
    + '<h3>Where does chatting with a character come from? Is it accurate?</h3><p>Press “Chat with them” on a character card and the companion answers in the character’s voice, using the endpoint you entered in “AI settings” or the offline companion model downloaded in the Windows or Android build (if neither is set, you are asked to configure one first). Each message sends only: the role instruction, the character’s name and aliases, the relation notes drawn offline, up to 10 sentences from the book that mention them, and the last 14 chat messages — never the whole book, no device identifiers, and with a local 127.0.0.1 model nothing leaves this device. Chats stay on this device per book and character, the last 40 messages are kept, and you can clear them at any time. <b>This is AI role-play: it may drift from the character in the text and may be wrong, incomplete or misleading.</b> It is not the original work — trust the book.</p>'
    + '<h3>What is the mentor circle? How does it differ from “Chat with them”?</h3><p>Added in 0.18–0.20, the mentor circle gives you three <b>modern subject mentors</b> — History, Literature and Science (plus your own custom mentor) — to read the sentence, passage or chapter in front of you; they are subject lenses, not characters in the book and not celebrity role-play. “Chat with them” instead talks in a character’s voice. Open it from “Mentor” on the sentence card, the selection bar or the right-click menu, or the “Mentor circle” card at the top of the “Companion” panel — Ask a mentor, Roundtable, Socratic, Chapter questions, Book review and Records.</p>'
    + '<h3>Does the mentor circle send the whole book? How many calls does it cost?</h3><p>Never the whole book: Ask a mentor sends the chosen passage, up to 12 related sentences found offline, existing pre-read material and your question; the roundtable also sends the three mentors’ own views; chapter questions send an excerpt of that chapter and its pre-read material; the post-reading review sends only the title, author, chapter list, main characters and existing pre-read summaries — no full text; Socratic turns carry the earlier dialogue. No device identifiers; with the in-app offline model nothing leaves this device. Calls: 1 for a single mentor; the roundtable 4 (3 views + 1 summary) without peer review or 7 with it (3 reviews), stated up front on the panel, and you can stop any time; questions and review are 1 call each. Your provider bills you; output is AI inference and may be wrong, incomplete or misleading — trust the book.</p>'
    + '<h3>Where are custom mentors stored? Can the local model run the roundtable?</h3><p>A custom mentor keeps only a name and one line of focus in this device’s localStorage; mind that before switching devices or clearing data. The Windows and Android offline small model handles single-mentor Q&amp;A and Socratic turns; the roundtable needs 4–7 longer calls, and questions and review read longer material, so an online endpoint is recommended (the dialog tells you when to configure or switch).</p>'
    + '<h3>What do the character portrait, relation reading and “Ask about them” send? Are they accurate?</h3><p>All use the same companion endpoint or local model; with nothing configured, nothing goes online. A portrait sends the name and aliases, chapter mentions, offline relation notes, up to 12 related sentences from the book and a little existing pre-read; a relation reading sends the explicit relation sentences between the two, co-mention sentences and each character’s notes; “Ask about them” sends those notes and your question; a chapter’s “movements” note sends only that chapter’s key lines, cast and relation clues and its pre-read. Never the whole book, no device identifiers; with a 127.0.0.1 model nothing leaves this device. Output is AI inference and <b>may be wrong, incomplete or misleading</b> — trust the book; cached results stay on this device and can be regenerated in the same dialog.</p>'
    + '<h3>What are Today’s review and the study pack?</h3><p>“Today’s review” sits in the highlights area of the “Companion” panel and picks up to 8 of your highlights, notes and tags for the day — fully offline, no request. “Study pack (Markdown)” under “Edit → Export” gathers characters, relations, the story outline, cached portraits / relation readings / chapter movements, highlights and mentor records into one Markdown file to take away (AI-generated parts may likewise be wrong, incomplete or misleading). To keep just the lead reader’s summaries, use “Compile reading notes” under “Mentor records” or “Reading notes (Markdown)” under “Edit → Export”: the book’s roundtable lead-reader summaries gathered by chapter into one reading note.</p>'
    + '<p class="sign">Anything not covered here? Just ask — this is 1.1 — and it keeps improving with your feedback.</p>'
  ] },
  disclaimer: { title: ['免责声明', 'Disclaimer'], html: [
    '<p>本软件为本地电子书阅读与辅助整理工具（1.1），不是任何阅读平台或作品的官方产品，与任何第三方品牌无关联；不从任何阅读平台抓取数据。</p>'
    + '<p>人物识别、关系抽取与同场推测默认由离线规则自动生成（「用模型修正关系」的结果由 AI 抽取并核对原句，手动添加的由你自行填写），<b>可能存在错误、遗漏或误读</b>；伴读预读、解释、问词、追问、和人物对话、导师团（问导师、导师圆桌与领读员归纳、章节思考题、读后复盘、苏格拉底式追问）、人物小传 / 关系解读 / 人物追问 / 章节人物动向 / 用模型修正关系与 AI 改稿由你自行配置的第三方 AI 接口或本机小模型生成，<b>同样可能有错误、遗漏或误读</b>，其中和人物对话是 AI 扮演，可能偏离原文里的人物；导师团的三位导师是学科视角的 AI，不是书中人物，也不是名人扮演，它们之间的分歧与领读员的归纳只是 AI 推断。角色声线由本机语音合成模型生成，可能读错多音字或断句不当，声线如何分配、听起来像谁仅供参考。这些内容仅作为阅读时的辅助线索，不构成对原作的权威解读；修改、导出前请自行核对并保留原始文件。</p>'
    + '<p>PDF / MOBI / AZW3 / DOCX / HTML 等格式的解析为尽力而为：扫描版 PDF 可选用本机 OCR 识别（OCR 组件是开源项目 pdfjs-dist 与 tesseract.js：安卓 APK 与 Windows 版已内置；网页版首次使用前从 npm 公共 CDN 下载，只下组件本身），识别结果<b>可能有错字、漏字或串行</b>；加密或特殊压缩的文件可能读不出；解析结果可能缺字、漏段或断行不准，请以原始文件为准。简繁转换只用于显示，按单字映射，可能存在一词多字选错的情况。</p>'
    + '<p>软件不下载、不分发版权内容；导入的书籍内容由使用者自行提供，请支持正版、遵守当地法律法规。AI 功能的费用、可用性与数据处理规则由你选择的接口提供方决定，与本软件作者无关。</p>'
    + '<p>软件按「现状」提供（MIT 许可），作者不对使用后果承担责任。使用即表示理解以上说明。</p>'
    + '<p>本软件以 MIT 许可开源，版权与署名：© 2026 永远的兰兰（Lanlan Eternal）。再分发或改编时请保留版权声明、许可声明与作者署名。</p>'
    + '<p class="sign">© 永远的兰兰（Lanlan Eternal）</p>',
    '<p>This software is a local e-book reader and study aid (1.1). It is not an official product of any reading platform or work, is not affiliated with any third-party brand, and does not scrape data from any reading platform.</p>'
    + '<p>Character recognition, relation extraction and co-mention guesses are produced automatically by offline rules by default (“Refine relations with the model” results are extracted by an AI with each quote checked against the text, and manual ones are entered by you) and <b>may be wrong, incomplete or misleading</b>; companion pre-reads, explanations, word glosses, follow-ups, character chat, the mentor circle (asking a mentor, the mentor roundtable and the lead reader’s summary, chapter questions, the post-reading review and Socratic follow-ups), character portraits, relation readings, questions about a character, chapter movements, refining relations with the model and AI rewrite are generated by the third-party AI endpoint you configure yourself or by a local model and <b>may likewise be wrong, incomplete or misleading</b> — character chat is AI role-play and may drift from the character in the text; the three mentors are subject-lens AIs, not characters in the book and not celebrity role-play, and their disagreements and the lead reader’s summary are AI inference only. Character voices are produced by an on-device speech synthesis model; voice assignment and how a voice sounds are a reading effect only. All of it is a reading hint only and not an authoritative reading of the work; check and keep your original files before editing or exporting.</p>'
    + '<p>Parsing of PDF / MOBI / AZW3 / DOCX / HTML and other formats is best-effort: scanned PDFs can optionally be recognised with on-device OCR (the OCR pack comes from the open-source pdfjs-dist and tesseract.js projects: the Android APK and the Windows build bundle it, while the web build downloads it once from public npm CDNs before first use — components only), and OCR results <b>may contain misread, missing or out-of-order characters</b>; encrypted or unusually compressed files may not be readable; extracted text may miss characters, paragraphs or line breaks, so trust the original file. The traditional-character display is a per-character mapping for reading only and may pick a wrong variant for some words.</p>'
    + '<p>The software does not download or distribute copyrighted content; the books you import are supplied by you. Please support lawful, licensed copies and follow the laws of your jurisdiction. Cost, availability and data handling of the AI features are governed by the provider you chose and are not the software author’s responsibility.</p>'
    + '<p>The software is provided “as is” (MIT licence) without warranty of any kind; the author accepts no liability for consequences of use. Using it means you understand the above.</p>'
    + '<p>Released under the MIT License, © 2026 永远的兰兰 (Lanlan Eternal). When redistributing or adapting it, keep the copyright notice, the licence notice and the author credit.</p>'
    + '<p class="sign">© 永远的兰兰 (Lanlan Eternal)</p>'
  ] },
  open: { title: ['开源与许可', 'Open source & licence'], html: [
    '<h3>许可证</h3>'
    + '<p><b>Emendleaf</b> 以 <b>MIT 许可证</b>发布，版权归 <b>© 2026 永远的兰兰（Lanlan Eternal）</b>所有。<b>永久免费</b>，不设付费版本，也没有「高级版」「会员版」。</p>'
    + '<p>MIT 许可允许任何人免费使用、复制、修改、合并、发布、分发、再授权及销售本软件及其副本，<b>唯一的强制义务是保留版权声明与本许可声明</b>。你可以自由使用、修改、再发布（含商用），但不能把「© 2026 永远的兰兰（Lanlan Eternal）」以及界面「关于」页里的作者署名抹掉或换成自己的；修改版可以署上你自己的名字，同时必须保留原作者署名。</p>'
    + '<h3>署名保留（重要）</h3>'
    + '<p><b>署名：</b>© 2026 永远的兰兰（Lanlan Eternal）· 软件名 Emendleaf。再分发、转载、打包或二次开发时，请保留 <code>LICENSE</code> 文件与界面里的作者署名——这是 MIT 许可的义务，不是可选项。若作二次开发，建议在 README 或关于页留一行「基于 Emendleaf © 2026 永远的兰兰（Lanlan Eternal）」。</p>'
    + '<h3>MIT 许可全文</h3>'
    + '<pre class="lic-box">' + escHtml(MIT_LIC_TXT) + '</pre>'
    + '<p class="muted">完整文本也随发行包以 <code>LICENSE</code> 文件提供（英文标准全文，一字不改），README 里同放一份。注意：<code>LICENSE</code> 保持纯英文标准 MIT 全文，便于托管平台自动识别许可类型。</p>'
    + '<h3>第三方组件</h3><ul>'
    + '<li><code>.NET Framework</code> / Windows Forms 与 <code>Microsoft Edge WebView2</code> —— Windows 桌面版用 Windows 自带的系统组件渲染界面；WebView2 随系统提供，本项目不修改、不随包再分发。</li>'
    + '<li><code>pythonnet</code>（MIT）—— 仅 Windows 桌面壳用于调用 WebView2 的互操作 DLL。</li>'
    + '<li><code>PyInstaller</code>（GPL-2.0 附 bootloader 例外条款）—— 只用于把打包脚本打成单文件 exe，不影响本项目的 MIT 授权。</li>'
    + '<li>简繁字对照表参考 OpenCC 的 STCharacters 字表整理（Apache-2.0），只取「简→繁」单字首选对应，内嵌为纯数据。</li>'
    + '<li>扫描版 PDF 的本机 OCR 用到 <code>pdfjs-dist</code>（Mozilla，Apache-2.0）、<code>tesseract.js</code> 与 <code>tesseract.js-core</code>（Apache-2.0）以及 Tesseract 语言数据 <code>tessdata</code>（Apache-2.0，简体中文标准精度 <code>chi_sim</code> 与英文 <code>eng</code>）——均未修改；安卓 APK 与 Windows 版已内置，网页版按需下载，许可与署名见项目 NOTICE。</li>'
    + '<li>页面、样式、人物与关系分析规则、ZIP / EPUB / PDF / MOBI / DOCX 解析、故事脉络摘录、自定义书架、划线批注、内置离线小词典（约 170 条，原创编写）、伴读与导师团提示词、离线证据检索与打包自检脚本均为原创实现，同样以 MIT 授权。</li>'
    + '<li>AI 功能不捆绑任何密钥：可以用使用者自备的 OpenAI 兼容接口，或 Windows 版 / 安卓版软件内下载的本地小模型；安装包不含模型文件。离线伴读运行组件 <code>llama.cpp</code>（MIT 许可）随 Windows 版与安卓版提供，其许可与署名见项目 NOTICE。</li>'
    + '<li>角色声线的语音引擎 <code>sherpa-onnx</code>（Apache-2.0）与其推理运行时 <code>onnxruntime</code>（MIT）随 Windows 版与安卓 APK 提供，未修改；版权归各自上游作者，许可全文见各自仓库。</li>'
    + '<li>声线包（按需下载，不随安装包附带）的模型来源与许可（「清朗 · 24 kHz」因 int8 量化底噪已撤下，不再提供）：<b>高保真 · 24 kHz</b> 用 Kokoro v1.1-zh（<code>hexgrad/Kokoro-82M-v1.1-zh</code>，Apache-2.0；中文训练数据由 LongMaoData 授权；逐说话人权重只保留 13 个、其余置零，模型文件未改）；<b>温润 · 44 kHz</b> 用 MeloTTS 中英模型（<code>myshell-ai/MeloTTS</code>，MIT，sherpa-onnx 转换版）；<b>自然 · 16 kHz</b> 用 Matcha-TTS 中英模型（<code>matcha-icefall-zh-en</code>，来自 ModelScope 的 <code>matcha_tts_zh_en_20251010</code>；icefall / sherpa-onnx，Apache-2.0；声码器 <code>vocos-16khz-univ</code>，英文发音词典与英文文本正则 <code>english_tn.fst</code> 来自 sherpa-onnx 的 “tts-models” 发布，Apache-2.0）。各包的许可原文随包放在 voices 文件夹里；这里只把它们当作可选声线数据在本机合成语音，不用作训练，也不代表原作者认可本软件；如权利人提出异议，会撤下或更换相应声线包。</li>'
    + '</ul>'
    + '<p class="sign">© 2026 永远的兰兰（Lanlan Eternal）</p>',
    '<h3>Licence</h3>'
    + '<p><b>Emendleaf</b> is released under the <b>MIT License</b>, © 2026 永远的兰兰 (Lanlan Eternal). Free of charge, with no paid tier and no “pro” edition.</p>'
    + '<p>The MIT License lets anyone use, copy, modify, merge, publish, distribute, sublicense and sell the software and its copies, on one mandatory condition: <b>keep the copyright notice and this licence notice</b>. You may use, change and redistribute it freely (commercial use included), but you may not remove or replace the attribution “© 2026 永远的兰兰 (Lanlan Eternal)” or the author credit on the About page. A modified version may carry your own name, but must also keep the original author’s notice.</p>'
    + '<h3>Attribution must be kept (important)</h3>'
    + '<p><b>Credit:</b> © 2026 永远的兰兰 (Lanlan Eternal) · Emendleaf. When you redistribute, repost, repackage or build on it, keep the <code>LICENSE</code> file and the author credit in the interface — this is a condition of the MIT License, not a request. If you build on it, a line such as “Based on Emendleaf © 2026 永远的兰兰 (Lanlan Eternal)” in your README or About page is appreciated.</p>'
    + '<h3>MIT License (full text)</h3>'
    + '<pre class="lic-box">' + escHtml(MIT_LIC_TXT) + '</pre>'
    + '<p class="muted">The same full text ships with the release as the <code>LICENSE</code> file and appears in the README. <code>LICENSE</code> stays plain ASCII MIT so hosting platforms recognise the licence automatically.</p>'
    + '<h3>Third-party components</h3><ul>'
    + '<li><code>.NET Framework</code> / Windows Forms and <code>Microsoft Edge WebView2</code> — the Windows desktop build renders the page with components that come with Windows; WebView2 is not modified or redistributed here.</li>'
    + '<li><code>pythonnet</code> (MIT) — only the Windows host uses it to call the WebView2 interop DLLs.</li>'
    + '<li><code>PyInstaller</code> (GPL-2.0 with bootloader exception) — build tool only; it does not affect the MIT licence of this project.</li>'
    + '<li>The simplified/traditional character table is derived from OpenCC’s STCharacters list (Apache-2.0), taking only the first traditional counterpart per character, embedded as plain data.</li>'
    + '<li>On-device OCR of scanned PDFs uses <code>pdfjs-dist</code> (Mozilla, Apache-2.0), <code>tesseract.js</code> and <code>tesseract.js-core</code> (Apache-2.0) and Tesseract language data <code>tessdata</code> (Apache-2.0; Simplified Chinese standard accuracy <code>chi_sim</code> and English <code>eng</code>) — unmodified; bundled in the Android APK and the Windows build, and downloaded on demand in the web build; see NOTICE for licence and credit.</li>'
    + '<li>The page, styles, character and relation rules, ZIP / EPUB / PDF / MOBI / DOCX parsing, story-outline extraction, custom shelves, highlights and notes, the built-in offline mini dictionary (about 170 original entries), companion and mentor-circle prompts, offline evidence search, build and self-check scripts are original work, also MIT-licensed.</li>'
    + '<li>AI features bundle no key: use your own OpenAI-compatible endpoint, or a local model downloaded inside the Windows or Android build; the installer contains no model file. The offline companion runner <code>llama.cpp</code> (MIT licence) ships with the Windows and Android builds; see NOTICE for its licence and credit.</li>'
    + '<li>The voice engine <code>sherpa-onnx</code> (Apache-2.0) and its inference runtime <code>onnxruntime</code> (MIT) ship with the Windows build, unmodified; copyright belongs to their respective authors — see their repositories for the full licence texts.</li>'
    + '<li>Voice packs (downloaded on demand, not bundled in the installer) — sources and licences (“Clear · 24 kHz” was withdrawn over quantization noise and is no longer offered): <b>Hi-fi · 24 kHz</b> use Kokoro v1.1-zh (<code>hexgrad/Kokoro-82M-v1.1-zh</code>, Apache-2.0; Chinese training data licensed from LongMaoData; per-speaker weights trimmed to 13 voices with the rest zeroed, model files unchanged); <b>Warm · 44 kHz</b> uses the MeloTTS Chinese-English model (<code>myshell-ai/MeloTTS</code>, MIT, converted for sherpa-onnx); <b>Natural · 16 kHz</b> uses the Matcha-TTS Chinese-English model (<code>matcha-icefall-zh-en</code>, from <code>matcha_tts_zh_en_20251010</code> on ModelScope; icefall / sherpa-onnx, Apache-2.0; vocoder <code>vocos-16khz-univ</code>; English lexicon and <code>english_tn.fst</code> from the sherpa-onnx “tts-models” release, Apache-2.0). The licence text of each pack travels with it in the voices folder; the models are used only as optional voice data for on-device speech synthesis, not for training, and inclusion does not imply endorsement; if a rights holder objects, the pack will be withdrawn or replaced.</li>'
    + '</ul>'
    + '<p class="sign">© 2026 永远的兰兰 (Lanlan Eternal)</p>'
  ] },
  about: { title: ['关于 Emendleaf', 'About Emendleaf'], html: [
    '<p><b>Emendleaf</b>（emend 校订 + leaf 书页）是一个本地阅读器（以 AI 伴读为辅）：排版够舒服，书架能一次导入整个文件夹、有封面、能改书名、能批量管理、能跨书搜划线和想法；点一句话就能划线、写想法，或让伴读解释、追问、查词；伴读还能按章预读，先告诉你这一章讲什么、有哪些生词典故；人物卡、关系图与脉络帮你随时看清“谁是谁”；也能就地把错字改掉；扫描版 PDF 可用本机 OCR 识别成文字；Windows 版与安卓版还能在「朗读设置」里按需下载半内置的<b>声线包</b>（多角色朗读或单人好声线，24 kHz / 44 kHz / 16 kHz，三个包任选），并在人物卡上和书中人物对话；以及 0.18–0.20 的<b>导师团</b>——历史 / 文学 / 科学三位现代学科导师（可自定义）、导师圆桌与领读员归纳、章节思考题、读后复盘与苏格拉底式追问，陪你逐句、逐章把书读进去。</p>'
    + '<h3>版本</h3><p>v1.5.1 · 单文件 HTML（约 1179 KB）· Windows 桌面版（约 85 MB）· 安卓 APK（约 52 MB）· 平时离线 · 中文 / English / 中英双语</p>'
    + '<h3>体积目标</h3><p>单文件 HTML、Windows 桌面版与安卓 APK 都尽量比同类商业阅读器小：不内置浏览器内核，不捆绑任何密钥；安装包<b>不含模型、声线包</b>：离线伴读的运行组件（llama.cpp；Windows 约 33 MB 的 DLL，安卓为 arm64 原生库、约 30.6 MB）与声线包的语音引擎（sherpa-onnx；Windows 约 28 MB，安卓为 arm64 原生库、约 37 MB）都随 Windows 版与安卓 APK 提供；模型（三档：约 1.28 GB / 0.99 GB / 0.40 GB）与声线包（三个包合计约 596 MB，单个 122–309 MB，任选）都在软件里按需下载；扫描版 PDF 的本机 OCR 组件（约 29 MB）在安卓 APK 与 Windows 版里内置，所以 APK 约 52 MB、Windows 版约 85 MB；网页版不含 OCR 组件、第一次识别扫描版时按需下载；只做阅读与辅助整理。</p>'
    + '<h3>这一版新增</h3><p>1.5.1 照反馈把<b>人物编辑</b>做顺了：① 「<b>别名</b>」不是新建人物，也不是单独添加的「自定义人物」，而是同一个人的其他称呼（小名、绰号、简称…）——正文里出现这些称呼，点它弹出的还是同一个人的卡片。人物卡里点别名小片或「编辑别名」，可以一行行改字、点右边的 × 删掉某个别名、再「＋ 添加别名」加新的；删掉的别名不会被离线规则或模型再认回来（以前只能加，不能改、不能删）。② 每条关系都多了「<b>编辑</b>」（人物卡和关系图上点人物或连线都能看到），能改两个人、关系词和原文依据，不用删掉重加；改过的关系来源标为「手动」。③ 正文右键「标为人名 / 别名」里的「并入已有人物」，和人物卡底部「把 TA 并入所选人物」，都改成了打字搜索框：打一个字就列出候选人，点候选选中再确认，人多了不用在下拉框里翻。</p><p>1.5.0 重做了<b>人物关系图</b>：不再是满屏一样的圆圈，而是按书里人物关系示意图的样子来画——默认是「<b>全景图</b>」，以中心人物为圆心、按关系远近把人物一圈圈向外排开：同一关系圈同色，大卡是中心人物、中卡是主要人物、小标签是其他人物，没连进关系网的人物收在下方虚线框，同场推测虚线默认关闭、勾选后才画；按从左到右的顺序还有「<b>分组图</b>」把同一关系圈的人框在一起，没有关系的并入「其他人物」；「<b>树状图</b>」以中心人物为根逐层展开（子辈排在父辈下方，连线走左侧竖轨、不穿过卡片；没连进主干的人物收在下方虚线框）；「<b>中心图</b>」把当前中心人物画成大卡片（带首字头像和出现次数），主要人物是中卡，其余是小标签，连线按关系类别着色（亲属 / 感情 / 师友 / 对立 / 其他），关系词从中心人物这一侧读，每张最多 6 人、人多自动分成多张，用「上一张 / 下一张」翻页。四种图都能双指捏合 / 滚轮缩放、拖动平移，画布下方右侧有 ＋ / － / 回到合适大小（⤢），图下有图例和读法。做好的人物关系图可以<b>导出为 PNG 图片</b>（2 倍高清、浅色纸底，含标题、图例与脚注）或 <b>SVG 矢量图</b>（可放大打印）；人物小传单篇和全部都能导出 Markdown，还没写的小传也能导出这位人物的离线资料（关系与原句）。电脑版顶栏直接加了「导入文件夹」按钮（窄窗口时在「更多」菜单顶部，菜单里另有「导入文件」），不必先回欢迎屏。安卓版：书架「导入文件夹」现在真的能用了——用系统文件夹选择器选一个文件夹，应用逐层读出里面的书（TXT / EPUB / PDF / MOBI / AZW3 / DOCX / HTML），每个一级子文件夹照样建成同名书架，选的文件夹根下直接放书时用这个文件夹名建成一个书架；正在读书时按手机返回键，会先存好进度回到主页并打开书架，再按一次才退出应用。</p><p>1.4.1 重做了<b>添加关系</b>：人物一、人物二改成可打字搜索的输入框，名字和别名都能搜，自己手动加的人物也搜得到、排前面并标「手动」；从人物卡、关系图或人物小传里点「加关系」时默认带出当前人物，不用重选；关系词除了一排常用快捷词，也能自己填写。</p><p>1.4.0 让安卓版也能<b>半内置离线伴读</b>了：APK 内置开源的 llama.cpp 运行组件（arm64 原生库约 30.6 MB，不含模型），在「伴读与 AI · 接口设置」里点「下载并使用」把 Qwen 模型下到应用私有目录——三档任选：更强档 Qwen3.5-2B（约 1.28 GB）、主力档 Qwen2.5-1.5B-Instruct（约 0.99 GB）、最小档 Qwen3-0.6B（约 0.40 GB）；8 MB 分块多路并发下载、可断点续传、校验 sha256，下完在本机起 127.0.0.1 服务并自动接好，不填 key、内容不出手机；「用模型修正关系」、伴读预读、解释、导师团、和人物对话都能用它。另外修了<b>离线人物识别</b>：外国音译名（乌苏娜、奥雷连诺、阿玛兰塔…）与带「·」的名字（霍·阿·布恩蒂亚）不再被截断或漏掉，卷首人物表里的「X　Y之妻 / 之长子」这类关系句也能读出；「人物」列表每行加了「✦ 小传」直达入口；顶栏另有「小传」，一键列出人物并标出已写 / 未写，点一行直接写或看；正文里选中人名也能从浮条或右键菜单直达人物卡与小传；人物小传可导出 Markdown（单篇「导出 .md」，全部在「更多 → 导出人物小传 Markdown」或「小传」弹窗里）。<b>离线模型下载入口也提前了</b>：首页（欢迎屏）第一张卡「⬇ 离线模型」、「更多」菜单里的「离线模型下载」，点开就是三档「下载并使用」（安卓版与 Windows 版才有）。</p><p>1.3.0 重做了<b>人物关系</b>，针对「关系线不准、几乎没用」的问题：① 关系图上方和人物面板里新增「✦ 用模型修正关系」——用伴读接口或本机模型按章分批读原文，先认出人物（本名、别名、一句身份短注），再抽明确关系；可选前 6 章试效果、全书（自动分批，最多 40 批，超过时挑人物最集中的 40 批）或指定章节，每批约 1800 字、一次请求，随时可停、已抽到的保留；每条关系都必须附一句<b>能在原文里逐字找到的原句</b>，找不到原句的会被丢弃，不再只靠规则猜；模型认出的人名会补进人物表、在正文里标出；② 每条关系都标出来源——「离线规则」「模型」「手动」，关系图与人物卡里可逐条<b>删除</b>，修正对话框里可「清除模型结果」（只清模型抽的，离线与手动的不动）；③ 可<b>手动补</b>：加人物、加别名（把被拆错的称呼并回那个人）、加关系（可附原文依据，填了会检查是否在书里），正文里选中名字右键可「标为人名 / 别名」；④ 模型结果与手动修改都存在本机、跟着这本书走；平时不联网，只有点「用模型修正关系」时才把你所选章节的原文片段发给自己的接口或本机模型（按章分批、不发全书其他章节、不带设备标识）。1.2.3 把声线包下载地址改成始终跟随最新发布（releases/latest），清理旧版本不再影响声线包下载。1.2.2 修了「更多」下拉里「关于 Emendleaf」右侧的版本号——之前一直写死显示 v1.1，现在跟着当前版本走；1.2.1 修了手机上的两处点击问题：点屏幕两侧的伴读词条只弹解释不翻页，词条弹窗点外面任意处关闭（连同句读卡）。1.2 做的是<b>安卓版的朗读</b>：① 安卓版接入手机自带的系统语音，在本机离线朗读；② 安卓版也能用<b>角色声线包</b>了——APK 内置开源的 sherpa-onnx 语音引擎（2.0.4，arm64 原生库约 37 MB），三个声线包（高保真 · 24 kHz / 温润 · 44 kHz / 自然 · 16 kHz）仍在「朗读设置」里按需下载：只有主动点「下载」才联网，从 GitHub 发布页或镜像分块并发（6 路）下载、可断点续传、校验 sha256，解到应用私有目录的 voices 文件夹；合成全在本机完成，带多角色的包旁白与对白按说话人分声线，音频在本机播放、不上传内容；「停用」切回系统语音，也可以删除，不用不联网。</p><p>1.1 做的是<b>扫描版 PDF 本机 OCR</b>：以前导入没有文字层的 PDF 只会提示读不了，现在会先询问，确认后在本机逐页识别成文字再入书架，能像普通书一样分章、划线、写想法、就地改字。① 识别引擎是开源的 pdf.js（把每页渲染成约 1800 px 宽的图片）+ tesseract.js（简体中文标准精度 + 英文语言数据），版本固定；② 安卓 APK 与 Windows 版已内置 OCR 组件（合计约 29 MB，中文标准精度语言数据占大头），导入后直接识别；网页版在第一次识别前按需从 npm 公共 CDN 镜像（npmmirror / unpkg / jsDelivr）自动挑能用的下，逐个校验大小与 sha256，存进本机，之后离线也能再识别别的扫描版；③ 识别时弹窗显示进度：正在下载哪个文件、已下多少与速度；开始识别后显示「正在识别第 i / n 页」、进度条、已用时间与预计剩余，随时可停（停止后当前页完成即停），关掉进度窗也算停止；④ 识别在本机完成，不上传 PDF；约每页 1–3 秒（300 页的书大约 5–10 分钟）；结果会自动整理（去掉汉字间多余空格、把汉字旁的半角标点换成全角），但 OCR 难免有错字、漏字或串行，可随时在书里改；⑤ 带文字层的 PDF 不受影响，照旧直接读；扫描版识别失败或取消时仍会明确提示原因。</p><p>1.0 做的是<b>用本地模型强化人物 / 关系 / 脉络</b>：人物卡新增「✦ 人物小传」（只发人物名、别名、出现章节、离线关系摘要与最多 12 句原句，流式写「身份与处境 / 关系与变化 / 读时留意」，可重新生成、复制、存想法）、「✦ 问 TA 的事」（先离线整理 TA 的资料再作答，回答带可点回原文的「看依据」）；关系图实线可点「✦ 关系解读」（说明关系怎么呈现、前后有没有变化、有没有反证或原文没写明；虚线只是同场推测）；「脉络」每章可「✦ 补写本章人物动向」；另加纯离线的「今日回顾」、「按标签筛选」与「整书学习卡 Markdown」导出；选中一段后点「导师圆桌」可直接开谈，领读员归纳可单独导出并汇总成整本「阅读笔记 Markdown」。另修好了人物卡关系依据按人名匹配的旧问题，人物卡现在能显示原文抽出的关系句。此前 0.18–0.20 一起做的是<b>导师团</b>：历史（时代 · 制度 · 礼俗）、文学（叙述 · 意象 · 结构）、科学（事实 · 因果 · 证据）三位现代学科导师，不是书中人物也不是名人扮演，还可加自定义导师（名字 + 侧重点）。<b>问导师（0.18）</b>：点一句话、选一段或右键，导师先在本机离线收集所在段与前后段、章节标题、已有预读、人物关系摘要与全书相关原句（最多 12 句），再流式作答；引用可点回原文，「看依据」「复制」「存成想法（带「导师」标签）」，结果按「书 + 章 + 句」存本机，可在「导师记录」回看与导出 Markdown。<b>导师圆桌（0.19）</b>：三位导师独立作答 → 可选互评一轮 → 领读员归纳共识、分歧、值得回读的 2–3 句与留给读者的一个问题；面板先写明调用数（不互评 4 次、互评 7 次），可随时停止（已出的部分保留），圆桌结果同样存档、存想法与导出。<b>整书引领（0.20）</b>：按章出 3 道思考题（提示 + 参考思路，不是标准答案）、只发目录与已有预读的读后复盘、苏格拉底式追问（每次只问一个小问题，顺着你的回答追下去）。导师团默认关闭、不捆密钥，只在你点按钮时才把所选句段、少量离线检索原句、已有预读与问题发给你的接口或本机模型，不发全书、不带设备标识；AI 生成，可能有错误、遗漏或误读，请以原书为准。声音方面：<b>清朗 · 24 kHz</b> 因 int8 量化底噪偏重已撤下，现在保留三个声线包——高保真 · 24 kHz（309.0 MB）、温润 · 44 kHz（164.5 MB）、自然 · 16 kHz（122.0 MB），合计约 596 MB。0.17 的声线包朗读（半内置，按需下载，高保真包带旁白 + 12 种角色声线）与和人物对话、0.16 的更强档离线伴读 Qwen3.5-2B、0.15 的顶栏主题与语言 / 系统语音 / 自由选区划线 / 沉浸阅读、0.14 的 Windows 半内置离线伴读、0.13 的右键菜单 / 单键快捷键 / 解释人物，以及更早的文件夹导入、离线小词典、自动阅读、中英双语、书架封面 / 批量 / 跨书搜索都还在。</p>'
    + '<h3>隐私口径</h3><p><b>平时不发起任何网络请求</b>：不注册、不登录、不统计、不收集、不传内容。只在你主动做这些事时才联网：点「检查更新」时读取一次版本清单（约 100 KB，只说「我要最新版号」，不传书、不带设备标识）；在 Windows 版或安卓版点「下载并使用」时从 hf-mirror / Hugging Face 下载模型文件本身，在「朗读设置」里点某个声线包的「下载」时从 GitHub 发布页或其镜像下载该声线包本身（122–309 MB），都不传书、不带设备标识；在网页版导入没有文字层的 PDF 时点「下载并识别」，从 npm 公共 CDN 镜像（npmmirror / unpkg / jsDelivr）下载 OCR 组件本身（pdf.js、tesseract.js 及其核心与中英文语言数据，合计约 28.8 MB，带大小与 sha256 校验，只下这一次并缓存在本机）；安卓版组件随 APK 内置、Windows 版组件随 EXE 内置，不联网下载；只请求组件文件，不上传 PDF、不带设备标识；以及你自己在「AI 接口设置」里填了接口、又主动点了 AI 功能时——AI 改稿只发正在改的那一段；伴读预读只发那一章原文与上一章小结；解释、问词、追问只发那一句与问题；解释人物只发人物名、关系摘要与书中相关原句；和人物对话只发人物名、别名、关系摘要、书中相关原句与最近 14 条对话；导师团只发所选句段、离线检索到的少量相关原句、已有预读与你的问题（圆桌另发三位导师自己的看法，读后复盘只发目录、人物名与已有预读小结，不发全书原文）；人物小传只发人物名、别名、出现章节、离线关系摘要、相关原句与少量已有预读；关系解读只发两人之间的明确关系句、同场句与各自资料；问 TA 的事再带你的问题；「用模型修正关系」只发所选章节的原文片段与已识别的人名（按章分批），不发其他章节；脉络里每章「人物动向」只发本章关键句、出场与关系线索、已有预读；今日回顾完全离线；用本机 127.0.0.1 模型（软件内离线伴读或 Ollama / LM Studio）时内容不出这台设备（安卓版由应用内的 127.0.0.1 代理转给本机 llama-server）。不发全书、不带设备标识。不配置、不点击就一个请求都没有；点下载由系统浏览器打开官方发布页。所有解析、扫描版 PDF 的 OCR 识别、人物分析、划线与修改都在本机完成；系统语音朗读在本机发声，声线包下到本机后也在本机合成；两者都不联网。人物与关系默认来自离线规则，「用模型修正关系」的结果来自你自备的接口或本机模型并已逐条核对原句；伴读、解释与人物对话来自你自备的接口或本机模型，可能有错误、遗漏或误读；人物对话是 AI 扮演，可能偏离原文人物。</p>'
    + '<h3>许可与署名</h3><p><b>MIT License</b> · © 2026 永远的兰兰（Lanlan Eternal）· 永久免费</p>'
    + '<p class="muted">MIT 许可允许任何人免费使用、复制、修改、合并、发布、分发、再授权及销售本软件，<b>唯一的强制义务是保留版权声明与许可声明</b>：「© 2026 永远的兰兰（Lanlan Eternal）」署名与界面里的作者署名请勿移除或替换；软件按「现状」提供，不附带任何担保。完整 MIT 全文见「开源与许可」。</p>'
    + '<p class="sign">名字取“会校订的书页”。这一版先这样，功能和措辞都会继续改。</p>',
    '<p><b>Emendleaf</b> (emend + leaf) is a local reading companion with AI-assisted reading: comfortable typesetting; a shelf that can import a whole folder at once, shows cover thumbnails, lets you edit titles, manage books in batches and search highlights and notes across books; tap a sentence to highlight it, add a note, or have the companion explain it, take a follow-up or gloss a word; the companion can also pre-read chapter by chapter (what happens, hard words and allusions); character cards, a relations map and chapter threads keep “who’s who” at hand; you can fix typos right where you read; and scanned PDFs can be read with on-device OCR. On the Windows and Android builds you can also switch reading aloud to a half-built-in set of character voices (a narrator plus per-speaker dialogue voices) chat with a character from its card, and — new in 0.18–0.20 — the <b>mentor circle</b>: three modern subject mentors (History, Literature, Science; add your own), a three-mentor roundtable with a lead reader’s summary, chapter questions, a post-reading review and Socratic follow-ups.</p>'
    + '<h3>Version</h3><p>v1.5.1 · single-file HTML (about 1179 KB) · Windows desktop build (about 85 MB) · Android APK (about 52 MB) · offline by default · 中文 / English / bilingual</p>'
    + '<h3>Size goal</h3><p>The single-file HTML, the Windows desktop build and the Android APK all aim to stay smaller than comparable commercial readers: no bundled browser engine, no bundled key; the installer <b>carries no model and no voice pack</b> — the Windows and Android builds ship the offline companion runner (llama.cpp; about 33 MB of DLLs on Windows, about 30.6 MB of arm64 native libraries in the Android APK), and the voice engine (sherpa-onnx; about 28 MB on Windows, about 37 MB of arm64 native libraries in the Android APK) also ships with the Windows and Android builds, while models (three tiers: about 1.28 GB / 0.99 GB / 0.40 GB) and voice packs (three packs, about 596 MB in all, 122–309 MB each, pick any) are downloaded on demand inside the app; the OCR pack for scanned PDFs (about 29 MB) is bundled in the Android APK (about 52 MB) and in the Windows build (about 85 MB), and in the web build it is downloaded the first time a scanned PDF is recognised. Just reading and study aids.</p>'
    + '<h3>New in this version</h3><p>1.5.1 smooths out <b>editing characters</b> after feedback: ① An <b>alias</b> is not a new character and not a separately added “custom character” — it is another name for the same person (pet name, nickname, short form…); clicking it in the text opens that same person’s card. On a character card, tap an alias chip or “Edit aliases” to change one line at a time, tap × to remove an alias, or “Add alias” for a new one; a removed alias is not brought back by the offline rules or the model (before, aliases could only be added, never edited or removed). ② Every relation now has <b>Edit</b> (on character cards and when tapping a character or a line on the map) to change the two people, the relation word or the quoted sentence without deleting and re-adding; an edited relation is marked “manual”. ③ “Merge into the chosen character” in the right-click “Mark as a character or alias” dialog and “Merge into chosen” at the bottom of a character card are now type-to-search boxes: type a character, tap a suggestion, then confirm — no scrolling a long drop-down list.</p><p>1.5.0 reworks the <b>relations map</b>: instead of a screen of identical circles, it now reads like a character map from a book — <b>Network</b> (the default) sets the centre character in the middle and lays the rest out in rings by how closely they relate — the closer the ring, the more direct the link, same colour = one relation circle, a big card for the centre, medium cards for major figures, small tags for the rest, characters not linked to the network gathered in a dashed box below, co-mention dashes off unless ticked; <b>Groups</b> frames each relation circle and gathers unconnected characters under “Others”; <b>Tree</b> spreads level by level from the focus character (children sit below their parent, connectors run on a left rail that never crosses a card; people not linked to the main tree gather in a dashed box below); <b>Focus</b> draws the current focus character as a big card (initial avatar and mention count), major figures as medium cards and the rest as small tags; lines are coloured by the kind of relation (family / romance / mentor-friend / rivals / other), relation words read from the focus character’s side, up to 6 people per sheet with Prev / Next paging when there are more. All four zoom with pinch or wheel and pan by dragging, with ＋ / － / reset below the map on the right, and a legend and reading notes under the map. A finished map can be <b>exported as a PNG image</b> (2× crisp, light paper, title, legend and footnote included) or an <b>SVG</b> (scalable, printable). Character portraits export as Markdown one by one or all at once, and an unwritten portrait can still export that character’s offline notes (relations and sentences). Web and Windows builds: the top bar now has an “Import folder” button (in the “More” menu on narrow windows), and the “More” menu lists “Import folder” and “Import files” at the top. Android: “Import folder” on the shelf now works — the system folder picker lets you choose a folder and the app walks it for books (TXT / EPUB / PDF / MOBI / AZW3 / DOCX / HTML), still turning each top-level subfolder into a shelf of its own (books sitting directly in the picked folder get a shelf named after that folder); while reading, the phone’s Back button saves your place and returns to the home screen with the shelf open, and a second press exits the app.</p><p>1.4.1 reworks <b>Add relation</b>: both names are now type-to-search boxes (names and aliases match; manually added characters show up too, listed first and tagged “manual”); opening it from a character card, the relation map or a character portrait pre-fills the current character; relation words come with quick-pick chips and accept anything you type.</p><p>1.4.0 brings the <b>half-built-in offline companion</b> to the Android build: the APK bundles the open-source llama.cpp runner (about 30.6 MB of arm64 native libraries, no model), and pressing “Download &amp; use” in “Companion &amp; AI settings” fetches a Qwen model into the app’s private storage — three tiers: the stronger Qwen3.5-2B (about 1.28 GB), the main Qwen2.5-1.5B-Instruct (about 0.99 GB) or the smallest Qwen3-0.6B (about 0.40 GB); 8 MB parallel chunks, resumable, sha256-checked, then a local 127.0.0.1 server starts and connects itself — no key, nothing leaves the phone; “Refine relations with the model”, companion pre-reads, explain, the mentor circle and character chats can all use it. Also fixes <b>offline character recognition</b>: translated names (Ursula, Aureliano, Amaranta…) and names with a middle dot (José Arcadio Buendía) are no longer clipped or missed, and a cast list such as “X — Y’s wife / eldest son” now yields relations; every row in the People list has a “✦ Bio” shortcut. The top bar also has “Portraits” — one tap lists every character (marked written / not yet) and opens a portrait straight away; selecting a name in the text offers Character card / Portrait from the toolbar or right-click menu; portraits can be exported as Markdown (one from the portrait dialog, all from More → Export portraits as Markdown or the Portraits dialog). <b>The offline-model download is one tap away too</b>: the first card on the home screen (“⬇ Offline model”) and “Offline model download” in the More menu open the three tiers with “Download &amp; use” straight away (Android and Windows builds).</p><p>1.3.0 reworks <b>character relations</b> for the “relation lines are inaccurate or nearly useless” problem: ① “✦ Refine relations with the model” (above the relations map and in the People panel) uses your companion endpoint or local model to read the text chapter by chapter — it first finds characters (full name, aliases, a one-phrase note) and then explicit relations. Choose the first 6 chapters for a quick try, the whole book (batched, at most 40 batches — the 40 with the most character mentions if there are more), or specific chapters; each batch is about 1,800 characters and one request, and you can stop at any time, keeping what was found. Every relation must come with a sentence that <b>appears word for word in the text</b>; anything without one is dropped instead of guessed by rules alone. New names found by the model are added to the cast and marked in the text. ② Each relation shows its source — “rule”, “model” or “manual” — and can be <b>removed</b> one by one from the map or a character card; “Clear model results” in the dialog removes only what the model added and keeps rule-based and manual ones. ③ You can <b>add by hand</b>: characters, aliases (merging a mis-split name back into the right person) and relations (with an optional sentence from the book, checked against the text); select a name in the text and right-click “Mark as a character name”. ④ Model results and manual edits are stored on this device with the book; nothing goes online by default — only pressing “Refine relations with the model” sends the selected chapters’ passages to your own endpoint or local model (one batch at a time, never other chapters, no device identifiers).  1.2.3 points voice-pack downloads at the latest release (releases/latest), so tidying old releases no longer affects voice-pack downloads. 1.2.2 fixes the version label beside “About Emendleaf” in the More menu: it used to stay at v1.1 and now follows the current version; 1.2.1 fixed two taps on phones (tapping a dotted companion term near either edge opens its gloss instead of turning the page, and tapping anywhere outside the term popup closes it together with the sentence card). 1.2 brings <b>reading aloud to the Android build</b>: ① Android now uses the phone’s own system text-to-speech (offline, on device); ② Android can also use <b>character voice packs</b> — the APK bundles the open-source sherpa-onnx engine (2.0.4, about 37 MB of arm64 native libraries), and the three packs (Hi-fi · 24 kHz / Warm · 44 kHz / Natural · 16 kHz) are still downloaded on demand from Read-aloud settings: online only when you tap “Download”, fetched from the GitHub release or its mirrors in parallel chunks (6 streams), resumable, sha256-checked and unpacked into the voices folder of the app’s private storage; synthesis runs on this device, a multi-voice pack voices narration and dialogue per speaker, and the audio is played on this device — nothing is uploaded. “Turn off” goes back to system voices, and a pack can be deleted any time.</p><p>1.1 adds <b>on-device OCR for scanned PDFs</b>: importing a PDF without a text layer used to end with “cannot be read”; now you are asked first, and once you confirm, the pages are recognised on this device and added to the shelf like any other book — chapter splitting, highlights, notes and in-place fixes all work. ① The engines are open source: pdf.js (renders each page to an image about 1800 px wide) plus tesseract.js (Simplified Chinese at standard accuracy, with English language data), pinned to fixed versions. ② The Android APK and the Windows build bundle the OCR pack (about 28.8 MB in all, mostly the standard-accuracy Chinese language data), so scans start right after import; the web build downloads it on demand before the first scan from public npm CDN mirrors (npmmirror / unpkg / jsDelivr), falling back automatically to whichever answers; each file is checked for size and sha256 and stored locally, so later scans work offline. ③ A progress dialog shows which file is downloading, how much has arrived and the speed; during recognition it shows “Recognising page i / n”, a progress bar, time used and time left, with a Stop button that takes effect right after the current page — closing the dialog also stops. ④ OCR runs on this device and the PDF is never uploaded; roughly 1–3 seconds per page (a 300-page book takes about 5–10 minutes); results are tidied (extra spaces between Chinese characters removed, half-width punctuation beside Chinese turned into full-width), but OCR can still misread, drop or reorder characters — fix them in place any time. ⑤ PDFs that do have a text layer skip OCR and read as before; if OCR is cancelled or finds no text, you still get a clear reason.</p><p>1.0 strengthened characters, relations and story threads with the local model / companion endpoint: a <b>character portrait</b> on every character card (sends only name, aliases, chapter mentions, offline relation notes and up to 12 related sentences; writes three short parts; regenerate, copy or save as a note), <b>ask about them</b> (offline notes first, answers with clickable sources), <b>read this relation</b> from a solid edge in the map (evidence, change, counter-evidence; dashed lines remain co-mention guesses only) and an optional <b>chapter movements</b> note under each chapter in the story outline; plus an offline <b>Today’s review</b>, tag filters and a one-file <b>study pack</b> export; select a passage and tap <b>Mentor roundtable</b> to brainstorm right away, export the lead reader’s summary on its own, and compile all of a book’s lead-reader summaries into one <b>Reading notes (Markdown)</b>. Also fixed relation evidence on character cards not matching names. Earlier, 0.17 added <b>reading aloud with voice packs</b> and <b>chatting with a character</b>, and 0.18–0.20 added the <b>mentor circle</b>: a single mentor’s answer with offline evidence and clickable quotes (0.18), a three-mentor roundtable with optional peer review and a lead reader’s consensus / disputes / re-read list — 4 calls without review, 7 with (0.19), chapter thinking questions, a post-reading review and Socratic follow-ups, plus custom mentors (0.20). Voice packs are half-built-in: the Windows installer and the Android APK carry the voice engine (sherpa-onnx, about 28 MB on Windows; about 37 MB of arm64 native libraries in the APK), while packs themselves are downloaded on demand from <b>Read-aloud settings</b> (the gear next to “▶ Read” on the bottom bar; three packs to pick from — all reading Chinese and English — at 24 kHz / 44 kHz / 16 kHz, about 596 MB in all: Hi-fi 24 kHz 309.0 MB, Warm 44 kHz 164.5 MB, Natural 16 kHz 122.0 MB; “Clear 24 kHz” was withdrawn over quantization noise; parallel streams, resumable, sha256-checked; skipping them keeps system-voice reading working). Speed, system voice and voice packs now live in the new Read-aloud settings popover (gear next to “▶ Read”, More → Read-aloud settings, right-click menu), no longer buried under Layout. With a multi-voice pack, narration uses the narrator voice and quoted dialogue gets a character voice per speaker automatically (one fixed voice per character within a book, up to 12; a misread speaker gets the wrong voice, and a voice may not suit the character — trust the text). Chatting with a character works from the “Chat with them” button on a character card: it uses the companion endpoint or local model you already set up and answers in the character’s voice; chats are stored on this device per book and character (AI role-play, may drift from the text and may be wrong, incomplete or misleading). Earlier, 0.16 added the stronger offline companion tier Qwen3.5-2B (about 1.28 GB; three tiers to pick from, 8 parallel streams + resume + sha256); 0.15 moved theme and language to the top bar, added system-voice reading, free selection highlighting and immersive mode; 0.14 brought the Windows half-built-in offline companion (llama.cpp runner inside the installer, one-click “Download &amp; use”); 0.13 brought the right-click menu, single-key shortcuts, explain character and the local-model entry; and still earlier: folder import, the offline mini dictionary, auto-read, bilingual interface, shelf covers / batch actions / cross-book search and more.</p>'
    + '<h3>Privacy</h3><p><b>No network requests are made by default</b>: no sign-up, no login, no analytics, no collection, nothing uploaded. Only things you do yourself go online: pressing “Check for updates” fetches the version list once (about 100 KB; it just asks for the latest version number — no book, no device identifier); pressing “Download &amp; use” in the Windows or Android build fetches the model file itself from hf-mirror / Hugging Face, and pressing “Download” on a voice pack in Read-aloud settings fetches that pack archive itself from the GitHub release or its mirrors (122–309 MB) — neither sends your books or device identifiers; in the web build, pressing “Download &amp; OCR” for a scanned PDF fetches the OCR pack itself (pdf.js, tesseract.js, its core and Chinese/English language data, about 28.8 MB in all, size- and sha256-checked, downloaded once and cached locally) from public npm CDN mirrors (npmmirror / unpkg / jsDelivr) — the Android APK and the Windows build bundle the same pack, so nothing is fetched there; only the component files are ever requested, never your PDF, books or device identifiers; and if you enter your own endpoint in “AI settings” and press an AI feature yourself — AI rewrite sends the paragraph you are editing; a pre-read pack sends that chapter and the previous summary; explain / ask a word / follow-up send that sentence and your question; explaining a character sends the name, relation summary and related sentences from the book; chatting with a character sends the character’s name, aliases, relation notes, related sentences and the last 14 chat messages; the mentor circle sends only the chosen passage, a few related sentences found offline, existing pre-read material and your question (the roundtable adds the three mentors’ own views; the post-reading review sends only the title, outline, character names and existing pre-read summaries — never the full text). A character portrait sends only the name and aliases, chapter mentions, offline relation notes, related sentences from the book and a little existing pre-read; a relation reading sends the relation sentences between the two, co-mention sentences and each character’s notes; asking about a character adds your question; “Refine relations with the model” sends only the selected chapters’ passages and the names found so far, one chapter batch at a time, never other chapters; a chapter’s movements note sends only that chapter’s key lines, cast and relation clues and its pre-read; Today’s review is fully offline. With a local 127.0.0.1 model (the in-app offline companion, or Ollama / LM Studio) nothing leaves this device (on Android the page talks to an in-app 127.0.0.1 proxy that forwards to the local llama-server). Never the whole book, no device identifiers. Configure nothing, press nothing — no request at all. Download opens the official release page in your system browser. Parsing, OCR of scanned PDFs, character analysis, highlights and edits all happen on this device; reading aloud with system voices happens here, and voice packs are synthesised here once downloaded — both offline. Characters and relations come from offline rules by default; “Refine relations with the model” results come from your own endpoint or local model (each checked against a quoted sentence); companion, explanations and character chat come from your own endpoint or local model and may be wrong, incomplete or misleading; character chat is AI role-play and may drift from the character in the text; the three mentors are subject-lens AIs, not characters in the book and not celebrity role-play, and their disagreements and the lead reader’s summary are AI inference only.</p>'
    + '<h3>Licence &amp; attribution</h3><p><b>MIT License</b> · © 2026 永远的兰兰 (Lanlan Eternal) · free of charge</p>'
    + '<p class="muted">The MIT licence lets anyone use, copy, modify, merge, publish, distribute, sublicense and sell the software free of charge; <b>the only mandatory condition is keeping the copyright and licence notices</b>: do not remove or replace the credit “© 2026 永远的兰兰 (Lanlan Eternal)” or the author credit shown in the interface. The software is provided “as is”, without warranty of any kind. Full MIT text: see “Open source &amp; licence”.</p>'
    + '<p class="sign">Named for “a leaf that emends”. This version is a waypoint — features and wording will keep changing.</p>'
  ] }
};
function openDoc(key){
  var d = DOCS[key]; if (!d) return;
  var body = LANG === 'en' ? d.html[1] : d.html[0];
  if (key === 'about') body = aboutBar() + body;
  openModal(LANG === 'en' ? d.title[1] : d.title[0], body);
}
/* ================= dropdowns ================= */
function closeDrops(){ ['#typePop', '#ttsPop', '#menuPop', '#themePop'].forEach(function(sel){ var el = $(sel); if (el) el.classList.add('hidden'); }); }
function toggleDrop(id){
  var el = $(id); if (!el) return;
  var wasOpen = !el.classList.contains('hidden');
  closeDrops();
  if (wasOpen || MODAL_OPEN()) return;
  el.classList.remove('hidden');
}
function MODAL_OPEN(){ var m = $('#modalMask'); return m && !m.classList.contains('hidden'); }

/* ================= shelf ================= */
async function openShelf(){
  var all = [];
  try{ all = await dbAll(); }catch(e){ toast(T('读取书架失败', 'Could not read the shelf.')); return; }
  all.sort(function(a, b){ return (b.added || 0) - (a.added || 0); });
  var prog = progAll();
  var rows = all.map(function(b){
    var p = prog[b.id]; var pct = p ? Math.round(((p.ch + (p.frac || 0)) / Math.max(1, b.chapters.length)) * 100) : 0;
    var fmt = (b.format || 'txt').toUpperCase(); if (fmt === 'DEMO') fmt = 'TXT';
    return '<div class="sh-row"><div class="sh-ico">' + escHtml(fmt.slice(0, 3)) + '</div><div class="sh-main"><div class="sh-title">' + escHtml(b.title) + '</div><div class="sh-sub">' + escHtml(b.author || T('未知作者', 'Unknown author')) + T(' · {1} 章 · 已读 {2}%', ' · {1} ch. · {2}% read', b.chapters.length, Math.min(100, pct)) + (b.modified ? T(' · 已修改', ' · edited') : '') + '</div></div><div class="sh-btns"><button class="btn small primary" data-act="openRec" data-id="' + escAttr(b.id) + '">' + T('打开', 'Open') + '</button><button class="btn small danger" data-act="delRec" data-id="' + escAttr(b.id) + '">' + T('删除', 'Delete') + '</button></div></div>';
  }).join('');
  var html = (rows || '<div class="empty" style="padding:6px 2px">' + T('书架还是空的。导入一本 TXT、EPUB 或 ZIP 压缩包开始，或先打开内置的示例书体验。', 'The shelf is empty. Import a TXT, EPUB or ZIP archive to start, or try the built-in sample book first.') + '</div>')
    + '<div class="btn-row" style="margin-top:12px"><button class="btn primary" data-act="importFromShelf">' + T('导入 TXT / EPUB / ZIP', 'Import TXT / EPUB / ZIP') + '</button><button class="btn" data-act="addDemo">' + T('添加示例书《雾川夜航》', 'Add the sample book') + '</button></div>'
    + '<p class="muted" style="margin-top:12px">' + T('书架保存在本机（IndexedDB）；换设备或清缓存前请先导出需要的书。也可以把文件直接拖进窗口导入。', 'The shelf is stored on this device (IndexedDB). Export the books you need before switching devices or clearing site data. You can also drag files straight into the window.') + '</p>'
    + '<p class="sh-sign"><button class="lnk" data-act="doc" data-doc="open">' + T('© 2026 永远的兰兰（Lanlan Eternal） · MIT 开源许可 · 保留署名', '© 2026 Lanlan Eternal · MIT licence · attribution kept') + '</button></p>';
  openModal(T('书架', 'Shelf'), html);
}
function deleteRec(id){
  dbGet(id).then(function(rec){
    if (!rec){ toast(T('记录不存在', 'Record not found.')); return; }
    openConfirm(T('删除书架里的{1}？', 'Delete {1} from the shelf?', qt(rec.title)), T('只删除本机书架副本（含修改记录）；不会影响你的原始文件。', 'Only the copy on this device is removed (edits included); your original file is untouched.'), T('删除', 'Delete'), function(){
      dbDel(id).then(function(){
        if (BOOK && BOOK.id === id){ BOOK = null; MODEL = null; FIND = []; GINFO = null; closeSide(); renderWelcome(); }
        openShelf();
        toast(T('已从书架删除', 'Removed from the shelf.'));
      });
    });
  });
}

/* ================= import / open ================= */
async function importFiles(fileList){
  var arr = Array.prototype.slice.call(fileList || []);
  if (!arr.length) return;
  var done = 0, errs = [], lastRec = null, zipN = 0;
  for (var i = 0; i < arr.length; i++){
    var f = arr[i], name = f.name || T('未命名', 'Untitled'), low = name.toLowerCase();
    try{
      var buf = await f.arrayBuffer();
      var u8 = new Uint8Array(buf);
      var kind = importableKind(low, u8);
      if (kind === 'zip'){
        var zb = await zipBooks(u8, name.replace(/\.[^.]+$/, ''));
        errs = errs.concat(zb.errs);
        if (!zb.books.length){ errs.push(name + T('：这个压缩包里没有能读的书（TXT / MD / EPUB / PDF / MOBI / DOCX / HTML）', ': no readable books inside (TXT / MD / EPUB / PDF / MOBI / DOCX / HTML)')); continue; }
        zipN++;
        for (var j = 0; j < zb.books.length; j++){
          var bn = zb.books[j].name, bd = zb.books[j].data;
          try{
            var k2 = importableKind(bn.toLowerCase(), bd);
            if (k2 !== 'txt' && k2 !== 'epub' && k2 !== 'pdf' && k2 !== 'mobi' && k2 !== 'docx' && k2 !== 'html') throw new Error(T('包里的这本不是能读的书（TXT / MD / EPUB / PDF / MOBI / DOCX / HTML）', 'not a readable book inside (TXT / MD / EPUB / PDF / MOBI / DOCX / HTML)'));
            var rec2 = await bookFromKind(bn, bd, k2);
            await dbPut(rec2); done++; lastRec = rec2;
          }catch(e2){ errs.push(name + ' › ' + bn + T('：', ': ') + ((e2 && e2.message) ? e2.message : T('导入失败', 'import failed'))); }
        }
        continue;
      }
      var rec = await bookFromKind(name, u8, kind);
      await dbPut(rec); done++; lastRec = rec;
    }catch(e){ errs.push(name + T('：', ': ') + ((e && e.message) ? e.message : T('导入失败', 'import failed'))); }
  }
  if (done && lastRec) await openBook(lastRec.id);
  if (done) toast(zipN ? T('已导入 {1} 本书（含 {2} 个压缩包）{3}', 'Imported {1} book(s) ({2} from archives){3}', done, zipN, errs.length ? T('，{1} 项失败', ', {1} failed', errs.length) : '') : T('已导入 {1} 本书{2}', 'Imported {1} book(s){2}', done, errs.length ? T('，{1} 本失败', ', {1} failed', errs.length) : ''));
  if (errs.length) openModal(T('导入结果', 'Import results'), '<p>' + T('成功 {1} 本，失败 {2} 项：', '{1} imported, {2} failed:', done, errs.length) + '</p><ul>' + errs.map(function(e){ return '<li>' + escHtml(e) + '</li>'; }).join('') + '</ul>');
}
async function openBook(id){
  var rec = null;
  try{ rec = await dbGet(id); }catch(e){}
  if (!rec){ toast(T('打不开这本书', 'Could not open this book.')); return; }
  if (!rec.orig) rec.orig = cloneChapters(rec.chapters);
  if (!rec.manual) rec.manual = {};
  cancelAnalysis();
  BOOK = rec; cur.edit = null; hidePop(); clearNameOn();
  if (SENT) clearSentence();
  hideSBar();
  banduStopAll(); autoStop(true); ttsStop(true);
  PACK_CI = {}; EXP_SENT = null; ASK_CTX = null;
  try{ if (typeof mtReset === 'function') mtReset(); }catch(e){}
  MODEL = null;
  FIND = []; GINFO = null; GPAGE = 0; GLAST = null; cur.frac = 0; STORY_CACHE = null; ST_WIN = null; PEOPLE_Q = ''; PEOPLE_ALL = false;
  var pr = loadProgress(id) || {ch: 0, page: 0, frac: 0};
  cur.ch = Math.max(0, Math.min(pr.ch || 0, Math.max(0, BOOK.chapters.length - 1)));
  cur.page = 0;
  closeModal(); closeDrops(); closeSide();
  try{ localStorage.setItem(LAST_KEY, id); }catch(e){}
  var sig = modelSig(BOOK), big = bookIsBig(BOOK);
  var cached = null;
  try{ cached = await auxGet('md:' + id); }catch(e){}
  var hits = !!(cached && cached.sig === sig && cached.model);
  BASE_MODEL = null;
  if (hits) BASE_MODEL = hydrateModel(cached.model);
  else if (!big){ try{ BASE_MODEL = hydrateModel(analyzeBook(BOOK)); cacheModelSoon(); }catch(e){ BASE_MODEL = emptyModel(); } }
  else BASE_MODEL = emptyModel();
  if (!BASE_MODEL) BASE_MODEL = emptyModel();
  MODEL = relApplyExtras(BASE_MODEL);
  await marksLoad(id);
  try{ await bmLoad(id); }catch(e){ BMARKS = []; }
  NTQ.q = ''; NTQ.col = 'all'; NTQ.only = false;
  try{ marksReconcileAll(); }catch(e){}
  try{ await banduLoad(id); }catch(e){ PACK_CI = {}; }
  renderReader(false);
  if (S.mode === 'paged'){ cur.page = Math.max(0, Math.min(pr.page || 0, cur.pages - 1)); applyPage(true); updateBar(); }
  else { var box = $('#reader'); box.scrollTop = (pr.frac || 0) * Math.max(0, box.scrollHeight - box.clientHeight); cur.frac = pr.frac || 0; updateBar(); }
  updateTitle();
  updateBar();
  if (SIDE_OPEN){ renderPane(SIDE_TAB); }
  if (!hits && big) startAnalysis(rec, sig);
}

/* ================= misc actions ================= */
function mergeCharacters(sourceId, targetId){
  if (!BOOK || !MODEL) return;
  if (!sourceId || !targetId || sourceId === targetId) return;
  if (!MODEL.byId[sourceId] || !MODEL.byId[targetId]) return;
  BOOK.manual = BOOK.manual || {};
  var arr = BOOK.manual[targetId] || (BOOK.manual[targetId] = []);
  if (arr.indexOf(sourceId) < 0) arr.push(sourceId);
  // move source's manual merges to target too
  if (BOOK.manual[sourceId]){
    BOOK.manual[sourceId].forEach(function(x){ if (arr.indexOf(x) < 0) arr.push(x); });
    delete BOOK.manual[sourceId];
  }
  markBackup(); BOOK.modified = true;
  hidePop();
  try{ reanalyze(); }catch(e){ toast(T('合并后分析失败：{1}', 'Analysis failed after merging: {1}', e.message)); return; }
  renderReader(true); updateTitle();
  if (SIDE_OPEN) renderPane(SIDE_TAB);
  saveBookRemote(); saveProgressNow();
  toast(T('已把「{1}」并入「{2}」', 'Merged “{1}” into “{2}”.', sourceId, targetId));
}
function setTheme(theme){
  if (!theme) return;
  S.theme = theme;
  if (themeFam(theme) === 'dark') S.lastDark = theme; else S.lastLight = theme;
  applySettings(); saveSettings();
}
function setType(key, val){
  var oldMode = S.mode, oldPage = cur.page, oldPages = cur.pages, oldFrac = cur.frac || 0;
  if (key === 'anim') S.anim = (val === 'fade' || val === 'none') ? val : 'slide';
  else if (key === 'mode' || key === 'font' || key === 'width' || key === 'cols' || key === 'lh' || key === 'ps') S[key] = (key === 'cols' ? parseInt(val, 10) : (key === 'ps' ? parseFloat(val) : val));
  else if (key === 'trad') S.trad = (val === true || val === 'true' || val === 'on' || val === '1');
  else if (key === 'tapZone') S.tapZone = (val === 'edge' || val === 'off') ? val : 'std';
  else if (key === 'ttsRate') S.ttsRate = (val === '0.8' || val === '1.3') ? val : '1';
  else if (key === 'lang'){ S.lang = (val === 'en' ? 'en' : (val === 'both' ? 'both' : 'zh')); applySettings(); saveSettings(); applyLang(); return; }
  applySettings(); saveSettings();
  if (BOOK){
    hidePop(); cancelTapTurn();
    renderReader(true);
    if (key === 'mode' && oldMode !== S.mode){
      if (S.mode === 'scroll'){
        var box = $('#reader');
        var f = oldPages > 1 ? (oldPage + 0.5) / oldPages : 0;
        f = Math.max(0, Math.min(1, f));
        box.scrollTop = f * Math.max(0, box.scrollHeight - box.clientHeight);
        cur.frac = f; updateBar(); saveProgressSoon();
      } else {
        var pg = Math.min(cur.pages - 1, Math.max(0, Math.floor(oldFrac * cur.pages)));
        cur.page = pg; applyPage(true); updateBar(); saveProgressSoon();
      }
    }
    if (AUTO.on){ autoStop(true); autoStart(true); }
    if (key === 'trad'){ updateTitle(); if (SIDE_OPEN) renderPane(SIDE_TAB); }
  }
}
function changeSize(delta){
  S.size = Math.max(15, Math.min(30, (parseInt(S.size, 10) || 19) + delta));
  applySettings(); saveSettings();
  if (BOOK) renderReader(true);
}
async function addDemoFromAnywhere(){
  var rec = demoRecord(); await dbPut(rec);
  await openBook('demo');
  toast(T('已打开示例书《雾川夜航》', 'Opened the sample book.'));
}

/* ================= event handling ================= */
function handleAct(act, el){
  switch(act){
    case 'shelf': openShelf(); break;
    case 'import': closeDrops(); $('#file').click(); break;
    case 'importFromShelf': $('#file').click(); break;
    case 'importDir': {
      closeDrops();
      var dbridge = window.__elDirBridge;
      if (dbridge && dbridge.pick){
        toast(T('选择要导入的文件夹…', 'Choose a folder to import…'), 8000);
        dbridge.pick().then(function(list){
          if (list && list.length) importFolderList(list, '');
          else if (list) toast(T('这个文件夹里没有能读的书（TXT / EPUB / PDF / MOBI / AZW3 / DOCX / HTML）', 'No readable books in this folder (TXT / EPUB / PDF / MOBI / AZW3 / DOCX / HTML).'), 3400);
        }).catch(function(err){ toast(T('打开文件夹失败：{1}', 'Could not open the folder: {1}', (err && err.message) || err), 3800); });
        break;
      }
      var dIn0 = $('#dirFile'); if (dIn0) dIn0.click();
      break;
    }
    case 'shEdit': shEditInfoModal(el.getAttribute('data-id')); break;
    case 'shInfoSave': shInfoSave(el.getAttribute('data-id')); break;
    case 'shBatchToggle': SH.batch = !SH.batch; SH.sel = {}; openShelf(); break;
    case 'shSelAll': $$('#shList .sh-sel-cb').forEach(function(c){ c.checked = true; SH.sel[c.getAttribute('data-id')] = true; }); shBatchToggleBar(); break;
    case 'shSelNone': SH.sel = {}; $$('#shList .sh-sel-cb').forEach(function(c){ c.checked = false; }); shBatchToggleBar(); break;
    case 'shBatchAssign': shBatchAssignModal(); break;
    case 'shBatchRemove': shBatchRemoveCur(); break;
    case 'shBatchDel': shBatchDelete(); break;
    case 'shBatchCancel': closeModal(); break;
    case 'bsSave': shBatchAssignSave(); break;
    case 'shHitGo': shHitGo(el); break;
    case 'toggleType': toggleDrop('#typePop'); break;
    case 'openTtsSet': try{ vpRefreshUI(); }catch(e){} toggleDrop('#ttsPop'); break;
    case 'toggleMenu': toggleDrop('#menuPop'); break;
    case 'toggleThemePop': toggleDrop('#themePop'); break;
    case 'topTheme': setTheme(el.getAttribute('data-theme')); closeDrops(); break;
    case 'toggleLang': closeDrops(); setType('lang', (S.lang === 'en') ? 'zh' : 'en'); break;
    case 'openBandu': closeDrops(); openSide('bandu'); break;
    case 'toggleImmersive': toggleImmersive(); break;
    case 'exitImmersive': setImmersive(false); break;
    case 'ttsToggle': ttsToggle(); break;
    case 'ttsStop': ttsStop(); break;
    case 'side': openSide(el.getAttribute('data-tab')); break;
    case 'topMentor': openMentorEntry(); break;
    case 'homeMentor': homeFocusAct('mentor'); break;
    case 'homeLead': homeFocusAct('lead'); break;
    case 'homeRead': homeFocusAct('read'); break;
    case 'homeModel': case 'lxOpen': lxModalOpen(); break;
    case 'closeSide': closeSide(); break;
    case 'prevCh': prevCh(); break;
    case 'nextCh': nextCh(); break;
    case 'prevPg': prevPg(); break;
    case 'nextPg': nextPg(); break;
    case 'bmToggle': bmToggleCurrent(); break;
    case 'bmToggleSent': bmToggleSent(); break;
    case 'bmGo': bmGo(el.getAttribute('data-id')); break;
    case 'bmDel': bmDel(el.getAttribute('data-id')); break;
    case 'autoToggle': autoToggle(); break;
    case 'autoSlower': autoStepSpeed(-1); break;
    case 'autoFaster': autoStepSpeed(1); break;
    case 'homeTheme': {
      var htv = el.getAttribute('data-val');
      if (htv === 'dark'){ if (homeThemeFamily() !== 'dark') setTheme('night'); }
      else { if (homeThemeFamily() !== 'light') setTheme('paper'); }
      break;
    }
    case 'homeMode': setType('mode', el.getAttribute('data-val')); break;
    case 'homeLang': setType('lang', el.getAttribute('data-val')); break;
    case 'goCh': if (window.innerWidth <= 820) closeSide(); goChapter(parseInt(el.getAttribute('data-i'), 10)); break;
    case 'charPop': showCharPop(el.getAttribute('data-cid'), el.getBoundingClientRect()); break;
    case 'charPopFromGraph': {
      var gnode = $('#graphSvg [data-gnode="' + (window.CSS && CSS.escape ? CSS.escape(el.getAttribute('data-cid')) : el.getAttribute('data-cid')) + '"]');
      showCharPop(el.getAttribute('data-cid'), gnode ? gnode.getBoundingClientRect() : el.getBoundingClientRect());
      break;
    }
    case 'closePop': hidePop(); break;
    case 'closeModal': closeModal(); break;
    case 'ocrGo': { var ocrW = OCR.wait; OCR.wait = null; closeModal(); if (ocrW) ocrW(true); break; }
    case 'ocrStop': OCR.stop = true; ocrRefresh(); break;
    case 'confirmOK': { var cb = MODAL_CB; MODAL_CB = null; closeModal(); if (cb) cb(); break; }
    case 'doc': openDoc(el.getAttribute('data-doc')); break;
    case 'chkUpd': checkUpdate(); break;
    case 'openHub': openExt(HUB_URL); break;
    case 'openRepo': openExt(REPO_URL); break;
    case 'updGo': openExt(el.getAttribute('data-u')); break;
    case 'aiCfg': aiConfigModal(false); break;
    case 'aiPreset': aiFillPreset(parseInt(el.getAttribute('data-i'), 10)); break;
    case 'aiSite': openExt(el.getAttribute('data-u')); break;
    case 'aiSave': aiSaveFromModal(); break;
    case 'aiClear': aiClearAll(); break;
    case 'aiRewrite': aiRewriteFlow(); break;
    case 'aiSend': aiSendNow(); break;
    case 'aiRetry': aiSendNow(); break;
    case 'aiAdopt': aiAdoptNow(); break;
    case 'openRec': openBook(el.getAttribute('data-id')); break;
    case 'delRec': deleteRec(el.getAttribute('data-id')); break;
    case 'addDemo': addDemoFromAnywhere(); break;
    case 'addDemoOpen': addDemoFromAnywhere(); break;
    case 'mergeGo': {
      var src = el.getAttribute('data-cid');
      var dst = cpickResolve('merge');
      if (!dst){ toast(T('先在框里打字搜名字，点候选选中要并入的人物，再点这个按钮', 'Type in the box, tap a suggestion to pick the character, then press this button.'), 3200); break; }
      if (dst !== src) mergeCharacters(src, dst);
      break;
    }
    case 'gZoom': {
      var gz = el.getAttribute('data-z');
      if (gz === 'fit') gViewInit(); else gZoomBy(gz === 'in' ? 1.25 : 1 / 1.25);
      break;
    }
    case 'gPage': {
      GPAGE = Math.max(0, GPAGE + (parseInt(el.getAttribute('data-p'), 10) || 0));
      GINFO = null; renderGraph();
      break;
    }
    case 'graphExportPng': graphExportPNG(); break;
    case 'graphExportSvg': graphExportSVG(); break;
    case 'centerGo': {
      var cid = el.getAttribute('data-cid');
      S.graphCenter = cid; GINFO = null; GPAGE = 0; saveSettings();
      hidePop(); openSide('graph'); renderGraph(); setGraphHint();
      break;
    }
    case 'findGo': {
      var nm = el.getAttribute('data-cid');
      hidePop(); openSide('find');
      var fi = $('#findInput'); if (fi){ fi.value = nm; runFind(); }
      break;
    }
    case 'factGo': {
      var idx = parseInt(el.getAttribute('data-i'), 10), f = MODEL && MODEL.facts[idx];
      if (f && f.ev && f.ev[0] && typeof f.ev[0].ch === 'number' && f.ev[0].ch >= 0) jumpToQuote(f.ev[0].ch, f.ev[0].quote);
      else toast(T('这条关系没有定位到原文原句（手动填写时书里没找到）', 'This relation has no sentence located in the text.'), 2200);
      break;
    }
    case 'quoteGo': {
      var qch = parseInt(el.getAttribute('data-ch'), 10), qq = el.getAttribute('data-q') || '';
      if (window.innerWidth <= 820) closeSide();
      if (!isNaN(qch)) jumpToQuote(qch, qq);
      break;
    }
    case 'runFind': runFind(); break;
    case 'findGoRes': {
      var r = FIND[parseInt(el.getAttribute('data-i'), 10)];
      if (r){ goChapter(r.ch); setTimeout(function(){ revealPara(r.p, true); }, 30); }
      if (window.innerWidth <= 820) closeSide();
      break;
    }
    case 'szDec': changeSize(-1); break;
    case 'szInc': changeSize(1); break;
    case 'resetType': {
      var keep = {coShow: S.coShow, graphMode: S.graphMode, graphCenter: S.graphCenter, lang: S.lang, autoSpeed: S.autoSpeed};
      S = {}; for (var k in DEF) S[k] = DEF[k];
      S.coShow = keep.coShow; S.graphMode = keep.graphMode; S.graphCenter = keep.graphCenter; S.lang = keep.lang; S.autoSpeed = keep.autoSpeed;
      applySettings(); saveSettings(); try{ syncSysThemeUI(); volSyncNative(); }catch(e){} renderReader(true); applyLang(); toast(T('排版已恢复默认', 'Layout reset to defaults.'));
      break;
    }
    case 'savePara': savePara(); break;
    case 'cancelPara': cancelPara(); break;
    case 'repAll': replaceAllFlow($('#repFind') ? $('#repFind').value : '', $('#repWith') ? $('#repWith').value : '', '替换', 'Replaced'); break;
    case 'uniGo': replaceAllFlow($('#uniFrom') ? $('#uniFrom').value.trim() : '', $('#uniTo') ? $('#uniTo').value.trim() : '', '统一人名', 'Unified'); break;
    case 'mergeHint': openModal(T('合并误拆的人物', 'Merging a split character'), T('<p>如果同一个人被识别成了两条（例如本名和简称各算一个）：</p><ol><li>打开顶栏「人物」；</li><li>点开要并走的那一条，弹出人物卡；</li><li>在卡片底部下拉框里选中要保留的那个人，点「把 TA 并入所选人物」。</li></ol><p class="muted">合并只影响本机的分析结果，不改正文文字；之后所有出现位置都会按保留的人物统计、高亮和画关系。</p>', '<p>If one person was recognised twice (for example the full name and a short form):</p><ol><li>Open “People” on the top bar;</li><li>Click the entry you want to merge away to open its card;</li><li>At the bottom of the card choose the character to keep, then click “Merge into selected”.</li></ol><p class="muted">Merging only changes the analysis on this device and never edits the text; from then on every mention counts, highlights and draws relations under the name you kept.</p>')); break;
    case 'restoreOrig': restoreOrigFlow(); break;
    case 'expTxt': doExport('txt'); break;
    case 'expEpub': doExport('epub'); break;
    case 'expMd': doExport('md'); break;
    case 'expStory': doExport('story'); break;
    case 'expBackup': doExport('backup'); break;
    case 'setCenter': {
      var cid2 = el.getAttribute('data-cid');
      S.graphCenter = cid2; saveSettings(); GINFO = null; GPAGE = 0; renderGraph(); setGraphHint();
      break;
    }
    case 'shAssign': assignModal(el.getAttribute('data-id')); break;
    case 'shNew': openPrompt(T('新建书架', 'New shelf'), T('书架名称（最多 24 字）', 'Shelf name (up to 24 characters)'), '', T('例如：历史 / 待读 / 网文', 'e.g. History / To read'), function(v){
      var ns = shCreate(v);
      if (!ns){ toast(T('名称不能为空', 'Name cannot be empty.')); openShelf(); return; }
      SH.cur = ns.id; openShelf();
      toast(T('已新建书架「{1}」，点书的「书架」按钮把书归进来', 'Shelf “{1}” created — use a book’s “Shelves” button to put it here.', ns.name), 2600);
    }); break;
    case 'shPick': SH.cur = el.getAttribute('data-id') || 'all'; SH.q = ''; SH.hits = []; SH.hq = ''; SH.qseq++; SH.sel = {}; var sq0 = $('#shQ'); if (sq0) sq0.value = ''; shRefresh(); break;
    case 'shRename': if (SH.cur === 'all') break; {
      var sr0 = shById(SH.cur); if (!sr0) break;
      openPrompt(T('书架改名', 'Rename shelf'), T('新的名称（最多 24 字）', 'New name (up to 24 characters)'), sr0.name, '', function(v){
        if (!shRename(SH.cur, v)) toast(T('改名为空，或和已有书架重名', 'Name is empty or already used by another shelf.'));
        openShelf();
      });
      break;
    }
    case 'shClear': if (SH.cur === 'all') break; {
      var sc0 = shById(SH.cur); if (!sc0) break;
      openConfirm(T('清空书架「{1}」？', 'Clear shelf “{1}”?', escHtml(sc0.name)), T('只清空这个书架的归类，<b>不会删除书</b>；书仍留在「全部」里。', 'Only the labels in this shelf are removed — <b>no book is deleted</b>; they stay in “All”.'), T('清空', 'Clear'), function(){
        shClear(SH.cur); toast(T('已清空书架（书还在）', 'Shelf cleared (books kept).')); openShelf();
      });
      break;
    }
    case 'shDelShelf': if (SH.cur === 'all') break; {
      var sd0 = shById(SH.cur); if (!sd0) break;
      openConfirm(T('删除书架「{1}」？', 'Delete shelf “{1}”?', escHtml(sd0.name)), T('只删除这个分类标签，<b>不会删除书</b>；书仍留在「全部」里。', 'Only this label is deleted — <b>no book is removed</b>; they stay in “All”.'), T('删除书架', 'Delete shelf'), function(){
        shDelete(SH.cur); SH.cur = 'all'; toast(T('已删除书架（书还在）', 'Shelf deleted (books kept).')); openShelf();
      });
      break;
    }
    case 'shRemoveFrom': {
      var rb0 = el.getAttribute('data-id');
      if (SH.cur !== 'all'){ shUnassign(rb0, SH.cur); shRefresh(); toast(T('已移出当前书架（书还在「全部」里）', 'Removed from this shelf (still in “All”).')); }
      break;
    }
    case 'asSave': {
      var abid = el.getAttribute('data-id'), aids = [];
      $$('.as-cb:checked').forEach(function(c){ aids.push(c.value); });
      var anw = $('#asNew') ? $('#asNew').value.trim() : '';
      if (anw){ var ans = shCreate(anw); if (ans && aids.indexOf(ans.id) < 0) aids.push(ans.id); }
      shSetBook(abid, aids);
      closeModal();
      toast(T('已保存归类', 'Shelves saved.'));
      openShelf();
      break;
    }
    case 'promptOK': {
      var pcb = PROMPT_CB; PROMPT_CB = null;
      var pv = $('#prIn') ? $('#prIn').value : '';
      closeModal();
      if (pcb) pcb(pv);
      break;
    }
    case 'promptCancel': PROMPT_CB = null; closeModal(); openShelf(); break;
    case 'pplMore': PEOPLE_ALL = true; renderPeopleList(); break;
    case 'pplLess': PEOPLE_ALL = false; renderPeopleList(); break;
    case 'pplClear': PEOPLE_Q = ''; renderPeople(); break;
    case 'ignoreName': ignoreName(el.getAttribute('data-cid')); break;
    case 'unignoreAll': unignoreAll(); break;
    case 'stPrev': if (ST_WIN){ ST_WIN.a = Math.max(0, ST_WIN.a - 21); ST_WIN.b = Math.max(ST_WIN.a, ST_WIN.a + 40); } renderStory(); break;
    case 'stNext': if (ST_WIN){ var stN = BOOK ? BOOK.chapters.length - 1 : 0; ST_WIN.a = Math.min(stN, ST_WIN.a + 21); ST_WIN.b = Math.min(stN, ST_WIN.a + 40); } renderStory(); break;
    case 'stHere': ST_WIN = null; renderStory(); break;
    case 'mkColor': applyMark(el.getAttribute('data-c')) && banduRefreshNotes(); break;
    case 'mkNote': openNoteModal(); break;
    case 'mkNoteSave': saveNoteNow(); break;
    case 'mkOff': removeMarkRange(); banduRefreshNotes(); break;
    case 'mkCopy': copySentence(); break;
    case 'mkBm': bmToggleSent(); break;
    case 'mkTag': if (el) el.classList.toggle('on'); break;
    case 'mkNoteColor': {
      var mmc = markById(MK_NOTE_ID);
      if (mmc){
        mmc.color = el.getAttribute('data-c') || 'yellow'; mmc.ts = Date.now(); markSave();
        $$('#mkNoteDots .mk-dot').forEach(function(b){ b.classList.toggle('on', b === el); });
        if (BOOK && mmc.ch === cur.ch) refreshPara(mmc.ch, mmc.p);
        if (SENT) showSBar();
      }
      break;
    }
    case 'mkNoteDel': {
      var dmid = el.getAttribute('data-id'), dm = markById(dmid);
      closeModal();
      if (dm){
        MARKS = MARKS.filter(function(x){ return x.id !== dm.id; });
        markSave();
        if (SENT && SENT.ch === dm.ch) refreshPara(dm.ch, dm.p);
        showSBar(); banduRefreshNotes();
        toast(T('已删除这条划线', 'Highlight deleted.'));
      }
      break;
    }
    case 'sbClose': clearSentence(); break;
    case 'sbExplain': explainSentence(SENT); break;
    case 'expAgain': explainAgain(); break;
    case 'sbWord': {
      var sw0 = '';
      if (SENT) sw0 = wordAt(SENT.text, (typeof SENT.off === 'number' ? SENT.off : 0) - SENT.s);
      else if (EXP_SENT) sw0 = '';
      askModal('', sw0);
      break;
    }
    case 'sbAsk': askModal('', ''); break;
    case 'askSend': askSendNow(); break;
    case 'bdTerm': showBdTerm(el.getAttribute('data-w')); break;
    case 'dictPop': dictPop(el.getAttribute('data-w')); break;
    case 'dictAsk': if (window.innerWidth <= 820) closeModal(); else closeModal(); askModal('', el.getAttribute('data-w') || ''); break;
    case 'termFind': termFindInBook(el.getAttribute('data-w')); break;
    case 'ntGo': {
      var ngm = markById(el.getAttribute('data-id'));
      if (ngm){ hidePop(); if (window.innerWidth <= 820) closeSide(); openSentenceOnMark(ngm); }
      break;
    }
    case 'ntDel': {
      var ndm = markById(el.getAttribute('data-id'));
      if (ndm){
        var sIdx = SENT, keep = !!sIdx;
        MARKS = MARKS.filter(function(x){ return x.id !== ndm.id; });
        markSave();
        if (SENT && SENT.ch === ndm.ch) refreshPara(ndm.ch, ndm.p);
        if (keep && SENT) showSBar();
        banduRefreshNotes();
        toast(T('已删除这条划线', 'Highlight deleted.'));
      }
      break;
    }
    case 'ntEdit': ntEdit(el.getAttribute('data-id')); break;
    case 'ntFilter': {
      NTQ.col = el.getAttribute('data-col') || 'all';
      $$('#bdNotes .nt-f[data-col]').forEach(function(b){ b.classList.toggle('on', b === el); });
      ntRefreshBody();
      break;
    }
    case 'ntOnly': {
      NTQ.only = !NTQ.only;
      if (el) el.classList.toggle('on', NTQ.only);
      ntRefreshBody();
      break;
    }
    case 'expNotes': exportNotes(); break;
    case 'bdCur': bdStart('cur'); break;
    case 'bdNext5': bdStart('next5'); break;
    case 'bdAll': bdStart('all'); break;
    case 'bdPause': bdPause(); break;
    case 'bdClear': bdClearAll(); break;
    case 'bdCfg': aiConfigModal(false); break;
    case 'ctxPerson': explainPerson(el.getAttribute('data-name'), SENT || null); break;
    case 'perAgain': if (PER_LAST) personRun(PER_LAST.name, PER_LAST.s, true); break;
    case 'roleChat': {
      var rcn = el.getAttribute('data-name') || '';
      var rcid = el.getAttribute('data-cid') || '';
      if (!rcn && rcid && MODEL && MODEL.byId && MODEL.byId[rcid]) rcn = MODEL.byId[rcid].name;
      if (rcn) roleOpen(rcn);
      break;
    }
    case 'rcSend': roleSend(); break;
    case 'rcClear': roleClear(); break;
    case 'vpDownload': vpDownload(el.getAttribute('data-pack')); break;
    case 'vpCancel': vpCancel(); break;
    case 'vpUse': vpUse(el.getAttribute('data-pack')); break;
    case 'vpOff': vpOff(); break;
    case 'vpDelete': vpDelete(el.getAttribute('data-pack')); break;
    case 'vpSel': vpSel(el.getAttribute('data-v')); break;
    case 'ctxFindWord': findInBookWord(el.getAttribute('data-w') || ''); break;
    case 'ctxCopySel': copySelection(); break;
    case 'ctxAskWord': askModal('', el.getAttribute('data-w') || ''); break;
    case 'ctxTheme': toggleDayNight(); break;
    case 'ctxMode': togglePageMode(); break;
    case 'ctxOpenFind': openFindPane(); break;
    case 'aiLocal': aiFillLocal(parseInt(el.getAttribute('data-i'), 10)); break;
    case 'aiProbe': aiProbeRun(); break;
    case 'lxUse': lxUsePreset(el.getAttribute('data-k') || 'main'); break;
    case 'lxStop': lxStop(); break;
    case 'lxCancel': lxCancel(); break;
    case 'aiPickModel': {
      var am = $('#aiModel'); if (am) am.value = el.getAttribute('data-m') || '';
      $$('.ai-probe-chip').forEach(function(b){ b.classList.toggle('on', b === el); });
      break;
    }
    case 'aiCopyCmd': copyPlain(el.getAttribute('data-cmd') || '', T('已复制安装命令', 'Install command copied.')); break;
    case 'ctxTts': { var ctw = el.getAttribute('data-where') || ''; ctxHide(); ctxTtsRun(ctw); break; }
    case 'ctxSelColor': { var csc = el.getAttribute('data-c'); ctxHide(); applySelMark(csc, CTX_SEL_INFO || selInfo()); break; }
    case 'ctxSelNote': { var csn = CTX_SEL_INFO || selInfo(); ctxHide(); selNoteOpen(csn); break; }
    case 'ctxSelTts': { var cst = CTX_SEL_INFO || selInfo(); ctxHide(); ttsFromSel(cst); break; }
    case 'selColor': applySelMark(el.getAttribute('data-c'), SELBAR.info || selInfo()); break;
    case 'selNote': selNoteOpen(SELBAR.info || selInfo()); break;
    case 'selTts': ttsFromSel(SELBAR.info || selInfo()); break;
    case 'selBio': { var sbCid = el.getAttribute('data-cid'); hideSelBar(); if (sbCid) bioOpen(sbCid, false); break; }
    case 'selAsk': { var saw = el.getAttribute('data-w') || ''; hideSelBar(); clearSelNow(); askModal('', saw); break; }
    case 'sbSelPara': {
      if (!SENT) break;
      var spp = SENT.p, ssc = SENT.ch;
      clearSentence();
      if (ssc === cur.ch) setTimeout(function(){ if (BOOK && cur.ch === ssc) selectParaText(spp); }, 40);
      break;
    }
    case 'selCopy': {
      var sct = '';
      try{ sct = String(window.getSelection() || '').trim(); }catch(err){}
      if (!sct && SELBAR.info) sct = SELBAR.info.text;
      hideSelBar(); clearSelNow();
      if (sct) copyPlain(sct, T('已复制选中的文字', 'Selection copied.')); else toast(T('没有选中的文字', 'Nothing selected.'));
      break;
    }
    /* 0.18–0.20 导师团 */
    case 'mtAsk': mtAskOpen(SENT); break;
    case 'mtRound': mtRoundOpen(SENT); break;
    case 'mtSoc': mtSocOpen(SENT); break;
    case 'mqOpen': mtQuizOpen(cur.ch); break;
    case 'mtReview': mtReviewOpen(); break;
    case 'mtRecords': mtRecordsOpen(); break;
    case 'mtPick': mtAskPick(el.getAttribute('data-mid')); break;
    case 'mtStarter': mtAskStarter(parseInt(el.getAttribute('data-i'), 10) || 0); break;
    case 'mtSend': mtAskSend(); break;
    case 'mtStop': mtAskStop(); break;
    case 'mtEv': mtAskEvToggle(); break;
    case 'mtCopy': mtAskCopy(); break;
    case 'mtSaveNote': mtAskSaveNote(); break;
    case 'mtCustomSave': mtCustomSaveFromForm(el); break;
    case 'mtQuote': {
      var mqC = parseInt(el.getAttribute('data-ch'), 10), mqQ = el.getAttribute('data-q') || '';
      closeModal();
      if (!isNaN(mqC)) jumpToQuote(mqC, mqQ);
      break;
    }
    case 'mtRecView': mtRecView(parseInt(el.getAttribute('data-i'), 10) || 0); break;
    case 'mtRecGo': {
      var mgC = parseInt(el.getAttribute('data-ch'), 10), mgQ = el.getAttribute('data-q') || '';
      if (!isNaN(mgC)) jumpToQuote(mgC, mgQ);
      break;
    }
    case 'mtRecCopy': {
      var mrcR = MT_REC.list && MT_REC.list[parseInt(el.getAttribute('data-i'), 10) || 0];
      if (mrcR && mrcR.a) copyPlain(String(mrcR.a), T('已复制回答', 'Answer copied.'));
      break;
    }
    case 'mtExportRecords': mtExportRecords(); break;
    case 'mtExportNote': exportLeadNote(); break;
    case 'rtStart': mtRoundSend(); break;
    case 'rtLeadCopy': mtLeadCopy(); break;
    case 'rtLeadExport': mtLeadExport(); break;
    case 'rtStop': mtRoundStop(); break;
    case 'rtCopy': {
      var rce = el.getAttribute('data-i');
      var rri = (rce != null && rce !== '') ? parseInt(rce, 10) : -1;
      if (rri >= 0 && MT_REC.list && MT_REC.list[rri]){
        var rrec = MT_REC.list[rri];
        copyPlain(mtRoundRecordText({ ch: rrec.ch, text: rrec.text }, { q: rrec.q, views: rrec.views, reviews: rrec.reviews, lead: rrec.lead ? { data: rrec.lead } : null, leadRaw: rrec.leadRaw }), T('已复制圆桌纪要', 'Roundtable summary copied.'));
      } else mtRoundCopy();
      break;
    }
    case 'rtSaveNote': mtRoundSaveNote(); break;
    case 'rtExport': mtRoundExport(); break;
    case 'mqAgain': mtQuizRun(true); break;
    case 'mqCopy': mtQuizCopy(); break;
    case 'mqHint': mtQuizToggle('hint', parseInt(el.getAttribute('data-i'), 10) || 0, el); break;
    case 'mqRef': mtQuizToggle('ref', parseInt(el.getAttribute('data-i'), 10) || 0, el); break;
    case 'mqStop': mtQuizStop(); break;
    case 'mtReviewRun': mtReviewRun(true); break;
    case 'mtReviewStop': mtReviewStop(); break;
    case 'mtReviewCopy': mtReviewCopy(); break;
    case 'mtReviewExport': mtReviewExport(); break;
    case 'socPick': mtSocPick(el.getAttribute('data-mid')); break;
    case 'socSend': mtSocSend(); break;
    case 'socSum': mtSocSum(); break;
    case 'socStop': mtSocStop(); break;
    case 'selMentor': {
      var smI = SELBAR.info || selInfo();
      hideSelBar(); clearSelNow();
      if (smI) mtAskOpen(mtSentFromSel(smI)); else toast(T('先选中一段文字，再问导师。', 'Select some text first, then ask a mentor.'));
      break;
    }
    case 'selRound': {
      var srI = SELBAR.info || selInfo();
      hideSelBar(); clearSelNow();
      if (srI) mtRoundOpen(mtSentFromSel(srI), true); else toast(T('先选中一段文字，再开导师圆桌。', 'Select some text first, then open the roundtable.'));
      break;
    }
    case 'ctxAskMentor': {
      var cmI = CTX_SEL_INFO || selInfo();
      ctxHide();
      if (cmI) mtAskOpen(mtSentFromSel(cmI)); else toast(T('先选中一段文字，再问导师。', 'Select some text first, then ask a mentor.'));
      break;
    }
    case 'ctxRound': {
      var crI = CTX_SEL_INFO || selInfo();
      ctxHide();
      if (crI){ clearSelNow(); mtRoundOpen(mtSentFromSel(crI), true); }
      else toast(T('先选中一段文字，再开导师圆桌。', 'Select some text first, then open the roundtable.'));
      break;
    }
    /* 1.0 本机模型 · 人物 / 关系 / 脉络 */
    case 'bioOpen': bioOpen(el.getAttribute('data-cid'), false); break;
    case 'bioAddRel': {
      var barcid = el.getAttribute('data-cid') || '';
      try{ if (BIO && BIO.busy){ BIO.stopped = true; try{ if (BIO.ctl) BIO.ctl.abort(); }catch(e){} BIO.busy = false; } }catch(e){}
      relEditOpen(barcid, '');
      break;
    }
    case 'bioPick': hideSelBar(); bioOpen(el.getAttribute('data-cid'), false); break;
    case 'bioHub': bioHubOpen(); break;
    case 'bioHubClear': BIO_HUB.q = ''; var bhq = $('#bioHubQ'); if (bhq) bhq.value = ''; bioHubListHTML(); break;
    case 'bioExport': bioExport(); break;
    case 'bioExportAll': bioExportAll(); break;
    case 'bioAgain': bioAgain(el.getAttribute('data-cid')); break;
    case 'bioStop': bioStopNow(); break;
    case 'bioCopy': bioCopy(); break;
    case 'bioSave': bioSave(); break;
    case 'relRead': relRead(el.getAttribute('data-a') || '', el.getAttribute('data-b') || '', false); break;
    /* 1.3 人物关系图：模型抽取 + 手动编辑 */
    case 'relAIOpen': relAIOpen(); break;
    case 'relAIRun': relAIRun(); break;
    case 'relAIStop': relAIStop(); break;
    case 'relAIClear': relAIClear(); break;
    case 'relEditOpen': relEditOpen(el.getAttribute('data-cid') || '', ''); break;
    case 'relEditSave': relEditSave(); break;
    case 'relEdit': relEditFactOpen(parseInt(el.getAttribute('data-i'), 10)); break;
    case 'relPickItem': relPickChoose(el.getAttribute('data-which') || 'a', el.getAttribute('data-cid') || ''); break;
    case 'cpickItem': cpickChoose(el.getAttribute('data-key') || 'mk', el.getAttribute('data-cid') || ''); break;
    case 'aliasRowAdd': aliasRowAdd(); break;
    case 'aliasRowDel': aliasRowDel(el); break;
    case 'relWordPick': { var rwi = $('#relEditWord'); if (rwi){ rwi.value = el.getAttribute('data-w') || ''; try{ rwi.focus(); }catch(e){} } break; }
    case 'relDel': relDeleteFactAt(parseInt(el.getAttribute('data-i'), 10)); break;
    case 'pplAddOpen': pplAddOpen(); break;
    case 'pplAddSave': pplAddSave(); break;
    case 'aliasEditOpen': aliasEditOpen(el.getAttribute('data-cid') || ''); break;
    case 'aliasSave': aliasSave(el); break;
    case 'ctxMarkName': markNameOpen(el.getAttribute('data-w') || ''); break;
    case 'ctxChar': { var ccid = el.getAttribute('data-cid'); ctxHide(); hideSelBar(); if (ccid) showCharPop(ccid, null); break; }
    case 'ctxBio': { var bcid = el.getAttribute('data-cid'); ctxHide(); hideSelBar(); if (bcid) bioOpen(bcid, false); break; }
    case 'markNameSave': markNameSave(); break;
    case 'markNameMerge': markNameMerge(); break;
    case 'rrAgain': relRead(RR.a, RR.b, true); break;
    case 'rrStop': relStopNow(); break;
    case 'rrCopy': relCopy(); break;
    case 'rrSave': relSave(); break;
    case 'paOpen': paOpen(el.getAttribute('data-cid')); break;
    case 'paQuick': paQuick(el.getAttribute('data-q') || ''); break;
    case 'paSend': paSend(); break;
    case 'paStop': paStopNow(); break;
    case 'paCopy': paCopy(); break;
    case 'paSave': paSave(); break;
    case 'paAgain': paAgain(); break;
    case 'stNote': stNote(parseInt(el.getAttribute('data-ci'), 10), el.getAttribute('data-again') === '1'); break;
    case 'stNoteStop': stNoteStop(parseInt(el.getAttribute('data-ci'), 10)); break;
    case 'stNoteCopy': stNoteCopy(parseInt(el.getAttribute('data-ci'), 10)); break;
    case 'dayReview': dayReview(); break;
    case 'drGo': { var dm1 = markById(el.getAttribute('data-id')); closeModal(); if (dm1) openSentenceOnMark(dm1); break; }
    case 'drEdit': { var dm2 = markById(el.getAttribute('data-id')); closeModal(); if (dm2) ntEdit(dm2.id); break; }
    case 'expStudy': exportStudy(); break;
    case 'expLeadNote': exportLeadNote(); break;
    case 'ntTag': {
      var ntg = el.getAttribute('data-tag') || '';
      NTQ.tag = (NTQ.tag === ntg) ? '' : ntg;
      var nbox0 = $('#bdNotes');
      if (nbox0) nbox0.innerHTML = notesTabHTML(); else ntRefreshBody();
      break;
    }
    default: break;
  }
}
function bindGlobal(){
  try{ gBindView(); }catch(e){}
  // delegated clicks
  document.addEventListener('click', function(e){
    var t = e.target;
    if (!t || !t.closest) return;
    var a = t.closest('[data-act]');
    if (a){ if (typeof ctxHide === 'function' && t.closest('#ctxMenu')) ctxHide(); handleAct(a.getAttribute('data-act'), a); return; }
    var stab = t.closest('.stab');
    if (stab){ SIDE_TAB = stab.getAttribute('data-stab'); renderPane(SIDE_TAB); return; }
    var gmode = t.closest('#gModeSeg button');
    if (gmode){ S.graphMode = gmode.getAttribute('data-gmode'); saveSettings(); GPAGE = 0; GINFO = null; renderGraph(); setGraphHint(); return; }
    var gn = t.closest('[data-gnode]');
    if (gn){ showGraphInfo('node', gn.getAttribute('data-gnode')); return; }
    var ge = t.closest('[data-gedge]');
    if (ge){ showGraphInfo('edge', ge.getAttribute('data-gedge')); return; }
    var gc = t.closest('[data-gco]');
    if (gc){ showGraphInfo('co', parseInt(gc.getAttribute('data-gco'), 10)); return; }
    var btw = t.closest('.bt');
    if (btw){ showBdTerm(btw.getAttribute('data-w')); return; }
    var mkh = t.closest('.mk');
    if (mkh){ var mko = markById(mkh.getAttribute('data-mid')); if (mko) openSentenceOnMark(mko); return; }
    var cn = t.closest('.cname');
    if (cn){
      var cid = cn.getAttribute('data-cid');
      var pop = $('#pop');
      if (!pop.classList.contains('hidden') && pop.getAttribute('data-cid') === cid){ hidePop(); return; }
      // mark focused name
      $$('.cname.on').forEach(function(x){ x.classList.remove('on'); });
      cn.classList.add('on');
      showCharPop(cid, cn.getBoundingClientRect());
      return;
    }
    // typePop controls
    var segBtn = t.closest('#typePop .seg button, #ttsPop .seg button');
    if (segBtn){
      var key = segBtn.parentNode.getAttribute('data-key');
      setType(key, segBtn.getAttribute('data-val'));
      return;
    }
    var thBtn = t.closest('#themeBtns button');
    if (thBtn){ setTheme(thBtn.getAttribute('data-theme')); return; }
    // outside clicks
    if (!t.closest('.rel-pick')) relPickClose();
    var pop2 = $('#pop');
    if (pop2 && !pop2.classList.contains('hidden') && !t.closest('#pop')){
      if (!t.closest('.cname')){ hidePop(); $$('.cname.on').forEach(function(x){ x.classList.remove('on'); }); }
    }
    if (!t.closest('#typePop') && !t.closest('[data-act="toggleType"]')){ var tp = $('#typePop'); if (tp) tp.classList.add('hidden'); }
    if (!t.closest('#ttsPop') && !t.closest('[data-act="openTtsSet"]')){ var tpp = $('#ttsPop'); if (tpp) tpp.classList.add('hidden'); }
    if (!t.closest('#menuPop') && !t.closest('[data-act="toggleMenu"]')){ var mp = $('#menuPop'); if (mp) mp.classList.add('hidden'); }
    if (!t.closest('#themePop') && !t.closest('[data-act="toggleThemePop"]')){ var tp2 = $('#themePop'); if (tp2) tp2.classList.add('hidden'); }
    if (typeof ctxHide === 'function' && !t.closest('#ctxMenu')) ctxHide();
  });

  // modal mask backdrop
  $('#modalMask').addEventListener('click', function(e){ if (e.target === this) closeModal(); });

  // change events
  document.addEventListener('change', function(e){
    var t = e.target;
    if (t.id === 'rtReview'){ if (MT_RT){ MT_RT.review = !!t.checked; var rte = $('#rtEst'); if (rte) rte.textContent = mtRoundEst(); } }
    else if (t.id === 'optHL'){ S.highlight = !!t.checked; applySettings(); saveSettings(); if (BOOK) renderReader(true); }
    else if (t.id === 'gCo'){ S.coShow = !!t.checked; saveSettings(); renderGraph(); setGraphHint(); }
    else if (t.name === 'relScope'){ try{ relAIHint(); }catch(e){} }
    else if (t.id === 'gCenter'){ S.graphCenter = t.value; saveSettings(); GINFO = null; GPAGE = 0; renderGraph(); setGraphHint(); }
    else if (t.id === 'gLimit'){ GLIMIT = (t.value === 'top' ? null : t.value); GINFO = null; GPAGE = 0; renderGraph(); setGraphHint(); }
    else if (t.id === 'ttsVoiceSel'){ S.ttsVoice = t.value || ''; saveSettings(); }
    else if (t.id === 'shSort'){ SH.sort = t.value; var sl1 = $('#shList'); if (sl1) sl1.innerHTML = shListHTML(); }
    else if (t.id === 'optIndent'){ S.indent = !!t.checked; applySettings(); saveSettings(); if (BOOK) renderReader(true); }
    else if (t.id === 'optJustify'){ S.justify = !!t.checked; applySettings(); saveSettings(); if (BOOK) renderReader(true); }
    else if (t.id === 'optSysTheme' || t.id === 'optSysTheme2'){ S.sysTheme = !!t.checked; if (S.sysTheme){ if (themeFam(S.theme) === 'dark') S.lastDark = S.theme; else S.lastLight = S.theme; applySysTheme(true); } applySettings(); saveSettings(); }
    else if (t.id === 'optVolTurn'){ S.volTurn = !!t.checked; saveSettings(); volSyncNative(); }
    else if (t.id === 'file'){
      // 先拷成数组再清空 value：FileList 是实时的，value='' 会立刻把它清空（0.4.0 导入没反应的原因）
      var files = Array.prototype.slice.call(t.files || []);
      t.value = '';
      if (files.length) importFiles(files);
    }
    else if (t.id === 'dirFile'){
      var dfiles = Array.prototype.slice.call(t.files || []);
      t.value = '';
      if (dfiles.length) importFolderList(dfiles, '');
    }
    else if (t.classList && t.classList.contains('sh-sel-cb')){
      var sbid = t.getAttribute('data-id');
      if (t.checked) SH.sel[sbid] = true; else delete SH.sel[sbid];
      shBatchToggleBar();
    }
  });

  // live search inputs (people / shelf)
  document.addEventListener('input', function(e){
    var t = e.target; if (!t) return;
    if (t.id === 'pplQ'){ PEOPLE_Q = t.value; renderPeopleList(); }
    else if (t.id === 'mkNameTarget'){ cpickRender('mk'); }
    else if (t.id === 'mergeSel'){ cpickRender('merge'); }
    else if (t.id === 'bioHubQ'){ BIO_HUB.q = t.value; bioHubListHTML(); }
    else if (t.id === 'relScopeIn'){ try{ relAIHint(); }catch(e){} }
    else if (t.id === 'shQ'){ SH.q = t.value; var sl0 = $('#shList'); if (sl0) sl0.innerHTML = shListHTML(); clearTimeout(shQTimer); shQTimer = setTimeout(function(){ shSearchMarks(); }, 180); }
    else if (t.id === 'ntQ'){ NTQ.q = t.value; ntRefreshBody(); }
  });

  document.addEventListener('focusin', function(e){
    var t = e.target; if (!t) return;
    if (t.id === 'mkNameTarget'){ cpickRender('mk'); }
    else if (t.id === 'mergeSel'){ cpickRender('merge'); }
  });

  // click on reader: paragraph popover + double-click edit
  var reader = $('#reader');
  // 0.15 选区浮条：拖选（或长按选字）后浮出划线条
  var SEL_T = 0;
  document.addEventListener('selectionchange', function(){
    if (SEL_T){ clearTimeout(SEL_T); SEL_T = 0; }
    SEL_T = setTimeout(function(){
      SEL_T = 0;
      if (!BOOK || cur.edit !== null || MODAL_OPEN()){ hideSelBar(); return; }
      var whole = $('#ctxMenu'); if (whole && !whole.classList.contains('hidden')) return;
      var ae = document.activeElement;
      if (ae && /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName || '')){ hideSelBar(); return; }
      var inf = selInfo();
      if (inf) showSelBar(inf);
      else if (Date.now() - (SELBAR.hold || 0) > 700) hideSelBar();
    }, 130);
  });
  document.addEventListener('mousedown', function(e){
    var t = e.target;
    if (t && t.closest && t.closest('#selBar')){ SELBAR.hold = Date.now(); e.preventDefault(); }
  }, true);
  document.addEventListener('touchstart', function(e){
    var t = e.target;
    if (t && t.closest && t.closest('#selBar')){ SELBAR.hold = Date.now(); }
  }, {capture: true, passive: true});
  reader.addEventListener('dblclick', function(e){
    cancelTapTurn();
    if (!BOOK) return;
    var t = e.target;
    if (!t || !t.closest) return;
    if (t.closest('.cname') || t.closest('.editbar') || t.classList.contains('editing')) return;
    var p = t.closest('p.para');
    if (!p || p.classList.contains('empty')) return;
    if (cur.edit !== null) return;
    var pIdx = parseInt(p.getAttribute('data-p'), 10);
    if (isNaN(pIdx)) return;
    beginEdit(pIdx, p);
  });
  // pointer: tap left/right to turn pages (touch), tap zones on mouse, long-press to edit (touch)
  var PST = {id: null, x: 0, y: 0, t: 0, timer: 0, moved: false, long: false, suppress: false, para: null, type: ''};
  function pClear(){ if (PST.timer){ clearTimeout(PST.timer); PST.timer = 0; } }
  reader.addEventListener('pointerdown', function(e){
    if (e.pointerType === 'touch'){ TOUCH_MODE = true; var hh = document.documentElement; if (hh && !hh.classList.contains('touch')) hh.classList.add('touch'); }
    cancelTapTurn();
    if (AUTO.on) autoStop();
    if (e.button === 0 || e.pointerType === 'touch') hideSelBar();
    var t = e.target;
    var inter = !!(t && t.closest && t.closest('.cname, .bt, .mk, .editbar, button, a, input, textarea, select, .editing'));
    var blocked = !BOOK || cur.edit !== null || MODAL_OPEN() || popShown() || dropsOpen() || inter || (typeof e.button === 'number' && e.button !== 0);
    PST.id = e.pointerId; PST.x = e.clientX; PST.y = e.clientY; PST.t = Date.now();
    PST.moved = false; PST.long = false; PST.suppress = blocked; PST.para = null; PST.type = e.pointerType || '';
    pClear();
    if (blocked) return;
    if ((e.pointerType === 'touch' || TOUCH_MODE) && S.mode === 'paged'){
      var p = t && t.closest ? t.closest('p.para') : null;
      if (p && !p.classList.contains('empty')){
        PST.para = p;
        PST.timer = setTimeout(function(){
          PST.timer = 0;
          if (!BOOK || cur.edit !== null || MODAL_OPEN() || popShown() || dropsOpen()) return;
          if (hasSelNow()) return;
          var idx = parseInt(PST.para.getAttribute('data-p'), 10);
          if (isNaN(idx)) return;
          PST.long = true; PST.suppress = true;
          hidePop(); clearNameOn(); closeDrops();
          var pe = $('#reader .para[data-p="' + idx + '"]');
          if (pe) beginEdit(idx, pe);
        }, 520);
      }
    }
  });
  reader.addEventListener('pointermove', function(e){
    if (PST.id !== e.pointerId) return;
    if (Math.abs(e.clientX - PST.x) > 10 || Math.abs(e.clientY - PST.y) > 10){ PST.moved = true; pClear(); }
  });
  reader.addEventListener('pointercancel', function(e){
    if (PST.id === e.pointerId){ pClear(); PST.id = null; }
  });
  reader.addEventListener('pointerup', function(e){
    if (PST.id !== e.pointerId) return;
    pClear();
    var dt = Date.now() - PST.t, dx = e.clientX - PST.x, dy = e.clientY - PST.y;
    var touch = (e.pointerType === 'touch') || TOUCH_MODE;
    var sup = PST.suppress, lng = PST.long;
    PST.id = null;
    if (!BOOK || cur.edit !== null || MODAL_OPEN() || lng) return;
    if (sup || popShown() || dropsOpen()) return;
    function hasSel(){ try{ return !!(window.getSelection && String(window.getSelection()).length); }catch(err){ return false; } }
    if (S.mode !== 'paged'){
      // 滚动模式：轻点句子 → 句读卡
      if (Math.abs(dx) < 10 && Math.abs(dy) < 10 && dt < 650 && !hasSel()) openSentenceAt(e.clientX, e.clientY);
      return;
    }
    if (touch){
      if (Math.abs(dx) < 12 && Math.abs(dy) < 12 && dt < 650){
        if (isMidTap(e.clientX, e.clientY)){ if (!hasSel()) openSentenceAt(e.clientX, e.clientY); }
        else { var dir = readerZone(e.clientX, e.clientY); if (dir) tapTurn(dir); }
      } else if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.4 && dt < 800){
        tapTurn(dx < 0 ? 1 : -1);
      }
    } else if (Math.abs(dx) < 6 && Math.abs(dy) < 6 && dt < 600){
      if (isMidTap(e.clientX, e.clientY)){
        if (!hasSel()) openSentenceAt(e.clientX, e.clientY);
        return;
      }
      var dir2 = readerZone(e.clientX, e.clientY);
      if (dir2){
        TAP_TIMER = setTimeout(function(){
          TAP_TIMER = null;
          if (!BOOK || S.mode !== 'paged' || cur.edit !== null || MODAL_OPEN() || popShown() || dropsOpen()) return;
          if (hasSel()) return;
          tapTurn(dir2);
        }, 260);
      }
    }
  });
  reader.addEventListener('contextmenu', function(e){
    if (TOUCH_MODE || COARSE) e.preventDefault();
  });

  // scroll tracking in scroll mode
  reader.addEventListener('scroll', function(){
    if (S.mode === 'scroll') hideSelBar();
    if (!BOOK || S.mode !== 'scroll') return;
    var max = Math.max(1, reader.scrollHeight - reader.clientHeight);
    cur.frac = Math.max(0, Math.min(1, reader.scrollTop / max));
    updateBar(); saveProgressSoon();
  }, {passive: true});
  reader.addEventListener('wheel', function(){ if (AUTO.on) autoStop(); }, {passive: true});

  // find input enter
  document.addEventListener('keydown', function(e){
    var t = e.target; var tag = (t && t.tagName) ? t.tagName.toLowerCase() : '';
    if (tag === 'input' || tag === 'textarea' || tag === 'select' || (t && t.isContentEditable)){
      if (e.key === 'Enter' && t.id === 'findInput'){ e.preventDefault(); runFind(); }
      if (e.key === 'Enter' && t.id === 'prIn'){ e.preventDefault(); var pb0 = document.querySelector('#modalMask [data-act="promptOK"]'); if (pb0) handleAct('promptOK', pb0); return; }
      if (e.key === 'Enter' && t.id === 'asNew'){ e.preventDefault(); var ab0 = document.querySelector('#modalMask [data-act="asSave"]'); if (ab0) handleAct('asSave', ab0); return; }
      if (e.key === 'Enter' && t.id === 'bsNew'){ e.preventDefault(); var bs0 = document.querySelector('#modalMask [data-act="bsSave"]'); if (bs0) handleAct('bsSave', bs0); return; }
      if (e.key === 'Enter' && !e.shiftKey && t.id === 'askIn'){ e.preventDefault(); var sb0 = document.querySelector('#modalMask [data-act="askSend"]'); if (sb0 && !sb0.disabled) handleAct('askSend', sb0); return; }
      if (e.key === 'Enter' && !e.shiftKey && t.id === 'rcIn'){ e.preventDefault(); if (!RC.busy) roleSend(); return; }
      if (e.key === 'Enter' && !e.shiftKey && t.id === 'socIn'){ e.preventDefault(); if (!MT_SOC || !MT_SOC.busy) mtSocSend(); return; }
      if (e.key === 'Enter' && !e.shiftKey && t.id === 'paQ'){ e.preventDefault(); if (typeof PA !== 'undefined' && PA && !PA.busy) paSend(); return; }
      if (e.key === 'Escape'){ if (t.id === 'findInput'){ t.blur(); } }
      return;
    }
    if (e.key === 'Escape'){
      if (typeof ctxHide === 'function'){ var cxm0 = $('#ctxMenu'); if (cxm0 && !cxm0.classList.contains('hidden')){ ctxHide(); return; } }
      if (MODAL_OPEN()){ closeModal(); return; }
      var pop = $('#pop'); if (pop && !pop.classList.contains('hidden')){ hidePop(); return; }
      var openDrop = $('#typePop:not(.hidden), #ttsPop:not(.hidden), #menuPop:not(.hidden), #themePop:not(.hidden)'); if (openDrop){ closeDrops(); return; }
      if (IMM){ setImmersive(false); return; }
      if (SENT){ clearSentence(); return; }
      if (cur.edit !== null){ cancelPara(); return; }
      if (SIDE_OPEN){ closeSide(); return; }
      return;
    }
    var cxm1 = $('#ctxMenu'); if (cxm1 && !cxm1.classList.contains('hidden')) ctxHide();
    if (!BOOK) return;
    if (MODAL_OPEN()) return;
    var k = e.key;
    var lowerK = (k && k.length === 1) ? k.toLowerCase() : '';
    if ((e.ctrlKey || e.metaKey) && !e.altKey && lowerK === 'f'){ e.preventDefault(); openFindPane(); return; }
    if (!e.ctrlKey && !e.metaKey && !e.altKey && lowerK){
      if (lowerK === 'b'){ e.preventDefault(); bmToggleCurrent(); return; }
      if (lowerK === 'f'){ e.preventDefault(); openFindPane(); return; }
      if (lowerK === 't'){ e.preventDefault(); toggleDrop('#typePop'); return; }
      if (lowerK === 'm'){ e.preventDefault(); toggleDayNight(); return; }
      if (lowerK === 'r'){ e.preventDefault(); ttsToggle(); return; }
      if (lowerK === 'i'){ e.preventDefault(); toggleImmersive(); return; }
    }
    if (S.mode === 'paged'){
      var kNext = (k === 'ArrowRight' || k === 'PageDown' || (k === ' ' && !e.shiftKey) || (!SIDE_OPEN && k === 'ArrowDown'));
      var kPrev = (k === 'ArrowLeft' || k === 'PageUp' || (k === ' ' && e.shiftKey) || (!SIDE_OPEN && k === 'ArrowUp'));
      if (kNext){ e.preventDefault(); nextPg(); }
      else if (kPrev){ e.preventDefault(); prevPg(); }
    } else {
      if (k === 'ArrowLeft'){ e.preventDefault(); prevCh(); }
      else if (k === 'ArrowRight'){ e.preventDefault(); nextCh(); }
    }
  });

  // drag & drop import
  window.addEventListener('dragover', function(e){ e.preventDefault(); });
  window.addEventListener('drop', function(e){
    e.preventDefault();
    if (!e.dataTransfer) return;
    importDropData(e.dataTransfer);
  });

  window.addEventListener('resize', function(){
    if (BOOK && S.mode === 'paged' && $('#pgInner')){
      clearTimeout(window.__rz);
      window.__rz = setTimeout(function(){ pgReset(true); }, 120);
    }
    if (GLAST && SIDE_OPEN && SIDE_TAB === 'graph' && $('#gStage')){
      clearTimeout(window.__grz);
      window.__grz = setTimeout(function(){ try{ gViewInit(); }catch(e){} }, 120);
    }
  });
  try{
    if (window.matchMedia){
      var mqSys = window.matchMedia('(prefers-color-scheme: dark)');
      var onSysChg = function(){ try{ if (S.sysTheme) applySysTheme(true); }catch(e){} };
      if (mqSys.addEventListener) mqSys.addEventListener('change', onSysChg); else if (mqSys.addListener) mqSys.addListener(onSysChg);
    }
  }catch(e){}
  window.addEventListener('beforeunload', saveProgressNow);
}

/* Android hardware back: close layers first, return '1' when handled */
window.__elBack = function(){
  try{
    if (MODAL_OPEN()){ closeModal(); return '1'; }
    if (popShown()){ hidePop(); clearNameOn(); return '1'; }
    if (dropsOpen()){ closeDrops(); return '1'; }
    if (SENT){ clearSentence(); return '1'; }
    if (cur.edit !== null){ cancelPara(); return '1'; }
    if (SIDE_OPEN){ closeSide(); return '1'; }
    // 1.5.0：正在读书、又没有弹层时，返回键回到主页并打开书架，而不是直接退出应用；主页再按才退出
    if (BOOK){
      try{ saveProgressNow(); }catch(e){}
      try{ ttsStop(true); }catch(e){}
      try{ banduStopAll(); }catch(e){}
      try{ autoStop(true); }catch(e){}
      try{ cancelAnalysis(); }catch(e){}
      GINFO = null; GPAGE = 0; GLAST = null;
      BOOK = null; MODEL = null;
      hidePop(); closeDrops(); clearNameOn();
      renderWelcome();
      try{ openShelf(); }catch(e){}
      return '1';
    }
  }catch(e){}
  return '0';
};

/* ================= boot ================= */
async function boot(){
  applySettings();
  applyLang();
  try{ applySysTheme(false); syncSysThemeUI(); volSyncNative(); }catch(e){}
  bindGlobal();
  try{ ttsVoicesInit(); }catch(e){}
  try{ lxBoot(); }catch(e){}
  try{ vpInit(); }catch(e){}
  try{ mtInit(); }catch(e){}
  try{ await openDB(); }catch(e){ /* fallback to memory store */ }
  var all = [];
  try{ all = await dbAll(); }catch(e){ all = []; }
  if (!all.length){ try{ await seedDemo(); }catch(e){} all = await dbAll(); }
  var last = ''; try{ last = localStorage.getItem(LAST_KEY) || ''; }catch(e){}
  var rec = null;
  for (var i = 0; i < all.length; i++) if (all[i].id === last) rec = all[i];
  if (!rec && all.length) rec = all[0];
  if (rec) await openBook(rec.id);
  else renderWelcome();
}

/* test hooks (non-invasive) */
/* ================= 0.12 文件夹导入 / 书架增强 / 简繁 / 跟随系统 / 音量键 / 新格式 ================= */

/* ---------- 简繁（只改显示，不改原文；单字 1:1 映射，长度不变，所以划线与句读偏移照旧） ---------- */
var TRAD_S = '㐷㐹㐽㑇㑈㑔㑩㓥㓰㔉㖊㖞㘎㚯㛀㛣㛤㟆㟥㡎㤘㤽㥪㧏㧐㧑㧟㧰㨫㭎㭏㭤㭴㱩㱮㲿㳔㳕㳠㳡㳽㴋㶉㶶㶽㺍㻅䀥䁖䂵䃅䅉䅟䇲䉤䌶䌷䌸䌹䌺䌻䌼䌽䌾䌿䍀䍁䍠䎬䏝䓓䓕䓖䓨䗖䙌䙓䜣䜤䜧䜩䝙䞍䞐䟢䥺䥽䥾䦂䦃䦅䦆䦶䦷䩄䯄䯅䲝䲟䲠䲡䲢䲣䴓䴔䴕䴖䴗䴘䴙䶮万与丑专业丛东丝丢两严丧个丰临为丽举么义乌乐乔习乡书买乱争于亏云亘亚产亩亲亵亸亿仅仆从仑仓仪们价众优伙会伛伞伟传伡伣伤伥伦伧伪伫体余佣佥侠侣侥侦侧侨侩侪侬侭俣俦俨俩俪俫俭债倾偬偻偾偿傤傥傧储傩儿兑兖党兰关兴兹养兽冁内冈册写军农冯冲决况冻净凄准凉减凑凛几凤凫凭凯凶击凿刍划刘则刚创删别刬刭刹刽刾刿剀剂剐剑剥剧劝办务劢动励劲劳势勋勚匀匦匮区医华协单卖占卢卤卧卫却卺厂厅历厉压厌厍厐厕厘厢厣厦厨厩厮县叁参叆叇双发变叙叠台叶号叹叽吁吃后吓吕吗吨听启吴呐呒呓呕呖呗员呙呛呜咏咙咛咝咤咨咸响哑哒哓哔哕哗哙哜哝哟唇唛唝唠唡唢唤啧啬啭啮啯啰啴啸喷喽喾嗫嗳嘘嘤嘱噜嚣团园囱围囵国图圆圣圹场坏块坚坛坜坝坞坟坠垄垅垆垒垦垩垫垭垯垱垲垴埘埙埚堑堕塆墙壮声壳壶壸处备复够头夸夹夺奁奂奋奖奥妆妇妈妩妪妫姗姹娄娅娆娇娈娱娲娴婳婴婵婶媪媭嫒嫔嫱嬷孙学孪宁宝实宠审宪宫宽宾寝对寻导寿将尔尘尝尧尴尸尽层屃屉届属屡屦屿岁岂岖岗岘岚岛岩岭岳岽岿峃峄峡峣峤峥峦峰崂崃崄崭嵘嵚嵝巅巩巯币帅师帏帐帘帜带帧帮帱帻帼幂干并广庄庆床庐庑库应庙庞废庼廪开异弃弑张弥弪弯弹强归当录彟彦彨彻征径徕忆忏忧忾怀态怂怃怄怅怆怜总怼怿恋恒恳恶恸恹恺恻恼恽悦悫悬悭悮悯惊惧惨惩惫惬惭惮惯愠愤愦愿慑慭懑懒懔戆戋戏戗战戬戯户扑执扩扪扫扬扰抚抛抟抠抡抢护报担拟拢拣拥拦拧拨择挂挚挛挜挝挞挟挠挡挢挣挤挥挦捝捞损捡换捣据掳掴掷掸掺掼揽揾揿搀搁搂搄搅携摄摅摆摇摈摊撄撑撵撷撸撺擜擞攒敌敚敛敩数斋斓斗斩断无旧时旷旸昙昵昼昽显晋晒晓晔晕晖暂暧术朴机杀杂权杠条来杨杩杰极构枞枢枣枥枧枨枪枫枭柜柠柽栀栅标栈栉栊栋栌栎栏树栖样栾桠桡桢档桤桥桦桧桨桩桪梦梼梾梿检棁棂椁椝椟椠椢椤椫椭椮楼榄榅榇榈榉榝槚槛槟槠横樯樱橥橱橹橼檩欢欤欧歼殁殇残殒殓殚殡殴毁毂毕毙毡毵氇气氢氩氲汇汉汤汹沄沟没沣沤沥沦沧沨沩沪泞泪泶泷泸泺泻泼泽泾洁洒洼浃浅浆浇浈浉浊测浍济浏浐浑浒浓浔浕涂涌涚涛涝涞涟涠涡涢涣涤润涧涨涩淀渊渌渍渎渐渑渔渖渗温游湾湿溁溃溅溆溇滗滚滞滟滠满滢滤滥滦滨滩滪潆潇潋潍潜潴澛澜濑濒灏灭灯灵灶灾灿炀炉炖炜炝点炼炽烁烂烃烛烟烦烧烨烩烫烬热焕焖焘煴熏爱爷牍牦牵牺犊状犷犸犹狈狝狞独狭狮狯狰狱狲猃猎猕猡猪猫猬献獭玑玙玚玛玮环现玱玺珐珑珰珲琎琏琐琼瑶瑷瑸璎瓒瓮瓯电画畅畴疖疗疟疠疡疬疭疮疯疱疴痈痉痒痖痨痪痫痴瘅瘆瘗瘘瘪瘫瘾瘿癞癣癫皂皑皱皲盏盐监盖盗盘眍眦眬睁睐睑瞆瞒瞩矫矶矾矿砀码砖砗砚砜砺砻砾础硁硕硖硗硙硚确硵碍碛碜碱礼祃祎祢祯祷祸禀禄禅离秃秆种秘积称秽秾稆税稣稳穑穞穷窃窍窎窑窜窝窥窦窭竖竞笃笋笔笕笺笼笾筑筚筛筜筝筹筼签筿简箓箦箧箨箩箪箫篑篓篮篯篱簖籁籴类籼粜粝粤粪粮粽糁糇糍紧絷緼縆纟纠纡红纣纤纥约级纨纩纪纫纬纭纮纯纰纱纲纳纴纵纶纷纸纹纺纻纼纽纾线绀绁绂练组绅细织终绉绊绋绌绍绎经绐绑绒结绔绕绖绗绘给绚绛络绝绞统绠绡绢绣绤绥绦继绨绩绪绫绬续绮绯绰绱绲绳维绵绶绷绸绹绺绻综绽绾绿缀缁缂缃缄缅缆缇缈缉缊缋缌缍缎缏缐缑缒缓缔缕编缗缘缙缚缛缜缝缞缟缠缡缢缣缤缥缦缧缨缩缪缫缬缭缮缯缰缱缲缳缴缵罂网罗罚罢罴羁羟羡群翘翙翚耢耧耸耻聂聋职聍联聩聪肃肠肤肮肴肾肿胀胁胆胜胧胨胪胫胶脉脍脏脐脑脓脔脚脱脶脸腊腌腘腭腻腼腽腾膑膻臜舆舣舰舱舻艰艳艺节芈芗芜芦苁苇苈苋苌苍苎苏苧苹范茎茏茑茔茕茧荆荐荙荚荛荜荝荞荟荠荡荣荤荥荦荧荨荩荪荫荬荭荮药莅莱莲莳莴莶获莸莹莺莼萚萝萤营萦萧萨葱蒀蒇蒉蒋蒌蒏蓝蓟蓠蓣蓥蓦蔂蔷蔹蔺蔼蕰蕲蕴薮藓藴蘖虏虑虚虫虬虮虱虽虾虿蚀蚁蚂蚃蚕蚝蚬蛊蛎蛏蛮蛰蛱蛲蛳蛴蜕蜗蜡蝇蝈蝉蝎蝼蝾螀螨蟏衅衔补衬衮袄袅袆袜袭袯装裆裈裢裣裤裥褛褴襕见观觃规觅视觇览觉觊觋觌觍觎觏觐觑觞触觯訚詟誉誊讠计订讣认讥讦讧讨让讪讫讬训议讯记讱讲讳讴讵讶讷许讹论讻讼讽设访诀证诂诃评诅识诇诈诉诊诋诌词诎诏诐译诒诓诔试诖诗诘诙诚诛诜话诞诟诠诡询诣诤该详诧诨诩诪诫诬语诮误诰诱诲诳说诵诶请诸诹诺读诼诽课诿谀谁谂调谄谅谆谇谈谉谊谋谌谍谎谏谐谑谒谓谔谕谖谗谘谙谚谛谜谝谞谟谠谡谢谣谤谥谦谧谨谩谪谫谬谭谮谯谰谱谲谳谴谵谶豮贝贞负贠贡财责贤败账货质贩贪贫贬购贮贯贰贱贲贳贴贵贶贷贸费贺贻贼贽贾贿赀赁赂赃资赅赆赇赈赉赊赋赌赍赎赏赐赑赒赓赔赕赖赗赘赙赚赛赜赝赞赟赠赡赢赣赪赵赶趋趱趸跃跄跖跞践跶跷跸跹跻踌踪踬踯蹑蹒蹰蹿躏躜躯輼车轧轨轩轪轫转轭轮软轰轱轲轳轴轵轶轷轸轹轺轻轼载轾轿辀辁辂较辄辅辆辇辈辉辊辋辌辍辎辏辐辑辒输辔辕辖辗辘辙辚辞辟辩辫边辽达迁过迈运还这进远违连迟迩迳迹适选逊递逦逻遗遥邓邝邬邮邹邺邻郁郏郐郑郓郦郧郸酂酝酦酱酽酾酿醖采释里鉴銮錾钅钆钇针钉钊钋钌钍钎钏钐钑钒钓钔钕钖钗钘钙钚钛钜钝钞钟钠钡钢钣钤钥钦钧钨钩钪钫钬钭钮钯钰钱钲钳钴钵钶钷钸钹钺钻钼钽钾钿铀铁铂铃铄铅铆铇铈铉铊铋铌铍铎铏铐铑铒铓铔铕铖铗铘铙铚铛铜铝铞铟铠铡铢铣铤铥铦铧铨铩铪铫铬铭铮铯铰铱铲铳铴铵银铷铸铹铺铻铼铽链铿销锁锂锃锄锅锆锇锈锉锊锋锌锍锎锏锐锑锒锓锔锕锖锗锘错锚锛锜锝锞锟锠锡锢锣锤锥锦锧锨锩锪锫锬锭键锯锰锱锲锳锴锵锶锷锸锹锺锻锼锽锾锿镀镁镂镃镄镅镆镇镈镉镊镋镌镍镎镏镐镑镒镓镔镕镖镗镘镙镚镛镜镝镞镟镠镡镢镣镤镥镦镧镨镩镪镫镬镭镮镯镰镱镲镳镴镵镶长门闩闪闫闬闭问闯闰闱闲闳间闵闶闷闸闹闺闻闼闽闾闿阀阁阂阃阄阅阆阇阈阉阊阋阌阍阎阏阐阑阒阓阔阕阖阗阘阙阚阛队阳阴阵阶际陆陇陈陉陕陦陧陨险随隐隶隽难雇雏雠雳雾霁霉霡霭靓靔静靥鞑鞒鞯鞲韦韧韨韩韪韫韬韵页顶顷顸项顺须顼顽顾顿颀颁颂颃预颅领颇颈颉颊颋颌颍颎颏颐频颒颓颔颕颖颗题颙颚颛颜额颞颟颠颡颢颣颤颥颦颧风飏飐飑飒飓飔飕飖飗飘飙飚飞飨餍饣饤饥饦饧饨饩饪饫饬饭饮饯饰饱饲饳饴饵饶饷饸饹饺饻饼饽饾饿馀馁馂馃馄馅馆馇馈馉馊馋馌馍馎馏馐馑馒馓馔馕马驭驮驯驰驱驲驳驴驵驶驷驸驹驺驻驼驽驾驿骀骁骂骃骄骅骆骇骈骉骊骋验骍骎骏骐骑骒骓骔骕骖骗骘骙骚骛骜骝骞骟骠骡骢骣骤骥骦骧髅髋髌鬓鬶魇魉鱼鱽鱾鱿鲀鲁鲂鲃鲄鲅鲆鲇鲈鲉鲊鲋鲌鲍鲎鲏鲐鲑鲒鲓鲔鲕鲖鲗鲘鲙鲚鲛鲜鲝鲞鲟鲠鲡鲢鲣鲤鲥鲦鲧鲨鲩鲪鲫鲬鲭鲮鲯鲰鲱鲲鲳鲴鲵鲶鲷鲸鲹鲺鲻鲼鲽鲾鲿鳀鳁鳂鳃鳄鳅鳆鳇鳈鳉鳊鳋鳌鳍鳎鳏鳐鳑鳒鳓鳔鳕鳖鳗鳘鳙鳚鳛鳜鳝鳞鳟鳠鳡鳢鳣鳤鸟鸠鸡鸢鸣鸤鸥鸦鸧鸨鸩鸪鸫鸬鸭鸮鸯鸰鸱鸲鸳鸴鸵鸶鸷鸸鸹鸺鸻鸼鸽鸾鸿鹀鹁鹂鹃鹄鹅鹆鹇鹈鹉鹊鹋鹌鹍鹎鹏鹐鹑鹒鹓鹔鹕鹖鹗鹘鹙鹚鹛鹜鹝鹞鹟鹠鹡鹢鹣鹤鹥鹦鹧鹨鹩鹪鹫鹬鹭鹮鹯鹰鹱鹲鹳鹴鹾麦麸麹麺麽黄黉黡黩黪黾鼋鼌鼍鼹齐齑齿龀龁龂龃龄龅龆龇龈龉龊龋龌龙龚龛龟鿎鿏鿒鿔';
var TRAD_T = '傌㑶偑㑳倲㑯儸劏劃劚噚喎㘚㜄媰㜏孋㠏嵾幓㥮懤慺掆㩳撝擓擽㩜棡椲樢樫殰殨瀇濧灡澾濄瀰潚鸂燶煱獱璯䁻瞜碽磾稏穇筴籔䊷紬縳絅䋙䋚綐綵䋻䋹繿繸䍦䎱膞薵薳藭罃螮䙡襬訢鿁䜀讌貙䝼賰躎釾鏺䥱䥇鐯鐥钁䦛䦟靦騧䯀䱽鮣鰆鰌鰧䱷鳾鵁鴷鶄鶪鷉鸊龑萬與醜專業叢東絲丟兩嚴喪個豐臨爲麗舉麼義烏樂喬習鄉書買亂爭於虧雲亙亞產畝親褻嚲億僅僕從侖倉儀們價衆優夥會傴傘偉傳俥俔傷倀倫傖僞佇體餘傭僉俠侶僥偵側僑儈儕儂儘俁儔儼倆儷倈儉債傾傯僂僨償儎儻儐儲儺兒兌兗黨蘭關興茲養獸囅內岡冊寫軍農馮衝決況凍淨悽準涼減湊凜幾鳳鳧憑凱兇擊鑿芻劃劉則剛創刪別剗剄剎劊㓨劌剴劑剮劍剝劇勸辦務勱動勵勁勞勢勳勩勻匭匱區醫華協單賣佔盧滷臥衛卻巹廠廳歷厲壓厭厙龎廁釐廂厴廈廚廄廝縣叄參靉靆雙發變敘疊臺葉號嘆嘰籲喫後嚇呂嗎噸聽啓吳吶嘸囈嘔嚦唄員咼嗆嗚詠嚨嚀噝吒諮鹹響啞噠嘵嗶噦譁噲嚌噥喲脣嘜嗊嘮啢嗩喚嘖嗇囀齧嘓囉嘽嘯噴嘍嚳囁噯噓嚶囑嚕囂團園囪圍圇國圖圓聖壙場壞塊堅壇壢壩塢墳墜壟壠壚壘墾堊墊埡墶壋塏堖塒壎堝塹墮壪牆壯聲殼壺壼處備復夠頭誇夾奪奩奐奮獎奧妝婦媽嫵嫗嬀姍奼婁婭嬈嬌孌娛媧嫺嫿嬰嬋嬸媼嬃嬡嬪嬙嬤孫學孿寧寶實寵審憲宮寬賓寢對尋導壽將爾塵嘗堯尷屍盡層屓屜屆屬屢屨嶼歲豈嶇崗峴嵐島巖嶺嶽崬巋嶨嶧峽嶢嶠崢巒峯嶗崍嶮嶄嶸嶔嶁巔鞏巰幣帥師幃帳簾幟帶幀幫幬幘幗冪幹並廣莊慶牀廬廡庫應廟龐廢廎廩開異棄弒張彌弳彎彈強歸當錄彠彥彲徹徵徑徠憶懺憂愾懷態慫憮慪悵愴憐總懟懌戀恆懇惡慟懨愷惻惱惲悅愨懸慳悞憫驚懼慘懲憊愜慚憚慣慍憤憒願懾憖懣懶懍戇戔戲戧戰戩戱戶撲執擴捫掃揚擾撫拋摶摳掄搶護報擔擬攏揀擁攔擰撥擇掛摯攣掗撾撻挾撓擋撟掙擠揮撏挩撈損撿換搗據擄摑擲撣摻摜攬搵撳攙擱摟揯攪攜攝攄擺搖擯攤攖撐攆擷擼攛㩵擻攢敵敓斂斆數齋斕鬥斬斷無舊時曠暘曇暱晝曨顯晉曬曉曄暈暉暫曖術樸機殺雜權槓條來楊榪傑極構樅樞棗櫪梘棖槍楓梟櫃檸檉梔柵標棧櫛櫳棟櫨櫟欄樹棲樣欒椏橈楨檔榿橋樺檜槳樁樳夢檮棶槤檢梲欞槨槼櫝槧槶欏樿橢槮樓欖榲櫬櫚櫸樧檟檻檳櫧橫檣櫻櫫櫥櫓櫞檁歡歟歐殲歿殤殘殞殮殫殯毆毀轂畢斃氈毿氌氣氫氬氳匯漢湯洶澐溝沒灃漚瀝淪滄渢潙滬濘淚澩瀧瀘濼瀉潑澤涇潔灑窪浹淺漿澆湞溮濁測澮濟瀏滻渾滸濃潯濜塗湧涗濤澇淶漣潿渦溳渙滌潤澗漲澀澱淵淥漬瀆漸澠漁瀋滲溫遊灣溼濚潰濺漵漊潷滾滯灩灄滿瀅濾濫灤濱灘澦瀠瀟瀲濰潛瀦瀂瀾瀨瀕灝滅燈靈竈災燦煬爐燉煒熗點煉熾爍爛烴燭煙煩燒燁燴燙燼熱煥燜燾熅燻愛爺牘犛牽犧犢狀獷獁猶狽獮獰獨狹獅獪猙獄猻獫獵獼玀豬貓蝟獻獺璣璵瑒瑪瑋環現瑲璽琺瓏璫琿璡璉瑣瓊瑤璦璸瓔瓚甕甌電畫暢疇癤療瘧癘瘍癧瘲瘡瘋皰痾癰痙癢瘂癆瘓癇癡癉瘮瘞瘻癟癱癮癭癩癬癲皁皚皺皸盞鹽監蓋盜盤瞘眥矓睜睞瞼瞶瞞矚矯磯礬礦碭碼磚硨硯碸礪礱礫礎硜碩硤磽磑礄確磠礙磧磣鹼禮禡禕禰禎禱禍稟祿禪離禿稈種祕積稱穢穠穭稅穌穩穡穭窮竊竅窵窯竄窩窺竇窶豎競篤筍筆筧箋籠籩築篳篩簹箏籌篔籤篠簡籙簀篋籜籮簞簫簣簍籃籛籬籪籟糴類秈糶糲粵糞糧糉糝餱餈緊縶縕緪糹糾紆紅紂纖紇約級紈纊紀紉緯紜紘純紕紗綱納紝縱綸紛紙紋紡紵紖紐紓線紺紲紱練組紳細織終縐絆紼絀紹繹經紿綁絨結絝繞絰絎繪給絢絳絡絕絞統綆綃絹繡綌綏絛繼綈績緒綾緓續綺緋綽鞝緄繩維綿綬繃綢綯綹綣綜綻綰綠綴緇緙緗緘緬纜緹緲緝縕繢緦綞緞緶線緱縋緩締縷編緡緣縉縛縟縝縫縗縞纏縭縊縑繽縹縵縲纓縮繆繅纈繚繕繒繮繾繰繯繳纘罌網羅罰罷羆羈羥羨羣翹翽翬耮耬聳恥聶聾職聹聯聵聰肅腸膚骯餚腎腫脹脅膽勝朧腖臚脛膠脈膾髒臍腦膿臠腳脫腡臉臘醃膕齶膩靦膃騰臏羶臢輿艤艦艙艫艱豔藝節羋薌蕪蘆蓯葦藶莧萇蒼苧蘇薴蘋範莖蘢蔦塋煢繭荊薦薘莢蕘蓽萴蕎薈薺蕩榮葷滎犖熒蕁藎蓀蔭蕒葒葤藥蒞萊蓮蒔萵薟獲蕕瑩鶯蓴蘀蘿螢營縈蕭薩蔥蒕蕆蕢蔣蔞醟藍薊蘺蕷鎣驀虆薔蘞藺藹薀蘄蘊藪蘚蘊櫱虜慮虛蟲虯蟣蝨雖蝦蠆蝕蟻螞蠁蠶蠔蜆蠱蠣蟶蠻蟄蛺蟯螄蠐蛻蝸蠟蠅蟈蟬蠍螻蠑螿蟎蠨釁銜補襯袞襖嫋褘襪襲襏裝襠褌褳襝褲襉褸襤襴見觀覎規覓視覘覽覺覬覡覿覥覦覯覲覷觴觸觶誾讋譽謄訁計訂訃認譏訐訌討讓訕訖託訓議訊記訒講諱謳詎訝訥許訛論訩訟諷設訪訣證詁訶評詛識詗詐訴診詆謅詞詘詔詖譯詒誆誄試詿詩詰詼誠誅詵話誕詬詮詭詢詣諍該詳詫諢詡譸誡誣語誚誤誥誘誨誑說誦誒請諸諏諾讀諑誹課諉諛誰諗調諂諒諄誶談讅誼謀諶諜謊諫諧謔謁謂諤諭諼讒諮諳諺諦謎諞諝謨讜謖謝謠謗諡謙謐謹謾謫譾謬譚譖譙讕譜譎讞譴譫讖豶貝貞負貟貢財責賢敗賬貨質販貪貧貶購貯貫貳賤賁貰貼貴貺貸貿費賀貽賊贄賈賄貲賃賂贓資賅贐賕賑賚賒賦賭齎贖賞賜贔賙賡賠賧賴賵贅賻賺賽賾贗贊贇贈贍贏贛赬趙趕趨趲躉躍蹌蹠躒踐躂蹺蹕躚躋躊蹤躓躑躡蹣躕躥躪躦軀轀車軋軌軒軑軔轉軛輪軟轟軲軻轤軸軹軼軤軫轢軺輕軾載輊轎輈輇輅較輒輔輛輦輩輝輥輞輬輟輜輳輻輯轀輸轡轅轄輾轆轍轔辭闢辯辮邊遼達遷過邁運還這進遠違連遲邇逕跡適選遜遞邐邏遺遙鄧鄺鄔郵鄒鄴鄰鬱郟鄶鄭鄆酈鄖鄲酇醞醱醬釅釃釀醞採釋裏鑑鑾鏨釒釓釔針釘釗釙釕釷釺釧釤鈒釩釣鍆釹鍚釵鈃鈣鈈鈦鉅鈍鈔鍾鈉鋇鋼鈑鈐鑰欽鈞鎢鉤鈧鈁鈥鈄鈕鈀鈺錢鉦鉗鈷鉢鈳鉕鈽鈸鉞鑽鉬鉭鉀鈿鈾鐵鉑鈴鑠鉛鉚鉋鈰鉉鉈鉍鈮鈹鐸鉶銬銠鉺鋩錏銪鋮鋏鋣鐃銍鐺銅鋁銱銦鎧鍘銖銑鋌銩銛鏵銓鎩鉿銚鉻銘錚銫鉸銥鏟銃鐋銨銀銣鑄鐒鋪鋙錸鋱鏈鏗銷鎖鋰鋥鋤鍋鋯鋨鏽銼鋝鋒鋅鋶鐦鐧銳銻鋃鋟鋦錒錆鍺鍩錯錨錛錡鍀錁錕錩錫錮鑼錘錐錦鑕鍁錈鍃錇錟錠鍵鋸錳錙鍥鍈鍇鏘鍶鍔鍤鍬鍾鍛鎪鍠鍰鎄鍍鎂鏤鎡鐨鎇鏌鎮鎛鎘鑷钂鐫鎳鎿鎦鎬鎊鎰鎵鑌鎔鏢鏜鏝鏍鏰鏞鏡鏑鏃鏇鏐鐔钁鐐鏷鑥鐓鑭鐠鑹鏹鐙鑊鐳鐶鐲鐮鐿鑔鑣鑞鑱鑲長門閂閃閆閈閉問闖閏闈閒閎間閔閌悶閘鬧閨聞闥閩閭闓閥閣閡閫鬮閱閬闍閾閹閶鬩閿閽閻閼闡闌闃闠闊闋闔闐闒闕闞闤隊陽陰陣階際陸隴陳陘陝隯隉隕險隨隱隸雋難僱雛讎靂霧霽黴霢靄靚靝靜靨韃鞽韉韝韋韌韍韓韙韞韜韻頁頂頃頇項順須頊頑顧頓頎頒頌頏預顱領頗頸頡頰頲頜潁熲頦頤頻頮頹頷頴穎顆題顒顎顓顏額顳顢顛顙顥纇顫顬顰顴風颺颭颮颯颶颸颼颻飀飄飆飈飛饗饜飠飣飢飥餳飩餼飪飫飭飯飲餞飾飽飼飿飴餌饒餉餄餎餃餏餅餑餖餓餘餒餕餜餛餡館餷饋餶餿饞饁饃餺餾饈饉饅饊饌饢馬馭馱馴馳驅馹駁驢駔駛駟駙駒騶駐駝駑駕驛駘驍罵駰驕驊駱駭駢驫驪騁驗騂駸駿騏騎騍騅騌驌驂騙騭騤騷騖驁騮騫騸驃騾驄驏驟驥驦驤髏髖髕鬢鬹魘魎魚魛魢魷魨魯魴䰾魺鮁鮃鮎鱸鮋鮓鮒鮊鮑鱟鮍鮐鮭鮚鮳鮪鮞鮦鰂鮜鱠鱭鮫鮮鮺鯗鱘鯁鱺鰱鰹鯉鰣鰷鯀鯊鯇鮶鯽鯒鯖鯪鯕鯫鯡鯤鯧鯝鯢鯰鯛鯨鰺鯴鯔鱝鰈鰏鱨鯷鰮鰃鰓鱷鰍鰒鰉鰁鱂鯿鰠鰲鰭鰨鰥鰩鰟鰜鰳鰾鱈鱉鰻鰵鱅䲁鰼鱖鱔鱗鱒鱯鱤鱧鱣䲘鳥鳩雞鳶鳴鳲鷗鴉鶬鴇鴆鴣鶇鸕鴨鴞鴦鴒鴟鴝鴛鷽鴕鷥鷙鴯鴰鵂鴴鵃鴿鸞鴻鵐鵓鸝鵑鵠鵝鵒鷳鵜鵡鵲鶓鵪鵾鵯鵬鵮鶉鶊鵷鷫鶘鶡鶚鶻鶖鷀鶥鶩鷊鷂鶲鶹鶺鷁鶼鶴鷖鸚鷓鷚鷯鷦鷲鷸鷺䴉鸇鷹鸌鸏鸛鸘鹺麥麩麴麪麼黃黌黶黷黲黽黿鼂鼉鼴齊齏齒齔齕齗齟齡齙齠齜齦齬齪齲齷龍龔龕龜䃮䥑鿓鎶';
var TRAD_MAP = null;
function tradMap(){ if (!TRAD_MAP){ TRAD_MAP = {}; for (var i = 0; i < TRAD_S.length; i++) TRAD_MAP[TRAD_S.charAt(i)] = TRAD_T.charAt(i); } return TRAD_MAP; }
function tradOf(text){ var t = String(text == null ? '' : text); if (!t) return t; var m = tradMap(), out = ''; for (var i = 0; i < t.length; i++){ var c = t.charAt(i); out += (m[c] || c); } return out; }
function disp(text){ return S.trad ? tradOf(text) : String(text == null ? '' : text); }

/* ---------- 跟随系统浅色 / 深色 ---------- */
function themeFam(t){ return (t === 'night' || t === 'ink' || t === 'dusk') ? 'dark' : 'light'; }
function sysDark(){ try{ return !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches); }catch(e){ return false; } }
function applySysTheme(save){
  if (!S.sysTheme) return;
  var want = sysDark() ? (S.lastDark || 'night') : (S.lastLight || 'paper');
  if (themeFam(S.theme) !== themeFam(want)){ S.theme = want; applySettings(); if (save !== false) saveSettings(); }
}
function syncSysThemeUI(){ ['#optSysTheme', '#optSysTheme2'].forEach(function(sel){ var c = $(sel); if (c) c.checked = !!S.sysTheme; }); }

/* ---------- 音量键翻页（安卓壳把音量键交给这里；设置里可关） ---------- */
function volSyncNative(){
  try{ if (/Android/i.test(navigator.userAgent || '') && window.fetch && /^https?:/.test(location.protocol)) fetch('/__vol?on=' + (S.volTurn ? '1' : '0')).catch(function(){}); }catch(e){}
}
window.__elVol = function(dir){
  try{
    if (!BOOK || cur.edit !== null || MODAL_OPEN() || popShown()) return '0';
    dir = dir > 0 ? 1 : -1;
    if (AUTO.on) autoStop();
    if (S.mode === 'paged'){ if (dir > 0) nextPg(); else prevPg(); }
    else { var box = $('#reader'); if (box){ if (box.scrollBy) box.scrollBy({top: dir * Math.max(140, Math.round(box.clientHeight * 0.85)), behavior: 'smooth'}); else box.scrollTop += dir * 200; } }
    return '1';
  }catch(e){ return '0'; }
};

/* ---------- 封面缩略图 / 书名作者 ---------- */
var COVER_PAL = [['#4F6D7A', '#2E4650'], ['#7A5C4F', '#4D352B'], ['#5C6B4F', '#36422C'], ['#6B5A7A', '#40334D'], ['#7A6A4F', '#4A3E2A'], ['#4F7A6B', '#2C4A40'], ['#7A4F5C', '#4A2C35'], ['#55607A', '#303849']];
function coverPalOf(s){ var h = 0; s = String(s || 'x'); for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return COVER_PAL[h % COVER_PAL.length]; }
function shCoverHTML(b){
  var fmt = (b.format || 'txt').toUpperCase(); if (fmt === 'DEMO') fmt = 'TXT';
  var pal = coverPalOf(b.title || b.id || '');
  if (b.cover){
    return '<div class="sh-cv has-img"><img src="' + escAttr(b.cover) + '" alt=""><span class="sh-cv-f">' + escHtml(fmt.slice(0, 4)) + '</span></div>';
  }
  var ch = String(b.title || '?').replace(/\s+/g, '').charAt(0) || '?';
  return '<div class="sh-cv" style="background:linear-gradient(150deg,' + pal[0] + ',' + pal[1] + ')"><span class="sh-cv-t">' + escHtml(ch) + '</span><span class="sh-cv-f">' + escHtml(fmt.slice(0, 4)) + '</span></div>';
}
async function shrinkCover(u8, mime){
  try{
    var blob = new Blob([u8], {type: mime || 'image/jpeg'});
    var url = URL.createObjectURL(blob);
    try{
      var img = new Image();
      await new Promise(function(res, rej){ img.onload = res; img.onerror = function(){ rej(new Error('img')); }; img.src = url; });
      var w = img.naturalWidth || img.width, h = img.naturalHeight || img.height;
      if (!w || !h) return '';
      var maxW = 180, dw = Math.min(maxW, w), dh = Math.max(1, Math.round(h * dw / w));
      var cv = document.createElement('canvas'); cv.width = dw; cv.height = dh;
      var cx = cv.getContext('2d'); cx.drawImage(img, 0, 0, dw, dh);
      var out = cv.toDataURL('image/jpeg', 0.72);
      return (out && out.length < 90000) ? out : '';
    } finally { try{ URL.revokeObjectURL(url); }catch(e){} }
  }catch(e){ return ''; }
}
async function shEditInfoModal(bid){
  var rec = null; try{ rec = await dbGet(bid); }catch(e){}
  if (!rec){ toast(T('记录不存在', 'Record not found.')); return; }
  openModal(T('改书名 / 作者', 'Title & author'), ''
    + '<label class="ai-lab" for="biTitle">' + T('书名', 'Title') + '</label><input type="text" id="biTitle" class="ai-in" maxlength="80" value="' + escAttr(rec.title || '') + '" autocomplete="off">'
    + '<label class="ai-lab" for="biAuthor" style="margin-top:10px">' + T('作者（可留空）', 'Author (optional)') + '</label><input type="text" id="biAuthor" class="ai-in" maxlength="60" value="' + escAttr(rec.author || '') + '" autocomplete="off">'
    + '<p class="muted" style="margin-top:8px">' + T('只改书架里显示的书名与作者，不改正文。', 'Only changes the title and author shown on the shelf, never the text.') + '</p>'
    + '<div class="modal-foot"><button class="btn" data-act="closeModal">' + T('取消', 'Cancel') + '</button><button class="btn primary" data-act="shInfoSave" data-id="' + escAttr(bid) + '">' + T('保存', 'Save') + '</button></div>', {small: true});
  setTimeout(function(){ var el = $('#biTitle'); if (el){ try{ el.focus(); el.select(); }catch(e){} } }, 40);
}
async function shInfoSave(bid){
  var rec = null; try{ rec = await dbGet(bid); }catch(e){}
  if (!rec){ toast(T('记录不存在', 'Record not found.')); return; }
  var t = $('#biTitle') ? $('#biTitle').value.replace(/\s+/g, ' ').trim() : '';
  var a = $('#biAuthor') ? $('#biAuthor').value.replace(/\s+/g, ' ').trim() : '';
  if (!t){ toast(T('书名不能为空', 'Title cannot be empty.')); return; }
  rec.title = t.slice(0, 80); rec.author = a.slice(0, 60);
  await dbPut(rec);
  if (BOOK && BOOK.id === bid){ BOOK.title = rec.title; BOOK.author = rec.author; updateTitle(); }
  for (var i = 0; i < SHELF_ALL.length; i++) if (SHELF_ALL[i].id === bid){ SHELF_ALL[i].title = rec.title; SHELF_ALL[i].author = rec.author; }
  closeModal(); openShelf();
  toast(T('已保存书名与作者', 'Title and author saved.'));
}

/* ---------- 书架批量管理 ---------- */
function shBatchCount(){ return Object.keys(SH.sel || {}).filter(function(k){ return SH.sel[k]; }).length; }
function shBatchBarHTML(){
  if (!SH.batch) return '';
  var n = shBatchCount();
  return '<div class="sh-bbatch" id="shBatchBar"><span>' + T('已选 <b>{1}</b> 本', '<b>{1}</b> selected', n) + '</span>'
    + '<button class="btn small" data-act="shSelAll">' + T('全选', 'Select all') + '</button>'
    + '<button class="btn small" data-act="shSelNone">' + T('清空选择', 'Clear') + '</button>'
    + '<button class="btn small" data-act="shBatchAssign"' + (n ? '' : ' disabled') + '>' + T('归入书架', 'Add to shelf') + '</button>'
    + (SH.cur !== 'all' ? '<button class="btn small" data-act="shBatchRemove"' + (n ? '' : ' disabled') + '>' + T('移出当前书架', 'Remove from this shelf') + '</button>' : '')
    + '<button class="btn small danger" data-act="shBatchDel"' + (n ? '' : ' disabled') + '>' + T('删除所选', 'Delete selected') + '</button>'
    + '</div>';
}
function shBatchToggleBar(){
  var bar = $('#shBatchBar'); if (bar) bar.innerHTML = '';
  var host = $('#shBatchHost'); if (host) host.innerHTML = shBatchBarHTML();
}
async function shBatchAssignModal(){
  SHV = shLoad();
  var rows = SHV.list.map(function(s){ return '<label class="as-item"><input type="checkbox" class="as-cb" value="' + escAttr(s.id) + '"> <span>' + escHtml(s.name) + '</span></label>'; }).join('');
  var body = '<p class="muted" style="margin:0 0 8px">' + T('把选中的 {1} 本书加入下面的书架（可多选）：', 'Add the {1} selected book(s) to these shelves (multi-select):', shBatchCount()) + '</p>'
    + (rows ? '<div class="as-list">' + rows + '</div>' : '<p class="pane-note">' + T('还没有自定义书架，在下面填个名字新建一个。', 'No custom shelves yet — name one below to create it.') + '</p>')
    + '<label class="ai-lab" for="bsNew">' + T('新建书架并加入（可留空）', 'New shelf and add to it (optional)') + '</label>'
    + '<input type="text" id="bsNew" class="ai-in" maxlength="24" placeholder="' + escAttr(T('例如：历史 / 待读 / 网文', 'e.g. History / To read')) + '" autocomplete="off">'
    + '<div class="modal-foot"><button class="btn" data-act="shBatchCancel">' + T('取消', 'Cancel') + '</button><button class="btn primary" data-act="bsSave">' + T('保存归类', 'Save') + '</button></div>';
  openModal(T('批量归入书架', 'Add to shelves'), body, {small: true});
}
function shBatchAssignSave(){
  var ids = Object.keys(SH.sel || {}).filter(function(k){ return SH.sel[k]; });
  if (!ids.length){ toast(T('还没有选中书', 'No book selected.')); return; }
  var adds = []; $$('#modalMask .as-cb:checked').forEach(function(c){ adds.push(c.value); });
  var nw = $('#bsNew') ? $('#bsNew').value.trim() : '';
  if (nw){ var ns = shCreate(nw); if (ns && adds.indexOf(ns.id) < 0) adds.push(ns.id); }
  if (!adds.length){ toast(T('请至少勾选或新建一个书架', 'Pick or create at least one shelf.')); return; }
  SHV = shLoad();
  ids.forEach(function(bid){
    var cur = SHV.map[bid] || [];
    adds.forEach(function(sid){ if (cur.indexOf(sid) < 0) cur.push(sid); });
    SHV.map[bid] = cur;
  });
  shSave();
  SH.sel = {};
  closeModal(); openShelf();
  toast(T('已把 {1} 本书归入 {2} 个书架', 'Added {1} book(s) to {2} shelf(s).', ids.length, adds.length));
}
function shBatchRemoveCur(){
  var ids = Object.keys(SH.sel || {}).filter(function(k){ return SH.sel[k]; });
  if (!ids.length) return;
  ids.forEach(function(bid){ shUnassign(bid, SH.cur); });
  SH.sel = {};
  shRefresh(); shBatchToggleBar();
  toast(T('已从当前书架移出（书还在「全部」里）', 'Removed from this shelf (still in “All”).'));
}
function shBatchDelete(){
  var ids = Object.keys(SH.sel || {}).filter(function(k){ return SH.sel[k]; });
  if (!ids.length) return;
  openConfirm(T('删除选中的 {1} 本书？', 'Delete the {1} selected book(s)?', ids.length), T('只删除本机书架副本（含修改记录、划线笔记与书签）；不会影响你的原始文件。', 'Only the local copies are removed (edits, highlights and bookmarks included); your original files are untouched.'), T('删除', 'Delete'), async function(){
    for (var i = 0; i < ids.length; i++){
      var id = ids[i];
      try{
        await dbDel(id);
        try{ auxDel('md:' + id); auxDel('mk:' + id); auxDel('bm:' + id); }catch(e){}
        try{ var ks = await auxKeys('bd:' + id + ':'); (ks || []).forEach(function(k){ auxDel(k).catch(function(){}); }); }catch(e){}
      }catch(e){}
      Object.keys(SHV.map).forEach(function(b){ if (b === id) delete SHV.map[b]; });
      if (BOOK && BOOK.id === id){ cancelAnalysis(); banduStopAll(); PACK_CI = {}; BOOK = null; MODEL = null; FIND = []; GINFO = null; MARKS = []; BMARKS = []; SENT = null; hideSBar(); closeSide(); renderWelcome(); }
    }
    shSave(); SH.sel = {}; SH.batch = false;
    openShelf();
    toast(T('已删除 {1} 本书', 'Deleted {1} book(s).', ids.length));
  });
}
async function shSearchMarks(){
  var q = String(SH.q || '').trim().toLowerCase();
  var seq = ++SH.qseq;
  if (!q){ SH.hits = []; SH.hq = ''; var slz = $('#shList'); if (slz && String(SH.q || '').trim() === '') slz.innerHTML = shListHTML(); return; }
  var books = SHELF_ALL.slice();
  if (SH.cur !== 'all') books = books.filter(function(b){ return (SHV.map[b.id] || []).indexOf(SH.cur) >= 0; });
  var out = [];
  for (var i = 0; i < books.length && out.length < 120; i++){
    var b = books[i]; var ms = null;
    try{ ms = await auxGet('mk:' + b.id); }catch(e){}
    if (!ms || !ms.length) continue;
    for (var j = 0; j < ms.length; j++){
      var m = ms[j]; if (!m) continue;
      var hay = String(m.text || '') + '\n' + String(m.note || '') + '\n' + ((m.tags || []).join(' '));
      if (hay.toLowerCase().indexOf(q) < 0) continue;
      out.push({bid: b.id, btitle: b.title, m: m});
      if (out.length >= 120) break;
    }
  }
  if (seq !== SH.qseq) return;
  SH.hits = out; SH.hq = q;
  var sl = $('#shList'); if (sl) sl.innerHTML = shListHTML();
}
function shMarksHTML(){
  var q = String(SH.q || '').trim();
  if (!q) return '';
  if (String(SH.hq || '') !== q.toLowerCase()) return '<div class="sh-hits"><div class="sh-hits-h">' + T('划线与想法里正在搜索…', 'Searching highlights and notes…') + '</div></div>';
  var hits = SH.hits || [];
  if (!hits.length) return '<div class="sh-hits"><div class="sh-hits-h">' + T('划线与想法里没有匹配「{1}」的。', 'No highlight or note matches “{1}”.', escHtml(trunc(q, 16))) + '</div></div>';
  var rows = hits.map(function(it){
    var m = it.m; var cx = String(m.color || 'yellow');
    var tags = (m.tags || []).map(function(t){ return '<span class="mk-tag ro">' + escHtml(mkTagLabel(t)) + '</span>'; }).join('');
    return '<button class="sh-hit" data-act="shHitGo" data-bid="' + escAttr(it.bid) + '" data-ch="' + m.ch + '" data-p="' + m.p + '" data-s="' + m.s + '" data-e="' + m.e + '" data-id="' + escAttr(m.id) + '">'
      + '<span class="sh-hit-b">' + escHtml(trunc(it.btitle, 18)) + ' · ' + T('第 {1} 章', 'Ch. {1}', (m.ch || 0) + 1) + '</span>'
      + '<span class="sh-hit-t"><i class="sh-dot mc-' + escAttr(cx) + '"></i>' + escHtml(trunc(m.text || '', 44)) + '</span>'
      + (tags ? '<span class="nt-tags">' + tags + '</span>' : '')
      + (m.note ? '<span class="sh-hit-n">' + escHtml(trunc(m.note, 60)) + '</span>' : '')
      + '</button>';
  }).join('');
  return '<div class="sh-hits"><div class="sh-hits-h">' + T('划线与想法里命中「{1}」：{2} 条', 'Highlights and notes matching “{1}”: {2}', escHtml(trunc(q, 16)), hits.length) + '</div><div class="sh-hit-list">' + rows + '</div></div>';
}
async function shHitGo(el){
  var bid = el.getAttribute('data-bid'), ch = parseInt(el.getAttribute('data-ch'), 10), pid = parseInt(el.getAttribute('data-p'), 10), s = parseInt(el.getAttribute('data-s'), 10), e = parseInt(el.getAttribute('data-e'), 10), mid = el.getAttribute('data-id');
  if (!bid) return;
  await openBook(bid);
  if (!BOOK) return;
  goChapter(isNaN(ch) ? 0 : ch);
  setTimeout(function(){
    var m = markById(mid);
    if (m){ openSentenceOnMark(m); setTimeout(function(){ revealPara(m.p, true); }, 60); }
    else if (!isNaN(pid)) revealPara(pid, true);
  }, 90);
}

/* ---------- 文件夹导入（webkitdirectory + 拖文件夹；一级子文件夹各建一个书架） ---------- */
var FOLDER_EXT_RE = /\.(txt|text|md|markdown|epub|pdf|mobi|azw|azw3|prc|docx|html|htm|xhtml)$/i;
function dirSkipPath(rel){
  var parts = String(rel || '').split('/');
  for (var i = 0; i < parts.length; i++){
    var p = parts[i]; if (!p) continue;
    if (p.charAt(0) === '.') return true;
    if (p === '__MACOSX' || p === 'node_modules' || p === '$RECYCLE.BIN') return true;
  }
  return false;
}
async function importFolderList(fileList, rootLabel){
  var arr = Array.prototype.slice.call(fileList || []);
  if (!arr.length) return;
  var hasRel = arr.some(function(f){ return !!f.webkitRelativePath; });
  if (!hasRel){ toast(T('这个环境不支持选文件夹（手机请用「导入」多选文件，或打包成 ZIP 书箱）', 'Folder picking is not available here (on a phone select several files, or pack them into a ZIP archive).'), 3200); return; }
  var jobs = [], skipped = 0;
  arr.forEach(function(f){
    var rel = f.webkitRelativePath || f.name || '';
    var partsArr = rel.split('/').filter(Boolean);
    // 被选中的根文件夹名：根下直接放的书没有子文件夹，就用它当书架名（「只选了一天」也分得出来）
    var topName = (partsArr.length >= 2 && rootLabel !== '') ? String(rootLabel).trim() : (partsArr.length >= 2 ? partsArr[0] : '');
    if (partsArr.length >= 2) partsArr = partsArr.slice(1); // 去掉被选中的根文件夹本身
    var isRoot = partsArr.length < 2;
    var sub = isRoot ? topName : partsArr[0];
    if (dirSkipPath(rel)){ skipped++; return; }
    if (!FOLDER_EXT_RE.test(f.name || '')){ skipped++; return; }
    jobs.push({f: f, sub: sub, root: isRoot});
  });
  if (!jobs.length){ toast(T('这个文件夹里没有能读的书（TXT / EPUB / PDF / MOBI / AZW3 / DOCX / HTML）', 'No readable books in this folder (TXT / EPUB / PDF / MOBI / AZW3 / DOCX / HTML).'), 3200); return; }
  jobs.sort(function(a, b){ return (a.sub || '').localeCompare(b.sub || ''); });
  if (jobs.length > 40){
    var subSet = {}, nRoot = 0, rootName = '';
    jobs.forEach(function(j){
      if (j.root){ nRoot++; if (!rootName) rootName = j.sub || ''; }
      else if (j.sub) subSet[j.sub] = 1;
    });
    var nSub = Object.keys(subSet).length;
    var shelfNote = (nRoot && !nSub) ? T('，会把所选文件夹建成 1 个书架「{1}」', ', and turns the picked folder itself into 1 shelf “{1}”', rootName)
      : (nRoot ? T('，会建成 {1} 个书架（含所选文件夹本身「{2}」）', ', and becomes {1} shelves (including “{2}” for the picked folder itself)', nSub + 1, rootName)
        : (nSub ? T('，会按这 {1} 个子文件夹建成 {1} 个书架', ', and turns its {1} subfolders into {1} shelves', nSub) : ''));
    openConfirm(T('导入文件夹', 'Import folder'),
      escHtml(T('这个文件夹里有 {1} 本可读的书{2}。一次全部导入要花一些时间，也会占用本机存储。',
        'This folder has {1} readable books{2}. Importing all of them takes a while and uses local storage.',
        jobs.length, shelfNote))
      + '<br><span class="muted">' + escHtml(T('书很多时，可以取消，再只选其中一个子文件夹导入。', 'If there are many, cancel and pick a single subfolder instead.')) + '</span>',
      T('全部导入（{1} 本）', 'Import all ({1})', jobs.length),
      function(){ importFolderRun(jobs, skipped); });
    return;
  }
  return importFolderRun(jobs, skipped);
}
async function importFolderRun(jobs, skipped){
  SHV = shLoad();
  var shelfNames = {}, newShelves = 0, done = 0, errs = [], firstRec = null, curSub = null, curShelf = null;
  var nb = T('导入文件夹：0 / {1}…', 'Importing folder: 0 / {1}…', jobs.length);
  toast(nb, 60000);
  for (var i = 0; i < jobs.length; i++){
    var j = jobs[i];
    try{
      var buf = await j.f.arrayBuffer(); var u8 = new Uint8Array(buf);
      var name = j.f.name || T('未命名', 'Untitled');
      var kind = importableKind(name.toLowerCase(), u8);
      if (kind === 'zip'){
        var zb = await zipBooks(u8, name.replace(/\.[^.]+$/, ''));
        errs = errs.concat(zb.errs);
        for (var k = 0; k < zb.books.length; k++){
          var bn = zb.books[k].name, bd = zb.books[k].data;
          try{ var k2 = importableKind(bn.toLowerCase(), bd); var rec2 = await bookFromKind(bn, bd, k2); await dbPut(rec2); done++; if (!firstRec) firstRec = rec2; }catch(e2){ errs.push(name + ' › ' + bn + T('：', ': ') + ((e2 && e2.message) ? e2.message : T('导入失败', 'import failed'))); }
        }
        continue;
      }
      var rec = await bookFromKind(name, u8, kind);
      rec.srcDir = j.sub || '';
      await dbPut(rec); done++; if (!firstRec) firstRec = rec;
      if (j.sub){
        if (curSub !== j.sub){ curSub = j.sub; curShelf = shCreate(j.sub); if (curShelf && !shelfNames[j.sub]){ shelfNames[j.sub] = 1; newShelves++; } }
        if (curShelf){ var cur = SHV.map[rec.id] || []; if (cur.indexOf(curShelf.id) < 0) cur.push(curShelf.id); SHV.map[rec.id] = cur; }
      }
    }catch(e){ errs.push((j.sub ? j.sub + '/' : '') + (j.f.name || '') + T('：', ': ') + ((e && e.message) ? e.message : T('导入失败', 'import failed'))); }
    if (i % 3 === 0 || i === jobs.length - 1) toast(T('导入文件夹：{1} / {2}（成功 {3} 本）…', 'Importing folder: {1} / {2} ({3} imported)…', i + 1, jobs.length, done), 60000);
  }
  shSave();
  toast(T('已从文件夹导入 {1} 本书{2}{3}{4}', 'Imported {1} book(s) from the folder{2}{3}{4}', done,
    Object.keys(shelfNames).length ? T('，建成 {1} 个书架', ', {1} shelf(es) created', Object.keys(shelfNames).length) : '',
    skipped ? T('，跳过 {1} 个文件', ', {1} file(s) skipped', skipped) : '',
    errs.length ? T('，{1} 项失败', ', {1} failed', errs.length) : ''), 4200);
  if (errs.length) openModal(T('导入结果', 'Import results'), '<p>' + T('成功 {1} 本，失败 {2} 项：', '{1} imported, {2} failed:', done, errs.length) + '</p><ul>' + errs.slice(0, 60).map(function(e){ return '<li>' + escHtml(e) + '</li>'; }).join('') + '</ul>');
  if (done) openShelf();
}
function dropReadEntry(entry, prefix, out){
  return new Promise(function(resolve){
    if (!entry) { resolve(); return; }
    if (entry.isFile){
      entry.file(function(f){ try{ if (f) out.push({file: f, rel: (prefix ? prefix + '/' : '') + f.name}); }catch(e){} resolve(); }, function(){ resolve(); });
      return;
    }
    if (entry.isDirectory){
      // prefix 是父目录的相对路径；每次进来先把「自己这一层的目录名」接上，文件那一步只再拼文件名
      var base = (prefix ? prefix + '/' : '') + (entry.name || '');
      var reader = entry.createReader(); var all = [];
      function more(){
        reader.readEntries(function(batch){
          if (!batch || !batch.length){
            var seq = all.map(function(en){ return dropReadEntry(en, base, out); });
            Promise.all(seq).then(function(){ resolve(); }, function(){ resolve(); });
            return;
          }
          all = all.concat(Array.prototype.slice.call(batch));
          more();
        }, function(){ resolve(); });
      }
      more(); return;
    }
    resolve();
  });
}
async function importDropData(dt){
  try{
    var items = dt && dt.items ? Array.prototype.slice.call(dt.items) : [];
    var entries = [];
    for (var i = 0; i < items.length; i++){
      var it = items[i]; if (it && it.kind === 'file' && it.webkitGetAsEntry){
        var en = it.webkitGetAsEntry(); if (en) entries.push(en);
      }
    }
    if (entries.length){
      var out = [], hasDir = entries.some(function(e){ return e.isDirectory; });
      if (hasDir){
        await Promise.all(entries.map(function(en){ return dropReadEntry(en, '', out); }));
        var files = [], maxRoot = '';
        out.forEach(function(o){
          var rel = o.rel;
          // 顶层被拖进来的文件夹名会留在 rel 第一段里（柜/历史/甲.txt），importFolderList 会把它当根目录名去掉
          var f = o.file;
          try{ Object.defineProperty(f, 'webkitRelativePath', {value: rel, configurable: true}); }catch(e){ try{ f.webkitRelativePath = rel; }catch(e2){} }
          files.push(f);
        });
        if (files.length){ await importFolderList(files, ''); return true; }
      }
    }
  }catch(e){}
  if (dt && dt.files && dt.files.length){ importFiles(dt.files); return true; }
  return false;
}

/* ---------- 新格式：DOCX / HTML / MOBI / AZW3 / PDF（纯本机解析，尽力而为） ---------- */
function bin2str(u8, start, end){
  var s = '', CH = 32768, a = start || 0, b = (end == null ? u8.length : end);
  for (var i = a; i < b; i += CH) s += String.fromCharCode.apply(null, u8.subarray(i, Math.min(b, i + CH)));
  return s;
}
function str2bytes(str){ var u = new Uint8Array(str.length); for (var i = 0; i < str.length; i++) u[i] = str.charCodeAt(i) & 255; return u; }
async function inflateBytes(u8){
  if (typeof DecompressionStream === 'undefined') throw new Error(T('这个环境不支持解压（无法读取 PDF / 压缩流），请换新版 WebView 或先转成 EPUB', 'This environment cannot inflate streams (PDF unreadable); update WebView or convert to EPUB'));
  function run(fmt){
    var ds = new DecompressionStream(fmt);
    var st = new Blob([u8]).stream().pipeThrough(ds);
    return new Response(st).arrayBuffer().then(function(ab){ return new Uint8Array(ab); });
  }
  try{ return await run('deflate'); }catch(e){ return await run('deflate-raw'); }
}

async function parseDocx(u8, fname){
  var files = await unzip(u8);
  var xmlB = files.get('word/document.xml');
  if (!xmlB) throw new Error(T('DOCX 里找不到正文（word/document.xml）', 'No main document inside this DOCX'));
  var xml = new TextDecoder('utf-8').decode(xmlB);
  var doc = new DOMParser().parseFromString(xml, 'application/xml');
  var ps = doc.getElementsByTagName('w:p');
  var lines = [];
  for (var i = 0; i < ps.length; i++){
    var parts = [], nodes = ps[i].getElementsByTagName('w:t');
    for (var j = 0; j < nodes.length; j++) parts.push(nodes[j].textContent || '');
    var t = parts.join('').replace(/\u00a0/g, ' ').trim();
    if (t) lines.push(t);
  }
  if (!lines.length) throw new Error(T('DOCX 里没有读到文字', 'No text found in this DOCX'));
  var title = fname.replace(/\.docx$/i, '') || T('未命名', 'Untitled');
  return makeBook(title, '', 'docx', splitChapters(lines.join('\n'), title));
}
async function parseHtmlBook(u8, fname){
  var html = decodeText(u8);
  var r = extractChapter(html);
  var lines = (r.paras || []).slice();
  if (!lines.length) throw new Error(T('这个 HTML 里没有读到文字', 'No text found in this HTML'));
  var title = (r.heading && r.heading.length <= 40 ? r.heading : '') || fname.replace(/\.(x?html?|htm)$/i, '') || T('未命名', 'Untitled');
  return makeBook(title, '', 'html', splitChapters(lines.join('\n'), title));
}
function mobiHtmlToText(html){
  var h = String(html || '').replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '');
  h = h.replace(/<br\s*\/?>/gi, '\n').replace(/<\/?(p|div|h[1-6]|li|tr|blockquote|mbp:pagebreak)[^>]*>/gi, '\n');
  h = h.replace(/<[^>]+>/g, '');
  h = h.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'");
  h = h.replace(/&#(\d+);/g, function(_, d){ return String.fromCharCode(parseInt(d, 10)); });
  h = h.replace(/\r/g, '').replace(/\n[ \t]+/g, '\n').replace(/\n{3,}/g, '\n\n');
  return h.trim();
}
function parseMobi(u8, fname){
  if (u8.length < 100) throw new Error(T('MOBI 文件不完整', 'Incomplete MOBI file'));
  function u16(o){ return (u8[o] << 8) | u8[o + 1]; }
  function u32(o){ return (((u8[o] << 24) | (u8[o + 1] << 16) | (u8[o + 2] << 8) | u8[o + 3]) >>> 0); }
  var nRec = u16(76);
  if (nRec < 2) throw new Error(T('MOBI 记录数为 0，读不出', 'MOBI has no records'));
  var offs = []; for (var i = 0; i < nRec; i++) offs.push(u32(78 + i * 8));
  offs.push(u8.length);
  function rec(n){ return u8.subarray(Math.min(offs[n], u8.length), Math.min(offs[n + 1] || u8.length, u8.length)); }
  var r0 = rec(0);
  if (r0.length < 24) throw new Error(T('MOBI 头部读不出来', 'Unreadable MOBI header'));
  var comp = (r0[0] << 8) | r0[1];
  var textLen = ((r0[4] << 24) | (r0[5] << 16) | (r0[6] << 8) | r0[7]) >>> 0;
  var textRecs = (r0[8] << 8) | r0[9];
  var encr = (r0[12] << 8) | r0[13];
  var magic = String.fromCharCode(r0[16] || 0, r0[17] || 0, r0[18] || 0, r0[19] || 0);
  if (magic !== 'MOBI') throw new Error(T('不是可识别的 MOBI / AZW3 文件', 'Not a recognisable MOBI / AZW3 file'));
  if (encr === 2) throw new Error(T('这本 MOBI / AZW3 有 DRM 加密，读不了（请换无 DRM 的副本）', 'This MOBI/AZW3 is DRM-protected (use a DRM-free copy)'));
  if (comp === 17480) throw new Error(T('这本 MOBI 用了 Huff/CDIC 压缩，暂不支持；可先用 Calibre 转成 EPUB 再导入', 'Huff/CDIC compressed MOBI is not supported yet; convert it with Calibre to EPUB first'));
  if (comp !== 1 && comp !== 2) throw new Error(T('不支持的 MOBI 压缩方式（{1}）', 'Unsupported MOBI compression ({1})', comp));
  function hu32(o){ return (((r0[o] << 24) | (r0[o + 1] << 16) | (r0[o + 2] << 8) | r0[o + 3]) >>> 0); }
  var hlen = hu32(20);
  var encoding = 65001;
  try{ if (hlen >= 0x10) encoding = hu32(16 + 0x0c) || 65001; }catch(e){}
  function lz77(b){
    var out = [], i = 0, n = b.length;
    while (i < n){
      var c = b[i++];
      if (c === 0) out.push(0);
      else if (c <= 8){ for (var j = 0; j < c && i < n; j++) out.push(b[i++]); }
      else if (c <= 0x7f) out.push(c);
      else if (c <= 0xbf){
        if (i >= n) break;
        var d = b[i++], pair = (((c << 8) | d) & 0x3fff), dist = pair >> 3, len = (pair & 7) + 3;
        if (!dist) break;
        for (var k = 0; k < len; k++){ var pos = out.length - dist; out.push(pos >= 0 ? out[pos] : 0); }
      } else { out.push(32); out.push(c ^ 0x80); }
    }
    return out;
  }
  var chunks = [], total = 0;
  var nUse = Math.min(textRecs, nRec - 1);
  for (var r = 1; r <= nUse && total < textLen; r++){
    var rb = rec(r);
    var arr = (comp === 2) ? lz77(rb) : Array.prototype.slice.call(rb);
    chunks.push(arr); total += arr.length;
  }
  var all = [];
  chunks.forEach(function(a){ for (var q = 0; q < a.length; q++) all.push(a[q]); });
  if (textLen && all.length > textLen) all.length = textLen;
  var rawBytes = new Uint8Array(all.length); for (var z = 0; z < all.length; z++) rawBytes[z] = all[z] & 255;
  var rawTxt = '';
  try{ rawTxt = new TextDecoder(encoding === 1252 ? 'windows-1252' : 'utf-8').decode(rawBytes); }catch(e){ rawTxt = new TextDecoder('utf-8').decode(rawBytes); }
  // 书名（full name）
  var title = '';
  try{
    var fnOff = hu32(16 + 0x48), fnLen = hu32(16 + 0x4c);
    if (fnOff && fnLen && fnOff + fnLen <= r0.length){ title = new TextDecoder('utf-8').decode(r0.subarray(fnOff, fnOff + fnLen)); }
  }catch(e){}
  // 作者（EXTH 100）
  var author = '';
  try{
    var ex = 16 + hlen;
    if (ex + 12 < r0.length && String.fromCharCode(r0[ex], r0[ex + 1], r0[ex + 2], r0[ex + 3]) === 'EXTH'){
      var xcnt = ((r0[ex + 8] << 24) | (r0[ex + 9] << 16) | (r0[ex + 10] << 8) | r0[ex + 11]) >>> 0;
      var p = ex + 12;
      for (var xi = 0; xi < xcnt && p + 8 <= r0.length; xi++){
        var xtype = ((r0[p] << 24) | (r0[p + 1] << 16) | (r0[p + 2] << 8) | r0[p + 3]) >>> 0;
        var xlen = ((r0[p + 4] << 24) | (r0[p + 5] << 16) | (r0[p + 6] << 8) | r0[p + 7]) >>> 0;
        if (xlen < 8) break;
        if (xtype === 100 && p + xlen <= r0.length){ var av = new TextDecoder('utf-8').decode(r0.subarray(p + 8, p + xlen)); if (!author) author = av; }
        if (xtype === 503 && !title && p + xlen <= r0.length){ title = new TextDecoder('utf-8').decode(r0.subarray(p + 8, p + xlen)); }
        p += xlen;
      }
    }
  }catch(e){}
  var text = mobiHtmlToText(rawTxt);
  function goodCount(t){ return (String(t).match(/[\u4e00-\u9fff\u3400-\u4dbfA-Za-z0-9]/g) || []).length; }
  var bad = (rawTxt.slice(0, 4000).match(/[\u0000-\u0008\u000e-\u001f\ufffd]/g) || []).length;
  if (goodCount(text) < 24 || (rawTxt.length > 200 && bad > rawTxt.length * 0.08)){
    throw new Error(T('这本 AZW3 / MOBI 没有可直接提取的纯文本（多为纯 KF8 新格式）；请先用 Calibre 免费转成 EPUB 再导入', 'This AZW3 / MOBI has no directly extractable text (likely KF8-only); convert it to EPUB with Calibre (free) and import that'));
  }
  title = String(title || '').trim() || fname.replace(/\.(mobi|azw3?|prc)$/i, '') || T('未命名', 'Untitled');
  return makeBook(title, String(author || '').trim(), 'mobi', splitChapters(text, title));
}

/* ---------- PDF：只取文字层（扫描版 / 纯图片会明确提示读不了） ---------- */
function pdfLatin(u8){ return bin2str(u8, 0, u8.length); }
function pdfUnesc(str){
  var out = '';
  for (var i = 0; i < str.length; i++){
    var c = str.charAt(i);
    if (c !== '\\'){ out += c; continue; }
    i++; if (i >= str.length) break;
    var d = str.charAt(i);
    if (d === 'n') out += '\n'; else if (d === 'r') out += '\r'; else if (d === 't') out += '\t'; else if (d === 'b') out += '\b'; else if (d === 'f') out += '\f';
    else if (d === '\r'){ if (str.charAt(i + 1) === '\n') i++; }
    else if (d === '\n'){ }
    else if (d >= '0' && d <= '7'){ var o = d; for (var k = 0; k < 2 && i + 1 < str.length && str.charAt(i + 1) >= '0' && str.charAt(i + 1) <= '7'; k++){ i++; o += str.charAt(i); } out += String.fromCharCode(parseInt(o, 8) & 255); }
    else out += d;
  }
  return out;
}
function pdfHexNums(hex){ hex = String(hex || '').replace(/[^0-9a-fA-F]/g, ''); if (hex.length % 2) hex += '0'; var out = []; for (var i = 0; i < hex.length; i += 2) out.push(parseInt(hex.substr(i, 2), 16)); return out; }
function pdfPadHex(n, w){ var h = n.toString(16).toUpperCase(); while (h.length < w) h = '0' + h; return h; }
function pdfUtf16beHex(h){ h = String(h || ''); if (h.length % 4) h = new Array(4 - h.length % 4 + 1).join('0') + h; var s = ''; for (var i = 0; i < h.length; i += 4) s += String.fromCharCode(parseInt(h.substr(i, 4), 16)); return s; }
function pdfParseCMap(text){
  var map = {}, total = 0, k2 = 0;
  var m, re1 = /beginbfchar([\s\S]*?)endbfchar/g;
  while ((m = re1.exec(text))){
    var r = /<([0-9a-fA-F]+)>\s*<([0-9a-fA-F]*)>/g, mm;
    while ((mm = r.exec(m[1]))){ map[mm[1].toUpperCase()] = pdfUtf16beHex(mm[2]); total++; if (mm[1].length >= 4) k2++; }
  }
  var re2 = /beginbfrange([\s\S]*?)endbfrange/g;
  while ((m = re2.exec(text))){
    var r2 = /<([0-9a-fA-F]+)>\s*<([0-9a-fA-F]+)>\s*(?:<([0-9a-fA-F]*)>|\[([^\]]*)\])/g, mm2;
    while ((mm2 = r2.exec(m[1]))){
      var a = parseInt(mm2[1], 16), b = parseInt(mm2[2], 16), w = mm2[1].length;
      if (w >= 4) k2 += (b - a + 1);
      total += (b - a + 1);
      if (mm2[3] != null){
        var base = parseInt(mm2[3] || '0', 16), blen = mm2[3].length || 4;
        for (var c = a; c <= b && c - a < 65536; c++){ map[pdfPadHex(c, w)] = pdfUtf16beHex(pdfPadHex(base + (c - a), blen)); }
      } else if (mm2[4] != null){
        var arr = mm2[4].match(/<([0-9a-fA-F]*)>/g) || [];
        for (var q = 0; q < arr.length && a + q <= b; q++){ map[pdfPadHex(a + q, w)] = pdfUtf16beHex(arr[q].replace(/[<>]/g, '')); }
      }
    }
  }
  return {map: map, keyLen: (total && k2 > total / 2) ? 2 : 1};
}
function pdfDecodeStr(bytes, font){
  if (!font) { try{ return new TextDecoder('windows-1252').decode(new Uint8Array(bytes)); }catch(e){ return ''; } }
  var out = '';
  if (font.cmap){
    var step = font.keyLen || 1, cm = font.cmap;
    for (var i = 0; i < bytes.length; i += step){
      var hx = ''; for (var k = 0; k < step; k++) hx += ('0' + ((bytes[i + k] || 0) & 255).toString(16)).slice(-2);
      hx = hx.toUpperCase();
      var cv = cm[hx];
      if (cv != null) out += cv;
      else if (step === 2 && i + 1 < bytes.length){
        var h1 = ('0' + (bytes[i] & 255).toString(16)).slice(-2).toUpperCase();
        if (cm[h1] != null){ out += cm[h1]; i -= 1; }
      }
    }
    return out;
  }
  if (font.two){ for (var j = 0; j + 1 < bytes.length; j += 2) out += String.fromCharCode((bytes[j] << 8) | bytes[j + 1]); return out; }
  try{ return new TextDecoder('windows-1252').decode(new Uint8Array(bytes)); }catch(e){ return ''; }
}
function pdfBalanced(s, idx){
  var dep = 0, i = idx, n = s.length;
  while (i < n){ if (s.substr(i, 2) === '<<'){ dep++; i += 2; } else if (s.substr(i, 2) === '>>'){ dep--; i += 2; if (!dep) return s.slice(idx, i); } else i++; }
  return s.slice(idx);
}
async function parsePdfBook(u8, fname){
  if (u8.length < 40) throw new Error(T('PDF 文件不完整', 'Incomplete PDF'));
  var s = pdfLatin(u8);
  if (!/^%PDF-/.test(s.slice(0, 8))) throw new Error(T('不是有效的 PDF 文件', 'Not a valid PDF'));
  if (/\/Encrypt\s+\d+\s+\d+\s+R/.test(s)) throw new Error(T('这个 PDF 有加密保护，读不了；请先去掉密码，或转成 EPUB / TXT 再导入', 'This PDF is encrypted; remove the password or convert it to EPUB / TXT first'));
  var objs = {};
  var re = /(\d+)\s+(\d+)\s+obj\b/g, m;
  while ((m = re.exec(s))){
    var num = parseInt(m[1], 10), start = re.lastIndex;
    var stIdx = s.indexOf('stream', start);
    var isStream = false, dictStr = '', dataStart = 0, dataEnd = -1;
    if (stIdx >= 0){
      var after = stIdx + 6, nl = s.charAt(after) === '\r' ? (s.charAt(after + 1) === '\n' ? 2 : 1) : (s.charAt(after) === '\n' ? 1 : -1);
      var head2 = s.slice(start, stIdx);
      if (nl > 0 && head2.indexOf('endobj') < 0 && /<<[\s\S]*>>\s*$/.test(head2)){
        isStream = true; dictStr = head2; dataStart = after + nl;
        var lm = /\/Length\s+(\d+)(\s+\d+\s+R)?/.exec(dictStr);
        if (lm && !lm[2]) dataEnd = dataStart + parseInt(lm[1], 10);
        if (dataEnd < 0 || dataEnd > s.length || s.substr(dataEnd, 12).indexOf('endstream') < 0){
          var es = s.indexOf('endstream', dataStart); dataEnd = es >= 0 ? es : Math.min(s.length, dataStart);
        }
      }
    }
    if (isStream){
      objs[num] = {dict: dictStr, stream: u8.subarray(dataStart, Math.min(u8.length, dataEnd))};
      var end2 = s.indexOf('endobj', dataEnd);
      re.lastIndex = end2 >= 0 ? end2 + 6 : s.length;
    } else {
      var end = s.indexOf('endobj', start);
      objs[num] = {dict: s.slice(start, end >= 0 ? end : s.length), stream: null};
      re.lastIndex = end >= 0 ? end + 6 : s.length;
    }
  }
  function refOf(v){ var mm = /^\s*(\d+)\s+\d+\s+R/.exec(v || ''); return mm ? objs[parseInt(mm[1], 10)] : null; }
  function keyRef(d, key){ var mm = new RegExp('/' + key + '\\s+(\\d+)\\s+\\d+\\s+R').exec(d || ''); return mm ? objs[parseInt(mm[1], 10)] : null; }
  async function decodeStream(o){
    if (!o || !o.stream) return null;
    var d = o.dict || '', b = o.stream;
    var fm = /\/Filter\s*(\[[^\]]*\]|\/\w+)/.exec(d), filters = [];
    if (fm){ var fr = /\/(\w+)/g, mf; while ((mf = fr.exec(fm[1]))) filters.push(mf[1]); }
    var data = b;
    for (var i = 0; i < filters.length; i++){
      var f = filters[i];
      if (f === 'FlateDecode' || f === 'Fl'){ data = await inflateBytes(data); }
      else if (f === 'ASCIIHexDecode' || f === 'AHx'){ var hs = pdfLatin(data).replace(/[^0-9a-fA-F]/g, ''); if (hs.length % 2) hs += '0'; data = new Uint8Array(pdfHexNums(hs)); }
      else if (f === 'DCTDecode' || f === 'JPXDecode' || f === 'JBIG2Decode') return null;
      else return null;
    }
    return data;
  }
  // 对象流（ObjStm）
  for (var on in objs){
    var od = objs[on]; if (!od.stream || !/\/Type\s*\/ObjStm/.test(od.dict)) continue;
    try{
      var osd = await decodeStream(od); if (!osd) continue;
      var txt = pdfLatin(osd);
      var N = parseInt((/\/N\s+(\d+)/.exec(od.dict) || [0, 0])[1], 10), F = parseInt((/\/First\s+(\d+)/.exec(od.dict) || [0, 0])[1], 10);
      var hdr = txt.slice(0, F).trim().split(/\s+/);
      for (var oi = 0; oi < N; oi++){
        var onum = parseInt(hdr[oi * 2], 10), ooff = parseInt(hdr[oi * 2 + 1], 10);
        var nx = (oi + 1 < N) ? parseInt(hdr[(oi + 1) * 2 + 1], 10) : (txt.length - F);
        if (!objs[onum]) objs[onum] = {dict: txt.slice(F + ooff, F + nx), stream: null};
      }
    }catch(e){}
  }
  // 页面顺序：从 Catalog → Pages → Kids 走；走不到就按文件里的 /Type /Page
  var pages = [];
  function textStr(d){ return d || ''; }
  var catNum = -1;
  for (var cn in objs){ if (/\/Type\s*\/Catalog\b/.test(objs[cn].dict)){ catNum = cn; break; } }
  function walk(node, inhRes, depth){
    if (!node || depth > 60) return;
    var d = node.dict || '';
    var rm = /\/Resources\s+(\d+)\s+\d+\s+R/.exec(d);
    var res = inhRes;
    if (rm){ res = objs[parseInt(rm[1], 10)] ? objs[parseInt(rm[1], 10)].dict : res; }
    else { var ri = d.indexOf('/Resources'); if (ri >= 0 && d.substr(ri + 10).replace(/^\s+/, '').slice(0, 2) === '<<'){ res = pdfBalanced(d, d.indexOf('<<', ri)); } }
    if (isNaN(depth) || depth == null) depth = 0;
    if (/\/Type\s*\/Pages\b/.test(d) || /\/Kids\b/.test(d)){
      var km = /\/Kids\s*\[([\s\S]*?)\]/.exec(d);
      if (km){
        var krefs = km[1].match(/(\d+)\s+\d+\s+R/g) || [];
        for (var i = 0; i < krefs.length; i++){
          var rn = parseInt(krefs[i], 10), node2 = objs[rn];
          if (node2) walk(node2, res, (depth || 0) + 1);
        }
      }
      return;
    }
    if (/\/Type\s*\/Page\b/.test(d)) pages.push({dict: d, res: res || ''});
  }
  if (catNum >= 0){ var pg = keyRef(objs[catNum].dict, 'Pages'); if (pg) walk(pg, '', 0); }
  if (!pages.length){ for (var pn in objs){ var dd = objs[pn].dict; if (/\/Type\s*\/Page\b/.test(dd) && !/\/Type\s*\/Pages\b/.test(dd)) pages.push({dict: dd, res: dd}); } }
  if (!pages.length) throw new Error(T('这个 PDF 里找不到页面', 'No pages found in this PDF'));
  async function fontInfo(refStr){
    var fo = refOf(refStr); if (!fo) return null;
    var d = fo.dict || '';
    var info = {cmap: null, keyLen: 1, two: /\/Subtype\s*\/Type0\b/.test(d)};
    var um = /\/ToUnicode\s+(\d+)\s+\d+\s+R/.exec(d);
    if (um){
      var uo = objs[parseInt(um[1], 10)];
      try{
        var ub = await decodeStream(uo); if (ub){ var cm = pdfParseCMap(pdfLatin(ub)); info.cmap = cm.map; info.keyLen = cm.keyLen; } }
      catch(e){}
      if (info.cmap && Object.keys(info.cmap).length){ var kk = Object.keys(info.cmap)[0]; info.keyLen = (kk.length >= 4) ? 2 : 1; }
    }
    return info;
  }
  function extractContent(txt, fontMap){
    var out = '', i = 0, n = txt.length, curFont = null, stack = [], lastOp = '';
    function readStr(at){
      var c = txt.charAt(at);
      if (c === '('){
        var depth = 1, j = at + 1, buf = '';
        while (j < n && depth > 0){
          var ch = txt.charAt(j);
          if (ch === '\\'){ buf += ch + (txt.charAt(j + 1) || ''); j += 2; continue; }
          if (ch === '(') depth++;
          else if (ch === ')'){ depth--; if (!depth) break; }
          buf += ch; j++;
        }
        return {tok: {t: 'str', v: pdfUnesc(buf), hex: false}, next: j + 1};
      }
      if (c === '<'){
        var k = txt.indexOf('>', at); if (k < 0) k = n;
        return {tok: {t: 'str', v: pdfHexNums(txt.slice(at + 1, k)), hex: true}, next: k + 1};
      }
      return null;
    }
    while (i < n){
      var c = txt.charAt(i);
      if (c === '%'){ while (i < n && txt.charAt(i) !== '\n' && txt.charAt(i) !== '\r') i++; continue; }
      if (c === '(' || (c === '<' && txt.charAt(i + 1) !== '<')){
        var rs = readStr(i); if (rs){ stack.push(rs.tok); i = rs.next; continue; }
      }
      if (c === '<' && txt.charAt(i + 1) === '<'){ i += pdfBalanced(txt, i).length; continue; }
      if (c === '['){
        var arr = [], j2 = i + 1;
        while (j2 < n){
          var cc = txt.charAt(j2);
          if (cc === ']'){ j2++; break; }
          if (cc === '(' || (cc === '<' && txt.charAt(j2 + 1) !== '<')){
            var rs2 = readStr(j2); if (rs2){ arr.push(rs2.tok); j2 = rs2.next; continue; }
          }
          if (/[\s]/.test(cc)){ j2++; continue; }
          var mnum = /^[+-]?(\d+\.?\d*|\.\d+)/.exec(txt.slice(j2));
          if (mnum){ arr.push({t: 'num', v: parseFloat(mnum[0])}); j2 += mnum[0].length; continue; }
          j2++;
        }
        stack.push({t: 'arr', v: arr}); i = j2; continue;
      }
      if (c === '/'){ var mn = /^\/[^\s\/\[\]<>(){}%]*/.exec(txt.slice(i)); stack.push({t: 'name', v: mn[0].slice(1)}); i += mn[0].length; continue; }
      if (/\s/.test(c)){ i++; continue; }
      var mw = /^[^\s\/\[\]<>(){}%]+/.exec(txt.slice(i));
      var w = mw[0]; i += w.length;
      if (/^[+-]?(\d+\.?\d*|\.\d+)$/.test(w)){ stack.push({t: 'num', v: parseFloat(w)}); continue; }
      var op = w;
      if (op === 'Tj'){
        var sv = stack.length ? stack[stack.length - 1] : null;
        if (sv && sv.t === 'str') out += pdfDecodeStr(sv.v, curFont);
      } else if (op === "'" || op === '"'){
        out += '\n'; var sv2 = stack.length ? stack[stack.length - 1] : null;
        if (sv2 && sv2.t === 'str') out += pdfDecodeStr(sv2.v, curFont);
      } else if (op === 'TJ'){
        var av = stack.length ? stack[stack.length - 1] : null;
        if (av && av.t === 'arr'){
          var s2 = '';
          for (var q = 0; q < av.v.length; q++){
            var it = av.v[q];
            if (it.t === 'str') s2 += pdfDecodeStr(it.v, curFont);
            else if (it.t === 'num' && it.v <= -160) s2 += ' ';
          }
          out += s2;
        }
      } else if (op === 'Tf'){
        var nm = stack.length >= 2 ? stack[stack.length - 2] : null;
        if (nm && nm.t === 'name') curFont = fontMap[nm.v] || null;
      } else if (op === 'Td' || op === 'TD' || op === 'T*' || op === 'BT' || op === 'ET' || op === 'Tm'){
        if (out && out.charAt(out.length - 1) !== '\n') out += '\n';
      }
      stack = []; lastOp = op;
    }
    return out;
  }
  var allText = '';
  for (var pi = 0; pi < pages.length; pi++){
    var pd = pages[pi].dict, pres = pages[pi].res || '';
    // fonts
    var fontMap = {};
    try{
      var fr = /\/Font\s+(\d+)\s+\d+\s+R/.exec(pres), fdict = '';
      if (fr && objs[parseInt(fr[1], 10)]) fdict = objs[parseInt(fr[1], 10)].dict || '';
      else { var fi2 = pres.indexOf('/Font'); if (fi2 >= 0){ var rest = pres.slice(fi2 + 5).replace(/^\s+/, ''); if (rest.slice(0, 2) === '<<') fdict = pdfBalanced(pres, pres.indexOf('<<', fi2)); } }
      var fpair = /(\/[^\s\/\[\]<>(){}]+)\s+(\d+\s+\d+\s+R)/g, fm2;
      var fnames = [];
      while ((fm2 = fpair.exec(fdict))) fnames.push([fm2[1].slice(1), fm2[2]]);
      for (var fq = 0; fq < fnames.length && fq < 24; fq++){
        try{ var fin = await fontInfo(fnames[fq][1]); if (fin) fontMap[fnames[fq][0]] = fin; }catch(e){}
      }
    }catch(e){}
    // content
    var cRefs = [];
    var cm2 = /\/Contents\s+(\d+)\s+\d+\s+R/.exec(pd);
    if (cm2){ cRefs.push(parseInt(cm2[1], 10)); }
    else { var cm3 = /\/Contents\s*\[([\s\S]*?)\]/.exec(pd); if (cm3){ (cm3[1].match(/(\d+)\s+\d+\s+R/g) || []).forEach(function(x){ cRefs.push(parseInt(x, 10)); }); } }
    for (var ci = 0; ci < cRefs.length; ci++){
      var co = objs[cRefs[ci]]; if (!co) continue;
      try{ var cb = await decodeStream(co); if (cb) allText += extractContent(pdfLatin(cb), fontMap) + '\n\f\n'; }catch(e){}
    }
  }
  var final = pdfTidy(allText);
  var good = (final.match(/[\u4e00-\u9fff\u3400-\u4dbfA-Za-z0-9]/g) || []).length;
  if (good < 24) return await ocrPdfBook(u8, fname);
  var title = fname.replace(/\.pdf$/i, '') || T('未命名', 'Untitled');
  return makeBook(title, '', 'pdf', splitChapters(final, title));
}
function pdfTidy(raw){
  var t = String(raw || '').replace(/\r/g, '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').replace(/\u00a0/g, ' ');
  t = t.replace(/\f/g, '\n').replace(/[ \t]+\n/g, '\n').replace(/\n[ \t]+/g, '\n').replace(/[ \t]{2,}/g, ' ');
  var lines = t.split('\n').map(function(l){ return l.trim(); }).filter(function(l){ return l.length > 0; });
  var out = [];
  for (var i = 0; i < lines.length; i++){
    var l = lines[i];
    if (!out.length){ out.push(l); continue; }
    var prev = out[out.length - 1];
    var head = /^(第\s*[0-9一二三四五六七八九十百千万零〇两]+\s*[章回节卷部篇集]|楔子|序章|尾声|番外|后记|Chapter\s)/i.test(l);
    var pend = /[。！？!?…”’」』）)]$/.test(prev) || prev.length <= 12;
    var asciiJoin = /[A-Za-z0-9]$/.test(prev) && /^[A-Za-z0-9]/.test(l);
    if (head || pend) out.push(l);
    else out[out.length - 1] = prev + (asciiJoin ? ' ' : '') + l;
  }
  return out.join('\n');
}

/* ================= 1.1.0：扫描版 PDF 本机 OCR（tesseract.js + pdf.js，组件按需下载） =================
   只在导入没有文字层（或文字极少）的 PDF 时用。组件第一次识别前才下载（npm 公共 CDN 镜像，带大小与
   sha256 校验），存进本机 IndexedDB（ocr:*），之后离线可用；页面渲染与文字识别都在本机完成，不上传 PDF。
   组件版本固定：pdfjs-dist 3.11.174 / tesseract.js 5.1.1 / tesseract.js-core 5.1.1 /
   @tesseract.js-data/chi_sim 1.0.0（4.0.0 标准精度）/ @tesseract.js-data/eng 1.0.0（fast）。 */
var OCR_BASES = [
  { id: 'npmmirror', tpl: 'https://registry.npmmirror.com/{pkg}/{ver}/files/{path}' },
  { id: 'unpkg', tpl: 'https://unpkg.com/{pkg}@{ver}/{path}' },
  { id: 'gcore', tpl: 'https://gcore.jsdelivr.net/npm/{pkg}@{ver}/{path}' },
  { id: 'jsdelivr', tpl: 'https://cdn.jsdelivr.net/npm/{pkg}@{ver}/{path}' }
];
var OCR_FILES = [
  { k: 'pdf.min.js', pkg: 'pdfjs-dist', ver: '3.11.174', path: 'legacy/build/pdf.min.js', size: 377116, sha: '978fd1b2d134a98e98966186a97777bebf87d8e770dadab1ece3687e21a5aa6c' },
  { k: 'pdf.worker.min.js', pkg: 'pdfjs-dist', ver: '3.11.174', path: 'legacy/build/pdf.worker.min.js', size: 1133660, sha: '38cde5311957b86bc3669f93e7d2566de333a90055ed6635bef60d9bf00e96f2' },
  { k: 'tesseract.min.js', pkg: 'tesseract.js', ver: '5.1.1', path: 'dist/tesseract.min.js', size: 66695, sha: 'a8e29918d098b2b06e1012bdaeffb4aec0445c5d5654709023e0bd1f442a80e8' },
  { k: 'worker.min.js', pkg: 'tesseract.js', ver: '5.1.1', path: 'dist/worker.min.js', size: 123724, sha: 'aca1229639fc9907d86f96e825955a2b7c5716d17f3bc3acd71f9c7ab66181fc' },
  { k: 'core.js', pkg: 'tesseract.js-core', ver: '5.1.1', path: 'tesseract-core-simd-lstm.wasm.js', size: 3938657, sha: 'ce20eda9533cbed1e6c2b4276fbae1e0adc61b6754b5513084be601787b457cf' },
  { k: 'chi_sim.traineddata.gz', pkg: '@tesseract.js-data/chi_sim', ver: '1.0.0', path: '4.0.0/chi_sim.traineddata.gz', size: 20159757, sha: '59388039851e4d1293d729c183fd8c1fa9bbbb959eed996e945024671e68c1d6' },
  { k: 'eng.traineddata.gz', pkg: '@tesseract.js-data/eng', ver: '1.0.0', path: '4.0.0_best_int/eng.traineddata.gz', size: 2952873, sha: '45b4cb346724ac1774f1c36f42f182b887bcdb28ebe63e6fff90ac41f3fcff91' }
];
var OCR = { wait: null, stop: false, phase: '', file: '', fileIdx: 0, fileN: 0, got: 0, total: 0, page: 0, pages: 0, pageProg: 0, t0: 0, workStart: 0, note: '', lastPaint: 0, eng: null, mem: {}, urls: [], bases: null, fileBase: 0 };

function ocrTotalBytes(){ var n = 0; for (var i = 0; i < OCR_FILES.length; i++) n += OCR_FILES[i].size; return n; }
function ocrBases(){ return OCR.bases || OCR_BASES; }
function ocrUrlsFor(f){
  var out = [], bs = ocrBases();
  for (var i = 0; i < bs.length; i++){
    var b = bs[i];
    if (b.id === 'npmmirror' && f.pkg.charAt(0) === '@') continue;
    out.push(b.tpl.replace('{pkg}', f.pkg).replace('{ver}', f.ver).replace('{path}', f.path));
  }
  return out;
}
function ocrTick(){ return new Promise(function(r){ setTimeout(r, 16); }); }
function ocrDur(sec){
  sec = Math.max(0, Math.round(sec));
  if (sec < 60) return T('{1} 秒', '{1} s', sec);
  return T('{1} 分 {2} 秒', '{1} min {2} s', Math.floor(sec / 60), sec % 60);
}
async function ocrSha(u8){
  try{
    if (!(window.crypto && crypto.subtle && crypto.subtle.digest)) return '';
    var d = await crypto.subtle.digest('SHA-256', u8);
    var a = new Uint8Array(d), h = '';
    for (var i = 0; i < a.length; i++) h += ('0' + a[i].toString(16)).slice(-2);
    return h;
  }catch(e){ return ''; }
}
/* 安卓 APK 把 OCR 组件放在 assets/ocr/ 下，由壳的回环服务提供；Windows 版把 OCR 组件打进 EXE，经 WebView2 消息桥按块读出；有就本机直接读，不联网下载 */
function ocrLocalBase(){
  try{ if (location.protocol === 'http:' && (location.hostname === '127.0.0.1' || location.hostname === 'localhost')) return '/ocr/'; }catch(e){}
  return '';
}
var OCRW = { wait: {}, seq: 0, bound: false, alive: false, dead: false };
function ocrWinBridge(){
  try{ if (window.chrome && window.chrome.webview && window.chrome.webview.__elVoice) return false; return !!(window.chrome && window.chrome.webview && window.chrome.webview.postMessage && window.chrome.webview.addEventListener); }catch(e){ return false; }
}
function ocrWinBind(){
  if (OCRW.bound || !ocrWinBridge()) return;
  OCRW.bound = true;
  try{
    window.chrome.webview.addEventListener('message', function(ev){
      var d = ev && ev.data;
      if (typeof d === 'string'){ try{ d = JSON.parse(d); }catch(e){ return; } }
      if (!d || d.el !== 'ocr' || d.act !== 'data') return;
      var w = OCRW.wait[d.id];
      if (!w) return;
      delete OCRW.wait[d.id];
      if (d.err) w.reject(new Error(String(d.err)));
      else w.resolve(d);
    });
  }catch(e){}
}
function ocrWinChunk(key, off, len, timeoutMs){
  return new Promise(function(resolve, reject){
    OCRW.seq += 1;
    var id = 'o' + OCRW.seq, tm = null;
    tm = setTimeout(function(){
      if (OCRW.wait[id]){ delete OCRW.wait[id]; reject(new Error('timeout ' + key)); }
    }, timeoutMs || 20000);
    OCRW.wait[id] = {
      resolve: function(d){ clearTimeout(tm); resolve(d); },
      reject: function(e){ clearTimeout(tm); reject(e); }
    };
    try{ window.chrome.webview.postMessage(JSON.stringify({ el: 'ocr', act: 'get', id: id, key: key, off: off, len: len })); }
    catch(e){ clearTimeout(tm); delete OCRW.wait[id]; reject(e); }
  });
}
async function ocrWinGet(f){
  if (OCRW.dead || !ocrWinBridge()) return null;
  ocrWinBind();
  try{
    var CH = 393216, u8 = new Uint8Array(f.size), got = 0, guard = 0;
    while (got < f.size){
      guard += 1; if (guard > 8192) return null;
      var len = Math.min(CH, f.size - got);
      /* 宿主还没应答过之前只用短超时（兼容只有空壳 postMessage 的环境：不应答就放弃这条通道，走网页版下载路） */
      var d = null;
      try{ d = await ocrWinChunk(f.k, got, len, OCRW.alive ? 20000 : 1500); }
      catch(te){ if (!OCRW.alive) OCRW.dead = true; return null; }
      if (!d || d.err || typeof d.b64 !== 'string') return null;
      OCRW.alive = true;
      var bin = atob(d.b64);
      if (bin.length !== len) return null;
      for (var i = 0; i < bin.length; i++) u8[got + i] = bin.charCodeAt(i);
      got += len;
    }
    if (f.sha){ var h = await ocrSha(u8); if (h && h !== f.sha) return null; }
    return u8;
  }catch(e){ return null; }
}
async function ocrLocalGet(f){
  var base = ocrLocalBase();
  if (base){
    try{
      var res = await fetch(base + f.k, { cache: 'no-store' });
      if (!res.ok) return null;
      var u8 = new Uint8Array(await res.arrayBuffer());
      if (u8.length !== f.size) return null;
      if (f.sha){ var h = await ocrSha(u8); if (h && h !== f.sha) return null; }
      return u8;
    }catch(e){}
  }
  var wv = await ocrWinGet(f);
  if (wv) return wv;
  return null;
}
async function ocrFileBytes(f){
  if (OCR.mem && OCR.mem[f.k]) return OCR.mem[f.k];
  var v = null;
  try{ v = await auxGet('ocr:' + f.k); }catch(e){ v = null; }
  if (v && v.length === f.size) return v;
  var lv = await ocrLocalGet(f);
  if (lv){ OCR.mem[f.k] = lv; return lv; }
  return null;
}
function ocrFileByKey(k){
  for (var i = 0; i < OCR_FILES.length; i++) if (OCR_FILES[i].k === k) return OCR_FILES[i];
  return null;
}
async function ocrPackMissing(){
  var miss = [];
  for (var i = 0; i < OCR_FILES.length; i++){
    var f = OCR_FILES[i], v = await ocrFileBytes(f);
    if (!v || v.length !== f.size) miss.push(f);
  }
  return miss;
}
async function ocrClearPack(){
  for (var i = 0; i < OCR_FILES.length; i++){ try{ await auxDel('ocr:' + OCR_FILES[i].k); }catch(e){} }
  try{ if (OCR.pw){ OCR.pw.terminate(); OCR.pw = null; } if (window.pdfjsLib) window.pdfjsLib.GlobalWorkerOptions.workerPort = null; }catch(e){}
  OCR.mem = {}; OCR.eng = null;
}
function ocrAskHTML(){
  var h = '<p>' + T('这个 PDF 没有文字层（扫描版或纯图片）。可以用<b>本机 OCR</b> 把每一页识别成文字再读。', 'This PDF has no text layer (scanned or image-only). On-device OCR can turn its pages into text so you can read it.') + '</p>';
  h += '<p>' + T('第一次识别前要先下载 <b>OCR 组件</b>（约 {1}：PDF 页面渲染 + 中英文识别引擎与语言数据），只下这一次，之后离线可用。识别只在这台设备上进行，不上传 PDF 内容。', 'Before the first scan, an <b>OCR pack</b> (about {1}: PDF page rendering plus a Chinese/English recognition engine and language data) is downloaded once; after that it works offline. OCR runs on this device only — nothing of the PDF is uploaded.', lxFmtBytes(ocrTotalBytes())) + '</p>';
  h += '<ul class="ocr-ul">'
    + '<li>' + T('速度大约每页 1–3 秒，整本要等一会儿；中途可以停。', 'Roughly 1–3 seconds per page, so a whole book takes a while; you can stop midway.') + '</li>'
    + '<li>' + T('识别结果可能有错字、漏字或串行，可以随时就地改字。', 'Results may contain misread, missing or out-of-order characters; you can correct them in place any time.') + '</li>'
    + '<li>' + T('不想下载也可以先用别的工具把 PDF 转成文字再导入；其它格式不受影响。', 'If you would rather not download, convert the PDF to text with another tool and import that; other formats are unaffected.') + '</li>'
    + '</ul>';
  h += '<div class="modal-foot"><button type="button" class="btn" data-act="closeModal">' + T('先不了', 'Not now') + '</button><button type="button" class="btn primary" data-act="ocrGo">' + T('下载并识别', 'Download &amp; OCR') + '</button></div>';
  return h;
}
function ocrProgressHTML(){
  var pct = 0, line1 = '', line2 = '';
  if (OCR.phase === 'download'){
    pct = OCR.total ? Math.min(100, Math.round(OCR.got / OCR.total * 100)) : 0;
    line1 = T('正在下载 OCR 组件 {1} / {2}：{3}', 'Downloading OCR components {1} / {2}: {3}', OCR.fileIdx || 1, OCR.fileN || 1, OCR.file || '');
    var el = (Date.now() - OCR.t0) / 1000, sp = el > 0.4 ? OCR.got / el : 0;
    line2 = lxFmtBytes(OCR.got) + ' / ' + lxFmtBytes(OCR.total) + (sp ? ' · ' + lxFmtBytes(sp) + '/s' : '');
  } else {
    pct = OCR.pages ? Math.min(100, Math.round(((Math.max(0, OCR.page - 1) + Math.min(1, OCR.pageProg || 0)) / OCR.pages) * 100)) : 0;
    line1 = OCR.note || '';
    if (OCR.pages && OCR.page > 1){
      var used = (Date.now() - OCR.workStart) / 1000;
      var per = used / Math.max(1, OCR.page - 1);
      var left = Math.max(0, Math.round(per * (OCR.pages - OCR.page + 1)));
      line2 = T('已用 {1}，预计还要约 {2}', 'Used {1}, about {2} left', ocrDur(used), ocrDur(left));
    }
  }
  var h = '<div class="ocr-box"><p class="ocr-stage">' + escHtml(line1) + '</p><div class="lx-prog"><div class="lx-bar"><i style="width:' + pct + '%"></i></div></div>';
  if (line2) h += '<p class="lx-pinfo">' + escHtml(line2) + '</p>';
  h += '<div class="modal-foot"><button type="button" class="btn" data-act="ocrStop"' + (OCR.stop ? ' disabled' : '') + '>' + (OCR.stop ? T('正在停止…', 'Stopping…') : T('停止', 'Stop')) + '</button></div></div>';
  return h;
}
function ocrRefresh(){
  var box = document.getElementById('ocrBox');
  if (!box) return;
  OCR.lastPaint = Date.now();
  box.innerHTML = ocrProgressHTML();
}
function ocrRefreshSoon(){
  if (Date.now() - (OCR.lastPaint || 0) < 120) return;
  ocrRefresh();
}
function ocrOpenBox(){
  if (!document.getElementById('ocrBox')){
    if (!MODAL_OPEN()) openModal(T('扫描版 PDF · 本机 OCR', 'Scanned PDF · on-device OCR'), '<div id="ocrBox"></div>');
    else { var bd = document.querySelector('#modalMask .modal-body'); if (bd) bd.innerHTML = '<div id="ocrBox"></div>'; }
  }
  ocrRefresh();
}
async function ocrFetchFile(f, onBytes){
  var urls = ocrUrlsFor(f), lastErr = '';
  for (var ui = 0; ui < urls.length; ui++){
    if (OCR.stop) throw new Error(T('已取消下载 OCR 组件。', 'OCR component download cancelled.'));
    try{
      var ac = (typeof AbortController !== 'undefined') ? new AbortController() : null;
      var res = await fetch(urls[ui], { signal: ac ? ac.signal : undefined, cache: 'no-store' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      var out = null;
      if (res.body && res.body.getReader){
        var rd = res.body.getReader(), chunks = [], got = 0;
        while (true){
          var r = await rd.read();
          if (r.done) break;
          chunks.push(r.value); got += r.value.length;
          if (got > f.size + 256){ try{ rd.cancel(); }catch(e1){} throw new Error('size ' + got); }
          onBytes(got);
          if (OCR.stop){ try{ rd.cancel(); }catch(e2){} throw new Error(T('已取消下载 OCR 组件。', 'OCR component download cancelled.')); }
        }
        out = new Uint8Array(got);
        var off = 0;
        for (var ci = 0; ci < chunks.length; ci++){ out.set(chunks[ci], off); off += chunks[ci].length; }
      } else {
        out = new Uint8Array(await res.arrayBuffer());
        onBytes(out.length);
      }
      if (out.length !== f.size) throw new Error('size ' + out.length + ' != ' + f.size);
      if (f.sha){ var h = await ocrSha(out); if (h && h !== f.sha) throw new Error('sha256 mismatch'); }
      return out;
    }catch(e){
      lastErr = (e && e.message) ? e.message : String(e);
      if (OCR.stop) throw new Error(T('已取消下载 OCR 组件。', 'OCR component download cancelled.'));
    }
  }
  throw new Error(T('OCR 组件下载失败（{1}：{2}）。可以检查网络后重新导入这个 PDF，或先用别的工具把它转成文字。', 'Could not download OCR components ({1}: {2}). Check the network and import the PDF again, or convert it to text with another tool first.', f.k, lastErr));
}
async function ocrDownload(missing){
  OCR.phase = 'download'; OCR.stop = false; OCR.got = 0; OCR.total = 0;
  for (var i = 0; i < missing.length; i++) OCR.total += missing[i].size;
  OCR.fileN = missing.length; OCR.t0 = Date.now(); OCR.lastPaint = 0;
  ocrOpenBox();
  for (var j = 0; j < missing.length; j++){
    var f = missing[j];
    OCR.file = f.k; OCR.fileIdx = j + 1; OCR.fileGot = 0; OCR.fileBase = OCR.got;
    ocrRefresh();
    var u8 = await ocrFetchFile(f, function(n){ OCR.got = OCR.fileBase + n; OCR.fileGot = n; ocrRefreshSoon(); });
    await auxPut('ocr:' + f.k, u8);
    OCR.got = OCR.fileBase + f.size;
  }
  ocrRefresh();
}
function ocrScript(u8){
  var url = URL.createObjectURL(new Blob([u8], { type: 'application/javascript' }));
  OCR.urls.push(url);
  return new Promise(function(res, rej){
    var sc = document.createElement('script');
    sc.src = url;
    sc.onload = function(){ res(); };
    sc.onerror = function(){ rej(new Error('OCR script failed')); };
    document.head.appendChild(sc);
  });
}
async function ocrEngines(){
  if (OCR.eng) return OCR.eng;
  var files = {};
  for (var i = 0; i < OCR_FILES.length; i++){
    var f = OCR_FILES[i], v = await ocrFileBytes(f);
    if (!v || v.length !== f.size) throw new Error(T('OCR 组件不完整，请重新导入这个 PDF 再下一次。', 'OCR components are incomplete; import the PDF again to download them.'));
    files[f.k] = v;
  }
  if (!window.pdfjsLib) await ocrScript(files['pdf.min.js']);
  var purl = URL.createObjectURL(new Blob([files['pdf.worker.min.js']], { type: 'application/javascript' }));
  OCR.urls.push(purl);
  /* file:// 页面（Windows 版 / 双击打开 HTML）里 pdf.js 会把 blob worker 再套一层 importScripts 包装，blob:null 之间会被拦、
     控制台报错并退回主线程。先用一个小 blob worker 探一下：能起就把 worker 直接作为 workerPort 交给 pdf.js（真后台线程、不套包装）；
     起不来再走 workerSrc，让 pdf.js 自己退回主线程。 */
  var bwOk = false;
  try{
    bwOk = await new Promise(function(res){
      var u = URL.createObjectURL(new Blob(['self.onmessage=function(e){ postMessage(1); };'], { type: 'application/javascript' }));
      var w = null, fin = false;
      var tm = setTimeout(function(){ if (!fin){ fin = true; res(false); try{ if (w) w.terminate(); }catch(e){} } }, 1500);
      try{
        w = new Worker(u);
        w.onmessage = function(){ if (!fin){ fin = true; clearTimeout(tm); try{ w.terminate(); }catch(e){} res(true); } };
        w.onerror = function(){ if (!fin){ fin = true; clearTimeout(tm); try{ w.terminate(); }catch(e){} res(false); } };
        w.postMessage(1);
      }catch(e){ if (!fin){ fin = true; clearTimeout(tm); res(false); } }
    });
  }catch(e){ bwOk = false; }
  if (bwOk){
    try{
      var pw = new Worker(purl);
      window.pdfjsLib.GlobalWorkerOptions.workerPort = pw;
      OCR.pw = pw;
    }catch(e){ window.pdfjsLib.GlobalWorkerOptions.workerSrc = purl; }
  } else {
    window.pdfjsLib.GlobalWorkerOptions.workerSrc = purl;
  }
  if (!window.Tesseract) await ocrScript(files['tesseract.min.js']);
  /* 合并 core 与 worker 为一个 worker 脚本（file:// 下 blob worker 里 importScripts(blob) 会被拦）；
     worker 5.1.1 把对象形式的语言数据在 initialize 时误取了 .data，这里改成 .code。 */
  var wt = new TextDecoder('utf-8').decode(files['worker.min.js']);
  wt = wt.split('typeof t?t:t.data').join('typeof t?t:(t.code||t.data)');
  var wb = new TextEncoder().encode(wt), core = files['core.js'];
  var comb = new Uint8Array(core.length + 2 + wb.length);
  comb.set(core, 0); comb[core.length] = 10; comb[core.length + 1] = 10; comb.set(wb, core.length + 2);
  var wurl = URL.createObjectURL(new Blob([comb], { type: 'application/javascript' }));
  OCR.urls.push(wurl);
  OCR.eng = { pdfjsLib: window.pdfjsLib, Tesseract: window.Tesseract, workerUrl: wurl };
  return OCR.eng;
}
function ocrCleanPage(raw){
  var t = String(raw || '').replace(/\r/g, '');
  /* 去掉汉字 / 全角标点之间被 OCR 拆出来的空格（可能连着几层，循环到稳定） */
  var cjk = '\\u2e80-\\u9fff\\uf900-\\ufaff\\uff00-\\uffef\\u3000-\\u303f\\u2018-\\u201f';
  var reCjkSp = new RegExp('([' + cjk + '])[ \\t\\u00a0]+([' + cjk + '])', 'g');
  for (var i = 0; i < 8; i++){ var n = t.replace(reCjkSp, '$1$2'); if (n === t) break; t = n; }
  t = t.replace(/[ \t]+([，。；：？！、）》」』”’.,;:?!])/g, '$1').replace(/([（《「『“‘])[ \t]+/g, '$1');
  /* 汉字旁边的半角标点换成全角（Tesseract 常输出 , . ? ! : ;） */
  t = t.replace(/([\u2e80-\u9fff])[ \t]*,[ \t]*/g, '$1，').replace(/([\u2e80-\u9fff])[ \t]*;[ \t]*/g, '$1；')
       .replace(/([\u2e80-\u9fff])[ \t]*\?[ \t]*/g, '$1？').replace(/([\u2e80-\u9fff])[ \t]*![ \t]*/g, '$1！')
       .replace(/([\u2e80-\u9fff])[ \t]*:[ \t]*/g, '$1：').replace(/([\u2e80-\u9fff])\.(?!\d)/g, '$1。');
  t = t.replace(/[ \t]{2,}/g, ' ');
  var lines = t.split('\n').map(function(l){ return l.replace(/^[ \t]+|[ \t]+$/g, ''); }).filter(function(l){ return l.length > 0; });
  return lines.join('\n');
}
async function ocrPdfBook(u8, fname){
  OCR.stop = false;
  var title = fname.replace(/\.pdf$/i, '') || T('未命名', 'Untitled');
  var missing = await ocrPackMissing();
  if (missing.length){
    OCR.wait = null;
    var go = await new Promise(function(res){ OCR.wait = res; openModal(T('扫描版 PDF · 本机 OCR', 'Scanned PDF · on-device OCR'), ocrAskHTML()); });
    if (!go) throw new Error(T('已取消：扫描版 PDF 要先用本机 OCR 识别成文字才能读。', 'Cancelled: a scanned PDF needs on-device OCR before it can be read.'));
    try{ await ocrDownload(missing); }
    catch(ocrDE){ OCR.phase = ''; OCR.stop = false; OCR.note = ''; OCR.file = ''; try{ if (MODAL_OPEN()) closeModal(); }catch(ocrDC){} throw ocrDE; }
  }
  var worker = null, pdf = null, engines = null;
  try{
    OCR.phase = 'work'; OCR.stop = false; OCR.pages = 0; OCR.page = 0; OCR.pageProg = 0;
    OCR.workStart = Date.now(); OCR.note = T('正在加载识别引擎…', 'Loading the OCR engine…'); OCR.lastPaint = 0;
    ocrOpenBox();
    engines = await ocrEngines();
    var chi = await ocrFileBytes(ocrFileByKey('chi_sim.traineddata.gz')), eng2 = await ocrFileBytes(ocrFileByKey('eng.traineddata.gz'));
    if (!chi || !eng2) throw new Error(T('OCR 组件不完整，请重新导入这个 PDF 再下一次。', 'OCR components are incomplete; import the PDF again to download them.'));
    pdf = await engines.pdfjsLib.getDocument({ data: u8.slice() }).promise;
    OCR.pages = pdf.numPages || 0;
    if (!OCR.pages) throw new Error(T('这个 PDF 里找不到页面', 'No pages found in this PDF'));
    OCR.note = T('正在准备识别第 1 / {1} 页…', 'Preparing page 1 / {1}…', OCR.pages);
    ocrRefresh();
    await ocrTick();
    if (OCR.stop) throw new Error(T('已停止识别扫描版 PDF。', 'OCR stopped.'));
    worker = await engines.Tesseract.createWorker(
      [{ code: 'chi_sim', data: chi }, { code: 'eng', data: eng2 }], 1,
      { workerPath: engines.workerUrl, workerBlobURL: false, corePath: 'x.js', cacheMethod: 'none',
        logger: function(m){ if (m && m.status === 'recognizing text'){ OCR.pageProg = m.progress || 0; ocrRefreshSoon(); } } }
    );
    var pageTexts = [], bad = 0;
    for (var pi = 1; pi <= OCR.pages; pi++){
      if (OCR.stop) throw new Error(T('已停止识别扫描版 PDF。', 'OCR stopped.'));
      OCR.page = pi; OCR.pageProg = 0;
      OCR.note = T('正在识别第 {1} / {2} 页', 'Recognising page {1} / {2}', pi, OCR.pages);
      ocrRefresh();
      await ocrTick();
      var txt = '';
      try{
        var page = await pdf.getPage(pi);
        var bv = page.getViewport({ scale: 1 });
        var sc = Math.max(1.6, Math.min(3.2, 1800 / Math.max(1, bv.width)));
        var v1 = page.getViewport({ scale: sc });
        if (v1.height > 3200) sc = sc * 3200 / v1.height;
        var vp = page.getViewport({ scale: sc });
        var cv = document.createElement('canvas');
        cv.width = Math.max(1, Math.round(vp.width)); cv.height = Math.max(1, Math.round(vp.height));
        var cx = cv.getContext('2d');
        cx.fillStyle = '#ffffff'; cx.fillRect(0, 0, cv.width, cv.height);
        await page.render({ canvasContext: cx, viewport: vp }).promise;
        if (OCR.stop) throw new Error(T('已停止识别扫描版 PDF。', 'OCR stopped.'));
        var rr = await worker.recognize(cv, {}, { text: true, blocks: false, hocr: false, tsv: false });
        txt = ocrCleanPage((rr && rr.data && rr.data.text) || '');
        try{ page.cleanup(); }catch(e3){}
        cv.width = 1; cv.height = 1;
      }catch(e2){
        if (OCR.stop) throw new Error(T('已停止识别扫描版 PDF。', 'OCR stopped.'));
        bad++;
      }
      pageTexts.push(txt);
    }
    var final = pdfTidy(pageTexts.join('\n\n'));
    var good = (final.match(/[\u4e00-\u9fff\u3400-\u4dbfA-Za-z0-9]/g) || []).length;
    if (good < 24) throw new Error(T('扫描页上没有认出文字（可能是空白页、字太小或图片太糊）；可以换清晰一点的 PDF，或先用别的 OCR 工具转成文字。', 'No text could be recognised from the scanned pages (blank pages, tiny print or blurry images?); try a clearer PDF or convert it to text with another OCR tool first.'));
    var rec = makeBook(title, '', 'pdf', splitChapters(final, title));
    rec.ocr = true;
    return rec;
  } finally {
    try{ if (worker && worker.terminate){ var wt2 = worker.terminate(); if (wt2 && wt2.catch) wt2.catch(function(){}); } }catch(e){}
    try{ if (pdf && pdf.destroy) pdf.destroy(); }catch(e){}
    OCR.phase = ''; OCR.pageProg = 0; OCR.note = '';
    try{ if (MODAL_OPEN()) closeModal(); }catch(e){}
  }
}

var shQTimer = 0;

/* ================= 检查更新 / 升级（平时不联网，只在点按钮时读一次版本清单） =================
   版本清单：https://podcatcher962.github.io/versions.json（主）与 GitHub raw（备）；
   只读版本号、包名、大小、sha256 与下载地址，不带任何本机信息。
   下载交给系统浏览器：安卓壳里 location.href 由 WebViewClient 交给浏览器，
   Windows 壳里 window.open 由宿主改为系统默认浏览器；页面自己不下载、不覆盖安装。 */
var VER = '1.5.1';
(function(){var e=document.getElementById('moreAboutVer'); if(e) e.textContent='v'+VER;})();
var UPD = { busy: false, last: null };
var UPD_SRC = [
  'https://podcatcher962.github.io/versions.json',
  'https://raw.githubusercontent.com/podcatcher962/podcatcher962.github.io/main/versions.json'
];
var HUB_URL = 'https://podcatcher962.github.io/';
var REPO_URL = 'https://github.com/podcatcher962/emendleaf';
/* 只允许打开这些官方地址（含版本清单里用到的 GitHub 镜像前缀） */
var EXT_ALLOW = [
  'https://podcatcher962.github.io/',
  'https://github.com/podcatcher962/',
  'https://raw.githubusercontent.com/podcatcher962/',
  'https://gh-proxy.com/https://github.com/podcatcher962/',
  'https://ghproxy.net/https://github.com/podcatcher962/',
  'https://open.bigmodel.cn/',
  'https://cloud.siliconflow.cn/'
];
function updEnv(){
  var ua = navigator.userAgent || '';
  if (/Android/i.test(ua)) return 'android';
  if (window.chrome && window.chrome.webview && window.chrome.webview.postMessage) return 'windows';
  return 'web';
}
function updEnvLabel(){
  var e = updEnv();
  if (e === 'android') return T('安卓版（APK）', 'Android (APK)');
  if (e === 'windows') return T('Windows 桌面版（EXE）', 'Windows desktop (EXE)');
  return T('网页版（单文件 HTML）', 'Web (single-file HTML)');
}
/* 按数字比版本，1.10.0 > 1.9.9 */
function cmpVer(a, b){
  var pa = String(a || '0').replace(/^v/i, '').split(/[.+\-]/), pb = String(b || '0').replace(/^v/i, '').split(/[.+\-]/);
  for (var i = 0; i < Math.max(pa.length, pb.length); i++){
    var x = parseInt(pa[i], 10) || 0, y = parseInt(pb[i], 10) || 0;
    if (x !== y) return x > y ? 1 : -1;
  }
  return 0;
}
function updSize(n){ n = Number(n) || 0; return n >= 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB'; }
function safeExtUrl(u){
  u = String(u || '');
  if (!u || /[\s\u0000-\u001f]/.test(u)) return '';
  for (var i = 0; i < EXT_ALLOW.length; i++){
    if (u.indexOf(EXT_ALLOW[i]) === 0) return u;
  }
  return '';
}
function openExt(u){
  u = safeExtUrl(u);
  if (!u){ toast(T('链接不在允许的官方地址里，已拦截', 'Blocked a link outside the official addresses')); return; }
  var env = updEnv();
  if (env === 'android'){ try { location.href = u; } catch (e) {} return; }
  if (env === 'windows'){ try { window.open(u, '_blank'); } catch (e) {} return; }
  try { var w = window.open(u, '_blank'); if (w) return; } catch (e) {}
  try {
    var a = document.createElement('a'); a.href = u; a.target = '_blank'; a.rel = 'noopener';
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
  } catch (e) {}
}
function updFetch(url, ms){
  return new Promise(function(res, rej){
    var done = false, ctl = null, to = null;
    function fin(err, val){
      if (done) return; done = true;
      if (to) clearTimeout(to);
      if (err){ try { if (ctl) ctl.abort(); } catch (e) {} rej(err); } else res(val);
    }
    to = setTimeout(function(){ fin(new Error('timeout')); }, ms);
    var opt = { cache: 'no-store' };
    try { if (window.AbortController){ ctl = new AbortController(); opt.signal = ctl.signal; } } catch (e) { ctl = null; }
    try {
      fetch(url, opt).then(function(r){
        if (!r.ok){ fin(new Error('HTTP ' + r.status)); return; }
        r.json().then(function(j){ fin(null, j); }, function(){ fin(new Error('bad json')); });
      }, function(){ fin(new Error('net')); });
    } catch (e) { fin(new Error('net')); }
  });
}
function aboutBar(){
  return '<div class="upd-card">'
    + '<div class="upd-now"><b>' + T('当前版本 v{1}', 'Current version v{1}', escHtml(VER)) + '</b> · ' + escHtml(updEnvLabel()) + '</div>'
    + '<div class="btn-row">'
    + '<button class="btn primary" data-act="chkUpd">' + T('检查更新 · 升级最新版', 'Check for updates') + '</button>'
    + '<button class="btn" data-act="openHub">' + T('兰兰软件集', 'Lanlan’s software collection') + '</button>'
    + '<button class="btn" data-act="openRepo">' + T('GitHub 仓库', 'GitHub repository') + '</button>'
    + '</div>'
    + '<div class="upd-tip muted">' + T('平时不联网；点「检查更新」才读一次版本清单，点下载由系统浏览器打开安装包。AI 改稿是可选项，不配置、不点击就不发请求。', 'Offline by default: only “Check for updates” fetches the version list, and download opens the package in your system browser. AI rewrite is optional — no request unless you configure it and press it.') + '</div>'
    + '</div>';
}
function updMine(builds, env){
  return (builds || []).filter(function(b){
    var f = String(b && b.file || '').toLowerCase();
    if (env === 'android') return /\.apk$/.test(f);
    if (env === 'windows') return /\.exe$/.test(f);
    return /\.html?$/.test(f);
  });
}
function showUpdate(t){
  var env = updEnv();
  var all = (t.builds || []).filter(function(b){ return b && b.file; });
  var mine = updMine(all, env);
  var others = all.filter(function(b){ return mine.indexOf(b) < 0; });
  function urlsOf(b){
    var out = [], names = {}, seen = {};
    ((b && b.urls) || []).forEach(function(x){
      var u = x && x.u, ok = safeExtUrl(u);
      if (ok && !seen[u]){ seen[u] = 1; out.push(u); names[u] = x.m; }
    });
    return { list: out, names: names };
  }
  function btn(b, primary){
    var us = urlsOf(b); if (!us.list.length) return '';
    return '<button class="btn' + (primary ? ' primary' : '') + ' upd-go" data-act="updGo" data-u="' + escAttr(us.list[0]) + '">' + escHtml(b.file) + ' · ' + updSize(b.size) + '</button>';
  }
  function mirrors(b){
    var us = urlsOf(b); if (us.list.length < 2) return '';
    var label = {
      ghproxy: T('镜像 1（ghproxy）', 'Mirror 1 (ghproxy)'),
      ghnet: T('镜像 3（ghnet）', 'Mirror 3 (ghnet)'),
      release: T('GitHub 直连', 'GitHub direct')
    };
    return '<div class="upd-mirrors"><span class="muted">' + T('下载慢或被拦可以换：', 'If it is slow or blocked, try:') + '</span>'
      + us.list.slice(1).map(function(u){
        return '<button class="lnk" data-act="updGo" data-u="' + escAttr(u) + '">' + escHtml(label[us.names[u]] || us.names[u] || u) + '</button>';
      }).join('') + '</div>';
  }
  var h = '<p class="upd-lead">' + T('有新版本 <b>v{1}</b>（你用的是 v{2}）', 'New version <b>v{1}</b> is available (you have v{2})', escHtml(t.version), escHtml(VER)) + '</p>';
  if (t.released) h += '<p class="muted">' + T('发布于 {1}', 'Released {1}', escHtml(t.released)) + '</p>';
  if (mine.length){
    var b = mine[0];
    h += '<h3>' + T('你这台设备：{1}', 'For this device: {1}', escHtml(updEnvLabel())) + '</h3>'
      + '<div class="btn-row">' + btn(b, true) + '</div>' + mirrors(b);
    if (env === 'android') h += '<p class="muted">' + T('下载完成后在浏览器里点开 APK 覆盖安装即可；书架、设置与进度都会保留。', 'Open the downloaded APK from the browser to install over the old one; your shelf, settings and progress stay.') + '</p>';
    else if (env === 'windows') h += '<p class="muted">' + T('下载后用新的 Emendleaf.exe 替换旧文件即可；书架与设置存在 %LOCALAPPDATA%\\Emendleaf，不受影响。', 'Download, then replace the old Emendleaf.exe with the new one; your shelf and settings live in %LOCALAPPDATA%\\Emendleaf and stay untouched.') + '</p>';
    else h += '<p class="muted">' + T('下载新的 Emendleaf.html 覆盖旧文件即可；书与设置保存在浏览器里。', 'Download the new Emendleaf.html and replace the old file; books and settings stay in the browser.') + '</p>';
    if (b.sha256) h += '<p class="muted upd-sha">sha256 ' + escHtml(b.sha256) + '</p>';
  } else {
    h += '<p class="muted">' + T('版本清单里没有找到适配 {1} 的包，请看下面的其它平台。', 'No package matched {1} in the version list; see the other platforms below.', escHtml(updEnvLabel())) + '</p>';
  }
  if (others.length){
    h += '<h3>' + T('其它平台 / 备用', 'Other platforms / spare') + '</h3><div class="btn-row">' + others.map(function(b){ return btn(b, false); }).join('') + '</div>';
  }
  h += '<div class="modal-foot"><button class="btn" data-act="doc" data-doc="about">' + T('返回关于', 'Back to About') + '</button><button class="btn primary" data-act="closeModal">' + T('关闭', 'Close') + '</button></div>';
  openModal(T('发现新版本', 'New version available'), h);
}
function checkUpdate(){
  if (UPD.busy) return;
  UPD.busy = true;
  var i = 0;
  function next(){
    if (i >= UPD_SRC.length) return Promise.reject(new Error('all failed'));
    var u = UPD_SRC[i++];
    return updFetch(u, 9000).catch(next);
  }
  next().then(function(doc){
    UPD.busy = false;
    var t = null;
    (doc && doc.tools || []).forEach(function(x){ if (x && x.id === 'emendleaf') t = x; });
    if (!t || !t.version) throw new Error('no entry');
    UPD.last = t;
    if (cmpVer(t.version, VER) <= 0){
      openModal(T('已是最新版本', 'You have the latest version'),
        '<p>' + T('你用的是 <b>v{1}</b>（{2}），版本清单上也是最新版（v{3}）。', 'You have <b>v{1}</b> ({2}); the version list shows v{3} — you are up to date.', escHtml(VER), escHtml(updEnvLabel()), escHtml(t.version)) + '</p>'
        + '<p class="muted">' + T('版本清单读取于刚才，共收录 {1} 个安装包。', 'The version list was just fetched; it lists {1} package(s).', (t.builds || []).length) + '</p>'
        + '<div class="modal-foot"><button class="btn primary" data-act="closeModal">' + T('关闭', 'Close') + '</button></div>', { small: true });
      return;
    }
    showUpdate(t);
  }).catch(function(){
    UPD.busy = false;
    openModal(T('检查失败', 'Check failed'),
      '<p>' + T('连不上版本服务器。可能是网络不通，或你现在处于离线状态。', 'Could not reach the version server. The network may be down, or you may be offline.') + '</p>'
      + '<p class="muted">' + T('软件其它功能都不受影响，离线照常阅读；随时可以再试。', 'Everything else keeps working offline; just try again whenever you like.') + '</p>'
      + '<div class="modal-foot"><button class="btn" data-act="doc" data-doc="about">' + T('返回关于', 'Back to About') + '</button><button class="btn primary" data-act="chkUpd">' + T('再试一次', 'Try again') + '</button></div>', { small: true });
  });
}

/* ================= AI 局部改稿（可选 · 自备接口） =================
   默认关闭：不配置、不点击就不发任何 AI 请求。
   只在用户点「AI 改稿」并确认时，把正在改的那一段 POST 给用户自己填的
   OpenAI 兼容接口（DeepSeek / 通义千问 / Kimi / 硅基流动 / 本机模型等）。
   密钥只存在本机 localStorage（emendleaf_ai_v1）：不进导出文件、不进日志，只放在发往该接口的请求头里。 */
var AI_LS = 'emendleaf_ai_v1';
var AI_PRESETS = [
  { name: ['智谱 GLM-4-Flash', 'Zhipu GLM-4-Flash'], url: 'https://open.bigmodel.cn/api/paas/v4/chat/completions', model: 'glm-4-flash', free: true,
    site: 'https://open.bigmodel.cn/', tag: ['永久免费 · 中文好 · 手机号注册', 'free for good · good at Chinese · phone signup'] },
  { name: ['硅基流动免费模型', 'SiliconFlow free model'], url: 'https://api.siliconflow.cn/v1/chat/completions', model: 'Qwen/Qwen2.5-7B-Instruct', free: true,
    site: 'https://cloud.siliconflow.cn/', tag: ['送额度 · 部分小模型免费', 'free credit · some small models free'] },
  { name: ['DeepSeek', 'DeepSeek'], url: 'https://api.deepseek.com/chat/completions', model: 'deepseek-chat' },
  { name: ['通义千问', 'Qwen (DashScope)'], url: 'https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions', model: 'qwen-plus' },
  { name: ['Kimi', 'Kimi'], url: 'https://api.moonshot.cn/v1/chat/completions', model: 'moonshot-v1-8k' }
];
function aiLoad(){
  try{
    var o = JSON.parse(localStorage.getItem(AI_LS) || '{}') || {};
    return { url: String(o.url || ''), model: String(o.model || ''), key: String(o.key || '') };
  }catch(e){ return { url: '', model: '', key: '' }; }
}
var AI = aiLoad();
var AI_BUSY = false, AI_CTL = null, AI_SEQ = 0, AI_REQ = null, AI_CFG_THEN = false;
function aiSave(a){
  a = a || {};
  AI = { url: String(a.url || '').trim(), model: String(a.model || '').trim(), key: String(a.key || '').trim() };
  try{
    if (AI.url || AI.model || AI.key) localStorage.setItem(AI_LS, JSON.stringify(AI));
    else localStorage.removeItem(AI_LS);
  }catch(e){}
  try{ renderAiState(); }catch(e){}
}
function aiReady(){ return !!(AI.url && AI.model); }
function aiHost(u){ try{ return String(u || '').replace(/^https?:\/\//i, '').split('/')[0]; }catch(e){ return ''; } }
function aiUrl(u){
  u = String(u || '').trim().replace(/\/+$/, '');
  if (!u) return '';
  if (/\/chat\/completions$/i.test(u)) return u;
  if (/\/v\d+$/i.test(u)) return u + '/chat/completions';
  return u + '/chat/completions';
}
function aiValidUrl(u){
  if (!/^https?:\/\/[^\s\/]+/i.test(u)) return false;
  if (/^http:\/\//i.test(u)){
    var h = aiHost(u).toLowerCase().replace(/:\d+$/, '');
    return h === 'localhost' || h === '127.0.0.1' || h === '[::1]';
  }
  return true;
}
function aiAbortIfBusy(){
  if (!AI_BUSY) return;
  AI_BUSY = false; AI_SEQ++;
  try{ if (AI_CTL) AI_CTL.abort(); }catch(e){}
  AI_CTL = null;
}
function aiSysPrompt(){
  if (LANG === 'en') return 'You are a careful copy editor. Improve only the paragraph the user sends: fix typos, wrong punctuation, clear grammar mistakes and OCR look-alike characters. Keep the meaning, tone, person and proper names; do not rewrite the style, do not expand or shorten, do not add facts or explanations. If a proper name may be wrong but you are not sure, leave it unchanged. Output only the revised paragraph itself — no quotes, numbering, notes or headings. If nothing needs changing, return it unchanged.';
  return '你是一名细心的图书校对编辑。只改用户发来的这一段：纠正错别字、标点误用、明显的语病，以及扫描或 OCR 造成的形近字错误；保留原意、语气、人称和专名，不改写文风，不扩写不缩写，不添加原文没有的内容或解释。专名可能有问题但拿不准时保持原样。只输出改好后的这一段文字本身，不要加引号、序号、说明或标题。这一段没有需要改的地方就原样返回。';
}
function aiClean(s){
  s = String(s == null ? '' : s).replace(/^\uFEFF/, '').trim();
  s = s.replace(/^```[a-zA-Z]*\s*\n?/, '').replace(/\n?```$/, '').trim();
  return s.replace(/\r\n?/g, '\n').replace(/\n+/g, ' ').replace(/[ \t]+/g, ' ').trim();
}
function aiRequest(text){
  return new Promise(function(res, rej){
    lxEnsure(function(ok, lerr){
      if (!ok){ var e0 = new Error('local'); e0.aiMsg = T('本机离线伴读没有就绪：{1}。打开「更多 → 伴读与 AI 接口设置」重新点「使用这一档」，或换回在线接口。', 'The local offline companion is not ready: {1}. Open “More → Companion & AI settings” and press “Use this” again, or switch back to an online endpoint.', lerr || ''); rej(e0); return; }
      aiRequestGo(text, res, rej);
    });
  });
}
function aiRequestGo(text, res, rej){
    var url = aiUrl(AI.url);
    var opt = { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(lxPatchPayload({
      model: AI.model,
      messages: [{ role: 'system', content: aiSysPrompt() }, { role: 'user', content: text }],
      temperature: 0.2,
      stream: false
    })) };
    if (AI.key) opt.headers['Authorization'] = 'Bearer ' + AI.key;
    var ctl = null, to = null, done = false;
    function fin(err, val){
      if (done) return; done = true;
      if (to) clearTimeout(to);
      AI_CTL = null;
      if (err) rej(err); else res(val);
    }
    to = setTimeout(function(){ try{ if (ctl) ctl.abort(); }catch(e){} fin(new Error('timeout')); }, 60000);
    try{ if (window.AbortController){ ctl = new AbortController(); opt.signal = ctl.signal; AI_CTL = ctl; } }catch(e){}
    fetch(url, opt).then(function(r){
      return r.text().then(function(body){
        if (!r.ok){
          var detail = '';
          try{ var j0 = JSON.parse(body); detail = (j0 && j0.error && (j0.error.message || j0.error)) || (j0 && j0.message) || ''; }catch(e){ detail = String(body || '').slice(0, 160); }
          detail = String(detail || '').slice(0, 160);
          var e = new Error('HTTP ' + r.status);
          if (r.status === 401 || r.status === 403) e.aiMsg = T('接口拒绝了请求（HTTP {1}）：密钥不对、没权限，或余额不足。', 'The endpoint refused the request (HTTP {1}): wrong key, no permission, or out of credit.', r.status) + (detail ? ' · ' + detail : '');
          else if (r.status === 404) e.aiMsg = T('接口返回 404：接口地址或模型名不对。', 'The endpoint returned 404: check the URL or the model name.') + (detail ? ' · ' + detail : '');
          else if (r.status === 429) e.aiMsg = T('接口限流或额度用完（HTTP 429），稍后再试。', 'The endpoint is rate-limiting or out of quota (HTTP 429). Try again later.') + (detail ? ' · ' + detail : '');
          else e.aiMsg = T('接口返回 HTTP {1}。', 'The endpoint returned HTTP {1}.', r.status) + (detail ? ' · ' + detail : '');
          throw e;
        }
        var j = null;
        try{ j = JSON.parse(body); }catch(e){}
        if (!j){
          var e2 = new Error('bad json');
          e2.aiMsg = T('接口返回的不是 JSON：地址可能填错，或该服务不是 OpenAI 兼容的 chat/completions 接口。', 'The response is not JSON — the URL may be wrong, or the service is not an OpenAI-compatible chat/completions endpoint.');
          throw e2;
        }
        var c = j.choices && j.choices[0];
        var out = (c && ((c.message && c.message.content) || c.text)) || '';
        if (Array.isArray(out)) out = out.map(function(x){ return (x && x.text) || ''; }).join('');
        out = aiClean(out);
        if (!out){
          var e3 = new Error('empty');
          e3.aiMsg = T('接口返回了空内容：换一次再试，或检查模型名。', 'The endpoint returned an empty answer — try again, or check the model name.');
          throw e3;
        }
        fin(null, out);
      });
    }).catch(function(err){
      if (done) return;
      if (err && err.aiMsg){ fin(err); return; }
      if (err && (err.name === 'AbortError' || /abort/i.test(String(err.message || '')))){ fin(new Error('timeout')); return; }
      var e = new Error('network');
      e.aiMsg = T('连不上这个接口：地址写错、网络不通，或对方不允许网页直接调用（跨域 CORS）。DeepSeek / 通义千问 / Kimi / 硅基流动 可直接用；本地模型需要允许跨域。', 'Could not reach the endpoint: wrong URL, no network, or the server does not allow browser calls (CORS). DeepSeek / Qwen / Kimi / SiliconFlow work directly; a local model must allow cross-origin calls.');
      fin(e);
    });
}

function aiFillPreset(i){
  var p = AI_PRESETS[i]; if (!p) return;
  var u = $('#aiUrl'), m = $('#aiModel');
  if (u) u.value = p.url;
  if (m) m.value = p.model;
  $$('.ai-chip').forEach(function(b){ b.classList.toggle('on', parseInt(b.getAttribute('data-i'), 10) === i); });
  var k = $('#aiKey'); if (k) try{ k.focus(); }catch(e){}
}
function aiConfigModal(thenRewrite){
  AI_CFG_THEN = !!thenRewrite;
  var chips = AI_PRESETS.map(function(p, i){
    return '<button type="button" class="ai-chip" data-act="aiPreset" data-i="' + i + '">' + escHtml((LANG === 'en' ? p.name[1] : p.name[0]) + (p.free ? T(' · 免费', ' · free') : '')) + '</button>';
  }).join('');
  var cards = AI_PRESETS.map(function(p, i){
    if (!p.free) return '';
    return '<div class="ai-free-card">'
      + '<div class="ai-free-top"><b>' + escHtml(LANG === 'en' ? p.name[1] : p.name[0]) + '</b><span class="ai-free-badge">' + T('免费', 'free') + '</span><span class="muted">' + escHtml(LANG === 'en' ? p.tag[1] : p.tag[0]) + '</span></div>'
      + '<div class="ai-free-desc">' + T('模型 <code>{1}</code>', 'Model <code>{1}</code>', escHtml(p.model)) + '</div>'
      + '<div class="ai-free-steps">' + T('① 点「去注册 / 领 key」打开官网，注册后新建一个 API Key 并复制 → ② 回来点「填入这一项」→ ③ 把 key 粘贴到下面「API Key」，点保存。', '① Press “Sign up / get a key”, register and copy a new API key → ② come back and press “Fill this in” → ③ paste the key into “API key” below and press Save.') + '</div>'
      + '<div class="btn-row"><button type="button" class="btn small" data-act="aiSite" data-u="' + p.site + '">' + T('去注册 / 领 key ↗', 'Sign up / get a key ↗') + '</button><button type="button" class="btn small primary" data-act="aiPreset" data-i="' + i + '">' + T('填入这一项', 'Fill this in') + '</button></div>'
      + '</div>';
  }).join('');
  openModal(T('伴读与 AI · 接口设置（可选）', 'Companion & AI · endpoint settings (optional)'),
    '<p>' + T('这是<b>可选</b>功能，默认关闭：不填接口、也不点任何 AI 按钮（「AI 改稿」、伴读预读、解释这句、问词、解释人物、追问），软件就不会发出任何 AI 请求；Windows 版与安卓版下面还可以点一下把离线伴读模型下到本机（只有你点了才会下载）。', 'This is <b>optional</b> and off by default: unless you fill in an endpoint and press an AI button (AI rewrite, pre-read, explain, ask a word, explain character, follow-up), the app sends no AI requests at all; in the Windows and Android builds you can also download an offline companion model below (only when you press it).') + '</p>'
    + lxBuiltinBlockHTML()
    + '<div class="ai-free"><div class="ai-free-h">' + T('没有 key？先用免费的', 'No key yet? Start with a free one') + '</div>'
    + '<p class="ai-free-lead">' + T('下面两家<b>注册就能免费拿 key</b>，不用充值、不用绑卡（免费额度以平台当时规则为准；如果平台要你充值，就别充，换另一家）。<b>智谱 GLM-4-Flash</b> 中文好、长期免费，推荐先试它。', 'Both offer a <b>free key on sign-up</b> — no top-up, no card (limits follow each provider\'s current terms; if it asks you to pay, don\'t — try the other). <b>Zhipu GLM-4-Flash</b> is free for good and good at Chinese: try it first.') + '</p>'
    + cards
    + '<p class="muted ai-free-foot">' + T('免费接口可能有限速或次数限制，遇到就换另一家；付费接口按量计费，费用由平台收，与 Emendleaf 无关。', 'Free tiers may be rate-limited; if so, try the other one. Paid endpoints bill you per use — the provider charges you, not Emendleaf.') + '</p>'
    + '</div>'
    + aiLocalBlockHTML()
    + '<p>' + T('也可以填任意 <b>OpenAI 兼容</b>接口（DeepSeek、通义千问、Kimi 等按量付费，或上面的本机模型）。AI 改稿只把<b>正在改的那一段</b>发给这个地址；解释这句、问词、解释人物、追问只发<b>那一句 / 那个词 / 人物名与书中相关原句</b>和问题：不发全书、不带设备标识、不发其它段落。', 'You can also fill in any <b>OpenAI-compatible</b> endpoint (DeepSeek, Qwen, Kimi — pay as you go — or a local model above). AI rewrite sends only <b>the paragraph you are editing</b>; explain, ask a word, explain character and follow-up send only <b>that sentence / word / character name, related sentences from the book</b> and your question: never the whole book, no device identifiers, no other paragraphs.') + '</p>'
    + '<div class="ai-presets"><span class="muted">' + T('快捷填入：', 'Quick fill:') + '</span>' + chips + '</div>'
    + '<label class="ai-lab" for="aiUrl">' + T('接口地址', 'Endpoint URL') + '</label>'
    + '<input type="url" id="aiUrl" class="ai-in" placeholder="https://api.deepseek.com/chat/completions" value="' + escAttr(AI.url) + '" autocomplete="off" spellcheck="false">'
    + '<label class="ai-lab" for="aiModel">' + T('模型名', 'Model') + '</label>'
    + '<input type="text" id="aiModel" class="ai-in" placeholder="deepseek-chat" value="' + escAttr(AI.model) + '" autocomplete="off" spellcheck="false">'
    + '<label class="ai-lab" for="aiKey">' + T('API Key（本机模型可留空）', 'API key (leave empty for a local model)') + '</label>'
    + '<input type="password" id="aiKey" class="ai-in" placeholder="sk-…" value="' + escAttr(AI.key) + '" autocomplete="off" spellcheck="false">'
    + '<p class="muted ai-note">' + T('密钥只保存在这台设备的本地存储里：不进导出文件、不上传到别处，只在请求你填的接口时放在请求头里。公用电脑请不要保存。上面列出的云端接口都允许网页直接调用（跨域 CORS）；用本机 127.0.0.1 / localhost 模型时内容不出这台设备，但本机服务也要允许跨域（Ollama 启动前设 OLLAMA_ORIGINS=*，LM Studio 在 Server 里打开 CORS）。', 'The key stays in this device’s local storage only: not in exports, not sent anywhere else — it only goes in the request header to the endpoint you entered. Do not save it on a shared computer. The cloud endpoints above allow browser calls (CORS); with a local 127.0.0.1 / localhost model nothing leaves this device, but the local server must allow CORS too (set OLLAMA_ORIGINS=* before starting Ollama; turn on CORS in LM Studio’s Server tab).') + '</p>'
    + '<div class="modal-foot"><button class="btn" data-act="aiClear">' + T('清除设置', 'Clear') + '</button><button class="btn" data-act="closeModal">' + T('取消', 'Cancel') + '</button><button class="btn primary" data-act="aiSave">' + T('保存', 'Save') + '</button></div>');
  if (lxBridge()){ lxSend('status'); }
}
function aiSaveFromModal(){
  var u = $('#aiUrl') ? $('#aiUrl').value.trim() : '';
  var m = $('#aiModel') ? $('#aiModel').value.trim() : '';
  var k = $('#aiKey') ? $('#aiKey').value : '';
  if (!u || !m){ toast(T('接口地址和模型名都要填。', 'Endpoint and model are both required.'), 2600); return; }
  if (!aiValidUrl(u)){ toast(T('接口地址要以 https:// 开头（本机 127.0.0.1 / localhost 可用 http://）。', 'The endpoint must start with https:// (http:// is allowed only for 127.0.0.1 / localhost).'), 3200); return; }
  aiSave({ url: u, model: m, key: k });
  if (LX.managed && !(LX.ready && u === LX.url && m === LX.model && !k)) lxManagedSet(false);
  var then = AI_CFG_THEN; AI_CFG_THEN = false;
  closeModal();
  if (then){ aiRewriteFlow(); return; }
  toast(T('AI 接口已保存（只存在本机）', 'AI endpoint saved (on this device only).'));
}
function aiClearAll(){
  aiSave({});
  if (lxBridge()){ if (LX.managed) lxManagedSet(false); lxSend('stop'); }
  AI_CFG_THEN = false;
  aiConfigModal(false);
  toast(T('已清除 AI 设置', 'AI settings cleared.'));
}
function renderAiState(){
  var el = $('#aiState'); if (!el) return;
  if (aiReady()){
    el.innerHTML = '<span class="ai-dot on"></span><span>' + T('已配置：<code>{1}</code> · 模型 <code>{2}</code>', 'Configured: <code>{1}</code> · model <code>{2}</code>', escHtml(aiHost(AI.url)), escHtml(AI.model)) + (AI.key ? '' : ' · ' + T('无密钥', 'no key')) + '</span>';
  } else {
    el.innerHTML = '<span class="ai-dot"></span><span>' + T('未配置（默认关闭，不联网）', 'Not configured (off, no network)') + '</span>';
  }
}
function aiRewriteFlow(){
  if (!BOOK) return;
  if (cur.edit === null){
    toast(T('先在正文里双击（手机长按）要改的那一段，再点「AI 改稿」。', 'First open a paragraph for editing (double-click, or press and hold on a phone), then press “AI rewrite”.'), 3200);
    return;
  }
  var p = $('#reader .para.editing'); if (!p) return;
  var txt = String(p.textContent || '').replace(/\r?\n/g, ' ').replace(/[ \t]+/g, ' ').trim();
  if (!txt){ toast(T('这一段是空的。', 'This paragraph is empty.')); return; }
  if (!aiReady()){ aiConfigModal(true); return; }
  AI_REQ = { orig: txt, pIdx: cur.edit, ch: cur.ch };
  openModal(T('AI 改稿 · 发送前确认', 'AI rewrite · confirm before sending'),
    '<p>' + T('接下来会把<b>这一段</b>（约 {1} 字）发给：<br><code>{2}</code> · 模型 <code>{3}</code>', 'This will send <b>this paragraph</b> (about {1} characters) to:<br><code>{2}</code> · model <code>{3}</code>', txt.length, escHtml(AI.url), escHtml(AI.model)) + '</p>'
    + '<pre class="ai-prev">' + escHtml(txt) + '</pre>'
    + '<p class="muted">' + T('只发这一段，不发全书、不带设备标识。对方的收费与隐私规则以你选的接口为准。', 'Only this paragraph is sent — not the book, no device identifiers. Billing and privacy terms are those of the provider you chose.') + '</p>'
    + '<div class="modal-foot"><button class="btn" data-act="closeModal">' + T('取消', 'Cancel') + '</button><button class="btn primary" data-act="aiSend">' + T('发送改稿', 'Send') + '</button></div>');
}
function aiSendNow(){
  if (!AI_REQ) return;
  var req = AI_REQ;
  var seq = ++AI_SEQ;
  AI_BUSY = true;
  openModal(T('AI 改稿中…', 'AI rewriting…'),
    '<p class="ai-wait">' + T('正在等接口返回（最多 60 秒）。不想等可按 Esc 取消，正文不会被改动。', 'Waiting for the endpoint (60 s at most). Press Esc to stop — your text stays unchanged.') + '</p>');
  aiRequest(req.orig).then(function(out){
    if (seq !== AI_SEQ) return;
    AI_BUSY = false;
    aiResultModal(req.orig, out);
  }).catch(function(err){
    if (seq !== AI_SEQ) return;
    AI_BUSY = false;
    var msg = (err && err.aiMsg) ? err.aiMsg : (err && err.message === 'timeout' ? T('接口超时（60 秒）。', 'The endpoint timed out (60 s).') : T('请求失败：{1}', 'Request failed: {1}', String((err && err.message) || err)));
    openModal(T('AI 改稿失败', 'AI rewrite failed'),
      '<p>' + escHtml(msg) + '</p>'
      + '<p class="muted">' + T('正文没有被改动。检查接口地址、模型名、密钥或网络后再试；也可以到「AI 接口设置」里换一个接口。', 'Your text was not changed. Check the endpoint, model, key or network and try again — or pick another endpoint in “AI settings”.') + '</p>'
      + '<div class="modal-foot"><button class="btn" data-act="aiCfg">' + T('AI 接口设置', 'AI settings') + '</button><button class="btn" data-act="closeModal">' + T('返回编辑', 'Back to editing') + '</button><button class="btn primary" data-act="aiRetry">' + T('再试一次', 'Try again') + '</button></div>');
  });
}
function aiResultModal(orig, sugg){
  var rows = Math.min(10, Math.max(3, Math.ceil(sugg.length / 34)));
  var same = sugg === orig;
  openModal(T('AI 改稿建议', 'AI rewrite suggestion'),
    '<p class="muted">' + T('模型 {1} · 只动了这一段。可以直接改下面的建议文字，再决定采纳。', 'Model {1} · only this paragraph was touched. You can edit the suggestion below before accepting.', escHtml(AI.model)) + '</p>'
    + '<div class="ai-lab">' + T('原文', 'Original') + '</div>'
    + '<pre class="ai-prev ai-old">' + escHtml(orig) + '</pre>'
    + '<div class="ai-lab">' + T('建议（可修改）', 'Suggestion (editable)') + '</div>'
    + '<textarea id="aiSugg" class="ai-ta" rows="' + rows + '" spellcheck="false">' + escHtml(sugg) + '</textarea>'
    + (same ? '<p class="muted">' + T('模型认为这一段不需要改。', 'The model found nothing to change.') + '</p>' : '')
    + '<p class="muted">' + T('采纳后会替换本段文字；第一次修改会自动保留导入时的原始备份，可随时还原。', 'Accepting replaces this paragraph; the text as imported is backed up automatically before the first change and can be restored any time.') + '</p>'
    + '<div class="modal-foot"><button class="btn" data-act="closeModal">' + T('取消', 'Cancel') + '</button><button class="btn" data-act="aiRetry">' + T('再改一次', 'Try again') + '</button><button class="btn primary" data-act="aiAdopt">' + T('采纳并保存', 'Accept and save') + '</button></div>');
}
function aiAdoptNow(){
  if (!BOOK || !AI_REQ) return;
  var ta = $('#aiSugg');
  var txt = ta ? String(ta.value || '').replace(/\r?\n+/g, ' ').replace(/[ \t]+/g, ' ').trim() : '';
  var req = AI_REQ;
  closeModal();
  if (cur.edit === null || cur.ch !== req.ch || cur.edit !== req.pIdx){
    toast(T('编辑状态已经变了，这次建议没有应用。', 'The editing session changed, so this suggestion was not applied.'), 2800);
    AI_REQ = null; return;
  }
  if (!txt){ toast(T('建议是空的，没有采纳；要删这一段请直接在正文里清空再保存。', 'The suggestion is empty, nothing applied. To delete the paragraph, clear it in the text and save.'), 3000); return; }
  if (txt === req.orig){ toast(T('没有改动。', 'No change.')); return; }
  var arr = String(BOOK.chapters[req.ch].text || '').split('\n');
  if (req.pIdx < 0 || req.pIdx >= arr.length){
    toast(T('找不到这一段了，没有采纳。', 'That paragraph is gone; nothing applied.'), 2800);
    AI_REQ = null; return;
  }
  markBackup();
  arr[req.pIdx] = txt;
  marksAfterParaEdit(req.ch, req.pIdx, req.orig, txt);
  BOOK.chapters[req.ch].text = arr.join('\n');
  BOOK.modified = true; cur.edit = null; AI_REQ = null;
  afterMutation(T('已采纳 AI 建议并保存（原始备份已保留）', 'AI suggestion accepted and saved (original backup kept).'));
}

/* ================= 0.7 模型缓存 / 分片分析 / 自定义书架 / 面板重做 ================= */
var MODEL_SEQ = 0, ANALYZING = null, MODEL_CACHE_T = 0;
var STORY_CACHE = null, ST_WIN = null, GLIMIT = null;
var PEOPLE_Q = '', PEOPLE_ALL = false, PEOPLE_LIMIT = 100;
var SHELF_ALL = [], PROMPT_CB = null;
var SH_LS = 'emendleaf_shelves_v1';
var SH = {q: '', sort: 'recent', cur: 'all', hits: [], hq: '', qseq: 0, sel: {}, batch: false};
var SHV = shLoad();

function emptyModel(){ return {chars: [], byId: {}, facts: [], co: [], aliasMap: {}, tokens: [], _src: '', names: [], chCounts: {}}; }
function modelRe(){ if (!MODEL._re) MODEL._re = new RegExp(MODEL._src, 'g'); return MODEL._re; }
function hydrateModel(m){
  if (!m || typeof m !== 'object') return emptyModel();
  if (!m.chCounts) m.chCounts = {};
  if (!m.aliasMap) m.aliasMap = {};
  if (!m.tokens) m.tokens = [];
  if (!m.facts) m.facts = [];
  if (!m.co) m.co = [];
  if (!m.chars) m.chars = [];
  if (!m.names) m.names = m.chars.map(function(c){ return c.id; });
  if (!m.byId){ m.byId = {}; m.chars.forEach(function(c){ m.byId[c.id] = c; }); }
  if (m._src) m._re = new RegExp(m._src, 'g'); else { delete m._re; m._src = ''; }
  return m;
}
function plainModel(m){ var o = {}; for (var k in m){ if (k === '_re') continue; o[k] = m[k]; } return o; }
function totalChars(book){ var n = 0, cc = (book && book.chapters) || []; for (var i = 0; i < cc.length; i++) n += (cc[i].text || '').length; return n; }
function modelSig(book){ return 'r2:' + (book.chapters || []).length + ':' + totalChars(book) + ':' + JSON.stringify(book.manual || {}) + ':' + JSON.stringify(book.ignore || []) + ':' + JSON.stringify(book.aliasDel || {}); }
function cacheModelSoon(){
  if (MODEL_CACHE_T) clearTimeout(MODEL_CACHE_T);
  MODEL_CACHE_T = setTimeout(function(){ MODEL_CACHE_T = 0; cacheModelNow(); }, 350);
}
function cacheModelNow(){
  if (!BOOK || !MODEL) return;
  var bid = BOOK.id, sig = modelSig(BOOK);
  var m; try{ m = plainModel(BASE_MODEL || MODEL); }catch(e){ return; }
  try{ auxPut('md:' + bid, {sig: sig, model: m}).catch(function(){}); }catch(e){}
}
function cancelAnalysis(){
  MODEL_SEQ++; ANALYZING = null; anChipHide();
}
function anChipShow(){
  var el = $('#anChip'); if (!el || !ANALYZING) return;
  var ph = ANALYZING.phase === 0 ? T('识别人物', 'finding names') : (ANALYZING.phase === 1 ? T('统计出场', 'counting mentions') : T('抽取关系', 'reading relations'));
  var pct = Math.round(ANALYZING.done / Math.max(1, ANALYZING.total) * 100);
  el.textContent = T('后台整理中 · {1} {2}%', 'Organising in background · {1} {2}%', ph, pct);
  el.classList.remove('hidden');
}
function anChipHide(){ var el = $('#anChip'); if (el) el.classList.add('hidden'); }
function startAnalysis(rec, sig){
  var seq = ++MODEL_SEQ, bid = rec.id;
  ANALYZING = {id: bid, done: 0, total: (rec.chapters || []).length || 1, phase: 0};
  anChipShow();
  analyzeBookAsync(rec, function(p){
    if (seq !== MODEL_SEQ || !ANALYZING) return;
    ANALYZING.done = p.done; ANALYZING.total = p.total; ANALYZING.phase = p.phase; anChipShow();
  }, function(){ return seq === MODEL_SEQ && !!BOOK && BOOK.id === bid; }).then(function(m){
    if (seq !== MODEL_SEQ || !m || !BOOK || BOOK.id !== bid) return;
    ANALYZING = null; anChipHide();
    BASE_MODEL = hydrateModel(m); MODEL = relApplyExtras(BASE_MODEL); STORY_CACHE = null; GINFO = null;
    cacheModelNow();
    hidePop(); clearNameOn();
    try{ renderReader(true); }catch(e){}
    if (SIDE_OPEN) renderPane(SIDE_TAB);
    toast(T('人物与关系整理完了：识别到 {1} 位人物', 'Characters and relations are ready: {1} character(s)', MODEL.chars.length), 2200);
  }).catch(function(){
    if (seq !== MODEL_SEQ) return;
    ANALYZING = null; anChipHide();
  });
}

/* ---------- 自定义书架 ---------- */
function shLoad(){
  try{
    var o = JSON.parse(localStorage.getItem(SH_LS) || '{}') || {};
    var list = Array.isArray(o.list) ? o.list.filter(function(s){ return s && s.id && s.name; }) : [];
    var map = (o.map && typeof o.map === 'object') ? o.map : {};
    return {list: list, map: map};
  }catch(e){ return {list: [], map: {}}; }
}
function shSave(){ try{ localStorage.setItem(SH_LS, JSON.stringify(SHV)); }catch(e){} }
function shById(id){ for (var i = 0; i < SHV.list.length; i++) if (SHV.list[i].id === id) return SHV.list[i]; return null; }
function shCreate(name){
  name = String(name || '').replace(/\s+/g, ' ').trim();
  if (!name) return null;
  if (name.length > 24) name = name.slice(0, 24);
  for (var i = 0; i < SHV.list.length; i++) if (SHV.list[i].name === name) return SHV.list[i];
  var s = {id: 's' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), name: name, ts: Date.now()};
  SHV.list.push(s); shSave(); return s;
}
function shRename(id, name){
  name = String(name || '').replace(/\s+/g, ' ').trim();
  if (!name) return false;
  if (name.length > 24) name = name.slice(0, 24);
  var s = shById(id); if (!s) return false;
  for (var i = 0; i < SHV.list.length; i++) if (SHV.list[i].id !== id && SHV.list[i].name === name) return false;
  s.name = name; shSave(); return true;
}
function shDelete(id){
  SHV.list = SHV.list.filter(function(s){ return s.id !== id; });
  Object.keys(SHV.map).forEach(function(b){
    var a = (SHV.map[b] || []).filter(function(x){ return x !== id; });
    if (a.length) SHV.map[b] = a; else delete SHV.map[b];
  });
  shSave();
}
function shClear(id){
  Object.keys(SHV.map).forEach(function(b){
    var a = (SHV.map[b] || []).filter(function(x){ return x !== id; });
    if (a.length) SHV.map[b] = a; else delete SHV.map[b];
  });
  shSave();
}
function shOfBook(bid){ return SHV.map[bid] || []; }
function shSetBook(bid, ids){
  if (ids && ids.length) SHV.map[bid] = ids.slice(); else delete SHV.map[bid];
  shSave();
}
function shCount(id){ var n = 0; Object.keys(SHV.map).forEach(function(b){ if ((SHV.map[b] || []).indexOf(id) >= 0) n++; }); return n; }
function shUnassign(bid, sid){
  var a = (SHV.map[bid] || []).filter(function(x){ return x !== sid; });
  if (a.length) SHV.map[bid] = a; else delete SHV.map[bid];
  shSave();
}
function shelfFmtSize(n){
  n = n || 0;
  if (LANG === 'en') return n >= 1000000 ? (n / 1000000).toFixed(1) + 'M chars' : (n >= 1000 ? Math.round(n / 1000) + 'k chars' : n + ' chars');
  if (n >= 10000) return (n / 10000).toFixed(1) + ' 万字';
  return n + ' 字';
}
function shChipsHTML(){
  var chips = '<button class="sh-chip' + (SH.cur === 'all' ? ' on' : '') + '" data-act="shPick" data-id="all">' + T('全部', 'All') + ' <i>' + SHELF_ALL.length + '</i></button>';
  SHV.list.forEach(function(s){
    chips += '<button class="sh-chip' + (SH.cur === s.id ? ' on' : '') + '" data-act="shPick" data-id="' + escAttr(s.id) + '">' + escHtml(s.name) + ' <i>' + shCount(s.id) + '</i></button>';
  });
  chips += '<button class="sh-chip add" data-act="shNew">＋ ' + T('新建书架', 'New shelf') + '</button>';
  return chips;
}
function shCurActHTML(){
  if (SH.cur === 'all') return '';
  var s = shById(SH.cur); if (!s) return '';
  return '<div class="sh-curact"><span>' + T('当前书架：<b>{1}</b>', 'Current shelf: <b>{1}</b>', escHtml(s.name)) + '</span><span class="grow"></span>'
    + '<button class="btn small" data-act="shRename">' + T('改名', 'Rename') + '</button>'
    + '<button class="btn small" data-act="shClear">' + T('清空', 'Clear') + '</button>'
    + '<button class="btn small danger" data-act="shDelShelf">' + T('删除书架', 'Delete shelf') + '</button></div>';
}
function shListHTML(){
  var prog = progAll();
  var list = SHELF_ALL.slice();
  if (SH.cur !== 'all') list = list.filter(function(b){ return (SHV.map[b.id] || []).indexOf(SH.cur) >= 0; });
  var q = String(SH.q || '').trim().toLowerCase();
  if (q) list = list.filter(function(b){ var hay = (String(b.title || '') + ' ' + tradOf(String(b.title || '')) + ' ' + String(b.author || '') + ' ' + tradOf(String(b.author || ''))).toLowerCase(); return hay.indexOf(q) >= 0; });
  function lastRead(b){ var p = prog[b.id]; return (p && p.ts) || 0; }
  var charsOf = {};
  function sizeOf(b){ if (charsOf[b.id] == null) charsOf[b.id] = totalChars(b); return charsOf[b.id]; }
  if (SH.sort === 'title') list.sort(function(a, b){ return String(a.title || '').localeCompare(String(b.title || ''), 'zh-Hans-CN'); });
  else if (SH.sort === 'size') list.sort(function(a, b){ return sizeOf(b) - sizeOf(a); });
  else if (SH.sort === 'added') list.sort(function(a, b){ return (b.added || 0) - (a.added || 0); });
  else list.sort(function(a, b){ return (lastRead(b) - lastRead(a)) || ((b.added || 0) - (a.added || 0)); });
  var hitsH = shMarksHTML();
  if (!list.length){
    if (q) return '<div class="empty" style="padding:14px 2px">' + T('这个书架里没有书名或作者带「{1}」的书。', 'No book on this shelf matches “{1}”.', escHtml(trunc(SH.q.trim(), 16))) + '</div>' + hitsH;
    if (SH.cur !== 'all') return '<div class="empty" style="padding:14px 2px">' + T('这个书架还是空的：在「全部」里点某本书的「书架」按钮，把它归进来，或用「导入文件夹」一次导入。', 'This shelf is empty: open “All” and tap a book’s “Shelves” button to put it here, or use “Import folder”.') + '</div>' + hitsH;
    return '<div class="empty" style="padding:6px 2px">' + T('书架还是空的。导入一本书（TXT / EPUB / PDF / MOBI / DOCX / HTML / ZIP）或一个文件夹开始，或先打开内置的示例书体验。', 'The shelf is empty. Import a book (TXT / EPUB / PDF / MOBI / DOCX / HTML / ZIP) or a folder to start, or try the built-in sample book first.') + '</div>' + hitsH;
  }
  return list.map(function(b){
    var p = prog[b.id];
    var pct = p ? Math.round(((p.ch + (p.frac || 0)) / Math.max(1, b.chapters.length)) * 100) : 0;
    var fmt = (b.format || 'txt').toUpperCase(); if (fmt === 'DEMO') fmt = 'TXT';
    var sids = SHV.map[b.id] || [];
    var tags = sids.map(function(id){ var s = shById(id); return s ? '<span class="sh-tag">' + escHtml(s.name) + '</span>' : ''; }).join('');
    var lr = lastRead(b);
    var ck = SH.batch ? '<label class="sh-ck"><input type="checkbox" class="sh-sel-cb" data-id="' + escAttr(b.id) + '"' + ((SH.sel && SH.sel[b.id]) ? ' checked' : '') + ' aria-label="' + escAttr(T('选择', 'Select')) + '"></label>' : '';
    var acts = SH.batch ? '' : '<button class="btn small primary" data-act="openRec" data-id="' + escAttr(b.id) + '">' + T('打开', 'Open') + '</button>'
      + '<button class="btn small" data-act="shEdit" data-id="' + escAttr(b.id) + '">' + T('书名 / 作者', 'Title / author') + '</button>'
      + '<button class="btn small" data-act="shAssign" data-id="' + escAttr(b.id) + '">' + T('书架', 'Shelves') + '</button>'
      + (SH.cur !== 'all' ? '<button class="btn small" data-act="shRemoveFrom" data-id="' + escAttr(b.id) + '">' + T('移出', 'Remove') + '</button>' : '')
      + '<button class="btn small danger" data-act="delRec" data-id="' + escAttr(b.id) + '">' + T('删除', 'Delete') + '</button>';
    return '<div class="sh-row' + (SH.batch ? ' sel-mode' : '') + '">' + ck + shCoverHTML(b)
      + '<div class="sh-main"><div class="sh-title">' + escHtml(disp(b.title)) + '</div>'
      + '<div class="sh-sub">' + escHtml(b.author ? disp(b.author) : T('未知作者', 'Unknown author')) + T(' · {1} 章 · {2} · 已读 {3}%', ' · {1} ch. · {2} · {3}% read', b.chapters.length, shelfFmtSize(sizeOf(b)), Math.min(100, pct)) + (b.modified ? T(' · 已修改', ' · edited') : '') + (lr ? T(' · 最近阅读 {1}', ' · read {1}', escHtml(fmtTime(lr))) : '') + '</div>'
      + (tags ? '<div class="sh-tags">' + tags + '</div>' : '') + '</div>'
      + '<div class="sh-btns">' + acts + '</div></div>';
  }).join('') + hitsH;
}
function shelfBodyHTML(){
  var sorts = [['recent', T('最近阅读', 'Recently read')], ['added', T('最近导入', 'Recently added')], ['title', T('按书名', 'By title')], ['size', T('按大小', 'By size')]];
  return '<div class="sh-chips" id="shChips">' + shChipsHTML() + '</div>'
    + '<div id="shCurAct">' + shCurActHTML() + '</div>'
    + '<div class="sh-toolbar"><button class="btn small' + (SH.batch ? ' on' : '') + '" data-act="shBatchToggle">' + (SH.batch ? T('完成批量', 'Done') : T('批量管理', 'Select')) + '</button><div id="shBatchHost">' + shBatchBarHTML() + '</div></div>'
    + '<div class="field-row sh-search"><input type="search" id="shQ" placeholder="' + escAttr(T('搜书名、作者、划线与想法', 'Search titles, authors, highlights & notes')) + '" value="' + escAttr(SH.q) + '"><select id="shSort" class="sh-sort">' + sorts.map(function(x){ return '<option value="' + x[0] + '"' + (SH.sort === x[0] ? ' selected' : '') + '>' + escHtml(x[1]) + '</option>'; }).join('') + '</select></div>'
    + '<div id="shList">' + shListHTML() + '</div>'
    + '<div class="btn-row" style="margin-top:12px"><button class="btn primary" data-act="importFromShelf">' + T('导入文件（可多选）', 'Import files (multi-select)') + '</button><button class="btn" data-act="importDir" title="' + escAttr(T('递归导入子文件夹里的书；每个一级子文件夹自动建成同名书架（单层文件夹本身也建成一个书架）', 'Recursively imports subfolders; each top-level subfolder becomes a shelf of the same name (a one-level folder becomes a shelf itself)')) + '">' + T('导入文件夹', 'Import folder') + '</button><button class="btn" data-act="addDemo">' + T('添加示例书《雾川夜航》', 'Add the sample book') + '</button></div>'
    + '<p class="muted" style="margin-top:12px">' + T('书架保存在本机（IndexedDB）；「自定义书架」只是分类标签，一本书可放进多个书架，删书架或清空书架都不会删书。也可以点「导入文件夹」，或把文件夹直接拖进窗口：每个一级子文件夹会建成一个同名书架，更深的子文件夹里的书归到那个一级书架；选的文件夹根下直接放书时建成同名书架；ZIP 书箱里的书留在「全部」。换设备或清缓存前请先导出需要的书。', 'The shelf is stored on this device (IndexedDB). Custom shelves are just labels — a book can be on several, and clearing or deleting a shelf never deletes a book. Use “Import folder” or drag a folder into the window: each top-level subfolder becomes a shelf of the same name and books in deeper subfolders join that shelf; books directly inside the picked folder get a shelf named after that folder; books inside ZIP archives stay in “All”. Export the books you need before switching devices or clearing site data.') + '</p>'
    + '<p class="sh-sign"><button class="lnk" data-act="doc" data-doc="open">' + T('© 2026 永远的兰兰（Lanlan Eternal） · MIT 开源许可 · 保留署名', '© 2026 Lanlan Eternal · MIT licence · attribution kept') + '</button></p>';
}
function shRefresh(){
  var c = $('#shChips'); if (c) c.innerHTML = shChipsHTML();
  var a = $('#shCurAct'); if (a) a.innerHTML = shCurActHTML();
  var t = $('#shBatchHost'); if (t) t.innerHTML = shBatchBarHTML();
  var l = $('#shList'); if (l) l.innerHTML = shListHTML();
}
async function openShelf(){
  var all = [];
  try{ all = await dbAll(); }catch(e){ toast(T('读取书架失败', 'Could not read the shelf.')); return; }
  SHV = shLoad();
  var have = {}; all.forEach(function(b){ have[b.id] = 1; });
  var chg = false;
  Object.keys(SHV.map).forEach(function(bid){ if (!have[bid]){ delete SHV.map[bid]; chg = true; } });
  if (chg) shSave();
  SHELF_ALL = all;
  if (SH.cur !== 'all' && !shById(SH.cur)) SH.cur = 'all';
  try{ Object.keys(SH.sel || {}).forEach(function(k){ if (!have[k]) delete SH.sel[k]; }); }catch(e){}
  openModal(T('书架', 'Shelf'), shelfBodyHTML());
}
function deleteRec(id){
  var fromShelf = MODAL_OPEN();
  dbGet(id).then(function(rec){
    if (!rec){ toast(T('记录不存在', 'Record not found.')); return; }
    openConfirm(T('删除书架里的{1}？', 'Delete {1} from the shelf?', qt(rec.title)), T('只删除本机书架副本（含修改记录、划线笔记与伴读缓存）；不会影响你的原始文件。', 'Only the copy on this device is removed (edits, highlights, notes and pre-read packs included); your original file is untouched.'), T('删除', 'Delete'), function(){
      dbDel(id).then(function(){
        try{ auxDel('md:' + id); auxDel('mk:' + id); }catch(e){}
        try{
          var ks = auxKeys('bd:' + id + ':') || [];
          ks.then(function(arr){ (arr || []).forEach(function(k){ auxDel(k).catch(function(){}); }); }).catch(function(){});
        }catch(e){}
        Object.keys(SHV.map).forEach(function(b){ if (b === id) delete SHV.map[b]; });
        shSave();
        if (BOOK && BOOK.id === id){ cancelAnalysis(); banduStopAll(); PACK_CI = {}; BOOK = null; MODEL = null; FIND = []; GINFO = null; MARKS = []; SENT = null; hideSBar(); closeSide(); renderWelcome(); }
        if (fromShelf || MODAL_OPEN()) openShelf();
        toast(T('已从书架删除', 'Removed from the shelf.'));
      });
    });
  });
}
function openPrompt(title, label, value, ph, cb){
  PROMPT_CB = cb || null;
  openModal(title, '<label class="ai-lab" for="prIn">' + escHtml(label) + '</label><input type="text" id="prIn" class="ai-in" maxlength="24" placeholder="' + escAttr(ph || '') + '" value="' + escAttr(value || '') + '" autocomplete="off"><div class="modal-foot"><button class="btn" data-act="promptCancel">' + T('取消', 'Cancel') + '</button><button class="btn primary" data-act="promptOK">' + T('确定', 'OK') + '</button></div>', {small: true});
  setTimeout(function(){ var el = $('#prIn'); if (el){ try{ el.focus(); el.select(); }catch(e){} } }, 40);
}
function assignModal(bid){
  dbGet(bid).then(function(rec){
    if (!rec) return;
    SHV = shLoad();
    var cur = SHV.map[bid] || [];
    var rows = SHV.list.map(function(s){
      return '<label class="as-item"><input type="checkbox" class="as-cb" value="' + escAttr(s.id) + '"' + (cur.indexOf(s.id) >= 0 ? ' checked' : '') + '> <span>' + escHtml(s.name) + '</span></label>';
    }).join('');
    var body = (rows ? '<div class="as-list">' + rows + '</div>' : '<p class="pane-note">' + T('还没有自定义书架，在下面填个名字新建一个。', 'No custom shelves yet — name one below to create it.') + '</p>')
      + '<label class="ai-lab" for="asNew">' + T('新建书架并加入（可留空）', 'New shelf and add to it (optional)') + '</label>'
      + '<input type="text" id="asNew" class="ai-in" maxlength="24" placeholder="' + escAttr(T('例如：历史 / 待读 / 网文', 'e.g. History / To read')) + '" autocomplete="off">'
      + '<p class="muted" style="margin-top:8px">' + T('一本书可以同时放进多个书架；书架只是分类，不动书的内容。', 'A book can sit on several shelves; shelves are just labels and never touch the book itself.') + '</p>'
      + '<div class="modal-foot"><button class="btn" data-act="closeModal">' + T('取消', 'Cancel') + '</button><button class="btn primary" data-act="asSave" data-id="' + escAttr(bid) + '">' + T('保存归类', 'Save') + '</button></div>';
    openModal(T('归类到书架', 'Shelves for {0}'.replace('{0}', qt(rec.title))), body, {small: true});
  });
}

/* ---------- 人物面板（搜索 + 前 100 位） ---------- */
function peopleIgnHTML(){
  var ig = (BOOK && BOOK.ignore) || [];
  if (!ig.length) return '';
  return '<div class="divider"></div><p class="pane-note" style="margin:0">' + T('你已忽略 <b>{1}</b> 个不是人名的词：{2} ', 'You have ignored <b>{1}</b> non-name word(s): {2} ', ig.length, escHtml(ig.slice(0, 12).join(LANG === 'en' ? ', ' : '、')) + (ig.length > 12 ? '…' : '')) + '<button class="lnk" data-act="unignoreAll">' + T('全部恢复', 'Restore all') + '</button></p>';
}
function renderPeople(){
  var box = $('#pane-chars'); if (!box) return;
  var pplTools = '<div class="btn-row ppl-tools"><button type="button" class="btn small primary" data-act="pplAddOpen">＋ ' + T('手动添加人物', 'Add a character') + '</button><button type="button" class="btn small" data-act="relAIOpen">✦ ' + T('用模型修正关系', 'Refine with model') + '</button><button type="button" class="btn small" data-act="bioHub">✦ ' + T('人物小传 · 导出', 'Portraits · export') + '</button></div>';
  if (!MODEL || !MODEL.chars.length){
    box.innerHTML = pplTools + '<div class="empty">' + T('还没识别到人物。<br>离线规则依据「对话 / 动作提示词前的姓名」、关系句与常见姓氏统计，篇幅太短、人名少见（西幻、音译名）时可能为空。可以点上面「手动添加人物」填上名字（或在正文里选中名字右键「标为人名 / 别名」），或用「✦ 用模型修正关系」结合模型从原文里找。',
      'No characters recognised yet.<br>The offline rule relies on names before speech / action cues, relation sentences and common surnames, so very short texts or unusual / translated names may yield nothing. Use “Add a character” above (or right-click a selected name in the text → “Mark as a character name”), or “Refine with model” to have the model find them in the text.') + '</div>' + peopleIgnHTML();
    return;
  }
  box.innerHTML = pplTools + '<p class="pane-note">' + T('共识别出 <b>{1}</b> 个人物（离线规则为主，可能出现误识；可点「✦ 用模型修正关系」结合模型补全人物与关系，也可手动添加人物、加别名、加关系，编辑或删除关系（1.5.1），在人物卡里点别名可改可删、合并误拆的人，或把不是人名的词忽略掉）。数字为全书出现次数（含别名）。',
      '<b>{1}</b> character(s) recognised (offline rule mainly, may misread; press “✦ Refine with model” to find more characters and relations with the model, or add characters, aliases and relations by hand, edit or remove relations, edit or remove aliases on a card, merge split ones, or ignore words that are not names — 1.5.1). The number counts mentions across the book, aliases included.', MODEL.chars.length) + '</p>'
    + '<div class="field-row ppl-search"><input type="search" id="pplQ" placeholder="' + escAttr(T('搜人物名或别名', 'Search name or alias')) + '" value="' + escAttr(PEOPLE_Q) + '"><button class="btn small" data-act="pplClear">' + T('清除', 'Clear') + '</button></div>'
    + '<div id="pplList"></div>' + peopleIgnHTML();
  renderPeopleList();
}
function renderPeopleList(){
  var box = $('#pplList'); if (!box || !MODEL) return;
  var q = PEOPLE_Q.trim().toLowerCase();
  var all = MODEL.chars;
  var list = q ? all.filter(function(c){ return c.name.toLowerCase().indexOf(q) >= 0 || (c.aliases || []).some(function(a){ return String(a).toLowerCase().indexOf(q) >= 0; }); }) : all;
  var shown = PEOPLE_ALL ? list : list.slice(0, PEOPLE_LIMIT);
  var rows = shown.map(function(c){
    var alias = c.aliases.length ? T('别名：{1}', 'Also known as: {1}', c.aliases.join(LANG === 'en' ? ', ' : '、')) : T('点开看人物卡与关系', 'Open for card & relations');
    var fc = c.first && BOOK.chapters[c.first.ch] ? BOOK.chapters[c.first.ch].title : '';
    return '<button class="p-item" data-act="charPop" data-cid="' + escAttr(c.id) + '"><span class="p-ava">' + escHtml(c.name.charAt(0)) + '</span><span class="p-main"><span class="p-name">' + escHtml(c.name) + '</span><span class="p-sub">' + escHtml(alias) + (fc ? T(' · 首见 {1}', ' · first in {1}', escHtml(fc)) : '') + '</span></span><span class="p-cnt">' + T('{1} 次', '×{1}', c.count) + '</span><span class="p-bio" data-act="bioOpen" data-cid="' + escAttr(c.id) + '" title="' + escAttr(T('直接写人物小传', 'Open the character portrait')) + '">✦ ' + T('小传', 'Bio') + '</span></button>';
  }).join('');
  var foot = '';
  if (list.length > PEOPLE_LIMIT){
    foot = '<div class="btn-row">' + (PEOPLE_ALL
      ? '<button class="btn small" data-act="pplLess">' + T('收起，只看前 {1} 位', 'Show top {1} only', PEOPLE_LIMIT) + '</button>'
      : '<button class="btn small" data-act="pplMore">' + T('显示全部 {1} 位', 'Show all {1}', list.length) + '</button>') + '</div>';
  }
  var stat = T('共 {1} 人{2}，当前列出 {3} 位', '{1} character(s){2}, showing {3}', all.length, q ? T('，匹配「{1}」', ' matching “{1}”', trunc(PEOPLE_Q.trim(), 12)) : '', shown.length);
  box.innerHTML = '<p class="pane-note" style="margin-bottom:6px">' + stat + '</p><div class="p-list">' + (rows || '<div class="empty" style="padding:10px">' + T('没有匹配的人物', 'No matching character') + '</div>') + '</div>' + foot
    + '<div class="divider"></div><p class="pane-note" style="margin:0">' + T('想看谁和谁有什么牵连？到「关系」里看关系图，每条线都能点回原文句子。', 'Want to see who is tied to whom? Open “Relations” for the map — every line links back to the sentence it came from.') + '</p>'
    + '<p class="pane-note" style="margin:6px 0 0">' + T('点开人物卡，可让本机模型或伴读接口写「✦ 人物小传」、回答「✦ 问 TA 的事」；只发人物资料与离线整理的原句，可能有错误、遗漏或误读。', 'Open a character card to have the local model / companion endpoint write a “✦ Portrait” or answer “✦ Ask about them”; only character notes and sentences gathered offline are sent — may be wrong, incomplete or misleading.') + '</p>';
}
function renderTOC(){
  var box = $('#pane-toc'); if (!box || !BOOK) return;
  var bmHtml = '';
  if (BMARKS.length){
    var bms = BMARKS.slice().sort(function(a, b){ return a.ch - b.ch || (a.page || 0) - (b.page || 0); });
    bmHtml = '<div class="sec-title">' + T('书签（{1}）', 'Bookmarks ({1})', bms.length) + '</div><div class="bm-list">' + bms.map(function(b){
      var t = b.text || ((BOOK.chapters[b.ch] && BOOK.chapters[b.ch].title) || '');
      return '<div class="bm-row"><button class="toc-item bm-go" data-act="bmGo" data-id="' + escAttr(b.id) + '"><span class="toc-num">★</span><span class="bm-tx">' + escHtml(trunc(disp(t), 40)) + '<small>' + T('第 {1} 章', 'Ch. {1}', b.ch + 1) + (b.s >= 0 ? ' · ' + T('句子', 'sentence') : '') + '</small></span></button><button class="bm-del" data-act="bmDel" data-id="' + escAttr(b.id) + '" title="' + escAttr(T('删除书签', 'Remove bookmark')) + '" aria-label="' + escAttr(T('删除书签', 'Remove bookmark')) + '">×</button></div>';
    }).join('') + '</div><div class="divider"></div>';
  }
  var bmCnt = {};
  BMARKS.forEach(function(b){ bmCnt[b.ch] = (bmCnt[b.ch] || 0) + 1; });
  box.innerHTML = bmHtml + '<p class="pane-note">' + T('共 {1} 章，点标题跳转。带 <span class="toc-bd">✦</span> 的是已预读伴读的章节。', '{1} chapter(s). Click a title to jump. A <span class="toc-bd">✦</span> marks a chapter with a pre-read companion pack.', BOOK.chapters.length) + '</p>' + BOOK.chapters.map(function(ch, i){
    return '<button class="toc-item' + (i === cur.ch ? ' on' : '') + '" data-act="goCh" data-i="' + i + '"><span class="toc-num">' + (i + 1) + '</span><span>' + escHtml(disp(ch.title)) + '</span>' + (bmCnt[i] ? ' <span class="toc-bm" title="' + escAttr(T('有 {1} 个书签', '{1} bookmark(s)', bmCnt[i])) + '">★' + bmCnt[i] + '</span>' : '') + (typeof PACK_CI !== 'undefined' && PACK_CI[i] ? ' <span class="toc-bd" title="' + escAttr(T('已预读伴读', 'Pre-read companion')) + '">✦</span>' : '') + '</button>';
  }).join('');
}

/* ---------- 脉络面板（canvas 热力条 + 窗口渲染） ---------- *//* ---------- 脉络面板（canvas 热力条 + 窗口渲染） ---------- */
function getStory(){
  if (!BOOK || !MODEL) return null;
  if (STORY_CACHE && STORY_CACHE.m === MODEL && STORY_CACHE.book === BOOK && STORY_CACHE.n === BOOK.chapters.length) return STORY_CACHE.st;
  var st = buildStory(BOOK, MODEL);
  STORY_CACHE = {m: MODEL, book: BOOK, n: BOOK.chapters.length, st: st};
  return st;
}
function drawHeat(st){
  var cv = $('#smCv'); if (!cv || !st || !BOOK) return;
  var nCh = Math.max(1, BOOK.chapters.length), rows = st.cast.slice(0, 8);
  var Wc = Math.max(220, cv.clientWidth || 300), rowH = 15, gap = 4;
  var Hc = rows.length * rowH + Math.max(0, rows.length - 1) * gap + 2;
  var dpr = Math.min(2.5, window.devicePixelRatio || 1);
  cv.width = Math.round(Wc * dpr); cv.height = Math.round(Hc * dpr); cv.style.height = Hc + 'px';
  cv.setAttribute('data-nch', String(nCh)); cv.setAttribute('data-nrows', String(rows.length));
  var ctx = cv.getContext('2d'); if (!ctx) return;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, Wc, Hc);
  var cs = getComputedStyle(document.documentElement);
  var cOff = (cs.getPropertyValue('--panel2') || '#eee').trim() || '#eee';
  var cOn = (cs.getPropertyValue('--acc') || '#2D6189').trim() || '#2D6189';
  var cCur = (cs.getPropertyValue('--hl') || '#A9502B').trim() || '#A9502B';
  var cw = Wc / nCh;
  rows.forEach(function(c, ri){
    var y = ri * (rowH + gap);
    var map = {}; c.chs.forEach(function(x){ map[x.ci] = x.n; });
    ctx.fillStyle = cOff; ctx.globalAlpha = 0.5;
    ctx.fillRect(0, y, Wc, rowH);
    ctx.fillStyle = cOn;
    for (var ci = 0; ci < nCh; ci++){
      var n = map[ci]; if (!n) continue;
      ctx.globalAlpha = n >= 5 ? 1 : (n >= 3 ? 0.72 : 0.42);
      var x = ci * cw, w = Math.max(1, cw - (cw > 3 ? 1 : 0));
      ctx.fillRect(x, y, w, rowH);
    }
  });
  ctx.globalAlpha = 1; ctx.fillStyle = cCur;
  var mx = (cur.ch + 0.5) * cw;
  ctx.fillRect(Math.max(0, mx - 1), 0, 2, Hc);
}
function renderStory(){
  var box = $('#pane-story'); if (!box || !BOOK) return;
  if (typeof ST_AI !== 'undefined' && ST_AI.book !== BOOK.id) ST_AI = { book: BOOK.id, notes: {}, busy: {}, err: {}, stopped: {}, ctl: {}, usage: {}, seq: {}, loaded: {} };
  if (!MODEL){ box.innerHTML = ''; return; }
  var st;
  try{ st = getStory(); }catch(e){ box.innerHTML = '<div class="empty">' + T('脉络生成失败：{1}', 'Could not build the outline: {1}', escHtml(String(e && e.message || e))) + '</div>'; return; }
  if (!st){ box.innerHTML = ''; return; }
  var nCh = Math.max(1, BOOK.chapters.length);
  if (!ST_WIN) ST_WIN = {a: Math.max(0, cur.ch - 20), b: Math.min(nCh - 1, cur.ch + 20)};
  ST_WIN.a = Math.max(0, Math.min(ST_WIN.a, nCh - 1));
  ST_WIN.b = Math.min(nCh - 1, Math.max(ST_WIN.a, ST_WIN.b));
  var rowsN = Math.min(8, st.cast.length);
  var html = '<p class="pane-note">' + T('按章梳理「谁出场 · 关系线索 · 关键句」，由离线规则摘录，只作阅读回顾与定位，<b>不是完整摘要</b>，可能漏掉线索，请以原文为准。点标题、人物或句子可跳转。', 'Chapter by chapter: who appears, relation clues and key lines, excerpted by offline rules for review and navigation. <b>Not a full summary</b> — clues may be missed; trust the text itself. Click a title, name or line to jump.') + '</p>';
  if (rowsN){
    html += '<div class="sec-title">' + T('人物出场（出现最多的前 {1} 位）', 'Who appears (top {1})', rowsN) + '</div>'
      + '<canvas id="smCv" class="sm-cv" aria-label="' + escAttr(T('人物出场热力条', 'Appearance heat strip')) + '"></canvas>'
      + '<div class="sm-legend">' + st.cast.slice(0, rowsN).map(function(c){ return '<button class="sm-name" data-act="charPop" data-cid="' + escAttr(c.id) + '">' + escHtml(c.name) + ' <i>' + c.count + '</i></button>'; }).join('') + '</div>'
      + '<p class="pane-note" style="margin:6px 0 0">' + T('热力条横着是全书章节，颜色越深本章出现越多，竖线是当前章；点任意位置跳到那一章。', 'The strip runs across the whole book: darker means more mentions in that chapter, the vertical line marks the current chapter. Click anywhere to jump there.') + '</p>';
  }
  var a = ST_WIN.a, b = ST_WIN.b;
  var chHtml = st.chapters.slice(a, b + 1).map(function(sc){
    var chips = sc.chars.slice(0, 8).map(function(x){
      return '<button class="st-chip" data-act="charPop" data-cid="' + escAttr(x.id) + '">' + escHtml(x.name) + ' <i>×' + x.n + '</i></button>';
    }).join('');
    var facts = sc.facts.map(function(x){
      return '<button class="st-fact" data-act="factGo" data-i="' + x.idx + '">' + stmtHTML(x.fact, null) + '</button>';
    }).join('');
    var keys = sc.keys.map(function(q){
      return '<button class="st-key" data-act="quoteGo" data-ch="' + sc.ci + '" data-q="' + escAttr(q) + '">“' + escHtml(q) + '”</button>';
    }).join('');
    return '<div class="story-ch">'
      + '<button class="story-title' + (sc.ci === cur.ch ? ' on' : '') + '" data-act="goCh" data-i="' + sc.ci + '"><span class="toc-num">' + (sc.ci + 1) + '</span><span>' + escHtml(sc.title) + '</span></button>'
      + (chips ? '<div class="st-line"><span class="st-lab">' + T('出场', 'Here') + '</span><div class="st-chips">' + chips + '</div></div>' : '')
      + (facts ? '<div class="st-line"><span class="st-lab">' + T('关系线索', 'Clue') + '</span><div class="st-chips">' + facts + '</div></div>' : '')
      + (keys ? '<div class="st-line st-keys"><span class="st-lab">' + T('关键句', 'Key line') + '</span><div class="st-quotes">' + keys + '</div></div>' : '')
      + '<div class="st-line st-ai-line"><span class="st-lab">✦ ' + T('人物动向', 'AI note') + '</span><div class="st-ai-body" id="stAi_' + sc.ci + '">' + stNoteHTML(sc.ci) + '</div></div>'
      + '</div>';
  }).join('');
  html += '<div class="sec-title" style="margin-top:14px">' + T('分章脉络', 'Chapter threads') + '</div>'
    + '<div class="st-winbar"><button class="btn small" data-act="stPrev"' + (a <= 0 ? ' disabled' : '') + '>‹ ' + T('前 20 章', 'Prev 20') + '</button><span class="muted">' + T('第 {1}–{2} 章 / 共 {3} 章', 'Ch. {1}–{2} of {3}', a + 1, b + 1, nCh) + '</span><button class="btn small" data-act="stNext"' + (b >= nCh - 1 ? ' disabled' : '') + '>' + T('后 20 章', 'Next 20') + ' ›</button><button class="btn small" data-act="stHere">' + T('回到当前章', 'This chapter') + '</button></div>'
    + (chHtml || '<div class="empty">' + T('这本书还没有章节。', 'This book has no chapters yet.') + '</div>');
  box.innerHTML = html;
  drawHeat(st);
}

// 脉络：点人物出场热力条任意位置跳到对应章
if (typeof document !== 'undefined' && document.addEventListener){
  document.addEventListener('click', function(e){
    var t = e.target;
    if (!t || t.id !== 'smCv' || !BOOK) return;
    var r = t.getBoundingClientRect();
    if (!r || !r.width) return;
    var nCh = Math.max(1, BOOK.chapters.length);
    var ci = Math.floor((e.clientX - r.left) / r.width * nCh);
    if (ci < 0) ci = 0;
    if (ci >= nCh) ci = nCh - 1;
    goChapter(ci);
  });
}

/* ================= 0.8 划线 · 批注 · 句读卡 · 离线小词典 ================= */
var MARKS = [];
var MK_COLORS = [['yellow', '黄', 'Yellow'], ['green', '绿', 'Green'], ['blue', '蓝', 'Blue'], ['pink', '粉', 'Pink']];
var SENT = null;
var MK_NOTE_ID = null, ASK_CTX = null;

function marksIn(ch, p){
  var out = [];
  for (var i = 0; i < MARKS.length; i++){ var m = MARKS[i]; if (m.ch === ch && m.p === p) out.push(m); }
  out.sort(function(a, b){ return a.s - b.s || a.e - b.e; });
  return out;
}
function markSave(){ if (!BOOK) return; try{ auxPut('mk:' + BOOK.id, MARKS).catch(function(){}); }catch(e){} }
function marksLoad(id){
  MARKS = [];
  return auxGet('mk:' + id).then(function(a){
    if (Array.isArray(a)) MARKS = a.filter(function(m){ return m && typeof m.ch === 'number' && typeof m.p === 'number' && typeof m.s === 'number' && typeof m.e === 'number'; });
  }).catch(function(){});
}
function markById(id){ for (var i = 0; i < MARKS.length; i++) if (MARKS[i].id === id) return MARKS[i]; return null; }
function markExact(ch, p, s, e){ for (var i = 0; i < MARKS.length; i++){ var m = MARKS[i]; if (m.ch === ch && m.p === p && m.s === s && m.e === e) return m; } return null; }
function markOverlap(ch, p, s, e){ for (var i = 0; i < MARKS.length; i++){ var m = MARKS[i]; if (m.ch === ch && m.p === p && m.s < e && m.e > s) return m; } return null; }
function mkColorLabel(c){ for (var i = 0; i < MK_COLORS.length; i++) if (MK_COLORS[i][0] === c) return LANG === 'en' ? MK_COLORS[i][2] : MK_COLORS[i][1]; return c; }
function refreshPara(ch, p){
  if (!BOOK || ch !== cur.ch || cur.edit !== null) return;
  var el = $('#reader .para[data-p="' + p + '"]'); if (!el) return;
  var lines = String(BOOK.chapters[ch].text || '').split('\n');
  if (lines[p] == null) return;
  el.innerHTML = paraHTML(lines[p], p);
}
function clearSentence(){
  if (!SENT) { hideSBar(); return; }
  var s = SENT; SENT = null; hideSBar();
  if (BOOK && s.ch === cur.ch){ refreshPara(s.ch, s.p); }
}
function hideSBar(){ var el = $('#sBar'); if (el){ el.classList.add('hidden'); el.innerHTML = ''; } }

/* ---------- 正文段落渲染：人名 / 伴读词条 / 划线 / 句读高亮 四层叠加 ---------- */
function paraHTML(text, pIdx){
  text = String(text == null ? '' : text);
  if (!text) return '';
  var ch = cur.ch;
  var mk = (pIdx != null && BOOK && MARKS.length) ? marksIn(ch, pIdx) : null;
  var terms = (pIdx != null && typeof curTerms === 'function') ? curTerms(text) : null;
  var namesOn = !!(MODEL && MODEL._src && S.highlight);
  var sentOn = !!(SENT && BOOK && SENT.ch === ch && SENT.p === pIdx && SENT.e > SENT.s);
  var nMk = mk ? mk.length : 0, nTm = terms ? terms.length : 0;
  if (!namesOn && !nMk && !nTm && !sentOn) return escHtml(S.trad ? tradOf(text) : text);
  var n = text.length, i, q;
  var nameId = new Array(n), termIx = new Array(n), markIx = new Array(n), sentA = null;
  for (i = 0; i < n; i++){ nameId[i] = ''; termIx[i] = -1; markIx[i] = -1; }
  if (namesOn){
    var re = modelRe(); re.lastIndex = 0; var m;
    while ((m = re.exec(text))){
      var id = MODEL.aliasMap[m[0]] || '';
      if (id){ for (q = m.index; q < m.index + m[0].length && q < n; q++) nameId[q] = id; }
      if (m[0].length === 0) re.lastIndex++;
    }
  }
  for (i = 0; i < nMk; i++){
    var mm = mk[i];
    for (q = Math.max(0, mm.s); q < Math.min(n, mm.e); q++) markIx[q] = i;
  }
  for (i = 0; i < nTm; i++){
    var tm = terms[i];
    for (q = tm.i; q < tm.i + tm.w.length && q < n; q++) if (!nameId[q] && termIx[q] < 0) termIx[q] = i;
  }
  if (sentOn){
    sentA = new Array(n);
    for (i = 0; i < n; i++) sentA[i] = (i >= SENT.s && i < SENT.e) ? 1 : 0;
  }
  var out = '', pos = 0;
  while (pos < n){
    var mi = markIx[pos], ni = nameId[pos], ti = termIx[pos], si = sentA ? sentA[pos] : 0;
    var j = pos + 1;
    while (j < n && markIx[j] === mi && nameId[j] === ni && termIx[j] === ti && (sentA ? sentA[j] : 0) === si) j++;
    var seg = escHtml(S.trad ? tradOf(text.slice(pos, j)) : text.slice(pos, j));
    if (si) seg = '<span class="sent-hl">' + seg + '</span>';
    if (ti >= 0) seg = '<span class="bt" data-w="' + escAttr(terms[ti].w) + '">' + seg + '</span>';
    if (ni) seg = '<span class="cname" data-cid="' + escAttr(ni) + '">' + seg + '</span>';
    if (mi >= 0){ var mk0 = mk[mi]; seg = '<span class="mk mc-' + escAttr(mk0.color || 'yellow') + (mk0.note ? ' has-note' : '') + '" data-mid="' + escAttr(mk0.id) + '">' + seg + '</span>'; }
    out += seg; pos = j;
  }
  return out;
}

/* ---------- 句子定位 ---------- */
function sentenceAt(text, off){
  var n = text.length; if (!n) return null;
  if (off < 0) off = 0; if (off >= n) off = n - 1;
  var END = '。！？!?…';
  var a = off, b = off;
  while (a > 0 && END.indexOf(text.charAt(a - 1)) < 0) a--;
  while (b < n && END.indexOf(text.charAt(b)) < 0) b++;
  while (b < n && END.indexOf(text.charAt(b)) >= 0) b++;
  while (b < n && '”"’\'」』）)'.indexOf(text.charAt(b)) >= 0) b++;
  while (a < b && /[\s\u3000]/.test(text.charAt(a))) a++;
  if (b <= a) return null;
  return {s: a, e: b, text: text.slice(a, b)};
}
function wordAt(sentence, relOff){
  var n = sentence.length; if (!n) return '';
  if (relOff < 0) relOff = 0; if (relOff > n) relOff = n;
  function han(c){ return /[\u4e00-\u9fa5]/.test(c); }
  var idx = Math.min(n - 1, relOff);
  if (!han(sentence.charAt(idx))) { if (idx > 0 && han(sentence.charAt(idx - 1))) idx--; else return ''; }
  var a = idx, b = idx + 1;
  while (a > 0 && han(sentence.charAt(a - 1))) a--;
  while (b < n && han(sentence.charAt(b))) b++;
  if (b - a <= 1) return sentence.slice(a, b);
  if (b - a <= 4) return sentence.slice(a, b);
  var s = Math.max(a, Math.min(idx - 1, b - 4));
  return sentence.slice(s, s + 4);
}
function paraAndOffsetAt(x, y){
  var node = null, off = 0;
  try{
    if (document.caretRangeFromPoint){ var rng = document.caretRangeFromPoint(x, y); if (rng){ node = rng.startContainer; off = rng.startOffset; } }
  }catch(e){}
  if (!node){
    try{ if (document.caretPositionFromPoint){ var cp = document.caretPositionFromPoint(x, y); if (cp){ node = cp.offsetNode; off = cp.offset; } } }catch(e){}
  }
  if (!node){
    var elp = document.elementFromPoint(x, y);
    var pe = elp && elp.closest ? elp.closest('p.para') : null;
    if (!pe || pe.classList.contains('empty')) return null;
    return {p: parseInt(pe.getAttribute('data-p'), 10), off: 0};
  }
  var el = node.nodeType === 1 ? node : node.parentNode;
  var p = el && el.closest ? el.closest('p.para') : null;
  if (!p || p.classList.contains('empty')) return null;
  var pIdx = parseInt(p.getAttribute('data-p'), 10);
  if (isNaN(pIdx)) return null;
  var total = 0;
  try{
    var r = document.createRange();
    r.selectNodeContents(p);
    if (node.nodeType === 3){ r.setEnd(node, off); }
    else {
      var rr = document.createRange();
      rr.setStart(p, 0); rr.setEnd(node, off);
      total = rr.toString().length;
      r = null;
    }
    if (r) total = r.toString().length;
  }catch(e){ total = 0; }
  return {p: pIdx, off: Math.max(0, total)};
}
function openSentenceRange(ch, p, s, e, text, off){
  var prev = SENT;
  SENT = {ch: ch, p: p, s: s, e: e, text: text, off: (typeof off === 'number' ? off : Math.floor((s + e) / 2))};
  if (prev && (prev.ch !== ch || prev.p !== p)) refreshPara(prev.ch, prev.p);
  refreshPara(ch, p);
  showSBar();
  hidePop(); clearNameOn(); closeDrops();
}
function openSentenceAt(x, y){
  if (!BOOK || cur.edit !== null) return;
  var po = paraAndOffsetAt(x, y); if (!po) return;
  var lines = String(BOOK.chapters[cur.ch].text || '').split('\n');
  var text = lines[po.p]; if (!text) return;
  var sn = sentenceAt(text, po.off); if (!sn) return;
  openSentenceRange(cur.ch, po.p, sn.s, sn.e, sn.text, po.off);
}
function openSentenceOnMark(m){
  if (!BOOK || !m || cur.edit !== null) return;
  if (m.ch !== cur.ch){ goChapter(m.ch); setTimeout(function(){ openSentenceOnMark(m); }, 120); return; }
  var lines = String(BOOK.chapters[m.ch].text || '').split('\n');
  var para = lines[m.p] || '';
  if (para.slice(m.s, m.e) === m.text){ openSentenceOnRange2(m); return; }
  // 位置漂了：在段里找原句，找不到就把这句话所在位置附近选出来
  var at = para.indexOf(m.text);
  if (at >= 0){ m.s = at; m.e = at + m.text.length; markSave(); openSentenceOnRange2(m); return; }
  var sn = sentenceAt(para, Math.max(0, m.s)) || (para ? {s: 0, e: para.length, text: para} : null);
  if (!sn) return;
  openSentenceRange(m.ch, m.p, sn.s, sn.e, sn.text, m.s);
}
function openSentenceOnRange2(m){
  openSentenceRange(m.ch, m.p, m.s, m.e, m.text, m.s);
}

/* ---------- 0.15 自由选区划线（字词 / 句子 / 段落）+ 选区浮条 ---------- */
var SELBAR = { on: false, info: null, hold: 0 };
function selBarEl(){
  var el = $('#selBar');
  if (!el){
    el = document.createElement('div'); el.id = 'selBar'; el.className = 'sel-bar hidden';
    el.setAttribute('role', 'toolbar'); document.body.appendChild(el);
  }
  return el;
}
function paraOfNode(node){
  var el = node && node.nodeType === 1 ? node : (node ? node.parentNode : null);
  return (el && el.closest) ? el.closest('p.para') : null;
}
function offInPara(paraEl, node, off){
  try{
    var rg = document.createRange();
    rg.selectNodeContents(paraEl);
    rg.setEnd(node, off);
    return rg.toString().length;
  }catch(e){ return -1; }
}
function selInfo(){
  if (!BOOK || cur.edit !== null || (typeof MODAL_OPEN === 'function' && MODAL_OPEN())) return null;
  var sel; try{ sel = window.getSelection(); }catch(e){ return null; }
  if (!sel || !sel.rangeCount || sel.isCollapsed) return null;
  var rg = sel.getRangeAt(0);
  if (!rg || rg.collapsed) return null;
  var rd = $('#reader'); if (!rd) return null;
  if (!rd.contains(rg.startContainer) || !rd.contains(rg.endContainer)) return null;
  var p1 = paraOfNode(rg.startContainer), p2 = paraOfNode(rg.endContainer);
  if (!p1 || !p2 || p1.classList.contains('empty') || p2.classList.contains('empty')) return null;
  var i1 = parseInt(p1.getAttribute('data-p'), 10), i2 = parseInt(p2.getAttribute('data-p'), 10);
  if (isNaN(i1) || isNaN(i2)) return null;
  if (i1 > i2){ var ti = i1; i1 = i2; i2 = ti; }
  var lines = String(BOOK.chapters[cur.ch].text || '').split('\n');
  var o1 = offInPara(p1, rg.startContainer, rg.startOffset);
  var o2 = offInPara(p2, rg.endContainer, rg.endOffset);
  if (o1 < 0 || o2 < 0) return null;
  var L1 = String(lines[i1] || '').length, L2 = String(lines[i2] || '').length;
  o1 = Math.max(0, Math.min(o1, L1)); o2 = Math.max(0, Math.min(o2, L2));
  var SP = /[\s\u3000]/;
  var segs = [], total = 0;
  function pushSeg(p, a, b){
    var t = String(lines[p] || '');
    while (a < b && SP.test(t.charAt(a))) a++;
    while (b > a && SP.test(t.charAt(b - 1))) b--;
    if (b > a){ segs.push({p: p, s: a, e: b, text: t.slice(a, b)}); total += (b - a); }
  }
  if (i1 === i2) pushSeg(i1, o1, o2);
  else {
    pushSeg(i1, o1, L1);
    for (var p = i1 + 1; p < i2; p++) pushSeg(p, 0, String(lines[p] || '').length);
    pushSeg(i2, 0, o2);
  }
  if (!segs.length || total > 4000) return null;
  return { ch: cur.ch, segs: segs, single: segs.length === 1, text: segs.map(function(x){ return x.text; }).join(' / ') };
}
function hideSelBar(){
  var el = $('#selBar');
  if (el) el.classList.add('hidden');
  SELBAR.on = false; SELBAR.info = null;
}
function selBarHTML(info){
  var dots = MK_COLORS.map(function(c){
    return '<button type="button" class="mk-dot md-' + c[0] + '" data-act="selColor" data-c="' + c[0] + '" title="' + escAttr(T('划线 · {1}', 'Highlight · {1}', mkColorLabel(c[0]))) + '" aria-label="' + escAttr(mkColorLabel(c[0])) + '"></button>';
  }).join('');
  var h = '<span class="sb-lab">' + T('划线', 'Highlight') + '</span><span class="sb-dots">' + dots + '</span><span class="sel-sep" aria-hidden="true"></span>';
  h += '<button type="button" class="sel-btn" data-act="selNote" title="' + escAttr(T('对选中的文字写想法', 'Add a note to the selected text')) + '">✎ ' + T('想法', 'Note') + '</button>';
  h += '<button type="button" class="sel-btn" data-act="selTts" title="' + escAttr(T('从选中的地方开始朗读', 'Read aloud from here')) + '">▶ ' + T('朗读', 'Read') + '</button>';
  h += '<button type="button" class="sel-btn" data-act="selCopy" title="' + escAttr(T('复制选中的文字', 'Copy selection')) + '">⧉ ' + T('复制', 'Copy') + '</button>';
  h += '<button type="button" class="sel-btn" data-act="selMentor" title="' + escAttr(T('请导师读这段文字', 'Read this passage with a mentor')) + '">导 ' + T('问导师', 'Mentor') + '</button>';
  h += '<button type="button" class="sel-btn" data-act="selRound" title="' + escAttr(T('导师圆桌：三位导师就这段文字头脑风暴，立即开始', 'Mentor roundtable: three mentors brainstorm this passage right away')) + '">⚖ ' + T('导师圆桌', 'Roundtable') + '</button>';
  var sbc = charOfSelection(info && info.text);
  if (sbc) h += '<button type="button" class="sel-btn" data-act="selBio" data-cid="' + escAttr(sbc.id) + '" title="' + escAttr(T('为「{1}」写 / 看人物小传', 'Write or open the portrait of {1}', sbc.name)) + '">✦ ' + T('小传', 'Bio') + '</button>';
  h += '<button type="button" class="sel-btn pri" data-act="selAsk" data-w="' + escAttr(trunc(info.text, 24)) + '" title="' + escAttr(T('问伴读这段文字', 'Ask the companion about this text')) + '">✦ ' + T('伴读', 'Ask') + '</button>';
  return h;
}
function showSelBar(info){
  if (!info || !info.segs || !info.segs.length){ hideSelBar(); return; }
  var el = selBarEl();
  el.innerHTML = selBarHTML(info);
  el.classList.remove('hidden');
  el.style.left = '0px'; el.style.top = '0px';
  var w = el.offsetWidth, hh = el.offsetHeight;
  var rect = null;
  try{ var sel = window.getSelection(); if (sel && sel.rangeCount) rect = sel.getRangeAt(0).getBoundingClientRect(); }catch(e){}
  if (!rect || (!rect.width && !rect.height)){ hideSelBar(); return; }
  var vw = window.innerWidth, vh = window.innerHeight;
  var left = Math.max(6, Math.min(rect.left + rect.width / 2 - w / 2, vw - w - 6));
  var top = rect.top - hh - 8;
  if (top < 6) top = Math.min(vh - hh - 6, rect.bottom + 8);
  if (top < 6) top = 6;
  el.style.left = Math.round(left) + 'px'; el.style.top = Math.round(top) + 'px';
  SELBAR.on = true; SELBAR.info = info;
}
function applySelMark(color, info){
  info = info || selInfo();
  if (!info || !info.segs || !info.segs.length){ toast(T('先在正文里选中文字', 'Select some text in the book first.')); return null; }
  if (!BOOK || info.ch !== cur.ch){ toast(T('内容已更新，请重新选择', 'The text changed; select again.')); return null; }
  var ch = info.ch, lines = String(BOOK.chapters[ch].text || '').split('\n');
  var touched = {}, n = 0;
  for (var i = 0; i < info.segs.length; i++){
    var sg = info.segs[i];
    if (String(lines[sg.p] || '').slice(sg.s, sg.e) !== sg.text) continue;
    var ex = markExact(ch, sg.p, sg.s, sg.e);
    if (ex){ ex.color = color; ex.ts = Date.now(); }
    else {
      for (var k = MARKS.length - 1; k >= 0; k--){ var m = MARKS[k]; if (m.ch === ch && m.p === sg.p && m.s < sg.e && m.e > sg.s) MARKS.splice(k, 1); }
      MARKS.push({id: uid('m'), ch: ch, p: sg.p, s: sg.s, e: sg.e, text: sg.text, color: color, note: '', ts: Date.now()});
    }
    touched[sg.p] = 1; n++;
  }
  if (!n){ toast(T('内容已更新，请重新选择', 'The text changed; select again.'), 2400); return null; }
  markSave();
  for (var p in touched) if (Object.prototype.hasOwnProperty.call(touched, p)) refreshPara(ch, parseInt(p, 10));
  clearSelNow(); hideSelBar();
  if (SENT && SENT.ch === ch && touched[SENT.p]) showSBar();
  if (SIDE_OPEN && SIDE_TAB === 'bandu'){ try{ banduRefreshNotes(); }catch(e){} }
  toast(T('已划线（{1}）', 'Highlighted ({1})', mkColorLabel(color)), 1200);
  return info;
}
function selNoteOpen(info){
  info = info || selInfo();
  if (!info || !info.segs || !info.segs.length) return;
  if (info.segs.length !== 1){ toast(T('写想法请选同一段里的文字', 'Select text within one paragraph to add a note.'), 2600); return; }
  var sg = info.segs[0], ch = info.ch;
  if (!BOOK || ch !== cur.ch) return;
  var lines = String(BOOK.chapters[ch].text || '').split('\n');
  if (String(lines[sg.p] || '').slice(sg.s, sg.e) !== sg.text){ toast(T('内容已更新，请重新选择', 'The text changed; select again.'), 2400); return; }
  var m = markExact(ch, sg.p, sg.s, sg.e);
  if (!m){
    for (var k = MARKS.length - 1; k >= 0; k--){ var x = MARKS[k]; if (x.ch === ch && x.p === sg.p && x.s < sg.e && x.e > sg.s) MARKS.splice(k, 1); }
    m = {id: uid('m'), ch: ch, p: sg.p, s: sg.s, e: sg.e, text: sg.text, color: 'yellow', note: '', ts: Date.now()};
    MARKS.push(m); markSave(); refreshPara(ch, sg.p);
  }
  hideSelBar(); clearSelNow();
  openNoteModal(m);
}
function ttsFromSel(info){
  info = info || selInfo();
  if (!info || !info.segs || !info.segs.length){ ttsStart(); return; }
  var sg = info.segs[0];
  var lines = String(BOOK.chapters[cur.ch].text || '').split('\n');
  var si = ttsSentIdxOf(lines[sg.p] || '', sg.text);
  clearSelNow(); hideSelBar();
  ttsStart(sg.p, si);
}
function ctxTtsRun(where){
  if (!BOOK) return;
  if (where === 'sent'){
    if (SENT && SENT.ch === cur.ch){
      var lines = String(BOOK.chapters[cur.ch].text || '').split('\n');
      clearSelNow(); hideSelBar();
      ttsStart(SENT.p, ttsSentIdxOf(lines[SENT.p] || '', SENT.text));
      return;
    }
    clearSelNow(); ttsStart(); return;
  }
  if (where === 'sel'){ ttsFromSel(CTX_SEL_INFO || SELBAR.info || selInfo()); return; }
  clearSelNow(); hideSelBar(); ttsStart();
}
function selectParaText(p){
  if (!BOOK) return false;
  var el = $('#reader .para[data-p="' + p + '"]'); if (!el) return false;
  try{
    var rg = document.createRange(); rg.selectNodeContents(el);
    var sl = window.getSelection(); sl.removeAllRanges(); sl.addRange(rg);
    return true;
  }catch(e){ return false; }
}

/* ---------- 句读卡（底部浮条） ---------- */
function sBarHTML(){
  if (!SENT) return '';
  var ov = markExact(SENT.ch, SENT.p, SENT.s, SENT.e) || markOverlap(SENT.ch, SENT.p, SENT.s, SENT.e);
  var dots = MK_COLORS.map(function(c){
    return '<button class="mk-dot md-' + c[0] + ((ov && ov.color === c[0]) ? ' on' : '') + '" data-act="mkColor" data-c="' + c[0] + '" title="' + escAttr(T('划线 · {1}', 'Highlight · {1}', LANG === 'en' ? c[2] : c[1])) + '" aria-label="' + escAttr(c[2]) + '"></button>';
  }).join('');
  var terms = (typeof curTerms === 'function') ? curTerms(SENT.text) : [];
  var dictHits = dictLookup(SENT.text);
  var chipHtml = '';
  if (terms.length) chipHtml += terms.slice(0, 6).map(function(t){ return '<button class="sb-term bt-ai" data-act="bdTerm" data-w="' + escAttr(t.w) + '">' + escHtml(disp(t.w)) + ' <i>' + T('伴读', 'pack') + '</i></button>'; }).join('');
  if (dictHits.length) chipHtml += dictHits.slice(0, 5).map(function(d){ return '<button class="sb-term bt-dict" data-act="dictPop" data-w="' + escAttr(d.w) + '">' + escHtml(disp(d.w)) + ' <i>' + T('词典', 'dict') + '</i></button>'; }).join('');
  var word0 = wordAt(SENT.text, (typeof SENT.off === 'number' ? SENT.off : 0) - SENT.s);
  var notePrev = '';
  if (ov && (ov.note || (ov.tags && ov.tags.length))){
    notePrev = '<div class="sb-noteprev">' + mkTagsHtml(ov) + (ov.note ? '<span class="sb-note-tx">' + escHtml(trunc(disp(ov.note), 90)) + '</span>' : '') + '</div>';
  }
  var bmS = bmAtSent();
  return '<div class="sb-quote">“' + escHtml(trunc(disp(SENT.text), 150)) + '”</div>' + notePrev
    + '<div class="sb-row"><span class="sb-lab">' + T('划线', 'Highlight') + '</span><div class="sb-dots">' + dots + '</div>'
    + '<button class="btn small" data-act="mkNote">' + (ov && ov.note ? T('改想法', 'Edit note') : T('写想法', 'Add note')) + '</button>'
    + (ov ? '<button class="btn small" data-act="mkOff">' + T('取消划线', 'Remove') + '</button>' : '')
    + '<button class="btn small" data-act="mkCopy">' + T('复制', 'Copy') + '</button>'
    + '<button class="btn small" data-act="sbSelPara" title="' + escAttr(T('选中整段，再挑颜色划线或写想法', 'Select the whole paragraph to highlight or annotate freely')) + '">' + T('选整段', 'Whole para') + '</button>'
    + '<button class="btn small" data-act="mkBm">' + (bmS ? '★ ' + T('取消书签', 'Unbookmark') : '☆ ' + T('加书签', 'Bookmark')) + '</button>'
    + '<span class="grow"></span><button class="sb-x" data-act="sbClose" aria-label="' + escAttr(T('关闭', 'Close')) + '">×</button></div>'
    + '<div class="sb-row"><span class="sb-lab">' + T('伴读', 'Companion') + '</span>'
    + '<button class="btn small primary" data-act="sbExplain">✦ ' + T('解释这句', 'Explain this sentence') + '</button>'
    + '<button class="btn small" data-act="mtAsk" title="' + escAttr(T('请历史 / 文学 / 科学导师读这一句', 'Ask a History / Literature / Science mentor about this sentence')) + '">✦ ' + T('问导师', 'Mentor') + '</button>'
    + '<button class="btn small" data-act="sbWord">' + T('问词', 'Ask a word') + (word0 ? '：' + escHtml(disp(word0)) : '') + '</button>'
    + (SENT.ch === cur.ch ? '<button class="btn small" data-act="sbAsk">' + T('追问', 'Follow-up') + '</button>' : '')
    + (typeof charsInText === 'function' ? charsInText(SENT.text).slice(0, 2).map(function(pc){ return '<button class="btn small" data-act="ctxPerson" data-name="' + escAttr(pc.name) + '">' + T('解释人物：{1}', 'Explain: {1}', escHtml(pc.name)) + '</button>'; }).join('') : '')
    + '</div>'
    + (chipHtml ? '<div class="sb-terms">' + chipHtml + '</div>' : '');
}
function showSBar(){
  if (!SENT || !BOOK) { hideSBar(); return; }
  var el = $('#sBar'); if (!el) return;
  el.innerHTML = sBarHTML();
  el.classList.remove('hidden');
}
function applyMark(color){
  if (!BOOK || !SENT || cur.edit !== null) return null;
  var ch = SENT.ch, p = SENT.p, s = SENT.s, e = SENT.e, txt = SENT.text;
  var arr = String(BOOK.chapters[ch].text || '').split('\n');
  if (arr[p] == null || arr[p].slice(s, e) !== txt){ toast(T('原文变了，请重新点这句', 'The text changed; tap the sentence again.')); hideSBar(); return null; }
  var ex = markExact(ch, p, s, e);
  if (ex){ ex.color = color; ex.ts = Date.now(); markSave(); refreshPara(ch, p); showSBar(); return ex; }
  for (var i = MARKS.length - 1; i >= 0; i--){ var m = MARKS[i]; if (m.ch === ch && m.p === p && m.s < e && m.e > s) MARKS.splice(i, 1); }
  var mk = {id: uid('m'), ch: ch, p: p, s: s, e: e, text: txt, color: color, note: '', ts: Date.now()};
  MARKS.push(mk); markSave(); refreshPara(ch, p); showSBar();
  return mk;
}
function removeMarkRange(){
  if (!SENT) return;
  var ch = SENT.ch, p = SENT.p, s = SENT.s, e = SENT.e, hit = false;
  for (var i = MARKS.length - 1; i >= 0; i--){ var m = MARKS[i]; if (m.ch === ch && m.p === p && m.s < e && m.e > s){ MARKS.splice(i, 1); hit = true; } }
  if (!hit) return;
  markSave(); refreshPara(ch, p); showSBar();
  if (SIDE_OPEN && SIDE_TAB === 'bandu') renderBandu();
}
function openNoteModal(mk){
  if (!BOOK) return;
  var m = (mk && mk.id) ? mk : null;
  if (!m){
    if (!SENT) return;
    m = markExact(SENT.ch, SENT.p, SENT.s, SENT.e);
    if (!m){ m = applyMark('yellow'); if (!m) return; }
  }
  if (typeof m.note !== 'string') m.note = '';
  MK_NOTE_ID = m.id;
  var rows = Math.min(7, Math.max(3, Math.ceil(String(m.note || '').length / 30)));
  var tags = m.tags || [];
  var dots = MK_COLORS.map(function(c){
    return '<button class="mk-dot md-' + c[0] + ((m.color || 'yellow') === c[0] ? ' on' : '') + '" data-act="mkNoteColor" data-c="' + c[0] + '" title="' + escAttr(T('改成{1}色', 'Colour: {1}', LANG === 'en' ? c[2] : c[1])) + '" aria-label="' + escAttr(LANG === 'en' ? c[2] : c[1]) + '"></button>';
  }).join('');
  var tagBtns = MK_TAGS.map(function(t){
    return '<button class="mk-tag' + (tags.indexOf(t[0]) >= 0 ? ' on' : '') + '" data-act="mkTag" data-t="' + escAttr(t[0]) + '">' + escHtml(LANG === 'en' ? t[1] : (BILINGUAL ? (t[0] + ' / ' + t[1]) : t[0])) + '</button>';
  }).join('');
  var hasContent = !!(String(m.note || '').trim() || (m.tags && m.tags.length));
  openModal(T('写想法', 'Add a note'),
    '<p class="muted">' + T('这一段划线：', 'Highlighted passage:') + '</p><pre class="ai-prev">“' + escHtml(trunc(disp(m.text), 160)) + '”</pre>'
    + '<div class="mk-noterow"><span class="muted">' + T('颜色', 'Colour') + '</span><div class="sb-dots" id="mkNoteDots">' + dots + '</div>'
    + '<span class="muted" style="margin-left:auto">' + T('标签', 'Tags') + '</span><div class="mk-tagrow" id="mkTagRow">' + tagBtns + '</div></div>'
    + '<textarea id="mkNote" class="ai-ta" rows="' + rows + '" maxlength="2000" placeholder="' + escAttr(T('记下你的想法、疑问或线索…', 'Jot down your thought, question or clue…')) + '">' + escHtml(m.note || '') + '</textarea>'
    + '<p class="muted mk-cnt" id="mkCnt">' + String(m.note || '').length + ' / 2000</p>'
    + '<p class="muted">' + T('想法只保存在本机，随书导出 Markdown 时会一起带上。', 'Notes stay on this device and are included when you export the book’s notes as Markdown.') + '</p>'
    + '<div class="modal-foot">'
    + (hasContent ? '<button class="btn" data-act="mkNoteDel" data-id="' + escAttr(m.id) + '" style="margin-right:auto">' + T('删除划线', 'Delete highlight') + '</button>' : '')
    + '<button class="btn" data-act="closeModal">' + T('取消', 'Cancel') + '</button><button class="btn primary" data-act="mkNoteSave">' + T('保存想法', 'Save note') + '</button></div>');
  setTimeout(function(){
    var el = $('#mkNote'); if (el) try{ el.focus(); }catch(e){}
    var cnt = $('#mkCnt');
    if (el && cnt) el.addEventListener('input', function(){ cnt.textContent = String(el.value || '').length + ' / 2000'; });
  }, 50);
}
function saveNoteNow(){
  var ta = $('#mkNote');
  var m = markById(MK_NOTE_ID);
  if (!ta || !m){ closeModal(); return; }
  var tags = [];
  $$('#mkTagRow .mk-tag.on').forEach(function(b){ tags.push(b.getAttribute('data-t')); });
  m.note = String(ta.value || '').trim().slice(0, 2000); m.tags = tags; m.ts = Date.now();
  markSave(); closeModal();
  if (BOOK && m.ch === cur.ch) refreshPara(m.ch, m.p);
  if (SENT && SENT.ch === m.ch && SENT.p === m.p) showSBar();
  if (SIDE_OPEN && SIDE_TAB === 'bandu') renderBandu();
  toast(m.note || tags.length ? T('想法已保存', 'Note saved.') : T('已清空想法', 'Note cleared.'));
}
function copySentence(){
  if (!SENT) return;
  var txt = SENT.text, ok = false;
  try{ if (navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(txt).then(function(){ toast(T('已复制这句', 'Sentence copied.')); }, function(){ fallbackCopy(txt); }); ok = true; } }catch(e){}
  if (!ok) fallbackCopy(txt);
}
function fallbackCopy(txt){
  try{
    var ta = document.createElement('textarea'); ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select(); document.execCommand('copy'); document.body.removeChild(ta);
    toast(T('已复制这句', 'Sentence copied.'));
  }catch(e){ toast(T('复制失败，请手动选中复制', 'Copy failed — select and copy by hand.')); }
}
function marksAfterParaEdit(ch, pIdx, oldText, newText){
  var n = 0;
  for (var i = MARKS.length - 1; i >= 0; i--){
    var m = MARKS[i]; if (m.ch !== ch || m.p !== pIdx) continue;
    if (String(newText || '').slice(m.s, m.e) === m.text) continue;
    var at = String(newText || '').indexOf(m.text);
    if (at >= 0){ m.s = at; m.e = at + m.text.length; }
    else { MARKS.splice(i, 1); n++; }
  }
  if (n) toast(T('这段改字后，有 {1} 条划线对不上原文，已移除', '{1} highlight(s) in this paragraph no longer matched the text and were removed', n), 3000);
  if (ch === cur.ch) markSave();
}
function marksReconcileAll(){
  var n = 0;
  for (var i = MARKS.length - 1; i >= 0; i--){
    var m = MARKS[i]; var ch = BOOK && BOOK.chapters[m.ch]; if (!ch){ MARKS.splice(i, 1); n++; continue; }
    var para = String(ch.text || '').split('\n')[m.p] || '';
    if (para.slice(m.s, m.e) === m.text) continue;
    var at = para.indexOf(m.text);
    if (at >= 0){ m.s = at; m.e = at + m.text.length; } else { MARKS.splice(i, 1); n++; }
  }
  markSave();
  return n;
}

/* ---------- 离线小词典（内置，约 170 条常见官职 / 地名 / 典故） ---------- */
var ODICT_SRC = [
'太守=一郡的长官，掌民政、军事与司法；汉代秩二千石，是地方要职。',
'刺史=汉代起一州的监察长官，后来逐渐变成掌军政的地方大员。',
'县令=一县的行政长官；大县称令，小县称长。',
'县长=一县的长官（小县）；也泛指一县之主。',
'丞相=辅佐君主总理政务的最高行政长官。',
'相国=地位尊于丞相的辅政大臣，多用于权臣当国时。',
'尚书=汉代始设，掌文书章奏；后世渐成尚书省长官，位高权重。',
'尚书令=尚书省的长官，魏晋以后实际总理政务，常为权臣所领。',
'中书令=中书省长官，掌起草诏令，魏晋后参与机要。',
'侍中=皇帝身边的近臣，出入禁中、顾问应对，魏晋时常握实权。',
'尚书省=中央执行政务的机构，下分各曹办事。',
'中书省=掌诏令起草与机要的机构。',
'门下省=掌审核诏令、驳正违失的机构。',
'司徒=三公之一，掌教化与民政，魏晋后多为荣衔。',
'司空=三公之一，掌水土工程，后多为荣衔。',
'太尉=三公之一，掌全国军事，后多为荣衔。',
'大司马=高级武职，掌全国军政，位比三公。',
'大将军=最高武职，常由外戚或权臣担任，可开府治事。',
'骠骑将军=高级将军名号，位仅次于大将军。',
'车骑将军=高级将军名号，位在大将军、骠骑将军之下。',
'卫将军=高级将军名号，掌宫廷禁卫。',
'中郎将=统领皇帝侍卫或某支禁军的将领。',
'校尉=中级武官名号；司隶校尉则掌京师及周边的监察。',
'都尉=一郡或一军的军事副长官。',
'都督=统率一州或数州军政的长官；魏晋后权任渐重。',
'长史=官府中地位最高的属官，类似秘书长。',
'别驾=州刺史的佐官，出巡时另乘一车，故名。',
'治中=州郡掌文书案卷的佐官。',
'主簿=官府中掌文书簿记的属官。',
'功曹=郡县中掌人事考核与选举的属吏。',
'从事=州郡长官自行辟召的属官，分掌各项事务。',
'祭酒=官名或首席长者之称，如军师祭酒、博士祭酒。',
'军师=掌谋划的谋臣。',
'参军=将军开府后设置的参谋属官。',
'监军=代表朝廷监督军队的官员。',
'廷尉=九卿之一，掌刑狱司法。',
'御史=掌监察弹劾的官员。',
'御史大夫=副丞相，掌监察，后改为司空。',
'司隶校尉=掌京师及周边地区的监察与治安。',
'京兆尹=京城的行政长官。',
'河南尹=都城所在郡（河南郡）的长官。',
'州牧=一州最高的军政长官，位在刺史之上。',
'郡守=一郡的长官，后改称太守。',
'太傅=辅弼君主的高位大臣，多为荣衔。',
'太保=三师之一，辅弼君主，多为荣衔。',
'太常=九卿之一，掌宗庙礼仪与祭祀。',
'光禄勋=九卿之一，掌宫廷宿卫与侍从。',
'卫尉=九卿之一，掌宫门警卫。',
'太仆=九卿之一，掌皇帝车马与马政。',
'鸿胪=掌宾客、礼仪与封拜的官员（大鸿胪）。',
'宗正=掌皇族事务的官员。',
'大司农=九卿之一，掌国家财政与粮谷。',
'少府=九卿之一，掌皇室私产与宫廷用品。',
'执金吾=掌京师治安与仪仗的官员。',
'黄门=宫廷禁门之内；黄门侍郎、黄门令等皆为近侍之官。',
'常侍=皇帝身边的侍从近臣，中常侍多为宦官。',
'中常侍=侍从皇帝左右的宦官，东汉常握大权。',
'令君=对尚书令的尊称。',
'明公=对位尊者的敬称，多用于长官或权臣。',
'使君=对刺史、州郡长官的尊称。',
'府君=对太守等长官的尊称。',
'君侯=对列侯或高官的尊称。',
'主公=臣属对君主的称呼。',
'孝廉=汉代察举科目，以孝行廉洁被举荐者，是入仕正途。',
'茂才=即秀才，东汉避光武帝名讳改称，为察举科目之一。',
'秀才=才学出众者；汉代察举科目之一。',
'征辟=朝廷征召名士为官与官府自行辟用属吏的合称。',
'察举=汉代由地方长官考察推荐人才任官的选官制度。',
'九品中正=魏晋选官制度，由中正官按家世才德评定九品。',
'清议=士人对人物与政事的品评议论，影响很大。',
'清谈=魏晋士人雅聚谈论玄理的风气。',
'玄学=魏晋时期以老庄思想糅合儒学的哲学思潮。',
'经学=研究儒家经典之学。',
'谶纬=附会经义的预言与符命之说。',
'黄老=黄帝与老子的学说，主张清静无为，汉初盛行。',
'士族=累世为官、门第显赫的家族。',
'门阀=以门第势力相标榜的世家大族。',
'世家=世代显贵的家族。',
'寒门=门第低微的家族，与士族相对。',
'庶族=非士族的普通地主与百姓阶层。',
'庶人=平民百姓。',
'布衣=穿粗布衣服的人，代指平民。',
'黔首=战国秦代对百姓的称呼。',
'黎民=百姓。',
'豪强=地方上有钱有势的大族。',
'坞堡=乱世中豪强筑以自保的堡垒庄园。',
'部曲=世家大族私属的武装与依附人口。',
'佃客=租种地主土地、依附其门下的农户。',
'门生=受业于门下或依附权贵的人。',
'故吏=旧日长官的属吏，长官死后常为其效力。',
'举主=推荐、辟用自己的人，被举者称门生故吏。',
'世子=诸侯王或大臣的嫡长子继承人。',
'质子=派往他处作抵押以保证盟约的人。',
'质任=以家属或部属作人质以表效忠的做法。',
'虎符=调发军队的凭证，分成两半，合符方可发兵。',
'节钺=符节与斧钺，代表君主授予的征伐大权。',
'假节=持节代表君主行使权力，可处置军法。',
'开府=高级官员自置僚属、建立府署。',
'录尚书事=总领尚书台政务的头衔，常由权臣兼领。',
'辅政=辅佐年幼或新即位的君主处理政务。',
'摄政=代君主处理国政。',
'禅让=把帝位让给他人，多指权臣逼宫的形式。',
'废立=废黜或拥立君主。',
'太后=皇帝的母亲，先帝的皇后。',
'皇太后=皇帝的母亲，尊号。',
'太上皇=皇帝父亲的尊号。',
'关中=函谷关以西的地区，秦汉的京畿所在。',
'中原=黄河中下游一带，泛指天下中心。',
'江东=长江下游以南的地区，又称江左。',
'江左=长江下游以东、以南一带，即江东。',
'江南=长江以南地区。',
'河北=黄河以北地区。',
'河东=黄河以东、今山西南部一带。',
'河南=黄河以南地区；也指河南郡、河南尹。',
'淮西=淮河以西地区。',
'淮南=淮河以南地区。',
'荆襄=荆州与襄阳一带，南北要冲。',
'荆州=汉代十三州之一，辖今湖北湖南一带。',
'益州=汉代十三州之一，辖今四川及云贵部分。',
'凉州=汉代十三州之一，在今甘肃一带。',
'幽州=汉代十三州之一，在今河北北部与辽宁一带。',
'冀州=汉代十三州之一，在今河北中南部。',
'并州=汉代十三州之一，在今山西一带。',
'青州=汉代十三州之一，在今山东北部。',
'徐州=汉代十三州之一，在今苏北鲁南。',
'扬州=汉代十三州之一，辖今江淮至江南一带。',
'豫州=汉代十三州之一，在今河南东部与安徽北部。',
'雍州=魏晋以后在关中设置的州。',
'交州=汉代十三州之一，辖今两广及越南北部。',
'司隶=司隶校尉部，京师及周边地区。',
'西域=玉门关、阳关以西的广大地区。',
'漠北=大漠以北，匈奴等游牧势力所居。',
'塞外=长城以外地区。',
'京畿=都城及其周边地区。',
'行在=皇帝出行暂住的地方。',
'京师=国都。',
'长安=西汉都城，今陕西西安。',
'洛阳=东汉都城，今河南洛阳。',
'许昌=东汉末献帝迁都之地。',
'邺城=冀州重镇，曹操受封魏王后的治所。',
'建业=孙吴都城，今江苏南京。',
'成都=蜀汉都城，今四川成都。',
'襄阳=荆州北部重镇，樊城隔汉水相望。',
'江陵=荆州治所，长江中游重镇。',
'寿春=淮南重镇，今安徽寿县。',
'合肥=江淮之间的军事重镇。',
'街亭=诸葛亮北伐时的要地，马谡失守处。',
'祁山=诸葛亮北伐出兵的要道。',
'五丈原=诸葛亮病逝处，在今陕西岐山南。',
'赤壁=孙刘联军大破曹操处，在今湖北赤壁。',
'官渡=曹操击败袁绍处，在今河南中牟东北。',
'函谷关=关中门户，在今河南灵宝一带。',
'潼关=关中东部要隘。',
'虎牢关=洛阳东面的险要关隘。',
'剑阁=蜀道险关，入蜀咽喉。',
'阳平关=汉中通往关中的要隘。',
'江夏=荆州东部郡名，今武汉一带。',
'南阳=荆州北部大郡，今河南南阳。',
'颍川=豫州大郡，名士辈出，今河南禹州一带。',
'汝南=豫州大郡，今河南平舆一带。',
'庐江=扬州郡名，今安徽庐江一带。',
'会稽=扬州大郡，今浙江绍兴一带。',
'吴郡=扬州大郡，今江苏苏州一带。',
'豫章=扬州大郡，今江西南昌一带。',
'汉中=益州北部要地，入蜀门户。',
'巴郡=益州东部大郡，今重庆一带。',
'蜀郡=益州核心大郡，治成都。',
'南中=益州南部少数民族聚居地区。',
'匈奴=北方草原游牧政权，秦汉时长期与中原对峙。',
'鲜卑=北方游牧民族，魏晋时在辽东、幽并一带崛起。',
'乌桓=北方游牧民族，汉末居于幽州塞外。',
'羌=西北游牧民族，分布于凉州、关中一带。',
'氐=西北民族，多居于武都、汉中一带。',
'羯=北方民族，后赵的建立者即羯人。',
'柔然=草原游牧政权，北魏时称雄漠北。',
'突厥=南北朝后期兴起的草原游牧政权。',
'高句丽=东北古国，在今朝鲜半岛北部与辽东一带。',
'倭=古代对日本的称呼。',
'西域都护=汉代管理西域事务的最高长官。',
'屯田=官府组织士兵或百姓垦荒种田，以充军粮。',
'度支=掌财政收支核算的部门或官员。',
'盐铁=盐与铁的专卖，是官府重要财源。',
'均田=按人口授田的土地制度。',
'租调=按户征收的粮食与布帛等赋税。',
'户调=按户征收的布帛等实物税。',
'传舍=供过往官员驿卒食宿的驿馆。',
'驿=传递公文、接待使者的驿站。',
'驿卒=在驿站传递文书、供役的人。',
'传国玉玺=象征帝位正统的玉印。',
'九锡=古代赐给功勋大臣的九种礼器，受九锡常是篡位前奏。',
'封禅=帝王到泰山祭祀天地的盛典。',
'郊祀=在都城外祭天地的典礼。',
'太庙=皇室的祖庙。',
'社稷=土神与谷神，代指国家。',
'宗庙=祭祀祖先的庙宇。',
'丁忧=遭遇父母丧事，官员须离职守孝。',
'夺情=因公务要紧，不许官员离职守丧。',
'避讳=说话写字时避开君主或尊长的名字。',
'庙号=皇帝死后在太庙中立的名号，如太祖、太宗。',
'谥号=死后依其生平所给的称号。',
'年号=皇帝纪年的名号。',
'正朔=一年的第一天，奉谁的历法即奉谁为正统。',
'入朝=地方官员或藩属到朝廷朝见。',
'朝贡=藩属或外国向朝廷进献方物。',
'和亲=以皇室女子与异族首领通婚换取和平。',
'质子=以亲属作抵押的人质。',
'细作=间谍、暗探。',
'斥候=侦察敌情的士兵。',
'游骑=巡逻游弋的骑兵。',
'甲士=披甲的士兵。',
'缇骑=京城中负责巡逻、捕盗的骑兵。',
'舸=大船。',
'楼船=有楼的大战船。',
'漕运=通过水路把粮食等物资运往京师或前线。',
'驰道=供车马快速通行的大道。',
'驰传=乘驿马快速传递或赶路。',
'符节=朝廷派使者或调兵的凭证。',
'羽檄=插羽毛的紧急公文，表示十万火急。',
'露布=不加封的文书，多指捷报。',
'告缗=鼓励告发瞒报家产以增加税收的政策。',
'算缗=汉代向商贾征收的财产税。',
'五铢钱=汉代通行的铜钱，重五铢，故名。',
'大逆=严重的谋反罪。',
'夷三族=诛灭三族的酷刑。',
'弃市=在闹市处死示众。',
'族诛=诛灭整个家族的刑罚。',
'髡钳=剃发并用铁圈束颈的刑罚。',
'城旦=秦汉徒刑的一种，夜筑城、旦起舂。'
];
var ODICT = (function(){
  var arr = [];
  ODICT_SRC.forEach(function(line){
    var k = line.indexOf('='); if (k <= 0) return;
    arr.push({w: line.slice(0, k), g: line.slice(k + 1)});
  });
  arr.sort(function(a, b){ return b.w.length - a.w.length; });
  return arr;
})();
function dictLookup(sentence){
  var s = String(sentence || ''), out = [], used = {};
  for (var i = 0; i < ODICT.length; i++){
    var w = ODICT[i].w;
    var at = s.indexOf(w);
    while (at >= 0){
      var clash = false;
      for (var q = at; q < at + w.length; q++) if (used[q]) { clash = true; break; }
      if (!clash){ for (var q2 = at; q2 < at + w.length; q2++) used[q2] = 1; out.push(ODICT[i]); break; }
      at = s.indexOf(w, at + 1);
    }
  }
  out.sort(function(a, b){ return s.indexOf(a.w) - s.indexOf(b.w); });
  return out;
}
function dictPop(w){
  var es = ODICT.filter(function(d){ return d.w === w; });
  if (!es.length) es = ODICT.filter(function(d){ return d.w.indexOf(w) >= 0 || (w.length >= 2 && w.indexOf(d.w) >= 0); }).slice(0, 4);
  var body = es.length
    ? es.map(function(d){ return '<p class="bd-term-w"><b>' + escHtml(d.w) + '</b></p><p class="bd-term-g">' + escHtml(d.g) + '</p>'; }).join('<div class="divider"></div>')
    : '<p>' + T('内置小词典没有收这个词。', 'The built-in mini dictionary does not have this word.') + '</p>';
  body += '<p class="muted">' + T('来源：内置离线小词典（约 170 条常见官职、地名与典故，不联网）。没收到的词可以点「问伴读」让 AI 结合上下文解释；AI 解释可能有误。', 'Source: built-in offline mini dictionary (about 170 common official titles, places and allusions; no network). For anything missing, tap “Ask companion” to have an AI explain it in context; AI answers may be wrong.') + '</p>'
    + '<div class="modal-foot"><button class="btn" data-act="termFind" data-w="' + escAttr(w) + '">' + T('在书里找', 'Find in book') + '</button><button class="btn" data-act="dictAsk" data-w="' + escAttr(w) + '">✦ ' + T('问伴读', 'Ask companion') + '</button><button class="btn primary" data-act="closeModal">' + T('关闭', 'Close') + '</button></div>';
  openModal(T('离线小词典', 'Offline mini dictionary'), body);
}

/* ---------- 划线笔记列表 / 导出 ---------- */
function ntFiltered(){
  var q = NTQ.q.trim().toLowerCase(), out = [];
  for (var i = 0; i < MARKS.length; i++){
    var m = MARKS[i];
    if (NTQ.col !== 'all' && (m.color || 'yellow') !== NTQ.col) continue;
    if (NTQ.only && !String(m.note || '').trim() && !(m.tags && m.tags.length)) continue;
    if (NTQ.tag && (m.tags || []).indexOf(NTQ.tag) < 0) continue;
    if (q){
      var hay = (String(m.text || '') + ' ' + String(m.note || '') + ' ' + (m.tags || []).map(mkTagLabel).join(' ') + ' ' + mkColorLabel(m.color || 'yellow')).toLowerCase();
      if (hay.indexOf(q) < 0) continue;
    }
    out.push(m);
  }
  return out;
}
function notesListHTML(){
  var list = ntFiltered(), total = MARKS.length;
  var filtered = !!(NTQ.q.trim() || NTQ.col !== 'all' || NTQ.only || NTQ.tag);
  var stat = filtered ? '<p class="pane-note nt-stat">' + T('筛选后显示 {1} / {2} 条', 'Showing {1} of {2}', list.length, total) + '</p>' : '';
  if (!list.length) return stat + '<div class="empty" style="padding:10px 4px">' + T('没有符合条件的划线或想法。', 'No highlights or notes match the filter.') + '</div>';
  var byCh = {};
  list.forEach(function(m){ (byCh[m.ch] || (byCh[m.ch] = [])).push(m); });
  var html = stat;
  Object.keys(byCh).map(Number).sort(function(a, b){ return a - b; }).forEach(function(ch){
    var arr = byCh[ch].sort(function(a, b){ return a.p - b.p || a.s - b.s; });
    var title = BOOK.chapters[ch] ? BOOK.chapters[ch].title : '';
    html += '<div class="nt-ch"><div class="nt-title">' + T('第 {1} 章 · {2}', 'Ch. {1} · {2}', ch + 1, escHtml(disp(title))) + '</div>'
      + arr.map(function(m){
        var tags = mkTagsHtml(m);
        return '<div class="nt-item"><span class="nt-dot md-' + escAttr(m.color || 'yellow') + '"></span><div class="nt-main"><div class="nt-quote">“' + escHtml(trunc(disp(m.text), 100)) + '”</div>' + (tags ? '<div class="nt-tags">' + tags + '</div>' : '') + (m.note ? '<div class="nt-note">' + escHtml(disp(m.note)) + '</div>' : '') + '<div class="nt-acts"><button class="lnk" data-act="ntGo" data-id="' + escAttr(m.id) + '">' + T('跳转', 'Jump') + '</button><button class="lnk" data-act="ntEdit" data-id="' + escAttr(m.id) + '">' + T('改想法', 'Edit') + '</button><button class="lnk" data-act="ntDel" data-id="' + escAttr(m.id) + '">' + T('删除', 'Delete') + '</button></div></div></div>';
      }).join('') + '</div>';
  });
  return html;
}
function ntRefreshBody(){ var b = $('#ntBody'); if (b) b.innerHTML = notesListHTML(); }
function notesTabHTML(){
  if (!MARKS.length) return '<div class="empty" style="padding:14px 4px">' + T('还没有划线或想法。<br>在正文里<b>点一句话</b>（翻页模式下点屏幕<b>正中间</b>；滚动模式直接点句子），就能划线、写想法，或让伴读解释。', 'No highlights yet.<br><b>Tap a sentence</b> in the text (in paged mode tap the <b>middle</b> of the screen; in scroll mode just tap the sentence) to highlight it, add a note, or ask the companion to explain it.') + '</div>';
  var nNote = MARKS.filter(function(m){ return String(m.note || '').trim(); }).length;
  var nTag = MARKS.filter(function(m){ return m.tags && m.tags.length; }).length;
  var colBtns = '<button class="nt-f' + (NTQ.col === 'all' ? ' on' : '') + '" data-act="ntFilter" data-col="all">' + T('全部', 'All') + '</button>'
    + MK_COLORS.map(function(c){ return '<button class="nt-f' + (NTQ.col === c[0] ? ' on' : '') + '" data-act="ntFilter" data-col="' + c[0] + '" title="' + escAttr(LANG === 'en' ? c[2] : c[1]) + '"><i class="nt-dot md-' + c[0] + '"></i>' + escHtml(LANG === 'en' ? c[2] : c[1]) + '</button>'; }).join('');
  var tagN = {};
  MARKS.forEach(function(m){ (m.tags || []).forEach(function(t){ tagN[t] = (tagN[t] || 0) + 1; }); });
  var tagBtns = Object.keys(tagN).sort(function(a, b){ return tagN[b] - tagN[a]; }).map(function(t){ return '<button class="nt-f nt-tag' + (NTQ.tag === t ? ' on' : '') + '" data-act="ntTag" data-tag="' + escAttr(t) + '">' + escHtml(mkTagLabel(t)) + ' <i>' + tagN[t] + '</i></button>'; }).join('');
  return '<p class="pane-note">' + T('共 {1} 条划线、{2} 条想法{3}；全部存在本机。点「跳转」回到原文那一句。', '{1} highlight(s), {2} note(s){3}; all stored on this device. Tap “Jump” to go back to the sentence.', MARKS.length, nNote, nTag ? T('、{1} 条带标签', ', {1} tagged', nTag) : '') + '</p>'
    + '<div class="nt-tools">'
    + '<div class="field-row nt-search"><input type="search" id="ntQ" value="' + escAttr(NTQ.q) + '" placeholder="' + escAttr(T('搜划线、想法或标签', 'Search quotes, notes or tags')) + '"></div>'
    + '<div class="nt-filters">' + colBtns + '<button class="nt-f' + (NTQ.only ? ' on' : '') + '" data-act="ntOnly">' + T('只有想法或标签', 'With notes or tags') + '</button>' + (tagBtns ? '<span class="nt-fsep"></span>' + tagBtns : '') + '</div>'
    + '<div class="btn-row"><button class="btn small" data-act="dayReview">' + T('今日回顾', 'Today’s review') + '</button><button class="btn small" data-act="expNotes">' + T('导出 Markdown', 'Export Markdown') + '</button></div>'
    + '</div>'
    + '<div id="ntBody">' + notesListHTML() + '</div>';
}
function ntEdit(id){
  var m = markById(id); if (!m || !BOOK) return;
  if (window.innerWidth <= 820) closeSide();
  hidePop();
  if (m.ch !== cur.ch){
    goChapter(m.ch);
    setTimeout(function(){ openSentenceOnMark(m); if (SENT) openNoteModal(); }, 280);
  } else {
    openSentenceOnMark(m);
    if (SENT) openNoteModal();
  }
}
function buildNotesMd(book, marks, packs, bms){
  var en = LANG === 'en', L = [], S2 = {};
  marks = marks || [];
  if (en){
    L.push('# Reading notes &amp; companion — ' + book.title, '');
    L.push('> Exported by Emendleaf 1.0. Highlights and notes are yours. Companion packs are AI-generated and may be wrong, incomplete or misleading; trust the text itself.', '');
    L.push('## Highlights &amp; notes', '');
    if (!marks.length) L.push('(none)');
    Object.keys(S2);
    var g1 = {}; marks.forEach(function(m){ (g1[m.ch] || (g1[m.ch] = [])).push(m); });
    Object.keys(g1).map(Number).sort(function(a, b){ return a - b; }).forEach(function(ch){
      var ch0 = book.chapters[ch] || {title: ''};
      L.push('### Ch. ' + (ch + 1) + ' · ' + ch0.title, '');
      g1[ch].sort(function(a, b){ return a.p - b.p || a.s - b.s; }).forEach(function(m){
        L.push('- [' + mkColorEn(m.color) + ']' + (m.tags && m.tags.length ? ' [' + m.tags.map(mkTagEn).join(', ') + ']' : '') + ' “' + m.text + '”' + (m.note ? ' — ' + m.note : ''));
      });
      L.push('');
    });
    if (bms && bms.length){
      L.push('## Bookmarks', '');
      bms.forEach(function(b){ var cb = book.chapters[b.ch] || {title: ''}; L.push('- Ch. ' + (b.ch + 1) + ' · ' + cb.title + (b.text ? ' — “' + b.text + '”' : '')); });
      L.push('');
    }
    if (packs && packs.length){
      L.push('## Companion pre-read (AI-generated; may be wrong)', '');
      packs.forEach(function(p){
        var ch1 = book.chapters[p.ci] || {title: ''};
        L.push('### Ch. ' + (p.ci + 1) + ' · ' + ch1.title, '');
        if (p.guide) L.push('- Guide: ' + p.guide);
        (p.terms || []).forEach(function(t){ L.push('- Term: **' + t.w + '**' + (t.kind ? ' (' + t.kind + ')' : '') + ' — ' + t.gloss); });
        (p.notes || []).forEach(function(n){ L.push('- ' + (n.kind || 'Note') + ': ' + n.text + (n.q ? ' — “' + n.q + '”' : '')); });
        if (p.summary) L.push('- Summary: ' + p.summary);
        L.push('');
      });
    }
    var mten = (typeof mtNotesMd === 'function') ? mtNotesMd(book, true) : '';
    if (mten) L.push(mten);
    L.push('', '---', '© 永远的兰兰 (Lanlan Eternal)');
    return L.join('\n');
  }
  L.push('# 《' + book.title + '》划线笔记与伴读', '');
  L.push('> 由 Emendleaf 1.0 导出。划线与想法是你自己的记录；伴读部分由 AI 预读生成，可能有错误、遗漏或误读，请以原文为准。', '');
  L.push('## 划线笔记', '');
  if (!marks.length) L.push('（还没有划线）');
  var g = {}; marks.forEach(function(m){ (g[m.ch] || (g[m.ch] = [])).push(m); });
  Object.keys(g).map(Number).sort(function(a, b){ return a - b; }).forEach(function(ch){
    var ch0 = book.chapters[ch] || {title: ''};
    L.push('### 第 ' + (ch + 1) + ' 章 · ' + ch0.title, '');
    g[ch].sort(function(a, b){ return a.p - b.p || a.s - b.s; }).forEach(function(m){
      L.push('- 【' + mkColorLabel(m.color) + '】' + (m.tags && m.tags.length ? '【' + m.tags.join('】【') + '】' : '') + '“' + m.text + '”' + (m.note ? ' —— 想法：' + m.note : ''));
    });
    L.push('');
  });
  if (bms && bms.length){
    L.push('## 书签', '');
    bms.forEach(function(b){ var cb = book.chapters[b.ch] || {title: ''}; L.push('- 第 ' + (b.ch + 1) + ' 章 · ' + cb.title + (b.text ? ' —— “' + b.text + '”' : '')); });
    L.push('');
  }
  if (packs && packs.length){
    L.push('## 伴读预读（AI 生成，可能有错误、遗漏或误读）', '');
    packs.forEach(function(p){
      var ch1 = book.chapters[p.ci] || {title: ''};
      L.push('### 第 ' + (p.ci + 1) + ' 章 · ' + ch1.title, '');
      if (p.guide) L.push('- 导读：' + p.guide);
      (p.terms || []).forEach(function(t){ L.push('- 词条：**' + t.w + '**' + (t.kind ? '（' + t.kind + '）' : '') + '：' + t.gloss); });
      (p.notes || []).forEach(function(n){ L.push('- ' + (n.kind || '备注') + '：' + n.text + (n.q ? ' ——“' + n.q + '”' : '')); });
      if (p.summary) L.push('- 小结：' + p.summary);
      L.push('');
    });
  }
  var mtzh = (typeof mtNotesMd === 'function') ? mtNotesMd(book, false) : '';
  if (mtzh) L.push(mtzh);
  L.push('', '---', '© 永远的兰兰（Lanlan Eternal）');
  return L.join('\n');
}
function mkColorEn(c){ for (var i = 0; i < MK_COLORS.length; i++) if (MK_COLORS[i][0] === c) return MK_COLORS[i][2]; return c || 'Yellow'; }
async function exportNotes(){
  if (!BOOK) return;
  var packs = [];
  try{
    var pre = 'bd:' + BOOK.id + ':';
    var ks = await auxKeys(pre);
    for (var i = 0; i < ks.length; i++){ var p = await auxGet(ks[i]); if (p && typeof p.ci === 'number') packs.push(p); }
    packs.sort(function(a, b){ return a.ci - b.ci; });
  }catch(e){}
  try{ if (typeof mtLoadRecords === 'function') await mtLoadRecords(); }catch(e){}
  downloadText(safeName(BOOK.title) + T('-划线笔记与伴读.md', '-notes-and-companion.md'), buildNotesMd(BOOK, MARKS, packs, BMARKS), 'text/markdown;charset=utf-8');
  var mtN = 0; try{ mtN = (MT_REC && MT_REC.list) ? MT_REC.list.length : 0; }catch(e){}
  toast(T('已导出划线笔记与伴读 Markdown（{1} 条划线、{2} 章伴读、{3} 条导师记录）', 'Exported notes and companion as Markdown ({1} highlight(s), {2} pre-read chapter(s), {3} mentor record(s))', MARKS.length, packs.length, mtN));
}

/* ================= 0.9 伴读预读 · 解释 · 追问 · 问词（自备 OpenAI 兼容接口） =================
   平时不联网：只有用户在「伴读」面板里点了预读 / 解释 / 问词 / 追问，才把
   当前这一章的原文（或当前这一句）发给用户自己填的接口；不发全书，不带设备标识。 */
var PACK_CI = {};
var BANDU = { run: false, stop: false, total: 0, done: 0, fail: 0, tokens: 0, cur: -1, err: '', ctl: null };
var EXP_SENT = null, EXP_SEQ = 0;

function isMidTap(clientX, clientY){
  var box = $('#reader'); if (!box) return false;
  var r = box.getBoundingClientRect();
  if (clientY < r.top || clientY > r.bottom) return false;
  var x = (clientX - r.left) / Math.max(1, r.width);
  if (S.tapZone === 'off') return true;
  if (S.tapZone === 'edge') return x >= 0.18 && x <= 0.82;
  return x > 0.32 && x < 0.68;
}

/* ---------- 通用 chat 请求（与 aiRequest 共用 AI 配置，互不打断） ---------- */
function aiErrText(err){
  if (!err) return T('请求失败', 'Request failed');
  if (err.needCfg) return T('伴读需要先填一个 AI 接口。', 'The companion needs an AI endpoint first.');
  if (err.aiMsg) return err.aiMsg;
  if (err.message === 'timeout') return T('接口超时，没有等到回复。', 'The endpoint timed out.');
  if (err.message === 'aborted') return T('已取消。', 'Cancelled.');
  return T('请求失败：{1}', 'Request failed: {1}', String(err.message || err));
}
function aiChat(messages, opts){
  opts = opts || {};
  return new Promise(function(res, rej){
    lxEnsure(function(ok, lerr){
      if (!ok){ var e0 = new Error('local'); e0.aiMsg = T('本机离线伴读没有就绪：{1}。打开「更多 → 伴读与 AI 接口设置」重新点「使用这一档」，或换回在线接口。', 'The local offline companion is not ready: {1}. Open “More → Companion & AI settings” and press “Use this” again, or switch back to an online endpoint.', lerr || ''); rej(e0); return; }
      aiChatGo(messages, opts, res, rej);
    });
  });
}
function aiChatGo(messages, opts, res, rej){
    var url = aiUrl(AI.url);
    var payload = lxPatchPayload({ model: AI.model, messages: messages, temperature: (typeof opts.temperature === 'number' ? opts.temperature : 0.35), stream: false });
    if (typeof opts.max_tokens === 'number' && opts.max_tokens > 0) payload.max_tokens = opts.max_tokens;
    var opt = { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) };
    if (AI.key) opt.headers['Authorization'] = 'Bearer ' + AI.key;
    var ctl = null, to = null, done = false;
    var TIMEOUT = opts.timeout || 90000;
    try{ if (lxBridge() && LX.ready) TIMEOUT = Math.max(TIMEOUT, 420000); }catch(e){} // 本机小模型（手机上尤其慢）：放宽等待，别让长回答被默认超时截断
    function fin(err, val){
      if (done) return; done = true;
      if (to) clearTimeout(to);
      if (ctl && BANDU.ctl === ctl) BANDU.ctl = null;
      if (err) rej(err); else res(val);
    }
    function stopReq(){
      if (done) return;
      try{ if (ctl) ctl.abort(); }catch(e){}
      var e0 = new Error('aborted'); fin(e0);
    }
    to = setTimeout(function(){ try{ if (ctl) ctl.abort(); }catch(e){} fin(new Error('timeout')); }, TIMEOUT);
    try{ if (window.AbortController){ ctl = new AbortController(); opt.signal = ctl.signal; BANDU.ctl = ctl; } }catch(e){}
    fetch(url, opt).then(function(r){
      return r.text().then(function(body){
        if (!r.ok){
          var detail = '';
          try{ var j0 = JSON.parse(body); detail = (j0 && j0.error && (j0.error.message || j0.error)) || (j0 && j0.message) || ''; }catch(e){ detail = String(body || '').slice(0, 160); }
          detail = String(detail || '').slice(0, 160);
          var e = new Error('HTTP ' + r.status);
          if (r.status === 401 || r.status === 403) e.aiMsg = T('接口拒绝了请求（HTTP {1}）：密钥不对、没权限，或余额不足。', 'The endpoint refused the request (HTTP {1}): wrong key, no permission, or out of credit.', r.status) + (detail ? ' · ' + detail : '');
          else if (r.status === 404) e.aiMsg = T('接口返回 404：接口地址或模型名不对。', 'The endpoint returned 404: check the URL or the model name.') + (detail ? ' · ' + detail : '');
          else if (r.status === 429) e.aiMsg = T('接口限流或额度用完（HTTP 429），稍后再试。', 'The endpoint is rate-limiting or out of quota (HTTP 429). Try again later.') + (detail ? ' · ' + detail : '');
          else e.aiMsg = T('接口返回 HTTP {1}。', 'The endpoint returned HTTP {1}.', r.status) + (detail ? ' · ' + detail : '');
          throw e;
        }
        var j = null;
        try{ j = JSON.parse(body); }catch(e){}
        if (!j){
          var e2 = new Error('bad json');
          e2.aiMsg = T('接口返回的不是 JSON：地址可能填错，或该服务不是 OpenAI 兼容的接口。', 'The response is not JSON — the URL may be wrong, or the service is not OpenAI-compatible.');
          throw e2;
        }
        var c = j.choices && j.choices[0];
        var out = (c && ((c.message && c.message.content) || c.text)) || '';
        if (Array.isArray(out)) out = out.map(function(x){ return (x && x.text) || ''; }).join('');
        out = String(out == null ? '' : out).replace(/^\uFEFF/, '').trim();
        if (!out){
          var e3 = new Error('empty');
          e3.aiMsg = T('接口返回了空内容：换一次再试，或检查模型名。', 'The endpoint returned an empty answer — try again, or check the model name.');
          throw e3;
        }
        fin(null, { text: out, usage: (j.usage && typeof j.usage === 'object') ? j.usage : null });
      });
    }).catch(function(err){
      if (done) return;
      if (err && err.aiMsg){ fin(err); return; }
      if (err && (err.name === 'AbortError' || /abort/i.test(String(err.message || '')))){ fin(new Error(BANDU.stop ? 'aborted' : 'timeout')); return; }
      var e = new Error('network');
      e.aiMsg = T('连不上这个接口：地址写错、网络不通，或对方不允许网页直接调用（跨域 CORS）。DeepSeek / 通义千问 / Kimi / 硅基流动 可直接用；本地模型需要允许跨域。', 'Could not reach the endpoint: wrong URL, no network, or the server does not allow browser calls (CORS). DeepSeek / Qwen / Kimi / SiliconFlow work directly; a local model must allow cross-origin calls.');
      fin(e);
    });
    if (opts.bindStop) opts.bindStop(stopReq);
}


/* ---------- 提示词 ---------- */
function bdSysPrompt(kind){
  if (kind === 'pack'){
    if (LANG === 'en') return [
      'You are a well-read, restrained reading companion. Before the reader dives into one chapter you give a short, practical briefing. You receive the book title (and author if known), the full text of this chapter (possibly trimmed), and a one-line summary of the previous chapter if there is one.',
      'Reply with ONLY a JSON object (no Markdown fence, no commentary) of this shape:',
      '{"guide":"80-140 words: what happens in this chapter, who is present, what to watch for. This chapter only; no spoilers for later chapters.","terms":[{"w":"word as it appears in the chapter text","kind":"office|place|person|allusion|title|institution|object|other","gloss":"25-50 words: what it means in this context"}],"notes":[{"kind":"background|foreshadow|person|allusion|caution","text":"30-70 words","q":"a short sentence copied from the chapter, or empty"}],"summary":"30-60 words, used to brief the next chapter"}',
      'Rules: give 4-10 terms that an ordinary reader may not know (official titles, place names, rare forms of address, allusions). Each "w" MUST appear verbatim in the chapter text and be 2-6 characters; skip everyday words. Give 2-5 notes, like a knowledgeable friend whispering context: historical background, who is who, echoes, easy misreadings — do not retell the plot. Never invent events or facts; if unsure, omit or say "by common account". Write everything in English. If the chapter has almost no text, return empty strings and arrays.'
    ].join('\n');
    return '你是一位博学、克制的伴读，帮读者在正式读某一章之前先打个底。你会收到：书名（可能还有作者）、本章原文（可能略有截断），以及上一章的一两句小结（如果有）。\n'
      + '只输出一个 JSON 对象，不要 Markdown 代码块，不要任何解释文字，结构如下：\n'
      + '{"guide":"80–140 字的本章导读：这一章发生了什么、谁在场、读的时候留意什么。只讲本章，不剧透后文。","terms":[{"w":"本章原文里原样出现的词","kind":"官职|地名|人名|典故|称谓|制度|器物|其他","gloss":"30–60 字：放在这个语境里是什么意思"}],"notes":[{"kind":"背景|伏笔|人物|典故|提醒","text":"40–90 字","q":"原文里对应的短句，没有就填空字符串"}],"summary":"40–80 字的本章小结，供下一章衔接用"}\n'
      + '要求：\n'
      + '- terms 给 4–10 个普通读者可能不懂的词（官职、地名、生僻称谓、典故等），w 必须是本章原文里原样出现的词，2–6 个字，不要收人人都懂的常用词。\n'
      + '- notes 给 2–5 条，像一位懂行的朋友在旁边小声提醒：历史背景、人物关系、前后呼应、容易误读的地方；不要复述情节。\n'
      + '- 不要编造原文没有的情节或史实；拿不准的就写「据一般说法」或者不写。\n'
      + '- 全部用简体中文。若本章几乎没有正文，各字段给空字符串和空数组。';
  }
  if (kind === 'explain'){
    if (LANG === 'en') return 'You are a reading companion sitting beside the reader. You receive the book title, the sentence the reader tapped, and a little surrounding text. In 70-130 words of plain English, explain as a friend would: (1) what the sentence says on the surface; (2) any word that needs a gloss — official titles, places, forms of address, allusions, archaic usage; (3) how it connects to the context or what is implied between the lines. Use only the text given and common knowledge; do not invent plot; say so when unsure. Plain prose, at most 4 short paragraphs, no headings.';
    return '你是一位坐在读者旁边的伴读。你会收到：书名、读者点到的这一句，以及前后一点上下文。请用 80–160 字的简体中文，像朋友在旁边小声讲：'
      + '（1）这句话表面在说什么；（2）有没有需要解释的词——官职、地名、称谓、典故、古语；（3）它和上下文的关系或言外之意（如果有）。'
      + '只根据给出的文字和常识，不要编造情节；拿不准就直说不确定。用平实的短句，分 2–4 小段，不要用标题，不要用 Markdown 列表符号。';
  }
  if (kind === 'word'){
    if (LANG === 'en') return 'You are a reading companion. Explain the word the reader asks about as it is used in the given sentence from the book: its meaning here, its kind (official title, place, form of address, allusion, archaic usage...), and any background worth knowing. 50-110 words of plain English. Do not invent facts; say so when unsure. No headings or lists.';
    return '你是一位伴读。请结合下面这句原文，解释读者问的那个词：它在这里是什么意思、属于哪一类（官职、地名、称谓、典故、古语等）、有什么值得知道的背景。用 60–130 字的简体中文，平实的短句，不要标题和列表。不要编造，拿不准就直说。';
  }
  if (kind === 'person'){
    if (LANG === 'en') return 'You are a reading companion sitting beside the reader. You receive the book title, a character\'s name (with aliases if any), how often and where they first appear, relation notes drawn from the text, and sentences from the book that mention them. In 70-130 words of plain English, explain who this character is in this book: their identity or role, how they relate to the people around them, and why they matter in the passage the reader is looking at. Use only the given text and common knowledge; do not invent plot or facts; say plainly when the text does not tell enough. Plain prose, 2-4 short paragraphs, no headings or lists.';
    return '你是一位坐在读者旁边的伴读。你会收到：书名、一个人物的名字（可能还有别称 / 称谓）、TA 在书中出现的次数与首次出场章、从原文抽出的关系摘要，以及书中提到 TA 的原句。请只根据给出的原文与常识，用 80–160 字的简体中文说明：TA 是谁（身份 / 角色）、和周围人是什么关系、在读者正在看的这一处为什么值得留意。原文没写到的不要编造；拿不准就直说不确定。用平实的短句，分 2–4 小段，不要用标题，不要用 Markdown 列表符号。';
  }
  if (LANG === 'en') return 'You are a reading companion. The reader is looking at a passage of a book and asks a follow-up question. Answer briefly (60-140 words of plain English) using the given text and common knowledge. If the question is unrelated to reading or you are unsure, say so plainly; do not invent facts. No headings.';
  return '你是一位伴读。读者正在读下面这段文字，并提出了一个追问。请结合给出的原文和常识，用 70–150 字的简体中文简洁作答；和阅读无关或你拿不准的，就直说，不要编造。不要标题。';
}

/* ---------- 伴读包：解析 / 生成 / 存储 ---------- */
function bdParse(txt){
  var s = String(txt || '').trim();
  s = s.replace(/^```[a-zA-Z]*\s*\n?/, '').replace(/\n?```\s*$/, '').trim();
  var a = s.indexOf('{'), b = s.lastIndexOf('}'), o = null;
  if (a >= 0 && b > a){ try{ o = JSON.parse(s.slice(a, b + 1)); }catch(e){ o = null; } }
  if (!o || typeof o !== 'object' || Array.isArray(o)){ var e0 = new Error('bad pack'); e0.aiMsg = T('伴读返回的格式看不懂（不是约定的 JSON）。可以再试一次，或换一个更强的模型。', 'The companion reply was not the expected JSON. Try again, or use a stronger model.'); throw e0; }
  function str(x, n){ return String(x == null ? '' : x).replace(/\s+/g, ' ').trim().slice(0, n || 300); }
  var terms = [];
  if (Array.isArray(o.terms)) o.terms.forEach(function(t){
    if (!t) return;
    var w = str(t.w, 14).replace(/^[“”"'「」『』【】\s]+|[“”"'「」『』【】\s]+$/g, '');
    var g = str(t.gloss, 200), k = str(t.kind, 8) || T('词条', 'term');
    if (w && g) terms.push({w: w, kind: k, gloss: g});
  });
  var notes = [];
  if (Array.isArray(o.notes)) o.notes.forEach(function(n){
    if (!n) return;
    var tx = str(typeof n === 'string' ? n : n.text, 260); if (!tx) return;
    notes.push({kind: str(n.kind, 8) || T('提醒', 'note'), text: tx, q: str(n.q, 90)});
  });
  return {guide: str(o.guide, 500), terms: terms.slice(0, 14), notes: notes.slice(0, 8), summary: str(o.summary, 300)};
}
function bdPrevSummary(ci){
  for (var i = ci - 1; i >= 0 && i >= ci - 2; i--){ if (PACK_CI[i] && PACK_CI[i].summary) return String(PACK_CI[i].summary); }
  return '';
}
async function bdPack(ci){
  if (!BOOK) throw new Error('no-book');
  if (!aiReady()){ var e0 = new Error('noconfig'); e0.needCfg = true; throw e0; }
  var ch = BOOK.chapters[ci]; if (!ch) throw new Error('no-chapter');
  var full = String(ch.text || '').trim();
  if (!full) throw new Error('empty');
  var MAXC = 9000, body = full.length > MAXC ? full.slice(0, MAXC) : full;
  var prev = bdPrevSummary(ci);
  var head = LANG === 'en'
    ? ('Book: ' + (BOOK.title || '') + (BOOK.author ? ' — ' + BOOK.author : '') + '\nChapter: ' + ch.title + '\n' + (prev ? ('Previous chapter summary (for continuity only): ' + prev + '\n') : '') + '\nChapter text:\n')
    : ('书名：《' + (BOOK.title || '') + '》' + (BOOK.author ? '　作者：' + BOOK.author : '') + '\n本章：' + ch.title + '\n' + (prev ? ('上一章小结（仅供衔接，不要复述）：' + prev + '\n') : '') + '\n本章原文：\n');
  var r = await aiChat([{role: 'system', content: bdSysPrompt('pack')}, {role: 'user', content: head + body}], {temperature: 0.4, timeout: 120000});
  var p = bdParse(r.text);
  p.ci = ci; p.ts = Date.now(); p.usage = r.usage || null; p.title = ch.title;
  // 词条必须真的在本章原文里出现，否则不要（防止模型编造或写错字）
  p.terms = p.terms.filter(function(t){ return full.indexOf(t.w) >= 0; });
  if (!p.guide && !p.terms.length && !p.notes.length && !p.summary) throw new Error('empty-pack');
  await auxPut('bd:' + BOOK.id + ':' + ci, p);
  return p;
}
async function banduLoad(id){
  PACK_CI = {};
  try{
    var ks = await auxKeys('bd:' + id + ':');
    for (var i = 0; i < ks.length; i++){
      var p = await auxGet(ks[i]);
      if (p && typeof p.ci === 'number') PACK_CI[p.ci] = p;
    }
  }catch(e){}
}
function curTerms(text){
  var pk = PACK_CI[cur.ch]; if (!pk || !pk.terms || !pk.terms.length || !text) return [];
  var hits = [], seen = {};
  pk.terms.forEach(function(t){
    if (!t.w || seen[t.w]) return;
    var at = text.indexOf(t.w);
    if (at >= 0){ seen[t.w] = 1; hits.push({i: at, w: t.w}); }
  });
  hits.sort(function(a, b){ return a.i - b.i || b.w.length - a.w.length; });
  var out = [], end = -1;
  hits.forEach(function(h){ if (h.i >= end){ out.push(h); end = h.i + h.w.length; } });
  return out;
}
function banduStopAll(){
  BANDU.stop = true; BANDU.run = false; BANDU.cur = -1;
  try{ if (BANDU.ctl) BANDU.ctl.abort(); }catch(e){}
  BANDU.ctl = null;
  try{ anChipHide(); }catch(e){}
}

/* ---------- 预读队列 ---------- */
function bdEstimate(){
  if (!BOOK) return {chs: 0, chars: 0, tin: 0};
  var chs = 0, chars = 0;
  for (var i = 0; i < BOOK.chapters.length; i++){
    if (PACK_CI[i]) continue;
    chs++;
    var t = String(BOOK.chapters[i].text || '');
    chars += Math.min(9000, t.length);
  }
  return {chs: chs, chars: chars, tin: chars + chs * 320};
}
function fmtNum(n){ try{ return Number(n || 0).toLocaleString(LANG === 'en' ? 'en-US' : 'zh-CN'); }catch(e){ return String(n || 0); } }
function bdStart(mode){
  if (!BOOK || BANDU.run) return;
  if (!aiReady()){ toast(T('伴读需要先填一个 AI 接口（可以领免费的：智谱 GLM-4-Flash、硅基流动免费模型）。', 'The companion needs an AI endpoint (free keys available: Zhipu GLM-4-Flash, SiliconFlow…).'), 3400); aiConfigModal(false); return; }
  var n = BOOK.chapters.length, list = [], i;
  if (mode === 'cur'){ if (!PACK_CI[cur.ch]) list.push(cur.ch); }
  else if (mode === 'all'){ for (i = 0; i < n; i++) if (!PACK_CI[i]) list.push(i); }
  else { for (i = cur.ch + 1; i <= Math.min(n - 1, cur.ch + 5); i++) if (!PACK_CI[i]) list.push(i); }
  if (!list.length){
    toast(mode === 'cur' ? T('这一章已经有伴读包了。', 'This chapter already has a companion pack.') : (mode === 'rest' ? T('全书都预读完了。', 'The whole book has been pre-read.') : T('没有需要预读的章节了，可以往后翻几章再试。', 'Nothing left to pre-read here — move on a few chapters and try again.')));
    return;
  }
  BANDU.run = true; BANDU.stop = false; BANDU.total = list.length; BANDU.done = 0; BANDU.fail = 0; BANDU.tokens = 0; BANDU.cur = -1; BANDU.err = '';
  var bid = BOOK.id, failStreak = 0;
  renderBandu(); banduRefreshTOC();
  (async function(){
    for (var k = 0; k < list.length; k++){
      if (!BANDU.run || BANDU.stop || !BOOK || BOOK.id !== bid) break;
      var ci = list[k]; BANDU.cur = ci; renderBandu();
      try{
        var p = await bdPack(ci);
        if (!BANDU.run || BANDU.stop || !BOOK || BOOK.id !== bid) break;
        PACK_CI[ci] = p; BANDU.done++; failStreak = 0;
        if (p.usage){
          var tk = p.usage.total_tokens || ((p.usage.prompt_tokens || 0) + (p.usage.completion_tokens || 0));
          if (tk) BANDU.tokens += tk;
        }
        if (ci === cur.ch){ try{ renderReader(true); }catch(e){} if (SENT) showSBar(); }
        renderBandu(); banduRefreshTOC();
      }catch(err){
        if (!BANDU.run || BANDU.stop) break;
        BANDU.fail++; failStreak++;
        BANDU.err = aiErrText(err);
        renderBandu();
        if (failStreak >= 2) break;
      }
    }
    var stopped = BANDU.stop;
    BANDU.run = false; BANDU.stop = false; BANDU.cur = -1;
    renderBandu(); banduRefreshTOC();
    if (BANDU.done && !BANDU.fail && !stopped) toast(T('伴读预读完成：{1} 章', 'Pre-read done: {1} chapter(s)', BANDU.done), 2400);
    else if (BANDU.done) toast(T('预读完成 {1} 章，{2} 章没成功', 'Pre-read {1} chapter(s), {2} failed', BANDU.done, BANDU.fail), 3000);
    else if (stopped) toast(T('已暂停预读', 'Pre-read paused.'));
    else if (BANDU.fail) toast(BANDU.err || T('预读没有成功', 'Pre-read did not succeed.'), 4200);
  })();
}
function bdPause(){
  if (!BANDU.run){ return; }
  BANDU.stop = true;
  try{ if (BANDU.ctl) BANDU.ctl.abort(); }catch(e){}
}
function bdClearAll(){
  if (!BOOK) return;
  var n = Object.keys(PACK_CI).length;
  if (!n){ toast(T('这本书还没有伴读预读。', 'No pre-read packs for this book yet.')); return; }
  var bid = BOOK.id;
  openConfirm(T('清空本书的伴读预读？', 'Clear pre-read packs for this book?'), T('会删除 {1} 章的伴读包（导读、词条、批注、小结）；划线、想法与正文不受影响。', '{1} chapter pack(s) (guide, terms, notes, summary) will be removed; highlights, your notes and the text are not touched.', n), T('清空', 'Clear'), function(){
    auxKeys('bd:' + bid + ':').then(function(ks){
      return Promise.all(ks.map(function(k){ return auxDel(k).catch(function(){}); }));
    }).then(function(){
      if (!BOOK || BOOK.id !== bid) return;
      PACK_CI = {};
      if (PACK_CI) renderReader(true);
      if (SIDE_OPEN && SIDE_TAB === 'bandu') renderBandu();
      if (SIDE_OPEN && SIDE_TAB === 'toc') renderTOC();
      toast(T('已清空本书的伴读预读', 'Pre-read packs cleared.'));
    }).catch(function(){ toast(T('清空失败', 'Could not clear.')); });
  });
}

/* ---------- 伴读面板 ---------- */
function bdTermChips(pk){
  if (!pk || !pk.terms || !pk.terms.length) return '';
  return '<div class="sb-terms">' + pk.terms.map(function(t){ return '<button class="sb-term bt-ai" data-act="bdTerm" data-w="' + escAttr(t.w) + '">' + escHtml(t.w) + '</button>'; }).join('') + '</div>';
}
function renderBandu(){
  var box = $('#pane-bandu'); if (!box) return;
  if (!BOOK){ box.innerHTML = '<div class="empty">' + T('打开一本书后，这里可以预读伴读、看划线笔记。', 'Open a book to pre-read with the companion and see your highlights here.') + '</div>'; return; }
  var est = bdEstimate(), n = BOOK.chapters.length, have = Object.keys(PACK_CI).length;
  var ready = aiReady();
  var html = '<p class="pane-note">' + T('伴读会先替你预读：告诉你这一章讲什么、圈出生僻词、提醒背景与伏笔；读到哪一句有疑问，点句子再让它<b>解释</b>、<b>追问</b>或<b>问词</b>。伴读由 AI 生成，<b>可能有错误、遗漏或误读</b>，只作提示，请以原文与可靠资料为准。',
      'The companion pre-reads for you: what a chapter is about, which words are hard, what background or echoes to notice; tap any sentence to have it <b>explain</b>, take a <b>follow-up</b> or gloss a <b>word</b>. AI-generated — <b>may be wrong, incomplete or misleading</b>; hints only, trust the text and reliable references.') + '</p>'
    + '<div class="bd-card"><div class="bd-head"><span class="ai-dot' + (ready ? ' on' : '') + '"></span><b>' + T('伴读接口', 'Companion endpoint') + '</b><span class="grow"></span><span class="muted">' + (ready ? escHtml(aiHost(AI.url)) + ' · ' + escHtml(AI.model) : T('未配置（不联网）', 'Not configured (offline)')) + '</span></div>'
    + '<div class="bd-acts">'
    + '<button class="btn small primary" data-act="bdCur"' + (PACK_CI[cur.ch] || BANDU.run ? ' disabled' : '') + '>' + (PACK_CI[cur.ch] ? T('本章已预读', 'This chapter done') : T('✦ 预读本章', '✦ Pre-read this chapter')) + '</button>'
    + '<button class="btn small" data-act="bdNext5"' + (BANDU.run ? ' disabled' : '') + '>' + T('预读后 5 章', 'Next 5 chapters') + '</button>'
    + '<button class="btn small" data-act="bdAll"' + (BANDU.run || !est.chs ? ' disabled' : '') + '>' + T('整本预读（剩 {1} 章）', 'Whole book ({1} left)', est.chs) + '</button>'
    + (BANDU.run ? '<button class="btn small danger" data-act="bdPause">' + T('暂停', 'Pause') + '</button>' : '')
    + '<button class="btn small" data-act="bdClear"' + (have ? '' : ' disabled') + '>' + T('清空本书伴读', 'Clear packs') + '</button>'
    + '<button class="btn small" data-act="bdCfg">' + T('AI 接口设置', 'AI settings') + '</button>'
    + '</div>';
  if (BANDU.run){
    var pct = Math.round(BANDU.done / Math.max(1, BANDU.total) * 100);
    html += '<div class="bd-prog"><i style="width:' + pct + '%"></i></div><p class="bd-stat">' + T('正在预读第 {1} 章 · 已完成 {2} / {3}{4}', 'Pre-reading ch. {1} · {2} / {3} done{4}', (BANDU.cur + 1) || '…', BANDU.done, BANDU.total, BANDU.tokens ? T(' · 已用 {1} tokens', ' · {1} tokens used', fmtNum(BANDU.tokens)) : '') + '</p>';
  }
  if (BANDU.err && !BANDU.run) html += '<p class="bd-err">' + escHtml(BANDU.err) + '</p>';
  if (!ready) html += '<p class="muted bd-tip">' + T('还没填接口：点「AI 接口设置」，里面可以直接领免费的 key（智谱 GLM-4-Flash、硅基流动免费模型），不用充值；只存在这台设备上。', 'No endpoint yet: press “AI settings” — you can get a free key right there (Zhipu GLM-4-Flash, SiliconFlow free model), no top-up needed; it stays on this device.') + '</p>';
  else if (est.chs) html += '<p class="muted bd-tip">' + T('整本还剩 {1} 章没预读，原文约 {2} 字；按 1 字≈1 token 粗估，逐章发送约需 {3} 输入 tokens（每章只发当前章原文和上一章小结，不发全书；实际用量以接口账单为准）。', '{1} chapter(s) left, about {2} characters; very roughly {3} input tokens (each call sends only that chapter and the previous summary, never the whole book; your provider’s bill is the source of truth).', est.chs, fmtNum(est.chars), fmtNum(est.tin)) + '</p>';
  html += '</div>';
  try{ if (typeof mtBanduHTML === 'function') html += mtBanduHTML(); }catch(e){}
  var pk = PACK_CI[cur.ch];
  html += '<div class="sec-title" style="margin-top:14px">' + T('当前章伴读包 · 第 {1} 章', 'Pack for this chapter · ch. {1}', cur.ch + 1) + '</div>';
  if (!pk){
    html += '<div class="empty" style="padding:8px 2px">' + T('这一章还没有预读。点上面的「预读本章」，等十几秒即可。', 'Not pre-read yet. Press “Pre-read this chapter” above and wait a few seconds.') + '</div>';
  } else {
    html += '<div class="bd-pack">';
    if (pk.guide) html += '<div class="bd-sec"><div class="bd-lab">' + T('导读', 'Guide') + '</div><p class="bd-guide">' + escHtml(pk.guide) + '</p></div>';
    if (pk.terms && pk.terms.length) html += '<div class="bd-sec"><div class="bd-lab">' + T('生词与典故（点开看解释，正文里也有下划点）', 'Words &amp; allusions (tap for gloss; dotted in the text)') + '</div>' + bdTermChips(pk) + '</div>';
    if (pk.notes && pk.notes.length){
      html += '<div class="bd-sec"><div class="bd-lab">' + T('旁注', 'Margin notes') + '</div>' + pk.notes.map(function(x){
        return '<div class="bd-note"><span class="bd-kind">' + escHtml(x.kind) + '</span><span>' + escHtml(x.text) + '</span>' + (x.q ? '<button class="bd-q lnk" data-act="quoteGo" data-ch="' + cur.ch + '" data-q="' + escAttr(x.q) + '">“' + escHtml(trunc(x.q, 36)) + '”</button>' : '') + '</div>';
      }).join('') + '</div>';
    }
    if (pk.summary) html += '<div class="bd-sec"><div class="bd-lab">' + T('小结', 'Summary') + '</div><p class="bd-sum">' + escHtml(pk.summary) + '</p></div>';
    html += '<p class="muted bd-tip">' + T('以上由 AI 伴读生成，可能有错误、遗漏或误读，请以原文为准。', 'AI-generated companion notes — may be wrong, incomplete or misleading; trust the text.') + '</p></div>';
  }
  html += '<div class="sec-title" style="margin-top:16px">' + T('划线笔记', 'Highlights &amp; notes') + '</div><div id="bdNotes">' + notesTabHTML() + '</div>';
  box.innerHTML = html;
}
function banduRefreshTOC(){
  if (SIDE_OPEN && SIDE_TAB === 'toc' && BOOK) renderTOC();
  var p = $('#pane-bandu'); if (p && SIDE_OPEN && SIDE_TAB === 'bandu'){ /* renderBandu 已由调用方处理 */ }
}
function banduRefreshNotes(){
  if (SIDE_OPEN && SIDE_TAB === 'bandu') renderBandu();
}

/* ---------- 词条卡 / 句读卡上的伴读动作 ---------- */
function showBdTerm(w){
  var pk = PACK_CI[cur.ch], t = null;
  if (pk && pk.terms) pk.terms.forEach(function(x){ if (x.w === w) t = x; });
  if (!t){ dictPop(w); return; }
  var body = '<p class="bd-term-w"><b>' + escHtml(t.w) + '</b>' + (t.kind ? ' <span class="bd-kind">' + escHtml(t.kind) + '</span>' : '') + '</p>'
    + '<p class="bd-term-g">' + escHtml(t.gloss) + '</p>'
    + '<p class="muted">' + T('AI 伴读词条，可能有错误、遗漏或误读，请以原文与可靠资料为准。', 'AI companion term — may be wrong, incomplete or misleading; trust the text and reliable references.') + '</p>'
    + '<div class="modal-foot"><button class="btn" data-act="termFind" data-w="' + escAttr(t.w) + '">' + T('在书里找', 'Find in book') + '</button><button class="btn" data-act="dictAsk" data-w="' + escAttr(t.w) + '">✦ ' + T('问伴读', 'Ask companion') + '</button><button class="btn primary" data-act="closeModal">' + T('关闭', 'Close') + '</button></div>';
  openModal(T('伴读词条', 'Companion term'), body, {small: true});
}

function sentContext(s){
  // 当前段前后各取一点作上下文
  var text = String((BOOK.chapters[s.ch] && BOOK.chapters[s.ch].text) || '');
  var lines = text.split('\n'), para = lines[s.p] || '';
  var before = para.slice(Math.max(0, s.s - 120), s.s);
  var after = para.slice(s.e, Math.min(para.length, s.e + 120));
  var prev = s.p > 0 ? String(lines[s.p - 1] || '').slice(-80) : '';
  var next = s.p < lines.length - 1 ? String(lines[s.p + 1] || '').slice(0, 80) : '';
  return {prev: prev, before: before, after: after, next: next};
}
function buildExplainMessages(s){
  var cx = sentContext(s);
  var chTitle = (BOOK.chapters[s.ch] && BOOK.chapters[s.ch].title) || '';
  var user;
  if (LANG === 'en'){
    user = 'Book: ' + (BOOK.title || '') + '\nChapter: ' + chTitle + '\n'
      + (cx.prev ? 'Previous paragraph (ending): …' + cx.prev + '\n' : '')
      + (cx.next ? 'Next paragraph (start): ' + cx.next + '…\n' : '')
      + '\nContext just before: …' + cx.before + '\nSentence tapped: 「' + s.text + '」\nContext just after: ' + cx.after + '…\n\nPlease explain this sentence.';
  } else {
    user = '书名：《' + (BOOK.title || '') + '》\n本章：' + chTitle + '\n'
      + (cx.prev ? '上一段结尾：…' + cx.prev + '\n' : '')
      + (cx.next ? '下一段开头：' + cx.next + '…\n' : '')
      + '\n紧挨着的前文：…' + cx.before + '\n读者点到的句子：「' + s.text + '」\n紧挨着的后文：' + cx.after + '…\n\n请解释这句话。';
  }
  return [{role: 'system', content: bdSysPrompt('explain')}, {role: 'user', content: user}];
}
function bdWaitMsg(){ return T('正在请伴读解释这一句…（最多等约 90 秒）', 'Asking the companion about this sentence… (up to about 90 s)'); }
function explainModal(s, out, isCached, usage, errMsg){
  var key = 'bq:' + BOOK.id + ':' + s.ch + ':' + s.p + ':' + s.s + ':' + s.e + ':x';
  var state = out ? 'done' : (errMsg ? 'err' : 'wait');
  var body = '<p class="muted">' + T('第 {1} 章 · ', 'Ch. {1} · ', s.ch + 1) + escHtml((BOOK.chapters[s.ch] && BOOK.chapters[s.ch].title) || '') + '</p>'
    + '<pre class="ai-prev">“' + escHtml(trunc(s.text, 260)) + '”</pre>'
    + '<div id="expBox" data-key="' + escAttr(key) + '" data-state="' + state + '">'
    + (out ? '<div class="bd-ans">' + escHtml(out).replace(/\n+/g, '<br>') + '</div>' : (errMsg ? '<p class="bd-err">' + escHtml(errMsg) + '</p>' : '<p class="ai-wait">' + bdWaitMsg() + '</p>'))
    + '</div>'
    + '<p class="muted">' + T('AI 生成，可能有错误、遗漏或误读；请以原文与可靠资料为准。', 'AI-generated: may be wrong, incomplete or misleading; trust the text and reliable references.') + (usage && usage.total_tokens ? ' · tokens ' + escHtml(String(usage.total_tokens)) : '') + (isCached ? ' · ' + T('（本机缓存，不再请求）', '(cached on this device, no request)') : '') + '</p>'
    + '<div class="modal-foot">' + ((out || errMsg) ? '<button class="btn" data-act="expAgain">' + T('再解释一次', 'Explain again') + '</button>' : '')
    + '<button class="btn" data-act="sbAsk">' + T('追问', 'Follow-up') + '</button><button class="btn primary" data-act="closeModal">' + T('关闭', 'Close') + '</button></div>';
  EXP_SENT = s;
  openModal(T('伴读 · 解释这句', 'Companion · explain this sentence'), body);
}
function explainOpenFor(key){
  var box = $('#expBox');
  return !!(box && box.getAttribute('data-key') === key && box.getAttribute('data-state') === 'wait');
}
function explainSentence(s){
  if (!BOOK || !s) return;
  if (!aiReady()){
    toast(T('伴读需要先填一个 AI 接口（可以领免费的：智谱 GLM-4-Flash、硅基流动免费模型）。', 'The companion needs an AI endpoint first (free keys available: Zhipu GLM-4-Flash, SiliconFlow…).'), 3400);
    aiConfigModal(false); return;
  }
  explainRun(s, false);
}
async function explainRun(s, again){
  if (!BOOK || !s) return;
  var key = 'bq:' + BOOK.id + ':' + s.ch + ':' + s.p + ':' + s.s + ':' + s.e + ':x';
  if (!again){
    var cached = null;
    try{ cached = await auxGet(key); }catch(e){}
    if (cached && cached.text){ explainModal(s, String(cached.text), true, cached.usage || null); return; }
  }
  var seq = ++EXP_SEQ;
  explainModal(s, '', false, null);
  try{
    var r = await aiChat(buildExplainMessages(s), {temperature: 0.35, timeout: 90000});
    var out = String(r.text || '').replace(/\r\n?/g, '\n').trim();
    try{ await auxPut(key, {text: out, ts: Date.now(), usage: r.usage || null}); }catch(e){}
    if (seq !== EXP_SEQ) return;
    if (explainOpenFor(key)) explainModal(s, out, false, r.usage || null);
  }catch(err){
    if (seq !== EXP_SEQ) return;
    var msg = aiErrText(err);
    if (explainOpenFor(key)) explainModal(s, '', false, null, msg);
    else toast(msg, 3600);
  }
}
function explainAgain(){
  if (!EXP_SENT) return;
  var s = EXP_SENT;
  var seq = ++EXP_SEQ;
  var key = 'bq:' + BOOK.id + ':' + s.ch + ':' + s.p + ':' + s.s + ':' + s.e + ':x';
  explainModal(s, '', false, null);
  aiChat(buildExplainMessages(s), {temperature: 0.5, timeout: 90000}).then(function(r){
    var out = String(r.text || '').replace(/\r\n?/g, '\n').trim();
    auxPut(key, {text: out, ts: Date.now(), usage: r.usage || null}).catch(function(){});
    if (seq !== EXP_SEQ) return;
    if (explainOpenFor(key)) explainModal(s, out, false, r.usage || null);
  }).catch(function(err){
    if (seq !== EXP_SEQ) return;
    if (explainOpenFor(key)) explainModal(s, '', false, null, aiErrText(err));
  });
}

/* ---------- 追问 / 问伴读 ---------- */
function askModal(prefill, word){
  if (!BOOK) return;
  var s = SENT || EXP_SENT;
  if (!s && !word){ toast(T('先点一句话，再点「追问」。', 'Tap a sentence first, then “Follow-up”.')); return; }
  ASK_CTX = {ch: s ? s.ch : cur.ch, sent: s ? s.text : '', word: word || '', q: [], a: []};
  var ph = word ? T('例如：这个词还有别的意思吗？为什么这里这么叫？', 'e.g. does it have other senses? why called so here?') : T('例如：这个人为什么这么说？和前文哪里呼应？', 'e.g. why does this character say this? where is it echoed earlier?');
  var body = '<p class="muted">' + T('会把你正在看的这句、下面填的词和你的问题发给伴读（只发这些，不发全书）。', 'Your current sentence, the word below and your question are sent to the companion — only these, not the whole book.') + '</p>'
    + (s ? '<pre class="ai-prev">“' + escHtml(trunc(s.text, 220)) + '”</pre>' : '')
    + '<label class="ai-lab" for="askWord">' + T('问哪个词（可留空；留空就是问上面这句）', 'Word to ask about (optional; empty = the sentence above)') + '</label>'
    + '<input type="text" id="askWord" class="ai-in" maxlength="24" value="' + escAttr(word || '') + '" autocomplete="off">'
    + '<label class="ai-lab" for="askIn">' + T('你的问题', 'Your question') + '</label>'
    + '<textarea id="askIn" class="ai-ta" rows="3" maxlength="600" placeholder="' + escAttr(ph) + '"></textarea>'
    + '<div id="askOut" class="ask-out"></div>'
    + '<div class="modal-foot"><button class="btn" data-act="closeModal">' + T('关闭', 'Close') + '</button><button class="btn primary" data-act="askSend">✦ ' + T('发送', 'Send') + '</button></div>';
  openModal(T('追问伴读', 'Ask the companion'), body);
  setTimeout(function(){ var el = $('#askIn'); if (el) try{ el.focus(); }catch(e){} }, 60);
}
function askOutHTML(){
  var out = '';
  for (var i = 0; i < ASK_CTX.q.length; i++){
    out += '<div class="ask-item"><div class="ask-q">' + escHtml(ASK_CTX.q[i]) + '</div><div class="bd-ans">' + escHtml(ASK_CTX.a[i] || '').replace(/\n+/g, '<br>') + '</div></div>';
  }
  return out;
}
function askSendNow(){
  if (!ASK_CTX || !BOOK) return;
  if (!aiReady()){ toast(T('伴读需要先填一个 AI 接口（可以领免费的：智谱 GLM-4-Flash 等）。', 'The companion needs an AI endpoint first (free keys available: Zhipu GLM-4-Flash…).'), 3000); aiConfigModal(false); return; }
  var inEl = $('#askIn'), wEl = $('#askWord'), outEl = $('#askOut');
  var q = inEl ? String(inEl.value || '').trim() : '';
  var w = wEl ? String(wEl.value || '').trim() : '';
  if (!q && !ASK_CTX.sent && !w){ toast(T('先写一句问题。', 'Type a question first.')); return; }
  if (!q) q = w ? T('请解释「{1}」在这里是什么意思。', 'What does “{1}” mean here?', w) : T('请再讲讲这句话。', 'Tell me more about this sentence.');
  var ctx = ASK_CTX, chTitle = (BOOK.chapters[ctx.ch] && BOOK.chapters[ctx.ch].title) || '';
  var first = ctx.q.length === 0;
  var messages = [{role: 'system', content: bdSysPrompt(w && first ? 'word' : 'ask')}];
  var intro = (LANG === 'en' ? 'Book: ' + (BOOK.title || '') + '\nChapter: ' + chTitle + '\n' : '书名：《' + (BOOK.title || '') + '》\n本章：' + chTitle + '\n')
    + (ctx.sent ? (LANG === 'en' ? 'Sentence: 「' + ctx.sent + '」\n' : '原文句子：「' + ctx.sent + '」\n') : '')
    + (w ? (LANG === 'en' ? 'Word asked about: ' + w + '\n' : '要问的词：' + w + '\n') : '');
  messages.push({role: 'user', content: intro + '\n' + (first ? q : ctx.q[0])});
  if (!first){
    messages.push({role: 'assistant', content: ctx.a[0] || ''});
    for (var i = 1; i < ctx.q.length; i++){ messages.push({role: 'user', content: ctx.q[i]}); messages.push({role: 'assistant', content: ctx.a[i] || ''}); }
    messages.push({role: 'user', content: q});
  }
  if (outEl) outEl.innerHTML = askOutHTML() + '<div class="ask-item"><div class="ask-q">' + escHtml(q) + '</div><div class="ai-wait" id="askWait">' + T('正在等伴读回答…（最多约 90 秒）', 'Waiting for the companion… (up to about 90 s)') + '</div></div>';
  var sendBtn = $('#modalMask [data-act="askSend"]'); if (sendBtn) sendBtn.disabled = true;
  var seq = ++EXP_SEQ;
  aiChat(messages, {temperature: 0.4, timeout: 90000}).then(function(r){
    if (seq !== EXP_SEQ || !MODAL_OPEN()) return;
    ASK_CTX.q.push(q); ASK_CTX.a.push(String(r.text || '').replace(/\r\n?/g, '\n').trim());
    var o2 = $('#askOut'); if (o2) o2.innerHTML = askOutHTML();
    if (inEl) inEl.value = '';
    var b2 = $('#modalMask [data-act="askSend"]'); if (b2) b2.disabled = false;
    if (inEl) try{ inEl.focus(); }catch(e){}
  }).catch(function(err){
    if (seq !== EXP_SEQ || !MODAL_OPEN()) return;
    var o3 = $('#askOut'); if (o3) o3.innerHTML = askOutHTML() + '<p class="bd-err">' + escHtml(aiErrText(err)) + '</p>';
    var b3 = $('#modalMask [data-act="askSend"]'); if (b3) b3.disabled = false;
  });
}

/* ---------- 词条卡里的「在书里找」 ---------- */
function termFindInBook(w){
  if (!BOOK || !w) return;
  closeModal();
  openSide('find');
  var fi = $('#findInput'); if (fi){ fi.value = w; runFind(); }
}

/* ---------- 忽略不是人名的词 ---------- */
function ignoreName(id){
  if (!BOOK || !MODEL) return;
  var c = MODEL.byId[id]; if (!c) return;
  BOOK.ignore = BOOK.ignore || [];
  if (BOOK.ignore.indexOf(c.name) < 0) BOOK.ignore.push(c.name);
  hidePop(); markBackup(); BOOK.modified = true; saveBookRemote();
  try{ reanalyze(); }catch(e){}
  renderReader(true); updateTitle(); if (SIDE_OPEN) renderPane(SIDE_TAB);
  toast(T('已忽略「{1}」：不再当作人名（可在人物面板底部恢复）', 'Ignored “{1}”: no longer treated as a name (restore it at the bottom of People).', c.name), 2600);
}
function unignoreAll(){
  if (!BOOK || !BOOK.ignore || !BOOK.ignore.length) return;
  BOOK.ignore = []; markBackup(); BOOK.modified = true; saveBookRemote();
  try{ reanalyze(); }catch(e){}
  renderReader(true); updateTitle(); if (SIDE_OPEN) renderPane(SIDE_TAB);
  toast(T('已恢复全部被忽略的词', 'All ignored words restored.'));
}

/* ================= 0.13 右键菜单 / 单键快捷键 / 本机模型接口 / 解释人物 ================= */

/* ---------- 人物匹配与人物原句 ---------- */
function charsInText(txt){
  var out = [];
  if (!MODEL || !MODEL.chars || !txt) return out;
  var seen = {};
  for (var i = 0; i < MODEL.chars.length; i++){
    var c = MODEL.chars[i];
    if (!c || !c.name) continue;
    var names = [c.name].concat(c.aliases || []);
    for (var j = 0; j < names.length; j++){
      var nm = names[j];
      if (!nm || nm.length < 2) continue;
      if (txt.indexOf(nm) >= 0){ if (!seen[c.id]){ seen[c.id] = 1; out.push(c); } break; }
    }
  }
  out.sort(function(a, b){ return String(b.name).length - String(a.name).length; });
  return out;
}
function personQuotes(c, sent, maxN){
  var out = [], seen = {}, max = maxN || 8;
  if (!BOOK) return out;
  var names = [c && c.name ? c.name : ''].concat((c && c.aliases) || []);
  names = names.filter(function(x){ return x && x.length >= 2; });
  if (!names.length) return out;
  function hitIdx(para){
    var best = -1;
    for (var i = 0; i < names.length; i++){
      var at = para.indexOf(names[i]);
      if (at >= 0 && (best < 0 || at < best)) best = at;
    }
    return best;
  }
  var skip = (sent && sent.text) ? String(sent.text).trim() : '';
  for (var ch = 0; ch < BOOK.chapters.length && out.length < max; ch++){
    var lines = String((BOOK.chapters[ch] && BOOK.chapters[ch].text) || '').split('\n');
    for (var p = 0; p < lines.length && out.length < max; p++){
      var para = lines[p]; if (!para) continue;
      var at = hitIdx(para); if (at < 0) continue;
      var sn = sentenceAt(para, at);
      var q = (sn && sn.text ? sn.text : para).trim();
      if (!q || (skip && q === skip)) continue;
      var k = q.slice(0, 36); if (seen[k]) continue;
      seen[k] = 1;
      out.push({ch: ch, q: trunc(q, 110)});
    }
  }
  return out;
}
function buildPersonMessages(name, sent){
  var en = LANG === 'en';
  var c = null;
  if (MODEL && MODEL.chars){
    for (var i = 0; i < MODEL.chars.length; i++){
      var x = MODEL.chars[i];
      if (x.name === name || (x.aliases && x.aliases.indexOf(name) >= 0)){ c = x; break; }
    }
  }
  var L = [];
  L.push(en ? ('Book: ' + (BOOK.title || '')) : ('书名：《' + (BOOK.title || '') + '》'));
  if (c){
    L.push(en ? ('Character: ' + c.name + (c.aliases && c.aliases.length ? ' (also called: ' + c.aliases.join(' / ') + ')' : '')) : ('人物：' + c.name + (c.aliases && c.aliases.length ? '（又称：' + c.aliases.join(' / ') + '）' : '')));
    L.push(en ? ('Mentioned about ' + c.count + ' times in the book.') : ('全书中出现约 ' + c.count + ' 次。'));
    var fc = (c.first && BOOK.chapters[c.first.ch]) ? BOOK.chapters[c.first.ch].title : '';
    if (fc) L.push(en ? ('First appears in chapter: ' + fc) : ('首次出现的章：' + fc));
    var fl = (typeof factsFor === 'function') ? factsFor(c.id).slice(0, 6) : [];
    if (fl.length){
      L.push(en ? 'Relations found in the text:' : '原文里能看出的关系：');
      fl.forEach(function(f){
        var f0 = f.fact || {};
        var q0 = (f0.ev && f0.ev[0] && f0.ev[0].quote) || '';
        L.push('- ' + (f0.sub || '') + ' · ' + relLabel(f0.rel || '') + ' · ' + (f0.obj || '') + (q0 ? ('：“' + trunc(q0, 60) + '”') : ''));
      });
    }
  } else {
    L.push(en ? ('Character: ' + name) : ('人物：' + name));
  }
  if (sent && sent.text) L.push(en ? ('Sentence the reader is looking at: 「' + sent.text + '」') : ('读者正在看的句子：「' + sent.text + '」'));
  var qs = personQuotes(c || {name: name, aliases: []}, sent, 8);
  if (qs.length){
    L.push(en ? 'Sentences from the book that mention this character:' : '书中提到这个人物的原句：');
    qs.forEach(function(q){ L.push('- [' + ((BOOK.chapters[q.ch] && BOOK.chapters[q.ch].title) || '') + '] ' + q.q); });
  }
  L.push(en ? '\nPlease explain who this character is in this book.' : '\n请解释这个人物是谁。');
  return [{role: 'system', content: bdSysPrompt('person')}, {role: 'user', content: L.join('\n')}];
}

/* ---------- 解释人物 ---------- */
var PER_LAST = null, PER_SEQ = 0;
function personModal(name, out, isCached, usage, errMsg, key){
  var state = out ? 'done' : (errMsg ? 'err' : 'wait');
  var body = '<p class="muted">' + T('伴读只根据这本书里的原文来解释这个人物。', 'The companion explains this character from this book’s text only.') + '</p>'
    + '<div id="perBox" data-key="' + escAttr(key || '') + '" data-state="' + state + '" data-name="' + escAttr(name) + '">'
    + '<div class="per-head">' + T('人物', 'Character') + '：<b>' + escHtml(name) + '</b></div>'
    + (out ? '<div class="bd-ans">' + escHtml(out).replace(/\n+/g, '<br>') + '</div>' : (errMsg ? '<p class="bd-err">' + escHtml(errMsg) + '</p>' : '<p class="ai-wait">' + T('正在请伴读解释这个人物…（最多等约 90 秒）', 'Asking the companion about this character… (up to about 90 s)') + '</p>'))
    + '</div>'
    + '<p class="muted">' + T('AI 生成，可能有错误、遗漏或误读；请以原文与可靠资料为准。', 'AI-generated: may be wrong, incomplete or misleading; trust the text and reliable references.') + (usage && usage.total_tokens ? ' · tokens ' + escHtml(String(usage.total_tokens)) : '') + (isCached ? ' · ' + T('（本机缓存，不再请求）', '(cached on this device, no request)') : '') + '</p>'
    + '<div class="modal-foot">' + ((out || errMsg) ? '<button class="btn" data-act="perAgain">' + T('再解释一次', 'Explain again') + '</button>' : '')
    + '<button class="btn" data-act="ctxAskWord" data-w="' + escAttr(name) + '">' + T('追问', 'Follow-up') + '</button>'
    + '<button class="btn" data-act="roleChat" data-name="' + escAttr(name) + '">' + T('和 TA 对话', 'Chat with them') + '</button>'
    + '<button class="btn primary" data-act="closeModal">' + T('关闭', 'Close') + '</button></div>';
  openModal(T('伴读 · 解释人物：{1}', 'Companion · explain character: {1}', name), body);
}
function personOpenFor(key){
  var box = $('#perBox');
  return !!(box && box.getAttribute('data-key') === key && box.getAttribute('data-state') === 'wait');
}
function explainPerson(name, sent){
  if (!BOOK || !name) return;
  if (!aiReady()){
    toast(T('伴读需要先填一个 AI 接口（可以领免费的：智谱 GLM-4-Flash、硅基流动免费模型；也可以连本机 Ollama / LM Studio）。', 'The companion needs an AI endpoint first (free keys available: Zhipu GLM-4-Flash, SiliconFlow…; or a local Ollama / LM Studio).'), 3600);
    aiConfigModal(false); return;
  }
  var s = sent || SENT || null;
  personRun(name, s, false);
}
async function personRun(name, s, again){
  if (!BOOK || !name) return;
  PER_LAST = {name: name, s: s || SENT || null};
  var key = 'pq:' + BOOK.id + ':' + name;
  if (!again){
    var cached = null;
    try{ cached = await auxGet(key); }catch(e){}
    if (cached && cached.text){ personModal(name, String(cached.text), true, cached.usage || null, null, key); return; }
  }
  var seq = ++PER_SEQ;
  personModal(name, '', false, null, null, key);
  try{
    var r = await aiChat(buildPersonMessages(name, s), {temperature: again ? 0.5 : 0.3, timeout: 90000});
    var out = String(r.text || '').replace(/\r\n?/g, '\n').trim();
    try{ await auxPut(key, {text: out, ts: Date.now(), usage: r.usage || null}); }catch(e){}
    if (seq !== PER_SEQ) return;
    if (personOpenFor(key)) personModal(name, out, false, r.usage || null, null, key);
  }catch(err){
    if (seq !== PER_SEQ) return;
    var msg = aiErrText(err);
    if (personOpenFor(key)) personModal(name, '', false, null, msg, key);
    else toast(msg, 3600);
  }
}

/* ---------- 复制 / 书内查找 / 快捷开关 ---------- */
function copyPlain(txt, msg){
  function ok(){ toast(msg || T('已复制', 'Copied.')); }
  function fb(){
    try{
      var ta = document.createElement('textarea'); ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select(); document.execCommand('copy'); document.body.removeChild(ta); ok();
    }catch(e){ toast(T('复制失败，请手动选中复制', 'Copy failed — select and copy manually')); }
  }
  try{
    if (navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(txt).then(ok, fb); return; }
  }catch(e){}
  fb();
}
function copySelection(){
  var sel = '';
  try{ sel = String(window.getSelection() || ''); }catch(e){}
  if (!sel && CTX_SEL) sel = CTX_SEL;
  sel = String(sel || '').trim();
  if (!sel){ toast(T('没有选中的文字', 'Nothing selected.')); return; }
  copyPlain(sel, T('已复制选中的文字', 'Selection copied.'));
}
function findInBookWord(w){
  if (!BOOK || !w) return;
  closeModal(); hidePop();
  if (!(SIDE_OPEN && SIDE_TAB === 'find')) openSide('find');
  var fi = $('#findInput');
  if (fi){ fi.value = w; runFind(); try{ if (window.innerWidth > 820) fi.focus(); }catch(e){} }
}
function openFindPane(){
  if (!BOOK) return;
  if (!(SIDE_OPEN && SIDE_TAB === 'find')) openSide('find');
  var fi = $('#findInput'); if (fi){ try{ fi.focus(); fi.select(); }catch(e){} }
}
function toggleDayNight(){
  var dark = (themeFam(S.theme) === 'dark');
  setTheme(dark ? (S.lastLight || 'paper') : (S.lastDark || 'night'));
}
function togglePageMode(){
  setType('mode', S.mode === 'paged' ? 'scroll' : 'paged');
}

/* ---------- 右键菜单 ---------- */
var CTX_SEL = '', CTX_SEL_INFO = null;
function ctxEl(){
  var el = $('#ctxMenu');
  if (!el){ el = document.createElement('div'); el.id = 'ctxMenu'; el.className = 'ctx-menu hidden'; el.setAttribute('role', 'menu'); document.body.appendChild(el); }
  return el;
}
function ctxHide(){
  var el = $('#ctxMenu');
  if (el && !el.classList.contains('hidden')){ el.classList.add('hidden'); el.innerHTML = ''; }
}
function ctxOpen(html, x, y){
  var el = ctxEl();
  el.innerHTML = html; el.classList.remove('hidden');
  el.style.left = '0px'; el.style.top = '0px';
  var w = el.offsetWidth, h = el.offsetHeight, vw = window.innerWidth, vh = window.innerHeight;
  var left = Math.max(6, Math.min(x, vw - w - 6));
  var top = Math.max(6, Math.min(y, vh - h - 6));
  el.style.left = left + 'px'; el.style.top = top + 'px';
}
function ctxIt(act, label, extra, ico, key){
  return '<button type="button" class="ctx-it" role="menuitem" data-act="' + escAttr(act) + '"' + (extra || '') + '>'
    + '<span class="ctx-ico">' + (ico || '') + '</span><span class="ctx-tx">' + escHtml(label) + '</span>'
    + (key ? '<span class="ctx-k">' + escHtml(key) + '</span>' : '') + '</button>';
}
function ctxSep(){ return '<div class="ctx-sep"></div>'; }
function ctxTarget(e){
  var t = e.target; if (!t || !t.closest) return null;
  if (t.closest('#ctxMenu')) return null;
  var row = t.closest('#shList .sh-row');
  if (row){
    var b = row.querySelector('[data-id]');
    return b ? {kind: 'shelf', id: b.getAttribute('data-id')} : null;
  }
  if (MODAL_OPEN()) return null;
  if (t.closest('input, textarea, select, [contenteditable="true"]')) return null;
  if (!BOOK) return null;
  if (t.closest('#reader')){ if (cur.edit !== null) return null; return {kind: 'reader'}; }
  if (t.closest('#sBar')) return {kind: 'bar'};
  return {kind: 'page'};
}
function ctxSBarHTML(){
  if (!SENT) return '';
  var ov = markExact(SENT.ch, SENT.p, SENT.s, SENT.e) || markOverlap(SENT.ch, SENT.p, SENT.s, SENT.e);
  var bmS = bmAtSent();
  var word0 = wordAt(SENT.text, (typeof SENT.off === 'number' ? SENT.off : 0) - SENT.s);
  var h = '<div class="ctx-quote">“' + escHtml(trunc(disp(SENT.text), 44)) + '”</div>';
  h += ctxIt('sbExplain', T('解释这句', 'Explain this sentence'), '', '✦');
  h += ctxIt('mtAsk', T('问导师（历史 / 文学 / 科学）', 'Ask a mentor (History / Literature / Science)'), '', '导');
  var pc = charsInText(SENT.text).slice(0, 3);
  for (var i = 0; i < pc.length; i++){
    h += ctxIt('ctxPerson', T('解释人物：{1}', 'Explain character: {1}', pc[i].name), ' data-name="' + escAttr(pc[i].name) + '"', '人');
  }
  if (word0) h += ctxIt('sbWord', T('问词：{1}', 'Ask a word: {1}', disp(word0)), '', '词');
  h += ctxIt('ctxTts', T('从这句起朗读', 'Read aloud from here'), ' data-where="sent"', '▶');
  h += ctxSep();
  h += '<div class="ctx-row"><span class="ctx-lab">' + T('划线', 'Highlight') + '</span><span class="ctx-dots">'
    + MK_COLORS.map(function(c){
        return '<button type="button" class="mk-dot md-' + c[0] + ((ov && ov.color === c[0]) ? ' on' : '') + '" data-act="mkColor" data-c="' + c[0] + '" title="' + escAttr(LANG === 'en' ? c[2] : c[1]) + '"></button>';
      }).join('')
    + '</span><button type="button" class="ctx-it ctx-inline" data-act="mkNote">' + (ov && ov.note ? T('改想法', 'Edit note') : T('写想法', 'Add note')) + '</button>'
    + (ov ? '<button type="button" class="ctx-it ctx-inline" data-act="mkOff">' + T('取消划线', 'Remove') + '</button>' : '')
    + '</div>';
  h += ctxIt('mkBm', bmS ? T('取消书签', 'Remove bookmark') : T('加书签', 'Bookmark'), '', bmS ? '★' : '☆');
  h += ctxIt('mkCopy', T('复制这句', 'Copy sentence'), '', '⧉');
  var wq = word0 || trunc(SENT.text, 12);
  h += ctxIt('ctxFindWord', T('书内查找「{1}」', 'Find “{1}” in book', trunc(wq, 14)), ' data-w="' + escAttr(wq) + '"', '⌕', 'F');
  h += ctxSep();
  h += ctxIt('aiCfg', T('伴读与 AI 接口设置…', 'Companion &amp; AI settings…'), '', '⚙');
  return h;
}
function ctxPageHTML(){
  var dark = (themeFam(S.theme) === 'dark');
  var bm = bmAtPos();
  var h = ctxIt('bmToggle', bm ? T('取消本页书签', 'Remove page bookmark') : T('加本页书签', 'Bookmark this page'), '', bm ? '★' : '☆', 'B');
  h += ctxIt('side', T('目录', 'Contents'), ' data-tab="toc"', '☰');
  h += ctxSep();
  if (S.mode === 'paged'){
    h += ctxIt('prevPg', T('上一页', 'Previous page'), '', '‹') + ctxIt('nextPg', T('下一页', 'Next page'), '', '›');
  } else {
    h += ctxIt('prevCh', T('上一章', 'Previous chapter'), '', '‹') + ctxIt('nextCh', T('下一章', 'Next chapter'), '', '›');
  }
  h += ctxSep();
  h += ctxIt('ctxTheme', dark ? T('切换为浅色', 'Switch to light') : T('切换为夜间', 'Switch to night'), '', '◐', 'M');
  h += ctxIt('ctxMode', S.mode === 'paged' ? T('改为滚动模式', 'Switch to scrolling') : T('改为翻页模式', 'Switch to paging'), '', '⇅');
  h += ctxIt('toggleType', T('排版面板…', 'Typography…'), '', 'Aa', 'T');
  h += ctxIt('openTtsSet', T('朗读设置…', 'Read-aloud settings…'), '', '⚙');
  h += ctxIt('ctxOpenFind', T('全书查找…', 'Find in book…'), '', '⌕', 'F');
  h += ctxIt('ctxTts', T('从本页开头朗读', 'Read aloud from this page'), ' data-where="page"', '▶');
  h += ctxSep();
  h += ctxIt('mqOpen', T('本章思考题…', 'Questions for this chapter…'), '', '?');
  h += ctxIt('mtReview', T('读后复盘…', 'Book review…'), '', '▤');
  h += ctxSep();
  h += ctxIt('aiCfg', T('伴读与 AI 接口设置…', 'Companion &amp; AI settings…'), '', '⚙');
  return h;
}
function ctxShelfHTML(id){
  var b = null;
  for (var i = 0; i < SHELF_ALL.length; i++) if (SHELF_ALL[i].id === id){ b = SHELF_ALL[i]; break; }
  if (!b) return '';
  var idd = ' data-id="' + escAttr(id) + '"';
  var h = '<div class="ctx-quote">' + escHtml(trunc(String(b.title || T('未命名', 'Untitled')), 32)) + '</div>';
  h += ctxIt('openRec', T('打开', 'Open'), idd, '▸');
  h += ctxIt('shEdit', T('改书名 / 作者', 'Title / author'), idd, '✎');
  h += ctxIt('shAssign', T('归入书架', 'Shelves'), idd, '▤');
  if (SH.cur !== 'all') h += ctxIt('shRemoveFrom', T('移出当前书架', 'Remove from this shelf'), idd, '－');
  h += ctxIt('shBatchToggle', T('批量管理', 'Batch select'), '', '☑');
  h += ctxSep();
  h += ctxIt('delRec', T('删除这本书（仅本机副本）', 'Delete this copy'), idd, '×');
  return h;
}
function ctxSelHTML(sel){
  var stxt = String(sel || '').trim();
  var s = trunc(stxt, 40);
  if (!s) return '';
  var info = CTX_SEL_INFO;
  var h = '<div class="ctx-quote">“' + escHtml(s) + '”</div>';
  if (info && info.segs && info.segs.length){
    var dots = MK_COLORS.map(function(c){
      return '<button type="button" class="mk-dot md-' + c[0] + '" data-act="ctxSelColor" data-c="' + c[0] + '" title="' + escAttr(T('划线 · {1}', 'Highlight · {1}', mkColorLabel(c[0]))) + '" aria-label="' + escAttr(mkColorLabel(c[0])) + '"></button>';
    }).join('');
    h += '<div class="ctx-row"><span class="ctx-lab">' + T('划线', 'Highlight') + '</span><span class="ctx-dots">' + dots + '</span>'
      + '<button type="button" class="ctx-it ctx-inline" data-act="ctxSelNote">' + (info.single ? T('写想法', 'Add note') : T('整段写想法', 'Add note')) + '</button></div>';
  }
  h += ctxIt('ctxSelTts', T('从选中的地方朗读', 'Read aloud from here'), '', '▶');
  h += ctxIt('ctxCopySel', T('复制选中的文字', 'Copy selection'), '', '⧉');
  h += ctxIt('ctxAskWord', T('问伴读这段文字', 'Ask about this passage'), ' data-w="' + escAttr(trunc(stxt, 24)) + '"', '✦');
  h += ctxIt('ctxAskMentor', T('用导师读这段文字', 'Read this passage with a mentor'), '', '导');
  h += ctxIt('ctxRound', T('导师圆桌（就这段头脑风暴）', 'Mentor roundtable (brainstorm this passage)'), '', '⚖');
  h += ctxIt('ctxFindWord', T('书内查找', 'Find in book'), ' data-w="' + escAttr(trunc(stxt, 40)) + '"', '⌕', 'F');
  if (stxt.length <= 16 && stxt.indexOf('\n') < 0 && !/\s{2,}/.test(stxt)) h += ctxIt('ctxMarkName', T('标为人名 / 别名', 'Mark as character name'), ' data-w="' + escAttr(stxt) + '"', '人');
  var sbcx = charOfSelection(stxt);
  if (sbcx){
    h += ctxIt('ctxChar', T('看人物卡：{1}', 'Character card: {1}', sbcx.name), ' data-cid="' + escAttr(sbcx.id) + '"', '人');
    h += ctxIt('ctxBio', T('写 / 看人物小传：{1}', 'Portrait: {1}', sbcx.name), ' data-cid="' + escAttr(sbcx.id) + '"', '✦');
  }
  return h;
}
function onCtxMenu(e){
  var t = e.target;
  if (t && t.closest && t.closest('#ctxMenu')) return;
  var tgt = ctxTarget(e);
  if (!tgt) return;
  e.preventDefault();
  hidePop(); closeDrops(); hideSelBar();
  CTX_SEL = ''; CTX_SEL_INFO = null;
  if (tgt.kind === 'shelf'){
    var hsh = ctxShelfHTML(tgt.id);
    if (hsh){ ctxOpen(hsh, e.clientX, e.clientY); }
    return;
  }
  if (tgt.kind === 'bar'){
    if (SENT) ctxOpen(ctxSBarHTML(), e.clientX, e.clientY);
    return;
  }
  if (tgt.kind === 'reader'){
    var sel = '';
    try{ sel = String(window.getSelection() || '').trim(); }catch(err){}
    if (sel){
      CTX_SEL = sel; CTX_SEL_INFO = selInfo();
      ctxOpen(ctxSelHTML(sel), e.clientX, e.clientY);
      return;
    }
    var po = paraAndOffsetAt(e.clientX, e.clientY);
    if (po){
      var lines = String(BOOK.chapters[cur.ch].text || '').split('\n');
      var text = lines[po.p] || '';
      var sn = sentenceAt(text, po.off);
      if (sn){
        openSentenceRange(cur.ch, po.p, sn.s, sn.e, sn.text, po.off);
        ctxOpen(ctxSBarHTML(), e.clientX, e.clientY);
        return;
      }
    }
  }
  ctxOpen(ctxPageHTML(), e.clientX, e.clientY);
}

/* ---------- 0.14 离线伴读（Windows 版半内置：运行组件随软件，模型在软件里一键下载） ---------- */
var LX_MODELS = {
  strong: { name: 'Qwen3.5-2B', quant: 'Q4_K_M', size: '1.28 GB', bytes: 1280835840,
            note: ['更强档：解释、人物卡、脉络与预读更稳，默认不思考；内存 4 GB 起', 'Stronger tier: steadier explanations, character cards, threads and pre-reads; non-thinking by default; 4 GB RAM+'] },
  main: { name: 'Qwen2.5-1.5B-Instruct', quant: 'Q4_K_M', size: '0.99 GB', bytes: 986048768,
          note: ['主力档：问词、解释句子、人物卡、轻度预读；内存 3 GB 起', 'Main pick: words, explain, character cards, light pre-read; 3 GB RAM+'] },
  small: { name: 'Qwen3-0.6B', quant: 'Q4_K_M', size: '0.40 GB', bytes: 396705472,
           note: ['最小档：只够问词、短句解释（已自动关掉思考）', 'Smallest: short words and sentences only (thinking turned off)'] }
};
var LX = { inited: false, bound: false, booted: false, sent: false, managed: false, info: null, ready: false, running: '', url: '', model: '', active: 'main',
           dl: null, dlKey: '', startingKey: '', waiters: [], lastErr: '' };
function lxBridge(){
  try{ var w = window.chrome && window.chrome.webview; if (w && w.__elVoice && !w.__elLlama) return false; return !!(w && w.postMessage && w.addEventListener); }catch(e){ return false; }
}
function lxSend(act, extra){
  if (!lxBridge()) return false;
  var o = { el: 'llama', act: act };
  if (extra) for (var k in extra) o[k] = extra[k];
  try{ window.chrome.webview.postMessage(JSON.stringify(o)); return true; }catch(e){ return false; }
}
function lxInit(){
  if (LX.inited && LX.bound) return;
  if (!LX.inited){
    LX.inited = true;
    try{ LX.managed = (localStorage.getItem('EL_LLAMA_MANAGED') === '1'); }catch(e){ LX.managed = false; }
  }
  if (!lxBridge()) return;
  LX.bound = true;
  try{
    window.chrome.webview.addEventListener('message', function(ev){
      var d = ev && ev.data;
      if (typeof d === 'string'){ try{ d = JSON.parse(d); }catch(e){ return; } }
      if (d && d.el === 'llama') lxOnMsg(d);
    });
  }catch(e){}
}
function lxManagedSet(on){
  LX.managed = !!on;
  try{ if (on) localStorage.setItem('EL_LLAMA_MANAGED', '1'); else localStorage.removeItem('EL_LLAMA_MANAGED'); }catch(e){}
}
function lxBoot(){
  if (LX.booted) return;
  LX.booted = true;
  var tries = 0;
  var go = function(){
    lxInit();
    if (lxBridge()){
      if (LX.sent) return;
      LX.sent = true;
      try{ lxSend('status'); }catch(e){}
      if (LX.managed) lxSend('use', {});
      return;
    }
    tries += 1;
    if (tries < 160) setTimeout(go, 250);   /* 安卓壳在页面加载完后才注入影子桥，等它出现再接 */
  };
  go();
}
function lxFlushWaiters(ok, err){
  var ws = LX.waiters; LX.waiters = [];
  for (var i = 0; i < ws.length; i++){ try{ ws[i](ok, err || ''); }catch(e){} }
}
function lxOnMsg(d){
  var act = String(d.act || '');
  if (act === 'status'){
    LX.info = d;
    LX.active = d.active || LX.active || 'main';
    LX.dlKey = d.dl || '';
    if (d.dl_info){ LX.dl = d.dl_info; } else if (!d.dl){ LX.dl = null; }
    if (d.running && d.key && LX.info && LX.info.presets && LX.info.presets[d.key]) LX.info.presets[d.key].downloaded = true;
    if (d.running && d.url){ LX.ready = true; LX.running = d.key || ''; LX.url = d.url; LX.model = d.model || ''; if (LX.managed) lxApplyAI(); }
    else { LX.ready = false; LX.running = ''; }
    lxRefreshUI();
  } else if (act === 'starting'){
    LX.startingKey = d.key || ''; LX.dl = null; LX.dlKey = '';
    lxRefreshUI();
  } else if (act === 'downloaded'){
    LX.dl = null; LX.dlKey = ''; lxRefreshUI();
  } else if (act === 'progress'){
    if (d.done){
      LX.dl = null;
    } else {
      LX.dl = { key: d.key, phase: d.phase || 'download', got: d.got || 0, total: d.total || 0, pct: d.pct || 0, speed: d.speed || 0 };
      LX.dlKey = d.key || '';
    }
    lxRefreshUI();
  } else if (act === 'cancelled'){
    LX.dl = null; LX.dlKey = ''; lxRefreshUI();
    toast(T('已取消下载，已经下好的部分会保留，下次接着下。', 'Download cancelled; the part already fetched is kept for next time.'), 2800);
    lxFlushWaiters(false, 'cancelled');
  } else if (act === 'ready'){
    LX.ready = true; LX.startingKey = ''; LX.dl = null; LX.dlKey = '';
    LX.running = d.key || ''; if (d.key) LX.active = d.key;
    LX.url = d.url || ''; LX.model = d.model || '';
    if (LX.info && LX.info.presets && d.key && LX.info.presets[d.key]) LX.info.presets[d.key].downloaded = true;
    lxManagedSet(true);
    lxApplyAI();
    lxRefreshUI();
    lxFlushWaiters(true, '');
  } else if (act === 'stopped'){
    LX.ready = false; LX.running = ''; LX.startingKey = ''; lxRefreshUI();
  } else if (act === 'error'){
    LX.startingKey = ''; LX.dl = null; LX.dlKey = '';
    lxRefreshUI();
    var msg = String(d.msg || T('出错了', 'Something went wrong'));
    LX.lastErr = msg;
    toast(T('离线伴读：{1}', 'Offline companion: {1}', msg), 4200);
    lxFlushWaiters(false, msg);
  }
}
function lxApplyAI(){
  if (!LX.managed || !LX.url || !LX.model) return;
  if (AI.url === LX.url && AI.model === LX.model && !AI.key) return;
  aiSave({ url: LX.url, model: LX.model, key: '' });
  var u = $('#aiUrl'), m = $('#aiModel'), k = $('#aiKey');
  if (u) u.value = LX.url;
  if (m) m.value = LX.model;
  if (k) k.value = '';
  try{ if (SIDE_OPEN && SIDE_TAB === 'bandu') renderBandu(); }catch(e){}
}
function lxEnsure(cb){
  if (!(lxBridge() && LX.managed)){ cb(true, ''); return; }
  if (LX.ready && LX.url && LX.model){ lxApplyAI(); cb(true, ''); return; }
  var done = false;
  var my = function(ok, err){ if (done) return; done = true; cb(ok, err || ''); };
  LX.waiters.push(my);
  if (LX.waiters.length === 1){
    lxSend('use', {});
    setTimeout(function(){ lxFlushWaiters(false, T('本机模型启动超时', 'local model start timed out')); }, 160000);
  }
}
function lxIsSmallModel(){
  var m = String((AI && AI.model) || '');
  return m === 'emendleaf-small' || /Qwen3-0\.6B/i.test(m);
}
function lxPatchPayload(payload){
  try{
    if (payload && lxIsSmallModel()){
      var ms = payload.messages || [];
      for (var i = ms.length - 1; i >= 0; i--){
        if (ms[i] && ms[i].role === 'user'){ ms[i].content = String(ms[i].content || '') + '\n/no_think'; break; }
      }
    }
  }catch(e){}
  try{
    // 本机小模型（手机上尤其明显）：默认不重复惩罚时会卡在同一个 JSON 片段里绕圈，直到超长被截断
    if (payload && lxBridge() && LX.ready){
      if (payload.repeat_penalty == null) payload.repeat_penalty = 1.12;
      if (payload.repeat_last_n == null) payload.repeat_last_n = 512;
    }
  }catch(e){}
  return payload;
}
function lxFmtBytes(b){
  b = Number(b) || 0;
  if (b >= 1e9) return (b / 1e9).toFixed(2) + ' GB';
  if (b >= 1e6) return (b / 1e6).toFixed(1) + ' MB';
  return Math.round(b / 1e3) + ' KB';
}
function lxInnerHTML(){
  if (!lxBridge()) return '';
  var info = LX.info || {};
  var h = '';
  ['strong', 'main', 'small'].forEach(function(k){
    var m = LX_MODELS[k], st = (info.presets && info.presets[k]) || {};
    var busy = LX.dl && LX.dl.key === k && (!LX.dl.phase || LX.dl.phase === 'download');
    var starting = !LX.dl && LX.startingKey === k;
    var running = LX.ready && LX.running === k;
    var done = !!st.downloaded;
    var badge = running ? '<span class="lx-badge on">' + T('使用中', 'In use') + '</span>'
      : (busy || starting) ? '<span class="lx-badge">' + T('处理中…', 'Working…') + '</span>'
      : done ? '<span class="lx-badge">' + T('已下载', 'Downloaded') + '</span>'
      : (st.part > 0 ? '<span class="lx-badge">' + T('已下 {1}%', 'part {1}%', Math.floor(100 * st.part / m.bytes)) + '</span>' : '');
    var btn = '';
    if (busy){
      btn = '<button type="button" class="btn small" data-act="lxCancel">' + T('取消', 'Cancel') + '</button>';
    } else if (running){
      btn = '<button type="button" class="btn small" data-act="lxStop">' + T('停用', 'Stop') + '</button>';
    } else if (done){
      btn = '<button type="button" class="btn small primary" data-act="lxUse" data-k="' + k + '"' + (starting ? ' disabled' : '') + '>' + T('使用这一档', 'Use this') + '</button>';
    } else {
      btn = '<button type="button" class="btn small primary" data-act="lxUse" data-k="' + k + '"' + (starting ? ' disabled' : '') + '>' + T('下载并使用（{1}）', 'Download &amp; use ({1})', m.size) + '</button>';
    }
    h += '<div class="lx-row"><div class="lx-main"><div class="lx-head"><b>' + escHtml(m.name) + '</b><span class="ai-msize">' + escHtml(m.quant + ' · ' + m.size) + '</span>' + badge + '</div>'
      + '<div class="ai-mnote">' + escHtml(LANG === 'en' ? m.note[1] : m.note[0]) + '</div></div><div class="lx-btns">' + btn + '</div></div>';
  });
  if (LX.dl && LX.dl.phase === 'download'){
    var d = LX.dl, pct = Math.max(0, Math.min(100, Number(d.pct) || 0));
    var nm = (LX_MODELS[d.key] || {}).name || d.key;
    var spd = d.speed > 0 ? (' · ' + (d.speed / 1048576).toFixed(2) + ' MB/s') : '';
    h += '<div class="lx-prog"><div class="lx-bar"><i style="width:' + pct.toFixed(1) + '%"></i></div><div class="lx-pinfo">'
      + T('正在下载 {1} · {2} / {3}（{4}%）{5}', 'Downloading {1} · {2} / {3} ({4}%){5}', escHtml(nm), lxFmtBytes(d.got), lxFmtBytes(d.total), pct.toFixed(0), spd)
      + '</div></div>';
  } else if (LX.dl && LX.dl.phase === 'verify'){
    h += '<div class="lx-prog"><div class="lx-pinfo">' + T('正在校验下载的文件…', 'Verifying the downloaded file…') + '</div></div>';
  } else if (LX.startingKey){
    h += '<div class="lx-prog"><div class="lx-pinfo">' + T('正在启动本机模型（第一次加载可能要十几秒）…', 'Starting the local model (first load may take a few seconds)…') + '</div></div>';
  }
  if (LX.ready && LX.url){
    h += '<div class="lx-ok">' + T('已就绪：接口 <code>{1}</code> · 模型 <code>{2}</code> · 不填 key，内容不出这台设备。', 'Ready: endpoint <code>{1}</code> · model <code>{2}</code> · no key, nothing leaves this device.', escHtml(LX.url), escHtml(LX.model)) + '</div>';
  }
  return h;
}
function lxRefreshUI(){
  var box = document.getElementById('lxInner');
  if (box) box.innerHTML = lxInnerHTML();
  var sub = document.getElementById('lxHomeSub');
  if (sub) sub.textContent = lxHomeSub();
}
function lxHomeSub(){
  try{
    if (LX.ready && LX.running){
      var nm = (LX_MODELS[LX.running] || {}).name || LX.model || '';
      return T('使用中 · {1}', 'In use · {1}', nm);
    }
    var info = LX.info || {};
    for (var k in LX_MODELS){
      var st = (info.presets && info.presets[k]) || {};
      if (st.downloaded) return T('已下载 · 点一下使用或换档', 'Downloaded · tap to use or switch');
    }
  }catch(e){}
  return T('在软件里一键下载 · 0.40–1.28 GB', 'One-click download in the app · 0.40–1.28 GB');
}
function lxModalOpen(){
  if (!lxBridge()){ aiConfigModal(false); return; }
  openModal(T('离线模型 · 下载与使用（可选）', 'Offline model · download & use (optional)'), lxBuiltinBlockHTML());
  lxSend('status');
}
function lxUsePreset(k){
  if (!lxBridge()) return;
  if (!LX_MODELS[k]) k = 'main';
  var info = LX.info || {};
  var st = (info.presets && info.presets[k]) || {};
  LX.active = k;
  LX.lastErr = '';
  if (st.downloaded){
    LX.startingKey = k;
    lxRefreshUI();
    lxSend('use', { key: k });
  } else {
    var part = Number(st.part) || 0, tot = LX_MODELS[k].bytes;
    LX.startingKey = '';
    LX.dl = { key: k, phase: 'download', got: part, total: tot, pct: tot ? (100 * part / tot) : 0, speed: 0 };
    LX.dlKey = k;
    lxRefreshUI();
    lxSend('download', { key: k });
  }
}
function lxStop(){
  LX.ready = false; LX.running = ''; LX.startingKey = '';
  lxSend('stop');
  lxRefreshUI();
}
function lxCancel(){ lxSend('cancel'); }
function lxBuiltinBlockHTML(){
  lxInit();
  if (!lxBridge()){
    return '<p class="muted" style="margin:6px 0 8px">' + T('想更省事？Windows 桌面版（EXE）与安卓版可以在软件里一键下载离线伴读模型，不用另装 Ollama；网页版请用下面的方式。', 'Want it easier? The Windows desktop and Android builds can download an offline companion model inside the app — no Ollama needed; on the web build use the way below.') + '</p>';
  }
  return '<div class="ai-local lx-box" id="lxBox">'
    + '<div class="ai-free-h">' + T('离线伴读 · 在软件里一键下载（Windows 版 / 安卓版）', 'Offline companion · one-click download in the app (Windows / Android builds)') + '</div>'
    + '<p class="ai-free-lead">' + T('安装包<b>不含模型</b>；Windows 版与安卓版自带运行组件（llama.cpp）。点「下载并使用」把模型下到这台设备（从 hf-mirror 下载，三档约 1.28 GB / 0.99 GB / 0.40 GB，选一档即可），不用另装 Ollama、不填 key；下完会自动启动并接好，书里的内容只在本机 127.0.0.1 处理，不出这台设备。', 'The installer <b>does not include the model</b>; the Windows and Android builds ship the runner (llama.cpp). Press “Download &amp; use” to fetch a model to this device (from hf-mirror; three tiers, about 1.28 GB / 0.99 GB / 0.40 GB — pick one) — no Ollama, no key. It starts and connects itself, and book text is processed on 127.0.0.1 only, never leaving this device.') + '</p>'
    + '<div id="lxInner">' + lxInnerHTML() + '</div>'
    + '<p class="muted ai-free-foot">' + T('模型只下一次，保存在本机 Emendleaf 数据目录的 models 文件夹（安卓版在应用私有目录）；不需要时可直接删掉该文件。小模型输出可能有错误、遗漏或误读，请以原文为准；许可以各自模型仓库为准。', 'The model downloads once and stays in the models folder of Emendleaf’s data directory (app-private storage on Android); delete that file to reclaim the space. Small-model output may be wrong, incomplete or misleading — trust the text itself. Licences follow each model repo.') + '</p>'
    + '</div>';
}

/* ---------- 本机模型（Ollama / LM Studio）设置 ---------- */
var AI_LOCAL = [
  { name: 'Ollama', url: 'http://127.0.0.1:11434/v1' },
  { name: 'LM Studio', url: 'http://127.0.0.1:1234/v1' }
];
var AI_MODELS = [
  { name: 'Qwen2.5-1.5B-Instruct（主力档）', quant: 'Q4_K_M', size: '0.99 GB', need: ['内存 3 GB 起', '3 GB RAM+'],
    note: ['伴读主力：问词、解释、人物卡、轻度预读（bartowski 仓库）', 'main pick: words, explain, character cards, light pre-read (bartowski repo)'], cmd: 'ollama run hf.co/bartowski/Qwen2.5-1.5B-Instruct-GGUF:Q4_K_M' },
  { name: 'Gemma-3-1B QAT（全能档）', quant: 'Q4_0', size: '0.72 GB', need: ['内存 2–3 GB', '2–3 GB RAM'],
    note: ['无思考模式，格式较稳；中文一般（lmstudio-community 仓库）', 'no thinking, steadier format; average Chinese (lmstudio-community repo)'], cmd: '' },
  { name: 'Qwen3-0.6B（最小档）', quant: 'Q4_K_M', size: '0.40 GB', need: ['内存 2 GB', '2 GB RAM'],
    note: ['最轻，只够短词短句；调用时关思考（unsloth 仓库）', 'lightest; short words only; thinking off (unsloth repo)'], cmd: 'ollama run hf.co/unsloth/Qwen3-0.6B-GGUF:Q4_K_M' }
];
function aiLocalBlockHTML(){
  var rows = AI_MODELS.map(function(m){
    var sub = (LANG === 'en' ? m.need[1] : m.need[0]) + ' · ' + (LANG === 'en' ? m.note[1] : m.note[0]);
    return '<div class="ai-mrow"><div class="ai-mhead"><b>' + escHtml(m.name) + '</b><span class="ai-msize">' + escHtml(m.quant + ' · ' + m.size) + '</span></div>'
      + '<div class="ai-mnote">' + escHtml(sub) + '</div>'
      + (m.cmd
        ? '<div class="ai-mcmd"><code>' + escHtml(m.cmd) + '</code><button type="button" class="btn small" data-act="aiCopyCmd" data-cmd="' + escAttr(m.cmd) + '">' + T('复制', 'Copy') + '</button></div>'
        : '<div class="ai-mcmd"><span class="muted">' + T('在 LM Studio 里搜同名模型下载（选 Q4_0）', 'Search this name in LM Studio (pick Q4_0)') + '</span></div>')
      + '</div>';
  }).join('');
  return '<div class="ai-local" id="aiLocalBox">'
    + '<div class="ai-free-h">' + T('或者手动连接本机模型（Ollama / LM Studio）', 'Or connect a local model yourself (Ollama / LM Studio)') + '</div>'
    + '<p class="ai-free-lead">' + T('也可以自己装 <b>Ollama</b> 或 <b>LM Studio</b> 并下载下面任一模型；这里只负责连上它。本机地址不需要密钥，书里的内容不出这台设备。', 'You can also install <b>Ollama</b> or <b>LM Studio</b> yourself and download one of the models below; this page only connects to it. A local address needs no key, and your book text never leaves this device.') + '</p>'
    + '<div class="ai-local-row">'
    + AI_LOCAL.map(function(l, i){ return '<button type="button" class="btn small" data-act="aiLocal" data-i="' + i + '">' + T('填入 {1} 地址', 'Fill {1} URL', l.name) + '</button>'; }).join('')
    + '<button type="button" class="btn small primary" data-act="aiProbe">' + T('探测本机模型', 'Detect local models') + '</button>'
    + '</div>'
    + '<div id="aiProbeOut" class="ai-probe"></div>'
    + '<div class="ai-models">' + rows + '</div>'
    + '<p class="muted ai-free-foot">' + T('许可以各自仓库为准（Qwen 系列为 Apache-2.0，Gemma 遵循 Google Gemma Terms）；用 Ollama 命令要先装好 Ollama。连不上多半是服务没开，或没允许跨域：Ollama 启动前设 <code>OLLAMA_ORIGINS=*</code>，LM Studio 在 Server 里打开 CORS。', 'Licences follow each model repo (Qwen series: Apache-2.0; Gemma: Google Gemma Terms); the Ollama commands need Ollama installed first. If it cannot connect, the server is probably off or CORS is blocked: set <code>OLLAMA_ORIGINS=*</code> before starting Ollama, or turn on CORS in LM Studio’s Server tab.') + '</p>'
    + '</div>';
}
function aiFillLocal(i){
  var l = AI_LOCAL[i]; if (!l) return;
  var u = $('#aiUrl'), m = $('#aiModel');
  if (u) u.value = l.url;
  var po = $('#aiProbeOut');
  if (po) po.innerHTML = '<span class="muted">' + T('地址已填入。再点「探测本机模型」，从列表里点一个模型。', 'URL filled. Now press “Detect local models” and click a model from the list.') + '</span>';
  if (m && !m.value) try{ m.focus(); }catch(e){}
}
function aiBaseUrl(u){
  u = String(u || '').trim().replace(/\/+$/, '');
  u = u.replace(/\/chat\/completions$/i, '');
  return u;
}
function aiProbeFetch(url, key, cb){
  var done = false, ctl = null, to = null;
  var opt = { method: 'GET', headers: {} };
  if (key) opt.headers['Authorization'] = 'Bearer ' + key;
  function fin(err, list){ if (done) return; done = true; if (to) clearTimeout(to); cb(err, list); }
  to = setTimeout(function(){ try{ if (ctl) ctl.abort(); }catch(e){} fin(new Error('timeout')); }, 6000);
  try{ if (window.AbortController){ ctl = new AbortController(); opt.signal = ctl.signal; } }catch(e){}
  fetch(url, opt).then(function(r){
    return r.text().then(function(body){
      if (!r.ok){ var e = new Error('HTTP ' + r.status); throw e; }
      var j = null; try{ j = JSON.parse(body); }catch(e2){ var e3 = new Error('bad json'); throw e3; }
      var arr = (j && (j.data || j.models || j)) || [];
      var ids = [];
      if (Array.isArray(arr)) arr.forEach(function(x){ var id = x && (x.id || x.name || x.model); if (id) ids.push(String(id)); });
      fin(null, ids);
    });
  }).catch(function(err){ fin(err); });
}
function aiProbeRun(){
  var u = $('#aiUrl') ? $('#aiUrl').value.trim() : '';
  var k = $('#aiKey') ? $('#aiKey').value.trim() : '';
  var out = $('#aiProbeOut'); if (!out) return;
  if (!u){ out.innerHTML = '<div class="bd-err">' + T('先填接口地址（或点上面的 Ollama / LM Studio 按钮）。', 'Fill in a URL first (or press Ollama / LM Studio above).') + '</div>'; return; }
  if (!aiValidUrl(u)){ out.innerHTML = '<div class="bd-err">' + T('地址要以 https:// 开头；本机 127.0.0.1 / localhost 可用 http://。', 'URL must start with https:// (http:// only for 127.0.0.1 / localhost).') + '</div>'; return; }
  out.innerHTML = '<span class="muted">' + T('正在探测 {1} …', 'Probing {1} …', aiHost(u)) + '</span>';
  var base = aiBaseUrl(u);
  var probeUrl = /\/models$/i.test(base) ? base : (base + '/models');
  aiProbeFetch(probeUrl, k, function(err, ids){
    var o = $('#aiProbeOut'); if (!o) return;
    if (err){
      o.innerHTML = '<div class="bd-err">' + T('连不上（{1}）：确认本机服务已启动、端口和地址一致；网页 / 桌面壳还需要服务端允许跨域（Ollama 启动前设 OLLAMA_ORIGINS=*；LM Studio 在 Server 里打开 CORS）。', 'Could not reach it ({1}): check the service is running and the port matches; browser / desktop shells also need CORS allowed by the server (set OLLAMA_ORIGINS=* before starting Ollama; turn on CORS in LM Studio’s Server tab).', String((err && err.message) || err)) + '</div>';
      return;
    }
    if (!ids.length){
      o.innerHTML = '<div class="bd-err">' + T('接口通了，但没有列出模型：先用 Ollama / LM Studio 下载一个模型，或手动填模型名。', 'Reached the endpoint but no models were listed: download one with Ollama / LM Studio, or type the model name.') + '</div>';
      return;
    }
    var cur = $('#aiModel') ? $('#aiModel').value.trim() : '';
    o.innerHTML = '<div class="muted" style="margin-bottom:4px">' + T('点一下填进「模型名」：', 'Click one to fill “Model”:') + '</div><div class="ai-probe-list">'
      + ids.slice(0, 30).map(function(id){ return '<button type="button" class="ai-chip ai-probe-chip' + (id === cur ? ' on' : '') + '" data-act="aiPickModel" data-m="' + escAttr(id) + '">' + escHtml(id) + '</button>'; }).join('')
      + '</div>';
  });
}

/* ---------- 0.13 初始化 ---------- */
function ctxInit(){
  document.addEventListener('contextmenu', function(e){
    try{ onCtxMenu(e); }catch(err){}
  });
  window.addEventListener('blur', function(){ try{ ctxHide(); hideSelBar(); }catch(e){} });
  window.addEventListener('resize', function(){ try{ ctxHide(); hideSelBar(); }catch(e){} });
  document.addEventListener('scroll', function(){ try{ ctxHide(); }catch(e){} }, true);
}


/* ================= 0.18–0.20 导师团（可选 · 自备接口或本机模型） =================
   三位学科视角的现代导师（历史 / 文学 / 科学）+ 自定义导师：不是名人扮演，也不替代读原文。
   0.18 单导师问句：离线检索原句 → 导师作答（流式）→ 引用可点回原文 → 本机按书+章+句存档；
   0.19 导师圆桌：三位导师独立作答 → 可选互评一轮 → 领读员归纳（共识 / 分歧 / 值得回读 / 留给读者）；
   0.20 整书引领：章节思考题、读后复盘、苏格拉底式追问，与预读包和人物脉络打通。
   只有读者点了按钮才联网；每次只发所选句段、离线检索出的少量原句、已有预读与问题，
   不发全书、不带设备标识。所有回答均为 AI 生成，可能有错误、遗漏或误读，请以原书为准。 */
var MENTORS = [
  { id: 'hist', nm: ['历史导师', 'History mentor'], ico: '史', short: ['时代 · 制度 · 礼俗', 'era · institutions · customs'],
    focus: ['把句子放回它所在的时代、制度、礼俗与器物里看：这个身份、官职、称谓、礼数、地理在当时意味着什么，哪些是想当然的现代眼光，哪些是书中设定。',
      'Read the sentence in its own era, institutions, customs and material world: what this status, office, address, courtesy or place meant then, and which modern assumptions would mislead us.'],
    qs: [
      ['这句提到的身份、官职或礼数，在当时实际意味着什么？', 'What did the status, office or courtesy mentioned here actually mean then?'],
      ['这件事放在当时的社会与制度里看，反常在哪里、寻常在哪里？', 'Seen in the institutions and society of the time, what is unusual here and what is ordinary?'],
      ['作者写这个细节，可能是在提醒当时的读者什么？', 'What might this detail have reminded contemporary readers of?'],
      ['这里有没有以今律古、容易被现代读者误解的地方？', 'Is there anything here a modern reader might misread by present-day assumptions?']
    ] },
  { id: 'lit', nm: ['文学导师', 'Literature mentor'], ico: '文', short: ['叙述 · 意象 · 结构', 'voice · imagery · form'],
    focus: ['看这句话是怎么写的：叙述视角、语气、节奏、意象、修辞和结构位置——作者为什么用这个说法而不是别的说法，它在全章、全书里起了什么作用。',
      'See how the sentence is written: point of view, tone, rhythm, imagery, rhetoric and structural place — why this wording rather than another, and what it does in the chapter and the whole book.'],
    qs: [
      ['这句话为什么用这样的叙述视角和语气？换成别的写法会差在哪？', 'Why this point of view and tone? What would another wording lose?'],
      ['句中的意象、比喻或反复出现的词，前后可能怎样呼应？', 'How might the image, metaphor or recurring word echo earlier or later?'],
      ['这一句在全章结构里起什么作用：铺垫、转折还是收束？', 'What does this sentence do in the chapter’s structure: set up, turn or close?'],
      ['说话人的语气里有没有言外之意或反讽？从哪里看出来？', 'Is there an undertone or irony in the tone? What shows it?']
    ] },
  { id: 'sci', nm: ['科学导师', 'Science mentor'], ico: '科', short: ['事实 · 因果 · 证据', 'facts · causes · evidence'],
    focus: ['做事实与逻辑核查：句中的自然现象、器物、技术、数目、因果推断是否站得住，哪些属于书中设定或时代局限，哪些与今天的常识相符或相悖，证据够不够。',
      'Check facts and reasoning: the natural phenomena, objects, technology, numbers and causal claims in the sentence — what is fiction or period limitation, what agrees or conflicts with today’s knowledge, and whether the evidence suffices.'],
    qs: [
      ['这句话里的现象、器物或数目，按今天的知识还要补什么解释？', 'What would today’s knowledge add about the phenomenon, object or figure here?'],
      ['这里的因果推断成立吗？证据够不够，有没有别的可能？', 'Does the causal claim hold? Is evidence enough, and what else could explain it?'],
      ['哪些是当时的认识局限或小说设定，不能当成现实？', 'Which parts are period limits or fiction, not present-day fact?'],
      ['如果书里写的是真的，按常识会带来什么后果或疑问？', 'If what is written were true, what would follow or be questionable?']
    ] }
];
var MT_CUSTOM_LS = 'emendleaf_mentors_v1';
var MT_CUSTOM = null;
var MT = { ask: null, lastMid: 'hist' };
var MT_RT = null;
var MT_QUIZ = null;
var MT_BOOKR = null;
var MT_SOC = null;
var MT_REC = { book: '', list: [], loading: false, loaded: false, promise: null };
var MT_EV_CACHE = { key: '', ev: null };

function mtCustomLoad(){
  if (MT_CUSTOM) return MT_CUSTOM;
  MT_CUSTOM = [];
  try{
    var raw = localStorage.getItem(MT_CUSTOM_LS);
    var arr = raw ? JSON.parse(raw) : [];
    if (Array.isArray(arr)){
      arr.forEach(function(x){
        if (!x || !x.id || !x.name) return;
        var nm = String(x.name).slice(0, 24), fc = String(x.focus || '').slice(0, 200);
        MT_CUSTOM.push({ id: String(x.id), nm: [nm, nm], ico: nm.slice(0, 1) || '导', custom: true,
          focus: [fc || '按你给定的侧重点陪读。', fc || 'Follows the focus you set.'],
          qs: [
            ['从你设定的「{1}」角度看，这一句最该注意什么？', 'From your angle (“{1}”), what matters most in this sentence?', nm],
            ['这里有没有容易被忽略、但按你的侧重点很关键的细节？', 'What key detail might be missed from your angle?'],
            ['如果换一个角度看这句，你的看法会怎么不同？', 'How would another angle see this differently?'],
            ['你会给读到这里的人一个什么问题或提醒？', 'What question or reminder would you leave the reader here?']
          ] });
      });
    }
  }catch(e){ MT_CUSTOM = []; }
  return MT_CUSTOM;
}
function mtCustomSaveLS(){
  try{ localStorage.setItem(MT_CUSTOM_LS, JSON.stringify((MT_CUSTOM || []).map(function(x){ return {id: x.id, name: x.nm[0], focus: x.focus[0]}; }))); }catch(e){}
}
function mtAllMentors(){ return MENTORS.concat(mtCustomLoad()); }
function mtMentor(id){
  var all = mtAllMentors();
  for (var i = 0; i < all.length; i++) if (all[i].id === id) return all[i];
  return MENTORS[0];
}
function mtMentorName(id){ var m = mtMentor(id); return m.custom ? m.nm[0] : T(m.nm[0], m.nm[1]); }
function mtMentorIco(id){ var m = mtMentor(id); return m.ico || (m.custom ? m.nm[0].slice(0, 1) : '导'); }
function mtMentorShort(id){ var m = mtMentor(id); return m.custom ? T('自定义', 'custom') : T(m.short[0], m.short[1]); }
function mtFocusText(id){ var m = mtMentor(id); return m.custom ? m.focus[0] : T(m.focus[0], m.focus[1]); }
function mtStarters(id){
  var m = mtMentor(id), out = [];
  (m.qs || []).forEach(function(p){
    if (!p) return;
    out.push([T(String(p[0] || '').split('{1}').join(m.nm[0]), String(p[1] || '').split('{1}').join(m.nm[0]))]);
  });
  return out;
}
function mtInit(){ mtCustomLoad(); }
function mtReset(){
  MT_EV_CACHE = { key: '', ev: null };
  MT.ask = null; MT.lastMid = 'hist';
  MT_RT = null; MT_QUIZ = null; MT_BOOKR = null; MT_SOC = null;
  MT_REC = { book: '', list: [], loading: false, loaded: false, promise: null };
}

/* ---------- 上下文：所选句 / 段落 ---------- */
function mtSentFromSel(info){
  if (!info || !info.segs || !info.segs.length) return null;
  var sg = info.segs[0];
  var full = String(info.text || sg.text || '');
  return { ch: info.ch, p: sg.p, s: sg.s, e: sg.e, text: full, segs: info.segs, single: !!info.single };
}
function mtCurSent(prefer){
  if (prefer && typeof prefer.text === 'string') return prefer;
  if (typeof SENT !== 'undefined' && SENT && SENT.text) return SENT;
  return null;
}
function mtSentKey(s){
  var g = (typeof s.ch === 'number' ? s.ch : 0) + ':' + (s.p || 0) + ':' + (s.s || 0) + ':' + (s.e || 0);
  return g;
}
function mtChTitle(ch){ return (BOOK && BOOK.chapters && BOOK.chapters[ch] && BOOK.chapters[ch].title) || ''; }
function mtFindQuoteCh(quote, prefer){
  if (!BOOK || !quote) return (typeof prefer === 'number' ? prefer : cur.ch);
  var q = String(quote).replace(/^[\s“”"‘’'「」『』]+|[\s“”"‘’'「」『』]+$/g, '');
  if (q.length < 4) return (typeof prefer === 'number' ? prefer : cur.ch);
  var probe = q.slice(0, Math.min(12, q.length));
  if (typeof prefer === 'number'){
    var pt = String((BOOK.chapters[prefer] && BOOK.chapters[prefer].text) || '');
    if (pt.indexOf(probe) >= 0) return prefer;
  }
  for (var i = 0; i < BOOK.chapters.length; i++){
    var t = String(BOOK.chapters[i].text || '');
    if (t.indexOf(probe) >= 0) return i;
  }
  return (typeof prefer === 'number' ? prefer : cur.ch);
}

/* ---------- 离线证据检索：段 + 前后文 + 预读 + 人物 + 全书相关原句（8–12 句） ---------- */
function mtEvidence(s){
  if (!BOOK || !s) return null;
  var ch = Math.max(0, Math.min(typeof s.ch === 'number' ? s.ch : cur.ch, BOOK.chapters.length - 1));
  var ckey = (BOOK.id || '') + ':' + ch + ':' + (s.p || 0) + ':' + (s.s || 0) + ':' + (s.e || 0) + ':' + String(s.text || '').length;
  if (MT_EV_CACHE.key === ckey && MT_EV_CACHE.ev) return MT_EV_CACHE.ev;
  var lines = String(BOOK.chapters[ch].text || '').split('\n');
  var p = Math.max(0, Math.min(s.p || 0, Math.max(0, lines.length - 1)));
  var para = lines[p] || '';
  var prev = p > 0 ? String(lines[p - 1] || '') : '';
  var next = p < lines.length - 1 ? String(lines[p + 1] || '') : '';
  if (prev.length > 170) prev = '…' + prev.slice(-170);
  if (next.length > 170) next = next.slice(0, 170) + '…';
  var stext = String(s.text || '');
  var pack = null;
  var pk = (typeof PACK_CI !== 'undefined' && PACK_CI) ? PACK_CI[ch] : null;
  if (pk){
    pack = { guide: String(pk.guide || '').slice(0, 260), notes: [], terms: [] };
    (pk.notes || []).slice(0, 5).forEach(function(n){ if (n && n.text) pack.notes.push({kind: String(n.kind || '').slice(0, 12), text: String(n.text).slice(0, 150), q: String(n.q || '').slice(0, 80)}); });
    (pk.terms || []).forEach(function(t){ if (t && t.w && stext.indexOf(t.w) >= 0) pack.terms.push({w: t.w, gloss: String(t.gloss || '').slice(0, 120)}); });
    pack.terms = pack.terms.slice(0, 4);
  }
  var chars = [];
  try{
    charsInText(stext).slice(0, 3).forEach(function(c){
      var rel = [];
      try{ factsFor(c.id).slice(0, 4).forEach(function(f){ var f0 = f.fact || {}; if (f0.rel && f0.obj) rel.push(String(f0.rel) + '·' + String(f0.obj)); }); }catch(e){}
      var cqs = [];
      try{ personQuotes(c, stext, 3).forEach(function(q){
        var qq = String(q.q || '').trim();
        if (!qq || qq === stext) return;
        if (cqs.indexOf(qq) < 0) cqs.push(qq.slice(0, 110));
      }); }catch(e){}
      chars.push({ name: c.name, rel: rel, quotes: cqs.slice(0, 2) });
    });
  }catch(e){}
  // anchors：句中人名、预读词条 + 句子里 4 字左右的实词片段
  var anchors = [], seenA = {};
  function addA(w){
    w = String(w || '').replace(/^[\s“”"‘’'「」『』，。！？；：、]+|[\s“”"‘’'「」『』，。！？；：、]+$/g, '');
    if (w.length < 2 || seenA[w]) return;
    seenA[w] = 1; anchors.push(w);
  }
  chars.forEach(function(c){ addA(c.name); });
  if (pack) pack.terms.forEach(function(t){ addA(t.w); });
  var runs = stext.split(/[\s，。！？；：、“”‘’"'（）()《》〈〉【】\[\]—…·,.!?;:\/]+/);
  runs.forEach(function(r){
    if (!r || r.length < 4) return;
    if (r.length <= 6){ addA(r); return; }
    addA(r.slice(0, 4)); addA(r.slice(-4));
    var mid0 = Math.floor((r.length - 4) / 2); addA(r.slice(mid0, mid0 + 4));
  });
  anchors = anchors.slice(0, 12);
  var quotes = [], seenQ = {};
  function addQ(c2, txt, why){
    txt = String(txt || '').replace(/\s+/g, ' ').trim();
    if (txt.length < 8 || txt.length > 150) return;
    if (c2 === ch && txt === stext) return;
    var k = c2 + '|' + txt.slice(0, 18);
    if (seenQ[k]) return;
    seenQ[k] = 1;
    quotes.push({ ch: c2, text: txt, why: why || '' });
  }
  // 已有的预读旁注里引到的原句优先
  if (pack) pack.notes.forEach(function(n){ if (n.q && n.q.length >= 6) addQ(ch, n.q, T('预读旁注', 'pre-read note')); });
  var cands = [], scanned = 0, MAXC = 1500000;
  if (anchors.length){
    for (var ci = 0; ci < BOOK.chapters.length; ci++){
      var tx = String(BOOK.chapters[ci].text || '');
      if (!tx) continue;
      scanned += tx.length;
      if (scanned > MAXC) break;
      var re = /[^。！？!?…\n]{8,170}[。！？!?…]?/g, m;
      while ((m = re.exec(tx)) !== null){
        var sent = m[0].replace(/^\s+|\s+$/g, '');
        if (sent.length < 8 || sent.length > 150) continue;
        if (ci === ch && (sent === stext || /\/|：/.test(stext) && stext.indexOf(sent) >= 0)) continue;
        var hits = 0;
        for (var a = 0; a < anchors.length; a++){ if (sent.indexOf(anchors[a]) >= 0) hits++; }
        if (!hits) continue;
        var score = hits * 10 + (ci === ch ? 5 : 0) + (ci < ch ? 1 : 0) + Math.min(sent.length, 80) / 80;
        cands.push({ ch: ci, text: sent, score: score });
      }
    }
  }
  cands.sort(function(a, b){ return b.score - a.score; });
  var top = cands.slice(0, 40), used = {};
  for (var q = 0; q < top.length && quotes.length < 12; q++){
    var c1 = top[q];
    var key1 = c1.ch + '|' + c1.text.slice(0, 16);
    if (used[key1]) continue; used[key1] = 1;
    addQ(c1.ch, c1.text, c1.ch === ch ? T('本章呼应', 'echo in this chapter') : T('前后文', 'elsewhere in the book'));
  }
  var ev = { ch: ch, p: p, s: s.s || 0, e: s.e || 0, text: stext, prev: prev, next: next, pack: pack, chars: chars, quotes: quotes.slice(0, 12), anchors: anchors };
  MT_EV_CACHE = { key: ckey, ev: ev };
  return ev;
}

/* ---------- 证据与上下文文本 ---------- */
function mtEvidenceBlock(ev){
  if (!ev) return '';
  var en = LANG === 'en', L = [];
  if (en){
    L.push('Book: ' + (BOOK.title || '') + (BOOK.author ? ' — ' + BOOK.author : ''));
    L.push('Chapter: ' + (mtChTitle(ev.ch) || '(untitled)'));
    if (ev.prev) L.push('Paragraph before: ' + ev.prev);
    if (ev.next) L.push('Paragraph after: ' + ev.next);
    L.push('Passage the reader is looking at: 「' + String(ev.text || '').slice(0, 1200) + '」');
    if (ev.pack){
      if (ev.pack.guide) L.push('Existing pre-read guide for this chapter (AI-generated, for reference only): ' + ev.pack.guide);
      if (ev.pack.terms && ev.pack.terms.length) L.push('Pre-read glosses: ' + ev.pack.terms.map(function(t){ return t.w + ' = ' + t.gloss; }).join('; '));
      if (ev.pack.notes && ev.pack.notes.length) ev.pack.notes.forEach(function(n){ L.push('Pre-read margin note [' + (n.kind || 'note') + ']: ' + n.text + (n.q ? ' — “' + n.q + '”' : '')); });
    }
    if (ev.chars && ev.chars.length){
      ev.chars.forEach(function(c){
        L.push('Character in the passage: ' + c.name + (c.rel.length ? ' — relations drawn offline: ' + c.rel.join('; ') : ''));
        (c.quotes || []).forEach(function(q){ L.push('  sentence mentioning ' + c.name + ': “' + q + '”'); });
      });
    }
    if (ev.quotes && ev.quotes.length){
      L.push('Related sentences found offline in the book (check them against the text; do not treat them as complete):');
      ev.quotes.forEach(function(q, i){ L.push((i + 1) + '. [Ch. ' + (q.ch + 1) + ' ' + mtChTitle(q.ch) + '] “' + q.text + '”'); });
    }
    return L.join('\n');
  }
  L.push('书名：《' + (BOOK.title || '') + '》' + (BOOK.author ? '　作者：' + BOOK.author : ''));
  L.push('本章：' + (mtChTitle(ev.ch) || '（无标题）'));
  if (ev.prev) L.push('上一段：' + ev.prev);
  if (ev.next) L.push('下一段：' + ev.next);
  L.push('读者正在看的句子／选段：「' + String(ev.text || '').slice(0, 1200) + '」');
  if (ev.pack){
    if (ev.pack.guide) L.push('已有的本章预读导读（AI 生成，仅供参考）：' + ev.pack.guide);
    if (ev.pack.terms && ev.pack.terms.length) L.push('预读词条：' + ev.pack.terms.map(function(t){ return t.w + '＝' + t.gloss; }).join('；'));
    if (ev.pack.notes && ev.pack.notes.length) ev.pack.notes.forEach(function(n){ L.push('预读旁注【' + (n.kind || '备注') + '】：' + n.text + (n.q ? '——“' + n.q + '”' : '')); });
  }
  if (ev.chars && ev.chars.length){
    ev.chars.forEach(function(c){
      L.push('句中人物：' + c.name + (c.rel.length ? '　离线抽出的关系：' + c.rel.join('；') : ''));
      (c.quotes || []).forEach(function(q){ L.push('　书中提到 ' + c.name + ' 的原句：“' + q + '”'); });
    });
  }
  if (ev.quotes && ev.quotes.length){
    L.push('离线检索到的书中相关原句（供你对照印证，不保证没有遗漏）：');
    ev.quotes.forEach(function(q, i){ L.push((i + 1) + '. 【第 ' + (q.ch + 1) + ' 章 ' + mtChTitle(q.ch) + '】“' + q.text + '”'); });
  }
  return L.join('\n');
}
function mtEvidenceHTML(ev){
  if (!ev) return '';
  var en = LANG === 'en', h = '';
  if (ev.pack && (ev.pack.guide || (ev.pack.terms && ev.pack.terms.length) || (ev.pack.notes && ev.pack.notes.length))){
    h += '<div class="mt-ev-sec"><div class="mt-ev-lab">' + T('已有的预读材料', 'Existing pre-read pack') + '</div>';
    if (ev.pack.guide) h += '<p class="mt-ev-p">' + escHtml(ev.pack.guide) + '</p>';
    (ev.pack.terms || []).forEach(function(t){ h += '<p class="mt-ev-p"><b>' + escHtml(t.w) + '</b>：' + escHtml(t.gloss) + '</p>'; });
    (ev.pack.notes || []).forEach(function(n){ h += '<p class="mt-ev-p"><span class="bd-kind">' + escHtml(n.kind || '') + '</span> ' + escHtml(n.text) + '</p>'; });
    h += '</div>';
  }
  if (ev.chars && ev.chars.length){
    h += '<div class="mt-ev-sec"><div class="mt-ev-lab">' + T('句中人物与离线关系', 'Characters &amp; offline relations') + '</div>';
    ev.chars.forEach(function(c){
      h += '<p class="mt-ev-p"><b>' + escHtml(c.name) + '</b>' + (c.rel.length ? '：' + escHtml(c.rel.join('；')) : '') + '</p>';
      (c.quotes || []).forEach(function(q){ h += mtQuoteHTML(ev.ch, q, 'mt-ev-q'); });
    });
    h += '</div>';
  }
  h += '<div class="mt-ev-sec"><div class="mt-ev-lab">' + T('离线检索到的相关原句（{1} 句，点一下回到原文）', 'Related sentences found offline ({1}; tap to jump to the text)', (ev.quotes || []).length) + '</div>';
  if (!ev.quotes || !ev.quotes.length){
    h += '<p class="muted">' + T('没有检索到别的相关原句；导师只能依据这一段和常识来谈。', 'No other related sentences were found; the mentor can only use this passage and common knowledge.') + '</p>';
  } else {
    ev.quotes.forEach(function(q){ h += mtQuoteHTML(q.ch, q.text, 'mt-ev-q'); });
  }
  h += '</div>';
  h += '<p class="muted mt-ev-note">' + T('以上是离线在本机检索出的依据（预读包、人物关系、词频相关句）；可能有遗漏或对不上，点原句可跳回原文核对。', 'These are the sources found offline on this device (pre-read pack, relations, keyword-related sentences); they may be incomplete — tap a quote to check the text.') + '</p>';
  return h;
}
function mtQuoteHTML(ch, quote, cls){
  var q = String(quote || '');
  var pref = (typeof ch === 'number') ? ch : cur.ch;
  var qch = mtFindQuoteCh(q, pref);
  return '<button type="button" class="mt-q lnk ' + (cls || '') + '" data-act="mtQuote" data-ch="' + qch + '" data-q="' + escAttr(q) + '">“' + escHtml(trunc(q, 96)) + '”<i>' + escHtml(trunc(mtChTitle(qch), 12)) + '</i></button>';
}

/* ---------- 提示词（中 / 英） ---------- */
function mtPersonaRule(m, en){
  var nm = m.custom ? m.nm[0] : (en ? m.nm[1] : m.nm[0]);
  var fc = m.custom ? m.focus[0] : (en ? m.focus[1] : m.focus[0]);
  if (en) return [
    'You are the ' + nm + ', a modern subject mentor reading alongside the reader (not a character in the book, and not a celebrity role-play).',
    'Your angle: ' + fc,
    'Follow these rules:',
    '- Use only the excerpts given below, the reader’s question and common knowledge. If the text does not say, say "the text does not say" or "not enough evidence"; never invent plot, history or data.',
    '- Distinguish what the text says, what can be inferred, and what is background knowledge; mark inferences as inferences.',
    '- Answer the exact sentence or passage the reader is on. Do not drift into a general chatbot reply.',
    '- Write in plain English, about 90–200 words. No headings, no markdown lists, no "as an AI", no system-prompt talk.',
    '- You may quote short words from the passage in “…” marks.',
    '- No closing disclaimer is needed.'
  ].join('\n');
  return [
    '你是「' + nm + '」，一位以现代学科视角陪读者读书的导师（不是书中人物，也不是名人扮演）。',
    '你的侧重：' + fc,
    '请遵守：',
    '- 只根据下面给出的原文片段、读者的问题和常识来谈；原文没写的就说“原文没有写”或“证据不足”，不要编造情节、史料或数据。',
    '- 分清“原文写的”“可以推断的”“属于常识或学科背景的”，推断要说明是推断。',
    '- 直接回答读者问的这一句或这一段，不要泛泛而谈，也不要变成通用聊天。',
    '- 用简体中文（或读者所用的语言）作答，约 100–220 字；不要用标题和 Markdown 列表符号，不要提“AI”“模型”“系统提示”。',
    '- 可以引用原句里的短词，用「」标出。',
    '- 结尾不需要另加免责声明。'
  ].join('\n');
}
function mtQuestionOf(q, en){
  q = String(q || '').trim();
  if (q) return q;
  return en ? 'From your discipline’s angle, how should this passage be read, and what should an ordinary reader notice most?'
    : '请从你的学科视角说说：这一句（这一段）应该怎么读？普通读者最该留意什么？';
}
function mtAskMessages(ev, q, m){
  var en = LANG === 'en';
  var sys = mtPersonaRule(m, en);
  var user = (en ? 'Here is the context and evidence:\n' : '下面是原文上下文与离线检索到的依据：\n') + mtEvidenceBlock(ev)
    + (en ? '\n\nThe reader asks: ' + mtQuestionOf(q, en) : '\n\n读者的问题：' + mtQuestionOf(q, false));
  return [{role: 'system', content: sys}, {role: 'user', content: user}];
}
function mtRoundViewSys(m){
  var en = LANG === 'en';
  var base = mtPersonaRule(m, en);
  if (en) return base + '\n\nThis is a mentor roundtable: you speak only from your own discipline, independently. Do not speak for the other two mentors. Give 2–3 clear points (120–220 words), no headings or markdown lists, do not restate the question.';
  return base + '\n\n这是导师圆桌：你只代表自己的学科视角独立作答，不要替另外两位导师发言。把看法说清即可（2–3 层意思，约 140–240 字），不要用标题和 Markdown 列表符号，不要重复问题。';
}
function mtRoundReviewSys(m, others){
  var en = LANG === 'en';
  var osm = others.map(function(x){ return en ? x.nm[1] : x.nm[0]; }).join(en ? ' and ' : '、');
  if (en) return mtPersonaRule(m, true) + '\n\nThis is the peer-review round of the roundtable. The other two mentors (' + osm + ') have already given their views; theirs are included below. From your own discipline: say briefly what you agree with and would add, what you disagree with or find overreaching or under-evidenced, and revise your own earlier view if needed (100–190 words). Address the views, not the people. No headings, no lists, no restating the question.';
  return mtPersonaRule(m, false) + '\n\n这是导师圆桌的互评环节。另外两位导师（' + osm + '）已经各自说了看法，下面附上他们的观点。请你从自己的学科视角做一轮简短互评（约 100–200 字）：哪一点你同意并想补充，哪一点你不同意、觉得越界或证据不足，也可以修正自己刚才的看法。只针对观点、不针对人；不要用标题和列表，不要重复问题。';
}
function mtRoundLeadSys(){
  if (LANG === 'en') return [
    'You are the "Lead Reader" (领读员) of a mentor roundtable: you take no side and help the reader see what three mentors (History, Literature, Science) said about one passage.',
    'Reply with ONLY a JSON object (no markdown fence, no commentary) of this shape:',
    '{"consensus":"1-3 sentences, 60-120 words: what all three mentors agree on or support in each other. Required.","disputes":[{"between":"History vs Literature etc.","point":"what they see differently or emphasise (under 40 words)"}],"reread":[{"quote":"a sentence worth re-reading, copied VERBATIM from the given material (the passage, mentor views or related sentences), 8-60 characters/words","why":"why it is worth re-reading (under 30 words)"}],"question":"one open question left for the reader (under 30 words)"}',
    'Rules: consensus is required; 0-3 disputes; 2-3 reread items with verbatim quotes (if none, an empty array); question is required. Do not invent views the mentors did not express. Everything in English.'
  ].join('\n');
  return [
    '你是导师圆桌的「领读员」，不站队，负责把历史、文学、科学三位导师对同一句／同一段的看法收拢清楚给读者。',
    '只输出一个 JSON 对象（不要 Markdown 代码块，不要多余解释），结构如下：',
    '{"consensus":"1–3 句话、约 80–160 字：三位导师都同意或相互印证的读法（必填）","disputes":[{"between":"如 历史 vs 文学","point":"分歧或各有侧重之处（60 字内）"}],"reread":[{"quote":"值得回读的原句，必须逐字摘自下面给出的材料（原句、导师看法或相关原句），8–60 字","why":"为什么值得回读（40 字内）"}],"question":"留给读者的一个开放问题（40 字内）"}',
    '要求：consensus 必填；disputes 0–3 条；reread 2–3 条，quote 必须逐字出现在给出的材料里，找不到就给空数组；question 必填。不要编造导师没说过的观点。全部用简体中文。'
  ].join('\n');
}
function mtViewsText(views, en){
  var L = [], ids = ['hist', 'lit', 'sci'];
  ids.forEach(function(id){
    var v = views && views[id];
    if (!v || !v.text) return;
    L.push('【' + (en ? mtMentor(id).nm[1] : mtMentor(id).nm[0]) + '】\n' + v.text);
  });
  return L.join('\n\n');
}
function mtReviewText(reviews, en){
  var L = [], ids = ['hist', 'lit', 'sci'];
  ids.forEach(function(id){
    var v = reviews && reviews[id];
    if (!v || !v.text) return;
    L.push('【' + (en ? mtMentor(id).nm[1] : mtMentor(id).nm[0]) + '】\n' + v.text);
  });
  return L.join('\n\n');
}

/* ---------- 流式请求（SSE；兼容非流式的 JSON 返回；不占用 BANDU.ctl） ---------- */
function mtHttpErr(status, body){
  var detail = '';
  try{ var j0 = JSON.parse(body); detail = (j0 && j0.error && (j0.error.message || j0.error)) || (j0 && j0.message) || ''; }catch(e){ detail = String(body || '').slice(0, 160); }
  detail = String(detail || '').slice(0, 160);
  var e = new Error('HTTP ' + status);
  if (status === 401 || status === 403) e.aiMsg = T('接口拒绝了请求（HTTP {1}）：密钥不对、没权限，或余额不足。', 'The endpoint refused the request (HTTP {1}): wrong key, no permission, or out of credit.', status) + (detail ? ' · ' + detail : '');
  else if (status === 404) e.aiMsg = T('接口返回 404：接口地址或模型名不对。', 'The endpoint returned 404: check the URL or the model name.') + (detail ? ' · ' + detail : '');
  else if (status === 429) e.aiMsg = T('接口限流或额度用完（HTTP 429），稍后再试。', 'The endpoint is rate-limiting or out of quota (HTTP 429). Try again later.') + (detail ? ' · ' + detail : '');
  else e.aiMsg = T('接口返回 HTTP {1}。', 'The endpoint returned HTTP {1}.', status) + (detail ? ' · ' + detail : '');
  return e;
}
function mtOutOfJson(j){
  var c = j && j.choices && j.choices[0];
  var out = (c && ((c.message && c.message.content) || (c.delta && c.delta.content) || c.text)) || '';
  if (Array.isArray(out)) out = out.map(function(x){ return (x && x.text) || ''; }).join('');
  return String(out == null ? '' : out);
}
function mtStream(messages, opts, onDelta){
  opts = opts || {};
  return new Promise(function(res, rej){
    lxEnsure(function(ok, lerr){
      if (!ok){
        var e0 = new Error('local');
        e0.aiMsg = T('本机离线伴读没有就绪：{1}。打开「更多 → 伴读与 AI 接口设置」重新点「使用这一档」，或换回在线接口。', 'The local offline companion is not ready: {1}. Open “More → Companion & AI settings” and press “Use this” again, or switch back to an online endpoint.', lerr || '');
        rej(e0); return;
      }
      mtStreamGo(messages, opts, onDelta, res, rej);
    });
  });
}
function mtStreamGo(messages, opts, onDelta, res, rej){
  var url = aiUrl(AI.url);
  var payload = lxPatchPayload({ model: AI.model, messages: messages, temperature: (typeof opts.temperature === 'number' ? opts.temperature : 0.45), stream: true });
  var opt = { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'text/event-stream, application/json' }, body: JSON.stringify(payload) };
  if (AI.key) opt.headers['Authorization'] = 'Bearer ' + AI.key;
  var ctl = opts.ctl || null;
  if (!ctl && window.AbortController){ try{ ctl = new AbortController(); }catch(e){ ctl = null; } }
  if (ctl) opt.signal = ctl.signal;
  var done = false, full = '', usage = null, buf = '', raw = '', mode = '', sawSSE = false, to = null;
  var TIMEOUT = opts.timeout || 120000;
  function isStopped(){ try{ return !!(opts.isStop && opts.isStop()); }catch(e){ return false; } }
  function fin(err, val){
    if (done) return; done = true;
    if (to) clearTimeout(to);
    if (err) rej(err); else res(val);
  }
  function piece(txt){
    if (!txt) return;
    full += txt;
    if (onDelta){ try{ onDelta(txt, full); }catch(e){} }
  }
  function eatBlock(blk){
    var lines = String(blk || '').split(/\r?\n/), data = [];
    for (var i = 0; i < lines.length; i++){
      var ln = lines[i];
      if (ln.indexOf('data:') === 0) data.push(ln.slice(5).replace(/^\s/, ''));
    }
    if (!data.length) return;
    var ds = data.join('\n').trim();
    if (!ds) return;
    if (ds === '[DONE]') return;
    var j = null; try{ j = JSON.parse(ds); }catch(e){ j = null; }
    if (!j) return;
    if (j.usage && typeof j.usage === 'object') usage = j.usage;
    var c = j.choices && j.choices[0];
    if (!c) return;
    var part = (c.delta && c.delta.content) || (c.message && c.message.content) || c.text || '';
    if (Array.isArray(part)) part = part.map(function(x){ return (x && x.text) || ''; }).join('');
    if (part){ sawSSE = true; piece(String(part)); }
  }
  function eatSSE(text, flush){
    buf += String(text || '').replace(/\r\n/g, '\n');
    var idx;
    while ((idx = buf.indexOf('\n\n')) >= 0){
      var blk = buf.slice(0, idx); buf = buf.slice(idx + 2);
      eatBlock(blk);
    }
    if (flush && buf.trim()){ eatBlock(buf); buf = ''; }
  }
  function mtPlain(t){
    var s = String(t || '');
    if (!s.trim()) return;
    try{
      var j = JSON.parse(s);
      if (j && j.usage && typeof j.usage === 'object') usage = j.usage;
      var out = mtOutOfJson(j);
      if (out) piece(out);
    }catch(e){ piece(s); }
  }
  function finish(){
    if (done) return;
    if (mode === 'sse'){ eatSSE('', true); }
    else if (mode === 'json' || mode === 'text' || mode === ''){ mtPlain(raw + buf); }
    if (!full.trim()){
      var e = new Error('empty');
      e.aiMsg = T('接口返回了空内容：换一次再试，或检查模型名。', 'The endpoint returned an empty answer — try again, or check the model name.');
      fin(e); return;
    }
    fin(null, { text: full.trim(), usage: usage });
  }
  function mtFail(err){
    if (done) return;
    if (err && err.aiMsg){ fin(err); return; }
    if (err && (err.name === 'AbortError' || /abort/i.test(String(err.message || '')))){
      var ae = new Error(isStopped() ? 'aborted' : 'timeout'); fin(ae); return;
    }
    var ne = new Error('network');
    ne.aiMsg = T('连不上这个接口：地址写错、网络不通，或对方不允许网页直接调用（跨域 CORS）。DeepSeek / 通义千问 / Kimi / 硅基流动 可直接用；本地模型需要允许跨域。', 'Could not reach the endpoint: wrong URL, no network, or the server does not allow browser calls (CORS). DeepSeek / Qwen / Kimi / SiliconFlow work directly; a local model must allow cross-origin calls.');
    fin(ne);
  }
  to = setTimeout(function(){ try{ if (ctl) ctl.abort(); }catch(e){} fin(new Error('timeout')); }, TIMEOUT);
  fetch(url, opt).then(function(r){
    if (!r.ok){
      return r.text().then(function(body){ throw mtHttpErr(r.status, body); });
    }
    if (r.body && typeof r.body.getReader === 'function'){
      var rd = r.body.getReader(), dec = null;
      try{ dec = new TextDecoder('utf-8'); }catch(e){ dec = null; }
      function onChunk(ch){
        if (!ch) return;
        if (mode === ''){
          buf += ch;
          var tr = buf.replace(/^\s+/, '');
          if (!tr) return;
          if (tr.charAt(0) === '{' || tr.charAt(0) === '['){ mode = 'json'; raw = buf; buf = ''; return; }
          if (buf.indexOf('data:') >= 0 || tr.indexOf('event:') === 0 || tr.indexOf(':') === 0){ mode = 'sse'; var b0 = buf; buf = ''; eatSSE(b0, false); return; }
          if (buf.length > 80){ mode = 'text'; raw = buf; buf = ''; return; }
          return;
        }
        if (mode === 'sse') eatSSE(ch, false);
        else raw += ch;
      }
      function pump(){
        return rd.read().then(function(rr){
          if (done) return;
          if (rr.done){ try{ if (dec) onChunk(dec.decode()); }catch(e){} finish(); return; }
          if (dec) onChunk(dec.decode(rr.value, { stream: true }));
          return pump();
        });
      }
      pump().catch(function(err){ mtFail(err); });
      return;
    }
    return r.text().then(function(body){
      var t = String(body || '');
      if (t.indexOf('data:') >= 0 && t.replace(/^\s+/, '').charAt(0) !== '{'){ mode = 'sse'; eatSSE(t, true); }
      else mtPlain(t);
      finish();
    });
  }).catch(function(err){ mtFail(err); });
}

/* ---------- 自定义导师 ---------- */
function mtCustomQ(defaultMid){
  var all = mtCustomLoad();
  var ctx = $('#mtAskRoot') ? 'ask' : ($('#socRoot') ? 'soc' : (defaultMid || ''));
  var h = '<div class="mt-cform">'
    + '<label class="ai-lab" for="mtCName">' + T('给自定义导师起个名字', 'Name this custom mentor') + '</label>'
    + '<input type="text" id="mtCName" class="ai-in" maxlength="20" placeholder="' + escAttr(T('如：心理导师、军事导师、经济导师', 'e.g. Psychology mentor, Military mentor')) + '" autocomplete="off">'
    + '<label class="ai-lab" for="mtCFocus">' + T('TA 的侧重点（一句就够）', 'Their angle (one sentence is enough)') + '</label>'
    + '<input type="text" id="mtCFocus" class="ai-in" maxlength="160" placeholder="' + escAttr(T('如：从人物动机、防御与关系模式来读', 'e.g. read through motives, defences and relationship patterns')) + '" autocomplete="off">'
    + '<div class="btn-row"><button type="button" class="btn small primary" data-act="mtCustomSave" data-mid="' + escAttr(ctx) + '">' + T('保存并选用', 'Save &amp; use') + '</button>'
    + (all.length ? '<span class="muted">' + T('已保存 {1} 位自定义导师；下面可以直接选。', '{1} custom mentor(s) saved — pick one below.', all.length) + '</span>' : '') + '</div>'
    + '</div>';
  return h;
}
function mtCustomSaveFromForm(el){
  var nameEl = $('#mtCName'), focEl = $('#mtCFocus');
  var nm = nameEl ? String(nameEl.value || '').trim().slice(0, 20) : '';
  var fc = focEl ? String(focEl.value || '').trim().slice(0, 160) : '';
  if (!nm){ toast(T('先给自定义导师起个名字。', 'Give the custom mentor a name first.')); if (nameEl) try{ nameEl.focus(); }catch(e){} return; }
  if (!fc) fc = T('按读者指定的角度陪读。', 'Follows the angle the reader set.');
  var id = 'u' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
  var obj = { id: id, name: nm, focus: fc };
  mtCustomLoad().push({ id: id, nm: [nm, nm], ico: nm.slice(0, 1) || '导', custom: true, focus: [fc, fc],
    qs: [['从你设定的「{1}」角度看，这一句最该注意什么？', 'From your angle (“{1}”), what matters most here?', nm], ['这里有没有容易被忽略、但按你的侧重点很关键的细节？', 'What key detail might be missed from your angle?'], ['如果换一个角度看这句，你的看法会怎么不同？', 'How would another angle see this differently?'], ['你会给读到这里的人一个什么问题或提醒？', 'What question or reminder would you leave the reader here?']] });
  mtCustomSaveLS();
  if ($('#mtAskRoot') && MT.ask){ MT.ask.mid = id; MT.lastMid = id; mtAskRefreshMentor(); }
  if ($('#socRoot') && MT_SOC){ MT_SOC.mid = id; MT.lastMid = id; var pk0 = $('#socPickBox'); if (pk0) pk0.innerHTML = mtPickHTML('socPick', id, true); var fb0 = $('#socFocusBox'); if (fb0) fb0.innerHTML = mtFocusHTML(id); mtSocRender(); }
  toast(T('已保存自定义导师「{1}」并选用', 'Custom mentor “{1}” saved and selected', nm), 2200);
}

/* ================= 0.18 问导师（单导师） ================= */
function mtPickHTML(act, curId, withCustom){
  var all = mtAllMentors(), h = '';
  all.forEach(function(m){
    var nm = m.custom ? m.nm[0] : T(m.nm[0], m.nm[1]);
    h += '<button type="button" class="mt-chip' + (m.id === curId ? ' on' : '') + '" data-act="' + act + '" data-mid="' + escAttr(m.id) + '"><i>' + escHtml(m.ico || '导') + '</i>' + escHtml(nm) + '</button>';
  });
  if (withCustom !== false) h += '<button type="button" class="mt-chip mt-add' + (curId === 'custom' ? ' on' : '') + '" data-act="' + act + '" data-mid="custom"><i>＋</i>' + T('自定义导师', 'Custom') + '</button>';
  return h;
}
function mtFocusHTML(mid){
  if (mid === 'custom') return mtCustomQ(MT.ask ? 'ask' : (MT_SOC ? 'soc' : ''));
  var m = mtMentor(mid);
  var nm = m.custom ? m.nm[0] : T(m.nm[0], m.nm[1]);
  return '<div class="mt-focus-h"><span class="mt-focus-ico">' + escHtml(m.ico || '导') + '</span><b>' + escHtml(nm) + '</b><span class="muted">' + T('现代学科视角的导师，不是书中人物或名人扮演', 'A modern subject mentor — not a character or a celebrity') + '</span></div>'
    + '<p class="mt-focus-p">' + escHtml(mtFocusText(mid)) + '</p>';
}
function mtStartersHTML(mid){
  if (mid === 'custom') return '';
  var qs = mtStarters(mid);
  return '<div class="mt-start-lab">' + T('可以这样问（点一下填进问题框，也可以自己写）', 'Try one of these (tap to fill the question, or write your own)') + '</div>'
    + qs.map(function(p, i){ return '<button type="button" class="mt-starter" data-act="mtStarter" data-i="' + i + '">' + escHtml(p[0]) + '</button>'; }).join('');
}
function mtAskOpen(sent, mid){
  if (!BOOK) return;
  var s = mtCurSent(sent);
  if (!s){ toast(T('先在正文里点一句话，或选中一段文字，再问导师。', 'Tap a sentence or select some text first, then ask a mentor.')); return; }
  var useMid = mid || MT.lastMid || 'hist';
  if (useMid === 'custom') useMid = MT.lastMid || 'hist';
  MT.ask = { sent: s, mid: useMid, q: '', answer: '', busy: false, err: '', ts: 0, usage: null, ev: null, shownEv: false, ctl: null, stopped: false, saved: false, seq: 0 };
  openModal(T('导师团 · 问导师', 'Mentor circle · ask a mentor'), mtAskBody());
  setTimeout(function(){ var q = $('#mtQ'); if (q){ try{ q.focus(); }catch(e){} } }, 80);
}
function mtAskBody(){
  var st = MT.ask, s = st.sent;
  var chLab = T('第 {1} 章 · {2}', 'Ch. {1} · {2}', s.ch + 1, escHtml(disp(mtChTitle(s.ch) || T('无标题', 'untitled'))));
  return '<div id="mtAskRoot" class="mt-root">'
    + '<p class="muted mt-intro">' + T('选一位导师，问这一句或这一段。TA 会先在本机离线收集上下文与相关原句，再作答。', 'Pick a mentor and ask about this sentence or passage. They gather context and related sentences offline on this device first.') + ' <b>' + T('AI 生成，可能有错误、遗漏或误读，请以原书为准。', 'AI-generated — may be wrong, incomplete or misleading; trust the book.') + '</b></p>'
    + '<div class="mt-quote"><span class="mt-ch">' + chLab + '</span><span class="mt-qt">“' + escHtml(trunc(disp(s.text), 220)) + '”</span></div>'
    + '<div id="mtPickBox" class="mt-pick">' + mtPickHTML('mtPick', st.mid, true) + '</div>'
    + '<div id="mtFocusBox" class="mt-focus">' + mtFocusHTML(st.mid) + '</div>'
    + '<div id="mtStartBox" class="mt-start">' + mtStartersHTML(st.mid) + '</div>'
    + '<label class="ai-lab" for="mtQ">' + T('你的问题（可留空：留空就请导师直接读这一句）', 'Your question (optional — empty asks them to read this passage)') + '</label>'
    + '<textarea id="mtQ" class="ai-ta" rows="3" maxlength="600" placeholder="' + escAttr(T('例如：这里作者为什么这样写？这句在当年是什么处境？科学上站得住吗？', 'e.g. why is it written this way? what did it mean then? does the science hold?')) + '">' + escHtml(st.q || '') + '</textarea>'
    + '<div id="mtEvBox" class="mt-ev hidden"></div>'
    + '<div id="mtAnsWrap" class="mt-answrap">' + mtAskAnsHTML() + '</div>'
    + '<div class="mt-foot" id="mtFoot">' + mtAskFootHTML() + '</div>'
    + '</div>';
}
function mtAskRefreshMentor(){
  var st = MT.ask; if (!st) return;
  var pk = $('#mtPickBox'); if (pk) pk.innerHTML = mtPickHTML('mtPick', st.mid, true);
  var fb = $('#mtFocusBox'); if (fb) fb.innerHTML = mtFocusHTML(st.mid);
  var sb = $('#mtStartBox'); if (sb) sb.innerHTML = mtStartersHTML(st.mid);
}
function mtAskAnsHTML(){
  var st = MT.ask; if (!st) return '';
  if (st.answer){
    return '<div class="mt-ans-h"><span class="mt-ans-who">' + escHtml(mtMentorName(st.mid)) + '</span>'
      + '<span class="muted">' + (st.busy ? T('正在写…', 'Writing…') : (st.ts ? fmtTime(st.ts) : '')) + '</span></div>'
      + '<div class="bd-ans mt-ans" id="mtAnsTx"></div>';
  }
  if (st.busy) return '<p class="ai-wait">' + T('正在请{1}读这一句…（最多约 120 秒）', 'Asking the {1}… (up to about 120 s)', mtMentorName(st.mid)) + '</p>';
  if (st.err) return '<p class="bd-err">' + escHtml(st.err) + '</p>';
  return '<p class="muted mt-empty">' + T('导师的回答会出现在这里。', 'The mentor’s answer will appear here.') + '</p>';
}
function mtAskAnsRender(){
  var st = MT.ask; if (!st) return;
  var box = $('#mtAnsWrap'); if (box) box.innerHTML = mtAskAnsHTML();
  var tx = $('#mtAnsTx'); if (tx) tx.textContent = st.answer || '';
  var ft = $('#mtFoot'); if (ft) ft.innerHTML = mtAskFootHTML();
  var sb = $('#mtSend'); if (sb) sb.disabled = !!st.busy;
}
function mtAskFootHTML(){
  var st = MT.ask; if (!st) return '';
  var has = !!(st.answer && st.answer.trim() && !st.busy);
  var nq = st.ev && st.ev.quotes ? st.ev.quotes.length : 0;
  return '<span class="muted mt-footnote">' + T('只发所选句段、离线检索到的少量原句、已有预读与问题；不发全书、不带设备标识；费用由你选的接口计。', 'Only this passage, a few related sentences found offline, any existing pre-read and your question are sent; never the whole book, no device identifiers; your provider bills you.') + '</span>'
    + '<div class="mt-foot-btns">'
    + (has ? '<button type="button" class="btn small" data-act="mtCopy">' + T('复制回答', 'Copy answer') + '</button><button type="button" class="btn small" data-act="mtSaveNote">' + T('存成想法（导师）', 'Save as note (Mentor)') + '</button>' : '')
    + '<button type="button" class="btn small" data-act="mtEv">' + T('看依据（{1} 句原句）', 'Sources ({1} quotes)', nq) + '</button>'
    + (st.busy ? '<button type="button" class="btn small danger" data-act="mtStop">' + T('停止', 'Stop') + '</button>' : '')
    + '<button type="button" class="btn" data-act="closeModal">' + T('关闭', 'Close') + '</button>'
    + '<button type="button" class="btn primary" data-act="mtSend" id="mtSend"' + (st.busy ? ' disabled' : '') + '>' + T('✦ 问导师', '✦ Ask') + '</button>'
    + '</div>';
}
function mtAskPick(mid){
  var st = MT.ask; if (!st) return;
  if (mid === 'custom'){ st.mid = 'custom'; mtAskRefreshMentor(); var nm = $('#mtCName'); if (nm) try{ nm.focus(); }catch(e){} return; }
  st.mid = mid; MT.lastMid = mid; mtAskRefreshMentor();
}
function mtAskStarter(i){
  var st = MT.ask; if (!st) return;
  var qs = mtStarters(st.mid); if (!qs[i]) return;
  var qEl = $('#mtQ'); if (qEl){ qEl.value = qs[i][0]; try{ qEl.focus(); }catch(e){} }
}
function mtEnsureAi(){
  if (aiReady()) return true;
  toast(T('导师团要用伴读接口：先配置 AI 接口（可领免费 key），或在 Windows 版或安卓版下载离线伴读模型。', 'The mentor circle uses the companion endpoint: configure AI settings first (free keys available), or download the offline companion in the Windows or Android build.'), 3600);
  aiConfigModal(false);
  return false;
}
function mtAskSend(){
  var st = MT.ask; if (!st || !BOOK || st.busy) return;
  if (st.mid === 'custom'){ toast(T('先填写并保存自定义导师，或换一位导师。', 'Fill in and save the custom mentor, or pick another.')); return; }
  if (!mtEnsureAi()) return;
  var qEl = $('#mtQ');
  st.q = qEl ? String(qEl.value || '').trim().slice(0, 600) : '';
  st.busy = true; st.stopped = false; st.err = ''; st.answer = ''; st.ts = 0; st.usage = null; st.saved = false;
  st.ev = mtEvidence(st.sent);
  var seq0 = ++st.seq;
  try{ st.ctl = window.AbortController ? new AbortController() : null; }catch(e){ st.ctl = null; }
  mtAskAnsRender();
  var msgs = mtAskMessages(st.ev, st.q, mtMentor(st.mid));
  mtStream(msgs, { temperature: 0.5, timeout: 120000, ctl: st.ctl, isStop: function(){ return st.stopped; } }, function(d, full){
    if (seq0 !== st.seq) return;
    st.answer = full;
    var tx = $('#mtAnsTx'); if (tx) tx.textContent = full;
    var wait = $('#mtAnsWrap .ai-wait'); if (wait) mtAskAnsRender();
  }).then(function(r){
    if (seq0 !== st.seq) return;
    st.busy = false; st.ctl = null;
    st.answer = String(r.text || st.answer || '').trim();
    st.usage = r.usage || null; st.ts = Date.now();
    mtAskAnsRender();
    mtAskSave(st);
  }).catch(function(err){
    if (seq0 !== st.seq) return;
    st.busy = false; st.ctl = null;
    st.err = st.stopped ? T('已停止。', 'Stopped.') : aiErrText(err);
    if (!st.answer) st.answer = '';
    mtAskAnsRender();
    if (st.answer && st.answer.trim() && !st.stopped){ st.ts = Date.now(); mtAskSave(st); }
  });
}
function mtAskStop(){
  var st = MT.ask; if (!st) return;
  st.stopped = true;
  try{ if (st.ctl) st.ctl.abort(); }catch(e){}
  st.busy = false;
  if (!st.answer) st.err = T('已停止。', 'Stopped.');
  mtAskAnsRender();
}
function mtAskEvToggle(){
  var st = MT.ask; if (!st) return;
  var box = $('#mtEvBox'); if (!box) return;
  if (!st.shownEv){
    st.ev = st.ev || mtEvidence(st.sent);
    box.innerHTML = mtEvidenceHTML(st.ev);
    box.classList.remove('hidden');
    st.shownEv = true;
  } else {
    box.classList.add('hidden');
    st.shownEv = false;
  }
}
function mtAskCopy(){
  var st = MT.ask; if (!st || !st.answer) return;
  copyPlain(st.answer, T('已复制导师的回答', 'Mentor’s answer copied.'));
}
function mtAskSaveNote(){
  var st = MT.ask; if (!st || !st.answer || !st.sent) return;
  var note = mtAskNoteText(st);
  var ok = mtSaveToMark(st.sent, note, '导师');
  if (ok){ toast(T('已存成想法（带「导师」标签），可在「伴读 → 划线笔记」里查看', 'Saved as a note (tagged “Mentor”); see Companion → Highlights &amp; notes'), 2600); }
  else toast(T('原文位置对不上，没能存成想法。可以复制回答另存。', 'The text position no longer matches, so it could not be saved as a note. Copy the answer instead.'), 3000);
}
function mtAskNoteText(st){
  var q = st.q || T('（未写问题，请导师直接读这一句）', '(no question — read this passage)');
  return '【导师团 · ' + mtMentorName(st.mid) + '】问：' + q + '\n答：' + String(st.answer || '').slice(0, 1800);
}
function mtSaveToMark(s, noteText, tag, label){
  if (!BOOK || !s) return false;
  var sg = (s.segs && s.segs.length) ? s.segs[0] : s;
  var ch = s.ch, p = sg.p, a = sg.s, b = sg.e;
  var mtext = String(sg.text || s.text || '');
  if (!BOOK.chapters[ch]) return false;
  var lines = String(BOOK.chapters[ch].text || '').split('\n');
  var para = lines[p] == null ? '' : lines[p];
  if (para.slice(a, b) !== mtext) return false;
  tag = tag || '导师';
  var stamp = '【' + (label || T('导师', 'Mentor')) + '】';
  noteText = stamp + String(noteText || '').slice(0, 2200);
  var mk = markExact(ch, p, a, b);
  if (mk){
    var prev = String(mk.note || '');
    if (prev.indexOf(noteText) < 0) mk.note = (prev ? prev + '\n\n' : '') + noteText;
    mk.ts = Date.now();
  } else {
    for (var i = MARKS.length - 1; i >= 0; i--){ var mm = MARKS[i]; if (mm.ch === ch && mm.p === p && mm.s < b && mm.e > a) MARKS.splice(i, 1); }
    mk = { id: uid('m'), ch: ch, p: p, s: a, e: b, text: mtext, color: 'blue', note: noteText, tags: [tag], ts: Date.now() };
    MARKS.push(mk);
  }
  if (!mk.tags) mk.tags = [];
  if (mk.tags.indexOf(tag) < 0) mk.tags.push(tag);
  markSave();
  try{ if (ch === cur.ch) refreshPara(ch, p); }catch(e){}
  try{ if (SENT) showSBar(); }catch(e){}
  try{ banduRefreshNotes(); }catch(e){}
  return true;
}

/* ---------- 导师记录：按「书 + 章 + 句」存本机，可回看 / 导出 ---------- */
function mtAskStoreKey(s){ return 'mt:' + BOOK.id + ':' + s.ch + ':' + s.p + ':' + s.s + ':' + s.e; }
function mtRoundStoreKey(s){ return 'mtr:' + BOOK.id + ':' + s.ch + ':' + s.p + ':' + s.s + ':' + s.e; }
function mtPushRecord(key, meta, rec){
  return auxGet(key).then(function(old){
    var items = (old && old.items) ? old.items.slice(-14) : [];
    items.push(rec);
    var o2 = { items: items, ts: Date.now(), ch: meta.ch, p: meta.p, s: meta.s, e: meta.e, text: meta.text };
    return auxPut(key, o2);
  }).then(function(){ if (MT_REC.book === BOOK.id) MT_REC.loaded = false; }).catch(function(){});
}
function mtAskSave(st){
  if (!BOOK || !st || !st.sent || !st.answer || st.saved) return;
  st.saved = true;
  var s = st.sent;
  var rec = { mid: st.mid, q: st.q || '', a: String(st.answer).slice(0, 4000), ts: st.ts || Date.now(), usage: st.usage || null, ch: s.ch, p: s.p, s: s.s, e: s.e, text: String(s.text || '').slice(0, 400) };
  mtPushRecord(mtAskStoreKey(s), rec, rec);
}
function mtLoadRecords(){
  if (!BOOK){ MT_REC = { book: '', list: [], loading: false, loaded: true, promise: null }; return Promise.resolve([]); }
  var bid = BOOK.id;
  if (MT_REC.book === bid && MT_REC.loaded) return Promise.resolve(MT_REC.list);
  if (MT_REC.book === bid && MT_REC.loading && MT_REC.promise) return MT_REC.promise;
  MT_REC.book = bid; MT_REC.loading = true;
  var p = Promise.all([
    auxKeys('mt:' + bid + ':').catch(function(){ return []; }),
    auxKeys('mtr:' + bid + ':').catch(function(){ return []; })
  ]).then(function(ks){
    var jobs = [];
    ks[0].forEach(function(k){ jobs.push(auxGet(k).then(function(v){ return { type: 'ask', key: k, v: v }; })); });
    ks[1].forEach(function(k){ if (k.indexOf('mtr:') === 0) jobs.push(auxGet(k).then(function(v){ return { type: 'round', key: k, v: v }; })); });
    return Promise.all(jobs);
  }).then(function(arr){
    var list = [];
    arr.forEach(function(it){
      var v = it.v; if (!v) return;
      var items = v.items || [];
      items.forEach(function(x, idx){
        if (!x) return;
        if (it.type === 'ask'){
          list.push({ type: 'ask', key: it.key, idx: idx, ts: x.ts || 0, ch: (typeof x.ch === 'number' ? x.ch : 0), p: x.p || 0, s: x.s || 0, e: x.e || 0, text: x.text || v.text || '', mid: x.mid || 'hist', q: x.q || '', a: x.a || '', usage: x.usage || null });
        } else {
          list.push({ type: 'round', key: it.key, idx: idx, ts: x.ts || 0, ch: (typeof x.ch === 'number' ? x.ch : 0), p: x.p || 0, s: x.s || 0, e: x.e || 0, text: x.text || v.text || '', q: x.q || '', views: x.views || {}, reviews: x.reviews || {}, lead: x.lead || null, leadRaw: x.leadRaw || '', partial: !!x.partial });
        }
      });
    });
    list.sort(function(a, b){ return (b.ts || 0) - (a.ts || 0); });
    if (BOOK && BOOK.id === bid){ MT_REC.list = list; MT_REC.loading = false; MT_REC.loaded = true; }
    return list;
  }).catch(function(){ MT_REC.loading = false; return MT_REC.list || []; });
  MT_REC.promise = p;
  return p;
}
function mtRecordsOpen(){
  if (!BOOK) return;
  openModal(T('导师记录', 'Mentor records'), '<div id="mtRecBox" class="mt-rec-box"><p class="ai-wait">' + T('正在读取本机记录…', 'Loading records from this device…') + '</p></div><div class="mt-foot"><span class="muted mt-footnote">' + T('记录只存在这台设备，按「书 + 章 + 句」保存；清理浏览器 / 应用数据会一起清掉。', 'Records stay on this device, stored per book + chapter + sentence; clearing browser or app data removes them.') + '</span><div class="mt-foot-btns"><button type="button" class="btn small" data-act="mtExportNote">' + T('汇总成阅读笔记', 'Compile reading notes') + '</button><button type="button" class="btn small" data-act="mtExportRecords">' + T('导出 Markdown', 'Export Markdown') + '</button><button type="button" class="btn" data-act="closeModal">' + T('关闭', 'Close') + '</button></div></div>');
  mtLoadRecords().then(function(list){
    var box = $('#mtRecBox'); if (box) box.innerHTML = mtRecordsListHTML(list);
  });
}
function mtRecordsListHTML(list){
  list = list || MT_REC.list || [];
  if (!list.length) return '<div class="empty" style="padding:12px 4px">' + T('这本书还没有导师记录。问过导师、开过圆桌后会自动存在这里。', 'No mentor records for this book yet. Asking a mentor or opening a roundtable saves here automatically.') + '</div>';
  var byCh = {};
  list.forEach(function(r, i){ (byCh[r.ch] || (byCh[r.ch] = [])).push({ r: r, i: i }); });
  var h = '';
  Object.keys(byCh).map(Number).sort(function(a, b){ return a - b; }).forEach(function(ch){
    h += '<div class="mt-rec-ch"><div class="mt-rec-cht">' + T('第 {1} 章 · {2}', 'Ch. {1} · {2}', ch + 1, escHtml(disp(mtChTitle(ch) || T('无标题', 'untitled')))) + '</div>';
    byCh[ch].forEach(function(o){
      var r = o.r;
      var title = r.type === 'round' ? T('导师圆桌', 'Mentor roundtable') : mtMentorName(r.mid);
      var leadTxt = '';
      if (r.type === 'round' && r.lead && r.lead.consensus) leadTxt = ' · ' + trunc(r.lead.consensus, 70);
      h += '<div class="mt-rec-item" data-i="' + o.i + '">'
        + '<div class="mt-rec-h"><b>' + escHtml(title) + '</b><span class="muted">' + escHtml(fmtTime(r.ts)) + (r.partial ? ' · ' + T('中途停止', 'stopped early') : '') + '</span></div>'
        + '<div class="mt-rec-q">“' + escHtml(trunc(disp(r.text || ''), 70)) + '”</div>'
        + (r.q ? '<div class="mt-rec-qq">' + T('问：', 'Q: ') + escHtml(trunc(r.q, 80)) + '</div>' : '')
        + (r.type === 'ask' ? '<div class="mt-rec-a">' + escHtml(trunc(disp(r.a || ''), 140)) + '</div>' : (leadTxt ? '<div class="mt-rec-a">' + escHtml(leadTxt) + '</div>' : ''))
        + '<div class="mt-rec-acts"><button type="button" class="lnk" data-act="mtRecView" data-i="' + o.i + '">' + T('查看全文', 'Open') + '</button>'
        + '<button type="button" class="lnk" data-act="mtRecGo" data-ch="' + r.ch + '" data-q="' + escAttr(r.text || '') + '">' + T('回到原句', 'Go to sentence') + '</button></div>'
        + '</div>';
    });
    h += '</div>';
  });
  return h;
}
function mtRoundViewsHTML(views, reviews){
  var ids = ['hist', 'lit', 'sci'], h = '<div class="mt-views">';
  ids.forEach(function(id){
    var v = views && views[id];
    if (!v || !v.text) return;
    var m = mtMentor(id);
    h += '<div class="mt-view mt-v-' + id + '"><div class="mt-v-h"><span class="mt-v-ico">' + escHtml(m.ico || '导') + '</span><b>' + escHtml(T(m.nm[0], m.nm[1])) + '</b><span class="muted">' + escHtml(T(m.short[0], m.short[1])) + '</span></div><div class="bd-ans mt-v-tx">' + escHtml(disp(v.text)).replace(/\n+/g, '<br>') + '</div></div>';
  });
  h += '</div>';
  var rv = reviews || {}, rn = 0;
  ids.forEach(function(id){ if (rv[id] && rv[id].text) rn++; });
  if (rn){
    h += '<div class="mt-rev-wrap"><div class="mt-sec-h">' + T('互评一轮', 'Peer review') + '</div><div class="mt-revs">';
    ids.forEach(function(id){
      var v = rv[id]; if (!v || !v.text) return;
      var m = mtMentor(id);
      h += '<div class="mt-rev"><div class="mt-v-h"><span class="mt-v-ico sm">' + escHtml(m.ico || '导') + '</span><b>' + escHtml(T(m.nm[0], m.nm[1])) + '</b><span class="muted">' + T('互评', 'review') + '</span></div><div class="bd-ans mt-rev-tx">' + escHtml(disp(v.text)).replace(/\n+/g, '<br>') + '</div></div>';
    });
    h += '</div></div>';
  }
  return h;
}
function mtRecView(i){
  var r = (MT_REC.list || [])[i]; if (!r) return;
  var en = LANG === 'en';
  var body = '';
  var head = '<div class="mt-quote"><span class="mt-ch">' + T('第 {1} 章 · {2}', 'Ch. {1} · {2}', r.ch + 1, escHtml(disp(mtChTitle(r.ch)))) + '</span><span class="mt-qt">“' + escHtml(trunc(disp(r.text || ''), 220)) + '”</span></div>';
  if (r.type === 'ask'){
    body = head + '<div class="mt-ans-h"><span class="mt-ans-who">' + escHtml(mtMentorName(r.mid)) + '</span><span class="muted">' + escHtml(fmtTime(r.ts)) + '</span></div>'
      + (r.q ? '<p class="mt-rec-q-full"><b>' + T('问：', 'Q: ') + '</b>' + escHtml(r.q) + '</p>' : '')
      + '<div class="bd-ans mt-ans">' + escHtml(disp(r.a || '')).replace(/\n+/g, '<br>') + '</div>'
      + '<p class="muted">' + T('AI 生成，可能有错误、遗漏或误读，请以原书为准。', 'AI-generated — may be wrong, incomplete or misleading; trust the book.') + '</p>'
      + '<div class="mt-foot"><span class="muted mt-footnote">' + T('本机记录 · 第 {1} 章', 'On-device record · ch. {1}', r.ch + 1) + '</span><div class="mt-foot-btns">'
      + '<button type="button" class="btn small" data-act="mtRecCopy" data-i="' + i + '">' + T('复制回答', 'Copy answer') + '</button>'
      + '<button type="button" class="btn" data-act="mtRecords">' + T('返回记录', 'All records') + '</button>'
      + '<button type="button" class="btn primary" data-act="closeModal">' + T('关闭', 'Close') + '</button></div></div>';
    openModal(T('导师记录 · {1}', 'Mentor record · {1}', mtMentorName(r.mid)), body);
    return;
  }
  body = head + '<div class="mt-ans-h"><span class="mt-ans-who">' + T('导师圆桌', 'Mentor roundtable') + '</span><span class="muted">' + escHtml(fmtTime(r.ts)) + (r.partial ? ' · ' + T('中途停止', 'stopped early') : '') + '</span></div>'
    + (r.q ? '<p class="mt-rec-q-full"><b>' + T('问：', 'Q: ') + '</b>' + escHtml(r.q) + '</p>' : '')
    + mtRoundViewsHTML(r.views, r.reviews)
    + (r.lead ? mtLeadHTML(r.lead, r.ch) : (r.leadRaw ? '<div class="bd-ans mt-ans">' + escHtml(disp(r.leadRaw)).replace(/\n+/g, '<br>') + '</div>' : ''))
    + '<p class="muted">' + T('AI 生成，可能有错误、遗漏或误读，请以原书为准。', 'AI-generated — may be wrong, incomplete or misleading; trust the book.') + '</p>'
    + '<div class="mt-foot"><span class="muted mt-footnote">' + T('本机记录 · 第 {1} 章', 'On-device record · ch. {1}', r.ch + 1) + '</span><div class="mt-foot-btns">'
    + '<button type="button" class="btn small" data-act="rtCopy" data-i="' + i + '">' + T('复制圆桌纪要', 'Copy summary') + '</button>'
    + '<button type="button" class="btn" data-act="mtRecords">' + T('返回记录', 'All records') + '</button>'
    + '<button type="button" class="btn primary" data-act="closeModal">' + T('关闭', 'Close') + '</button></div></div>';
  openModal(T('导师记录 · 导师圆桌', 'Mentor record · Roundtable'), body);
}
function mtRecordsMd(book, list){
  if (!book || !list || !list.length) return '';
  var en = LANG === 'en', L = [];
  if (en){
    L.push('## Mentor circle (AI-generated; may be wrong, incomplete or misleading)', '');
    list.forEach(function(r){
      L.push('### Ch. ' + (r.ch + 1) + ' · ' + mtChTitle(r.ch) + ' — ' + (r.type === 'round' ? 'Mentor roundtable' : mtMentorName(r.mid)) + ' · ' + fmtTime(r.ts), '');
      L.push('- Passage: “' + String(r.text || '').replace(/\s+/g, ' ').slice(0, 220) + '”');
      if (r.q) L.push('- Question: ' + r.q);
      if (r.type === 'ask'){
        L.push('- Answer: ' + String(r.a || '').replace(/\n+/g, ' '));
      } else {
        ['hist', 'lit', 'sci'].forEach(function(id){ var v = r.views && r.views[id]; if (v && v.text) L.push('- ' + mtMentor(id).nm[1] + ': ' + v.text.replace(/\n+/g, ' ')); });
        ['hist', 'lit', 'sci'].forEach(function(id){ var v = r.reviews && r.reviews[id]; if (v && v.text) L.push('- ' + mtMentor(id).nm[1] + ' (review): ' + v.text.replace(/\n+/g, ' ')); });
        if (r.lead){
          if (r.lead.consensus) L.push('- Lead reader — consensus: ' + r.lead.consensus);
          (r.lead.disputes || []).forEach(function(d){ L.push('- Dispute' + (d.between ? ' (' + d.between + ')' : '') + ': ' + d.point); });
          (r.lead.reread || []).forEach(function(x){ L.push('- Re-read: “' + x.quote + '”' + (x.why ? ' — ' + x.why : '')); });
          if (r.lead.question) L.push('- Question for the reader: ' + r.lead.question);
        }
      }
      L.push('');
    });
    return L.join('\n');
  }
  L.push('## 导师团记录（AI 生成，可能有错误、遗漏或误读，请以原书为准）', '');
  list.forEach(function(r){
    L.push('### 第 ' + (r.ch + 1) + ' 章 · ' + mtChTitle(r.ch) + ' —— ' + (r.type === 'round' ? '导师圆桌' : mtMentorName(r.mid)) + ' · ' + fmtTime(r.ts), '');
    L.push('- 原句：“' + String(r.text || '').replace(/\s+/g, ' ').slice(0, 220) + '”');
    if (r.q) L.push('- 提问：' + r.q);
    if (r.type === 'ask'){
      L.push('- 回答：' + String(r.a || '').replace(/\n+/g, ' '));
    } else {
      ['hist', 'lit', 'sci'].forEach(function(id){ var v = r.views && r.views[id]; if (v && v.text) L.push('- ' + mtMentor(id).nm[0] + '：' + v.text.replace(/\n+/g, ' ')); });
      ['hist', 'lit', 'sci'].forEach(function(id){ var v = r.reviews && r.reviews[id]; if (v && v.text) L.push('- ' + mtMentor(id).nm[0] + '（互评）：' + v.text.replace(/\n+/g, ' ')); });
      if (r.lead){
        if (r.lead.consensus) L.push('- 领读员 · 共识：' + r.lead.consensus);
        (r.lead.disputes || []).forEach(function(d){ L.push('- 分歧' + (d.between ? '（' + d.between + '）' : '') + '：' + d.point); });
        (r.lead.reread || []).forEach(function(x){ L.push('- 值得回读：“' + x.quote + '”' + (x.why ? ' —— ' + x.why : '')); });
        if (r.lead.question) L.push('- 留给读者的问题：' + r.lead.question);
      }
    }
    L.push('');
  });
  return L.join('\n');
}
function mtNotesMd(book, en){
  try{
    if (!MT_REC || !MT_REC.list || !MT_REC.list.length) return '';
    if (!book || !MT_REC.list.length) return '';
    var list = MT_REC.list.filter(function(r){
      try{ var bid = (r.key.split(':')[1] || ''); return bid === book.id; }catch(e){ return true; }
    });
    if (!list.length) return '';
    return (en ? '\n' : '') + mtRecordsMd(book, list) + '\n';
  }catch(e){ return ''; }
}
function mtExportRecords(){
  if (!BOOK) return;
  mtLoadRecords().then(function(list){
    if (!list.length){ toast(T('这本书还没有导师记录。', 'No mentor records for this book yet.')); return; }
    downloadText(safeName(BOOK.title) + T('-导师团记录.md', '-mentor-records.md'), '# 《' + BOOK.title + '》' + T('导师团记录', ' — mentor records') + '\n\n> ' + T('由 Emendleaf 1.0 导出。以下内容由 AI 生成，可能有错误、遗漏或误读，请以原书为准。', 'Exported by Emendleaf 1.0. AI-generated — may be wrong, incomplete or misleading; trust the book.') + '\n\n' + mtRecordsMd(BOOK, list) + '\n---\n© 永远的兰兰（Lanlan Eternal）\n', 'text/markdown;charset=utf-8');
    toast(T('已导出导师团记录 Markdown（{1} 条）', 'Exported mentor records ({1})', list.length));
  });
}

/* ================= 0.19 导师圆桌（三位导师 → 互评 → 领读员） ================= */
function mtRoundEst(){
  var st = MT_RT; var rv = st ? st.review : true;
  return rv ? T('预计 7 次调用：3 位导师各答 1 次 + 互评 3 次 + 领读员归纳 1 次（只请三位说看法、不互评时为 4 次）。', 'About 7 calls: 3 mentor views + 3 peer reviews + 1 lead summary (4 calls without peer review).')
    : T('预计 4 次调用：3 位导师各答 1 次 + 领读员归纳 1 次（含互评时为 7 次）。', 'About 4 calls: 3 mentor views + 1 lead summary (7 calls with peer review).');
}
function mtRoundOpen(sent, auto){
  if (!BOOK) return;
  var s = mtCurSent(sent);
  if (!s){ toast(T('先点一句话或选中一段，再开导师圆桌。', 'Tap a sentence or select some text first, then open the roundtable.')); return; }
  if (auto && !mtEnsureAi()) return;
  MT_RT = { sent: s, q: '', review: true, busy: false, stopped: false, stage: '', views: {}, reviews: {}, lead: null, leadRaw: '', err: '', ctls: [], ev: null, ts: 0, saved: false, run: 0, auto: !!auto };
  MT_RT.ev = mtEvidence(s);
  openModal(T('导师团 · 导师圆桌', 'Mentor circle · roundtable'), mtRoundBody());
  if (auto){ try{ mtRoundSend(); }catch(e){} }
}
function mtRoundBody(){
  var st = MT_RT, s = st.sent;
  return '<div id="rtRoot" class="mt-root">'
    + '<p class="muted mt-intro">' + T('历史、文学、科学三位导师先各自独立作答，再互评一轮，最后由领读员归纳共识、分歧与值得回读的句子——像三位懂行的书友一起陪你读这一句，但各自站在自己的学科里。', 'Three mentors — History, Literature, Science — answer independently, review each other once, and a lead reader sums up consensus, disagreements and sentences worth re-reading.') + ' <b>' + T('AI 生成，可能有错误、遗漏或误读，请以原书为准。', 'AI-generated — may be wrong, incomplete or misleading; trust the book.') + '</b></p>'
    + '<div class="mt-quote"><span class="mt-ch">' + T('第 {1} 章 · {2}', 'Ch. {1} · {2}', s.ch + 1, escHtml(disp(mtChTitle(s.ch) || T('无标题', 'untitled')))) + '</span><span class="mt-qt">“' + escHtml(trunc(disp(s.text), 220)) + '”</span></div>'
    + '<label class="ai-lab" for="rtQ">' + T('想问这一句／这一段什么？（可留空：默认请三位导师说说各自会怎么读）', 'What do you want to ask about this passage? (Optional — default: how would each mentor read it?)') + '</label>'
    + '<textarea id="rtQ" class="ai-ta" rows="2" maxlength="500" placeholder="' + escAttr(T('例如：这一段谁最可疑？作者这里的写法是不是在埋线？', 'e.g. who is most suspicious here? is this a planted clue?')) + '">' + escHtml(st.q || '') + '</textarea>'
    + '<div class="mt-rt-ctl"><label class="sw"><input type="checkbox" id="rtReview"' + (st.review ? ' checked' : '') + '> ' + T('互评一轮（三位导师互相回应观点）', 'One peer-review round') + '</label><span class="muted" id="rtEst">' + escHtml(mtRoundEst()) + '</span></div>'
    + '<div id="rtStage" class="mt-stage"></div>'
    + '<div id="rtBox" class="mt-rt-box">' + mtRoundBoxHTML() + '</div>'
    + '<div class="mt-foot" id="rtFoot">' + mtRoundFootHTML() + '</div>'
    + '</div>';
}
function mtRoundBoxHTML(){
  var st = MT_RT; if (!st) return '';
  var ids = ['hist', 'lit', 'sci'], h = '<div class="mt-views">';
  ids.forEach(function(id){ h += '<div class="mt-view mt-v-' + id + '" id="rtV_' + id + '">' + mtRoundViewInner(id) + '</div>'; });
  h += '</div>';
  if (st.review || Object.keys(st.reviews || {}).length) h += '<div class="mt-rev-wrap" id="rtReviews">' + mtRoundReviewsInner() + '</div>';
  if (st.lead || st.leadRaw) h += '<div class="mt-lead" id="rtLead">' + mtRoundLeadInner() + '</div>';
  else {
    var lt = st.stopped ? T('已停止，领读员归纳没有生成。', 'Stopped — no lead-reader summary was generated.')
      : (st.busy ? T('等三位导师看法（和互评）出来，领读员会归纳共识、分歧、值得回读的 2–3 句，再留给你一个问题。', 'Once the three views (and peer reviews) are in, the lead reader gathers consensus, disputes and 2–3 sentences worth re-reading, and leaves you a question.')
      : T('点「⚖ 开始圆桌」后，领读员会在第 3 步归纳共识、分歧与值得回读的句子。', 'Press “⚖ Start roundtable”: at step 3 the lead reader gathers consensus, disputes and passages worth re-reading.'));
    h += '<div class="mt-lead mt-lead-idle" id="rtLead"><div class="mt-lead-h"><span class="mt-v-ico lead">领</span><b>' + T('领读员归纳', 'Lead reader') + '</b><span class="muted">' + T('第 3 步 · 不站队，只收拢三位导师的看法', 'Step 3 · takes no side; gathers the three views') + '</span></div><p class="muted mt-lead-idle-tx">' + lt + '</p></div>';
  }
  return h;
}
function mtRoundViewInner(id){
  var m = mtMentor(id), st = MT_RT;
  var v = (st && st.views && st.views[id]) || null;
  var nm = m.custom ? m.nm[0] : T(m.nm[0], m.nm[1]);
  var body = '';
  if (v && v.err) body = '<p class="bd-err">' + escHtml(v.err) + '</p>';
  else if (v && v.text) body = '<div class="bd-ans mt-v-tx">' + escHtml(v.text).replace(/\n+/g, '<br>') + '</div>' + (v.busy ? '<p class="muted mt-typing">' + T('正在补充…', 'Still writing…') + '</p>' : '');
  else if (v && v.busy) body = '<p class="ai-wait">' + T('正在读这一句…', 'Reading the passage…') + '</p>';
  else body = '<p class="muted mt-v-idle">' + T('等待开始…', 'Waiting to start…') + '</p>';
  return '<div class="mt-v-h"><span class="mt-v-ico">' + escHtml(m.ico || '导') + '</span><b>' + escHtml(nm) + '</b><span class="muted">' + escHtml(m.custom ? mtFocusText(id) : T(m.short[0], m.short[1])) + '</span><span class="mt-v-st" id="rtVs_' + id + '"></span></div><div class="mt-v-body" id="rtVb_' + id + '">' + body + '</div>';
}
function mtRoundSync(){
  var st = MT_RT; if (!st) return;
  var box = $('#rtBox'); if (box) box.innerHTML = mtRoundBoxHTML();
  mtRoundStageSync();
  var ft = $('#rtFoot'); if (ft) ft.innerHTML = mtRoundFootHTML();
}
function mtRoundViewSync(id){
  var st = MT_RT; if (!st) return;
  var el = $('#rtVb_' + id); if (!el) return;
  var v = st.views[id] || {};
  if (v.err) el.innerHTML = '<p class="bd-err">' + escHtml(v.err) + '</p>';
  else if (v.text){
    el.innerHTML = '<div class="bd-ans mt-v-tx">' + escHtml(v.text).replace(/\n+/g, '<br>') + '</div>' + (v.busy ? '<p class="muted mt-typing">' + T('正在补充…', 'Still writing…') + '</p>' : '');
  } else if (v.busy) el.innerHTML = '<p class="ai-wait">' + T('正在读这一句…', 'Reading the passage…') + '</p>';
  else el.innerHTML = '<p class="muted mt-v-idle">' + T('等待开始…', 'Waiting to start…') + '</p>';
}
function mtRoundReviewsInner(){
  var st = MT_RT; if (!st) return '';
  var en = LANG === 'en';
  var ids = ['hist', 'lit', 'sci'], h = '<div class="mt-sec-h">' + T('互评一轮 · 导师之间相互回应', 'Peer review · the mentors respond to each other') + '</div><div class="mt-revs">';
  ids.forEach(function(id){
    var m = mtMentor(id), v = (st.reviews && st.reviews[id]) || null;
    var others = ids.filter(function(x){ return x !== id; }).map(function(x){ var mo = mtMentor(x); return T(mo.nm[0], mo.nm[1]); }).join(en ? ', ' : '、');
    var body = '';
    if (v && v.err) body = '<p class="bd-err">' + escHtml(v.err) + '</p>';
    else if (v && v.text) body = '<div class="bd-ans mt-rev-tx">' + escHtml(v.text).replace(/\n+/g, '<br>') + '</div>';
    else if (v && v.busy) body = '<p class="ai-wait">' + T('正在看另外两位的看法…', 'Reading the other views…') + '</p>';
    else body = '<p class="muted">' + (st.stage === 'views' ? T('等三位说完看法再开始…', 'Starts after all three views are in…') : T('等待…', 'Waiting…')) + '</p>';
    h += '<div class="mt-rev" id="rtRv_' + id + '"><div class="mt-v-h"><span class="mt-v-ico sm">' + escHtml(m.ico || '导') + '</span><b>' + escHtml(T(m.nm[0], m.nm[1])) + '</b><span class="muted">' + T('互评 · 回应', 'review · responds to') + ' ' + escHtml(others) + '</span></div><div id="rtRb_' + id + '">' + body + '</div></div>';
  });
  h += '</div>';
  return h;
}
function mtRoundReviewSync(id){
  var st = MT_RT; if (!st) return;
  var wrap = $('#rtReviews'); if (!wrap){ var box = $('#rtBox'); if (box){ box.innerHTML = mtRoundBoxHTML(); return; } }
  var el = $('#rtRb_' + id); if (!el) return;
  var v = st.reviews[id] || {};
  if (v.err) el.innerHTML = '<p class="bd-err">' + escHtml(v.err) + '</p>';
  else if (v.text) el.innerHTML = '<div class="bd-ans mt-rev-tx">' + escHtml(v.text).replace(/\n+/g, '<br>') + '</div>';
  else if (v.busy) el.innerHTML = '<p class="ai-wait">' + T('正在看另外两位的看法…', 'Reading the other views…') + '</p>';
}
function mtLeadParse(txt){
  var s = String(txt || '').trim().replace(/^```[a-zA-Z]*\s*\n?/, '').replace(/\n?```\s*$/, '').trim();
  var a = s.indexOf('{'), b = s.lastIndexOf('}'), o = null;
  if (a >= 0 && b > a){ try{ o = JSON.parse(s.slice(a, b + 1)); }catch(e){ o = null; } }
  if (!o || typeof o !== 'object' || Array.isArray(o)) return { consensus: s.slice(0, 1200), disputes: [], reread: [], question: '', raw: true };
  function str(x, n){ return String(x == null ? '' : x).replace(/\s+/g, ' ').trim().slice(0, n || 400); }
  var d = [];
  if (Array.isArray(o.disputes)) o.disputes.forEach(function(x){
    if (!x) return;
    if (typeof x === 'string'){ if (x.trim()) d.push({ between: '', point: str(x, 200) }); return; }
    var pt = str(x.point, 200); if (pt) d.push({ between: str(x.between, 48), point: pt });
  });
  var r = [];
  if (Array.isArray(o.reread)) o.reread.forEach(function(x){
    if (!x) return;
    if (typeof x === 'string'){ if (x.trim()) r.push({ quote: str(x, 160), why: '' }); return; }
    var q = str(x.quote, 160).replace(/^[“”"「」]+|[“”"「」]+$/g, ''); if (q) r.push({ quote: q, why: str(x.why, 110) });
  });
  return { consensus: str(o.consensus, 900), disputes: d.slice(0, 4), reread: r.slice(0, 3), question: str(o.question, 220), raw: false };
}
function mtLeadHTML(ld, prefCh){
  if (!ld) return '';
  var h = '<div class="mt-lead-h"><span class="mt-v-ico lead">领</span><b>' + T('领读员归纳', 'Lead reader') + '</b><span class="muted">' + T('不站队 · 只收拢三位导师的看法', 'Takes no side · gathers the three views') + '</span></div>';
  if (ld.raw) h += '<div class="bd-ans mt-lead-tx">' + escHtml(ld.consensus || '').replace(/\n+/g, '<br>') + '</div><p class="muted">' + T('（领读员这次没按约定格式回，以上为原文。）', '(The lead reader did not use the agreed format; raw reply above.)') + '</p>';
  else {
    h += '<div class="mt-lead-sec"><div class="mt-lead-lab">' + T('共识', 'Consensus') + '</div><div class="bd-ans">' + escHtml(ld.consensus || T('（无）', '(none)')).replace(/\n+/g, '<br>') + '</div></div>';
    if (ld.disputes && ld.disputes.length){
      h += '<div class="mt-lead-sec"><div class="mt-lead-lab">' + T('分歧与侧重', 'Disagreements &amp; emphases') + '</div><ul class="mt-lead-ul">'
        + ld.disputes.map(function(d){ return '<li>' + (d.between ? '<b>' + escHtml(d.between) + '</b>：' : '') + escHtml(d.point) + '</li>'; }).join('') + '</ul></div>';
    }
    if (ld.reread && ld.reread.length){
      h += '<div class="mt-lead-sec"><div class="mt-lead-lab">' + T('值得回读', 'Worth re-reading') + '</div>'
        + ld.reread.map(function(x){
            var qch = mtFindQuoteCh(x.quote, prefCh);
            var found = String((BOOK && BOOK.chapters[qch] && BOOK.chapters[qch].text) || '').indexOf(String(x.quote || '').slice(0, 8)) >= 0;
            return '<div class="mt-lead-rr">'
              + (found ? '<button type="button" class="mt-q lnk" data-act="mtQuote" data-ch="' + qch + '" data-q="' + escAttr(x.quote) + '">“' + escHtml(trunc(x.quote, 90)) + '”</button>' : '<span class="mt-q off">“' + escHtml(trunc(x.quote, 90)) + '”</span>')
              + (x.why ? '<span class="muted">' + escHtml(x.why) + '</span>' : '') + '</div>';
          }).join('') + '</div>';
    }
    if (ld.question) h += '<div class="mt-lead-sec mt-lead-q"><div class="mt-lead-lab">' + T('留给读者的问题', 'A question for you') + '</div><p>' + escHtml(ld.question) + '</p></div>';
  }
  return h;
}
function mtRoundLeadInner(){
  var st = MT_RT; if (!st) return '';
  var l = st.lead;
  if (!l) return '';
  var h = '';
  if (l.busy && !(l.raw && l.data)) h += '<div class="mt-lead-h"><span class="mt-v-ico lead">领</span><b>' + T('领读员', 'Lead reader') + '</b><span class="muted">' + T('正在收拢三位导师的看法…', 'Gathering the three views…') + '</span></div><div class="bd-ans mt-lead-tx" id="rtLeadRaw">' + escHtml(l.raw || '').replace(/\n+/g, '<br>') + '</div>';
  if (l.data){
    h += mtLeadHTML(l.data, st.sent ? st.sent.ch : cur.ch);
    h += '<div class="mt-lead-acts"><button type="button" class="btn small" data-act="rtLeadCopy">' + T('复制归纳', 'Copy summary') + '</button><button type="button" class="btn small" data-act="rtLeadExport">' + T('导出归纳 Markdown', 'Export summary (Markdown)') + '</button></div>';
  }
  if (l.err) h += '<p class="bd-err">' + escHtml(l.err) + '</p>';
  return h;
}
function mtRoundLeadSyncRaw(){
  var st = MT_RT; if (!st || !st.lead) return;
  var el = $('#rtLeadRaw'); if (el) el.innerHTML = escHtml(st.lead.raw || '').replace(/\n+/g, '<br>');
}
function mtRoundLeadSync(){
  var st = MT_RT; if (!st) return;
  var wrap = $('#rtLead');
  if (!wrap){ var box = $('#rtBox'); if (box){ box.innerHTML = mtRoundBoxHTML(); } }
  else wrap.innerHTML = mtRoundLeadInner();
  var ft = $('#rtFoot'); if (ft) ft.innerHTML = mtRoundFootHTML();
}
function mtRoundStageSync(){
  var st = MT_RT; if (!st) return;
  var el = $('#rtStage'); if (!el) return;
  var txt = '';
  if (st.stopped) txt = T('已停止。', 'Stopped.');
  else if (!st.busy) txt = st.err ? st.err : (st.lead && st.lead.done ? T('圆桌完成。结果会自动存到本机「导师记录」。', 'Roundtable complete. Saved on this device under “Mentor records”.') : '');
  else if (st.stage === 'views') txt = T('第 1 步 / 共 3 步：三位导师各自独立作答…（3 次调用）', 'Step 1 of 3: the three mentors answer independently… (3 calls)');
  else if (st.stage === 'review') txt = T('第 2 步 / 共 3 步：三位导师互评一轮…（3 次调用）', 'Step 2 of 3: peer review… (3 calls)');
  else if (st.stage === 'lead') txt = T('第 3 步 / 共 3 步：领读员归纳共识、分歧与值得回读…（1 次调用）', 'Step 3 of 3: the lead reader gathers consensus, disputes and passages to re-read… (1 call)');
  if (!st.busy && st.stopped) txt = T('已停止。', 'Stopped.');
  if (!st.busy && st.err && st.err !== txt) txt = txt ? txt + ' ' + st.err : st.err;
  el.textContent = txt;
  el.className = 'mt-stage' + (st.err && !st.busy ? ' err' : (st.busy ? ' on' : ''));
}
function mtRoundFootHTML(){
  var st = MT_RT; if (!st) return '';
  var busy = st.busy;
  var done = !!(st.lead && st.lead.done && st.lead.data);
  var hasViews = Object.keys(st.views || {}).some(function(k){ return st.views[k] && st.views[k].text; });
  return '<span class="muted mt-footnote">' + T('只发所选句段、离线检索原句与已有观点；不发全书、不带设备标识；费用由你选的接口计。结果自动按「书 + 章 + 句」存在本机。', 'Only this passage, related sentences found offline and mentor views are sent; never the whole book, no device identifiers; your provider bills you. Saved on this device per book + chapter + sentence.') + '</span>'
    + '<div class="mt-foot-btns">'
    + (done || (hasViews && !busy) ? '<button type="button" class="btn small" data-act="rtCopy">' + T('复制纪要', 'Copy summary') + '</button>' : '')
    + (done || (hasViews && !busy) ? '<button type="button" class="btn small" data-act="rtSaveNote">' + T('存成想法（导师）', 'Save as note (Mentor)') + '</button>' : '')
    + (done || (hasViews && !busy) ? '<button type="button" class="btn small" data-act="rtExport">' + T('导出 Markdown', 'Export Markdown') + '</button>' : '')
    + (busy ? '<button type="button" class="btn small danger" data-act="rtStop">' + T('停止', 'Stop') + '</button>' : '')
    + '<button type="button" class="btn" data-act="closeModal">' + T('关闭', 'Close') + '</button>'
    + '<button type="button" class="btn primary" data-act="rtStart"' + (busy ? ' disabled' : '') + '>' + T('⚖ 开始圆桌', '⚖ Start roundtable') + '</button>'
    + '</div>';
}
function mtRoundViewMsgs(ev, q, m){
  var en = LANG === 'en';
  var user = (en ? 'Context and evidence:\n' : '原文上下文与离线检索到的依据：\n') + mtEvidenceBlock(ev)
    + (en ? '\n\nQuestion for the roundtable: ' + mtQuestionOf(q, en) : '\n\n圆桌的问题：' + mtQuestionOf(q, false));
  return [{ role: 'system', content: mtRoundViewSys(m) }, { role: 'user', content: user }];
}
function mtRoundReviewMsgs(ev, q, m, views){
  var en = LANG === 'en';
  var others = ['hist', 'lit', 'sci'].filter(function(x){ return x !== m.id; }).map(function(x){ return mtMentor(x); });
  var othersText = '';
  ['hist', 'lit', 'sci'].forEach(function(id){
    if (id === m.id) return;
    var v = views && views[id];
    if (!v || !v.text) return;
    othersText += '【' + (en ? mtMentor(id).nm[1] : mtMentor(id).nm[0]) + '】\n' + v.text + '\n\n';
  });
  var user = (en ? 'Context and evidence:\n' : '原文上下文与离线检索到的依据：\n') + mtEvidenceBlock(ev)
    + (en ? '\n\nRoundtable question: ' + mtQuestionOf(q, en) : '\n\n圆桌的问题：' + mtQuestionOf(q, false))
    + (en ? '\n\nYour own earlier view:\n' : '\n\n你自己刚才的看法：\n') + ((views && views[m.id] && views[m.id].text) || '')
    + (en ? '\n\nThe other two mentors’ views:\n' : '\n\n另外两位导师的看法：\n') + othersText
    + (en ? '\nNow give your peer review.' : '\n现在请给出你的互评。');
  return [{ role: 'system', content: mtRoundReviewSys(m, others) }, { role: 'user', content: user }];
}
function mtRoundLeadMsgs(ev, q, views, reviews){
  var en = LANG === 'en';
  var user = (en ? 'Context and evidence:\n' : '原文上下文与离线检索到的依据：\n') + mtEvidenceBlock(ev)
    + (en ? '\n\nRoundtable question: ' + mtQuestionOf(q, en) : '\n\n圆桌的问题：' + mtQuestionOf(q, false))
    + (en ? '\n\nMentor views:\n' : '\n\n三位导师的看法：\n') + mtViewsText(views, en)
    + (reviews && Object.keys(reviews).length ? ((en ? '\n\nPeer reviews:\n' : '\n\n互评：\n') + mtReviewText(reviews, en)) : '')
    + (en ? '\n\nNow produce the lead reader JSON only.' : '\n\n现在只输出领读员的 JSON。');
  return [{ role: 'system', content: mtRoundLeadSys() }, { role: 'user', content: user }];
}
function mtRoundSend(){
  var st = MT_RT; if (!st || !BOOK || st.busy) return;
  if (!mtEnsureAi()) return;
  var qEl = $('#rtQ'); if (qEl) st.q = String(qEl.value || '').trim().slice(0, 500);
  var cb = $('#rtReview'); if (cb) st.review = !!cb.checked;
  st.busy = true; st.stopped = false; st.stage = 'views'; st.views = {}; st.reviews = {}; st.lead = null; st.leadRaw = ''; st.err = ''; st.ts = 0; st.saved = false; st.ctls = [];
  var run = ++st.run;
  st.ev = mtEvidence(st.sent);
  function alive(){ return MT_RT === st && st.run === run; }
  function stopped(){ return !alive() || st.stopped; }
  function newCtl(){ var c = null; try{ c = window.AbortController ? new AbortController() : null; }catch(e){ c = null; } if (c) st.ctls.push(c); return c; }
  mtRoundSync();
  function runOne(store, id, msgs, temp, onDelta){
    var ctl = newCtl();
    store[id] = { text: '', busy: true, err: '' };
    return mtStream(msgs, { temperature: temp, timeout: 120000, ctl: ctl, isStop: stopped }, function(d, full){
      if (!alive()) return;
      store[id].text = full; onDelta(id);
    }).then(function(r){
      if (!alive()) return;
      store[id].busy = false;
      store[id].text = String(r.text || store[id].text || '').trim();
      onDelta(id);
    }).catch(function(err){
      if (!alive()) return;
      store[id].busy = false;
      store[id].err = st.stopped ? T('已停止。', 'Stopped.') : aiErrText(err);
      onDelta(id);
    });
  }
  var ids = ['hist', 'lit', 'sci'];
  (async function(){
    try{
      await Promise.all(ids.map(function(id){
        return runOne(st.views, id, mtRoundViewMsgs(st.ev, st.q, mtMentor(id)), 0.65, function(mid){ if (alive()) mtRoundViewSync(mid); });
      }));
      if (stopped()) return;
      var anyView = ids.some(function(id){ return st.views[id] && st.views[id].text; });
      if (!anyView) throw new Error('allviews');
      st.ts = Date.now();
      if (st.review){
        st.stage = 'review'; mtRoundStageSync();
        var rbox = $('#rtReviews'); if (rbox) rbox.innerHTML = mtRoundReviewsInner();
        await Promise.all(ids.map(function(id){
          var ctl = newCtl();
          st.reviews[id] = { text: '', busy: true, err: '' };
          return mtStream(mtRoundReviewMsgs(st.ev, st.q, mtMentor(id), st.views), { temperature: 0.55, timeout: 120000, ctl: ctl, isStop: stopped }, function(d, full){
            if (!alive()) return; st.reviews[id].text = full; mtRoundReviewSync(id);
          }).then(function(r){
            if (!alive()) return; st.reviews[id].busy = false; st.reviews[id].text = String(r.text || st.reviews[id].text || '').trim(); mtRoundReviewSync(id);
          }).catch(function(err){
            if (!alive()) return; st.reviews[id].busy = false; st.reviews[id].err = st.stopped ? T('已停止。', 'Stopped.') : aiErrText(err); mtRoundReviewSync(id);
          });
        }));
        if (stopped()) return;
      }
      st.stage = 'lead'; mtRoundStageSync();
      var lbox = $('#rtLead'); if (lbox) lbox.innerHTML = '';
      st.lead = { busy: true, done: false, data: null, raw: '', err: '' };
      mtRoundSync();
      var ctlL = newCtl();
      var lr = await mtStream(mtRoundLeadMsgs(st.ev, st.q, st.views, st.reviews), { temperature: 0.3, timeout: 120000, ctl: ctlL, isStop: stopped }, function(d, full){
        if (!alive()) return; st.lead.raw = full; mtRoundLeadSyncRaw();
      });
      if (stopped()) return;
      st.lead.busy = false; st.lead.done = true; st.lead.raw = String(lr.text || st.lead.raw || '').trim();
      st.lead.data = mtLeadParse(st.lead.raw);
      st.ts = Date.now();
      mtRoundLeadSync(); mtRoundStageSync();
      mtRoundSaveSt(st, false);
    }catch(err){
      if (!alive()) return;
      st.err = (err && err.message === 'allviews') ? T('三位导师都没给出回答：检查接口或稍后再试。', 'All three mentors failed to answer — check the endpoint or try again.') : aiErrText(err);
    }finally{
      if (alive()){
        st.busy = false;
        if (!st.saved){
          var hv = Object.keys(st.views || {}).some(function(k){ return st.views[k] && st.views[k].text; });
          if (hv){ st.ts = st.ts || Date.now(); mtRoundSaveSt(st, true); }
        }
        mtRoundStageSync();
        var ft = $('#rtFoot'); if (ft) ft.innerHTML = mtRoundFootHTML();
        var est = $('#rtEst'); if (est){ var cb2 = $('#rtReview'); if (cb2) st.review = !!cb2.checked; est.textContent = mtRoundEst(); }
      }
    }
  })();
}
function mtRoundStop(){
  var st = MT_RT; if (!st) return;
  st.stopped = true; st.busy = false;
  if (st.lead && st.lead.busy && !st.lead.data){ st.lead = null; st.leadRaw = ''; }
  (st.ctls || []).forEach(function(c){ try{ if (c) c.abort(); }catch(e){} });
  st.ctls = [];
  var anyView = Object.keys(st.views || {}).some(function(k){ return st.views[k] && st.views[k].text; });
  if (anyView && !st.saved){ st.ts = st.ts || Date.now(); mtRoundSaveSt(st, true); }
  mtRoundSync();
  mtRoundStageSync();
}
function mtRoundSaveSt(st, isPartial){
  if (!BOOK || !st || !st.sent) return;
  var has = Object.keys(st.views || {}).some(function(k){ return st.views[k] && st.views[k].text; });
  if (!has) return;
  var s = st.sent;
  var views = {}, reviews = {};
  ['hist', 'lit', 'sci'].forEach(function(id){
    if (st.views[id] && st.views[id].text) views[id] = { name: mtMentorName(id), text: String(st.views[id].text).slice(0, 2600) };
    if (st.reviews[id] && st.reviews[id].text) reviews[id] = { name: mtMentorName(id), text: String(st.reviews[id].text).slice(0, 2000) };
  });
  var rec = { q: st.q || '', ts: st.ts || Date.now(), ch: s.ch, p: s.p, s: s.s, e: s.e, text: String(s.text || '').slice(0, 400), views: views, reviews: reviews, lead: (st.lead && st.lead.data) ? st.lead.data : null, leadRaw: (st.lead && st.lead.raw ? String(st.lead.raw).slice(0, 3000) : ''), partial: !!isPartial };
  if (st.saved) return;
  st.saved = true;
  mtPushRecord(mtRoundStoreKey(s), rec, rec);
}
function mtRoundCopy(){
  var st = MT_RT; if (!st) return;
  var txt = mtRoundRecordText(st.sent, { q: st.q, views: st.views, reviews: st.reviews, lead: (st.lead && st.lead.data) ? st.lead.data : null, leadRaw: st.lead ? st.lead.raw : '' });
  if (!txt){ toast(T('还没有可复制的内容。', 'Nothing to copy yet.')); return; }
  copyPlain(txt, T('已复制圆桌纪要', 'Roundtable summary copied.'));
}
function mtRoundRecordText(s, r){
  var L = [];
  L.push(T('【导师圆桌】', '[Mentor roundtable]') + '《' + BOOK.title + '》' + T('第 {1} 章 · {2}', 'Ch. {1} · {2}', s.ch + 1, mtChTitle(s.ch)));
  L.push(T('原句：', 'Passage: ') + '“' + String(s.text || '') + '”');
  if (r.q) L.push(T('提问：', 'Question: ') + r.q);
  ['hist', 'lit', 'sci'].forEach(function(id){ var v = r.views && r.views[id]; if (v && v.text) L.push('【' + mtMentorName(id) + '】' + v.text); });
  ['hist', 'lit', 'sci'].forEach(function(id){ var v = r.reviews && r.reviews[id]; if (v && v.text) L.push('【' + mtMentorName(id) + ' · ' + T('互评', 'review') + '】' + v.text); });
  var ld = (r.lead && r.lead.data) ? r.lead.data : r.lead;
  if (ld && (ld.consensus || (ld.disputes && ld.disputes.length) || (ld.reread && ld.reread.length) || ld.question)){
    L.push('【' + T('领读员', 'Lead reader') + '】');
    if (ld.consensus) L.push(T('共识：', 'Consensus: ') + ld.consensus);
    (ld.disputes || []).forEach(function(d){ L.push(T('分歧', 'Dispute') + (d.between ? '（' + d.between + '）' : '') + '：' + d.point); });
    (ld.reread || []).forEach(function(x){ L.push(T('值得回读：', 'Re-read: ') + '“' + x.quote + '”' + (x.why ? ' —— ' + x.why : '')); });
    if (ld.question) L.push(T('留给读者的问题：', 'Question for you: ') + ld.question);
  } else if (r.leadRaw) L.push(r.leadRaw);
  L.push(T('（AI 生成，可能有错误、遗漏或误读，请以原书为准。）', '(AI-generated — may be wrong, incomplete or misleading; trust the book.)'));
  return L.join('\n');
}
function mtRoundSaveNote(){
  var st = MT_RT; if (!st || !st.sent) return;
  var any = Object.keys(st.views || {}).some(function(k){ return st.views[k] && st.views[k].text; });
  if (!any){ toast(T('圆桌还没开始，或还没有内容。', 'The roundtable has not produced anything yet.')); return; }
  var ld = st.lead && st.lead.data;
  var note = '【导师圆桌】' + (st.q ? '问：' + st.q + '\n' : '') + (ld ? mtLeadNote(ld) : mtRoundRecordText(st.sent, { q: st.q, views: st.views, reviews: st.reviews, lead: null, leadRaw: st.lead ? st.lead.raw : '' }));
  var ok = mtSaveToMark(st.sent, note, '导师');
  if (ok) toast(T('已把圆桌纪要存成想法（带「导师」标签）', 'Roundtable saved as a note (tagged “Mentor”)'), 2600);
  else toast(T('原文位置对不上，没能存成想法。可以复制纪要另存。', 'The text position no longer matches. Copy the summary instead.'), 3000);
}
function mtLeadNote(ld){
  if (!ld) return '';
  var L = [];
  if (ld.consensus) L.push('共识：' + ld.consensus);
  (ld.disputes || []).forEach(function(d){ L.push('分歧' + (d.between ? '（' + d.between + '）' : '') + '：' + d.point); });
  (ld.reread || []).forEach(function(x){ L.push('值得回读：“' + x.quote + '”' + (x.why ? ' —— ' + x.why : '')); });
  if (ld.question) L.push('留给读者的问题：' + ld.question);
  return L.join('\n').slice(0, 1800);
}
function mtRoundExport(){
  var st = MT_RT; if (!st || !st.sent) return;
  var any = Object.keys(st.views || {}).some(function(k){ return st.views[k] && st.views[k].text; });
  if (!any){ toast(T('圆桌还没有内容可导出。', 'Nothing to export from the roundtable yet.')); return; }
  var ld = st.lead && st.lead.data;
  var body = '# 《' + BOOK.title + '》' + T('导师圆桌', ' — mentor roundtable') + '\n\n> ' + T('由 Emendleaf 1.0 导出。AI 生成，可能有错误、遗漏或误读，请以原书为准。', 'Exported by Emendleaf 1.0. AI-generated — may be wrong, incomplete or misleading; trust the book.') + '\n\n'
    + mtRoundRecordText(st.sent, { q: st.q, views: st.views, reviews: st.reviews, lead: ld, leadRaw: st.lead ? st.lead.raw : '' }) + '\n\n---\n© 永远的兰兰（Lanlan Eternal）\n';
  downloadText(safeName(BOOK.title) + T('-导师圆桌.md', '-mentor-roundtable.md'), body, 'text/markdown;charset=utf-8');
  toast(T('已导出导师圆桌 Markdown', 'Roundtable exported as Markdown'));
}
/* ---------- 1.0.0 追加：选区直达圆桌 / 领读员归纳导出 / 整本阅读笔记 ---------- */
function mtLeadPlainText(s, ld, q, en){
  if (!s || !ld) return '';
  var L = [], ch = (typeof s.ch === 'number') ? s.ch : 0;
  var bt = (BOOK && BOOK.title) || '';
  var ct = (BOOK && BOOK.chapters && BOOK.chapters[ch] && BOOK.chapters[ch].title) || '';
  if (en){
    L.push('[Lead reader summary] 《' + bt + '》 Ch. ' + (ch + 1) + (ct ? ' · ' + ct : ''));
    L.push('Passage: “' + String(s.text || '') + '”');
    if (q) L.push('Question: ' + q);
    if (ld.raw){ L.push(String(ld.consensus || '').trim()); }
    else {
      if (ld.consensus) L.push('Consensus: ' + ld.consensus);
      (ld.disputes || []).forEach(function(d){ L.push('Dispute' + (d.between ? ' (' + d.between + ')' : '') + ': ' + d.point); });
      (ld.reread || []).forEach(function(x){ L.push('Re-read: “' + x.quote + '”' + (x.why ? ' — ' + x.why : '')); });
      if (ld.question) L.push('A question for you: ' + ld.question);
    }
    L.push('(AI-generated — may be wrong, incomplete or misleading; trust the book.)');
    return L.join('\n');
  }
  L.push('【领读员归纳】《' + bt + '》第 ' + (ch + 1) + ' 章' + (ct ? ' · ' + ct : ''));
  L.push('原句：“' + String(s.text || '') + '”');
  if (q) L.push('提问：' + q);
  if (ld.raw){ L.push(String(ld.consensus || '').trim()); }
  else {
    if (ld.consensus) L.push('共识：' + ld.consensus);
    (ld.disputes || []).forEach(function(d){ L.push('分歧' + (d.between ? '（' + d.between + '）' : '') + '：' + d.point); });
    (ld.reread || []).forEach(function(x){ L.push('值得回读：“' + x.quote + '”' + (x.why ? ' —— ' + x.why : '')); });
    if (ld.question) L.push('留给读者的问题：' + ld.question);
  }
  L.push('（AI 生成，可能有错误、遗漏或误读，请以原书为准。）');
  return L.join('\n');
}
function mtLeadSummaryMd(s, ld, q, en){
  if (!s || !ld) return '';
  var L = [], ch = (typeof s.ch === 'number') ? s.ch : 0, today = '';
  try{ var d0 = new Date(); today = d0.getFullYear() + '-' + ('0' + (d0.getMonth() + 1)).slice(-2) + '-' + ('0' + d0.getDate()).slice(-2); }catch(e){}
  var bt = (BOOK && BOOK.title) || '';
  var ct = (BOOK && BOOK.chapters && BOOK.chapters[ch] && BOOK.chapters[ch].title) || '';
  if (en){
    L.push('# 《' + bt + '》 — Lead reader summary', '');
    L.push('> Exported by Emendleaf 1.0' + (today ? ' · ' + today : '') + '. AI-generated — may be wrong, incomplete or misleading; trust the original text.', '');
    L.push('- Chapter: Ch. ' + (ch + 1) + (ct ? ' · ' + ct : ''));
    L.push('- Passage: “' + String(s.text || '') + '”');
    if (q) L.push('- Question: ' + q);
    L.push('');
    if (ld.raw){ L.push('## Lead reader (raw reply)', '', String(ld.consensus || '').trim(), ''); }
    else {
      L.push('## Consensus', '', String(ld.consensus || '—').trim(), '');
      if (ld.disputes && ld.disputes.length){ L.push('## Disagreements & emphases', ''); ld.disputes.forEach(function(d){ L.push('- ' + (d.between ? '**' + d.between + '** — ' : '') + d.point); }); L.push(''); }
      if (ld.reread && ld.reread.length){ L.push('## Worth re-reading', ''); ld.reread.forEach(function(x){ L.push('- “' + x.quote + '”' + (x.why ? ' — ' + x.why : '')); }); L.push(''); }
      if (ld.question){ L.push('## A question for you', '', ld.question, ''); }
    }
    L.push('---', '© 永远的兰兰 (Lanlan Eternal)');
    return L.join('\n');
  }
  L.push('# 《' + bt + '》领读员归纳', '');
  L.push('> 由 Emendleaf 1.0 导出' + (today ? ' · ' + today : '') + '。AI 生成，可能有错误、遗漏或误读，请以原书为准。', '');
  L.push('- 章节：第 ' + (ch + 1) + ' 章' + (ct ? ' · ' + ct : ''));
  L.push('- 原句：“' + String(s.text || '') + '”');
  if (q) L.push('- 提问：' + q);
  L.push('');
  if (ld.raw){ L.push('## 领读员（原始回复）', '', String(ld.consensus || '').trim(), ''); }
  else {
    L.push('## 共识', '', String(ld.consensus || '（无）').trim(), '');
    if (ld.disputes && ld.disputes.length){ L.push('## 分歧与侧重', ''); ld.disputes.forEach(function(d){ L.push('- ' + (d.between ? '**' + d.between + '** —— ' : '') + d.point); }); L.push(''); }
    if (ld.reread && ld.reread.length){ L.push('## 值得回读', ''); ld.reread.forEach(function(x){ L.push('- “' + x.quote + '”' + (x.why ? ' —— ' + x.why : '')); }); L.push(''); }
    if (ld.question){ L.push('## 留给读者的问题', '', ld.question, ''); }
  }
  L.push('---', '© 永远的兰兰（Lanlan Eternal）');
  return L.join('\n');
}
function mtLeadCopy(){
  var st = MT_RT;
  if (!st || !st.sent || !st.lead || !st.lead.data){ toast(T('领读员归纳还没出来。', 'The lead reader summary is not ready yet.')); return; }
  copyPlain(mtLeadPlainText(st.sent, st.lead.data, st.q, LANG === 'en'), T('已复制领读员归纳', 'Lead reader summary copied.'));
}
function mtLeadExport(){
  var st = MT_RT;
  if (!st || !st.sent || !st.lead || !st.lead.data){ toast(T('领读员归纳还没出来。', 'The lead reader summary is not ready yet.')); return; }
  var ch = (typeof st.sent.ch === 'number') ? st.sent.ch : 0;
  var en = LANG === 'en';
  var fn = en ? safeName(BOOK.title) + '-lead-summary-ch' + (ch + 1) + '.md' : safeName(BOOK.title) + '-领读员归纳-第' + (ch + 1) + '章.md';
  downloadText(fn, mtLeadSummaryMd(st.sent, st.lead.data, st.q, en), 'text/markdown;charset=utf-8');
  toast(T('已导出领读员归纳 Markdown', 'Lead reader summary exported as Markdown'));
}
function leadRoundList(list){
  var out = [], seen = {};
  (list || []).forEach(function(r){
    if (!r || r.type !== 'round' || !r.lead) return;
    var ld = (r.lead && r.lead.data) ? r.lead.data : r.lead;
    if (!ld || !(ld.consensus || (ld.disputes && ld.disputes.length) || (ld.reread && ld.reread.length) || ld.question)) return;
    var k = (typeof r.ch === 'number' ? r.ch : 0) + ':' + (r.p || 0) + ':' + (r.s || 0) + ':' + (r.e || 0);
    var ts = r.ts || 0;
    if (seen[k] && (seen[k].r.ts || 0) >= ts) return;
    seen[k] = { r: r, ld: ld, ts: ts };
  });
  Object.keys(seen).forEach(function(k){ out.push(seen[k]); });
  out.sort(function(a, b){ return (a.r.ch - b.r.ch) || (a.r.p - b.r.p) || (a.r.s - b.r.s) || ((a.r.ts || 0) - (b.r.ts || 0)); });
  return out;
}
function bookNoteMd(book, list, en){
  if (!book) return '';
  var items = leadRoundList(list);
  if (!items.length) return '';
  var L = [], today = '';
  try{ var d0 = new Date(); today = d0.getFullYear() + '-' + ('0' + (d0.getMonth() + 1)).slice(-2) + '-' + ('0' + d0.getDate()).slice(-2); }catch(e){}
  function cht(ch){ return (book.chapters && book.chapters[ch] && book.chapters[ch].title) || ''; }
  if (en){
    L.push('# 《' + (book.title || '') + '》 — Reading notes (lead reader summaries)', '');
    L.push('> Compiled by Emendleaf 1.0' + (today ? ' · ' + today : '') + '. AI-generated (mentor roundtable · lead reader summaries) — may be wrong, incomplete or misleading; trust the original text.', '');
    L.push('> ' + items.length + ' lead reader ' + (items.length === 1 ? 'summary' : 'summaries') + ', in chapter and text order; when a passage was discussed more than once, the latest one is kept.', '');
    var byChE = {};
    items.forEach(function(o){ (byChE[o.r.ch] || (byChE[o.r.ch] = [])).push(o); });
    Object.keys(byChE).map(Number).sort(function(a, b){ return a - b; }).forEach(function(ch){
      L.push('## Ch. ' + (ch + 1) + (cht(ch) ? ' · ' + cht(ch) : ''), '');
      byChE[ch].forEach(function(o, i){
        var r = o.r, ld = o.ld;
        L.push('### ' + (i + 1) + '. “' + String(r.text || '').replace(/\s+/g, ' ').slice(0, 110) + '”', '');
        if (r.q) L.push('- Question: ' + r.q);
        if (ld.raw){ L.push('', String(ld.consensus || '').trim(), ''); return; }
        if (ld.consensus) L.push('- Consensus: ' + ld.consensus);
        (ld.disputes || []).forEach(function(d){ L.push('- Dispute' + (d.between ? ' (' + d.between + ')' : '') + ': ' + d.point); });
        (ld.reread || []).forEach(function(x){ L.push('- Re-read: “' + x.quote + '”' + (x.why ? ' — ' + x.why : '')); });
        if (ld.question) L.push('- Question for you: ' + ld.question);
        L.push('');
      });
    });
    L.push('---', '© 永远的兰兰 (Lanlan Eternal)');
    return L.join('\n');
  }
  L.push('# 《' + (book.title || '') + '》阅读笔记', '');
  L.push('> 由 Emendleaf 1.0 汇总' + (today ? ' · ' + today : '') + '。内容由 AI 生成（导师圆桌 · 领读员归纳），可能有错误、遗漏或误读，请以原书为准。', '');
  L.push('> 共 ' + items.length + ' 段领读员归纳，按章节与原文顺序排列；同一句如果开过多次圆桌，取最新一次。', '');
  var byChZ = {};
  items.forEach(function(o){ (byChZ[o.r.ch] || (byChZ[o.r.ch] = [])).push(o); });
  Object.keys(byChZ).map(Number).sort(function(a, b){ return a - b; }).forEach(function(ch){
    L.push('## 第 ' + (ch + 1) + ' 章' + (cht(ch) ? ' · ' + cht(ch) : ''), '');
    byChZ[ch].forEach(function(o, i){
      var r = o.r, ld = o.ld;
      L.push('### ' + (i + 1) + '. “' + String(r.text || '').replace(/\s+/g, ' ').slice(0, 110) + '”', '');
      if (r.q) L.push('- 提问：' + r.q);
      if (ld.raw){ L.push('', String(ld.consensus || '').trim(), ''); return; }
      if (ld.consensus) L.push('- 共识：' + ld.consensus);
      (ld.disputes || []).forEach(function(d){ L.push('- 分歧' + (d.between ? '（' + d.between + '）' : '') + '：' + d.point); });
      (ld.reread || []).forEach(function(x){ L.push('- 值得回读：“' + x.quote + '”' + (x.why ? ' —— ' + x.why : '')); });
      if (ld.question) L.push('- 留给读者的问题：' + ld.question);
      L.push('');
    });
  });
  L.push('---', '© 永远的兰兰（Lanlan Eternal）');
  return L.join('\n');
}
async function exportLeadNote(){
  if (!BOOK) return;
  try{ await mtLoadRecords(); }catch(e){}
  var list = (MT_REC && MT_REC.book === BOOK.id && MT_REC.list) ? MT_REC.list : [];
  var items = leadRoundList(list);
  if (!items.length){ toast(T('这本书还没有「领读员归纳」可以汇总。先在正文里选中一段，点「导师圆桌」开一次。', 'No lead reader summaries to compile yet. Select a passage and open the roundtable first.'), 3600); return; }
  var en = LANG === 'en';
  downloadText(safeName(BOOK.title) + T('-阅读笔记.md', '-reading-notes.md'), bookNoteMd(BOOK, list, en), 'text/markdown;charset=utf-8');
  toast(T('已汇总 {1} 段领读员归纳 → 阅读笔记 Markdown', 'Compiled {1} lead summaries into reading notes (Markdown)', items.length));
}
function mtRoundHistoryOpen(){
  if (!BOOK) return;
  openModal(T('导师圆桌 · 历史', 'Roundtables · history'), '<div id="mtRecBox" class="mt-rec-box"><p class="ai-wait">' + T('正在读取本机记录…', 'Loading records…') + '</p></div><div class="mt-foot"><span class="muted mt-footnote">' + T('只显示这本书的圆桌记录，存在这台设备上。', 'Only roundtables for this book; stored on this device.') + '</span><div class="mt-foot-btns"><button type="button" class="btn small" data-act="mtExportNote">' + T('汇总成阅读笔记', 'Compile reading notes') + '</button><button type="button" class="btn" data-act="closeModal">' + T('关闭', 'Close') + '</button></div></div>');
  mtLoadRecords().then(function(list){
    var box = $('#mtRecBox'); if (!box) return;
    var rounds = (list || []).filter(function(r){ return r.type === 'round'; });
    box.innerHTML = mtRecordsListHTML(rounds.map(function(r){ var o = {}; for (var k in r) o[k] = r[k]; return o; }));
  });
}
function mtRoundHistoryView(i){
  mtLoadRecords().then(function(list){
    var rounds = (list || []).filter(function(r){ return r.type === 'round'; });
    var r = rounds[i]; if (!r) return;
    var gi = (MT_REC.list || []).indexOf(r);
    if (gi >= 0) mtRecView(gi);
  });
}

/* ================= 0.20 整书引领：章节思考题 / 读后复盘 / 苏格拉底式追问 ================= */
function mtTrim(s, n){ s = String(s || ''); return s.length > n ? s.slice(0, n) : s; }
function mtQzStoreKey(ci){ return 'mtz:' + BOOK.id + ':' + ci; }
function mtBookStoreKey(){ return 'mtb:' + BOOK.id; }

function mtQuizOpen(ci){
  if (!BOOK) return;
  ci = (typeof ci === 'number' && BOOK.chapters[ci]) ? ci : cur.ch;
  MT_QUIZ = { ch: ci, qs: [], busy: false, err: '', ctl: null, stopped: false, loaded: false, seq: 0, open: { hint: {}, ref: {} } };
  openModal(T('章节思考题', 'Chapter questions'), '<div id="mqRoot" class="mt-root"></div>');
  (async function(){
    if (!MT_QUIZ || MT_QUIZ.ch !== ci) return;
    var cached = null;
    try{ cached = await auxGet(mtQzStoreKey(ci)); }catch(e){}
    if (MT_QUIZ && MT_QUIZ.ch === ci && cached && cached.qs && cached.qs.length){
      MT_QUIZ.qs = cached.qs; MT_QUIZ.loaded = true; mtQuizRender(); return;
    }
    MT_QUIZ.loaded = true;
    if (aiReady()) mtQuizRun(false); else mtQuizRender();
  })();
}
function mtQuizMaterials(ci){
  var ch = BOOK.chapters[ci] || {title: '', text: ''};
  var en = LANG === 'en', L = [];
  if (en){
    L.push('Book: ' + (BOOK.title || '') + (BOOK.author ? ' — ' + BOOK.author : ''));
    L.push('Chapter ' + (ci + 1) + ': ' + (ch.title || ''));
    var pk = PACK_CI[ci];
    if (pk){
      if (pk.guide) L.push('Pre-read guide (AI-generated, for reference only): ' + String(pk.guide).slice(0, 400));
      if (pk.notes && pk.notes.length) L.push('Pre-read notes: ' + pk.notes.slice(0, 6).map(function(n){ return '[' + (n.kind || '') + '] ' + String(n.text).slice(0, 100); }).join(' / '));
    }
    L.push('Chapter text (excerpt, first part only):\n' + mtTrim(ch.text, 2600));
    return L.join('\n');
  }
  L.push('书名：《' + (BOOK.title || '') + '》' + (BOOK.author ? '　作者：' + BOOK.author : ''));
  L.push('第 ' + (ci + 1) + ' 章：' + (ch.title || ''));
  var pk2 = PACK_CI[ci];
  if (pk2){
    if (pk2.guide) L.push('已有的预读导读（AI 生成，仅供参考）：' + String(pk2.guide).slice(0, 400));
    if (pk2.notes && pk2.notes.length) L.push('已有的预读旁注：' + pk2.notes.slice(0, 6).map(function(n){ return '【' + (n.kind || '') + '】' + String(n.text).slice(0, 100); }).join(' / '));
  }
  L.push('本章原文节选（只截取前一部分，不是全书）：\n' + mtTrim(ch.text, 2600));
  return L.join('\n');
}
function mtQuizSys(){
  if (LANG === 'en') return [
    'You are a trio of reading mentors (History, Literature, Science) designing 3 “think first” questions for one chapter of a book, so the reader reads with questions in mind or reflects after reading.',
    'Reply with ONLY a JSON object (no markdown fence, no commentary):',
    '{"qs":[{"q":"question (1-2 sentences, open-ended, not rote recall)","hint":"where to look or how to think (under 30 words)","ref":"a reference line of thought (60-130 words), grounded in the chapter excerpt and pre-read notes; say plainly it is a reference, not the one right answer"}]}',
    'Rules: exactly 3 questions. Q1 about what happens / who is present (comprehension); Q2 about a character’s motive, implication or an echo (inference); Q3 about evaluating, questioning or connecting to the reader’s own experience. Use only the material given; do not invent later plot. No markdown, all in English.'
  ].join('\n');
  return [
    '你是导师团（历史、文学、科学三位导师一起），要为书里的这一章出 3 道“先想再看”的思考题，让读者带着问题读，或读完回想。',
    '只输出一个 JSON 对象（不要 Markdown 代码块，不要多余解释）：',
    '{"qs":[{"q":"问题（1–2 句，开放，不考死记硬背）","hint":"提示：往哪里想、回到哪里找（30 字内）","ref":"参考思路（60–130 字），依据本章原文和已有预读材料；要说明这是参考，不是唯一标准答案"}]}',
    '要求：正好 3 题。第 1 题问“发生了什么 / 谁在场”（理解）；第 2 题问“人物为什么这样、前后怎么呼应”（推断）；第 3 题问“你怎么评价、质疑或联系自己”（评价）。只用给出的原文节选和预读材料，不要编造后文情节。不要用 Markdown，全部用简体中文。'
  ].join('\n');
}
function mtQuizRun(force){
  var qz = MT_QUIZ; if (!qz || !BOOK || qz.busy) return;
  if (!mtEnsureAi()) return;
  qz.busy = true; qz.err = ''; qz.stopped = false; qz.qs = []; qz.open = { hint: {}, ref: {} };
  var seq = ++qz.seq;
  try{ qz.ctl = window.AbortController ? new AbortController() : null; }catch(e){ qz.ctl = null; }
  mtQuizRender();
  var ci = qz.ch;
  var msgs = [{ role: 'system', content: mtQuizSys() }, { role: 'user', content: mtQuizMaterials(ci) }];
  mtStream(msgs, { temperature: 0.6, timeout: 120000, ctl: qz.ctl, isStop: function(){ return qz.stopped; } }, function(){ }).then(function(r){
    if (!MT_QUIZ || MT_QUIZ.seq !== seq) return;
    qz.busy = false; qz.ctl = null;
    var out = mtParseQuiz(r.text || '');
    if (!out.length) throw new Error('badquiz');
    qz.qs = out;
    try{ auxPut(mtQzStoreKey(ci), { qs: out, ts: Date.now(), ci: ci }); }catch(e){}
    mtQuizRender();
  }).catch(function(err){
    if (!MT_QUIZ || MT_QUIZ.seq !== seq) return;
    qz.busy = false; qz.ctl = null;
    qz.err = qz.stopped ? T('已停止。', 'Stopped.') : ((err && err.message === 'badquiz') ? T('返回的思考题格式看不懂，可以再出一次或换更强的模型。', 'The reply was not in the expected question format; try again or use a stronger model.') : aiErrText(err));
    var ok = false;
    try{ ok = /引号|json/i.test(JSON.stringify(err || {})); }catch(e){}
    mtQuizRender();
  });
}
function mtParseQuiz(txt){
  var s = String(txt || '').trim().replace(/^```[a-zA-Z]*\s*\n?/, '').replace(/\n?```\s*$/, '').trim();
  var a = s.indexOf('{'), b = s.lastIndexOf('}'), o = null;
  if (a >= 0 && b > a){ try{ o = JSON.parse(s.slice(a, b + 1)); }catch(e){ o = null; } }
  if (!o || !Array.isArray(o.qs)) return [];
  function str(x, n){ return String(x == null ? '' : x).replace(/\s+/g, ' ').trim().slice(0, n || 400); }
  var out = [];
  o.qs.forEach(function(x){
    if (!x) return;
    if (typeof x === 'string'){ var q0 = str(x, 300); if (q0) out.push({ q: q0, hint: '', ref: '' }); return; }
    var q = str(x.q, 300); if (q) out.push({ q: q, hint: str(x.hint, 160), ref: str(x.ref, 500) });
  });
  return out.slice(0, 5);
}
function mtQuizRender(){
  var box = $('#mqRoot'); if (!box) return;
  var qz = MT_QUIZ;
  if (!qz){ box.innerHTML = ''; return; }
  var ci = qz.ch, en = LANG === 'en';
  var h = '<p class="muted mt-intro">' + T('这一章的思考题：先自己想或回原文找，再点「看提示」和「看导师参考」。', 'Questions for this chapter: think or look in the text first, then open the hint and the mentor’s reference.') + ' <b>' + T('参考思路由 AI 生成，不是标准答案，可能有错误、遗漏或误读，请以原书为准。', 'Reference lines are AI-generated, not the one right answer, and may be wrong, incomplete or misleading; trust the book.') + '</b></p>'
    + '<div class="mt-quote"><span class="mt-ch">' + T('第 {1} 章 · {2}', 'Ch. {1} · {2}', ci + 1, escHtml(disp(mtChTitle(ci) || T('无标题', 'untitled')))) + '</span></div>';
  if (qz.busy){
    h += '<p class="ai-wait">' + T('导师团正在根据本章原文与已有预读出题…（最多约 120 秒）', 'The mentors are writing questions from this chapter and its pre-read pack… (up to about 120 s)') + '</p>';
  }
  if (qz.err) h += '<p class="bd-err">' + escHtml(qz.err) + '</p>';
  if (!qz.busy && !qz.qs.length && !qz.err){
    h += '<p class="muted">' + T('还没有配置 AI 接口。点「AI 接口设置」填一个（可以领免费的），或在 Windows 版或安卓版下载离线伴读模型。', 'No AI endpoint configured yet. Open “AI settings” to add one (free keys available), or download the offline companion in the Windows or Android build.') + '</p>';
  }
  if (qz.qs.length){
    h += '<div class="mt-qz-list">' + qz.qs.map(function(x, i){
      var hintOpen = !!(qz.open.hint && qz.open.hint[i]);
      var refOpen = !!(qz.open.ref && qz.open.ref[i]);
      return '<div class="mt-qz"><div class="mt-qz-h"><span class="mt-qz-n">Q' + (i + 1) + '</span><div class="mt-qz-q">' + escHtml(disp(x.q)) + '</div></div>'
        + (x.hint ? '<div class="mt-qz-hint' + (hintOpen ? '' : ' hidden') + '" id="mqH' + i + '"><b>' + T('提示：', 'Hint: ') + '</b>' + escHtml(disp(x.hint)) + '</div>' : '')
        + '<div class="mt-qz-acts">'
        + (x.hint ? '<button type="button" class="btn small" data-act="mqHint" data-i="' + i + '">' + (hintOpen ? T('收起提示', 'Hide hint') : T('看提示', 'Show hint')) + '</button>' : '')
        + (x.ref ? '<button type="button" class="btn small" data-act="mqRef" data-i="' + i + '">' + (refOpen ? T('收起参考', 'Hide reference') : T('看导师参考', 'Show reference')) + '</button>' : '')
        + '</div>'
        + (x.ref ? '<div class="mt-qz-ref' + (refOpen ? '' : ' hidden') + '" id="mqR' + i + '"><div class="bd-ans">' + escHtml(disp(x.ref)).replace(/\n+/g, '<br>') + '</div><p class="muted">' + T('参考思路，不是唯一答案；可能有错误、遗漏或误读，请以原书为准。', 'A reference line, not the only answer; may be wrong, incomplete or misleading — trust the book.') + '</p></div>' : '')
        + '</div>';
    }).join('') + '</div>';
    h += '<p class="muted">' + T('已存在本机；下次打开这一章直接可看。', 'Saved on this device; opens straight away next time.') + '</p>';
  }
  h += '<div class="mt-foot"><span class="muted mt-footnote">' + T('只发本章原文节选与已有预读材料（不发全书、不带设备标识）；费用由你选的接口计。', 'Only an excerpt of this chapter and its existing pre-read material are sent (never the whole book, no device identifiers); your provider bills you.') + '</span><div class="mt-foot-btns">'
    + (qz.qs.length ? '<button type="button" class="btn small" data-act="mqCopy">' + T('复制题目', 'Copy questions') + '</button>' : '')
    + (qz.busy ? '<button type="button" class="btn small danger" data-act="mqStop">' + T('停止', 'Stop') + '</button>' : '')
    + '<button type="button" class="btn" data-act="closeModal">' + T('关闭', 'Close') + '</button>'
    + '<button type="button" class="btn primary" data-act="mqAgain"' + (qz.busy ? ' disabled' : '') + '>' + (qz.qs.length ? T('重新出题', 'New questions') : T('✦ 出题', '✦ Make questions')) + '</button>'
    + '</div></div>';
  box.innerHTML = h;
}
function mtQuizToggle(kind, i, btn){
  var qz = MT_QUIZ; if (!qz) return;
  qz.open = qz.open || { hint: {}, ref: {} };
  if (!qz.open[kind]) qz.open[kind] = {};
  qz.open[kind][i] = !qz.open[kind][i];
  var on = !!qz.open[kind][i];
  var el = $((kind === 'hint' ? '#mqH' : '#mqR') + i);
  if (el) el.classList.toggle('hidden', !on);
  if (btn) btn.textContent = kind === 'hint' ? (on ? T('收起提示', 'Hide hint') : T('看提示', 'Show hint')) : (on ? T('收起参考', 'Hide reference') : T('看导师参考', 'Show reference'));
}
function mtQuizStop(){
  var qz = MT_QUIZ; if (!qz) return;
  qz.stopped = true;
  try{ if (qz.ctl) qz.ctl.abort(); }catch(e){}
  qz.busy = false;
  if (!qz.qs.length) qz.err = T('已停止。', 'Stopped.');
  mtQuizRender();
}
function mtQuizCopy(){
  var qz = MT_QUIZ; if (!qz || !qz.qs.length) return;
  var L = [T('《{1}》第 {2} 章 · {3} 思考题', 'Questions for “{1}”, ch. {2} · {3}', BOOK.title || '', qz.ch + 1, mtChTitle(qz.ch))];
  qz.qs.forEach(function(x, i){
    L.push((i + 1) + '. ' + x.q);
    if (x.hint) L.push('   ' + T('提示：', 'Hint: ') + x.hint);
    if (x.ref) L.push('   ' + T('参考：', 'Reference: ') + x.ref);
  });
  L.push(T('（AI 生成，不是标准答案，可能有错误、遗漏或误读。）', '(AI-generated, not the one right answer, and may be wrong, incomplete or misleading.)'));
  copyPlain(L.join('\n'), T('已复制思考题', 'Questions copied.'));
}

/* ---------- 读后复盘（整书） ---------- */
function mtReviewOpen(){
  if (!BOOK) return;
  MT_BOOKR = { busy: false, err: '', data: null, raw: '', ctl: null, stopped: false, seq: 0, loaded: false };
  openModal(T('读后复盘', 'Book review'), '<div id="mtBrRoot" class="mt-root"></div>');
  (async function(){
    var br = MT_BOOKR; if (!br) return;
    var cached = null;
    try{ cached = await auxGet(mtBookStoreKey()); }catch(e){}
    if (!MT_BOOKR) return;
    br.loaded = true;
    if (cached && cached.data){ br.data = cached.data; mtReviewRender(); return; }
    if (aiReady()) mtReviewRun(false); else mtReviewRender();
  })();
}
function mtReviewMaterials(){
  var en = LANG === 'en', L = [];
  var chars = [];
  try{
    if (MODEL && MODEL.chars) MODEL.chars.slice(0, 12).forEach(function(c){
      chars.push(c.name + (c.aliases && c.aliases.length ? '（' + c.aliases.slice(0, 2).join('、') + '）' : '') + (LANG === 'en' ? ' ×' + (c.count || 0) : ' 出现约 ' + (c.count || 0) + ' 次'));
    });
  }catch(e){}
  if (en){
    L.push('Book: ' + (BOOK.title || '') + (BOOK.author ? ' — ' + BOOK.author : ''));
    L.push('Chapters (' + BOOK.chapters.length + '):');
    BOOK.chapters.slice(0, 200).forEach(function(c, i){ L.push('- Ch. ' + (i + 1) + ': ' + (c.title || '')); });
    if (chars.length) L.push('Main characters (offline analysis): ' + chars.join('; '));
    var notes = [];
    Object.keys(PACK_CI || {}).forEach(function(ci){
      var p = PACK_CI[ci]; if (!p) return;
      var bits = [];
      if (p.summary) bits.push('summary: ' + String(p.summary).slice(0, 180));
      if (p.guide) bits.push('guide: ' + String(p.guide).slice(0, 140));
      (p.notes || []).slice(0, 2).forEach(function(n){ bits.push('note: ' + String(n.text || '').slice(0, 90)); });
      if (bits.length) notes.push('- Ch. ' + (+ci + 1) + ': ' + bits.join(' | '));
    });
    if (notes.length) L.push('Existing pre-read material (AI-generated, for reference only):\n' + notes.join('\n'));
    else L.push('No pre-read packs exist yet; use only chapter titles, main characters and common knowledge of how novels work.');
    return L.join('\n');
  }
  L.push('书名：《' + (BOOK.title || '') + '》' + (BOOK.author ? '　作者：' + BOOK.author : ''));
  L.push('章节目录（共 ' + BOOK.chapters.length + ' 章）：');
  BOOK.chapters.slice(0, 200).forEach(function(c, i){ L.push('- 第 ' + (i + 1) + ' 章：' + (c.title || '')); });
  if (chars.length) L.push('主要人物（离线分析）：' + chars.join('；'));
  var notes2 = [];
  Object.keys(PACK_CI || {}).forEach(function(ci){
    var p = PACK_CI[ci]; if (!p) return;
    var bits = [];
    if (p.summary) bits.push('小结：' + String(p.summary).slice(0, 180));
    if (p.guide) bits.push('导读：' + String(p.guide).slice(0, 140));
    (p.notes || []).slice(0, 2).forEach(function(n){ bits.push('旁注：' + String(n.text || '').slice(0, 90)); });
    if (bits.length) notes2.push('- 第 ' + (+ci + 1) + ' 章：' + bits.join('；'));
  });
  if (notes2.length) L.push('已有的伴读预读材料（AI 生成，仅供参考）：\n' + notes2.join('\n'));
  else L.push('还没有预读包；只能依据章节目录、主要人物和对小说的常识来谈，不要假装读过正文。');
  return L.join('\n');
}
function mtReviewSys(){
  if (LANG === 'en') return [
    'You are the reading mentor trio (History, Literature, Science) doing a post-reading review of one book with the reader.',
    'You receive the book title, author, chapter titles, main characters and any existing pre-read summaries/notes — NOT the full text. Base everything on this material and common literary/historical knowledge; where the material is too thin, say so instead of inventing plot.',
    'Reply with ONLY a JSON object (no markdown fence, no commentary):',
    '{"overview":"120-220 words: the main arc / question of the book as far as the material shows","threads":[{"name":"thread or theme","note":"how it develops (under 25 words)"}],"people":[{"name":"character","note":"their role or change (under 25 words)"}],"reread":[{"quote":"a line worth re-reading, copied VERBATIM from the material given; empty array if none","why":"why (under 20 words)"}],"questions":["2-4 open questions for the reader"],"next":"one suggestion for what to read or think next (under 25 words)"}',
    'Rules: 2-4 threads, up to 5 people, 2-4 questions; no markdown, plain English.'
  ].join('\n');
  return [
    '你是导师团（历史、文学、科学三位导师一起），陪读者读完这本书后做一次「读后复盘」。',
    '你会收到书名、作者、章节目录、主要人物，以及已有的预读小结／旁注——不是全书原文。请只依据这些材料和常识来谈；材料太少就直说，不要编造情节。',
    '只输出一个 JSON 对象（不要 Markdown 代码块，不要多余解释）：',
    '{"overview":"120–220 字：按现有材料看，这本书的主线／核心问题是什么","threads":[{"name":"线索或主题","note":"它在书里怎么展开（25 字内）"}],"people":[{"name":"人物名","note":"TA 的作用或变化（25 字内）"}],"reread":[{"quote":"值得回读的原句，必须逐字摘自已给出的材料；没有就给空数组","why":"理由（20 字内）"}],"questions":["留给读者的思考题（2–4 条）"],"next":"下一步可以怎么读或想什么（25 字内）"}',
    '要求：threads 2–4 条，people 最多 5 位，questions 2–4 条；不要用 Markdown，全部用简体中文。'
  ].join('\n');
}
function mtReviewRun(force){
  var br = MT_BOOKR; if (!br || !BOOK || br.busy) return;
  if (!mtEnsureAi()) return;
  br.busy = true; br.err = ''; br.stopped = false; br.data = null; br.raw = '';
  var seq = ++br.seq;
  try{ br.ctl = window.AbortController ? new AbortController() : null; }catch(e){ br.ctl = null; }
  mtReviewRender();
  var msgs = [{ role: 'system', content: mtReviewSys() }, { role: 'user', content: mtReviewMaterials() }];
  mtStream(msgs, { temperature: 0.5, timeout: 120000, ctl: br.ctl, isStop: function(){ return br.stopped; } }, function(){ }).then(function(r){
    if (!MT_BOOKR || MT_BOOKR.seq !== seq) return;
    br.busy = false; br.ctl = null;
    br.raw = String(r.text || '').trim();
    var pd = mtParseReview(br.raw);
    if (!pd || !pd.overview){ br.data = null; throw new Error('badreview'); }
    br.data = pd;
    try{ auxPut(mtBookStoreKey(), { data: br.data, ts: Date.now(), text: br.raw }); }catch(e){}
    mtReviewRender();
  }).catch(function(err){
    if (!MT_BOOKR || MT_BOOKR.seq !== seq) return;
    br.busy = false; br.ctl = null;
    br.err = br.stopped ? T('已停止。', 'Stopped.') : ((err && err.message === 'badreview') ? T('复盘返回的格式看不懂，可以再试一次或换更强的模型。', 'The review was not in the expected format; try again or use a stronger model.') : aiErrText(err));
    mtReviewRender();
  });
}
function mtParseReview(txt){
  var s = String(txt || '').trim().replace(/^```[a-zA-Z]*\s*\n?/, '').replace(/\n?```\s*$/, '').trim();
  var a = s.indexOf('{'), b = s.lastIndexOf('}'), o = null;
  if (a >= 0 && b > a){ try{ o = JSON.parse(s.slice(a, b + 1)); }catch(e){ o = null; } }
  if (!o || typeof o !== 'object') return { overview: s.slice(0, 1500), threads: [], people: [], reread: [], questions: [], next: '', raw: true };
  function str(x, n){ return String(x == null ? '' : x).replace(/\s+/g, ' ').trim().slice(0, n || 300); }
  function arr(key, fields){ var out = []; if (Array.isArray(o[key])) o[key].forEach(function(x){ if (!x) return; if (typeof x === 'string'){ if (x.trim()){ var t = {}; t[fields[0]] = str(x, 200); out.push(t); } return; } var obj = {}; var ok = false; fields.forEach(function(f){ obj[f] = str(x[f], 300); if (obj[f]) ok = true; }); if (ok) out.push(obj); }); return out; }
  var threads = []; if (Array.isArray(o.threads)) o.threads.forEach(function(x){ if (!x) return; if (typeof x === 'string'){ if (x.trim()) threads.push({ name: str(x, 80), note: '' }); return; } var nm = str(x.name, 80), nt = str(x.note, 200); if (nm || nt) threads.push({ name: nm || nt.slice(0, 12), note: nt }); });
  var people = []; if (Array.isArray(o.people)) o.people.forEach(function(x){ if (!x) return; if (typeof x === 'string'){ if (x.trim()) people.push({ name: str(x, 60), note: '' }); return; } var nm = str(x.name, 60), nt = str(x.note, 160); if (nm || nt) people.push({ name: nm || nt.slice(0, 12), note: nt }); });
  var rr = []; if (Array.isArray(o.reread)) o.reread.forEach(function(x){ if (!x) return; if (typeof x === 'string'){ if (x.trim()) rr.push({ quote: str(x, 160), why: '' }); return; } var q = str(x.quote, 160).replace(/^[“”"「」]+|[“”"「」]+$/g, ''); if (q) rr.push({ quote: q, why: str(x.why, 110) }); });
  var qs = []; if (Array.isArray(o.questions)) o.questions.forEach(function(x){ var v = str(x, 220); if (v) qs.push(v); });
  return { overview: str(o.overview, 1500), threads: threads.slice(0, 6), people: people.slice(0, 8), reread: rr.slice(0, 4), questions: qs.slice(0, 6), next: str(o.next, 200), raw: false };
}
function mtReviewRender(){
  var box = $('#mtBrRoot'); if (!box) return;
  var br = MT_BOOKR; if (!br || !BOOK) { box.innerHTML = ''; return; }
  var h = '<p class="muted mt-intro">' + T('读后复盘只发书名、章节目录、主要人物与已有的预读小结／旁注，不发全书原文。', 'The post-reading review sends only the title, chapter list, main characters and existing pre-read summaries/notes — never the full text.') + ' <b>' + T('AI 生成，可能有错误、遗漏或误读，请以原书为准。', 'AI-generated — may be wrong, incomplete or misleading; trust the book.') + '</b></p>'
    + '<div class="mt-quote"><span class="mt-ch">' + escHtml(disp(BOOK.title || '')) + (BOOK.author ? ' · ' + escHtml(disp(BOOK.author)) : '') + '</span><span class="muted">' + T('共 {1} 章 · 已预读 {2} 章', '{1} chapters · {2} pre-read', BOOK.chapters.length, Object.keys(PACK_CI || {}).length) + '</span></div>';
  if (br.busy) h += '<p class="ai-wait">' + T('导师团正在根据目录与预读材料做读后复盘…（最多约 120 秒）', 'The mentors are writing a post-reading review from the outline and pre-read material… (up to about 120 s)') + '</p>';
  if (br.err) h += '<p class="bd-err">' + escHtml(br.err) + '</p>';
  if (!br.busy && !br.data && !br.err) h += '<p class="muted">' + T('还没有配置 AI 接口。点「AI 接口设置」填一个，或在 Windows 版或安卓版下载离线伴读模型。', 'No AI endpoint configured yet. Open “AI settings”, or download the offline companion in the Windows or Android build.') + '</p>';
  var d = br.data;
  if (d){
    if (d.raw) h += '<div class="bd-ans mt-ans">' + escHtml(disp(d.overview || '')).replace(/\n+/g, '<br>') + '</div>';
    else {
      if (d.overview) h += '<div class="mt-sec"><div class="mt-sec-h">' + T('主线回顾', 'Overview') + '</div><div class="bd-ans">' + escHtml(disp(d.overview)).replace(/\n+/g, '<br>') + '</div></div>';
      if (d.threads && d.threads.length){
        h += '<div class="mt-sec"><div class="mt-sec-h">' + T('线索与主题', 'Threads &amp; themes') + '</div><ul class="mt-lead-ul">' + d.threads.map(function(x){ return '<li><b>' + escHtml(disp(x.name || '')) + '</b>' + (x.note ? '：' + escHtml(disp(x.note)) : '') + '</li>'; }).join('') + '</ul></div>';
      }
      if (d.people && d.people.length){
        h += '<div class="mt-sec"><div class="mt-sec-h">' + T('人物', 'People') + '</div><ul class="mt-lead-ul">' + d.people.map(function(x){ return '<li><b>' + escHtml(disp(x.name || '')) + '</b>' + (x.note ? '：' + escHtml(disp(x.note)) : '') + '</li>'; }).join('') + '</ul></div>';
      }
      if (d.reread && d.reread.length){
        h += '<div class="mt-sec"><div class="mt-sec-h">' + T('值得回读（点原句可跳回）', 'Worth re-reading (tap to jump)') + '</div><div class="mt-lead-rrs">'
          + d.reread.map(function(x){
              var qch = mtFindQuoteCh(x.quote, cur.ch);
              var found = String((BOOK.chapters[qch] && BOOK.chapters[qch].text) || '').indexOf(String(x.quote || '').slice(0, 8)) >= 0;
              return '<div class="mt-lead-rr">'
                + (found ? '<button type="button" class="mt-q lnk" data-act="mtQuote" data-ch="' + qch + '" data-q="' + escAttr(x.quote) + '">“' + escHtml(trunc(x.quote, 90)) + '”</button>' : '<span class="mt-q off">“' + escHtml(trunc(x.quote, 90)) + '”</span>')
                + (x.why ? '<span class="muted">' + escHtml(disp(x.why)) + '</span>' : '') + '</div>';
            }).join('') + '</div></div>';
      }
      if (d.questions && d.questions.length){
        h += '<div class="mt-sec"><div class="mt-sec-h">' + T('留给你的问题', 'Questions for you') + '</div><ul class="mt-lead-ul">' + d.questions.map(function(x){ return '<li>' + escHtml(disp(x)) + '</li>'; }).join('') + '</ul></div>';
      }
      if (d.next) h += '<div class="mt-sec"><div class="mt-sec-h">' + T('下一步', 'Next') + '</div><p>' + escHtml(disp(d.next)) + '</p></div>';
    }
    h += '<p class="muted">' + T('已存在本机；读完全书可再点「重新复盘」更新。', 'Saved on this device; press “Review again” after finishing the book to refresh.') + '</p>';
  }
  h += '<div class="mt-foot"><span class="muted mt-footnote">' + T('只发目录、人物名与已有预读小结（不发全书、不带设备标识）；费用由你选的接口计。', 'Only the outline, character names and existing pre-read summaries are sent (never the full text, no device identifiers); your provider bills you.') + '</span><div class="mt-foot-btns">'
    + (d ? '<button type="button" class="btn small" data-act="mtReviewCopy">' + T('复制复盘', 'Copy review') + '</button><button type="button" class="btn small" data-act="mtReviewExport">' + T('导出 Markdown', 'Export Markdown') + '</button>' : '')
    + (br.busy ? '<button type="button" class="btn small danger" data-act="mtReviewStop">' + T('停止', 'Stop') + '</button>' : '')
    + '<button type="button" class="btn" data-act="closeModal">' + T('关闭', 'Close') + '</button>'
    + '<button type="button" class="btn primary" data-act="mtReviewRun"' + (br.busy ? ' disabled' : '') + '>' + (d ? T('重新复盘', 'Review again') : T('✦ 开始复盘', '✦ Start review')) + '</button>'
    + '</div></div>';
  box.innerHTML = h;
}
function mtReviewStop(){
  var br = MT_BOOKR; if (!br) return;
  br.stopped = true;
  try{ if (br.ctl) br.ctl.abort(); }catch(e){}
  br.busy = false;
  if (!br.data) br.err = T('已停止。', 'Stopped.');
  mtReviewRender();
}
function mtReviewText(){
  var br = MT_BOOKR; if (!br || !br.data) return '';
  var d = br.data, L = [];
  L.push(T('《{1}》读后复盘', 'Post-reading review — {1}', BOOK.title || ''));
  if (d.raw) L.push(d.overview || '');
  else {
    if (d.overview) L.push(T('主线回顾：', 'Overview: ') + d.overview);
    (d.threads || []).forEach(function(x){ L.push(T('线索「{1}」：', 'Thread “{1}”: ', x.name || '') + (x.note || '')); });
    (d.people || []).forEach(function(x){ L.push(T('人物「{1}」：', 'Person “{1}”: ', x.name || '') + (x.note || '')); });
    (d.reread || []).forEach(function(x){ L.push(T('值得回读：', 'Re-read: ') + '“' + x.quote + '”' + (x.why ? ' —— ' + x.why : '')); });
    (d.questions || []).forEach(function(x, i){ L.push(T('问题 {1}：', 'Q{1}: ', i + 1) + x); });
    if (d.next) L.push(T('下一步：', 'Next: ') + d.next);
  }
  L.push(T('（AI 生成，可能有错误、遗漏或误读，请以原书为准。）', '(AI-generated — may be wrong, incomplete or misleading; trust the book.)'));
  return L.join('\n');
}
function mtReviewCopy(){
  var t = mtReviewText(); if (!t) return;
  copyPlain(t, T('已复制读后复盘', 'Review copied.'));
}
function mtReviewExport(){
  var t = mtReviewText(); if (!t) return;
  downloadText(safeName(BOOK.title) + T('-读后复盘.md', '-book-review.md'), '# ' + T('《{1}》读后复盘', 'Post-reading review — {1}', BOOK.title || '') + '\n\n> ' + T('由 Emendleaf 1.0 导出。以下内容由 AI 生成，可能有错误、遗漏或误读，请以原书为准。', 'Exported by Emendleaf 1.0. AI-generated — may be wrong, incomplete or misleading; trust the book.') + '\n\n' + t + '\n\n---\n© 永远的兰兰（Lanlan Eternal）\n', 'text/markdown;charset=utf-8');
  toast(T('已导出读后复盘 Markdown', 'Review exported as Markdown'));
}

/* ---------- 苏格拉底式追问 ---------- */
function mtSocSys(m, ev){
  var en = LANG === 'en';
  var base = mtPersonaRule(m, en);
  if (en) return base + '\n\nNow use the Socratic method with the reader. Do not hand over a finished answer: ask ONE concrete, small question at a time, wait for the reader’s reply, then respond to what they actually said — point to the evidence they used, offer a counter-example or another clue, and ask one deeper question. Keep every turn short (40–90 words), one question per turn, 1–2 sentences of response at most. If the reader says "summarise", give a short 3–5 sentence wrap-up. Do not grade the reader; ask “which sentence makes you think so?” when useful. No headings or lists.';
  return base + '\n\n现在请用苏格拉底式追问陪读者读这一段：不要直接把答案讲完，每次只问一个具体的小问题，等读者回答后，针对 TA 说的内容回应——指出 TA 依据的是哪句、给一个反例或补充线索，再追问深一层。每轮都短（40–100 字），一次只问一个问题，回应不超过两句。读者说“帮我总结”或你判断可以收尾时，用 3–5 句归纳。不要评判读者对错，可以常问“你依据的是哪一句？”。不要用标题和列表。\n\n' + (en ? 'Context and evidence:\n' : '原文上下文与离线检索到的依据：\n') + mtEvidenceBlock(ev);
}
function mtSocOpen(sent, mid){
  if (!BOOK) return;
  var s = mtCurSent(sent);
  if (!s){
    // 没有点句时，退而用当前章第一句作切入点
    var lines = String((BOOK.chapters[cur.ch] && BOOK.chapters[cur.ch].text) || '').split('\n');
    for (var i = 0; i < lines.length; i++){
      var ln = lines[i]; if (!ln || !ln.trim()) continue;
      var re = /[^。！？!?…]+[。！？!?…]?/;
      var m = ln.match(re);
      if (m){ var a = m.index, b = a + m[0].length; s = { ch: cur.ch, p: i, s: a, e: b, text: m[0].trim(), off: 0 }; break; }
    }
  }
  if (!s){ toast(T('这一章还没有正文可以追问。', 'This chapter has no text to question yet.')); return; }
  MT_SOC = { sent: s, mid: (mid && mid !== 'custom') ? mid : (MT.lastMid || 'hist'), msgs: [], hist: [], busy: false, err: '', ctl: null, stopped: false, ev: null, seq: 0, started: false };
  MT_SOC.ev = mtEvidence(s);
  openModal(T('苏格拉底式追问', 'Socratic questioning'), mtSocBody());
  if (aiReady()) mtSocStart(); else mtSocRender();
}
function mtSocBody(){
  var st = MT_SOC, s = st.sent;
  var h = '<div id="socRoot" class="mt-root">'
    + '<p class="muted mt-intro">' + T('不和盘托出：导师先问你一个小问题，你答一句，TA 再顺着你的回答追问一层。写着写着，你会发现自己是怎么读出意思的。', 'Not a ready-made answer: the mentor asks one small question first, you answer, and they follow up on what you said.') + ' <b>' + T('AI 生成，可能有错误、遗漏或误读，请以原书为准。', 'AI-generated — may be wrong, incomplete or misleading; trust the book.') + '</b></p>'
    + '<div class="mt-quote"><span class="mt-ch">' + T('第 {1} 章 · {2}', 'Ch. {1} · {2}', s.ch + 1, escHtml(disp(mtChTitle(s.ch) || T('无标题', 'untitled')))) + '</span><span class="mt-qt">“' + escHtml(trunc(disp(s.text), 200)) + '”</span></div>'
    + '<div id="socPickBox" class="mt-pick">' + mtPickHTML('socPick', st.mid, true) + '</div>'
    + '<div id="socFocusBox" class="mt-focus">' + mtFocusHTML(st.mid === 'custom' ? (MT.lastMid || 'hist') : st.mid) + '</div>'
    + '<div id="socLog" class="mt-soc-log"></div>'
    + '<div class="rc-input mt-soc-in"><textarea id="socIn" rows="2" maxlength="400" placeholder="' + escAttr(T('写下你的想法或猜测；回车发送，Shift+回车换行', 'Write your thought or guess; Enter sends, Shift+Enter for a new line')) + '"></textarea>'
    + '<button type="button" class="btn primary" data-act="socSend" id="socSend">' + T('回答', 'Reply') + '</button></div>'
    + '<div id="socFoot" class="mt-foot">' + mtSocFootHTML() + '</div>'
    + '</div>';
  return h;
}
function mtSocFootHTML(){
  var st = MT_SOC; if (!st) return '';
  return '<span class="muted mt-footnote">' + T('只发所选句段、离线检索原句与此前追问；不发全书、不带设备标识。', 'Only this passage, related sentences found offline and this dialogue are sent; never the whole book, no device identifiers.') + '</span><div class="mt-foot-btns">'
    + (st.hist && st.hist.length ? '<button type="button" class="btn small" data-act="socSum">' + T('帮我总结', 'Summarise') + '</button>' : '')
    + (st.busy ? '<button type="button" class="btn small danger" data-act="socStop">' + T('停止', 'Stop') + '</button>' : '')
    + '<button type="button" class="btn" data-act="closeModal">' + T('关闭', 'Close') + '</button>'
    + '</div>';
}
function mtSocPick(mid){
  var st = MT_SOC; if (!st) return;
  if (mid === 'custom'){ st.mid = 'custom'; var pk = $('#socPickBox'); if (pk) pk.innerHTML = mtPickHTML('socPick', 'custom', true); var fb = $('#socFocusBox'); if (fb) fb.innerHTML = mtFocusHTML('custom'); return; }
  st.mid = mid; MT.lastMid = mid;
  var pk2 = $('#socPickBox'); if (pk2) pk2.innerHTML = mtPickHTML('socPick', st.mid, true);
  var fb2 = $('#socFocusBox'); if (fb2) fb2.innerHTML = mtFocusHTML(st.mid);
}
function mtSocRender(){
  var st = MT_SOC; if (!st) return;
  var log = $('#socLog'); if (log){
    var h = '';
    st.msgs.forEach(function(m){
      if (!m) return;
      if (m.r === 'u') h += '<div class="mt-soc-msg u"><div class="mt-soc-who">' + escHtml(T('我', 'You')) + '</div><div class="mt-soc-tx">' + escHtml(m.t).replace(/\n+/g, '<br>') + '</div></div>';
      else if (m.t) h += '<div class="mt-soc-msg m"><div class="mt-soc-who">' + escHtml(mtMentorName(st.mid)) + '</div><div class="mt-soc-tx">' + escHtml(m.t).replace(/\n+/g, '<br>') + '</div></div>';
      else if (m.busy) h += '<div class="mt-soc-msg m wait"><div class="mt-soc-who">' + escHtml(mtMentorName(st.mid)) + '</div><div class="mt-soc-tx">' + T('正在想下一步怎么问…', 'Thinking of the next question…') + '</div></div>';
    });
    if (st.busy && !st.msgs.some(function(x){ return x && x.busy; })) h += '<div class="mt-soc-msg m wait"><div class="mt-soc-tx">' + T('正在想下一步怎么问…', 'Thinking of the next question…') + '</div></div>';
    if (st.err) h += '<div class="mt-soc-msg err"><div class="mt-soc-tx">' + escHtml(st.err) + '</div></div>';
    if (!st.msgs.length && !st.busy && !st.err) h += '<div class="muted mt-soc-empty">' + T('还没有开始。配置好接口后，导师会先问你第一个问题。', 'Not started yet. Once an endpoint is configured, the mentor asks the first question.') + '</div>';
    log.innerHTML = h;
    log.scrollTop = log.scrollHeight;
  }
  var ft = $('#socFoot'); if (ft) ft.innerHTML = mtSocFootHTML();
  var sb = $('#socSend'); if (sb) sb.disabled = !!st.busy;
}
function mtSocStart(){ mtSocCall(T('请先就这一段问我一个具体的问题。', 'Please ask me one concrete question about this passage first.'), false); }
function mtSocSend(){
  var st = MT_SOC; if (!st || st.busy) return;
  if (st.mid === 'custom'){ toast(T('先填写并保存自定义导师，或换一位导师。', 'Fill in and save the custom mentor, or pick another.')); return; }
  if (!mtEnsureAi()) return;
  var ta = $('#socIn'); var txt = ta ? String(ta.value || '').trim().slice(0, 400) : '';
  if (!txt){ try{ if (ta) ta.focus(); }catch(e){} return; }
  if (ta) ta.value = '';
  mtSocCall(txt, true);
}
function mtSocSum(){
  var st = MT_SOC; if (!st || st.busy) return;
  if (!mtEnsureAi()) return;
  mtSocCall(T('请用 3–5 句帮我总结我们刚才聊到的要点。', 'Please summarise what we have reached in 3–5 sentences.'), true);
}
function mtSocCall(userText, visible){
  var st = MT_SOC; if (!st) return;
  var seq = ++st.seq;
  if (visible) st.msgs.push({ r: 'u', t: userText });
  st.hist.push({ role: 'user', content: userText });
  st.busy = true; st.err = ''; st.stopped = false;
  var ph = { r: 'm', t: '', busy: true };
  st.msgs.push(ph);
  try{ st.ctl = window.AbortController ? new AbortController() : null; }catch(e){ st.ctl = null; }
  mtSocRender();
  var m = mtMentor(st.mid === 'custom' ? (MT.lastMid || 'hist') : st.mid);
  var msgs = [{ role: 'system', content: mtSocSys(m, st.ev) }].concat(st.hist.map(function(x){ return { role: x.role, content: x.content }; }));
  mtStream(msgs, { temperature: 0.7, timeout: 120000, ctl: st.ctl, isStop: function(){ return st.stopped; } }, function(d, full){
    if (seq !== st.seq) return;
    ph.busy = false; ph.t = full;
    mtSocRender();
  }).then(function(r){
    if (seq !== st.seq) return;
    st.busy = false; st.ctl = null;
    var out = String(r.text || ph.t || '').trim();
    ph.busy = false; ph.t = out;
    if (out) st.hist.push({ role: 'assistant', content: out });
    mtSocRender();
  }).catch(function(err){
    if (seq !== st.seq) return;
    st.busy = false; st.ctl = null;
    st.err = st.stopped ? T('已停止。', 'Stopped.') : aiErrText(err);
    if (!ph.t) st.msgs = st.msgs.filter(function(x){ return x !== ph; });
    if (st.hist.length && st.hist[st.hist.length - 1].role === 'user') st.hist.pop();
    mtSocRender();
  });
}
function mtSocStop(){
  var st = MT_SOC; if (!st) return;
  st.stopped = true;
  try{ if (st.ctl) st.ctl.abort(); }catch(e){}
  st.busy = false;
  mtSocRender();
}

/* ---------- 首页 / 顶栏的「导师团 · 领读员 · 朗读」入口 ---------- */
function mtDefaultSent(){
  if (!BOOK || !BOOK.chapters || !BOOK.chapters.length) return null;
  var lines = String(BOOK.chapters[0].text || '').split('\n'), p = 0, txt = '';
  for (var i = 0; i < lines.length; i++){
    if (String(lines[i] || '').trim().length >= 12){ p = i; txt = lines[i]; break; }
  }
  if (!txt){ txt = lines[0] || ''; p = 0; }
  if (!txt) return null;
  var sn = sentenceAt(txt, 0);
  if (!sn) return null;
  return { ch: 0, p: p, s: sn.s, e: sn.e, text: sn.text, off: 0 };
}
function openMentorEntry(){
  if (!BOOK){ toast(T('先导入或打开一本书，导师团会围着你正在读的句子一起读。', 'Import or open a book first — the mentor circle reads around the sentences you pick.'), 2800); return; }
  if (!(SIDE_OPEN && SIDE_TAB === 'bandu')) openSide('bandu');
  setTimeout(function(){
    var card = document.querySelector('#pane-bandu .mt-card');
    if (card && card.scrollIntoView){ try{ card.scrollIntoView({ block: 'nearest' }); }catch(e){} }
  }, 40);
}
async function homeFocusAct(kind){
  var had = !!BOOK;
  if (!BOOK){ await addDemoFromAnywhere(); if (!BOOK) return; }
  if (kind === 'read'){ try{ ttsToggle(); }catch(e){} return; }
  if (kind === 'lead'){
    var s = mtDefaultSent();
    if (!s){ toast(T('这一章没有可用的句子。', 'No sentence available in this chapter.')); return; }
    mtRoundOpen(s);
    return;
  }
  if (!(SIDE_OPEN && SIDE_TAB === 'bandu')) openSide('bandu');
  setTimeout(function(){
    var card = document.querySelector('#pane-bandu .mt-card');
    if (card && card.scrollIntoView){ try{ card.scrollIntoView({ block: 'nearest' }); }catch(e){} }
  }, 60);
  if (!had) toast(T('示例书已打开：在正文里点一句话，就能问导师、开导师圆桌让领读员归纳。', 'Sample book opened: tap a sentence to ask a mentor, or open the roundtable for the lead reader’s summary.'), 3200);
}

/* ---------- 伴读面板里的导师团入口 ---------- */
function mtBanduHTML(){
  if (!BOOK) return '';
  var s = null;
  try{ s = mtCurSent(); }catch(e){}
  var where = s ? T('当前定位：第 {1} 章 · “{2}”', 'Located: ch. {1} · “{2}”', s.ch + 1, trunc(String(s.text || ''), 30)) : T('先在正文里点一句话，或选中一段后用选区浮条 / 右键的「导师圆桌」直接开谈；章节思考题和读后复盘不挑句子。', 'Tap a sentence first, or select a passage and use “Mentor roundtable” in the selection bar / right-click menu; chapter questions and the book review need no sentence.');
  var n = 0;
  try{ if (MT_REC && MT_REC.book === BOOK.id && MT_REC.list) n = MT_REC.list.length; }catch(e){}
  return '<div class="bd-card mt-card">'
    + '<div class="bd-head"><span class="mt-v-ico">导</span><b>' + T('导师团', 'Mentor circle') + '</b><span class="muted">' + T('历史 · 文学 · 科学 · 自定义', 'History · Literature · Science · custom') + '</span><span class="grow"></span><span class="muted">' + T('现代学科导师，不是名人扮演', 'modern subject mentors, not celebrity role-play') + '</span></div>'
    + '<p class="bd-tip">' + T('围着眼前这一句、这一段、这一章来读：单导师作答、三位导师圆桌互评 + 领读员归纳、章节思考题、读后复盘、苏格拉底式追问。只发所选句段与离线检索出的少量原句，不发全书。在正文里选中一段后，点选区浮条或右键里的「导师圆桌」会立刻开谈；这里点圆桌可以先写问题再开始。', 'Read around the sentence, passage or chapter in front of you: a single mentor, a three-mentor roundtable with peer review and a lead reader, chapter questions, a book review, or Socratic questioning. Only the chosen passage and a few related sentences found offline are sent — never the whole book. Select a passage and tap “Mentor roundtable” in the selection bar or right-click menu to start brainstorming right away; the Roundtable button here lets you add a question first.') + '</p>'
    + '<p class="muted mt-where">' + escHtml(where) + '</p>'
    + '<div class="bd-acts mt-acts">'
    + '<button type="button" class="btn small primary" data-act="mtAsk">✦ ' + T('问导师', 'Ask a mentor') + '</button>'
    + '<button type="button" class="btn small" data-act="mtRound">⚖ ' + T('导师圆桌', 'Roundtable') + '</button>'
    + '<button type="button" class="btn small" data-act="mtSoc">↯ ' + T('苏格拉底追问', 'Socratic') + '</button>'
    + '<button type="button" class="btn small" data-act="mqOpen">? ' + T('章节思考题', 'Chapter questions') + '</button>'
    + '<button type="button" class="btn small" data-act="mtReview">▤ ' + T('读后复盘', 'Book review') + '</button>'
    + '<button type="button" class="btn small" data-act="mtRecords">☰ ' + T('导师记录{1}', 'Records{1}', n ? '（' + n + '）' : '') + '</button>'
    + '</div>'
    + '<p class="muted mt-dis">' + T('AI 生成，可能有错误、遗漏或误读，请以原书为准；费用由你选的接口计。', 'AI-generated — may be wrong, incomplete or misleading; trust the book. Your provider bills you.') + '</p>'
    + '</div>';
}

/* ---------- 关闭弹窗 / 切书时停掉还在跑的导师请求，避免后台继续调用与写 DOM ---------- */
function mtOnClose(){
  try{ if (MT.ask && MT.ask.busy) mtAskStop(); }catch(e){}
  try{ if (MT_RT && MT_RT.busy) mtRoundStop(); }catch(e){}
  try{ if (MT_QUIZ && MT_QUIZ.busy) mtQuizStop(); }catch(e){}
  try{ if (MT_BOOKR && MT_BOOKR.busy) mtReviewStop(); }catch(e){}
  try{ if (MT_SOC && MT_SOC.busy) mtSocStop(); }catch(e){}
  try{ if (typeof aiQuietStop === 'function') aiQuietStop(); }catch(e){}
  try{ if (typeof RELAI !== 'undefined' && RELAI.run) relAIStop(); }catch(e){}
}

/* ================= 1.0 本机模型 · 人物小传 / 关系解读 / 问 TA 的事 / 脉络人物动向 / 今日回顾 / 学习卡 =================
   沿用「伴读接口 / 本机离线模型」（mtStream）：只在读者点按钮时，把人物资料、离线整理的原句与问题发出去；
   不发全书、不带设备标识；结果缓存在本机，界面与导出都标明「AI 推断，可能有错误、遗漏或误读」。 */
var BIO = { cid: '', name: '', data: '', busy: false, err: '', stopped: false, ctl: null, usage: null, cached: false, ts: 0, seq: 0, ev: null, closed: false };
var RR = { key: '', a: '', b: '', data: '', busy: false, err: '', stopped: false, ctl: null, usage: null, cached: false, ts: 0, seq: 0, ev: null, closed: false };
var PA = { cid: '', name: '', q: '', ans: '', busy: false, err: '', stopped: false, ctl: null, usage: null, seq: 0, ev: null, ts: 0, closed: false };
var ST_AI = { book: '', notes: {}, busy: {}, err: {}, stopped: {}, ctl: {}, usage: {}, seq: {}, loaded: {} };

function aiNewCtl(){ try{ return window.AbortController ? new AbortController() : null; }catch(e){ return null; } }
function aiErrOf(err, stopped){ return stopped ? T('已停止。', 'Stopped.') : aiErrText(err); }
function aiQuietStop(){
  try{ if (BIO && BIO.busy){ BIO.closed = true; BIO.stopped = true; BIO.busy = false; if (BIO.ctl) BIO.ctl.abort(); } }catch(e){}
  try{ if (RR && RR.busy){ RR.closed = true; RR.stopped = true; RR.busy = false; if (RR.ctl) RR.ctl.abort(); } }catch(e){}
  try{ if (PA && PA.busy){ PA.closed = true; PA.stopped = true; PA.busy = false; if (PA.ctl) PA.ctl.abort(); } }catch(e){}
}

/* ---------- 小工具：按名字找人物 / 定位原句 ---------- */
function charByName(name){
  if (!MODEL || !MODEL.chars || !name) return null;
  var nm = String(name);
  for (var i = 0; i < MODEL.chars.length; i++){
    var c = MODEL.chars[i];
    if (c.name === nm) return c;
    if (c.aliases && c.aliases.indexOf(nm) >= 0) return c;
  }
  return null;
}
function quoteSent(ch, quote){
  if (!BOOK || !BOOK.chapters || typeof ch !== 'number' || !BOOK.chapters[ch]) return null;
  var q = String(quote || '').trim();
  if (!q) return null;
  var lines = String(BOOK.chapters[ch].text || '').split('\n');
  for (var p = 0; p < lines.length; p++){
    var at = lines[p].indexOf(q);
    if (at >= 0) return { ch: ch, p: p, s: at, e: at + q.length, text: q, segs: [{ p: p, s: at, e: at + q.length, text: q }] };
  }
  var probe = q.slice(0, Math.min(12, q.length));
  if (probe.length < 4) return null;
  for (var p2 = 0; p2 < lines.length; p2++){
    var at2 = lines[p2].indexOf(probe);
    if (at2 >= 0){
      var sn = sentenceAt(lines[p2], at2);
      if (sn && sn.text){
        var at3 = lines[p2].indexOf(sn.text);
        return { ch: ch, p: p2, s: at3, e: at3 + sn.text.length, text: sn.text, segs: [{ p: p2, s: at3, e: at3 + sn.text.length, text: sn.text }] };
      }
    }
  }
  return null;
}
function personScanQuotes(c, maxN){
  var out = [], seen = {}, max = maxN || 10;
  if (!BOOK || !c) return out;
  var names = [String(c.name || '')].concat(c.aliases || []).filter(function(x){ return x && String(x).length >= 1; });
  if (!names.length) return out;
  function hit(para){
    var best = -1;
    for (var i = 0; i < names.length; i++){
      var at = para.indexOf(names[i]);
      if (at >= 0 && (best < 0 || at < best)) best = at;
    }
    return best;
  }
  for (var ch = 0; ch < BOOK.chapters.length && out.length < max; ch++){
    var lines = String(BOOK.chapters[ch].text || '').split('\n'), got = 0;
    for (var p = 0; p < lines.length && out.length < max && got < 2; p++){
      var para = lines[p]; if (!para) continue;
      var at = hit(para); if (at < 0) continue;
      var sn = sentenceAt(para, at); if (!sn || !sn.text) continue;
      var q = String(sn.text).trim();
      if (q.length < 6) continue;
      var k = q.slice(0, 30); if (seen[k]) continue;
      seen[k] = 1; got++;
      out.push({ ch: ch, quote: trunc(q, 150) });
    }
  }
  return out;
}
function firstSentOfChar(c){
  var qs = personScanQuotes(c, 1);
  return qs.length ? quoteSent(qs[0].ch, qs[0].quote) : null;
}
function bioKey(c){ return 'bio:' + BOOK.id + ':' + (c && c.name ? c.name : ''); }
function rrKey(a, b){ return 'rr:' + BOOK.id + ':' + pairKey(a, b); }
function stNoteKey(ci){ return 'stdm:' + BOOK.id + ':' + ci; }

/* ---------- 离线资料整理（只发这些，不发全书） ---------- */
function bioEvidence(c){
  if (!BOOK || !c) return null;
  var en = LANG === 'en';
  var L = [], quotes = [], seen = {};
  function addQ(ch, q){
    q = String(q || '').replace(/\s+/g, ' ').trim();
    if (q.length < 6) return;
    q = trunc(q, 150);
    if (seen[q] || quotes.length >= 12) return;
    seen[q] = 1; quotes.push({ ch: ch, quote: q });
  }
  L.push(en ? ('Book: ' + (BOOK.title || '') + (BOOK.author ? ' / ' + BOOK.author : '')) : ('书名：《' + (BOOK.title || '') + '》' + (BOOK.author ? ' · ' + BOOK.author : '')));
  L.push(en ? ('Character: ' + c.name + (c.aliases && c.aliases.length ? ' (aliases: ' + c.aliases.join(', ') + ')' : ''))
            : ('人物：' + c.name + (c.aliases && c.aliases.length ? '（又称：' + c.aliases.join('、') + '）' : '')));
  L.push(en ? ('Mentioned about ' + c.count + ' time(s) in the book' + (c.aliases && c.aliases.length ? ', aliases included.' : '.'))
            : ('全书出现约 ' + c.count + ' 次（含别名）。'));
  var fc = (c.first && BOOK.chapters[c.first.ch]) ? BOOK.chapters[c.first.ch].title : '';
  if (fc) L.push(en ? ('First appears in chapter: ' + fc) : ('首次出现的章：' + fc));
  var cc = (MODEL && MODEL.chCounts && MODEL.chCounts[c.id]) || {};
  var chs = Object.keys(cc).map(function(k){ return { ci: parseInt(k, 10), n: cc[k] }; }).sort(function(a, b){ return b.n - a.n; }).slice(0, 4);
  if (chs.length) L.push(en ? ('Appears most in: ' + chs.map(function(x){ return 'ch.' + (x.ci + 1) + ' ×' + x.n; }).join(', '))
                            : ('出现最多的章：' + chs.map(function(x){ return '第 ' + (x.ci + 1) + ' 章 ×' + x.n; }).join('、')));
  var fl = factsFor(c.id);
  if (fl.length){
    L.push(en ? 'Relations extracted from the text (with evidence):' : '原文能看出的关系（附依据）：');
    fl.slice(0, 8).forEach(function(x){
      var f = x.fact || {};
      var q0 = (f.ev && f.ev[0] && f.ev[0].quote) ? String(f.ev[0].quote) : '';
      L.push('- ' + (f.sub || '') + ' · ' + relLabel(f.rel || '') + ' · ' + (f.obj || '') + (q0 ? (en ? ' — “' : '——“') + trunc(q0, 80) + '”' : ''));
      if (q0 && f.ev[0]) addQ(f.ev[0].ch, q0);
    });
  } else {
    L.push(en ? 'No explicit “A is B’s …” relation sentence was extracted from the text.' : '原文没有抽到明确的「A 是 B 的某某」关系句。');
  }
  var qs = personScanQuotes(c, 10);
  if (qs.length){
    L.push(en ? 'Sentences from the book that mention this character:' : '书中提到这个人物的原句：');
    qs.forEach(function(q){ L.push('“' + trunc(q.quote, 130) + '”'); addQ(q.ch, q.quote); });
  }
  var pk = (typeof PACK_CI !== 'undefined' && PACK_CI && PACK_CI[cur.ch]) ? PACK_CI[cur.ch] : null;
  if (pk && pk.guide) L.push((en ? 'Existing pre-read guide for the current chapter (AI, for context only): ' : '当前章已有预读导读（AI，仅供参考）：') + trunc(String(pk.guide), 220));
  return { kind: 'person', cid: c.id, name: c.name, block: L.join('\n'), quotes: quotes };
}
function bioSys(){
  if (LANG === 'en') return [
    'You are a close-reading tutor writing a short character portrait for a reader of this book.',
    'Use ONLY the material below (character name, aliases, mention counts, relation notes extracted from the text and original sentences). If the text does not say something, write that it is not stated; mark every inference as inference; never bring in outside people or facts.',
    'Write in plain English, three short paragraphs (50–90 words each), each starting with one of these labels exactly: "Identity & situation:", "Relationships & change:", "What to watch:".',
    '1) Who they appear to be and where they stand in the book. 2) Which relations matter most and whether anything shifts across chapters (mention counter-evidence if any). 3) One or two things to watch when reading them, and what the text leaves unclear.',
    'No markdown headings or bullet lists; do not mention "AI", "model" or "the prompt". Quote short words in “…” when useful.'
  ].join('\n');
  return [
    '你是一位细读作品的文学助教，正在为这本书的读者写一段人物小传。',
    '只根据下面给出的资料（人物名、别名、出现次数与章节、原文抽出的关系与最多 12 句原句）来写；原文没写的就写「原文没有写明」，凡是推断都要说明是推断；不要引入书外人物或资料。',
    '用简体中文写三段短文字（每段 60–110 字），段首分别用「身份与处境：」「关系与变化：」「读时留意：」开头。',
    '① 原文能看出 TA 是谁、处在什么位置；② TA 与谁的关系最关键、前后有没有变化（有反证也说明）；③ 读 TA 时最该留意的 1–2 点，以及原文没说清的地方。',
    '不要用 Markdown 标题或项目符号列表，不要提「AI」「模型」「提示词」；需要时可用「」标出原文短词。'
  ].join('\n');
}
function pairNamesOf(a, b){
  var ca = charByName(a), cb = charByName(b);
  return { a: ca ? ca.name : String(a), b: cb ? cb.name : String(b), ca: ca, cb: cb };
}
function pairFacts(a, b){
  var out = [];
  (MODEL && MODEL.facts || []).forEach(function(f, i){
    if ((f.sub === a && f.obj === b) || (f.sub === b && f.obj === a)) out.push({ idx: i, fact: f });
  });
  out.sort(function(x, y){ return (y.fact.ev.length) - (x.fact.ev.length); });
  return out;
}
function pairEvidence(a, b){
  if (!BOOK || !MODEL) return null;
  var pn = pairNamesOf(a, b), an = pn.a, bn = pn.b, en = LANG === 'en';
  var L = [], quotes = [], seen = {}, qSeen = {};
  function addQ(ch, q){
    q = String(q || '').replace(/\s+/g, ' ').trim();
    if (q.length < 6) return;
    q = trunc(q, 150);
    if (seen[q] || quotes.length >= 12) return;
    seen[q] = 1; quotes.push({ ch: ch, quote: q });
  }
  L.push(en ? ('Book: ' + (BOOK.title || '')) : ('书名：《' + (BOOK.title || '') + '》'));
  L.push(en ? ('Pair: ' + an + ' ↔ ' + bn) : ('关系双方：' + an + ' 与 ' + bn));
  var fl = pairFacts(an, bn);
  if (fl.length){
    L.push(en ? 'Explicit relation sentences between them (with evidence):' : '原文里两人之间的明确关系句（附依据）：');
    fl.slice(0, 6).forEach(function(x){
      var f = x.fact || {};
      L.push('- ' + (f.sub || '') + ' ' + relLabel(f.rel || '') + ' ' + (f.obj || ''));
      (f.ev || []).slice(0, 2).forEach(function(e){
        if (e && e.quote){ L.push(en ? ('  “' + trunc(String(e.quote), 90) + '”') : ('  “' + trunc(String(e.quote), 90) + '”')); addQ(e.ch, e.quote); }
      });
    });
  } else {
    L.push(en ? 'No explicit “A is B’s …” relation sentence was extracted between them.' : '原文没有抽到两人之间的明确关系句（如「A 是 B 的某某」）。');
  }
  [pn.ca, pn.cb].forEach(function(c){
    if (!c) return;
    var fs = factsFor(c.id), names = [c.name].concat(c.aliases || []);
    L.push(en ? (c.name + ': mentioned about ' + c.count + ' time(s)' + (c.aliases && c.aliases.length ? ', aliases: ' + c.aliases.join(', ') : '') + '.')
              : (c.name + '：全书出现约 ' + c.count + ' 次' + (c.aliases && c.aliases.length ? '，又称：' + c.aliases.join('、') : '') + '。'));
    var os = [];
    fs.forEach(function(x){ var f = x.fact || {}; var other = f.sub === c.name ? f.obj : f.sub; if (other && names.indexOf(other) < 0 && os.indexOf(other) < 0 && os.length < 3) os.push(other); });
    if (os.length) L.push(en ? ('Other relations noted for ' + c.name + ': ' + os.join(', ')) : (c.name + ' 的其他关系：' + os.join('、')));
  });
  var na = [an].concat((pn.ca && pn.ca.aliases) || []).filter(Boolean);
  var nb = [bn].concat((pn.cb && pn.cb.aliases) || []).filter(Boolean);
  var coN = 0, coCh = {}, sam = [], scanned = 0;
  var reS = /[^。！？!?…\n]{6,}[。！？!?…]*/g;
  for (var ci = 0; ci < BOOK.chapters.length; ci++){
    var tx = String(BOOK.chapters[ci].text || '');
    if (!tx) continue;
    scanned += tx.length; if (scanned > 1200000) break;
    reS.lastIndex = 0; var m;
    while ((m = reS.exec(tx)) !== null){
      var s0 = m[0].replace(/^\s+|\s+$/g, '');
      if (s0.length < 6) continue;
      var hitA = false, hitB = false, k;
      for (k = 0; k < na.length; k++) if (s0.indexOf(na[k]) >= 0){ hitA = true; break; }
      if (!hitA) continue;
      for (k = 0; k < nb.length; k++) if (s0.indexOf(nb[k]) >= 0){ hitB = true; break; }
      if (!hitB) continue;
      coN++; coCh[ci] = (coCh[ci] || 0) + 1;
      if (sam.length < 6 && !qSeen[s0.slice(0, 30)]){ qSeen[s0.slice(0, 30)] = 1; sam.push({ ch: ci, quote: trunc(s0, 150) }); }
    }
  }
  if (coN){
    var chs = Object.keys(coCh).map(Number).sort(function(x, y){ return x - y; });
    L.push(en ? ('They appear in the same sentence ' + coN + ' time(s), spanning chapters ' + (chs[0] + 1) + '–' + (chs[chs.length - 1] + 1) + ' (co-mention only — not by itself a relation):')
              : ('两人在同一句中出现 ' + coN + ' 次，分布在「第 ' + (chs[0] + 1) + ' 章」到「第 ' + (chs[chs.length - 1] + 1) + ' 章」之间（同句出现只是同场，不等于存在关系）：'));
    sam.forEach(function(x){ L.push('“' + x.quote + '”'); addQ(x.ch, x.quote); });
  } else {
    L.push(en ? 'They never appear in the same sentence.' : '原文里没有出现两人同处一句的句子。');
  }
  return { kind: 'pair', a: an, b: bn, block: L.join('\n'), quotes: quotes, nFacts: fl.length, coN: coN };
}
function relSys(){
  if (LANG === 'en') return [
    'You are a close-reading tutor explaining how the text presents a relation between two characters.',
    'Use ONLY the material below: explicit relation sentences with evidence, each character’s notes, and co-mention sentences. Never invent plot, feelings or facts outside it.',
    'If no explicit relation sentence exists, say plainly that the text does not state one, and that appearing in the same sentence alone is not a relation.',
    'Write in plain English, three short paragraphs (50–90 words each), each starting with one of these labels exactly: "The relation:", "Change across the book:", "Counter-evidence & what is left unsaid:".',
    '1) How the text frames the relation, quoting short phrases in “…” when useful. 2) Whether it shifts between early and late chapters, with evidence. 3) Any counter-evidence, ambiguity or things the text never states.',
    'No markdown headings or bullet lists; do not mention "AI", "model" or "the prompt".'
  ].join('\n');
  return [
    '你是一位细读作品的文学助教，正在为读者解读书中两个人物的关系。',
    '只根据下面给出的资料（两人之间的明确关系句与依据、各自的资料、同句出现的句子）来谈；不要编造情节、心理或书外事实。',
    '如果原文没有明确写出两人是什么关系，就直说「原文没有写明」，并说明仅同句出现不等于有关系。',
    '用简体中文写三段短文字（每段 60–110 字），段首分别用「关系呈现：」「前后变化：」「反证与未写明：」开头。',
    '① 原文怎样呈现两人的关系，可引用短词；② 从早到晚有没有变化，并给出依据；③ 有没有反证、含混之处或原文没说清的地方。',
    '不要用 Markdown 标题或项目符号列表，不要提「AI」「模型」「提示词」。'
  ].join('\n');
}
function paSys(){
  if (LANG === 'en') return [
    'You are a companion who knows this book well. Answer the reader’s question about a character using ONLY the material below (name, aliases, mention counts, relation notes, related sentences and any pre-read guide).',
    'If the material does not answer it, say “the text does not say” or “not enough evidence”; never invent plot or facts outside the material; mark guesses as inference.',
    'Answer in plain English, 70–160 words. No headings, no markdown lists, no "as an AI", no talk about prompts or models. You may quote short words in “…”.'
  ].join('\n');
  return [
    '你是一位熟悉这本书的伴读。请只根据下面给出的资料（人物名、别名、出现章节、离线关系摘要、相关原句与少量已有预读）回答读者关于这个人物的提问。',
    '材料里没有的就回答「原文没有写」或「证据不足」，不要编造情节或书外事实；推测要说明是推测。',
    '用简体中文作答，约 90–200 字；不要用标题和 Markdown 列表符号，不要提「AI」「模型」「提示词」；可用「」引用原文短词。'
  ].join('\n');
}
function stNoteSys(){
  if (LANG === 'en') return [
    'You are the Lead Reader of a mentor roundtable, writing a short “character movements” note to sit under one chapter of the story outline.',
    'Use ONLY the material below for that chapter (cast with counts, relation clues first stated here, key lines, and its existing pre-read guide if any). Do not bring in later chapters or outside facts; if something is not in the material, leave it out.',
    'Write in plain English, 45–90 words, one or two short paragraphs: who moves things forward here, what shifts in relations or situations, and one thing to watch. No heading, no bullets, no “AI”, “model” or “prompt”; plain text only.'
  ].join('\n');
  return [
    '你是导师圆桌的「领读员」，正在给「脉络」里的一章补写一小段「本章人物动向」。',
    '只根据下面给出的这一章材料（出场人物、关系线索、关键句与已有预读导读）来写；不要引入后面章节或书外信息，材料里没有的就不写。',
    '用简体中文写 80–160 字，一到两小段：这一章谁推动了什么、关系或处境有什么变化、读时留意什么。不要用标题、列表符号，不要提「AI」「模型」「提示词」，直接给正文。'
  ].join('\n');
}

/* ---------- 人物小传 ---------- */
function bioEvHTML(ev){
  if (!ev || !ev.quotes || !ev.quotes.length) return '<div class="ai-ev ai-ev-empty">' + T('离线检索到的原句：暂无——回答只依据人物卡资料，更要以原文为准。', 'Related sentences found offline: none — the answer rests only on the card notes; check the text even more carefully.') + '</div>';
  var items = ev.quotes.map(function(q){ return '<div class="ai-ev-item">' + mtQuoteHTML(q.ch, q.quote, '') + '</div>'; }).join('');
  return '<details class="ai-ev"><summary>' + T('看依据（{1} 句离线原句，点回原文）', 'Sources ({1} sentences found offline — tap to jump)', ev.quotes.length) + '</summary><div class="ai-ev-list">' + items + '</div></details>';
}
function bioAnsInner(c, out, busy){
  if (out) return '<div class="bd-ans ai-ans" id="bioAns">' + escHtml(out).replace(/\n+/g, '<br>') + '</div>' + (busy ? '<p class="muted mt-typing">' + T('正在补充…', 'Still writing…') + '</p>' : '');
  if (busy) return '<p class="ai-wait" id="bioWait">' + T('正在读 TA 的原文原句，写小传…（最多约 120 秒）', 'Reading their sentences and writing a portrait… (up to about 120 s)') + '</p><div class="bd-ans ai-ans" id="bioAns" style="display:none"></div>';
  return '';
}
function bioModal(c, out, cached, errMsg, usage, busy){
  if (!c) return;
  var isBusy = (typeof busy === 'boolean') ? busy : !!(BIO.busy && BIO.cid === c.id);
  var has = !!out;
  var body = '<div class="ai-panel" id="bioBox" data-cid="' + escAttr(c.id) + '" data-state="' + (has ? 'done' : (errMsg ? 'err' : (isBusy ? 'busy' : 'idle'))) + '">'
    + '<div class="ai-head"><b>' + escHtml(c.name) + '</b><span class="muted">' + T('人物小传 · 先离线整理人物卡资料与原句，再请模型写', 'Character portrait · card notes and sentences gathered offline first') + '</span></div>'
    + bioAnsInner(c, out, isBusy)
    + (errMsg ? '<p class="bd-err">' + escHtml(errMsg) + '</p>' : '')
    + bioEvHTML(BIO.ev)
    + '</div>'
    + '<p class="muted ai-note">' + T('AI 推断，可能有错误、遗漏或误读，请以原文为准。只发人物名与别名、出现章节、离线关系摘要、书中相关原句与少量已有预读，不发全书、不带设备标识。', 'AI inference — may be wrong, incomplete or misleading; trust the text. Sends only the name and aliases, chapter mentions, offline relation notes, related sentences from the book and a little existing pre-read — never the whole book, no device identifiers.') + (usage && usage.total_tokens ? ' · tokens ' + escHtml(String(usage.total_tokens)) : '') + (cached ? ' · ' + T('本机缓存，不再请求', 'cached on this device, no request') : '') + '</p>'
    + '<div class="modal-foot ai-foot">'
    + (isBusy ? '<button type="button" class="btn small danger" data-act="bioStop">' + T('停止', 'Stop') + '</button>' : '')
    + (has ? '<button type="button" class="btn small" data-act="bioAgain" data-cid="' + escAttr(c.id) + '">' + T('重新生成', 'Regenerate') + '</button><button type="button" class="btn small" data-act="bioCopy">' + T('复制', 'Copy') + '</button><button type="button" class="btn small" data-act="bioExport">' + T('导出 .md', 'Export .md') + '</button><button type="button" class="btn small" data-act="bioSave" data-cid="' + escAttr(c.id) + '">' + T('存成想法（人物）', 'Save as note (Character)') + '</button>' : '<button type="button" class="btn small" data-act="bioExport">↓ ' + T('导出离线资料 .md', 'Export offline notes (.md)') + '</button>')
    + '<button type="button" class="btn small" data-act="bioAddRel" data-cid="' + escAttr(c.id) + '">＋ ' + T('加关系', 'Add relation') + '</button>'
    + '<button type="button" class="btn primary" data-act="closeModal">' + T('关闭', 'Close') + '</button>'
    + '</div>';
  openModal(T('人物小传 · {1}', 'Character portrait · {1}', c.name), body);
}
function bioOpen(cid, again){
  if (!BOOK || !MODEL || !MODEL.byId || !MODEL.byId[cid]) return;
  var c = MODEL.byId[cid];
  var seq = (BIO.seq || 0) + 1;
  BIO = { cid: cid, name: c.name, data: '', busy: false, err: '', stopped: false, ctl: null, usage: null, cached: false, ts: 0, seq: seq, ev: bioEvidence(c), closed: false };
  bioRun(cid, !!again, seq);
}
function bioAgain(cid){ bioOpen(cid, true); }
function bioRun(cid, again, seq){
  if (!BOOK || !MODEL || !MODEL.byId || !MODEL.byId[cid]) return;
  var c = MODEL.byId[cid];
  var key = bioKey(c);
  if (!again){
    bioModal(c, '', false, '', null, false);
    auxGet(key).then(function(cached){
      if (BIO.seq !== seq || BIO.closed) return;
      if (cached && cached.text){
        BIO.data = String(cached.text); BIO.cached = true; BIO.ts = cached.ts || 0; BIO.usage = cached.usage || null;
        bioModal(c, BIO.data, true, '', BIO.usage, false); return;
      }
      bioStart(c, seq);
    }).catch(function(){ if (BIO.seq === seq && !BIO.closed) bioStart(c, seq); });
    return;
  }
  bioStart(c, seq);
}
function bioStart(c, seq){
  if (BIO.seq !== seq || BIO.closed) return;
  if (!mtEnsureAi()){ BIO.busy = false; return; }
  if (!BIO.ev) BIO.ev = bioEvidence(c);
  BIO.busy = true; BIO.stopped = false; BIO.err = ''; BIO.data = ''; BIO.cached = false;
  BIO.ctl = aiNewCtl();
  bioModal(c, '', false, '', null, true);
  var msgs = [{ role: 'system', content: bioSys() }, { role: 'user', content: BIO.ev.block + (LANG === 'en' ? '\n\nWrite the portrait now, following the three labels.' : '\n\n请按上面三段的要求写人物小传。') }];
  mtStream(msgs, { temperature: 0.45, timeout: 120000, ctl: BIO.ctl, isStop: function(){ return BIO.stopped; } }, function(d, full){
    if (BIO.seq !== seq || BIO.closed) return;
    BIO.data = full;
    var el = $('#bioAns');
    if (el){ el.style.display = ''; el.innerHTML = escHtml(full).replace(/\n+/g, '<br>'); }
    else { var box2 = $('#bioBox'); if (box2) box2.innerHTML = bioAnsInner(c, full, true); }
    var bw = $('#bioWait'); if (bw) bw.style.display = 'none';
  }).then(function(r){
    if (BIO.seq !== seq) return;
    BIO.busy = false; BIO.ctl = null;
    if (BIO.closed) return;
    BIO.data = String(r.text || BIO.data || '').trim(); BIO.usage = r.usage || null; BIO.ts = Date.now();
    try{ auxPut(bioKey(c), { text: BIO.data, ts: BIO.ts, usage: BIO.usage }); }catch(e){}
    if (BIO.cid === c.id) bioModal(c, BIO.data, false, '', BIO.usage, false);
  }).catch(function(err){
    if (BIO.seq !== seq) return;
    BIO.busy = false; BIO.ctl = null;
    if (BIO.closed) return;
    if (BIO.data && BIO.data.trim()){
      BIO.ts = Date.now();
      try{ auxPut(bioKey(c), { text: BIO.data, ts: BIO.ts, usage: BIO.usage }); }catch(e){}
      bioModal(c, BIO.data, false, '', BIO.usage, false); return;
    }
    BIO.err = aiErrOf(err, BIO.stopped);
    if (BIO.cid === c.id) bioModal(c, '', false, BIO.err, null, false);
  });
}
function bioStopNow(){
  if (!BIO.busy) return;
  BIO.stopped = true;
  try{ if (BIO.ctl) BIO.ctl.abort(); }catch(e){}
  BIO.busy = false;
  var c = (MODEL && MODEL.byId) ? MODEL.byId[BIO.cid] : null;
  if (!c) return;
  if (BIO.data && BIO.data.trim()) bioModal(c, BIO.data, false, '', BIO.usage, false);
  else bioModal(c, '', false, T('已停止。', 'Stopped.'), null, false);
}
function bioCopy(){
  if (!BIO.data) return;
  copyPlain(BIO.data, T('已复制人物小传', 'Portrait copied.'));
}
function bioSave(){
  var c = (BOOK && MODEL && MODEL.byId) ? MODEL.byId[BIO.cid] : null;
  if (!c || !BIO.data) return;
  var ev = BIO.ev || bioEvidence(c);
  var q = ev && ev.quotes && ev.quotes.length ? ev.quotes[0] : null;
  var s = q ? quoteSent(q.ch, q.quote) : null;
  if (!s) s = firstSentOfChar(c);
  if (!s){ toast(T('没找到可挂想法的原句，可以先复制小传。', 'No matching sentence to anchor the note; copy the portrait instead.'), 2800); return; }
  var ok = mtSaveToMark(s, '【人物小传 · ' + c.name + '】\n' + String(BIO.data).slice(0, 1800), '人物', T('人物', 'Character'));
  if (ok) toast(T('已存成想法（带「人物」标签）', 'Saved as a note (Character tag).')); else toast(T('没能存成想法，可以先复制。', 'Could not save the note; copy it instead.'), 2800);
}

/* ---------- 1.4.x 人物小传：导出（单人 / 全部）与快捷入口（顶栏「小传」、选区 / 右键直达） ---------- */
var BIO_HUB = { q: '', wrote: {} };
function bioMdBody(c, text){
  var en = LANG === 'en', L = [];
  if (!c) return L;
  var fc = (c.first && BOOK && BOOK.chapters && BOOK.chapters[c.first.ch]) ? BOOK.chapters[c.first.ch].title : '';
  var meta = [];
  if (c.aliases && c.aliases.length) meta.push(en ? ('Also known as: ' + c.aliases.join(', ')) : ('别名：' + c.aliases.join('、')));
  if (c.count) meta.push(en ? ('Mentioned ×' + c.count) : ('出现 ' + c.count + ' 次'));
  if (fc) meta.push(en ? ('first in “' + fc + '”') : ('首见「' + fc + '」'));
  if (meta.length) L.push('- ' + meta.join(' · '), '');
  if (text) L.push(en ? '### Portrait' : '### 小传', '', String(text).replace(/\r\n/g, '\n').trim(), '');
  var fl = [];
  try{ fl = factsFor(c.id) || []; }catch(e){}
  if (fl.length){
    L.push(en ? '### Relations from the text' : '### 原文能看出的关系', '');
    fl.slice(0, 12).forEach(function(x){
      var f = x.fact || {};
      var q0 = (f.ev && f.ev[0] && f.ev[0].quote) ? String(f.ev[0].quote) : '';
      var line = en ? ('- ' + (f.sub || '') + ' is ' + (f.obj || '') + '’s ' + relLabel(f.rel || ''))
                    : ('- ' + (f.sub || '') + ' 是 ' + (f.obj || '') + ' 的 ' + relLabel(f.rel || ''));
      if (q0) line += (en ? ' — “' : ' ——“') + trunc(q0, 90) + '”';
      L.push(line);
    });
    L.push('');
  }
  return L;
}
function bioMdSingle(c, text, ev){
  if (!c) return '';
  var en = LANG === 'en', L = [];
  L.push(en ? ('# Character portrait · ' + c.name) : ('# 人物小传 · ' + c.name), '');
  if (BOOK) L.push(en ? ('From 《' + (BOOK.title || '') + '》' + (BOOK.author ? ' / ' + BOOK.author : '')) : ('出自《' + (BOOK.title || '') + '》' + (BOOK.author ? ' · ' + BOOK.author : '')), '');
  bioMdBody(c, text).forEach(function(x){ L.push(x); });
  if (ev && ev.quotes && ev.quotes.length){
    L.push(en ? '## Sentences mentioning them (offline)' : '## 相关原句（离线）', '');
    ev.quotes.slice(0, 12).forEach(function(q){
      var chn = (typeof q.ch === 'number' && BOOK && BOOK.chapters && BOOK.chapters[q.ch]) ? T('第 {1} 章', 'Ch. {1}', q.ch + 1) : '';
      L.push('- ' + (chn ? '【' + chn + '】' : '') + '“' + String(q.quote || '').replace(/\n+/g, ' ') + '”');
    });
    L.push('');
  }
  L.push('---');
  if (text) L.push(en ? '> AI inference — may be wrong, incomplete or misleading; trust the original text.' : '> AI 推断，可能有错误、遗漏或误读，请以原文为准。');
  else L.push(en ? '> Offline notes only; the portrait has not been written yet.' : '> 仅离线资料，小传尚未生成。');
  L.push('© 永远的兰兰（Lanlan Eternal）');
  return L.join('\n') + '\n';
}
function bioExport(){
  var c = (BOOK && MODEL && MODEL.byId) ? MODEL.byId[BIO.cid] : null;
  if (!c || !BOOK) return;
  var hasText = !!(BIO.data && BIO.data.trim());
  var md = bioMdSingle(c, hasText ? BIO.data : '', BIO.ev || bioEvidence(c));
  downloadText(safeName(BOOK.title) + '-' + safeName(c.name) + T('-人物小传.md', '-portrait.md'), md, 'text/markdown;charset=utf-8');
  toast(hasText ? T('已导出人物小传 Markdown', 'Exported the portrait as Markdown.') : T('小传还没写，已导出这位人物的离线资料 Markdown（关系与原句）', 'No portrait written yet — exported their offline notes (relations and sentences) as Markdown.'), 2800);
}
async function bioExportAll(){
  if (!BOOK || !MODEL || !MODEL.chars || !MODEL.chars.length){ toast(T('先打开一本书', 'Open a book first.')); return; }
  var bid = BOOK.id, pre = 'bio:' + bid + ':', bios = {};
  try{
    var ks = await auxKeys(pre);
    for (var i = 0; i < ks.length; i++){ var v = await auxGet(ks[i]); if (v && v.text) bios[String(ks[i]).slice(pre.length)] = v; }
  }catch(e){}
  var en = LANG === 'en';
  var today = ''; try{ today = fmtDate(Date.now()); }catch(e){}
  var L = [];
  L.push(en ? ('# 《' + (BOOK.title || '') + '》 Character portraits') : ('# 《' + (BOOK.title || '') + '》人物小传'), '');
  L.push(en ? ('> Exported by Emendleaf' + (today ? ' · ' + today : '') + '. AI notes may be wrong, incomplete or misleading; trust the original text.') : ('> 由 Emendleaf 导出' + (today ? ' · ' + today : '') + '。AI 推断可能有错误、遗漏或误读，请以原文为准。'), '');
  var chars = MODEL.chars.slice().sort(function(a, b){ return (b.count || 0) - (a.count || 0); });
  var used = {}, n = 0, off = 0;
  chars.forEach(function(c){
    var bb = bios[c.name]; if (!bb || !bb.text || used[c.name]) return;
    used[c.name] = 1; n++;
    L.push('## ' + c.name, '');
    bioMdBody(c, bb.text).forEach(function(x){ L.push(x); });
  });
  Object.keys(bios).forEach(function(nm){
    if (used[nm]) return;
    n++;
    L.push('## ' + nm, '', String(bios[nm].text).replace(/\r\n/g, '\n').trim(), '');
  });
  var rest = [];
  chars.forEach(function(c){ if (!bios[c.name]) rest.push(c); });
  if (rest.length){
    L.push(en ? '## Other characters (offline notes only — no portrait written yet)' : '## 其他人物（尚未写小传，仅离线资料）', '');
    rest.forEach(function(c){
      off++;
      L.push('### ' + c.name, '');
      bioMdBody(c, '').forEach(function(x){ L.push(x); });
    });
  }
  L.push('---', '© 永远的兰兰（Lanlan Eternal）', '');
  downloadText(safeName(BOOK.title) + T('-人物小传.md', '-portraits.md'), L.join('\n'), 'text/markdown;charset=utf-8');
  if (!n && !off){ toast(T('这本书里没有可导出的人物', 'No characters to export in this book.')); return; }
  if (n) toast(T('已导出 {1} 篇小传{2}', 'Exported {1} portrait(s){2}', n, off ? T('，另附 {1} 位人物的离线资料', ' and offline notes for {1} more', off) : ''), 3200);
  else toast(T('还没有已写的小传，已导出 {1} 位人物的离线资料 Markdown', 'No portraits written yet — exported offline notes for {1} character(s) as Markdown.', off), 3400);
}
function bioHubListHTML(){
  var box = $('#bioHubList'); if (!box || !MODEL) return;
  var q = (BIO_HUB.q || '').trim().toLowerCase();
  var all = (MODEL.chars || []).slice().sort(function(a, b){ return (b.count || 0) - (a.count || 0); });
  var list = q ? all.filter(function(c){ return c.name.toLowerCase().indexOf(q) >= 0 || (c.aliases || []).some(function(a){ return String(a).toLowerCase().indexOf(q) >= 0; }); }) : all;
  if (!list.length){ box.innerHTML = '<div class="empty">' + T('没有匹配的人物', 'No matching character') + '</div>'; return; }
  var wrote = BIO_HUB.wrote || {};
  box.innerHTML = list.map(function(c){
    var has = !!wrote[c.name];
    return '<button type="button" class="bh-row' + (has ? ' on' : '') + '" data-act="bioPick" data-cid="' + escAttr(c.id) + '">'
      + '<span class="p-ava">' + escHtml(c.name.charAt(0)) + '</span>'
      + '<span class="p-main"><span class="p-name">' + escHtml(c.name) + '</span>'
      + '<span class="p-sub">' + escHtml(T('出现 {1} 次', 'Mentioned ×{1}', c.count || 0)) + (c.aliases && c.aliases.length ? ' · ' + escHtml(T('别名：{1}', 'aka {1}', c.aliases.slice(0, 2).join('、'))) : '') + '</span></span>'
      + '<span class="bh-st' + (has ? ' on' : '') + '">' + (has ? T('已写', 'Done') : T('未写', 'New')) + '</span>'
      + '<span class="p-bio">✦ ' + (has ? T('打开', 'Open') : T('写小传', 'Write')) + '</span>'
      + '</button>';
  }).join('');
}
async function bioHubFill(){
  if (!BOOK) return;
  var pre = 'bio:' + BOOK.id + ':', wrote = {};
  try{ var ks = await auxKeys(pre); (ks || []).forEach(function(k){ wrote[String(k).slice(pre.length)] = 1; }); }catch(e){}
  BIO_HUB.wrote = wrote;
  var n = Object.keys(wrote).length;
  var cnt = $('#bioHubCnt'); if (cnt) cnt.textContent = T('已写 {1} 篇', '{1} written', n);
  bioHubListHTML();
}
function bioHubOpen(){
  if (!BOOK || !MODEL){ toast(T('先打开一本书', 'Open a book first.')); return; }
  if (!MODEL.chars || !MODEL.chars.length){ toast(T('这本书还没有识别到人物。先在「人物」里添加或识别。', 'No characters recognised yet.'), 2800); return; }
  BIO_HUB = { q: '', wrote: {} };
  var body = '<div class="ai-panel" id="bioHub" data-state="done">'
    + '<div class="ai-head"><b>' + T('人物小传', 'Character portraits') + '</b><span class="muted">' + T('点一行直接写 / 看小传；也可以选中正文里的人名，从工具条或右键菜单直达', 'Tap a row to write or open a portrait; you can also select a name in the text and use the toolbar or right-click menu') + '</span></div>'
    + '<div class="field-row ppl-search"><input type="search" id="bioHubQ" placeholder="' + escAttr(T('搜人物名或别名', 'Search name or alias')) + '" value=""><button class="btn small" data-act="bioHubClear">' + T('清除', 'Clear') + '</button></div>'
    + '<div id="bioHubList" class="bh-list"><p class="muted">…</p></div>'
    + '</div>'
    + '<div class="modal-foot ai-foot"><button type="button" class="btn small" data-act="bioExportAll">↓ ' + T('导出全部小传 Markdown', 'Export all portraits (.md)') + '</button><span class="muted" id="bioHubCnt"></span><button type="button" class="btn primary" data-act="closeModal">' + T('关闭', 'Close') + '</button></div>';
  openModal(T('人物小传 · 点一行直接写或看', 'Character portraits · tap a row to write or open'), body);
  bioHubFill();
}
function charOfSelection(text){
  if (!MODEL || !MODEL.chars || !MODEL.chars.length) return null;
  var s = String(text || '').replace(/[\s\u3000]+/g, '').replace(/^[「『“”"'‘’（(【\[\-—·、，。！？…]+/, '').replace(/[」』“”"'‘’）)】\]\-—·、，。！？…]+$/, '');
  if (s.length < 2 || s.length > 8) return null;
  var best = null;
  MODEL.chars.forEach(function(c){
    if (!c || !c.name) return;
    var hit = (c.name === s) || (c.aliases || []).indexOf(s) >= 0;
    if (!hit && c.name.length > s.length && c.name.indexOf(s) >= 0) hit = true;
    if (hit && (!best || (c.count || 0) > (best.count || 0))) best = c;
  });
  return best;
}

/* ---------- 关系解读 ---------- */
function relAnsInner(out, busy){
  if (out) return '<div class="bd-ans ai-ans" id="rrAns">' + escHtml(out).replace(/\n+/g, '<br>') + '</div>' + (busy ? '<p class="muted mt-typing">' + T('正在补充…', 'Still writing…') + '</p>' : '');
  if (busy) return '<p class="ai-wait" id="rrWait">' + T('正在读两人的关系句与同场句，解读这段关系…（最多约 120 秒）', 'Reading their relation and co-mention sentences… (up to about 120 s)') + '</p><div class="bd-ans ai-ans" id="rrAns" style="display:none"></div>';
  return '';
}
function relModal(out, cached, errMsg, usage, busy){
  var isBusy = (typeof busy === 'boolean') ? busy : !!RR.busy;
  var has = !!out;
  var sub = T('关系解读 · 只发两人之间的明确关系句、同场句与各自资料', 'Relation reading · sends only relation sentences, co-mentions and each character’s notes');
  var body = '<div class="ai-panel" id="rrBox" data-state="' + (has ? 'done' : (errMsg ? 'err' : (isBusy ? 'busy' : 'idle'))) + '">'
    + '<div class="ai-head"><b>' + escHtml(RR.a) + ' ↔ ' + escHtml(RR.b) + '</b><span class="muted">' + sub + '</span></div>'
    + relAnsInner(out, isBusy)
    + (errMsg ? '<p class="bd-err">' + escHtml(errMsg) + '</p>' : '')
    + bioEvHTML(RR.ev)
    + '</div>'
    + '<p class="muted ai-note">' + T('AI 推断，可能有错误、遗漏或误读，请以原文为准。图中虚线只是同场推测，不等于关系；关系以原文与可靠资料为准。', 'AI inference — may be wrong, incomplete or misleading; trust the text. Dashed lines in the map are co-mention guesses only, not relations.') + (usage && usage.total_tokens ? ' · tokens ' + escHtml(String(usage.total_tokens)) : '') + (cached ? ' · ' + T('本机缓存，不再请求', 'cached on this device, no request') : '') + '</p>'
    + '<div class="modal-foot ai-foot">'
    + (isBusy ? '<button type="button" class="btn small danger" data-act="rrStop">' + T('停止', 'Stop') + '</button>' : '')
    + (has ? '<button type="button" class="btn small" data-act="rrAgain">' + T('重新解读', 'Regenerate') + '</button><button type="button" class="btn small" data-act="rrCopy">' + T('复制', 'Copy') + '</button><button type="button" class="btn small" data-act="rrSave">' + T('存成想法（人物）', 'Save as note (Character)') + '</button>' : '')
    + '<button type="button" class="btn primary" data-act="closeModal">' + T('关闭', 'Close') + '</button>'
    + '</div>';
  openModal(T('关系解读 · {1} 与 {2}', 'Relation reading · {1} & {2}', RR.a, RR.b), body);
}
function relRead(a, b, again){
  if (!BOOK || !MODEL || !a || !b) return;
  var pn = pairNamesOf(a, b);
  var seq = (RR.seq || 0) + 1;
  RR = { key: rrKey(pn.a, pn.b), a: pn.a, b: pn.b, data: '', busy: false, err: '', stopped: false, ctl: null, usage: null, cached: false, ts: 0, seq: seq, ev: pairEvidence(pn.a, pn.b), closed: false };
  if (!again){
    relModal('', false, '', null, false);
    auxGet(RR.key).then(function(cached){
      if (RR.seq !== seq || RR.closed) return;
      if (cached && cached.text){
        RR.data = String(cached.text); RR.cached = true; RR.ts = cached.ts || 0; RR.usage = cached.usage || null;
        relModal(RR.data, true, '', RR.usage, false); return;
      }
      relStart(seq);
    }).catch(function(){ if (RR.seq === seq && !RR.closed) relStart(seq); });
    return;
  }
  relStart(seq);
}
function relStart(seq){
  if (RR.seq !== seq || RR.closed) return;
  if (!mtEnsureAi()){ RR.busy = false; return; }
  RR.busy = true; RR.stopped = false; RR.err = ''; RR.data = ''; RR.cached = false;
  RR.ctl = aiNewCtl();
  relModal('', false, '', null, true);
  var key = RR.key;
  var msgs = [{ role: 'system', content: relSys() }, { role: 'user', content: RR.ev.block + (LANG === 'en' ? '\n\nRead this relation now, following the three labels.' : '\n\n请按上面三段的要求解读这两人的关系。') }];
  mtStream(msgs, { temperature: 0.45, timeout: 120000, ctl: RR.ctl, isStop: function(){ return RR.stopped; } }, function(d, full){
    if (RR.seq !== seq || RR.closed) return;
    RR.data = full;
    var el = $('#rrAns');
    if (el){ el.style.display = ''; el.innerHTML = escHtml(full).replace(/\n+/g, '<br>'); }
    else { var box2 = $('#rrBox'); if (box2) box2.innerHTML = relAnsInner(full, true); }
    var rw = $('#rrWait'); if (rw) rw.style.display = 'none';
  }).then(function(r){
    if (RR.seq !== seq) return;
    RR.busy = false; RR.ctl = null;
    if (RR.closed) return;
    RR.data = String(r.text || RR.data || '').trim(); RR.usage = r.usage || null; RR.ts = Date.now();
    try{ auxPut(key, { text: RR.data, ts: RR.ts, usage: RR.usage }); }catch(e){}
    relModal(RR.data, false, '', RR.usage, false);
  }).catch(function(err){
    if (RR.seq !== seq) return;
    RR.busy = false; RR.ctl = null;
    if (RR.closed) return;
    if (RR.data && RR.data.trim()){
      RR.ts = Date.now();
      try{ auxPut(key, { text: RR.data, ts: RR.ts, usage: RR.usage }); }catch(e){}
      relModal(RR.data, false, '', RR.usage, false); return;
    }
    RR.err = aiErrOf(err, RR.stopped);
    relModal('', false, RR.err, null, false);
  });
}
function relStopNow(){
  if (!RR.busy) return;
  RR.stopped = true;
  try{ if (RR.ctl) RR.ctl.abort(); }catch(e){}
  RR.busy = false;
  if (RR.data && RR.data.trim()) relModal(RR.data, false, '', RR.usage, false);
  else relModal('', false, T('已停止。', 'Stopped.'), null, false);
}
function relCopy(){
  if (!RR.data) return;
  copyPlain(RR.data, T('已复制关系解读', 'Relation reading copied.'));
}
function relSave(){
  if (!RR.data || !BOOK) return;
  var ev = RR.ev || pairEvidence(RR.a, RR.b);
  var q = ev && ev.quotes && ev.quotes.length ? ev.quotes[0] : null;
  var s = q ? quoteSent(q.ch, q.quote) : null;
  if (!s){ toast(T('没找到可挂想法的原句，可以先复制解读。', 'No matching sentence to anchor the note; copy the reading instead.'), 2800); return; }
  var ok = mtSaveToMark(s, '【关系解读 · ' + RR.a + ' 与 ' + RR.b + '】\n' + String(RR.data).slice(0, 1800), '人物', T('人物', 'Character'));
  if (ok) toast(T('已存成想法（带「人物」标签）', 'Saved as a note (Character tag).')); else toast(T('没能存成想法，可以先复制。', 'Could not save the note; copy it instead.'), 2800);
}

/* ---------- 问 TA 的事（人物关系追问） ---------- */
function paAnsHTML(){
  var st = PA;
  if (st.ans) return '<div class="ai-head" style="margin-top:8px"><b>' + T('答', 'Answer') + '</b>' + (st.q ? '<span class="muted">' + T('问：{1}', 'Q: {1}', escHtml(trunc(st.q, 46))) + '</span>' : '') + '</div><div class="bd-ans ai-ans" id="paAns">' + escHtml(st.ans).replace(/\n+/g, '<br>') + '</div>' + (st.busy ? '<p class="mt-typing muted">' + T('正在补充…', 'Still writing…') + '</p>' : '');
  if (st.busy) return '<p class="ai-wait">' + T('正在读 TA 的资料与原句，准备回答…（最多约 120 秒）', 'Reading their notes and sentences… (up to about 120 s)') + '</p>';
  if (st.err) return '<p class="bd-err">' + escHtml(st.err) + '</p>';
  return '<p class="muted pa-idle">' + T('点上面的快捷问题，或在下面输入你想问 TA 的事。', 'Tap a quick question above, or type your own below.') + '</p>';
}
function paModal(){
  var st = PA;
  var c = (MODEL && MODEL.byId) ? MODEL.byId[st.cid] : null;
  if (!c) return;
  var en = LANG === 'en';
  var quick = (en ? ['What do they want in this book?', 'Which relationship matters most to them?', 'How do they change across the book?', 'Where is the text unclear about them?']
    : ['TA 在这本书里想要什么？', 'TA 和谁的关系最关键？', 'TA 前后有什么变化？', '原文有哪些地方读不透 TA？']).map(function(q){
      return '<button type="button" class="pa-q" data-act="paQuick" data-q="' + escAttr(q) + '">' + escHtml(q) + '</button>';
    }).join('');
  var body = '<div id="paRoot" class="ai-panel pa-root">'
    + '<div class="ai-head"><b>' + escHtml(c.name) + '</b><span class="muted">' + T('问 TA 的事 · 先离线整理人物卡资料与原句，再请模型回答', 'Ask about them · card notes and sentences gathered offline first') + '</span></div>'
    + '<div class="pa-qs">' + quick + '</div>'
    + '<div class="pa-in"><input type="text" id="paQ" maxlength="200" autocomplete="off" value="' + escAttr(st.q || '') + '" placeholder="' + escAttr(T('写下你想问的，例如：TA 为什么一直不肯过江？', 'Type your question, e.g. why do they refuse to cross?')) + '"><button type="button" class="btn small primary" id="paSend" data-act="paSend"' + (st.busy ? ' disabled' : '') + '>✦ ' + T('问', 'Ask') + '</button></div>'
    + '<div id="paAnsWrap" class="pa-ans-wrap">' + paAnsHTML() + '</div>'
    + bioEvHTML(st.ev)
    + '</div>'
    + '<p class="muted ai-note">' + T('AI 推断，可能有错误、遗漏或误读，请以原文为准。只发人物名与别名、出现章节、离线关系摘要、书中相关原句与你的问题，不发全书、不带设备标识。', 'AI inference — may be wrong, incomplete or misleading; trust the text. Sends only the name and aliases, chapter mentions, offline relation notes, related sentences and your question — never the whole book, no device identifiers.') + (st.usage && st.usage.total_tokens ? ' · tokens ' + escHtml(String(st.usage.total_tokens)) : '') + '</p>'
    + '<div class="modal-foot ai-foot">'
    + (st.busy ? '<button type="button" class="btn small danger" data-act="paStop">' + T('停止', 'Stop') + '</button>' : '')
    + (st.ans ? '<button type="button" class="btn small" data-act="paCopy">' + T('复制回答', 'Copy answer') + '</button><button type="button" class="btn small" data-act="paSave" data-cid="' + escAttr(c.id) + '">' + T('存成想法（人物）', 'Save as note (Character)') + '</button><button type="button" class="btn small" data-act="paAgain">' + T('再答一次', 'Ask again') + '</button>' : '')
    + '<button type="button" class="btn primary" data-act="closeModal">' + T('关闭', 'Close') + '</button>'
    + '</div>';
  openModal(T('问 TA 的事 · {1}', 'Ask about them · {1}', c.name), body);
}
function paOpen(cid){
  if (!BOOK || !MODEL || !MODEL.byId || !MODEL.byId[cid]) return;
  var c = MODEL.byId[cid];
  var seq = (PA.seq || 0) + 1;
  PA = { cid: cid, name: c.name, q: '', ans: '', busy: false, err: '', stopped: false, ctl: null, usage: null, seq: seq, ev: bioEvidence(c), ts: 0, closed: false };
  paModal();
  setTimeout(function(){ var q = $('#paQ'); if (q) try{ q.focus(); }catch(e){} }, 60);
}
function paQuick(q){
  var el = $('#paQ'); if (el) el.value = q;
  paSend();
}
function paSend(){
  var st = PA;
  if (!st || !st.cid || st.busy) return;
  var c = (MODEL && MODEL.byId) ? MODEL.byId[st.cid] : null;
  if (!c) return;
  var qEl = $('#paQ');
  if (qEl && String(qEl.value || '').trim()) st.q = String(qEl.value).trim().slice(0, 200);
  if (!st.q){ toast(T('先写下想问的，或点上面的快捷问题。', 'Type a question or tap a quick one above.')); if (qEl) try{ qEl.focus(); }catch(e){} return; }
  if (!mtEnsureAi()) return;
  st.busy = true; st.stopped = false; st.err = ''; st.ans = ''; st.ts = 0; st.usage = null; st.closed = false;
  if (!st.ev || st.ev.cid !== st.cid) st.ev = bioEvidence(c);
  var seq = (st.seq || 0) + 1; st.seq = seq;
  st.ctl = aiNewCtl();
  paModal();
  var user = st.ev.block + '\n\n' + (LANG === 'en' ? ('Reader’s question: ' + st.q + '\nAnswer using only the material above.') : ('读者的问题：' + st.q + '\n请只根据上面的材料回答。'));
  mtStream([{ role: 'system', content: paSys() }, { role: 'user', content: user }], { temperature: 0.45, timeout: 120000, ctl: st.ctl, isStop: function(){ return st.stopped; } }, function(d, full){
    if (PA.seq !== seq || PA.closed) return;
    st.ans = full;
    var el = $('#paAns');
    if (el) el.innerHTML = escHtml(full).replace(/\n+/g, '<br>');
    else { var w = $('#paAnsWrap'); if (w) w.innerHTML = paAnsHTML(); }
  }).then(function(r){
    if (PA.seq !== seq) return;
    st.busy = false; st.ctl = null;
    if (st.closed) return;
    st.ans = String(r.text || st.ans || '').trim(); st.usage = r.usage || null; st.ts = Date.now();
    paModal();
  }).catch(function(err){
    if (PA.seq !== seq) return;
    st.busy = false; st.ctl = null;
    if (st.closed) return;
    if (st.ans && st.ans.trim()){ st.ts = Date.now(); paModal(); return; }
    st.err = aiErrOf(err, st.stopped);
    paModal();
  });
}
function paStopNow(){
  if (!PA.busy) return;
  PA.stopped = true;
  try{ if (PA.ctl) PA.ctl.abort(); }catch(e){}
  PA.busy = false;
  if (!(PA.ans && PA.ans.trim())) PA.err = T('已停止。', 'Stopped.');
  paModal();
}
function paAgain(){
  if (PA.busy || !PA.cid) return;
  paSend();
}
function paCopy(){
  if (!PA.ans) return;
  copyPlain(PA.ans, T('已复制回答', 'Answer copied.'));
}
function paSave(){
  if (!PA.ans || !BOOK) return;
  var c = (MODEL && MODEL.byId) ? MODEL.byId[PA.cid] : null;
  if (!c) return;
  var ev = PA.ev || bioEvidence(c);
  var q = ev && ev.quotes && ev.quotes.length ? ev.quotes[0] : null;
  var s = q ? quoteSent(q.ch, q.quote) : null;
  if (!s) s = firstSentOfChar(c);
  if (!s){ toast(T('没找到可挂想法的原句，可以先复制回答。', 'No matching sentence to anchor the note; copy the answer instead.'), 2800); return; }
  var note = '【问 ' + c.name + '】问：' + (PA.q || '') + '\n答：' + String(PA.ans).slice(0, 1800);
  var ok = mtSaveToMark(s, note, '人物', T('人物', 'Character'));
  if (ok) toast(T('已存成想法（带「人物」标签）', 'Saved as a note (Character tag).')); else toast(T('没能存成想法，可以先复制。', 'Could not save the note; copy it instead.'), 2800);
}

/* ---------- 脉络 · 本章人物动向（写在对应章下，缓存本机） ---------- */
function storyOf(){ try{ return getStory(); }catch(e){ return null; } }
function stNoteEvidence(ci){
  var st = storyOf(); if (!st) return null;
  var sc = st.chapters[ci]; if (!sc) return null;
  var en = LANG === 'en', L = [];
  L.push(en ? ('Book: ' + (BOOK.title || '') + '\nChapter ' + (ci + 1) + ': ' + (sc.title || '')) : ('书名：《' + (BOOK.title || '') + '》\n第 ' + (ci + 1) + ' 章：' + (sc.title || '')));
  if (sc.chars && sc.chars.length) L.push((en ? 'Characters on stage (mentions): ' : '本章出场（出现次数）：') + sc.chars.slice(0, 8).map(function(x){ return x.name + ' ×' + x.n; }).join(en ? ', ' : '、'));
  if (sc.facts && sc.facts.length){
    L.push(en ? 'Relation clues first stated in this chapter:' : '本章首次出现的明确关系线索：');
    sc.facts.slice(0, 6).forEach(function(x){
      var f = x.fact || {};
      var q = (f.ev && f.ev[0] && f.ev[0].quote) ? String(f.ev[0].quote) : '';
      L.push('- ' + (f.sub || '') + ' ' + relLabel(f.rel || '') + ' ' + (f.obj || '') + (q ? (en ? ' — “' : '——“') + trunc(q, 70) + '”' : ''));
    });
  }
  if (sc.keys && sc.keys.length){ L.push(en ? 'Key lines from this chapter:' : '本章关键句：'); sc.keys.forEach(function(q){ L.push('“' + q + '”'); }); }
  var pk = (typeof PACK_CI !== 'undefined' && PACK_CI && PACK_CI[ci]) ? PACK_CI[ci] : null;
  if (pk && pk.guide) L.push((en ? 'Existing pre-read guide for this chapter (AI): ' : '本章已有预读导读（AI）：') + trunc(String(pk.guide), 200));
  return L.join('\n');
}
function stNoteHTML(ci){
  var st = ST_AI || {};
  if (st.busy && st.busy[ci]) return '<span class="st-ai-wait">' + T('正在写本章人物动向…', 'Writing this chapter’s movements…') + '</span> <button type="button" class="lnk" data-act="stNoteStop" data-ci="' + ci + '">' + T('停止', 'Stop') + '</button>';
  var n = st.notes && st.notes[ci];
  if (n && n.text){
    return '<div class="bd-ans st-ai-tx">' + escHtml(n.text).replace(/\n+/g, '<br>') + '</div>'
      + '<div class="st-ai-acts"><span class="muted">' + T('AI 推断，可能有错误、遗漏或误读，以原文为准', 'AI inference — may be wrong or incomplete; trust the text') + (n.cached ? ' · ' + T('本机缓存', 'cached') : '') + '</span>'
      + '<button type="button" class="lnk" data-act="stNote" data-ci="' + ci + '" data-again="1">' + T('重写', 'Rewrite') + '</button>'
      + '<button type="button" class="lnk" data-act="stNoteCopy" data-ci="' + ci + '">' + T('复制', 'Copy') + '</button></div>';
  }
  if (st.err && st.err[ci]) return '<span class="bd-err">' + escHtml(st.err[ci]) + '</span> <button type="button" class="lnk" data-act="stNote" data-ci="' + ci + '">' + T('再试', 'Retry') + '</button>';
  return '<button type="button" class="btn small st-ai-btn" data-act="stNote" data-ci="' + ci + '">✦ ' + T('补写本章人物动向', 'Add AI movements') + '</button> <span class="muted st-ai-hint">' + T('只发本章关键句 · 出场 · 关系线索', 'sends this chapter’s key lines, cast and clues only') + '</span>';
}
function stNoteSync(ci){
  var el = document.getElementById('stAi_' + ci);
  if (el) el.innerHTML = stNoteHTML(ci);
}
function stNotesLoad(a, b){
  if (!BOOK) return;
  if (ST_AI.book !== BOOK.id) ST_AI = { book: BOOK.id, notes: {}, busy: {}, err: {}, stopped: {}, ctl: {}, usage: {}, seq: {}, loaded: {} };
  var bid = BOOK.id;
  for (var ci = a; ci <= b; ci++){
    if (ST_AI.notes[ci] || (ST_AI.loaded && ST_AI.loaded[ci])) continue;
    (function(ci2){
      ST_AI.loaded[ci2] = true;
      auxGet('stdm:' + bid + ':' + ci2).then(function(v){
        if (v && v.text && ST_AI.book === bid && !ST_AI.notes[ci2]){
          ST_AI.notes[ci2] = { text: String(v.text), ts: v.ts || 0, usage: v.usage || null, cached: true };
          stNoteSync(ci2);
        }
      }).catch(function(){});
    })(ci);
  }
}
function stNote(ci, again){
  ci = parseInt(ci, 10);
  if (!BOOK || !MODEL || isNaN(ci) || !BOOK.chapters[ci]) return;
  if (ST_AI.book !== BOOK.id) ST_AI = { book: BOOK.id, notes: {}, busy: {}, err: {}, stopped: {}, ctl: {}, usage: {}, seq: {}, loaded: {} };
  if (ST_AI.busy[ci]) return;
  if (!again && ST_AI.notes[ci]){ stNoteSync(ci); return; }
  var ev = stNoteEvidence(ci);
  if (!ev){ toast(T('这一章还没有可用的脉络素材。', 'No outline material for this chapter yet.')); return; }
  if (!mtEnsureAi()) return;
  var bid = BOOK.id, key = 'stdm:' + bid + ':' + ci;
  var seq = (ST_AI.seq[ci] || 0) + 1; ST_AI.seq[ci] = seq;
  ST_AI.busy[ci] = true; ST_AI.stopped[ci] = false; ST_AI.err[ci] = '';
  ST_AI.ctl[ci] = aiNewCtl();
  stNoteSync(ci);
  var msgs = [{ role: 'system', content: stNoteSys() }, { role: 'user', content: ev + (LANG === 'en' ? '\n\nWrite this chapter’s “character movements” note now.' : '\n\n请写这一章的「人物动向」。') }];
  mtStream(msgs, { temperature: 0.4, timeout: 90000, ctl: ST_AI.ctl[ci], isStop: function(){ return !!ST_AI.stopped[ci]; } }).then(function(r){
    if (ST_AI.seq[ci] !== seq || ST_AI.book !== bid) return;
    ST_AI.busy[ci] = false; ST_AI.ctl[ci] = null;
    var out = String(r.text || '').trim();
    if (!out) { ST_AI.err[ci] = T('接口返回了空内容，再试一次。', 'The endpoint returned an empty answer — try again.'); stNoteSync(ci); return; }
    ST_AI.notes[ci] = { text: out, ts: Date.now(), usage: r.usage || null, cached: false };
    try{ auxPut(key, { text: out, ts: ST_AI.notes[ci].ts, usage: r.usage || null }); }catch(e){}
    stNoteSync(ci);
  }).catch(function(err){
    if (ST_AI.seq[ci] !== seq || ST_AI.book !== bid) return;
    ST_AI.busy[ci] = false; ST_AI.ctl[ci] = null;
    ST_AI.err[ci] = aiErrOf(err, ST_AI.stopped[ci]);
    stNoteSync(ci);
  });
}
function stNoteStop(ci){
  ci = parseInt(ci, 10); if (isNaN(ci)) return;
  ST_AI.stopped[ci] = true;
  try{ if (ST_AI.ctl[ci]) ST_AI.ctl[ci].abort(); }catch(e){}
  ST_AI.busy[ci] = false;
  ST_AI.err[ci] = T('已停止。', 'Stopped.');
  stNoteSync(ci);
}
function stNoteCopy(ci){
  ci = parseInt(ci, 10);
  var n = ST_AI.notes && ST_AI.notes[ci];
  if (n && n.text) copyPlain(n.text, T('已复制本章人物动向', 'Chapter note copied.'));
}

/* ---------- 今日回顾（Readwise Daily Review 式，纯离线） ---------- */
function dayReviewMarks(){
  var list = MARKS.slice();
  if (!list.length) return [];
  var day = new Date();
  var seed = day.getFullYear() * 10000 + (day.getMonth() + 1) * 100 + day.getDate();
  function h(s){ var x = seed; s = String(s || ''); for (var i = 0; i < s.length; i++) x = (x * 31 + s.charCodeAt(i)) % 2147483647; return x; }
  list.sort(function(a, b){ return h(a.id) - h(b.id); });
  var withNote = list.filter(function(m){ return String(m.note || '').trim(); });
  var rest = list.filter(function(m){ return !String(m.note || '').trim(); });
  return withNote.concat(rest).slice(0, 8);
}
function dayReview(){
  if (!BOOK){ toast(T('先打开一本书。', 'Open a book first.')); return; }
  var list = dayReviewMarks();
  if (!list.length){ toast(T('还没有划线或想法，先读几句再回来回顾。', 'No highlights or notes yet — read a little, then come back.')); return; }
  var html = '<p class="muted" style="font-size:12.5px;line-height:1.7">' + T('每天按日期换一批，挑出 {1} 条划线 / 想法快速回看——纯离线，不发请求。', 'A handful of highlights and notes chosen for today ({1}) — fully offline, no request.', list.length) + '</p><div class="dr-list">' + list.map(function(m){
    var chT = (BOOK.chapters[m.ch] && BOOK.chapters[m.ch].title) || '';
    var tags = (m.tags || []).map(function(t){ return '<span class="chip">' + escHtml(mkTagLabel(t)) + '</span>'; }).join('');
    return '<div class="dr-item" data-id="' + escAttr(m.id) + '">'
      + '<div class="dr-ch">' + T('第 {1} 章 · {2}', 'Ch. {1} · {2}', m.ch + 1, escHtml(disp(chT || T('无标题', 'untitled')))) + '</div>'
      + '<div class="dr-q">“' + escHtml(trunc(disp(m.text), 140)) + '”</div>'
      + (tags ? '<div class="dr-tags">' + tags + '</div>' : '')
      + (String(m.note || '').trim() ? '<div class="dr-note">' + escHtml(disp(String(m.note).slice(0, 260))) + '</div>' : '')
      + '<div class="dr-acts"><button type="button" class="lnk" data-act="drGo" data-id="' + escAttr(m.id) + '">' + T('回到原句', 'Go to sentence') + '</button><button type="button" class="lnk" data-act="drEdit" data-id="' + escAttr(m.id) + '">' + T('改想法', 'Edit note') + '</button></div>'
      + '</div>';
  }).join('') + '</div>';
  openModal(T('今日回顾', 'Today’s review'), html);
}

/* ---------- 整书学习卡（人物 + 关系 + 脉络 + 缓存的小传/解读/动向 + 笔记 + 导师记录） ---------- */
function studyPackMd(book, model, bios, rrs, stdms, marks, mtMd){
  if (!book) return '';
  var en = LANG === 'en', L = [];
  var today = '';
  try{ var d0 = new Date(); today = d0.getFullYear() + '-' + ('0' + (d0.getMonth() + 1)).slice(-2) + '-' + ('0' + d0.getDate()).slice(-2); }catch(e){}
  var chars = (model && model.chars) || [];
  if (en){
    L.push('# Study pack — 《' + (book.title || '') + '》', '');
    L.push('> Exported by Emendleaf 1.0' + (today ? ' · ' + today : '') + '. Offline rules and AI notes may be wrong, incomplete or misleading; trust the original text.', '');
    L.push('## Characters', '');
    if (!chars.length) L.push('(no characters recognised)');
    chars.slice(0, 40).forEach(function(c){
      L.push('### ' + c.name + (c.aliases && c.aliases.length ? ' (' + c.aliases.join(', ') + ')' : '') + ' — ×' + c.count, '');
      var fl = factsFor(c.id);
      fl.slice(0, 6).forEach(function(x){
        var f = x.fact || {};
        L.push('- ' + (f.sub || '') + ' is ' + (f.obj || '') + '’s ' + relLabel(f.rel || '') + (f.ev && f.ev[0] && f.ev[0].quote ? ' — “' + trunc(String(f.ev[0].quote), 70) + '”' : ''));
      });
      var b = bios && bios[c.name];
      if (b && b.text) L.push('', '*Portrait (AI-generated; may be wrong):* ' + String(b.text).replace(/\n+/g, ' '));
      L.push('');
    });
    var rkeys = rrs ? Object.keys(rrs) : [];
    if (rkeys.length){
      L.push('## Relation readings (AI-generated; may be wrong)', '');
      rkeys.forEach(function(k){
        var rr = rrs[k]; if (!rr || !rr.text) return;
        L.push('### ' + (rr.a || '?') + ' ↔ ' + (rr.b || '?'), '', String(rr.text).replace(/\n+/g, ' '), '');
      });
    }
    var ciKeys = stdms ? Object.keys(stdms).map(Number).filter(function(x){ return !isNaN(x); }).sort(function(a, b){ return a - b; }) : [];
    if (ciKeys.length){
      L.push('## Chapter movements (AI-generated; may be wrong)', '');
      ciKeys.forEach(function(ci){
        var n = stdms[ci]; if (!n || !n.text) return;
        L.push('### Ch. ' + (ci + 1) + ' · ' + ((book.chapters[ci] && book.chapters[ci].title) || ''), '', String(n.text).replace(/\n+/g, ' '), '');
      });
    }
    L.push('## Highlights & notes', '');
    if (!marks || !marks.length) L.push('(none)');
    (marks || []).slice().sort(function(a, b){ return a.ch - b.ch || a.p - b.p || a.s - b.s; }).forEach(function(m){
      L.push('- [Ch. ' + (m.ch + 1) + '] ' + (m.tags && m.tags.length ? '[' + m.tags.map(mkTagEn).join(', ') + '] ' : '') + '“' + m.text + '”' + (m.note ? ' — ' + String(m.note).replace(/\n+/g, ' ') : ''));
    });
    L.push('');
    if (mtMd) L.push(mtMd);
    L.push('---', '© 永远的兰兰 (Lanlan Eternal)');
    return L.join('\n');
  }
  L.push('# 《' + (book.title || '') + '》整书学习卡', '');
  L.push('> 由 Emendleaf 1.0 导出' + (today ? ' · ' + today : '') + '。离线规则与 AI 笔记可能有错误、遗漏或误读，请以原文为准。', '');
  L.push('## 人物', '');
  if (!chars.length) L.push('（还没识别到人物）');
  chars.slice(0, 40).forEach(function(c){
    L.push('### ' + c.name + (c.aliases && c.aliases.length ? '（又称：' + c.aliases.join('、') + '）' : '') + ' — 出现 ' + c.count + ' 次', '');
    var fl = factsFor(c.id);
    fl.slice(0, 6).forEach(function(x){
      var f = x.fact || {};
      L.push('- ' + (f.sub || '') + ' 是 ' + (f.obj || '') + ' 的 ' + relLabel(f.rel || '') + (f.ev && f.ev[0] && f.ev[0].quote ? ' ——“' + trunc(String(f.ev[0].quote), 70) + '”' : ''));
    });
    var b = bios && bios[c.name];
    if (b && b.text) L.push('', '*人物小传（AI 生成，可能有错误、遗漏或误读）：* ' + String(b.text).replace(/\n+/g, ' '));
    L.push('');
  });
  var rkeys2 = rrs ? Object.keys(rrs) : [];
  if (rkeys2.length){
    L.push('## 关系解读（AI 生成，可能有错误、遗漏或误读）', '');
    rkeys2.forEach(function(k){
      var rr = rrs[k]; if (!rr || !rr.text) return;
      L.push('### ' + (rr.a || '?') + ' ↔ ' + (rr.b || '?'), '', String(rr.text).replace(/\n+/g, ' '), '');
    });
  }
  var ciKeys2 = stdms ? Object.keys(stdms).map(Number).filter(function(x){ return !isNaN(x); }).sort(function(a, b){ return a - b; }) : [];
  if (ciKeys2.length){
    L.push('## 章节人物动向（AI 生成，可能有错误、遗漏或误读）', '');
    ciKeys2.forEach(function(ci){
      var n = stdms[ci]; if (!n || !n.text) return;
      L.push('### 第 ' + (ci + 1) + ' 章 · ' + ((book.chapters[ci] && book.chapters[ci].title) || ''), '', String(n.text).replace(/\n+/g, ' '), '');
    });
  }
  L.push('## 划线笔记', '');
  if (!marks || !marks.length) L.push('（还没有划线）');
  (marks || []).slice().sort(function(a, b){ return a.ch - b.ch || a.p - b.p || a.s - b.s; }).forEach(function(m){
    L.push('- 【第 ' + (m.ch + 1) + ' 章】' + (m.tags && m.tags.length ? '【' + m.tags.join('】【') + '】' : '') + '“' + m.text + '”' + (m.note ? ' —— 想法：' + String(m.note).replace(/\n+/g, ' ') : ''));
  });
  L.push('');
  if (mtMd) L.push(mtMd);
  L.push('---', '© 永远的兰兰（Lanlan Eternal）');
  return L.join('\n');
}
async function exportStudy(){
  if (!BOOK || !MODEL) return;
  var bid = BOOK.id, bios = {}, rrs = {}, stdms = {};
  var bpre = 'bio:' + bid + ':', rpre = 'rr:' + bid + ':', spre = 'stdm:' + bid + ':';
  try{
    var kb = await auxKeys(bpre);
    for (var i = 0; i < kb.length; i++){ var v = await auxGet(kb[i]); if (v && v.text) bios[kb[i].slice(bpre.length)] = v; }
    var kr = await auxKeys(rpre);
    for (var j = 0; j < kr.length; j++){
      var rv = await auxGet(kr[j]);
      if (rv && rv.text){ var pk = kr[j].slice(rpre.length).split('|'); rrs[kr[j]] = { a: pk[0] || '', b: pk[1] || '', text: rv.text }; }
    }
    var ks = await auxKeys(spre);
    for (var k = 0; k < ks.length; k++){
      var sv = await auxGet(ks[k]);
      var ci = parseInt(ks[k].slice(spre.length), 10);
      if (sv && sv.text && !isNaN(ci)) stdms[ci] = sv;
    }
  }catch(e){}
  var mten = '';
  try{ await mtLoadRecords(); mten = mtNotesMd(BOOK, LANG === 'en'); }catch(e){}
  var md = studyPackMd(BOOK, MODEL, bios, rrs, stdms, MARKS, mten);
  downloadText(safeName(BOOK.title) + T('-整书学习卡.md', '-study-pack.md'), md, 'text/markdown;charset=utf-8');
  toast(T('已导出整书学习卡 Markdown（{1} 张人物小传、{2} 条关系解读、{3} 章人物动向）', 'Exported the study pack ({1} portraits, {2} relation readings, {3} chapter notes)', Object.keys(bios).length, Object.keys(rrs).length, Object.keys(stdms).length));
}

window.EL = {
  VERSION: '1.5.1',
  ocrPdfBook: ocrPdfBook,
  ocrPackMissing: ocrPackMissing,
  ocrFileBytes: ocrFileBytes,
  ocrLocalBase: ocrLocalBase,
  ocrClearPack: ocrClearPack,
  ocrCleanPage: ocrCleanPage,
  ocrTotalBytes: ocrTotalBytes,
  ocrUrlsFor: ocrUrlsFor,
  OCR_FILES: OCR_FILES,
  OCR_BASES: OCR_BASES,
  getOCR: function(){ return OCR; },
  analyzeBook: analyzeBook,
  splitChapters: splitChapters,
  decodeText: decodeText,
  parseEpub: parseEpub,
  buildEpub: buildEpub,
  buildTxt: buildTxt,
  buildCharactersMd: buildCharactersMd,
  buildStory: buildStory,
  buildStoryMd: buildStoryMd,
  renderStory: renderStory,
  unzip: unzip,
  makeZip: makeZip,
  zipBooks: zipBooks,
  zipEntries: zipEntries,
  sniffKind: sniffKind,
  importableKind: importableKind,
  kindOfName: kindOfName,
  bookFromKind: bookFromKind,
  importFiles: importFiles,
  saveBookRemote: saveBookRemote,
  openBook: openBook,
  openSide: openSide,
  closeSide: closeSide,
  goChapter: goChapter,
  nextPg: nextPg, prevPg: prevPg, nextCh: nextCh, prevCh: prevCh,
  runFind: runFind,
  mergeCharacters: mergeCharacters,
  showCharPop: showCharPop,
  bioOpen: bioOpen, bioHubOpen: bioHubOpen, bioExport: bioExport, bioExportAll: bioExportAll, bioMdSingle: bioMdSingle, bioMdBody: bioMdBody, charOfSelection: charOfSelection, selBarHTML: selBarHTML, getBio: function(){ return BIO; },
  replaceAllFlow: replaceAllFlow,
  jumpToQuote: jumpToQuote,
  renderGraph: renderGraph,
  getBook: function(){ return BOOK; },
  getModel: function(){ return MODEL; },
  getCur: function(){ return cur; },
  getS: function(){ return S; },
  getFind: function(){ return FIND; },
  getPG: function(){ return PG; },
  setS: function(k, v){ S[k] = v; },
  setType: setType,
  setTheme: setTheme,
  applyLang: applyLang,
  openDoc: openDoc,
  checkUpdate: checkUpdate,
  aiConfigModal: aiConfigModal,
  aiRewriteFlow: aiRewriteFlow,
  aiRequest: aiRequest,
  aiUrl: aiUrl,
  getAI: function(){ return AI; },
  setAI: function(a){ aiSave(a || {}); },
  openExt: openExt,
  updEnv: updEnv,
  cmpVer: cmpVer,
  getUPD: function(){ return UPD; },
  /* 0.7 */
  analyzeBookAsync: analyzeBookAsync,
  hydrateModel: hydrateModel,
  modelSig: modelSig,
  bookIsBig: bookIsBig,
  startAnalysis: startAnalysis,
  cancelAnalysis: cancelAnalysis,
  renderTOC: renderTOC,
  renderPeople: renderPeople,
  renderPeopleList: renderPeopleList,
  renderBandu: renderBandu,
  getStory: getStory,
  GLIMITset: function(v){ GLIMIT = (v === 'top' ? null : v); },
  getGLIMIT: function(){ return GLIMIT || 'top'; },
  setPeopleQ: function(q){ PEOPLE_Q = q; },
  getPeople: function(){ return {q: PEOPLE_Q, all: PEOPLE_ALL, limit: PEOPLE_LIMIT}; },
  ignoreName: ignoreName,
  unignoreAll: unignoreAll,
  shLoad: shLoad, shCreate: shCreate, shRename: shRename, shDelete: shDelete, shClear: shClear,
  shSetBook: shSetBook, shOfBook: shOfBook, shCount: shCount, shUnassign: shUnassign, shByBook: shOfBook,
  getSHV: function(){ return SHV; },
  shRefresh: shRefresh,
  openShelf: openShelf,
  getSH: function(){ return SH; },
  /* 0.8 */
  buildNotesMd: buildNotesMd,
  dictLookup: dictLookup,
  dictPop: dictPop,
  sentenceAt: sentenceAt,
  wordAt: wordAt,
  openSentenceAt: openSentenceAt,
  openSentenceRange: openSentenceRange,
  openSentenceOnMark: openSentenceOnMark,
  applyMark: applyMark,
  removeMarkRange: removeMarkRange,
  copySentence: copySentence,
  exportNotes: exportNotes,
  notesTabHTML: notesTabHTML,
  openNoteModal: openNoteModal,
  saveNoteNow: saveNoteNow,
  markById: markById,
  marksAfterParaEdit: marksAfterParaEdit,
  marksReconcileAll: marksReconcileAll,
  getMarks: function(){ return MARKS; },
  getSENT: function(){ return SENT; },
  getODICT: function(){ return ODICT; },
  /* 0.9 */
  aiChat: aiChat,
  bdParse: bdParse,
  bdPack: bdPack,
  bdStart: bdStart,
  bdPause: bdPause,
  bdClearAll: bdClearAll,
  bdEstimate: bdEstimate,
  banduLoad: banduLoad,
  banduStopAll: banduStopAll,
  curTerms: curTerms,
  showBdTerm: showBdTerm,
  explainSentence: explainSentence,
  askSendNow: askSendNow,
  askModal: askModal,
  getPACK_CI: function(){ return PACK_CI; },
  getBANDU: function(){ return BANDU; },
  getEXP: function(){ return EXP_SENT; },
  getASK: function(){ return ASK_CTX; },
  getTerms: curTerms,
  refresh: function(){ if (BOOK){ reanalyze(); renderReader(true); updateTitle(); } },
  /* 0.11 */
  getBM: function(){ return BMARKS; },
  bmLoad: bmLoad, bmToggle: bmToggleCurrent, bmToggleSent: bmToggleSent, bmGo: bmGo, bmDel: bmDel,
  bmAtPos: bmAtPos, bmAtSent: bmAtSent, bmExcerpt: bmExcerpt,
  getAUTO: function(){ return AUTO; },
  autoStart: autoStart, autoStop: autoStop, autoToggle: autoToggle, autoStepSpeed: autoStepSpeed,
  autoPageSec: autoPageSec, autoPxPerSec: autoPxPerSec, autoNoteText: autoNoteText,
  renderWelcome: renderWelcome, homeThemeFamily: homeThemeFamily, syncHomeUI: syncHomeUI,
  getNTQ: function(){ return NTQ; },
  setNTQ: function(o){ if (o) for (var kk in o) NTQ[kk] = o[kk]; ntRefreshBody(); },
  notesListHTML: notesListHTML, ntEdit: ntEdit,
  getMK_TAGS: function(){ return MK_TAGS; },
  /* 0.12 */
  tradOf: tradOf, disp: disp, sysDark: sysDark, applySysTheme: applySysTheme, themeFam: themeFam, syncSysThemeUI: syncSysThemeUI,
  volSyncNative: volSyncNative, volTurn: function(d){ return window.__elVol(d); },
  importFolderList: importFolderList, importDropData: importDropData, dropReadEntry: dropReadEntry, dirSkipPath: dirSkipPath,
  parseDocx: parseDocx, parseHtmlBook: parseHtmlBook, parseMobi: parseMobi, parsePdfBook: parsePdfBook, pdfTidy: pdfTidy, inflateBytes: inflateBytes,
  shSearchMarks: shSearchMarks, shMarksHTML: shMarksHTML, shHitGo: shHitGo, shCoverHTML: shCoverHTML, shEditInfoModal: shEditInfoModal, shInfoSave: shInfoSave,
  shBatchAssignModal: shBatchAssignModal, shBatchAssignSave: shBatchAssignSave, shBatchDelete: shBatchDelete, shBatchRemoveCur: shBatchRemoveCur, shBatchToggleBar: shBatchToggleBar, shBatchCount: shBatchCount,
  isMidTap: isMidTap, readerZone: readerZone, openModal: openModal, closeModal: closeModal, openConfirm: openConfirm,
  dbGet: dbGet, dbPut: dbPut, dbDel: dbDel, auxGet: auxGet, auxPut: auxPut, auxDel: auxDel,
  /* 0.13 */
  charsInText: charsInText, explainPerson: explainPerson, buildPersonMessages: buildPersonMessages, personQuotes: personQuotes, personRun: personRun,
  ctxTarget: ctxTarget, ctxHide: ctxHide, ctxOpen: ctxOpen, onCtxMenu: onCtxMenu, ctxSBarHTML: ctxSBarHTML, ctxPageHTML: ctxPageHTML, ctxShelfHTML: ctxShelfHTML, ctxSelHTML: ctxSelHTML,
  openFindPane: openFindPane, toggleDayNight: toggleDayNight, togglePageMode: togglePageMode, findInBookWord: findInBookWord, copySelection: copySelection,
  aiBaseUrl: aiBaseUrl, aiProbeFetch: aiProbeFetch, aiProbeRun: aiProbeRun, aiFillLocal: aiFillLocal, aiLocalBlockHTML: aiLocalBlockHTML,
  getAI: function(){ return AI; }, getAI_MODELS: function(){ return AI_MODELS; }, getAI_LOCAL: function(){ return AI_LOCAL; }, getPER: function(){ return PER_LAST; },
  /* 0.15 */
  getIMM: function(){ return IMM; }, setImmersive: setImmersive, toggleImmersive: toggleImmersive,
  getTTS: function(){ return TTS; }, ttsSupported: ttsSupported, ttsVoices: ttsVoices, ttsLangOf: ttsLangOf, ttsPickVoice: ttsPickVoice,
  ttsSents: ttsSents, ttsStart: ttsStart, ttsStop: ttsStop, ttsToggle: ttsToggle, ttsSyncUI: ttsSyncUI, ttsVoicesInit: ttsVoicesInit, ttsStartPara: ttsStartPara,
  syncTopUI: syncTopUI, syncLangBtn: syncLangBtn,
  selInfo: selInfo, applySelMark: applySelMark, selNoteOpen: selNoteOpen, showSelBar: showSelBar, hideSelBar: hideSelBar,
  selectParaText: selectParaText, ttsFromSel: ttsFromSel, ttsSentIdxOf: ttsSentIdxOf, ctxTtsRun: ctxTtsRun,
  getSELBAR: function(){ return SELBAR; },
  getLX: function(){ return LX; }, lxBoot: lxBoot, lxStop: lxStop, lxUsePreset: lxUsePreset,
  /* 0.17 */
  vpInit: vpInit, vpState: function(){ return VP; }, vpOnMsg: vpOnMsg, vpUse: vpUse, vpOff: vpOff, vpSel: vpSel, vpDownload: vpDownload, vpCancel: vpCancel, vpDelete: vpDelete,
  vpPack: VP_PACK, vpPacks: VP_PACKS, vpPool: VP_POOLS[VP_PACKS[0].id], vpPools: VP_POOLS, vpNarr: VP_NARR, vttsUse: vttsUse, vttsSidFor: vttsSidFor, vttsQuoteShare: vttsQuoteShare, vttsNameIn: vttsNameIn, vttsOnAudio: vttsOnAudio,
  roleOpen: roleOpen, roleSend: roleSend, roleClear: roleClear, roleCharOf: roleCharOf, roleSysPrompt: roleSysPrompt, roleModal: roleModal, rcState: function(){ return RC; },
  /* 0.18–0.20 导师团 */
  MENTORS: MENTORS,
  mtMentors: mtAllMentors, mtMentor: mtMentor, mtMentorName: mtMentorName, mtCustomLoad: mtCustomLoad, mtInit: mtInit, mtReset: mtReset,
  getMT: function(){ return MT; }, getMT_RT: function(){ return MT_RT; }, getMT_QUIZ: function(){ return MT_QUIZ; }, getMT_BOOKR: function(){ return MT_BOOKR; }, getMT_SOC: function(){ return MT_SOC; }, getMT_REC: function(){ return MT_REC; },
  mtSentFromSel: mtSentFromSel, mtCurSent: mtCurSent, mtFindQuoteCh: mtFindQuoteCh, mtEvidence: mtEvidence, mtEvidenceBlock: mtEvidenceBlock, mtEvidenceHTML: mtEvidenceHTML, mtQuoteHTML: mtQuoteHTML,
  mtPersonaRule: mtPersonaRule, mtQuestionOf: mtQuestionOf, mtAskMessages: mtAskMessages, mtRoundViewSys: mtRoundViewSys, mtRoundReviewSys: mtRoundReviewSys, mtRoundLeadSys: mtRoundLeadSys,
  mtViewsText: mtViewsText, mtReviewText: mtReviewText, mtStream: mtStream,
  mtCustomQ: mtCustomQ, mtCustomSaveFromForm: mtCustomSaveFromForm, mtPickHTML: mtPickHTML, mtFocusHTML: mtFocusHTML, mtStartersHTML: mtStartersHTML,
  mtAskOpen: mtAskOpen, mtAskBody: mtAskBody, mtAskSend: mtAskSend, mtAskStop: mtAskStop, mtAskPick: mtAskPick, mtAskStarter: mtAskStarter, mtAskEvToggle: mtAskEvToggle, mtAskCopy: mtAskCopy, mtAskSaveNote: mtAskSaveNote, mtSaveToMark: mtSaveToMark, mtAskStoreKey: mtAskStoreKey,
  mtLoadRecords: mtLoadRecords, mtRecordsOpen: mtRecordsOpen, mtRecordsListHTML: mtRecordsListHTML, mtRecView: mtRecView, mtRecordsMd: mtRecordsMd, mtNotesMd: mtNotesMd, mtExportRecords: mtExportRecords, mtRoundStoreKey: mtRoundStoreKey, mtRoundViewsHTML: mtRoundViewsHTML,
  mtRoundEst: mtRoundEst, mtRoundOpen: mtRoundOpen, mtRoundSend: mtRoundSend, mtRoundStop: mtRoundStop, mtRoundCopy: mtRoundCopy, mtRoundSaveNote: mtRoundSaveNote, mtRoundExport: mtRoundExport, mtRoundRecordText: mtRoundRecordText, mtLeadParse: mtLeadParse, mtLeadHTML: mtLeadHTML, mtLeadPlainText: mtLeadPlainText, mtLeadSummaryMd: mtLeadSummaryMd, mtLeadCopy: mtLeadCopy, mtLeadExport: mtLeadExport, leadRoundList: leadRoundList, bookNoteMd: bookNoteMd, exportLeadNote: exportLeadNote, mtRoundHistoryOpen: mtRoundHistoryOpen, mtRoundHistoryView: mtRoundHistoryView,
  mtQzStoreKey: mtQzStoreKey, mtBookStoreKey: mtBookStoreKey, mtQuizOpen: mtQuizOpen, mtQuizRun: mtQuizRun, mtQuizRender: mtQuizRender, mtQuizToggle: mtQuizToggle, mtQuizStop: mtQuizStop, mtQuizCopy: mtQuizCopy, mtQuizMaterials: mtQuizMaterials, mtQuizSys: mtQuizSys, mtParseQuiz: mtParseQuiz,
  mtReviewOpen: mtReviewOpen, mtReviewRun: mtReviewRun, mtReviewRender: mtReviewRender, mtReviewStop: mtReviewStop, mtReviewCopy: mtReviewCopy, mtReviewExport: mtReviewExport, mtReviewMaterials: mtReviewMaterials, mtReviewSys: mtReviewSys, mtParseReview: mtParseReview,
  mtSocOpen: mtSocOpen, mtSocSend: mtSocSend, mtSocSum: mtSocSum, mtSocStop: mtSocStop, mtSocPick: mtSocPick, mtSocRender: mtSocRender, mtSocCall: mtSocCall, mtSocBody: mtSocBody, mtSocFootHTML: mtSocFootHTML,
  mtBanduHTML: mtBanduHTML, mtOnClose: mtOnClose,
  /* 1.0 本机模型 · 人物 / 关系 / 脉络 */
  bioOpen: bioOpen, bioAgain: bioAgain, bioRun: bioRun, bioStopNow: bioStopNow, bioEvidence: bioEvidence, bioSys: bioSys, bioKey: bioKey, getBIO: function(){ return BIO; },
  relRead: relRead, relStopNow: relStopNow, relSys: relSys, pairEvidence: pairEvidence, rrKey: rrKey, getRR: function(){ return RR; },
  paOpen: paOpen, paSend: paSend, paStopNow: paStopNow, paSys: paSys, getPA: function(){ return PA; },
  stNote: stNote, stNoteStop: stNoteStop, stNoteEvidence: stNoteEvidence, stNoteSys: stNoteSys, stNoteHTML: stNoteHTML, stNoteKey: stNoteKey, stNotesLoad: stNotesLoad, getST_AI: function(){ return ST_AI; },
  dayReview: dayReview, dayReviewMarks: dayReviewMarks, studyPackMd: studyPackMd, exportStudy: exportStudy,
  quoteSent: quoteSent, factsFor: factsFor, stmtHTML: stmtHTML, charByName: charByName,
  showGraphInfo: showGraphInfo, buildPairs: buildPairs, pairKey: pairKey,
  /* 1.3 人物关系图：模型抽取 + 手动编辑 */
  relApplyExtras: relApplyExtras, relAIParse: relAIParse, relAINormParsed: relAINormParsed, relAIMessages: relAIMessages, relAISys: relAISys,
  relAIMerge: relAIMerge, relAIPlan: relAIPlan, relAIParseScope: relAIParseScope, relAIChunks: relAIChunks, relAIFindQuote: relAIFindQuote,
  relAIOpen: relAIOpen, relAIRun: relAIRun, relAIStop: relAIStop, relAIClear: relAIClear, getRELAI: function(){ return RELAI; }, relAIStateRender: relAIStateRender,
  relAddPersonRecord: relAddPersonRecord, relAddAliases: relAddAliases, relSetAliases: relSetAliases, relAddManual: relAddManual, relDeleteKey: relDeleteKey, relDeleteFactAt: relDeleteFactAt,
  relEditOpen: relEditOpen, relEditSave: relEditSave, relEditFact: relEditFact, relEditFactOpen: relEditFactOpen, pplAddOpen: pplAddOpen, pplAddSave: pplAddSave, aliasEditOpen: aliasEditOpen, aliasSave: aliasSave,
  markNameOpen: markNameOpen, markNameSave: markNameSave, markNameMerge: markNameMerge, relSrcLabel: relSrcLabel, relKey: relKey, relRefreshModel: relRefreshModel,
  renderGraphEditBar: renderGraphEditBar, getBaseModel: function(){ return BASE_MODEL; },
  /* 1.5 关系图四模式 / 缩放 / 导出 · 安卓文件夹桥 · 返回键 */
  gBuildFocus: gBuildFocus, gBuildGroup: gBuildGroup, gBuildForce: gBuildForce, gBuildTree: gBuildTree,
  gViewInit: gViewInit, gZoomBy: gZoomBy, gBindView: gBindView, gClampPan: gClampPan,
  getGVIEW: function(){ return GVIEW; }, getGLAST: function(){ return GLAST; }, getGINFO: function(){ return GINFO; },
  getGPAGE: function(){ return GPAGE; }, setGPAGE: function(v){ GPAGE = v; }, getGDRAG: function(){ return GDRAG; },
  getGCO: function(){ return GCO; }, getGEDGE_MAP: function(){ return GEDGE_MAP; },
  gExportStandalone: gExportStandalone, graphPngBlob: graphPngBlob, graphExportPNG: graphExportPNG, graphExportSVG: graphExportSVG,
};

try{ ctxInit(); }catch(e){}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
})();
