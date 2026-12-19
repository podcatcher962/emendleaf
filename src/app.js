/*!
 * Emendleaf 0.17.0 — a light reading companion (single-file HTML, bilingual zh / en)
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
  '养父':'adoptive father','养母':'adoptive mother','养子':'adopted son','养女':'adopted daughter','同门':'fellow disciple','搭档':'partner','孙辈':'grandchild','祖辈':'grandparent'
};
function relLabel(r){ return LANG === 'en' ? (REL_EN[r] || r) : r; }
function qt(t){ return LANG === 'en' ? ('“' + t + '”') : ('《' + t + '》'); }
var STATIC_EN = {
  '目录':'Contents','人物':'People','关系':'Relations','脉络':'Story','伴读':'Companion','查找':'Find','修改':'Edit',
  '书架':'Shelf','导入':'Import','排版':'Layout','更多':'More','未打开书籍':'No book open',
  '阅读辅助':'Reading tools','辅助面板':'Side panel','收起面板':'Collapse panel','人物卡':'Character card','句读卡':'Sentence card','伴读词条':'Companion term','关闭':'Close',
  '全图':'Map','环形':'Ring','星图':'Star','树':'Tree','中心':'Center','显示同场推测（虚线）':'Co-mention guesses (dashed)',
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
  '使用说明':'User guide','常见问题':'FAQ','免责声明':'Disclaimer','开源与许可':'Open source & licence','关于 Emendleaf':'About Emendleaf','v0.17 预览':'v0.17 preview',
  '导出故事脉络 Markdown':'Export story outline (MD)','分章脉络':'chapter threads',
  '导出本书 TXT':'Export this book as TXT','按当前文字':'current text',
  '导出 EPUB':'Export EPUB','修订版 · TXT 也能导':'revised · TXT too','双语':'Bilingual',
  '翻页动画':'Page turn','滑动':'Slide','淡入淡出':'Fade','无动画':'None',
  '自动阅读':'Auto-read','自动':'Auto','暂停':'Pause','慢一点':'Slower','快一点':'Faster','浅色':'Light','深色':'Dark',
  '导出人物关系 Markdown':'Export character map (MD)','人物+关系':'people + relations',
  '导出划线笔记与伴读 Markdown':'Export highlights &amp; companion (MD)','笔记+伴读':'notes + companion',
  'AI 接口设置':'AI settings','可选 · 自备接口':'optional · bring your own',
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
var DEF = { theme:'paper', font:'serif', size:19, lh:1.85, ps:0.5, width:'720', mode:'paged', anim:'slide', cols:1, autoSpeed:4, highlight:true, coShow:true, graphMode:'force', graphCenter:'', lang:'zh', trad:false, sysTheme:false, volTurn:true, indent:true, justify:true, tapZone:'std', lastLight:'paper', lastDark:'night', ttsRate:'1', ttsVoice:'', ttsEngine:'sys', ttsPack:'' };
var S = loadSettings();
function loadSettings(){
  try{ var o = JSON.parse(localStorage.getItem(LS_KEY) || '{}'); var out = {}; for (var k in DEF) out[k] = (o[k] !== undefined ? o[k] : DEF[k]); return out; }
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
var NAME_BLACK = {'高声':1,'低声':1,'轻声':1,'大声':1,'小声':1,'沉声':1,'冷声':1,'柔声':1,'白天':1,'白色':1,'黄金':1,'石头':1,'马上':1,'方才':1,'江湖':1,'林子':1,'高兴':1,'为何':1,'何时':1,'何处':1,'老人':1,'少年':1,'船夫':1,'师父':1,'师兄':1,'师弟':1,'师姐':1,'师妹':1,'应该':1,'时间':1,'时候':1,'毕竟':1,'已经':1,'可能':1,'当然':1,'于是':1,'只是':1,'不过':1,'现在':1,'此时':1,'当年':1,'刚才':1,'忽然':1,'突然':1,'立刻':1,'连忙':1,'赶紧':1,'似乎':1,'仿佛':1,'好像':1,'终于':1,'居然':1,'竟然':1,'果然':1,'仍然':1,'依然':1,'还是':1,'或者':1,'而且':1,'并且':1,'因为':1,'所以':1,'但是':1,'可是':1,'然而':1,'如果':1,'假如':1,'虽然':1,'即使':1,'无论':1,'不管':1,'除了':1,'关于':1,'对于':1,'由于':1,'为了':1,'按照':1,'根据':1,'通过':1,'经过':1,'随着':1,'面对':1,'来到':1,'走到':1,'坐在':1,'站在':1,'看了':1,'听了':1,'想了':1,'说着':1,'看着':1,'一时':1,'一边':1,'一直':1,'一起':1,'一般':1,'一定':1,'一切':1,'一些':1,'一样':1,'一点':1,'两人':1,'三人':1,'众人':1,'有人':1,'没人':1,'别人':1,'自己':1,'大家':1,'我们':1,'你们':1,'他们':1,'她们':1,'咱们':1,'什么':1,'怎么':1,'这么':1,'那么':1,'怎样':1,'哪里':1,'这儿':1,'那儿':1,'这里':1,'那里':1,'这时':1,'那时':1,'此刻':1,'半晌':1,'良久':1,'片刻':1,'许久':1,'随后':1,'接着':1,'然后':1,'最后':1,'结果':1,'原来':1,'其实':1,'自然':1,'显然':1,'幸亏':1,'难道':1,'究竟':1,'到底':1,'大约':1,'大概':1,'也许':1,'恐怕':1,'几乎':1,'差点':1,'刚刚':1,'正好':1,'恰好':1,'正在':1,'曾经':1,'早已':1,'早就':1,'向来':1,'从来':1,'总是':1,'老是':1,'常常':1,'经常':1,'往往':1,'有时':1,'偶尔':1,'通常':1,'多半':1,'大都':1,'差不多':1,'东西':1,'事情':1,'问题':1,'办法':1,'样子':1,'声音':1,'目光':1,'脸色':1,'心中':1,'心里':1,'身上':1,'手中':1,'眼中':1,'面前':1,'身后':1,'旁边':1,'外面':1,'里面':1,'天下':1,'世界':1,'朝廷':1,'大人':1,'公子':1,'将军':1,'先生':1,'夫人':1,'小姐':1,'姑娘':1,'陛下':1,'殿下':1,'阁下':1,'足下':1,'诸位':1,'各位':1,'诸君':1,'兄弟':1,'朋友':1,'老者':1,'青年':1,'中年':1,'汉子':1,'女子':1,'男人':1,'女人':1,'孩子':1,'百姓':1,'士兵':1,'官员':1,'使者':1,'门客':1,'家仆':1,'丫鬟':1,'侍卫':1,'随从':1,'大夫':1,'郎中':1,'县令':1,'太守':1,'刺史':1,'这时':1,'哪里':1,'大师':1,'和尚':1,'道士':1,'掌柜':1,'小二':1,'老板':1,'师父':1,'陛下':1,'娘娘':1,'公主':1,'王爷':1,'世子':1,'郡主':1,'丞相':1,'尚书':1,'皇帝':1,'天子':1,'太后':1,'皇后':1,'太子':1,'主人':1,'管家':1,'令君':1,'明公':1,'使君':1,'府君':1,'君侯':1,'主公':1,'都督':1,'校尉':1,'长史':1,'别驾':1,'主簿':1,'功曹':1,'从事':1,'祭酒':1,'军师':1,'参军':1,'监军':1,'中郎将':1,'校事':1,'廷尉':1,'御史':1,'侍中':1,'黄门':1,'常侍':1,'大司马':1,'大将军':1,'太傅':1,'太保':1,'太师':1,'太常':1,'光禄':1,'卫尉':1,'太仆':1,'鸿胪':1,'宗正':1,'司农':1,'少府':1,'京兆':1,'皇太后':1,'太后':1,'皇后':1,'太上皇':1,'方向':1,'武将':1,'吴国':1,'魏国':1,'蜀国':1,'大汉':1,'胡床':1,'陆续':1,'简单':1,'许多':1,'明月':1,'金乡':1,'莫邪':1,'师母':1,'应当':1,'从前':1,'从来':1,'从此':1,'当初':1,'当时':1,'当天':1,'当下':1,'方便':1,'万一':1,'万分':1,'冷静':1,'缓缓':1,'慢慢':1,'轻轻':1,'淡淡':1,'微微':1,'冷冷':1,'默默':1,'静静':1,'匆匆':1,'顿时':1,'随即':1,'旋即':1,'原本':1,'本来':1,'后来':1,'此后':1,'之间':1,'之中':1,'以上':1,'以下':1,'前后':1,'左右':1,'内外':1,'上下':1,'多少':1,'人人':1,'处处':1,'再三':1,'十分':1,'非常':1,'格外':1,'更加':1,'越发':1,'稍稍':1,'略微':1,'将近':1,'足足':1,'整整':1,'恰恰':1,'偏偏':1,'仍旧':1,'依旧':1,'时而':1,'间或':1,'莫非':1,'何必':1,'何况':1,'况且':1,'再说':1,'此外':1,'另外':1,'总之':1,'例如':1,'比如':1,'譬如':1,'等等':1,'宫女':1,'宫人':1,'侍女':1,'宦官':1,'内侍':1,'婢女':1,'妇人':1,'女子':1,'少年':1,'公主':1,'王子':1,'王孙':1,'公子':1,'小姐':1};
var RELS = ['师父','师傅','徒弟','弟子','老师','学生','师兄','师弟','师姐','师妹','父亲','母亲','儿子','女儿','哥哥','姐姐','弟弟','妹妹','丈夫','妻子','未婚妻','未婚夫','爷爷','奶奶','孙子','孙女','外公','外婆','表哥','表姐','表弟','表妹','舅舅','舅妈','叔叔','阿姨','朋友','好友','邻居','对手','仇人','恩人','管家','主人','仆人','上司','下属','侍卫','随从','养父','养母','养子','养女','同门','搭档'];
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

function validName(c){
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
  var vs = {}, va = {}, vw = {}, vx = {}, vr = {};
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
  Object.keys(manual).forEach(function(to){ (manual[to] || []).forEach(function(from){ mergedFrom[from] = to; }); });
  var cands = {};
  [vs, va, vw, vx, vr].forEach(function(o){ Object.keys(o).forEach(function(n){ cands[n] = 1; }); });
  function vscore(n){ return (vs[n] || 0) * 2 + (va[n] || 0) + (vw[n] || 0) + (vx[n] || 0) * 3 + (vr[n] || 0) * 3; }
  var pool = Object.keys(cands).filter(function(n){
    if (ig[n] || mergedFrom[n]) return false;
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
        if (n.indexOf(b) === 0) (cover[b] || (cover[b] = [])).push({ rest: n.slice(b.length), big: n, pre: 1 });
        else if (n.lastIndexOf(b) === n.length - b.length) (cover[b] || (cover[b] = [])).push({ rest: n.slice(0, n.length - b.length), big: n, pre: 0 });
      }
    }
    var dead = {};
    pool.forEach(function(b){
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
  pool.forEach(function(n){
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
  // 自动识别出的绰号/别名（如「陆半城」）不再单列为人物，统一计入本名
  var aliasAuto = {};
  names.forEach(function(n){ (aliasOf[n] || []).forEach(function(a){ aliasAuto[a] = 1; }); });
  names = names.filter(function(n){ return !aliasAuto[n]; });

  var aliasMap = {};
  names.forEach(function(n){
    aliasMap[n] = n;
    (aliasOf[n] || []).forEach(function(a){ if (!aliasMap[a]) aliasMap[a] = n; });
    (manual[n] || []).forEach(function(f){ if (!aliasMap[f]) aliasMap[f] = n; });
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
  var chars = names.filter(function(n){ return counts[n] > 0; }).map(function(n){
    return {id: n, name: n, aliases: (aliasOf[n] || []).slice(), count: counts[n], first: first[n] || null};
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
    var RE1 = new RegExp('(' + NP + ')(?:是|乃是|正是|就是|乃|为)(' + NP + ')的(' + REL_SRC + ')', 'g');
    var RE2 = new RegExp('(' + NP + ')的(' + REL_SRC + ')(?:是|叫|名叫|正是|乃是|为)(' + NP + ')', 'g');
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
        if (s.indexOf('的') >= 0){
          RE1.lastIndex = 0;
          while ((mm = RE1.exec(s))){ var sub = mm[1], obj = mm[2], rel = mm[3]; if (sub !== obj) addFact(sub, obj, rel, ci, quote); }
          RE2.lastIndex = 0;
          while ((mm = RE2.exec(s))){ var sub2 = mm[3], obj2 = mm[1], rel2 = mm[2]; if (sub2 !== obj2) addFact(sub2, obj2, rel2, ci, quote); }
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
var BOOK = null, MODEL = null;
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
  if (!BOOK){ MODEL = null; return; }
  if (!MODEL) MODEL = emptyModel();
  if (bookIsBig(BOOK)){ startAnalysis(BOOK, modelSig(BOOK)); return; }
  cancelAnalysis();
  MODEL = hydrateModel(analyzeBook(BOOK));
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
   里按需下载声线包：校验 sha256 后解到本机数据目录 voices/<包名>，之后由桌面壳在
   这台电脑上合成语音、把 WAV 交给页面播放——不联网、不上传。网页版与安卓版仍用
   系统语音。几个声线包可任选、可删除，同时只启用一个。 */
var VP_PACKS = [
  { id: 'kokoro24', nm: ['清朗 · 24 kHz', 'Clear · 24 kHz'], short: ['清朗 24 kHz', 'Clear 24 kHz'],
    desc: ['轻量版：旁白 + 12 种角色声线，24 kHz 中英混读，自动按说话人分角色；体积最小，速度慢一些（实测每句 1.7–7.7 秒）。', 'Light build: a narrator plus 12 character voices at 24 kHz, Chinese and English, assigned per speaker automatically; smallest download, slower on CPU (1.7–7.7 s per sentence in our tests).'],
    bytes: 96551928, voices: 12, multi: true, mb: '' },
  { id: 'kokoro24hq', nm: ['高保真 · 24 kHz', 'Hi-fi · 24 kHz'], short: ['高保真 24 kHz', 'Hi-fi 24 kHz'],
    desc: ['同样的旁白 + 12 种角色声线，中英混读，改用未压缩的原版模型，吐字更清楚，合成反而更快（实测每句 0.7–3 秒）。', 'The same narrator + 12 character voices, Chinese and English, with the uncompressed original model: clearer diction and, in our tests, faster (0.7–3 s per sentence).'],
    bytes: 309035656, voices: 12, multi: true, mb: '' },
  { id: 'melo44', nm: ['温润 · 44 kHz', 'Warm · 44 kHz'], short: ['温润 44 kHz', 'Warm 44 kHz'],
    desc: ['中英混读的柔和女声，44.1 kHz 采样率最高；旁白与对白同一声线，不分角色。', 'A soft voice for mixed Chinese and English at the highest sample rate (44.1 kHz); one voice for everything.'],
    bytes: 164483519, voices: 0, multi: false, mb: '' },
  { id: 'matcha16', nm: ['自然 · 16 kHz', 'Natural · 16 kHz'], short: ['自然 16 kHz', 'Natural 16 kHz'],
    desc: ['中英混读的轻快女声，速度最快（实测每句 0.1–0.3 秒）；采样率 16 kHz，是四包里最低的；旁白与对白同一声线，不分角色。', 'A brisk voice for mixed Chinese and English and the fastest of the packs (0.1–0.3 s per sentence in our tests); its 16 kHz sample rate is the lowest of the four; one voice for everything.'],
    bytes: 122025908, voices: 0, multi: false, mb: '' }
];
var VP_POOLS = { kokoro24: [1,2,3,4,5,6,7,8,9,10,11,12], kokoro24hq: [1,2,3,4,5,6,7,8,9,10,11,12] };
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
function vpInit(){
  if (VP.inited) return;
  VP.inited = true;
  vpMount();
  if (!vpBridge()){ vpRefreshUI(); return; }
  try{
    window.chrome.webview.addEventListener('message', function(ev){
      var d = ev && ev.data;
      if (typeof d === 'string'){ try{ d = JSON.parse(d); }catch(e){ return; } }
      if (d && d.el === 'voice') vpOnMsg(d);
    });
  }catch(e){}
  vpSend('status');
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
    var ph = d.phase === 'probe' ? T('正在探测下载源（挑最快的，最多 16 路并发）…', 'Probing the download sources (fastest first, up to 16 parallel streams)…')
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
    return h + '<div class="tp-note">' + T('声线包在 Windows 桌面版里可用；网页版和安卓版朗读用系统自带语音。声线是本地合成的，不联网、不上传。', 'Voice packs are available in the Windows desktop build; the web and Android builds read aloud with the system voices. Speech is synthesized locally — offline, nothing uploaded.') + '</div>';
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
  var g0 = TTS.gen;
  au.onended = function(){
    vttsClean();
    if (g0 !== TTS.gen || !TTS.on || TTS.paused) return;
    TTS.si++; ttsPump();
  };
  au.onerror = function(){
    vttsClean();
    if (g0 !== TTS.gen || !TTS.on || TTS.paused) return;
    TTS.si++; ttsPump();
  };
  try{
    var pr = au.play();
    if (pr && pr.catch) pr.catch(function(){
      if (g0 !== TTS.gen || !TTS.on || TTS.paused) return;
      vttsClean(); TTS.si++; ttsPump();
    });
  }catch(e){ vttsClean(); TTS.si++; ttsPump(); }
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
    RC.err = T('还没有配置伴读接口。点「更多 → AI 接口设置」填一个，或在 Windows 版里下载离线伴读模型。', 'No companion endpoint yet. Set one in “More → AI settings”, or download the offline companion in the Windows build.');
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
var MK_TAGS = [['伏笔', 'Foreshadow'], ['人物', 'Character'], ['疑问', 'Question'], ['好句', 'Quote'], ['背景', 'Context']];
var NTQ = { q: '', col: 'all', only: false };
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
    + '<h1>' + T('一个会帮你看清“谁是谁”的轻量阅读器', 'A light reader that helps you keep track of who’s who') + '</h1>'
    + '<p>' + T('导入 <b>TXT</b>、<b>EPUB</b>、<b>PDF</b>、<b>MOBI</b>、<b>DOCX</b>、<b>HTML</b> 或 <b>ZIP</b> 书箱（也能一次导入整个文件夹，每个子文件夹建成一个书架），舒适地读。正文里的人名自动标出；<b>点一句话</b>可划四色线、写想法、加书签，或让<b>伴读</b>解释这一句、追问、查词；「伴读」还能按章预读，先告诉你这一章讲什么、有哪些生词与典故；内置离线小词典，另有自定义书架、人物 / 关系 / 脉络、就地改字与查找替换。',
        'Import <b>TXT</b>, <b>EPUB</b>, <b>PDF</b>, <b>MOBI</b>, <b>DOCX</b>, <b>HTML</b> or a <b>ZIP</b> book box (or a whole folder — each subfolder becomes a shelf) and read comfortably. Names are marked automatically; <b>tap a sentence</b> to highlight it in four colours, add a note, bookmark it, or ask the <b>companion</b> to explain it, take a follow-up or gloss a word. The companion can also pre-read chapter by chapter (what happens, hard words and allusions), and there is an offline mini dictionary, custom shelves, people / relations / story threads, in-place editing and find &amp; replace.') + '</p>'
    + '<div class="w-btns"><button class="btn primary" data-act="import">' + T('导入一本书', 'Import a book') + '</button><button class="btn" data-act="addDemoOpen">' + T('打开示例书《雾川夜航》', 'Open the sample book') + '</button><button class="btn" data-act="shelf">' + T('书架', 'Shelf') + '</button></div>'
    + '<div class="w-toggles">'
    + '<div class="w-tg"><span class="w-tg-lab">' + T('主题', 'Theme') + '</span><div class="seg" data-home="theme"><button data-act="homeTheme" data-val="light">' + T('浅色', 'Light') + '</button><button data-act="homeTheme" data-val="dark">' + T('深色', 'Dark') + '</button></div></div>'
    + '<div class="w-tg"><span class="w-tg-lab">' + T('阅读模式', 'Reading mode') + '</span><div class="seg" data-home="mode"><button data-act="homeMode" data-val="scroll">' + T('滚动', 'Scroll') + '</button><button data-act="homeMode" data-val="paged">' + T('翻页', 'Pages') + '</button></div></div>'
    + '<div class="w-tg"><span class="w-tg-lab">' + T('语言', 'Language') + '</span><div class="seg" data-home="lang"><button data-act="homeLang" data-val="zh">中文</button><button data-act="homeLang" data-val="en">English</button><button data-act="homeLang" data-val="both">' + T('双语', 'Bilingual') + '</button></div></div>'
    + '</div>'
    + '<p class="w-note">' + T('更多排版（字体、字号、行距、翻页动画、自动阅读速度、8 套配色）在打开书后的「排版」里。', 'More layout options (typeface, size, line height, page-turn animation, auto-read speed, 8 colour schemes) are under “Layout” once a book is open.') + '</p>'
    + '<p class="w-note">' + T('v0.17 预览 · 平时离线：不注册、不收集、不上传 · 只有点「检查更新」、在 Windows 版点「下载并使用」下载离线伴读模型或点声线包的「下载」下载声线包，或你配置接口后点 AI 功能（AI 改稿 / 伴读预读 / 解释 / 问词 / 解释人物 / 追问 / 和人物对话）时才联网，且只发该段、该章、该句或该段对话', 'v0.17 preview · offline by default: no sign-up, no tracking, nothing uploaded · online only when you press “Check for updates”, press “Download &amp; use” to fetch an offline companion model or “Download” on a voice pack in Read-aloud settings, or press an AI feature (rewrite / companion pre-read / explain / ask a word / explain character / follow-up / chat with a character) after you configure an endpoint — and only that paragraph, chapter, sentence or chat is sent') + '</p>'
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
    return '<button class="p-item" data-act="charPop" data-cid="' + escAttr(c.id) + '"><span class="p-ava">' + escHtml(c.name.charAt(0)) + '</span><span class="p-main"><span class="p-name">' + escHtml(c.name) + '</span><span class="p-sub">' + escHtml(alias) + (fc ? T(' · 首见 {1}', ' · first in {1}', escHtml(fc)) : '') + '</span></span><span class="p-cnt">' + T('{1} 次', '×{1}', c.count) + '</span></button>';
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
/* ================= relation graph ================= */
function buildPairs(model){
  var map = {}, list = [];
  (model.facts || []).forEach(function(f, i){
    var a = f.sub, b = f.obj; var k = a < b ? a + '|' + b : b + '|' + a;
    if (!map[k]){ map[k] = {a: a, b: b, label: f.rel, facts: [i], key: k}; list.push(map[k]); }
    else map[k].facts.push(i);
  });
  return list;
}
function pairKey(a, b){ return a < b ? a + '|' + b : b + '|' + a; }
function layoutForce(names, pairs, W, H){
  var cx = W / 2, cy = H / 2, R = Math.min(W, H) * 0.34, n = names.length, pos = {};
  var MIN = 68;
  names.forEach(function(nm, i){
    var ang = -Math.PI / 2 + i * 2 * Math.PI / Math.max(1, n);
    pos[nm] = {x: cx + R * Math.cos(ang), y: cy + R * Math.sin(ang) * 0.95};
  });
  function separate(rounds){
    for (var k = 0; k < rounds; k++) for (var i = 0; i < n; i++) for (var j = i + 1; j < n; j++){
      var a = pos[names[i]], b = pos[names[j]];
      var dx = b.x - a.x, dy = b.y - a.y, d = Math.sqrt(dx * dx + dy * dy) || 0.01;
      if (d >= MIN) continue;
      var push = (MIN - d) * 0.5, ux = dx / d, uy = dy / d;
      a.x -= ux * push; a.y -= uy * push; b.x += ux * push; b.y += uy * push;
    }
  }
  for (var it = 0; it < 260; it++){
    for (var i = 0; i < n; i++) for (var j = i + 1; j < n; j++){
      var a = pos[names[i]], b = pos[names[j]];
      var dx = a.x - b.x, dy = a.y - b.y, d2 = dx * dx + dy * dy + 0.01, d = Math.sqrt(d2);
      var f = 6000 / d2, fx = dx / d * f, fy = dy / d * f;
      a.x += fx; a.y += fy; b.x -= fx; b.y -= fy;
    }
    pairs.forEach(function(p){
      var a = pos[p.a], b = pos[p.b]; if (!a || !b) return;
      var dx = b.x - a.x, dy = b.y - a.y, d = Math.sqrt(dx * dx + dy * dy) + 0.001;
      var f = (d - 122) * 0.02, fx = dx / d * f, fy = dy / d * f;
      a.x += fx; a.y += fy; b.x -= fx; b.y -= fy;
    });
    separate(3);
    names.forEach(function(nm){
      var a = pos[nm];
      a.x += (cx - a.x) * 0.03; a.y += (cy - a.y) * 0.03;
      a.x = Math.max(42, Math.min(W - 42, a.x)); a.y = Math.max(40, Math.min(H - 40, a.y));
    });
  }
  separate(120);
  names.forEach(function(nm){
    var a = pos[nm];
    a.x = Math.max(42, Math.min(W - 42, a.x)); a.y = Math.max(40, Math.min(H - 40, a.y));
  });
  separate(60);
  names.forEach(function(nm){
    var a = pos[nm];
    a.x = Math.max(42, Math.min(W - 42, a.x)); a.y = Math.max(40, Math.min(H - 40, a.y));
  });
  return pos;
}
function layoutCircle(names, W, H){
  var cx = W / 2, cy = H / 2, rx = W / 2 - 64, ry = H / 2 - 58, n = names.length, pos = {};
  names.forEach(function(nm, i){
    var ang = -Math.PI / 2 + i * 2 * Math.PI / Math.max(1, n);
    pos[nm] = {x: cx + rx * Math.cos(ang), y: cy + ry * Math.sin(ang)};
  });
  return pos;
}
function layoutStar(names, pairs, center, W, H){
  var cx = W / 2, cy = H / 2, pos = {}, adj = {};
  pairs.forEach(function(p){ (adj[p.a] = adj[p.a] || []).push(p.b); (adj[p.b] = adj[p.b] || []).push(p.a); });
  var near = (adj[center] || []).filter(function(x){ return names.indexOf(x) >= 0; });
  var far = names.filter(function(n){ return n !== center && near.indexOf(n) < 0; });
  pos[center] = {x: cx, y: cy};
  near.forEach(function(nm, i){
    var ang = -Math.PI / 2 + i * 2 * Math.PI / Math.max(1, near.length);
    pos[nm] = {x: cx + 108 * Math.cos(ang), y: cy + 98 * Math.sin(ang)};
  });
  far.forEach(function(nm, i){
    var ang = -Math.PI / 2 + (i + 0.5) * 2 * Math.PI / Math.max(1, far.length) + 0.5;
    var x = cx + 150 * Math.cos(ang), y = cy + 162 * Math.sin(ang);
    pos[nm] = {x: Math.max(42, Math.min(W - 42, x)), y: Math.max(38, Math.min(H - 38, y))};
  });
  return pos;
}
function layoutTree(names, pairs, center, W, H){
  var adj = {};
  pairs.forEach(function(p){ (adj[p.a] = adj[p.a] || []).push(p.b); (adj[p.b] = adj[p.b] || []).push(p.a); });
  var level = {}, order = [];
  function bfs(root, lv){
    var q = [root]; level[root] = lv;
    while (q.length){
      var x = q.shift();
      (adj[x] || []).forEach(function(y){
        if (names.indexOf(y) < 0 || level[y] !== undefined) return;
        level[y] = level[x] + 1; q.push(y);
      });
    }
  }
  bfs(center, 0);
  var maxLv = 0;
  names.forEach(function(n){ if (level[n] !== undefined) maxLv = Math.max(maxLv, level[n]); });
  names.forEach(function(n){ if (level[n] === undefined){ bfs(n, maxLv + 1); } });
  var levels = {};
  names.forEach(function(n){ (levels[level[n]] = levels[level[n]] || []).push(n); });
  var keys = Object.keys(levels).map(Number).sort(function(a, b){ return a - b; });
  var pos = {}, left = 44, right = W - 44, top = 48, bottom = H - 48;
  keys.forEach(function(lv, li){
    var row = levels[lv];
    var y = keys.length === 1 ? H / 2 : top + (bottom - top) * li / (keys.length - 1);
    row.forEach(function(nm, i){
      var x = row.length === 1 ? W / 2 : left + (right - left) * i / (row.length - 1);
      pos[nm] = {x: x, y: y};
    });
  });
  return pos;
}
function renderGraph(){
  var box = $('#graphBox'); if (!box) return;
  var chars = (MODEL && MODEL.chars) || [];
  var sel = $('#gCenter');
  if (sel){
    var opts = chars.map(function(c){ return '<option value="' + escAttr(c.id) + '">' + escHtml(c.name) + '</option>'; }).join('');
    if (sel.getAttribute('data-opts') !== opts){ sel.innerHTML = opts; sel.setAttribute('data-opts', opts); }
    var cid = S.graphCenter;
    if (!MODEL || !MODEL.byId[cid]){ cid = chars.length ? chars[0].id : ''; S.graphCenter = cid; }
    sel.value = cid;
  }
  $$('#gModeSeg button').forEach(function(b){ b.classList.toggle('on', b.getAttribute('data-gmode') === S.graphMode); });
  var coBox = $('#gCo'); if (coBox) coBox.checked = !!S.coShow;
  if (!BOOK){ box.innerHTML = '<div class="empty" style="padding:18px">' + T('打开一本书后，这里会画出人物关系。', 'Open a book and its relations map will be drawn here.') + '</div>'; $('#gInfo').innerHTML = ''; return; }
  if (!chars.length){
    box.innerHTML = '<div class="empty" style="padding:18px">' + T('这本书里还没有识别到人物，暂时画不出关系图。', 'No characters recognised in this book yet, so there is no map to draw.') + '</div>';
    $('#gInfo').innerHTML = ''; return;
  }
  var allNames = chars.map(function(c){ return c.id; });
  var pairsAll = buildPairs(MODEL);
  var deg = {}; pairsAll.forEach(function(p){ deg[p.a] = (deg[p.a] || 0) + 1; deg[p.b] = (deg[p.b] || 0) + 1; });
  function gweight(id){ var c = MODEL.byId[id]; return (c ? c.count : 0) + (deg[id] || 0) * 15; }
  var gmod = GLIMIT || 'top', names;
  if (gmod === 'all') names = allNames.slice();
  else if (gmod === 'rel') names = allNames.filter(function(id){ return deg[id]; }).sort(function(a, b){ return gweight(b) - gweight(a); });
  else names = allNames.slice().sort(function(a, b){ return gweight(b) - gweight(a); }).slice(0, 30);
  if (!names.length) names = allNames.slice(0, 30);
  var nameSet = {}; names.forEach(function(n){ nameSet[n] = 1; });
  var pairs = pairsAll.filter(function(p){ return nameSet[p.a] && nameSet[p.b]; });
  var center = (MODEL.byId[S.graphCenter] && nameSet[S.graphCenter]) ? S.graphCenter : names[0];
  var W = 380, H = 430, pos;
  if (S.graphMode === 'circle') pos = layoutCircle(names, W, H);
  else if (S.graphMode === 'star') pos = layoutStar(names, pairs, center, W, H);
  else if (S.graphMode === 'tree') pos = layoutTree(names, pairs, center, W, H);
  else pos = layoutForce(names, pairs, W, H);

  var pairSet = {};
  pairs.forEach(function(p){ pairSet[p.key] = 1; });
  GCO = (MODEL.co || []).filter(function(c){ return c.n >= 2 && nameSet[c.a] && nameSet[c.b] && !pairSet[pairKey(c.a, c.b)]; }).slice(0, 10);
  var svg = '<svg id="graphSvg" viewBox="0 0 380 430" role="img" aria-label="' + escAttr(T('人物关系图', 'Relations map')) + '">';
  var colabs = [];
  if (S.coShow){
    GCO.forEach(function(c, i){
      var a = pos[c.a], b = pos[c.b]; if (!a || !b) return;
      var g = edgeLine(a, b, 29);
      svg += '<line class="coedge" data-gco="' + i + '" x1="' + g.x1.toFixed(1) + '" y1="' + g.y1.toFixed(1) + '" x2="' + g.x2.toFixed(1) + '" y2="' + g.y2.toFixed(1) + '"><title>' + escHtml(T('同场推测 ×{1}', 'Co-mention guess ×{1}', c.n)) + '</title></line>';
    });
    GCO.forEach(function(c, i){
      var a = pos[c.a], b = pos[c.b]; if (!a || !b) return;
      colabs.push({x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 + 12, t: '×' + c.n, w: 13 * (String(c.n).length + 1) + 4});
    });
  }
  var labs = [];
  pairs.forEach(function(p, i){
    var a = pos[p.a], b = pos[p.b]; if (!a || !b) return;
    var g = edgeLine(a, b, 29);
    var labT = relLabel(p.label);
    labs.push({a: a, b: b, ux: g.ux, uy: g.uy, t: labT, w: (LANG === 'en' ? labT.length * 5.8 : labT.length * 12.2) + 8});
    svg += '<line class="gedge" data-gedge="' + i + '" x1="' + g.x1.toFixed(1) + '" y1="' + g.y1.toFixed(1) + '" x2="' + g.x2.toFixed(1) + '" y2="' + g.y2.toFixed(1) + '"><title>' + escHtml(p.a + ' \u2192 ' + p.b + T('\uff1a', ': ') + relLabel(p.label)) + '</title></line>';
  });
  var nodes = [];
  names.forEach(function(nm){ if (pos[nm]) nodes.push(pos[nm]); });
  function hits(x, y, w, h){
    var x0 = x - w / 2, x1 = x + w / 2, y0 = y - h / 2, y1 = y + h / 2;
    for (var i = 0; i < nodes.length; i++){
      var n = nodes[i];
      if (x1 > n.x - 30 && x0 < n.x + 30 && y1 > n.y - 30 && y0 < n.y + 30) return true;
    }
    for (var j = 0; j < colabs.length; j++){
      var c = colabs[j];
      if (x1 > c.x - c.w / 2 - 3 && x0 < c.x + c.w / 2 + 3 && y1 > c.y - 11 && y0 < c.y + 11) return true;
    }
    return false;
  }
  var placed = [];
  labs.forEach(function(L){
    var ax = L.a.x, ay = L.a.y, dx = L.b.x - ax, dy = L.b.y - ay, hh = 16;
    var ts = [0.4, 0.34, 0.46, 0.28, 0.52, 0.22, 0.58, 0.16, 0.64];
    var offs = [0, 12, -12, 24, -24, 36, -36, 48, -48, 60, -60, 72, -72, 84, -84, 98, -98];
    var best = null, bestHits = 1e9;
    for (var oi = 0; oi < offs.length && bestHits > 0; oi++){
      for (var ti = 0; ti < ts.length; ti++){
        var off = offs[oi], tt = ts[ti];
        var x = ax + dx * tt - L.uy * off, y = ay + dy * tt + L.ux * off;
        if (x < L.w / 2 + 4 || x > W - L.w / 2 - 4 || y < 10 || y > H - 10) continue;
        var cnt = 0;
        if (hits(x, y, L.w + 4, hh)) cnt++;
        for (var q = 0; q < placed.length; q++){
          var Q = placed[q];
          if (Math.abs(x - Q.x) < (L.w + Q.w) / 2 + 3 && Math.abs(y - Q.y) < hh) cnt++;
        }
        if (cnt < bestHits){ bestHits = cnt; best = {x: x, y: y}; }
        if (cnt === 0) break;
      }
    }
    if (!best){ var tx = ax + dx * 0.4, ty = ay + dy * 0.4; best = {x: Math.max(L.w / 2 + 4, Math.min(W - L.w / 2 - 4, tx)), y: Math.max(10, Math.min(H - 10, ty))}; }
    L.x = best.x; L.y = best.y;
    placed.push(L);
  });
  placed.forEach(function(l){
    svg += '<text class="elab" x="' + l.x.toFixed(1) + '" y="' + l.y.toFixed(1) + '">' + escHtml(l.t) + '</text>';
  });
  colabs.forEach(function(l){
    var lx = Math.max(l.w / 2 + 4, Math.min(W - l.w / 2 - 4, l.x));
    var ly = Math.max(9, Math.min(H - 9, l.y));
    svg += '<text class="colab" x="' + lx.toFixed(1) + '" y="' + ly.toFixed(1) + '">' + escHtml(l.t) + '</text>';
  });
  names.forEach(function(nm){
    var c = pos[nm]; if (!c) return;
    var root = (nm === center && (S.graphMode === 'star' || S.graphMode === 'tree')) ? ' root' : '';
    var fs = nm.length >= 4 ? 12 : (nm.length === 3 ? 14 : 15.5);
    svg += '<g class="gnode' + root + '" data-gnode="' + escAttr(nm) + '" transform="translate(' + c.x.toFixed(1) + ',' + c.y.toFixed(1) + ')"><circle r="28"/><text style="font-size:' + fs + 'px">' + escHtml(nm) + '</text></g>';
  });
  svg += '</svg>';
  box.innerHTML = svg;
  if (GINFO) showGraphInfo(GINFO.type, GINFO.key, true);
  else setGraphHint();
}
function edgeLine(a, b, inset){
  var dx = b.x - a.x, dy = b.y - a.y, d = Math.sqrt(dx * dx + dy * dy) || 1;
  var ux = dx / d, uy = dy / d;
  return {x1: a.x + ux * inset, y1: a.y + uy * inset, x2: b.x - ux * inset, y2: b.y - uy * inset, ux: ux, uy: uy};
}
function setGraphHint(){
  GINFO = null;
  var info = $('#gInfo'); if (!info) return;
  if (!BOOK || !MODEL || !MODEL.chars.length){ info.innerHTML = ''; return; }
  var gnote = '';
  try{
    var shownN = $$('#graphSvg .gnode').length, totN = (MODEL.chars || []).length;
    if (totN > shownN) gnote = '<div class="g-limit">' + T('关系图只画了 <b>{1}</b> 位核心人物（共 {2} 位）。可在上方切换「只看有关系的 / 全部人物」。', 'The map shows only the <b>{1}</b> core characters (of {2}). Switch “with relations / all” above.', shownN, totN) + '</div>';
  }catch(e){}
  info.innerHTML = gnote + T('点<b>人物</b>看卡片，点<b>实线</b>看原文依据。<br>实线＝原文「A 是 B 的某某」抽出的明确关系（线上短词是 A 对 B 的关系词）；虚线＝同场推测，只表示常出现在同一句，不等于有关系。',
    'Click a <b>circle</b> for its card, a <b>solid line</b> for the original sentence.<br>Solid = an explicit relation taken from a sentence like “A is B’s …” (the short tag is what A is to B); dashed = co-mention guess: it only means they often share a sentence, not a relation.');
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
      fl.slice(0, 4).forEach(function(f){
        html += '<div class="fact">' + stmtHTML(f.fact, key) + (f.fact.ev[0] ? '<div class="quote">“' + escHtml(trunc(f.fact.ev[0].quote, 70)) + '”</div>' : '') + '</div>';
      });
    } else html += '<div class="fact">' + T('还没有抽到明确关系句，可看虚线推测或原文。', 'No explicit relation sentence found yet; check the dashed guesses or the original text.') + '</div>';
    html += '<div class="pop-row"><button class="btn small" data-act="setCenter" data-cid="' + escAttr(key) + '">' + T('以 TA 为中心', 'Center on them') + '</button><button class="btn small" data-act="charPopFromGraph" data-cid="' + escAttr(key) + '">' + T('打开人物卡', 'Open card') + '</button></div>';
    info.innerHTML = html;
  } else if (type === 'edge'){
    var pairs = buildPairs(MODEL), p = pairs[key]; if (!p){ setGraphHint(); return; }
    var h = '<b>' + escHtml(p.a) + T(' 与 ', ' &amp; ') + escHtml(p.b) + '</b>' + T(' 的原文依据：', ' — evidence from the text:');
    p.facts.forEach(function(fi){
      var f = MODEL.facts[fi];
      h += '<div class="fact">' + stmtHTML(f) + (f.ev[0] ? '<div class="quote">“' + escHtml(trunc(f.ev[0].quote, 80)) + '”</div>' : '') + '<button class="lnk" data-act="factGo" data-i="' + fi + '">' + T('看原文', 'Show in text') + '</button></div>';
    });
    info.innerHTML = h;
  } else if (type === 'co'){
    var c2 = GCO[key]; if (!c2){ setGraphHint(); return; }
    var chT = BOOK.chapters[c2.ch] ? BOOK.chapters[c2.ch].title : '';
    info.innerHTML = '<b>' + T('同场推测（不是明确关系）', 'Co-mention guess (not a relation)') + '</b><div class="fact">' + T('「{1}」与「{2}」在原文同一句中出现 <b>{3}</b> 次，例如{4}：<div class="quote">“{5}”</div>仅说明两人常被一起提到，不等于师徒、亲友等关系。</div>',
      '“{1}” and “{2}” appear in the same sentence <b>{3}</b> time(s), e.g. {4}:<div class="quote">“{5}”</div>This only means they are mentioned together often — it does not imply mentor, family or any other relation.</div>',
      escHtml(c2.a), escHtml(c2.b), c2.n, (chT ? '“' + escHtml(chT) + '”' : T('（本句）', '(this one)')), escHtml(trunc(c2.quote, 90)));
  }
}
function stmtHTML(f, focusId){
  var sub = escHtml(f.sub), obj = escHtml(f.obj), rel = '<b>' + escHtml(relLabel(f.rel)) + '</b>';
  if (LANG === 'en'){
    if (focusId && f.sub === focusId) return 'is ' + obj + '’s ' + rel;
    if (focusId && f.obj === focusId) return sub + ' is their ' + rel;
    return sub + ' is ' + obj + '’s ' + rel;
  }
  if (focusId && f.sub === focusId) return '是 ' + obj + ' 的 ' + rel;
  if (focusId && f.obj === focusId) return sub + ' 是 TA 的 ' + rel;
  return sub + ' 是 ' + obj + ' 的 ' + rel;
}
function factsFor(id){
  var out = [];
  (MODEL.facts || []).forEach(function(f, i){ if (f.sub === id || f.obj === id) out.push({idx: i, fact: f}); });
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
    + '<div class="btn-row"><button class="btn small" data-act="expTxt">' + T('本书 TXT', 'Book as TXT') + '</button>' + (BOOK.format === 'epub' ? '<button class="btn small" data-act="expEpub">' + T('修订版 EPUB', 'Revised EPUB') + '</button>' : '') + '<button class="btn small" data-act="expMd">' + T('人物关系 Markdown', 'Relations (Markdown)') + '</button></div>';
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
    return '<li><span class="rel-tx">' + stmtHTML(f.fact, id) + '</span>' + (ev.quote ? '<span class="quote">“' + escHtml(trunc(ev.quote, 56)) + '”</span>' : '') + '<button class="lnk" data-act="factGo" data-i="' + f.idx + '">' + T('看原文', 'Show in text') + '</button></li>';
  }).join('');
  var aliases = c.aliases.length ? '<div class="pop-alias">' + c.aliases.map(function(a){ return '<span class="chip">' + escHtml(a) + '</span>'; }).join('') + '</div>' : '';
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
  return '<div class="pop-head"><div><div class="pop-name">' + escHtml(c.name) + '</div><div class="pop-sub">' + T('出现 {1} 次', 'Mentioned ×{1}', c.count) + (fc ? T(' · 首见「{1}」', ' · first in “{1}”', escHtml(fc)) : '') + '</div></div><button class="pop-x" data-act="closePop" aria-label="' + escAttr(T('关闭', 'Close')) + '">×</button></div>'
    + aliases
    + chLine
    + '<div class="pop-sec">' + T('人物关系（原文依据）', 'RELATIONS (WITH EVIDENCE)') + '</div>'
    + (relHtml ? '<ul class="rel-list">' + relHtml + '</ul>' : '<div class="pane-note" style="margin:0">' + T('暂未从原文抽到明确关系句。到「关系」里可看同场推测。', 'No explicit relation sentence extracted yet. Open “Relations” for co-mention guesses.') + '</div>')
    + '<div class="pop-sec">' + T('操作', 'ACTIONS') + '</div>'
    + '<div class="pop-row"><button class="btn small" data-act="centerGo" data-cid="' + escAttr(id) + '">' + T('关系图居中', 'Center in map') + '</button><button class="btn small" data-act="findGo" data-cid="' + escAttr(id) + '">' + T('查找此人', 'Find this name') + '</button><button class="btn small" data-act="roleChat" data-cid="' + escAttr(id) + '">' + T('和 TA 对话', 'Chat with them') + '</button><button class="btn small" data-act="ignoreName" data-cid="' + escAttr(id) + '">' + T('不是人名（忽略）', 'Not a name (ignore)') + '</button></div>'
    + (others.length ? '<div class="pop-row"><select id="mergeSel" title="' + escAttr(T('选择要并入的人物', 'Choose the character to merge into')) + '">' + opts + '</select><button class="btn small" data-act="mergeGo" data-cid="' + escAttr(id) + '">' + T('把 TA 并入所选人物', 'Merge into selected') + '</button></div><p class="pane-note" style="margin:5px 0 0;font-size:11.5px">' + T('若同一个人被误拆成两条，可在这里合并（保留所选人物的本名）。', 'If one person was split into two entries, merge them here (the selected name is kept).') + '</p>' : '');
}
function showCharPop(id, rect){
  if (!MODEL || !MODEL.byId[id]) return;
  var pop = $('#pop');
  pop.setAttribute('data-cid', id);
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
function closeModal(){ var mask = $('#modalMask'); if (!mask) return; mask.classList.add('hidden'); mask.innerHTML = ''; MODAL_CB = null; aiAbortIfBusy(); }
function openConfirm(title, msg, okLabel, cb){
  MODAL_CB = cb;
  openModal(title, '<p>' + msg + '</p><div class="modal-foot"><button class="btn" data-act="closeModal">' + T('取消', 'Cancel') + '</button><button class="btn primary" data-act="confirmOK">' + escHtml(okLabel || T('确认', 'Confirm')) + '</button></div>', {small: true});
}
var MIT_LIC_TXT = 'MIT License\n\nCopyright (c) 2026 Lanlan Eternal\n\nPermission is hereby granted, free of charge, to any person obtaining a copy\nof this software and associated documentation files (the "Software"), to deal\nin the Software without restriction, including without limitation the rights\nto use, copy, modify, merge, publish, distribute, sublicense, and/or sell\ncopies of the Software, and to permit persons to whom the Software is\nfurnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all\ncopies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\nIMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\nFITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\nAUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\nLIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\nOUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE\nSOFTWARE.';
var DOCS = {
  help: { title: ['使用说明', 'User guide'], html: [
    '<p class="muted">Emendleaf 0.17 · 轻量辅助阅读器 · 单文件 HTML / Windows 桌面版 / 安卓 APK</p>'
    + '<h3>三步上手</h3><ol>'
    + '<li><b>导入</b>：点顶栏「导入」选 TXT、EPUB、PDF、MOBI / AZW3、DOCX、HTML 或 ZIP 书箱（ZIP 会解开逐本导入；也可以把文件直接拖进窗口）。点「书架 → 导入文件夹」或把文件夹直接拖进窗口，可以一次导入整个文件夹：每个一级子文件夹自动建成同名书架，子文件夹里的书归到对应书架，根目录的书和 ZIP 里的书进「全部」。已有的书在「书架」里：有封面缩略图，点「书名 / 作者」可改书架显示的书名与作者（不改正文），点「批量管理」可勾选多本批量归架或删除，搜索框同时搜书名、作者与所有书的划线和想法。</li>'
    + '<li><b>阅读</b>：默认翻页——<b>点屏幕左侧上一页、右侧下一页</b>（手机也可左右滑动；底栏按钮与 <span class="kbd">←</span> <span class="kbd">→</span>、<span class="kbd">PageUp</span> <span class="kbd">PageDown</span>、空格同样能翻；安卓版可用音量键翻页）；<b>点屏幕正中（或滚动模式下直接点句子）</b>会选中这一句，弹出句读卡。「排版」里可改滚动 / 翻页、翻页动画（滑动 / 淡入淡出 / 无动画）、单双栏、字号、行距、段距、字体、主题、纸张宽度、点击区域（标准 / 窄边 / 不轻点翻页）、简繁显示（只改显示，不改原文）、首行缩进两字、两端对齐、跟随系统浅色 / 深色、界面语言（中文 / English / 中英双语）和自动阅读速度；底栏 ☆ 给当前页加书签、▶ 开始 / 暂停自动阅读，「目录」面板顶部列出书签，句读卡里也能给选中的句子加书签。</li>'
    + '<li><b>辅助阅读</b>：正文人名自动标出，点名字弹人物卡；顶栏「人物」可搜索、可忽略不是人名的词，「关系」是关系图（默认只画前 30 位核心人物，可切换「只看有关系的 / 全部人物」），「脉络」按章列出出场人物、关系线索与关键句（离线规则摘录），「伴读」见下。</li>'
    + '</ol>'
    + '<h3>书架、文件夹与格式</h3><ul>'
    + '<li><b>封面与书名</b>：书架里每本书显示封面缩略图——EPUB 自带封面会自动读取并缩小保存，其它书用首字加格式的纯色书脊；点「书名 / 作者」只改书架里显示的书名与作者，不改正文。</li>'
    + '<li><b>批量管理</b>：点「批量管理」勾选多本，可全选 / 清空选择、批量归入一个或多个书架、从当前书架移出、批量删除（只删本机副本，含修改、划线与书签，不动原始文件）。</li>'
    + '<li><b>跨书搜索</b>：书架搜索框同时搜书名、作者，以及所有书的划线、想法和标签；点结果直接打开那本书并跳到那一句。</li>'
    + '<li><b>支持的格式</b>：TXT、MD、EPUB、PDF（只读文字层）、MOBI / AZW / AZW3（未加密、非 Huff/CDIC 压缩）、DOCX、HTML 和 ZIP 书箱；RAR / 7Z 请先解压。PDF 不做 OCR，扫描版读不了；纯 KF8 的 AZW3 或 Huff/CDIC 压缩的 MOBI 可先用 Calibre 免费转成 EPUB 再导入；带 DRM 的读不了。</li>'
    + '</ul>'
    + '<h3>划线 · 想法 · 句读卡</h3><ul>'
    + '<li><b>自由划线</b>：在正文里直接拖选任意字词、句子或整段（可跨段），会浮出一条小工具条：点四色圆点即划黄 / 绿 / 蓝 / 粉线；「✎ 想法」给选中的文字写想法；「▶ 朗读」从选中的地方读起；也能复制、问伴读。触屏：滚动模式长按选字；翻页模式点句子后，句读卡里点「选整段」，或直接在句读卡给整句划线。选中文字后右键同样有四色划线、写想法与朗读。</li>'
    + '<li>点一句话弹出底部<b>句读卡</b>：四色圆形按钮划黄 / 绿 / 蓝 / 粉线；「写想法」记笔记（可加伏笔 / 人物 / 疑问 / 好句 / 背景标签，弹窗里也能改色）；「取消划线」「复制」「☆ 加书签」；有疑问点「✦ 解释这句」「问词」「追问」。</li>'
    + '<li>划线和想法只存在本机，随书保存；在「伴读」面板下半部分或「导出」里可看全部划线笔记（可按颜色筛选、只看有想法、按文字 / 标签搜索，还能直接「改想法」），并导出 Markdown（连同伴读预读、书签一起）。</li>'
    + '<li>改字后，对不上原文的划线会自动移除并提示。</li>'
    + '</ul>'
    + '<h3>伴读预读（可选 · 自备接口）</h3><ul>'
    + '<li>在「更多 → AI 接口设置」填一个 OpenAI 兼容接口和密钥，只存在这台设备上。<b>没有 key？设置里有免费引导</b>：智谱 GLM-4-Flash（长期免费、中文好）、硅基流动免费模型，注册就能领，不用充值；也可用 DeepSeek、通义千问、Kimi 等按量付费接口或本机 Ollama / LM Studio。</li>'
    + '<li>打开「伴读」面板：「预读本章」「预读后 5 章」或「整本预读」。每一章只发<b>当前章原文</b>和<b>上一章小结</b>，不发全书、不带设备标识。预读包有导读、生词与典故（词条在正文里有下划点，点开看解释）、旁注、小结；目录里带 ✦ 的是已预读的章。</li>'
    + '<li>读的时候点句子，可让伴读<b>解释这句</b>（只发这一句与前后一点上下文）、<b>问词</b>、<b>解释人物</b>、<b>追问</b>；解释结果会缓存在本机。</li>'
    + '<li><b>解释人物</b>：句读卡里句中出现已识别人名时会出现「解释人物：某某」按钮，右键菜单里也能点。只发人物名、别称、关系摘要与书中提到 TA 的原句（最多几段）；只给名字时小模型容易把书外信息混进来，所以会一起附上原句。结果同样可能有错误、遗漏或误读，请以原文为准。</li>'
    + '<li><b>想完全离线？用本机小模型</b>：Windows 桌面版（EXE）在「更多 → 伴读与 AI 接口设置」里点「下载并使用」，就能把离线伴读模型直接下到本机——三档任选：更强档 Qwen3.5-2B Q4_K_M 约 1.28 GB（内存 4 GB 起，默认不思考）、主力档 Qwen2.5-1.5B-Instruct Q4_K_M 约 0.99 GB（内存 3 GB 起）、最小档 Qwen3-0.6B Q4_K_M 约 0.40 GB（只够短词短句）；下完自动启动并接好，不用另装 Ollama、不填 key，书里的内容不出这台电脑。安装包不含模型，运行组件（llama.cpp）随 Windows 版提供。网页版与安卓版没有运行组件：可以自己装 Ollama / LM Studio 并把模型下载好，再在同一个设置里「填入 Ollama 地址」或「填入 LM Studio 地址」，点「探测本机模型」点选；面板里附了三档推荐（Qwen2.5-1.5B-Instruct 0.99 GB、Gemma-3-1B QAT 0.72 GB、Qwen3-0.6B 0.40 GB）的大小、内存要求与命令。</li>'
    + '<li>伴读内容由 AI 生成，<b>可能有错误、遗漏或误读</b>，只是提示，请以原文与可靠资料为准；费用按你选的接口计。预读可随时暂停、清空本书伴读。</li>'
    + '<li><b>离线小词典</b>：内置约 170 条常见官职、地名、称谓与典故的解释，不联网；句读卡里会出现「词典」词条按钮。</li>'
    + '</ul>'
    + '<h3>和人物对话（可选 · 用同一个伴读接口或本机模型）</h3><ul>'
    + '<li>点正文里的人名弹出<b>人物卡</b>，或顶栏「人物」打开人物面板再点开人物卡，点底部<b>「和 TA 对话」</b>：打开一个对话窗，可以用书中人物的口吻问 TA 的身世、心里怎么想、对别人怎么看。回答由伴读用的同一个接口或本机小模型生成（先在「更多 → AI 接口设置」配好接口，或在 Windows 版下载离线伴读模型；都没配会提示去配置）。</li>'
    + '<li>每次发送的内容是：扮演要求，加上这个人物在书里的别名、离线抽出的关系摘要、书中提到 TA 的最多 10 句原句，以及最近 14 条对话（一问一答算两条）。不发全书、不带设备标识；用软件内离线伴读模型或你本机 Ollama / LM Studio 时不出这台电脑。对话按「书 + 人物」存在本机，下次打开接着聊，最多保留最近 40 条，可随时「清空对话」。</li>'
    + '<li>这是 AI 扮演：<b>可能偏离原文里的人物，也可能有错误、遗漏或误读</b>，只是伴读玩法，不是原著内容，请以原书为准。</li>'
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
    + '<li><b>朗读</b>：底栏「▶ 朗读」（或按 <span class="kbd">R</span>）从当前页第一段开始逐句朗读，当前段落会高亮，翻页模式自动翻页、滚动模式自动滚动。再点一下变「⏸ 暂停」，「▶ 继续」接着读，「■」停止。语速（慢 / 适中 / 快）、系统语音音色与声线包都在底栏「▶ 朗读」旁的小齿轮「朗读设置」里（也可以从 更多 → 朗读设置，或右键菜单 → 朗读设置…打开）；默认用<b>系统自带语音</b>（离线、不联网，音色取决于系统里装了哪些语音）；Windows 桌面版还可以在「朗读设置」里下载并切到<b>角色声线包</b>（见下一条）。读到章末自动接下一章，读到全书末尾停下；没有可用声线时不会发声，会提示检查系统语音包。朗读时改点句子、开启自动阅读或手动翻页，会先停掉朗读。右键正文、选中的文字或句子，也能分别选「从本页开头朗读」「从选中的地方朗读」「从这句起朗读」。</li>'
    + '<li><b>角色声线（仅 Windows 桌面版）</b>：点底栏「▶ 朗读」旁的小齿轮（或 更多 → 朗读设置、右键菜单 → 朗读设置…）打开「朗读设置」，在<b>声线包</b>里选<b>系统语音</b>或一个声线包。声线包是<b>半内置</b>的：不随安装包附带，点「下载」才从 GitHub 发布页或其镜像下载（多路并发、可断点续传、校验 sha256，解到本机 Emendleaf 数据目录的 voices 文件夹；同一时间只启用一个，可随时换或删除）。一共四个包，按需选一个或几个，每个包都能读中文和英文：<b>清朗 · 24 kHz</b>（96.6 MB，旁白 + 12 种角色声线，中英混读）、<b>高保真 · 24 kHz</b>（309.0 MB，同样 13 种声线，换成未压缩模型）、<b>温润 · 44 kHz</b>（164.5 MB，中英混读单人女声）、<b>自然 · 16 kHz</b>（122.0 MB，中英混读单人女声，速度最快，采样率 16 kHz 是四包里最低的）。带多角色的包朗读时，<b>旁白用旁白声线，引号里的对白按说话人分配各自的角色声线</b>：靠书中人名和「说 / 道 / 问 / 答…」判断这句是谁在说，同一本书里同一个角色固定用同一种声线，最多 12 位；单人声线包与判不出说话人的句子都用旁白声线。说话人认错时这一句的声线会分错，声线的性别 / 年龄 / 语气也可能和角色对不上，这是朗读效果，以原文为准。声线由 CPU 逐句在软件内合成（比系统语音慢一些，读到哪句合到哪句），不联网、不上传；「停用」只切回系统语音，包还留在本机。</li>'
    + '<li><b>沉浸阅读</b>：顶栏的四角按钮或按 <span class="kbd">I</span> 收起顶栏和底栏，只留正文（右上角留「退出沉浸」按钮，按 <span class="kbd">Esc</span> 也能退出）；翻页模式会自动重排。</li>'
    + '</ul>'
    + '<h3>数据与隐私</h3>'
    + '<p>所有文字、解析、分析、划线与修改都在本机完成；系统语音朗读在本机发声、不联网；声线包下到本机后也在本机合成、不联网。<b>平时不发起任何网络请求</b>：不注册、不登录、不统计、不收集。只在你主动做这些事时才联网：一是在「更多 → 关于 Emendleaf」里点「检查更新」，读取一次版本清单（约 100 KB，不传书、不带设备标识）；二是在 Windows 版点「下载并使用」下载离线伴读模型（从 hf-mirror / Hugging Face 下载模型文件本身），或在「朗读设置」里点某个声线包的「下载」（从 GitHub 发布页或其镜像下载压缩包本身，96–309 MB 不等），都不传书、不带设备标识；三是你在「AI 接口设置」里填了接口并主动点 AI 功能——AI 改稿只发<b>正在改的那一段</b>；伴读预读只发<b>那一章原文与上一章小结</b>；解释、问词、追问只发<b>那一句与问题</b>；解释人物只发<b>人物名、关系摘要与书中相关原句</b>；和人物对话只发<b>该人物名、别名、关系摘要、书中相关原句与最近 14 条对话</b>；连接本机 127.0.0.1 模型（软件内离线伴读或 Ollama / LM Studio）时内容不出这台电脑。不发全书、不发其它段落、不带设备标识。不配置、不点击就一个请求都没有；点「下载」由系统浏览器打开官方发布页。数据存本机 IndexedDB / localStorage，AI 密钥单独存在本机 localStorage 里、不进导出文件；声线包在 Emendleaf 数据目录的 voices 文件夹；换浏览器、换设备或清缓存前请先导出需要的书或备份。安卓版里「音量键翻页」开关只通知同一应用的本机壳（回环地址 127.0.0.1，不出设备、不连外网）。</p>'
    + '<p class="sign">© 永远的兰兰（Lanlan Eternal）</p>',
    '<p class="muted">Emendleaf 0.17 · a light reading companion · single-file HTML / Windows desktop build / Android APK</p>'
    + '<h3>Three steps</h3><ol>'
    + '<li><b>Import</b>: click “Import” on the top bar and choose a TXT, EPUB, PDF, MOBI / AZW3, DOCX, HTML or ZIP book box (ZIP archives are unpacked book by book; you can also drag a file into the window). Use “Shelf → Import folder” or drag a folder into the window to bring in a whole folder at once: each top-level subfolder becomes a shelf of the same name, books in its subfolders join that shelf, and books at the root or inside ZIP archives stay in “All”. Books already here are in “Shelf”: each has a cover thumbnail, “Title / author” edits only what the shelf shows (never the text), “Select” lets you tick several books to add them to shelves or delete them together, and the search box looks through titles, authors and every book’s highlights and notes.</li>'
    + '<li><b>Read</b>: page-turning is the default — <b>tap the left side for the previous page, the right side for the next</b> (swiping left / right works on a phone; the bottom buttons and <span class="kbd">←</span> <span class="kbd">→</span>, <span class="kbd">PageUp</span> <span class="kbd">PageDown</span>, Space work too; on Android the volume keys turn pages as well); <b>tap the middle of the screen</b> (or just tap a sentence in scroll mode) to pick that sentence and open the sentence card. “Layout” holds scroll/paged, page-turn animation (slide / fade / none), columns, font size, line height, paragraph gap, typeface, theme, page width, tap zones (standard / edges / no tap-turn), script display (traditional characters shown only, the text is untouched), first-line indent, justified text, follow system light / dark, language (中文 / English / bilingual) and auto-read speed; the ☆ button on the bottom bar bookmarks the current page and ▶ starts / pauses auto-read; the “Contents” panel lists your bookmarks, and the sentence card can bookmark the chosen sentence.</li>'
    + '<li><b>Reading aids</b>: names are marked automatically — click one for its character card. “People” can be searched and non-name words ignored; “Relations” draws the map (top 30 core characters by default; switch to “with relations / all”); “Story” outlines each chapter by offline rules; “Companion” is described below.</li>'
    + '</ol>'
    + '<h3>Shelf, folders &amp; formats</h3><ul>'
    + '<li><b>Covers and titles</b>: every book on the shelf shows a cover thumbnail — an EPUB cover image is read and shrunk automatically, other books get a coloured spine with the first character and format; “Title / author” only changes what the shelf shows, never the text.</li>'
    + '<li><b>Batch actions</b>: press “Select”, tick several books, then select all / clear, add them to one or more shelves, remove them from the current shelf, or delete them together (local copies only, with edits, highlights and bookmarks; original files untouched).</li>'
    + '<li><b>Cross-book search</b>: the shelf search box looks through titles, authors and every book’s highlights, notes and tags; a hit opens that book and jumps to the sentence.</li>'
    + '<li><b>Supported formats</b>: TXT, MD, EPUB, PDF (text layer only), MOBI / AZW / AZW3 (unencrypted, not Huff/CDIC), DOCX, HTML and ZIP book boxes; RAR / 7Z archives should be unpacked first. PDF is not OCR-ed, so scanned PDFs cannot be read; KF8-only AZW3 or Huff/CDIC MOBI can be converted to EPUB with Calibre (free) first; DRM-protected files cannot be read.</li>'
    + '</ul>'
    + '<h3>Highlights · notes · sentence card</h3><ul>'
    + '<li><b>Free highlighting</b>: drag to select any word, sentence or whole paragraph (across paragraphs too) and a small bar floats up — tap a colour dot to highlight yellow / green / blue / pink, “✎ Note” to annotate the selection, “▶ Read” to read aloud from there, plus copy and ask the companion. On touch: long-press to select in scroll mode; in paged mode tap a sentence and press “Whole para” on the sentence card, or highlight the whole sentence there. Right-clicking selected text also offers the four colours, note and reading aloud.</li>'
    + '<li>Tap a sentence and a <b>sentence card</b> rises from the bottom: four colour dots (yellow / green / blue / pink), “Add note” (with quick tags: foreshadow / character / question / quote / context; the dialog also recolours), “Remove”, “Copy”, “Bookmark”, and the companion buttons “✦ Explain this sentence”, “Ask a word”, “Follow-up”.</li>'
    + '<li>Highlights and notes stay on this device with the book; the lower half of the “Companion” panel lists them all (filter by colour, notes only, or search text / tags; “Edit” reopens the note) and exports them as Markdown (together with the pre-read packs and bookmarks).</li>'
    + '<li>After a paragraph is edited, highlights that no longer match the text are removed with a notice.</li>'
    + '</ul>'
    + '<h3>Companion pre-read (optional · bring your own endpoint)</h3><ul>'
    + '<li>In “More → AI settings” enter an OpenAI-compatible endpoint and key. They stay on this device. <b>No key? The settings walk you through free ones</b>: Zhipu GLM-4-Flash (free for good, good at Chinese) and SiliconFlow’s free model — sign up and copy a key, no top-up; or use pay-as-you-go DeepSeek / Qwen / Kimi, or a local Ollama / LM Studio.</li>'
    + '<li>Open the “Companion” panel: “Pre-read this chapter”, “Next 5 chapters” or “Whole book”. Each call sends only <b>that chapter’s text</b> and the <b>previous chapter’s summary</b> — never the whole book, no device identifiers. A pack has a guide, terms and allusions (dotted in the text; tap for a gloss), margin notes and a summary; a ✦ in the contents marks pre-read chapters.</li>'
    + '<li>While reading, tap a sentence to have the companion <b>explain</b> it (only that sentence and a little context), gloss a <b>word</b>, <b>explain a character</b> or take a <b>follow-up</b>; explanations are cached on this device.</li>'
    + '<li><b>Explaining a character</b>: when a recognised name appears in the tapped sentence the sentence card shows an “Explain: name” button, and the right-click menu offers it too. It sends the name, aliases, relation notes and sentences from the book that mention that character (a few at most) — a small model given a bare name tends to mix in outside facts, so the quotes are included. Output may still be wrong, incomplete or misleading; trust the text.</li>'
    + '<li><b>Fully offline? Use a local small model</b>: in the Windows desktop build (EXE), open “More → Companion &amp; AI settings” and press “Download &amp; use” to fetch an offline companion model right inside the app — three tiers to pick from: the stronger Qwen3.5-2B Q4_K_M (about 1.28 GB, 4 GB RAM+, non-thinking by default), the main Qwen2.5-1.5B-Instruct Q4_K_M (about 0.99 GB, 3 GB RAM+), and the smallest Qwen3-0.6B Q4_K_M (about 0.40 GB, short words and sentences only). It starts and connects itself: no Ollama, no key, and book text never leaves this computer. The installer does not include a model; the runner (llama.cpp) ships with the Windows build. The web and Android builds have no runner: install Ollama / LM Studio yourself and download a model, then use “Fill Ollama URL” / “Fill LM Studio URL” and “Detect local models” in the same dialog; the panel lists three picks (Qwen2.5-1.5B-Instruct 0.99 GB, Gemma-3-1B QAT 0.72 GB, Qwen3-0.6B 0.40 GB) with size, RAM and commands.</li>'
    + '<li>Companion output is AI-generated and <b>may be wrong, incomplete or misleading</b> — hints only; trust the text and reliable references. Billing follows the provider you chose. Pre-reading can be paused, and packs cleared per book.</li>'
    + '<li><b>Offline mini dictionary</b>: about 170 built-in glosses of common official titles, places, forms of address and allusions; no network. The sentence card shows “dict” chips when it recognises a word.</li>'
    + '</ul>'
    + '<h3>Chatting with a character (optional · uses the same companion endpoint or local model)</h3><ul>'
    + '<li>Tap a name in the text to open its <b>character card</b>, or open “People” and then a character card, and press <b>“Chat with them”</b> at the bottom: a chat window opens where you can ask, in the character’s own voice, about their past, what they think or how they see someone else. Replies come from the same endpoint or local model the companion uses (set it up in “More → AI settings”, or download the offline companion model in the Windows build; otherwise you are told to configure one first).</li>'
    + '<li>Each message sends: the role instruction, the character’s aliases, the relation notes drawn offline, up to 10 sentences from the book that mention them, and the last 14 chat messages (a question and an answer count as two). Never the whole book, no device identifiers; with the in-app offline companion model or your own Ollama / LM Studio on this computer nothing leaves it. Chats are stored on this device per book and character, the last 40 messages are kept for next time, and “Clear chat” wipes them at any time.</li>'
    + '<li>This is AI role-play: it <b>may drift from the character in the text and may be wrong, incomplete or misleading</b>. It is a reading game, not the original work — trust the book.</li>'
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
    + '<li><b>Reading aloud</b>: the bottom-bar “▶ Read” button (or <span class="kbd">R</span>) reads sentence by sentence from the first paragraph on the page; the current paragraph is highlighted and pages turn / the view scrolls by itself. Press again for “⏸ Pause”, “▶ Resume” to continue, “■” to stop. Speed (slow / medium / fast) is under “Layout → Reading speed”; by default the <b>system voices</b> are used (offline; which voices exist depends on the system — pick one under “Layout → Voice”); the Windows desktop build can also switch to <b>character voices</b> (next item). At a chapter end it moves on to the next chapter and stops at the end of the book; with no usable voice it stays silent and suggests checking the speech pack. Changing pages, tapping a sentence or starting auto-read stops it first. Right-clicking the page, selected text or a sentence also offers “Read aloud from this page / from here”.</li>'
    + '<li><b>Character voices (Windows desktop build only)</b>: click the small gear next to “▶ Read” on the bottom bar (or “More → Read-aloud settings”, or the right-click menu) to open <b>Read-aloud settings</b>, then pick <b>system voices</b> or a voice pack under <b>Voice packs</b>. Packs are <b>half-built-in</b>: not shipped with the installer — press “Download” and the pack is fetched from the GitHub release or its mirrors (parallel streams, resumable, sha256-checked, unpacked into the voices folder of Emendleaf’s data directory; one pack is active at a time, and you can switch or delete any time). There are four packs; take one or several — every one reads Chinese and English: <b>Clear · 24 kHz</b> (96.6 MB, narrator + 12 character voices), <b>Hi-fi · 24 kHz</b> (309.0 MB, the same 13 voices with the uncompressed model), <b>Warm · 44 kHz</b> (164.5 MB, single soft female voice), <b>Natural · 16 kHz</b> (122.0 MB, single voice for Chinese and English, the fastest, at the lowest sample rate of the four). With a multi-voice pack, <b>narration uses the narrator voice and quoted dialogue is given a character voice per speaker</b>: the app works out who is speaking from names in the book and cues such as “said / asked / answered…”, keeps one fixed voice per character within a book (up to 12), and single-voice packs or sentences without a clear speaker use the narrator voice. A misread speaker gets the wrong voice for that sentence, and a voice’s gender, age or tone may not match the character — it is a reading effect only; trust the text. Voices are synthesised on this device on CPU sentence by sentence (slower than system voices), offline, nothing uploaded; “Turn off” only goes back to system voices — the pack stays on this device and can be deleted separately.</li>'
    + '<li><b>Immersive reading</b>: the four-corner button on the top bar or <span class="kbd">I</span> hides the top and bottom bars, leaving only the text (an “Exit immersive” button stays at the top right; <span class="kbd">Esc</span> also leaves); paged mode re-paginates automatically.</li>'
    + '</ul>'
    + '<h3>Data &amp; privacy</h3>'
    + '<p>All text, parsing, analysis, highlights and edits are done on this device; reading aloud with system voices happens on this device and offline, and voice packs, once downloaded to this device, are synthesised here offline too. <b>No network requests are made by default</b>: no sign-up, no login, no analytics, no collection. Only things you do yourself go online: pressing “Check for updates” in “More → About Emendleaf” fetches the version list once (about 100 KB; no book, no device identifiers); pressing “Download &amp; use” in the Windows build fetches the offline companion model file itself from hf-mirror / Hugging Face, and pressing “Download” on a voice pack in “Read-aloud settings” fetches that pack archive itself from the GitHub release or its mirrors (96–309 MB) — neither sends your books or device identifiers; and if you enter your own endpoint in “AI settings” and press an AI feature yourself — AI rewrite sends <b>the paragraph you are editing</b>; a pre-read pack sends <b>that chapter’s text and the previous summary</b>; explain / ask a word / follow-up send <b>that sentence and your question</b>; explaining a character sends the name, relation summary and related sentences from the book; chatting with a character sends <b>the character’s name, aliases, relation notes, related sentences from the book and the last 14 chat messages</b>. With a local 127.0.0.1 model (the in-app offline companion, or Ollama / LM Studio) nothing leaves this computer. Never the whole book, never other paragraphs, no device identifiers. Configure nothing, press nothing — no request at all. “Download” opens the official release page in your system browser. Data lives in the local IndexedDB / localStorage; the AI key is kept separately in local storage and never written to exports; voice packs live in the voices folder of Emendleaf’s data directory — export the books or backups you need before switching browsers or devices, or before clearing site data. On Android the “Volume-key turn” switch only talks to the app’s own loopback shell (127.0.0.1, nothing leaves the device, no external connection).</p>'
    + '<p class="sign">© 永远的兰兰 (Lanlan Eternal)</p>'
  ] },
  faq: { title: ['常见问题', 'FAQ'], html: [
    '<h3>支持什么格式？</h3><p>TXT（UTF-8 / UTF-16 / GB18030 自动识别）、EPUB（按书脊顺序抽取文字，自动分章）、PDF（只读文字层）、MOBI / AZW / AZW3（未加密、非 Huff/CDIC 压缩的版本）、DOCX、HTML 和纯文本的 MD。也可以把 <b>ZIP 压缩包</b>直接当「书箱」导入：包里的书会逐个解开导入，图片、系统缩略图这类非书文件自动略过；带密码、ZIP64 或压缩包套压缩包的要先手动解压。RAR / 7Z 暂不支持，会提示「请先解压再导入」。PDF 只取文字层，扫描版 / 纯图片型 PDF 不做 OCR，会明确提示读不了；纯 KF8 的 AZW3 或 Huff/CDIC 压缩的 MOBI 需要先用 Calibre 免费转成 EPUB；带 DRM 的读不了。EPUB 的图片、复杂排版暂不还原；导出 EPUB（修订版）时按当前文字重新生成一本新 EPUB，TXT 书也能导出为 EPUB；都不会碰你的原文件。</p>'
    + '<h3>导入文件夹后书架怎么分？</h3><p>点「书架 → 导入文件夹」（或把文件夹直接拖进窗口），会递归读取该文件夹和所有子文件夹里的书：每个<b>一级子文件夹</b>自动建成一个同名书架（已有同名书架就并入），更深层子文件夹里的书都归到那个一级书架；根目录下的书和 ZIP 书箱里的书留在「全部」。隐藏文件、__MACOSX、node_modules 这类系统目录会自动跳过；不认识的格式会提示跳过了几个。</p>'
    + '<h3>怎么划线、写想法？</h3><p>两种方式：① <b>点一句话</b>——翻页模式下点屏幕正中间（两侧仍是翻页），滚动模式直接点句子；底部弹出句读卡，点四色圆点划整句，点「写想法」记笔记，点「复制」复制这句，句读卡里还有「选整段」；② <b>自由选</b>——在正文里拖选任意字词、句子或整段（可跨段），浮条上点四色圆点即划，也能写想法、朗读、复制、问伴读（触屏滚动模式长按选字；翻页模式点句子后在句读卡点「选整段」，再挑颜色）。选中文字后右键同样有四色划线、写想法与朗读。手机上点左侧 / 右侧翻页，左右滑动也可翻页。划线可以改色、取消，也能给这句加书签；写想法可加伏笔 / 人物 / 疑问 / 好句 / 背景标签，之后还能回来改想法或删除。在「伴读」面板下半部分看全部笔记，可按颜色筛选、只看有想法或按关键词搜索，点「跳转」回到原文、「改想法」直接编辑。</p>'
    + '<h3>伴读预读是什么？会错吗？</h3><p>伴读用<b>你自己填的</b> OpenAI 兼容接口，在正式读一章前先「预读」这一章：给一段导读、圈出可能不懂的词（官职、地名、称谓、典故）并解释、写几条旁注（背景、伏笔、人物关系）、给一句小结供下一章衔接。它由 AI 生成，<b>可能有错误、遗漏或误读</b>，只是提示，请以原文与可靠资料为准。每章只发当前章原文（过长会截取前一部分）和上一章小结；点「解释这句」只发那一句与前后一点上下文。</p>'
    + '<h3>伴读要花钱吗？</h3><p>软件本身免费且不内置任何密钥；预读和解释走你自己的接口账号，按对方的价目计费。面板里会按「1 字≈1 token」粗估整本剩余章节的输入量，实际以接口账单为准。可以随时「暂停」，也可以只预读当前章或后 5 章；「清空本书伴读」只删伴读包，不动划线和正文。</p>'
    + '<h3>想完全离线，用本机小模型怎么弄？</h3><p>Windows 桌面版（EXE）最省事：安装包不带模型，但自带运行组件（llama.cpp）；打开「更多 → 伴读与 AI 接口设置」，在「离线伴读 · 在软件里一键下载」里点「下载并使用」——三档任选一档：更强档 Qwen3.5-2B Q4_K_M 约 1.28 GB（1,280,835,840 字节，内存 4 GB 起，默认不思考）、主力档 Qwen2.5-1.5B-Instruct Q4_K_M 约 0.99 GB（986,048,768 字节，内存 3 GB 起）、最小档 Qwen3-0.6B Q4_K_M 约 0.40 GB（396,705,472 字节，只够短词短句，调用时会自动关掉思考）。模型只下一次，保存在本机 Emendleaf 数据目录的 models 文件夹；下完会自动启动本机 127.0.0.1 服务并填好接口与模型名，不用另装 Ollama、不填 key，书里的内容不出这台电脑；不下载也照常用阅读功能，伴读仍默认关闭。网页版与安卓版没有运行组件：可以先装 Ollama 或 LM Studio 并下载模型，再在设置里「填入 Ollama 地址」或「填入 LM Studio 地址」、「探测本机模型」点选。本机服务要允许跨域：Ollama 启动前设 OLLAMA_ORIGINS=*，LM Studio 在 Server 里打开 CORS。小模型质量有限，解释与人物可能有错误、遗漏或误读。</p>'
    + '<h3>离线小词典收了什么？</h3><p>内置约 170 条常见条目：官职（太守、刺史、尚书令、中郎将…）、制度（察举、九品中正、屯田…）、地理（关中、江东、荆州、洛阳…）、民族与器物等，全部离线，不联网。句读卡会自动认出句中的词条并给出「词典」按钮。没有收录的词可以点「问伴读」让 AI 结合上下文解释。</p>'
    + '<h3>人物是怎么识别出来的？</h3><p>完全离线：常见姓氏 + 对话/动作提示词前的姓名出现次数统计，加上「名叫…」「A 是 B 的某某」这类句式；别名来自「绰号叫…」「都叫某某…」。不是大模型，不联网；可能出现漏识或误识，可在人物卡里合并被误拆的人、把不是人名的词「忽略」，或用「修改」统一人名。长书（如几百万字、上千章）会先在后台分片整理，界面不会卡住，整理完再提示识别到多少人物。</p>'
    + '<h3>关系图为什么只画了 30 个人？</h3><p>大书人物成百上千，全画出来会糊成一团。关系图默认只画前 30 位核心人物（按出现次数与关系数量挑），上方可切到「只看有关系的」或「全部人物」。每个人物卡里仍有完整的出场章节与关系依据。</p>'
    + '<h3>关系准吗？</h3><p>明确关系只抽取「A 是 B 的某某」「A 的某某是 B」这类句子，并附原文原句，点一下就能跳回原文。关系图里的<b>虚线</b>只是同场推测（常出现在同一句），不等于真的有关系。重要人物设定请以原文为准。</p>'
    + '<h3>「脉络」是怎么来的？</h3><p>按章列出出场人物、把本章第一次出现的明确关系作为线索，再从原文里挑出最多 3 句关键句——全部是离线规则摘录，<b>不是完整摘要</b>，会漏掉线索，也不能代替读原文；顶部有前 8 位人物的出场热力条，可以一眼看到全书谁在场，点任意位置跳到那一章；下方每次显示当前章前后 20 章，可前后翻动。</p>'
    + '<h3>自定义书架怎么用？</h3><p>点顶栏「书架」→「＋ 新建书架」起名；在「全部」里点某本书的「书架」按钮，把它归到一个或多个书架；选中某个书架后可改名、清空、删除书架（只动分类，不删书）、把书移出，也可按书名/作者/划线想法搜索、按最近阅读/导入时间/书名/大小排序。点「批量管理」可勾选多本一次归入书架或删除；点「书名 / 作者」可改书架显示的书名与作者（不改正文）；每本书有封面缩略图（EPUB 自带封面会自动读取并缩小保存）。</p>'
    + '<h3>会改坏原书吗？</h3><p>不会直接写回你的文件：修改只发生在本机副本。第一次修改前会自动保留导入时的原始文本（可在「修改」或「更多」里下载原始备份，也可一键还原）。</p>'
    + '<h3>数据存在哪？</h3><p>IndexedDB（书架、正文、修改、模型缓存、划线、书签、伴读包、解释缓存）与 localStorage（设置、进度、自定义书架、AI 接口配置）。清浏览器/应用数据会一起清掉；换设备前请导出需要的书或备份。</p>'
    + '<h3>有哪些主题和语言？</h3><p>顶栏右侧的 ◐ 直接选 8 套配色——浅色系素纸、米黄、浅绿、雾蓝、暖粉，深色系夜间、墨黑、暮蓝，还能勾选「跟随系统浅色 / 深色」自动在最近用过的浅色和深色之间切换；语言按钮只写切换目标——中文界面显示「EN」、点一下变 English，英文界面显示「中文」、点一下变回中文；「中英双语」（中文为主、英文并列）仍在「排版 → 界面语言」里选；「简繁」可把正文与标题临时显示为繁体（只改显示，不改原文、划线位置与导出内容）；还有首行缩进两字、两端对齐开关、点击区域（标准 / 窄边 / 不轻点翻页）。首页也能直接切换浅色 / 深色、滚动 / 翻页和语言。自动阅读在底栏 ▶ 或「排版 → 自动阅读」：1–10 档调速，翻页模式按页停、滚动模式平滑滚动，手动翻页或点句子会暂停；安卓版可用音量键翻页。</p>'
    + '<h3>朗读要联网吗？怎么用？</h3><p>不联网。底栏点「▶ 朗读」（或按 R 键）开始，从当前页第一段起逐句朗读，当前段落高亮并自动翻页 / 滚动；再点暂停，点「继续」接着读，「■」停止。语速（慢 / 适中 / 快）与音色在底栏「▶ 朗读」旁的小齿轮「朗读设置」里选（更多 → 朗读设置、右键菜单 → 朗读设置…也能打开）。默认用<b>系统自带语音</b>（音色取决于系统里装了哪些语音）；Windows 桌面版还可以在「朗读设置」的「声线包」里下载声线包（按需下载，四个包任选），切到<b>角色声线</b>后旁白与对白会用不同声线（见下一条）。读到章末自动接下一章，全书末尾停下；如果提示「被系统拦住了」或没有声音，先检查系统里是否装了语音包（Windows：设置 → 时间和语言 → 语音），或把朗读声线切回系统语音试试。</p>'
    + '<h3>怎么升级到最新版？</h3><p>打开「更多 → 关于 Emendleaf」，点<b>「检查更新 · 升级最新版」</b>：有新版本会直接给出这台设备对应的安装包（安卓 APK / Windows EXE / 单文件 HTML），点下载后由系统浏览器下载，再覆盖安装或替换旧文件即可——书架、设置、划线笔记与进度都会保留。平时不联网，只有点检查更新、在 Windows 版下载离线伴读模型，或你主动用 AI 功能时才联网；也可以点「兰兰软件集」看全部工具和最新版本。</p>'
    + '<h3>AI 功能要联网吗？安全吗？</h3><p>AI 改稿、伴读预读、解释、问词、解释人物、追问都是<b>默认关闭</b>且<b>不捆密钥</b>：可以用你自备的 OpenAI 兼容接口（在「更多 → AI 接口设置」填地址、模型和密钥，密钥只存在本机、不写进导出文件），或 Windows 版软件内一键下载的离线伴读模型。只有你点了相应按钮才会把那一小段（那一段 / 那一章 / 那一句或人物相关原句 + 你的问题）发出去，不发全书、不带设备标识；用本机 127.0.0.1 小模型（软件内离线伴读，或你自己装的 Ollama / LM Studio）时内容不出这台电脑。不填不点就一个请求都不发；点「下载并使用」只会从 hf-mirror / Hugging Face 下载模型文件本身，不传书、不带设备标识。AI 给的是提示和建议，采纳或参考前由你判断。</p>'
    + '<h3>角色声线是什么？要下载吗？</h3><p>角色声线是给朗读换一套更好听、更像“几个人在念”的声音。共四个半内置声线包，在底栏「▶ 朗读」旁的小齿轮「朗读设置」里按需下载（同一时间只启用一个），每个包都能读中文和英文：<b>清朗 · 24 kHz</b>（96.6 MB，24 kHz 采样，旁白 + 12 种角色声线，中英混读；解压约 176 MB）、<b>高保真 · 24 kHz</b>（309.0 MB，同样 13 种声线，换成未压缩的原版模型；解压约 388 MB）、<b>温润 · 44 kHz</b>（164.5 MB，44.1 kHz 中英混读单人女声，不分角色；解压约 191 MB）、<b>自然 · 16 kHz</b>（122.0 MB，16 kHz 中英混读单人女声，不分角色，速度最快；解压约 143 MB）。四个包合计约 692 MB，都放在 GitHub 发布页，下载可断点续传、校验 sha256，解到本机 Emendleaf 数据目录的 voices 文件夹；只在 Windows 桌面版可用（网页版与安卓版用系统语音）。带多角色的包朗读时旁白用旁白声线，引号里的对白按说话人分配：靠书中人名和「说 / 道 / 问 / 答…」判断，同一本书里一个角色固定一种声线、互不复用（最多 12 位），判不出说话人的句子用旁白声线。说话人可能认错，声线的性别 / 年龄 / 语气也可能和角色对不上，只是朗读效果，请以原文为准。声线在软件内用 CPU 逐句合成（比系统语音慢一些），不联网、不上传；「停用」只切回系统语音，包还留在本机，也可以删除。</p>'
    + '<h3>和人物对话是怎么来的？准吗？</h3><p>在人物卡上点「和 TA 对话」，伴读会用书中人物的口吻回答你；用的是你在「AI 接口设置」里配的接口，或 Windows 版里下载的离线伴读模型（都没配会提示先配置）。每次只发：扮演要求、人物名与别名、离线抽出的关系摘要、书里提到 TA 的最多 10 句原句、最近 14 条对话；不发全书、不带设备标识，用本机 127.0.0.1 模型时内容不出这台电脑。对话按「书 + 人物」存在本机，最多保留最近 40 条，可随时清空。<b>这是 AI 扮演，可能偏离原文里的人物，也可能有错误、遗漏或误读</b>，不是原著内容，请以原书为准。</p>'
    + '<p class="sign">还有没写到的，请直接反馈；这一版先这样，按你的意见继续改。</p>',
    '<h3>Which formats are supported?</h3><p>TXT (UTF-8 / UTF-16 / GB18030 detected automatically), EPUB (text extracted in spine order and split into chapters), PDF (text layer only), MOBI / AZW / AZW3 (unencrypted, not Huff/CDIC), DOCX, HTML and plain-text Markdown. A <b>ZIP archive</b> also works as a book box: the books inside are unpacked and imported one by one, while images and system thumbnails are skipped; password-protected, ZIP64 or nested archives need to be unpacked by hand first. RAR / 7Z archives are not supported yet — you are told to unpack them first. PDF is read from its text layer only; scanned or image-only PDFs are not OCR-ed and you are told so; KF8-only AZW3 or Huff/CDIC MOBI should be converted to EPUB with Calibre (free) first; DRM-protected files cannot be read. Images and complex layout inside EPUB are not restored yet; “Export EPUB” builds a fresh EPUB (revised) from the current text — TXT books can be exported as EPUB too — and never touches your original file.</p>'
    + '<h3>How are books shelved when I import a folder?</h3><p>“Shelf → Import folder” (or drag a folder into the window) walks that folder and all its subfolders: each <b>top-level subfolder</b> becomes a shelf of the same name (an existing shelf with that name is reused), and books in deeper subfolders join that shelf; books at the root and inside ZIP archives stay in “All”. Hidden files and system folders such as __MACOSX or node_modules are skipped; you are told how many unsupported files were skipped.</p>'
    + '<h3>How do I highlight a sentence or add a note?</h3><p>Two ways: ① <b>Tap a sentence</b> in the text: in paged mode tap the middle of the screen (the sides still turn pages); in scroll mode just tap the sentence — a sentence card rises from the bottom; tap one of the four colour dots to highlight, “Add note” to write, “Copy” to copy, or “Whole para” to select the paragraph. ② <b>Select freely</b>: drag to select any word, sentence or whole paragraph (across paragraphs too) and a small bar floats up — tap a colour dot to highlight, or add a note, read aloud, copy or ask the companion (on touch: long-press to select in scroll mode; in paged mode tap a sentence, press “Whole para” on the sentence card, then pick a colour). Right-clicking selected text also offers the four colours, note and reading aloud. On a phone, tap the left / right side to turn pages or swipe. Highlights can be recoloured or removed, and a sentence can be bookmarked; notes take quick tags (foreshadow / character / question / quote / context) and can be edited later. The lower half of the “Companion” panel lists every highlight and note — filter by colour, notes only, or search by keyword — with “Jump” back to the sentence and “Edit” to change the note.</p>'
    + '<h3>What is a companion pre-read? Can it be wrong?</h3><p>The companion uses the OpenAI-compatible endpoint <b>you</b> entered to pre-read a chapter before you read it: a short guide, hard words (official titles, places, forms of address, allusions) with glosses, margin notes (background, echoes, who is who) and a one-line summary to carry into the next chapter. It is AI-generated and <b>may be wrong, incomplete or misleading</b> — hints only; trust the text and reliable references. Each call sends only that chapter’s text (trimmed if very long) and the previous summary; “Explain this sentence” sends only that sentence with a little context.</p>'
    + '<h3>Does the companion cost money?</h3><p>The app is free and bundles no key; pre-reading and explanations run on your own endpoint account and are billed by that provider. The panel shows a rough input estimate (“1 character ≈ 1 token”) for the chapters left; the provider’s bill is the source of truth. You can pause at any time, pre-read just this chapter or the next five, and “Clear packs” removes only companion packs — highlights and the text stay.</p>'
    + '<h3>How do I run it fully offline with a local model?</h3><p>The Windows desktop build (EXE) is the easiest: the installer carries no model but ships the runner (llama.cpp). Open “More → Companion &amp; AI settings” and press “Download &amp; use” under “Offline companion · one-click download in the app” — pick one of three tiers: the stronger Qwen3.5-2B Q4_K_M (about 1.28 GB, 1,280,835,840 bytes, 4 GB RAM+, non-thinking by default), the main Qwen2.5-1.5B-Instruct Q4_K_M (about 0.99 GB, 986,048,768 bytes, 3 GB RAM+) and the smallest Qwen3-0.6B Q4_K_M (about 0.40 GB, 396,705,472 bytes, short words and sentences only; thinking is turned off automatically). The model downloads once into the models folder of Emendleaf’s data directory; then the app starts a local 127.0.0.1 server and fills in the endpoint and model name — no Ollama, no key, and book text never leaves this computer. Not downloading anything still leaves reading fully usable; the companion stays off by default. The web and Android builds have no runner: install Ollama or LM Studio and download a model yourself, then use “Fill Ollama URL” / “Fill LM Studio URL” and “Detect local models”. The local server must allow CORS: set OLLAMA_ORIGINS=* before starting Ollama, or turn on CORS in LM Studio’s Server tab. A small local model is limited — explanations and characters may be wrong, incomplete or misleading.</p>'
    + '<h3>What is in the offline mini dictionary?</h3><p>About 170 built-in entries: official titles (governor, inspector, 尚书令, 中郎将…), institutions (recommendation system, nine-rank system, military colonies…), regions (Guanzhong, Jiangdong, Jingzhou, Luoyang…), peoples and objects — all offline. The sentence card recognises entries in a sentence and shows “dict” chips. If a word is missing, tap “Ask companion” to have the AI explain it in context.</p>'
    + '<h3>How are characters recognised?</h3><p>Fully offline: common Chinese surnames plus a count of names appearing in front of speech / action cues, along with patterns such as “named …” and “A is B’s …”; aliases come from “nicknamed …” and “everyone calls him …”. No large language model, no network; misreads and misses happen — merge a split character in its card, “ignore” words that are not names, or unify a name with “Edit”. Large books (millions of characters, over a thousand chapters) are organised in the background in slices so the interface stays responsive, then a notice tells you how many characters were found.</p>'
    + '<h3>Why does the map show only 30 people?</h3><p>Big books have hundreds of characters and drawing them all makes a tangle. The map shows the top 30 core characters (by mentions and relations) by default; switch above to “with relations” or “all”. Each character card still has the full chapter strip and relation evidence.</p>'
    + '<h3>How reliable are the relations?</h3><p>Explicit relations are only taken from sentences shaped like “A is B’s …” or “A’s … is B”, and each one comes with its original sentence — click it to jump back to the text. <b>Dashed</b> lines in the map are only co-mention guesses (often in the same sentence) and do not mean a real relation. For anything that matters, trust the text itself.</p>'
    + '<h3>How is the “Story” outline made?</h3><p>Per chapter it lists who appears, the explicit relations first stated there, and up to 3 key lines picked from the text — all excerpted by offline rules. It is <b>not a full summary</b>, will miss things, and is no substitute for the text; click any line to jump back and check it. A heat strip at the top shows where the top 8 characters appear across the book (click to jump to that chapter), and the list below shows 20 chapters before and after the current one.</p>'
    + '<h3>How do custom shelves work?</h3><p>Press “Shelf” on the top bar → “New shelf” and name it; in “All”, press a book’s “Shelves” button to put it on one or more shelves. With a shelf selected you can rename it, clear it, delete it (labels only — books stay), remove books from it, search by title / author / highlights and notes, and sort by recently read, recently added, title or size. “Select” ticks several books at once to add them to shelves or delete them; “Title / author” edits what the shelf shows (not the text); every book has a cover thumbnail (an EPUB cover image is read and shrunk automatically).</p>'
    + '<h3>Will it damage my book?</h3><p>No: edits go to the copy on this device, never back to your file. The text as imported is kept automatically before your first change (download it from “Edit” or “More”, or restore it in one click).</p>'
    + '<h3>Where is my data stored?</h3><p>IndexedDB (shelf, text, edits, model cache, highlights, bookmarks, companion packs, explanation cache) and localStorage (settings, progress, custom shelves, AI endpoint settings). Clearing browser or app data removes them too — export what you need before switching devices.</p>'
    + '<h3>Themes and languages?</h3><p>On the top bar, ◐ picks the 8 colour schemes directly — light: Paper, Sepia, Green, Mist, Rose; dark: Night, Ink, Dusk — plus “Follow system light / dark”, which switches between the light and dark theme you used last; the language button shows what it switches to — “EN” in the Chinese interface, “中文” in English (tap to switch; bilingual — Chinese with English alongside — stays under “Layout → Language”); “Script” can show the text and titles in traditional characters temporarily (display only — the text, highlight positions and exports stay untouched). There are also first-line indent, justified text and tap zones (standard / edges / no tap-turn). The home screen also switches light / dark, scroll / paged and language directly. Auto-read lives on the bottom-bar ▶ button or “Layout → Auto-read”: 10 speeds, timed page turns in paged mode and smooth scrolling in scroll mode; turning a page or tapping a sentence pauses it. On Android the volume keys can turn pages.</p>'
    + '<h3>Does reading aloud need the internet? How do I use it?</h3><p>No. Press “▶ Read” on the bottom bar (or <span class="kbd">R</span>) and it reads sentence by sentence from the first paragraph on the page; the current paragraph is highlighted and pages turn / the view scrolls by itself. Press again to pause, “Resume” to continue, “■” to stop. Speed (slow / medium / fast) and the voice are chosen in <b>Read-aloud settings</b> — the small gear next to “▶ Read” on the bottom bar (also under “More → Read-aloud settings” or the right-click menu). By default it uses the <b>system voices</b>, offline (which voices exist depends on what is installed). The Windows desktop build can also download voice packs under “Voice packs” in Read-aloud settings (on demand; four packs to pick from) and switch to <b>character voices</b>, where narration and dialogue use different voices (see the next entry). It moves on to the next chapter at a chapter end and stops at the end of the book. If it says the system stopped speech or stays silent, check that a speech voice is installed (Windows: Settings → Time &amp; language → Speech), or switch the voice source back to system voices.</p>'
    + '<h3>How do I upgrade to the latest version?</h3><p>Open “More → About Emendleaf” and press <b>“Check for updates”</b>. When a newer version exists it offers the package for this device (Android APK / Windows EXE / single-file HTML); pressing download opens your system browser, then install over the old copy or replace the old file — your shelf, settings, highlights, notes and progress stay. The app is offline by default: it goes online only for a manual update check, a local companion model download in the Windows build, or an AI action you press. “Lanlan’s software collection” opens the full catalogue with the latest versions.</p>'
    + '<h3>Do the AI features need the internet? Are they safe?</h3><p>AI rewrite, companion pre-read, explain, ask a word, explain character and follow-up are all <b>off by default</b> and <b>carry no key</b>: use your own OpenAI-compatible endpoint (enter URL, model and key in “More → Companion &amp; AI settings”; the key stays on this device and is never written into exports), or the offline companion model downloaded inside the Windows build. Only when you press the button is that small piece (the paragraph / the chapter / the sentence or character-related quotes plus your question) sent out — never the whole book, no device identifiers; with a local 127.0.0.1 model (the in-app offline companion, or Ollama / LM Studio that you installed) nothing leaves this computer. Configure nothing, press nothing — no request at all; “Download &amp; use” only fetches the model file itself from hf-mirror / Hugging Face, never your books, and sends no device identifiers. AI output is a hint; you decide how to use it.</p>'
    + '<h3>What are character voices? Do I need to download them?</h3><p>Character voices give reading aloud a better-sounding, “several people reading” feel. There are four half-built-in voice packs, downloaded on demand from <b>Read-aloud settings</b> (the gear next to “▶ Read” on the bottom bar; one pack active at a time), and every pack reads both Chinese and English: <b>Clear · 24 kHz</b> (96.6 MB, 24 kHz, narrator + 12 character voices; about 176 MB unpacked), <b>Hi-fi · 24 kHz</b> (309.0 MB, the same 13 voices with the uncompressed model; about 388 MB unpacked) and <b>Warm · 44 kHz</b> (164.5 MB, 44.1 kHz single soft female voice; about 191 MB unpacked), <b>Natural · 16 kHz</b> (122.0 MB, 16 kHz single voice for Chinese and English, the fastest; about 143 MB unpacked). All four together are about 692 MB on the GitHub release; downloads are resumable and sha256-checked and unpack into the voices folder of Emendleaf’s data directory; available in the Windows desktop build only (the web and Android builds use system voices). With a multi-voice pack, narration uses the narrator voice and quoted dialogue is assigned per speaker from names and cues such as “said / asked / answered…”; within a book each character keeps one voice and voices are not reused (up to 12), and sentences without a clear speaker use the narrator. A misread speaker gets the wrong voice, and a voice’s gender, age or tone may not match the character — it is a reading effect only; trust the text. Voices are synthesised on this device on CPU sentence by sentence (slower than system voices), offline, nothing uploaded; “Turn off” only goes back to system voices, and the pack stays on this device until you delete it.</p>'
    + '<h3>Where does chatting with a character come from? Is it accurate?</h3><p>Press “Chat with them” on a character card and the companion answers in the character’s voice, using the endpoint you entered in “AI settings” or the offline companion model downloaded in the Windows build (if neither is set, you are asked to configure one first). Each message sends only: the role instruction, the character’s name and aliases, the relation notes drawn offline, up to 10 sentences from the book that mention them, and the last 14 chat messages — never the whole book, no device identifiers, and with a local 127.0.0.1 model nothing leaves this computer. Chats stay on this device per book and character, the last 40 messages are kept, and you can clear them at any time. <b>This is AI role-play: it may drift from the character in the text and may be wrong, incomplete or misleading.</b> It is not the original work — trust the book.</p>'
    + '<p class="sign">Anything not covered here? Just ask — this is a preview and keeps changing with your feedback.</p>'
  ] },
  disclaimer: { title: ['免责声明', 'Disclaimer'], html: [
    '<p>本软件为本地电子书阅读与辅助整理工具（预览版本），不是任何阅读平台或作品的官方产品，与任何第三方品牌无关联；不从任何阅读平台抓取数据。</p>'
    + '<p>人物识别、关系抽取与同场推测均由离线规则自动生成，<b>可能存在错误、遗漏或误读</b>；伴读预读、解释、问词、追问、和人物对话与 AI 改稿由你自行配置的第三方 AI 接口或本机小模型生成，<b>同样可能有错误、遗漏或误读</b>，其中和人物对话是 AI 扮演，可能偏离原文里的人物。角色声线由本机语音合成模型生成，可能读错多音字或断句不当，声线如何分配、听起来像谁仅供参考。这些内容仅作为阅读时的辅助线索，不构成对原作的权威解读；修改、导出前请自行核对并保留原始文件。</p>'
    + '<p>PDF / MOBI / AZW3 / DOCX / HTML 等格式的解析为尽力而为：扫描版 PDF 不做 OCR，加密或特殊压缩的文件可能读不出；解析结果可能缺字、漏段或断行不准，请以原始文件为准。简繁转换只用于显示，按单字映射，可能存在一词多字选错的情况。</p>'
    + '<p>软件不下载、不分发版权内容；导入的书籍内容由使用者自行提供，请支持正版、遵守当地法律法规。AI 功能的费用、可用性与数据处理规则由你选择的接口提供方决定，与本软件作者无关。</p>'
    + '<p>软件按「现状」提供（MIT 许可），作者不对使用后果承担责任。使用即表示理解以上说明。</p>'
    + '<p>本软件以 MIT 许可开源，版权与署名：© 2026 永远的兰兰（Lanlan Eternal）。再分发或改编时请保留版权声明、许可声明与作者署名。</p>'
    + '<p class="sign">© 永远的兰兰（Lanlan Eternal）</p>',
    '<p>This software is a local e-book reader and study aid (preview build). It is not an official product of any reading platform or work, is not affiliated with any third-party brand, and does not scrape data from any reading platform.</p>'
    + '<p>Character recognition, relation extraction and co-mention guesses are produced automatically by offline rules and <b>may be wrong, incomplete or misleading</b>; companion pre-reads, explanations, word glosses, follow-ups, character chat and AI rewrite are generated by the third-party AI endpoint you configure yourself or by a local model and <b>may likewise be wrong, incomplete or misleading</b> — character chat is AI role-play and may drift from the character in the text. Character voices are produced by an on-device speech synthesis model; voice assignment and how a voice sounds are a reading effect only. All of it is a reading hint only and not an authoritative reading of the work; check and keep your original files before editing or exporting.</p>'
    + '<p>Parsing of PDF / MOBI / AZW3 / DOCX / HTML and other formats is best-effort: scanned PDFs are not OCR-ed, and encrypted or unusually compressed files may not be readable; extracted text may miss characters, paragraphs or line breaks, so trust the original file. The traditional-character display is a per-character mapping for reading only and may pick a wrong variant for some words.</p>'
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
    + '<li>页面、样式、人物与关系分析规则、ZIP / EPUB / PDF / MOBI / DOCX 解析、故事脉络摘录、自定义书架、划线批注、内置离线小词典（约 170 条，原创编写）、伴读提示词与打包自检脚本均为原创实现，同样以 MIT 授权。</li>'
    + '<li>AI 功能不捆绑任何密钥：可以用使用者自备的 OpenAI 兼容接口，或 Windows 版软件内下载的本地小模型；安装包不含模型文件。离线伴读运行组件 <code>llama.cpp</code>（MIT 许可）随 Windows 版提供，其许可与署名见项目 NOTICE。</li>'
    + '<li>角色声线的语音引擎 <code>sherpa-onnx</code>（Apache-2.0）与其推理运行时 <code>onnxruntime</code>（MIT）随 Windows 版提供，未修改；版权归各自上游作者，许可全文见各自仓库。</li>'
    + '<li>声线包（按需下载，不随安装包附带）的模型来源与许可：<b>清朗 / 高保真 · 24 kHz</b> 用 Kokoro v1.1-zh（<code>hexgrad/Kokoro-82M-v1.1-zh</code>，Apache-2.0；中文训练数据由 LongMaoData 授权；逐说话人权重只保留 13 个、其余置零，模型文件未改）；<b>温润 · 44 kHz</b> 用 MeloTTS 中英模型（<code>myshell-ai/MeloTTS</code>，MIT，sherpa-onnx 转换版）；<b>自然 · 16 kHz</b> 用 Matcha-TTS 中英模型（<code>matcha-icefall-zh-en</code>，来自 ModelScope 的 <code>matcha_tts_zh_en_20251010</code>；icefall / sherpa-onnx，Apache-2.0；声码器 <code>vocos-16khz-univ</code>，英文发音词典与英文文本正则 <code>english_tn.fst</code> 来自 sherpa-onnx 的 “tts-models” 发布，Apache-2.0）。各包的许可原文随包放在 voices 文件夹里；这里只把它们当作可选声线数据在本机合成语音，不用作训练，也不代表原作者认可本软件；如权利人提出异议，会撤下或更换相应声线包。</li>'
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
    + '<li>The page, styles, character and relation rules, ZIP / EPUB / PDF / MOBI / DOCX parsing, story-outline extraction, custom shelves, highlights and notes, the built-in offline mini dictionary (about 170 original entries), companion prompts, build and self-check scripts are original work, also MIT-licensed.</li>'
    + '<li>AI features bundle no key: use your own OpenAI-compatible endpoint, or a local model downloaded inside the Windows build; the installer contains no model file. The offline companion runner <code>llama.cpp</code> (MIT licence) ships with the Windows build; see NOTICE for its licence and credit.</li>'
    + '<li>The voice engine <code>sherpa-onnx</code> (Apache-2.0) and its inference runtime <code>onnxruntime</code> (MIT) ship with the Windows build, unmodified; copyright belongs to their respective authors — see their repositories for the full licence texts.</li>'
    + '<li>Voice packs (downloaded on demand, not bundled in the installer) — sources and licences: <b>Clear / Hi-fi · 24 kHz</b> use Kokoro v1.1-zh (<code>hexgrad/Kokoro-82M-v1.1-zh</code>, Apache-2.0; Chinese training data licensed from LongMaoData; per-speaker weights trimmed to 13 voices with the rest zeroed, model files unchanged); <b>Warm · 44 kHz</b> uses the MeloTTS Chinese-English model (<code>myshell-ai/MeloTTS</code>, MIT, converted for sherpa-onnx); <b>Natural · 16 kHz</b> uses the Matcha-TTS Chinese-English model (<code>matcha-icefall-zh-en</code>, from <code>matcha_tts_zh_en_20251010</code> on ModelScope; icefall / sherpa-onnx, Apache-2.0; vocoder <code>vocos-16khz-univ</code>; English lexicon and <code>english_tn.fst</code> from the sherpa-onnx “tts-models” release, Apache-2.0). The licence text of each pack travels with it in the voices folder; the models are used only as optional voice data for on-device speech synthesis, not for training, and inclusion does not imply endorsement; if a rights holder objects, the pack will be withdrawn or replaced.</li>'
    + '</ul>'
    + '<p class="sign">© 2026 永远的兰兰 (Lanlan Eternal)</p>'
  ] },
  about: { title: ['关于 Emendleaf', 'About Emendleaf'], html: [
    '<p><b>Emendleaf</b>（emend 校订 + leaf 书页）是一个轻量辅助阅读器：排版够舒服，书架能一次导入整个文件夹、有封面、能改书名、能批量管理、能跨书搜划线和想法；点一句话就能划线、写想法，或让伴读解释、追问、查词；伴读还能按章预读，先告诉你这一章讲什么、有哪些生词典故；人物卡、关系图与脉络帮你随时看清“谁是谁”；也能就地把错字改掉；Windows 版还能在「朗读设置」里按需下载半内置的<b>声线包</b>（多角色朗读或单人好声线，24 kHz / 44 kHz / 16 kHz，四个包任选），并在人物卡上和书中人物对话。</p>'
    + '<h3>版本</h3><p>v0.17.0 预览 · 单文件 HTML（约 680 KB）· Windows 桌面版（约 61 MB）· 安卓 APK · 平时离线 · 中文 / English / 中英双语</p>'
    + '<h3>体积目标</h3><p>单文件 HTML、Windows 桌面版与安卓 APK 都尽量比同类商业阅读器小：不内置浏览器内核，不捆绑任何密钥；安装包<b>不含模型，也不含声线包</b>：离线伴读的运行组件（llama.cpp）和声线包的语音引擎（sherpa-onnx，约 28 MB）随 Windows 版一起提供，模型（三档：约 1.28 GB / 0.99 GB / 0.40 GB）与声线包（四个包合计约 692 MB，单个 96–309 MB，任选）都在软件里按需下载；只做阅读与辅助整理。</p>'
    + '<h3>这一版新增</h3><p>这一版加了两件事：<b>声线包朗读</b>与<b>和人物对话</b>。声线包是半内置的：Windows 版安装包里带上语音引擎（sherpa-onnx，约 28 MB），声线包不随安装包走，在底栏「▶ 朗读」旁的小齿轮「朗读设置」里按需下载（四个包任选，都能读中文和英文，24 kHz / 44 kHz / 16 kHz，合计约 692 MB：清朗 24 kHz 96.6 MB、高保真 24 kHz 309.0 MB、温润 44 kHz 164.5 MB、自然 16 kHz 122.0 MB；多路并发、可断点续传、校验 sha256；不下载也照常用系统语音朗读）。朗读语速、系统语音音色与声线包都收进了新的「朗读设置」弹窗（底栏 ▶ 朗读旁的小齿轮、更多 → 朗读设置、右键菜单 → 朗读设置…），不再藏在排版面板里。带多角色的包朗读时旁白用旁白声线，引号里的对白按说话人自动分配角色声线（同一本书里一个角色固定一种，最多 12 位；认错说话人时会分错，声线未必贴合角色，请以原文为准）。和人物对话在人物卡上点「和 TA 对话」：用已有的伴读接口或离线小模型，以人物口吻回你，对话按「书 + 人物」存本机（AI 扮演，可能偏离原文，可能有错误、遗漏或误读）。此前 0.16 已有更强档离线伴读 Qwen3.5-2B（约 1.28 GB，三档任选，8 路并发 + 断点续传 + sha256 校验）；0.15 有顶栏主题与语言、系统语音朗读、自由选区划线、沉浸阅读；0.14 的 Windows 半内置离线伴读（自带 llama.cpp 运行组件、软件内一键「下载并使用」）；0.13 的右键菜单、单键快捷键、解释人物、本机模型接口；以及更早的文件夹导入、离线小词典、自动阅读、中英双语、书架封面 / 批量 / 跨书搜索等。</p>'
    + '<h3>隐私口径</h3><p><b>平时不发起任何网络请求</b>：不注册、不登录、不统计、不收集、不传内容。只在你主动做这些事时才联网：点「检查更新」时读取一次版本清单（约 100 KB，只说「我要最新版号」，不传书、不带设备标识）；在 Windows 版点「下载并使用」时从 hf-mirror / Hugging Face 下载模型文件本身，或在「朗读设置」里点某个声线包的「下载」时从 GitHub 发布页或其镜像下载该声线包本身（96–309 MB），都不传书、不带设备标识；以及你自己在「AI 接口设置」里填了接口、又主动点了 AI 功能时——AI 改稿只发正在改的那一段；伴读预读只发那一章原文与上一章小结；解释、问词、追问只发那一句与问题；解释人物只发人物名、关系摘要与书中相关原句；和人物对话只发人物名、别名、关系摘要、书中相关原句与最近 14 条对话；用本机 127.0.0.1 模型（软件内离线伴读或 Ollama / LM Studio）时内容不出这台电脑。不发全书、不带设备标识。不配置、不点击就一个请求都没有；点下载由系统浏览器打开官方发布页。所有解析、人物分析、划线与修改都在本机完成；系统语音朗读在本机发声，声线包下到本机后也在本机合成；两者都不联网。人物与关系来自离线规则，伴读、解释与人物对话来自你自备的接口或本机模型，可能有错误、遗漏或误读；人物对话是 AI 扮演，可能偏离原文人物。</p>'
    + '<h3>许可与署名</h3><p><b>MIT License</b> · © 2026 永远的兰兰（Lanlan Eternal）· 永久免费</p>'
    + '<p class="muted">MIT 许可允许任何人免费使用、复制、修改、合并、发布、分发、再授权及销售本软件，<b>唯一的强制义务是保留版权声明与许可声明</b>：「© 2026 永远的兰兰（Lanlan Eternal）」署名与界面里的作者署名请勿移除或替换；软件按「现状」提供，不附带任何担保。完整 MIT 全文见「开源与许可」。</p>'
    + '<p class="sign">名字取“会校订的书页”。这一版先这样，功能和措辞都会继续改。</p>',
    '<p><b>Emendleaf</b> (emend + leaf) is a light reading companion: comfortable typesetting; a shelf that can import a whole folder at once, shows cover thumbnails, lets you edit titles, manage books in batches and search highlights and notes across books; tap a sentence to highlight it, add a note, or have the companion explain it, take a follow-up or gloss a word; the companion can also pre-read chapter by chapter (what happens, hard words and allusions); character cards, a relations map and chapter threads keep “who’s who” at hand; and you can fix typos right where you read. On the Windows build you can also switch reading aloud to a half-built-in set of character voices (a narrator plus per-speaker dialogue voices) and chat with a character from its card.</p>'
    + '<h3>Version</h3><p>v0.17.0 preview · single-file HTML (about 680 KB) · Windows desktop build (about 61 MB) · Android APK · offline by default · 中文 / English / bilingual</p>'
    + '<h3>Size goal</h3><p>The single-file HTML, the Windows desktop build and the Android APK all aim to stay smaller than comparable commercial readers: no bundled browser engine, no bundled key; the installer <b>carries no model and no voice pack</b> — the Windows build ships the offline companion runner (llama.cpp) and the voice engine (sherpa-onnx, about 28 MB), while models (three tiers: about 1.28 GB / 0.99 GB / 0.40 GB) and voice packs (four packs, about 692 MB in all, 96–309 MB each, pick any) are downloaded on demand inside the app. Just reading and study aids.</p>'
    + '<h3>New in this version</h3><p>Two additions this time: <b>reading aloud with voice packs</b> and <b>chatting with a character</b>. Voice packs are half-built-in: the Windows installer carries the voice engine (sherpa-onnx, about 28 MB), while packs themselves are downloaded on demand from <b>Read-aloud settings</b> (the gear next to “▶ Read” on the bottom bar; four packs to pick from — all reading Chinese and English — at 24 kHz / 44 kHz / 16 kHz, about 692 MB in all: Clear 24 kHz 96.6 MB, Hi-fi 24 kHz 309.0 MB, Warm 44 kHz 164.5 MB, Natural 16 kHz 122.0 MB; parallel streams, resumable, sha256-checked; skipping them keeps system-voice reading working). Speed, system voice and voice packs now live in the new Read-aloud settings popover (gear next to “▶ Read”, More → Read-aloud settings, right-click menu), no longer buried under Layout. With a multi-voice pack, narration uses the narrator voice and quoted dialogue gets a character voice per speaker automatically (one fixed voice per character within a book, up to 12; a misread speaker gets the wrong voice, and a voice may not suit the character — trust the text). Chatting with a character works from the “Chat with them” button on a character card: it uses the companion endpoint or local model you already set up and answers in the character’s voice; chats are stored on this device per book and character (AI role-play, may drift from the text and may be wrong, incomplete or misleading). Earlier, 0.16 added the stronger offline companion tier Qwen3.5-2B (about 1.28 GB; three tiers to pick from, 8 parallel streams + resume + sha256); 0.15 moved theme and language to the top bar, added system-voice reading, free selection highlighting and immersive mode; 0.14 brought the Windows half-built-in offline companion (llama.cpp runner inside the installer, one-click “Download &amp; use”); 0.13 brought the right-click menu, single-key shortcuts, explain character and the local-model entry; and still earlier: folder import, the offline mini dictionary, auto-read, bilingual interface, shelf covers / batch actions / cross-book search and more.</p>'
    + '<h3>Privacy</h3><p><b>No network requests are made by default</b>: no sign-up, no login, no analytics, no collection, nothing uploaded. Only things you do yourself go online: pressing “Check for updates” fetches the version list once (about 100 KB; it just asks for the latest version number — no book, no device identifier); pressing “Download &amp; use” in the Windows build fetches the model file itself from hf-mirror / Hugging Face, and pressing “Download” on a voice pack in Read-aloud settings fetches that pack archive itself from the GitHub release or its mirrors (96–309 MB) — neither sends your books or device identifiers; and if you enter your own endpoint in “AI settings” and press an AI feature yourself — AI rewrite sends the paragraph you are editing; a pre-read pack sends that chapter and the previous summary; explain / ask a word / follow-up send that sentence and your question; explaining a character sends the name, relation summary and related sentences from the book; chatting with a character sends the character’s name, aliases, relation notes, related sentences and the last 14 chat messages. With a local 127.0.0.1 model (the in-app offline companion, or Ollama / LM Studio) nothing leaves this computer. Never the whole book, no device identifiers. Configure nothing, press nothing — no request at all. Download opens the official release page in your system browser. Parsing, character analysis, highlights and edits all happen on this device; reading aloud with system voices happens here, and voice packs are synthesised here once downloaded — both offline. Characters and relations come from offline rules; companion, explanations and character chat come from your own endpoint or local model and may be wrong, incomplete or misleading; character chat is AI role-play and may drift from the character in the text.</p>'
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
  MODEL = null;
  FIND = []; GINFO = null; cur.frac = 0; STORY_CACHE = null; ST_WIN = null; PEOPLE_Q = ''; PEOPLE_ALL = false;
  var pr = loadProgress(id) || {ch: 0, page: 0, frac: 0};
  cur.ch = Math.max(0, Math.min(pr.ch || 0, Math.max(0, BOOK.chapters.length - 1)));
  cur.page = 0;
  closeModal(); closeDrops(); closeSide();
  try{ localStorage.setItem(LAST_KEY, id); }catch(e){}
  var sig = modelSig(BOOK), big = bookIsBig(BOOK);
  var cached = null;
  try{ cached = await auxGet('md:' + id); }catch(e){}
  var hits = !!(cached && cached.sig === sig && cached.model);
  if (hits) MODEL = hydrateModel(cached.model);
  else if (!big){ try{ MODEL = hydrateModel(analyzeBook(BOOK)); cacheModelSoon(); }catch(e){ MODEL = emptyModel(); } }
  else MODEL = emptyModel();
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
    case 'importDir': closeDrops(); var dIn0 = $('#dirFile'); if (dIn0) dIn0.click(); break;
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
      var sel = $('#mergeSel'); var dst = sel ? sel.value : '';
      if (dst && dst !== src) mergeCharacters(src, dst);
      break;
    }
    case 'centerGo': {
      var cid = el.getAttribute('data-cid');
      S.graphCenter = cid; GINFO = null; saveSettings();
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
      if (f && f.ev && f.ev[0]) jumpToQuote(f.ev[0].ch, f.ev[0].quote);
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
      S.graphCenter = cid2; saveSettings(); GINFO = null; renderGraph(); setGraphHint();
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
    default: break;
  }
}
function bindGlobal(){
  // delegated clicks
  document.addEventListener('click', function(e){
    var t = e.target;
    if (!t || !t.closest) return;
    var a = t.closest('[data-act]');
    if (a){ if (typeof ctxHide === 'function' && t.closest('#ctxMenu')) ctxHide(); handleAct(a.getAttribute('data-act'), a); return; }
    var stab = t.closest('.stab');
    if (stab){ SIDE_TAB = stab.getAttribute('data-stab'); renderPane(SIDE_TAB); return; }
    var gmode = t.closest('#gModeSeg button');
    if (gmode){ S.graphMode = gmode.getAttribute('data-gmode'); saveSettings(); renderGraph(); setGraphHint(); return; }
    var gn = t.closest('[data-gnode]');
    if (gn){ showGraphInfo('node', gn.getAttribute('data-gnode')); return; }
    var ge = t.closest('[data-gedge]');
    if (ge){ showGraphInfo('edge', parseInt(ge.getAttribute('data-gedge'), 10)); return; }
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
    if (t.id === 'optHL'){ S.highlight = !!t.checked; applySettings(); saveSettings(); if (BOOK) renderReader(true); }
    else if (t.id === 'gCo'){ S.coShow = !!t.checked; saveSettings(); renderGraph(); setGraphHint(); }
    else if (t.id === 'gCenter'){ S.graphCenter = t.value; saveSettings(); GINFO = null; renderGraph(); setGraphHint(); }
    else if (t.id === 'gLimit'){ GLIMIT = (t.value === 'top' ? null : t.value); GINFO = null; renderGraph(); setGraphHint(); }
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
    else if (t.id === 'shQ'){ SH.q = t.value; var sl0 = $('#shList'); if (sl0) sl0.innerHTML = shListHTML(); clearTimeout(shQTimer); shQTimer = setTimeout(function(){ shSearchMarks(); }, 180); }
    else if (t.id === 'ntQ'){ NTQ.q = t.value; ntRefreshBody(); }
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
    var inter = !!(t && t.closest && t.closest('.cname, .editbar, button, a, input, textarea, select, .editing'));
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
    if (partsArr.length >= 2) partsArr = partsArr.slice(1); // 去掉被选中的根文件夹本身
    var sub = partsArr.length >= 2 ? partsArr[0] : '';
    if (dirSkipPath(rel)){ skipped++; return; }
    if (!FOLDER_EXT_RE.test(f.name || '')){ skipped++; return; }
    jobs.push({f: f, sub: sub});
  });
  if (!jobs.length){ toast(T('这个文件夹里没有能读的书（TXT / EPUB / PDF / MOBI / AZW3 / DOCX / HTML）', 'No readable books in this folder (TXT / EPUB / PDF / MOBI / AZW3 / DOCX / HTML).'), 3200); return; }
  jobs.sort(function(a, b){ return (a.sub || '').localeCompare(b.sub || '');
  });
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
  if (good < 24) throw new Error(T('这个 PDF 没有读到文字层（可能是扫描版 / 图片型 PDF）；本软件不做 OCR，请先用 OCR 转成文字，或换 EPUB / TXT', 'No text layer found in this PDF (it may be a scanned or image-only PDF); this app does not OCR — convert it to text first, or use EPUB / TXT'));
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

var shQTimer = 0;

/* ================= 检查更新 / 升级（平时不联网，只在点按钮时读一次版本清单） =================
   版本清单：https://podcatcher962.github.io/versions.json（主）与 GitHub raw（备）；
   只读版本号、包名、大小、sha256 与下载地址，不带任何本机信息。
   下载交给系统浏览器：安卓壳里 location.href 由 WebViewClient 交给浏览器，
   Windows 壳里 window.open 由宿主改为系统默认浏览器；页面自己不下载、不覆盖安装。 */
var VER = '0.17.0';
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
    '<p>' + T('这是<b>可选</b>功能，默认关闭：不填接口、也不点任何 AI 按钮（「AI 改稿」、伴读预读、解释这句、问词、解释人物、追问），软件就不会发出任何 AI 请求；Windows 版下面还可以点一下把离线伴读模型下到本机（只有你点了才会下载）。', 'This is <b>optional</b> and off by default: unless you fill in an endpoint and press an AI button (AI rewrite, pre-read, explain, ask a word, explain character, follow-up), the app sends no AI requests at all; in the Windows build you can also download an offline companion model below (only when you press it).') + '</p>'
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
    + '<p class="muted ai-note">' + T('密钥只保存在这台设备的本地存储里：不进导出文件、不上传到别处，只在请求你填的接口时放在请求头里。公用电脑请不要保存。上面列出的云端接口都允许网页直接调用（跨域 CORS）；用本机 127.0.0.1 / localhost 模型时内容不出这台电脑，但本机服务也要允许跨域（Ollama 启动前设 OLLAMA_ORIGINS=*，LM Studio 在 Server 里打开 CORS）。', 'The key stays in this device’s local storage only: not in exports, not sent anywhere else — it only goes in the request header to the endpoint you entered. Do not save it on a shared computer. The cloud endpoints above allow browser calls (CORS); with a local 127.0.0.1 / localhost model nothing leaves this computer, but the local server must allow CORS too (set OLLAMA_ORIGINS=* before starting Ollama; turn on CORS in LM Studio’s Server tab).') + '</p>'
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
function modelSig(book){ return (book.chapters || []).length + ':' + totalChars(book) + ':' + JSON.stringify(book.manual || {}) + ':' + JSON.stringify(book.ignore || []); }
function cacheModelSoon(){
  if (MODEL_CACHE_T) clearTimeout(MODEL_CACHE_T);
  MODEL_CACHE_T = setTimeout(function(){ MODEL_CACHE_T = 0; cacheModelNow(); }, 350);
}
function cacheModelNow(){
  if (!BOOK || !MODEL) return;
  var bid = BOOK.id, sig = modelSig(BOOK);
  var m; try{ m = plainModel(MODEL); }catch(e){ return; }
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
    MODEL = hydrateModel(m); STORY_CACHE = null; GINFO = null;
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
    + '<div class="btn-row" style="margin-top:12px"><button class="btn primary" data-act="importFromShelf">' + T('导入文件（可多选）', 'Import files (multi-select)') + '</button><button class="btn" data-act="importDir" title="' + escAttr(T('递归导入子文件夹里的书；每个一级子文件夹自动建成同名书架', 'Recursively imports subfolders; each top-level subfolder becomes a shelf of the same name')) + '">' + T('导入文件夹', 'Import folder') + '</button><button class="btn" data-act="addDemo">' + T('添加示例书《雾川夜航》', 'Add the sample book') + '</button></div>'
    + '<p class="muted" style="margin-top:12px">' + T('书架保存在本机（IndexedDB）；「自定义书架」只是分类标签，一本书可放进多个书架，删书架或清空书架都不会删书。也可以点「导入文件夹」，或把文件夹直接拖进窗口：每个一级子文件夹会建成一个同名书架，更深的子文件夹里的书归到那个一级书架；ZIP 书箱里的书留在「全部」。换设备或清缓存前请先导出需要的书。', 'The shelf is stored on this device (IndexedDB). Custom shelves are just labels — a book can be on several, and clearing or deleting a shelf never deletes a book. Use “Import folder” or drag a folder into the window: each top-level subfolder becomes a shelf of the same name and books in deeper subfolders join that shelf; books inside ZIP archives stay in “All”. Export the books you need before switching devices or clearing site data.') + '</p>'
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
  if (!MODEL || !MODEL.chars.length){
    box.innerHTML = '<div class="empty">' + T('还没识别到人物。<br>离线规则依据「对话 / 动作提示词前的姓名」、关系句与常见姓氏统计；篇幅太短或人名太少时可能为空。导入更多章节后再看。',
      'No characters recognised yet.<br>The offline rule looks at names before speech / action cues, relation sentences and common surnames; very short texts or very few names may yield nothing. Import more chapters and check again.') + '</div>' + peopleIgnHTML();
    return;
  }
  box.innerHTML = '<p class="pane-note">' + T('共识别出 <b>{1}</b> 个人物（离线规则，可能出现误识；可在人物卡里合并误拆的人，或把不是人名的词忽略掉）。数字为全书出现次数（含别名）。',
      '<b>{1}</b> character(s) recognised (offline rule, may misread; merge split ones in their card, or ignore words that are not names). The number counts mentions across the book, aliases included.', MODEL.chars.length) + '</p>'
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
    return '<button class="p-item" data-act="charPop" data-cid="' + escAttr(c.id) + '"><span class="p-ava">' + escHtml(c.name.charAt(0)) + '</span><span class="p-main"><span class="p-name">' + escHtml(c.name) + '</span><span class="p-sub">' + escHtml(alias) + (fc ? T(' · 首见 {1}', ' · first in {1}', escHtml(fc)) : '') + '</span></span><span class="p-cnt">' + T('{1} 次', '×{1}', c.count) + '</span></button>';
  }).join('');
  var foot = '';
  if (list.length > PEOPLE_LIMIT){
    foot = '<div class="btn-row">' + (PEOPLE_ALL
      ? '<button class="btn small" data-act="pplLess">' + T('收起，只看前 {1} 位', 'Show top {1} only', PEOPLE_LIMIT) + '</button>'
      : '<button class="btn small" data-act="pplMore">' + T('显示全部 {1} 位', 'Show all {1}', list.length) + '</button>') + '</div>';
  }
  var stat = T('共 {1} 人{2}，当前列出 {3} 位', '{1} character(s){2}, showing {3}', all.length, q ? T('，匹配「{1}」', ' matching “{1}”', trunc(PEOPLE_Q.trim(), 12)) : '', shown.length);
  box.innerHTML = '<p class="pane-note" style="margin-bottom:6px">' + stat + '</p><div class="p-list">' + (rows || '<div class="empty" style="padding:10px">' + T('没有匹配的人物', 'No matching character') + '</div>') + '</div>' + foot
    + '<div class="divider"></div><p class="pane-note" style="margin:0">' + T('想看谁和谁有什么牵连？到「关系」里看关系图，每条线都能点回原文句子。', 'Want to see who is tied to whom? Open “Relations” for the map — every line links back to the sentence it came from.') + '</p>';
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
  var filtered = !!(NTQ.q.trim() || NTQ.col !== 'all' || NTQ.only);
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
  return '<p class="pane-note">' + T('共 {1} 条划线、{2} 条想法{3}；全部存在本机。点「跳转」回到原文那一句。', '{1} highlight(s), {2} note(s){3}; all stored on this device. Tap “Jump” to go back to the sentence.', MARKS.length, nNote, nTag ? T('、{1} 条带标签', ', {1} tagged', nTag) : '') + '</p>'
    + '<div class="nt-tools">'
    + '<div class="field-row nt-search"><input type="search" id="ntQ" value="' + escAttr(NTQ.q) + '" placeholder="' + escAttr(T('搜划线、想法或标签', 'Search quotes, notes or tags')) + '"></div>'
    + '<div class="nt-filters">' + colBtns + '<button class="nt-f' + (NTQ.only ? ' on' : '') + '" data-act="ntOnly">' + T('只有想法或标签', 'With notes or tags') + '</button></div>'
    + '<div class="btn-row"><button class="btn small" data-act="expNotes">' + T('导出 Markdown', 'Export Markdown') + '</button></div>'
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
    L.push('> Exported by Emendleaf 0.17. Highlights and notes are yours. Companion packs are AI-generated and may be wrong, incomplete or misleading; trust the text itself.', '');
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
    L.push('', '---', '© 永远的兰兰 (Lanlan Eternal)');
    return L.join('\n');
  }
  L.push('# 《' + book.title + '》划线笔记与伴读', '');
  L.push('> 由 Emendleaf 0.17 导出。划线与想法是你自己的记录；伴读部分由 AI 预读生成，可能有错误、遗漏或误读，请以原文为准。', '');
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
  downloadText(safeName(BOOK.title) + T('-划线笔记与伴读.md', '-notes-and-companion.md'), buildNotesMd(BOOK, MARKS, packs, BMARKS), 'text/markdown;charset=utf-8');
  toast(T('已导出划线笔记与伴读 Markdown（{1} 条划线、{2} 章伴读）', 'Exported notes and companion as Markdown ({1} highlight(s), {2} pre-read chapter(s))', MARKS.length, packs.length));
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
    var opt = { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) };
    if (AI.key) opt.headers['Authorization'] = 'Bearer ' + AI.key;
    var ctl = null, to = null, done = false;
    var TIMEOUT = opts.timeout || 90000;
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
  h += ctxIt('ctxFindWord', T('书内查找', 'Find in book'), ' data-w="' + escAttr(trunc(stxt, 40)) + '"', '⌕', 'F');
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
var LX = { inited: false, managed: false, info: null, ready: false, running: '', url: '', model: '', active: 'main',
           dl: null, dlKey: '', startingKey: '', waiters: [], lastErr: '' };
function lxBridge(){
  try{ return !!(window.chrome && window.chrome.webview && window.chrome.webview.postMessage && window.chrome.webview.addEventListener); }catch(e){ return false; }
}
function lxSend(act, extra){
  if (!lxBridge()) return false;
  var o = { el: 'llama', act: act };
  if (extra) for (var k in extra) o[k] = extra[k];
  try{ window.chrome.webview.postMessage(JSON.stringify(o)); return true; }catch(e){ return false; }
}
function lxInit(){
  if (LX.inited) return;
  LX.inited = true;
  try{ LX.managed = (localStorage.getItem('EL_LLAMA_MANAGED') === '1'); }catch(e){ LX.managed = false; }
  if (!lxBridge()) return;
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
  if (!lxBridge()) return;
  lxInit();
  try{ lxSend('status'); }catch(e){}
  if (LX.managed) lxSend('use', {});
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
    h += '<div class="lx-ok">' + T('已就绪：接口 <code>{1}</code> · 模型 <code>{2}</code> · 不填 key，内容不出这台电脑。', 'Ready: endpoint <code>{1}</code> · model <code>{2}</code> · no key, nothing leaves this computer.', escHtml(LX.url), escHtml(LX.model)) + '</div>';
  }
  return h;
}
function lxRefreshUI(){
  var box = document.getElementById('lxInner');
  if (box) box.innerHTML = lxInnerHTML();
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
    return '<p class="muted" style="margin:6px 0 8px">' + T('想更省事？Windows 桌面版（EXE）可以在软件里一键下载离线伴读模型，不用另装 Ollama；网页版与安卓版请用下面的方式。', 'Want it easier? The Windows desktop build (EXE) can download an offline companion model inside the app — no Ollama needed; on the web and Android builds use the way below.') + '</p>';
  }
  return '<div class="ai-local lx-box" id="lxBox">'
    + '<div class="ai-free-h">' + T('离线伴读 · 在软件里一键下载（Windows 版）', 'Offline companion · one-click download in the app (Windows build)') + '</div>'
    + '<p class="ai-free-lead">' + T('安装包<b>不含模型</b>；Windows 版自带运行组件（llama.cpp）。点「下载并使用」把模型下到这台电脑（从 hf-mirror 下载，三档约 1.28 GB / 0.99 GB / 0.40 GB，选一档即可），不用另装 Ollama、不填 key；下完会自动启动并接好，书里的内容只在本机 127.0.0.1 处理，不出这台电脑。', 'The installer <b>does not include the model</b>; the Windows build ships the runner (llama.cpp). Press “Download &amp; use” to fetch a model to this computer (from hf-mirror; three tiers, about 1.28 GB / 0.99 GB / 0.40 GB — pick one) — no Ollama, no key. It starts and connects itself, and book text is processed on 127.0.0.1 only, never leaving this computer.') + '</p>'
    + '<div id="lxInner">' + lxInnerHTML() + '</div>'
    + '<p class="muted ai-free-foot">' + T('模型只下一次，保存在本机 Emendleaf 数据目录的 models 文件夹；不需要时可直接删掉该文件。小模型输出可能有错误、遗漏或误读，请以原文为准；许可以各自模型仓库为准。', 'The model downloads once and stays in the models folder of Emendleaf’s data directory; delete that file to reclaim the space. Small-model output may be wrong, incomplete or misleading — trust the text itself. Licences follow each model repo.') + '</p>'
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
    + '<p class="ai-free-lead">' + T('也可以自己装 <b>Ollama</b> 或 <b>LM Studio</b> 并下载下面任一模型；这里只负责连上它。本机地址不需要密钥，书里的内容不出这台电脑。', 'You can also install <b>Ollama</b> or <b>LM Studio</b> yourself and download one of the models below; this page only connects to it. A local address needs no key, and your book text never leaves this computer.') + '</p>'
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

window.EL = {
  VERSION: '0.17.0',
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
  roleOpen: roleOpen, roleSend: roleSend, roleClear: roleClear, roleCharOf: roleCharOf, roleSysPrompt: roleSysPrompt, roleModal: roleModal, rcState: function(){ return RC; }
};

try{ ctxInit(); }catch(e){}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
})();
