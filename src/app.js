/*!
 * Emendleaf 0.11.0 — a light reading companion (single-file HTML, bilingual zh / en)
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
function T(zh, en, a, b, c, d){
  var s = (LANG === 'en' ? en : ((BILINGUAL && zh !== en) ? (zh + ' ｜ ' + en) : zh));
  if (arguments.length > 2){
    if (a !== undefined) s = s.split('{1}').join(String(a));
    if (b !== undefined) s = s.split('{2}').join(String(b));
    if (c !== undefined) s = s.split('{3}').join(String(c));
    if (d !== undefined) s = s.split('{4}').join(String(d));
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
  '使用说明':'User guide','常见问题':'FAQ','免责声明':'Disclaimer','开源与许可':'Open source & licence','关于 Emendleaf':'About Emendleaf','v0.11 预览':'v0.11 preview',
  '导出故事脉络 Markdown':'Export story outline (MD)','分章脉络':'chapter threads',
  '导出本书 TXT':'Export this book as TXT','按当前文字':'current text',
  '导出 EPUB':'Export EPUB','修订版 · TXT 也能导':'revised · TXT too','双语':'Bilingual',
  '翻页动画':'Page turn','滑动':'Slide','淡入淡出':'Fade','无动画':'None',
  '自动阅读':'Auto-read','自动':'Auto','暂停':'Pause','慢一点':'Slower','快一点':'Faster','浅色':'Light','深色':'Dark',
  '导出人物关系 Markdown':'Export character map (MD)','人物+关系':'people + relations',
  '导出划线笔记与伴读 Markdown':'Export highlights &amp; companion (MD)','笔记+伴读':'notes + companion',
  'AI 接口设置':'AI settings','可选 · 自备接口':'optional · bring your own',
  '下载原始备份':'Download original backup','导入时的文本':'text as imported'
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
  try{ syncAutoUI(); syncHomeUI(); }catch(e){}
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
var DEF = { theme:'paper', font:'serif', size:19, lh:1.85, ps:0.5, width:'720', mode:'paged', anim:'slide', cols:1, autoSpeed:4, highlight:true, coShow:true, graphMode:'force', graphCenter:'', lang:'zh' };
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
  syncTypeUI();
  try{ syncHomeUI(); syncAutoUI(); }catch(e){}
}
function syncTypeUI(){
  $$('#typePop .seg').forEach(function(seg){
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
  $$('#themeBtns button').forEach(function(b){ b.classList.toggle('on', b.getAttribute('data-theme') === S.theme); });
  var sz = $('#szVal'); if (sz) sz.textContent = String(S.size);
  var hl = $('#optHL'); if (hl) hl.checked = !!S.highlight;
}

/* ================= touch / tap to turn ================= */
var COARSE = false;
try{ COARSE = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches); }catch(e){}
var TOUCH_MODE = COARSE, TAP_TIMER = null;
function cancelTapTurn(){ if (TAP_TIMER){ clearTimeout(TAP_TIMER); TAP_TIMER = null; } }
function dropsOpen(){ var a = $('#typePop'), b = $('#menuPop'); return (!!(a && !a.classList.contains('hidden')) || !!(b && !b.classList.contains('hidden'))); }
function popShown(){ var p = $('#pop'); return !!(p && !p.classList.contains('hidden')); }
function clearNameOn(){ $$('#reader .cname.on').forEach(function(x){ x.classList.remove('on'); }); }
function readerZone(clientX, clientY){
  var box = $('#reader'); if (!box) return 0;
  var r = box.getBoundingClientRect();
  if (clientY < r.top || clientY > r.bottom || clientX < r.left || clientX > r.right) return 0;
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
var ZIP_BOX_IN = /\.(txt|text|md|epub)$/i;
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
   PK 开头再分 EPUB（有 META-INF/container.xml）与普通 ZIP；RAR / 7Z / PDF 认出来，导入时说明读不了。 */
function sniffKind(u8){
  if (!u8 || !u8.length) return '';
  if (u8.length >= 4 && u8[0] === 0x50 && u8[1] === 0x4B){
    var ents;
    try{ ents = zipEntries(u8); }catch(e){ return ''; }
    for (var i = 0; i < ents.length; i++){ if (/^META-INF\/container\.xml$/i.test(ents[i].name)) return 'epub'; }
    return 'zip';
  }
  if (u8.length >= 7 && u8[0] === 0x52 && u8[1] === 0x61 && u8[2] === 0x72 && u8[3] === 0x21 && u8[4] === 0x1A && u8[5] === 0x07) return 'rar';
  if (u8.length >= 6 && u8[0] === 0x37 && u8[1] === 0x7A && u8[2] === 0xBC && u8[3] === 0xAF && u8[4] === 0x27 && u8[5] === 0x1C) return '7z';
  if (u8.length >= 4 && u8[0] === 0x25 && u8[1] === 0x50 && u8[2] === 0x44 && u8[3] === 0x46) return 'pdf';
  if (looksLikeText(u8)) return 'txt';
  return '';
}
function kindOfName(low){
  if (low.slice(-5) === '.epub') return 'epub';
  if (low.slice(-4) === '.zip') return 'zip';
  if (low.slice(-4) === '.rar') return 'rar';
  if (low.slice(-3) === '.7z') return '7z';
  if (low.slice(-4) === '.pdf') return 'pdf';
  if (low.slice(-4) === '.txt' || low.slice(-5) === '.text' || low.slice(-3) === '.md') return 'txt';
  return '';
}
function importableKind(nameLow, u8){
  var sk = sniffKind(u8);
  if (sk === 'epub' || sk === 'zip' || sk === 'rar' || sk === '7z' || sk === 'pdf') return sk;
  var nk = kindOfName(nameLow);
  if (nk === 'epub' || nk === 'zip' || nk === 'rar' || nk === '7z' || nk === 'pdf') return nk;
  if (sk === 'txt') return 'txt';
  if (nk === 'txt' && (!u8 || !u8.length)) return 'txt';
  return '';
}
async function bookFromKind(name, u8, kind){
  if (kind === 'epub'){
    var ep = await parseEpub(u8, name);
    return makeBook(ep.title, ep.author, 'epub', ep.chapters);
  }
  if (kind === 'txt'){
    var txt = decodeText(u8);
    var title = name.replace(/\.[^.]+$/, '') || T('未命名', 'Untitled');
    return makeBook(title, '', 'txt', splitChapters(txt, title));
  }
  if (kind === 'rar') throw new Error(T('RAR 压缩包暂不支持，请先解压，再导入里面的书', 'RAR archives are not supported yet — unpack it first, then import the books inside'));
  if (kind === '7z') throw new Error(T('7Z 压缩包暂不支持，请先解压，再导入里面的书', '7z archives are not supported yet — unpack it first, then import the books inside'));
  if (kind === 'pdf') throw new Error(T('PDF 暂不支持（这个阅读器只管 TXT、EPUB 和 ZIP 压缩包）', 'PDF is not supported (this reader handles TXT, EPUB and ZIP archives only)'));
  if (kind === 'zip') throw new Error(T('嵌套的 ZIP 压缩包请先解压，再导入里面的书', 'For a ZIP inside a ZIP, unpack it first and import the books inside'));
  throw new Error(T('暂不支持这种格式（支持 TXT、MD、EPUB 和 ZIP 压缩包）', 'unsupported format (TXT, MD, EPUB and ZIP archives are supported)'));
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
  var title = metaTitle || fname.replace(/\.epub$/i, '') || T('未命名', 'Untitled');
  return {title: title, author: metaAuthor, chapters: chapters};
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
    + '<h1>' + T('一本会帮你看清“谁是谁”的轻量阅读器', 'A light reader that helps you keep track of who’s who') + '</h1>'
    + '<p>' + T('导入 <b>TXT</b>、<b>EPUB</b> 或 <b>ZIP</b> 压缩包（解开逐本导入），舒适地读。正文里的人名自动标出；<b>点一句话</b>可划四色线、写想法、加书签，或让<b>伴读</b>解释这一句、追问、查词；「伴读」还能按章预读，先告诉你这一章讲什么、有哪些生词与典故；内置离线小词典，另有自定义书架、人物 / 关系 / 脉络、就地改字与查找替换。',
        'Import a <b>TXT</b>, <b>EPUB</b> or a <b>ZIP</b> archive (unpacked book by book) and read comfortably. Names are marked automatically; <b>tap a sentence</b> to highlight it in four colours, add a note, bookmark it, or ask the <b>companion</b> to explain it, take a follow-up or gloss a word. The companion can also pre-read chapter by chapter (what happens, hard words and allusions), and there is an offline mini dictionary, custom shelves, people / relations / story threads, in-place editing and find &amp; replace.') + '</p>'
    + '<div class="w-btns"><button class="btn primary" data-act="import">' + T('导入一本书', 'Import a book') + '</button><button class="btn" data-act="addDemoOpen">' + T('打开示例书《雾川夜航》', 'Open the sample book') + '</button><button class="btn" data-act="shelf">' + T('书架', 'Shelf') + '</button></div>'
    + '<div class="w-toggles">'
    + '<div class="w-tg"><span class="w-tg-lab">' + T('主题', 'Theme') + '</span><div class="seg" data-home="theme"><button data-act="homeTheme" data-val="light">' + T('浅色', 'Light') + '</button><button data-act="homeTheme" data-val="dark">' + T('深色', 'Dark') + '</button></div></div>'
    + '<div class="w-tg"><span class="w-tg-lab">' + T('阅读模式', 'Reading mode') + '</span><div class="seg" data-home="mode"><button data-act="homeMode" data-val="scroll">' + T('滚动', 'Scroll') + '</button><button data-act="homeMode" data-val="paged">' + T('翻页', 'Pages') + '</button></div></div>'
    + '<div class="w-tg"><span class="w-tg-lab">' + T('语言', 'Language') + '</span><div class="seg" data-home="lang"><button data-act="homeLang" data-val="zh">中文</button><button data-act="homeLang" data-val="en">English</button><button data-act="homeLang" data-val="both">' + T('双语', 'Bilingual') + '</button></div></div>'
    + '</div>'
    + '<p class="w-note">' + T('更多排版（字体、字号、行距、翻页动画、自动阅读速度、8 套配色）在打开书后的「排版」里。', 'More layout options (typeface, size, line height, page-turn animation, auto-read speed, 8 colour schemes) are under “Layout” once a book is open.') + '</p>'
    + '<p class="w-note">' + T('v0.11 预览 · 平时离线：不注册、不收集、不上传 · 只有点「检查更新」，或你配置接口后点 AI 功能（AI 改稿 / 伴读预读 / 解释 / 问词 / 追问）时才联网，且只发该段、该章或该句', 'v0.11 preview · offline by default: no sign-up, no tracking, nothing uploaded · online only when you press “Check for updates”, or an AI feature (rewrite / companion pre-read / explain / ask a word / follow-up) after you configure an endpoint — and only that paragraph, chapter or sentence is sent') + '</p>'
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
  var html = '<h1 class="ch-title">' + escHtml(ch.title) + '</h1>';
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
  if (p < 0) p = 0; if (p > cur.pages - 1) p = cur.pages - 1;
  if (p === cur.page) return;
  hidePop(); clearNameOn();
  cur.page = p; applyPage(false); updateBar(); saveProgressSoon();
}
function nextPg(){
  if (!BOOK) return;
  if (AUTO.on && !AUTO.step) autoStop();
  if (S.mode !== 'paged'){ nextCh(); return; }
  if (cur.page < cur.pages - 1) goPage(cur.page + 1);
  else if (cur.ch < BOOK.chapters.length - 1) goChapter(cur.ch + 1);
  else toast(T('已经是最后一页了', 'Already on the last page.'));
}
function prevPg(){
  if (!BOOK) return;
  if (AUTO.on && !AUTO.step) autoStop();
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
  if (i < 0 || i >= BOOK.chapters.length){ return; }
  cancelTapTurn(); cancelEditSilent();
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
  el.textContent = qt(BOOK.title) + (BOOK.modified ? T(' · 已修改', ' · edited') : '');
  document.title = (LANG === 'en' ? (BOOK.title + ' · ') : ('《' + BOOK.title + '》 · ')) + 'Emendleaf';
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
    return '<button class="toc-item' + (i === cur.ch ? ' on' : '') + '" data-act="goCh" data-i="' + i + '"><span class="toc-num">' + (i + 1) + '</span><span>' + escHtml(ch.title) + '</span></button>';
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
    + '<div class="pop-row"><button class="btn small" data-act="centerGo" data-cid="' + escAttr(id) + '">' + T('关系图居中', 'Center in map') + '</button><button class="btn small" data-act="findGo" data-cid="' + escAttr(id) + '">' + T('查找此人', 'Find this name') + '</button><button class="btn small" data-act="ignoreName" data-cid="' + escAttr(id) + '">' + T('不是人名（忽略）', 'Not a name (ignore)') + '</button></div>'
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
  hidePop(); closeDrops();
}
function closeModal(){ var mask = $('#modalMask'); if (!mask) return; mask.classList.add('hidden'); mask.innerHTML = ''; MODAL_CB = null; aiAbortIfBusy(); }
function openConfirm(title, msg, okLabel, cb){
  MODAL_CB = cb;
  openModal(title, '<p>' + msg + '</p><div class="modal-foot"><button class="btn" data-act="closeModal">' + T('取消', 'Cancel') + '</button><button class="btn primary" data-act="confirmOK">' + escHtml(okLabel || T('确认', 'Confirm')) + '</button></div>', {small: true});
}
var MIT_LIC_TXT = 'MIT License\n\nCopyright (c) 2026 Lanlan Eternal\n\nPermission is hereby granted, free of charge, to any person obtaining a copy\nof this software and associated documentation files (the "Software"), to deal\nin the Software without restriction, including without limitation the rights\nto use, copy, modify, merge, publish, distribute, sublicense, and/or sell\ncopies of the Software, and to permit persons to whom the Software is\nfurnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all\ncopies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\nIMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\nFITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\nAUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\nLIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\nOUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE\nSOFTWARE.';
var DOCS = {
  help: { title: ['使用说明', 'User guide'], html: [
    '<p class="muted">Emendleaf 0.11 · 轻量辅助阅读器 · 单文件 HTML / Windows 桌面版 / 安卓 APK</p>'
    + '<h3>三步上手</h3><ol>'
    + '<li><b>导入</b>：点顶栏「导入」选 TXT、EPUB 或 ZIP 压缩包（ZIP 会解开逐本导入；也可以把文件直接拖进窗口）；已有的书在「书架」里，可以新建自己的书架分类、改名、清空或删除书架（只动分类，不删书）。</li>'
    + '<li><b>阅读</b>：默认翻页——<b>点屏幕左侧上一页、右侧下一页</b>（手机也可左右滑动；底栏按钮与 <span class="kbd">←</span> <span class="kbd">→</span>、<span class="kbd">PageUp</span> <span class="kbd">PageDown</span>、空格同样能翻）；<b>点屏幕正中（或滚动模式下直接点句子）</b>会选中这一句，弹出句读卡。「排版」里可改滚动/翻页、翻页动画（滑动 / 淡入淡出 / 无动画）、单双栏、字号、行距、段距、字体、主题、纸张宽度、界面语言（中文 / English / 中英双语）和自动阅读速度；底栏 ☆ 给当前页加书签、▶ 开始 / 暂停自动阅读，「目录」面板顶部列出书签，句读卡里也能给选中的句子加书签。</li>'
    + '<li><b>辅助阅读</b>：正文人名自动标出，点名字弹人物卡；顶栏「人物」可搜索、可忽略不是人名的词，「关系」是关系图（默认只画前 30 位核心人物，可切换「只看有关系的 / 全部人物」），「脉络」按章列出出场人物、关系线索与关键句（离线规则摘录），「伴读」见下。</li>'
    + '</ol>'
    + '<h3>划线 · 想法 · 句读卡</h3><ul>'
    + '<li>点一句话弹出底部<b>句读卡</b>：四色圆形按钮划黄 / 绿 / 蓝 / 粉线；「写想法」记笔记（可加伏笔 / 人物 / 疑问 / 好句 / 背景标签，弹窗里也能改色）；「取消划线」「复制」「☆ 加书签」；有疑问点「✦ 解释这句」「问词」「追问」。</li>'
    + '<li>划线和想法只存在本机，随书保存；在「伴读」面板下半部分或「导出」里可看全部划线笔记（可按颜色筛选、只看有想法、按文字 / 标签搜索，还能直接「改想法」），并导出 Markdown（连同伴读预读、书签一起）。</li>'
    + '<li>改字后，对不上原文的划线会自动移除并提示。</li>'
    + '</ul>'
    + '<h3>伴读预读（可选 · 自备接口）</h3><ul>'
    + '<li>在「更多 → AI 接口设置」填一个 OpenAI 兼容接口和密钥，只存在这台设备上。<b>没有 key？设置里有免费引导</b>：智谱 GLM-4-Flash（长期免费、中文好）、硅基流动免费模型，注册就能领，不用充值；也可用 DeepSeek、通义千问、Kimi 等按量付费接口或本机 Ollama / LM Studio。</li>'
    + '<li>打开「伴读」面板：「预读本章」「预读后 5 章」或「整本预读」。每一章只发<b>当前章原文</b>和<b>上一章小结</b>，不发全书、不带设备标识。预读包有导读、生词与典故（词条在正文里有下划点，点开看解释）、旁注、小结；目录里带 ✦ 的是已预读的章。</li>'
    + '<li>读的时候点句子，可让伴读<b>解释这句</b>（只发这一句与前后一点上下文）、<b>问词</b>、<b>追问</b>；解释结果会缓存在本机。</li>'
    + '<li>伴读内容由 AI 生成，<b>可能有错误、遗漏或误读</b>，只是提示，请以原文与可靠资料为准；费用按你选的接口计。预读可随时暂停、清空本书伴读。</li>'
    + '<li><b>离线小词典</b>：内置约 170 条常见官职、地名、称谓与典故的解释，不联网；句读卡里会出现「词典」词条按钮。</li>'
    + '</ul>'
    + '<h3>改错字与修订</h3><ul>'
    + '<li>正文里<b>双击任意一段</b>（手机 / 触屏上<b>长按段落约半秒</b>）即可就地改字（只改文字），点「保存修改」；Esc 取消。</li>'
    + '<li>「修改」面板：查找替换、人名全书统一、下载原始备份、一键还原原始文本。</li>'
    + '<li><b>AI 改稿</b>：改字时点「✦ AI 改稿」，只把<b>正在改的这一段</b>发给接口，给出建议后你看过再采纳。</li>'
    + '<li>「更多」里可导出 TXT、EPUB（修订版；TXT 书也能导出为 EPUB）、人物关系 Markdown、故事脉络 Markdown、划线笔记与伴读 Markdown、原始备份。</li>'
    + '</ul>'
    + '<h3>鼠标与快捷键</h3><ul>'
    + '<li>翻页模式：点阅读区左侧上一页、右侧下一页，正中选句；<span class="kbd">←</span> <span class="kbd">→</span> <span class="kbd">↑</span> <span class="kbd">↓</span> <span class="kbd">PageUp</span> <span class="kbd">PageDown</span> <span class="kbd">空格</span> 翻页；滚动模式：<span class="kbd">←</span> <span class="kbd">→</span> 切换上下章，点句子打开句读卡。</li>'
    + '<li>Esc：关闭弹窗 / 人物卡 / 句读卡 / 侧栏，取消正在进行的就地编辑。</li>'
    + '</ul>'
    + '<h3>数据与隐私</h3>'
    + '<p>所有文字、解析、分析、划线与修改都在本机完成。<b>平时不发起任何网络请求</b>：不注册、不登录、不统计、不收集。只在你主动做这些事时才联网：一是在「更多 → 关于 Emendleaf」里点「检查更新」，读取一次版本清单（约 100 KB，不传书、不带设备标识）；二是你自己在「AI 接口设置」里填了接口，并主动点 AI 功能——AI 改稿只发<b>正在改的那一段</b>；伴读预读只发<b>那一段/那一章原文与上一章小结</b>；解释、问词、追问只发<b>那一句与问题</b>。不发全书、不发其它段落、不带设备标识。不配置、不点击就一个请求都没有；点「下载」由系统浏览器打开官方发布页。数据存本机 IndexedDB / localStorage，AI 密钥单独存在本机 localStorage 里、不进导出文件；换浏览器、换设备或清缓存前请先导出需要的书或备份。</p>'
    + '<p class="sign">© 永远的兰兰（Lanlan Eternal）</p>',
    '<p class="muted">Emendleaf 0.11 · a light reading companion · single-file HTML / Windows desktop build / Android APK</p>'
    + '<h3>Three steps</h3><ol>'
    + '<li><b>Import</b>: click “Import” on the top bar and choose a TXT, EPUB or ZIP archive (ZIP archives are unpacked book by book; you can also drag a file into the window). Books already here are in “Shelf”, where you can create your own shelves, rename, clear or delete them (labels only — no book is deleted).</li>'
    + '<li><b>Read</b>: page-turning is the default — <b>tap the left side for the previous page, the right side for the next</b> (swiping left / right works on a phone; the bottom buttons and <span class="kbd">←</span> <span class="kbd">→</span>, <span class="kbd">PageUp</span> <span class="kbd">PageDown</span>, Space work too); <b>tap the middle of the screen</b> (or just tap a sentence in scroll mode) to pick that sentence and open the sentence card. “Layout” holds scroll/paged, page-turn animation (slide / fade / none), columns, font size, line height, paragraph gap, typeface, theme, page width, language (中文 / English / bilingual) and auto-read speed; the ☆ button on the bottom bar bookmarks the current page and ▶ starts / pauses auto-read; the “Contents” panel lists your bookmarks, and the sentence card can bookmark the chosen sentence.</li>'
    + '<li><b>Reading aids</b>: names are marked automatically — click one for its character card. “People” can be searched and non-name words ignored; “Relations” draws the map (top 30 core characters by default; switch to “with relations / all”); “Story” outlines each chapter by offline rules; “Companion” is described below.</li>'
    + '</ol>'
    + '<h3>Highlights · notes · sentence card</h3><ul>'
    + '<li>Tap a sentence and a <b>sentence card</b> rises from the bottom: four colour dots (yellow / green / blue / pink), “Add note” (with quick tags: foreshadow / character / question / quote / context; the dialog also recolours), “Remove”, “Copy”, “Bookmark”, and the companion buttons “✦ Explain this sentence”, “Ask a word”, “Follow-up”.</li>'
    + '<li>Highlights and notes stay on this device with the book; the lower half of the “Companion” panel lists them all (filter by colour, notes only, or search text / tags; “Edit” reopens the note) and exports them as Markdown (together with the pre-read packs and bookmarks).</li>'
    + '<li>After a paragraph is edited, highlights that no longer match the text are removed with a notice.</li>'
    + '</ul>'
    + '<h3>Companion pre-read (optional · bring your own endpoint)</h3><ul>'
    + '<li>In “More → AI settings” enter an OpenAI-compatible endpoint and key. They stay on this device. <b>No key? The settings walk you through free ones</b>: Zhipu GLM-4-Flash (free for good, good at Chinese) and SiliconFlow\'s free model — sign up and copy a key, no top-up; or use pay-as-you-go DeepSeek / Qwen / Kimi, or a local Ollama / LM Studio.</li>'
    + '<li>Open the “Companion” panel: “Pre-read this chapter”, “Next 5 chapters” or “Whole book”. Each call sends only <b>that chapter’s text</b> and the <b>previous chapter’s summary</b> — never the whole book, no device identifiers. A pack has a guide, terms and allusions (dotted in the text; tap for a gloss), margin notes and a summary; a ✦ in the contents marks pre-read chapters.</li>'
    + '<li>While reading, tap a sentence to have the companion <b>explain</b> it (only that sentence and a little context), gloss a <b>word</b> or take a <b>follow-up</b>; explanations are cached on this device.</li>'
    + '<li>Companion output is AI-generated and <b>may be wrong, incomplete or misleading</b> — hints only; trust the text and reliable references. Billing follows the provider you chose. Pre-reading can be paused, and packs cleared per book.</li>'
    + '<li><b>Offline mini dictionary</b>: about 170 built-in glosses of common official titles, places, forms of address and allusions; no network. The sentence card shows “dict” chips when it recognises a word.</li>'
    + '</ul>'
    + '<h3>Fixing typos &amp; revising</h3><ul>'
    + '<li><b>Double-click any paragraph</b> in the text to edit it in place (text only), then click “Save”; press Esc to cancel. On a phone / touch screen, <b>press and hold a paragraph for about half a second</b> instead.</li>'
    + '<li>The “Edit” panel has find &amp; replace, unify-a-name across the book, download the original backup and restore the original text in one click.</li>'
    + '<li><b>AI rewrite</b>: while editing a paragraph press “✦ AI rewrite” and only <b>that paragraph</b> is sent to your endpoint; you review the suggestion before accepting.</li>'
    + '<li>“More” exports the book as TXT, EPUB (revised; TXT books can be exported as EPUB too), a character-map Markdown file, a story-outline Markdown file, highlights + companion Markdown, and the original backup.</li>'
    + '</ul>'
    + '<h3>Mouse &amp; keyboard</h3><ul>'
    + '<li>Paged mode: click the left side for the previous page, the right side for the next, the middle to pick a sentence; <span class="kbd">←</span> <span class="kbd">→</span> <span class="kbd">↑</span> <span class="kbd">↓</span> <span class="kbd">PageUp</span> <span class="kbd">PageDown</span> <span class="kbd">Space</span> turn pages; scroll mode: <span class="kbd">←</span> <span class="kbd">→</span> go to the previous / next chapter, and clicking a sentence opens the sentence card.</li>'
    + '<li>Esc closes a dialog, character card, sentence card or the side panel, and cancels an in-place edit.</li>'
    + '</ul>'
    + '<h3>Data &amp; privacy</h3>'
    + '<p>All text, parsing, analysis, highlights and edits are done on this device. <b>No network requests are made by default</b>: no sign-up, no login, no analytics, no collection. Only things you do yourself go online: pressing “Check for updates” in “More → About Emendleaf” fetches the version list once (about 100 KB; no book, no device identifiers); and if you enter your own endpoint in “AI settings” and press an AI feature yourself — AI rewrite sends <b>the paragraph you are editing</b>; a pre-read pack sends <b>that chapter’s text and the previous summary</b>; explain / ask a word / follow-up send <b>that sentence and your question</b>. Never the whole book, never other paragraphs, no device identifiers. Configure nothing, press nothing — no request at all. Download opens the official release page in your system browser. Data lives in the local IndexedDB / localStorage; the AI key is kept separately in local storage and never written to exports — export the books or backups you need before switching browsers or devices, or clearing site data.</p>'
    + '<p class="sign">© 永远的兰兰 (Lanlan Eternal)</p>'
  ] },
  faq: { title: ['常见问题', 'FAQ'], html: [
    '<h3>支持什么格式？</h3><p>TXT（UTF-8 / UTF-16 / GB18030 自动识别）、EPUB（按书脊顺序抽取文字，自动分章）和纯文本的 MD。也可以把 <b>ZIP 压缩包</b>直接当「书箱」导入：包里的 TXT / MD / EPUB 会逐个解开导入，图片、系统缩略图这类非书文件自动略过；带密码、ZIP64 或压缩包套压缩包的要先手动解压。RAR / 7Z / PDF 暂不支持，会明确提示「请先解压再导入」。EPUB 的图片、复杂排版暂不还原；导出 EPUB（修订版）时按当前文字重新生成一本新 EPUB，TXT 书也能导出为 EPUB；都不会碰你的原文件。</p>'
    + '<h3>怎么划线、写想法？</h3><p>在正文里<b>点一句话</b>：翻页模式下点屏幕正中间（两侧仍是翻页），滚动模式直接点句子；底部弹出句读卡，点四色圆点划线，点「写想法」记笔记，点「复制」复制这句。手机上点左侧 / 右侧翻页，左右滑动也可翻页。划线可以改色、取消，也能给这句加书签；写想法可加伏笔 / 人物 / 疑问 / 好句 / 背景标签，之后还能回来改想法或删除。在「伴读」面板下半部分看全部笔记，可按颜色筛选、只看有想法或按关键词搜索，点「跳转」回到原文、「改想法」直接编辑。</p>'
    + '<h3>伴读预读是什么？会错吗？</h3><p>伴读用<b>你自己填的</b> OpenAI 兼容接口，在正式读一章前先「预读」这一章：给一段导读、圈出可能不懂的词（官职、地名、称谓、典故）并解释、写几条旁注（背景、伏笔、人物关系）、给一句小结供下一章衔接。它由 AI 生成，<b>可能有错误、遗漏或误读</b>，只是提示，请以原文与可靠资料为准。每章只发当前章原文（过长会截取前一部分）和上一章小结；点「解释这句」只发那一句与前后一点上下文。</p>'
    + '<h3>伴读要花钱吗？</h3><p>软件本身免费且不内置任何密钥；预读和解释走你自己的接口账号，按对方的价目计费。面板里会按「1 字≈1 token」粗估整本剩余章节的输入量，实际以接口账单为准。可以随时「暂停」，也可以只预读当前章或后 5 章；「清空本书伴读」只删伴读包，不动划线和正文。</p>'
    + '<h3>离线小词典收了什么？</h3><p>内置约 170 条常见条目：官职（太守、刺史、尚书令、中郎将…）、制度（察举、九品中正、屯田…）、地理（关中、江东、荆州、洛阳…）、民族与器物等，全部离线，不联网。句读卡会自动认出句中的词条并给出「词典」按钮。没有收录的词可以点「问伴读」让 AI 结合上下文解释。</p>'
    + '<h3>人物是怎么识别出来的？</h3><p>完全离线：常见姓氏 + 对话/动作提示词前的姓名出现次数统计，加上「名叫…」「A 是 B 的某某」这类句式；别名来自「绰号叫…」「都叫某某…」。不是大模型，不联网；可能出现漏识或误识，可在人物卡里合并被误拆的人、把不是人名的词「忽略」，或用「修改」统一人名。长书（如几百万字、上千章）会先在后台分片整理，界面不会卡住，整理完再提示识别到多少人物。</p>'
    + '<h3>关系图为什么只画了 30 个人？</h3><p>大书人物成百上千，全画出来会糊成一团。关系图默认只画前 30 位核心人物（按出现次数与关系数量挑），上方可切到「只看有关系的」或「全部人物」。每个人物卡里仍有完整的出场章节与关系依据。</p>'
    + '<h3>关系准吗？</h3><p>明确关系只抽取「A 是 B 的某某」「A 的某某是 B」这类句子，并附原文原句，点一下就能跳回原文。关系图里的<b>虚线</b>只是同场推测（常出现在同一句），不等于真的有关系。重要人物设定请以原文为准。</p>'
    + '<h3>「脉络」是怎么来的？</h3><p>按章列出出场人物、把本章第一次出现的明确关系作为线索，再从原文里挑出最多 3 句关键句——全部是离线规则摘录，<b>不是完整摘要</b>，会漏掉线索，也不能代替读原文；顶部有前 8 位人物的出场热力条，可以一眼看到全书谁在场，点任意位置跳到那一章；下方每次显示当前章前后 20 章，可前后翻动。</p>'
    + '<h3>自定义书架怎么用？</h3><p>点顶栏「书架」→「＋ 新建书架」起名；在「全部」里点某本书的「书架」按钮，把它归到一个或多个书架；选中某个书架后可改名、清空、删除书架（只动分类，不删书）、把书移出，也可按书名/作者搜索、按最近阅读/导入时间/书名/大小排序。</p>'
    + '<h3>会改坏原书吗？</h3><p>不会直接写回你的文件：修改只发生在本机副本。第一次修改前会自动保留导入时的原始文本（可在「修改」或「更多」里下载原始备份，也可一键还原）。</p>'
    + '<h3>数据存在哪？</h3><p>IndexedDB（书架、正文、修改、模型缓存、划线、书签、伴读包、解释缓存）与 localStorage（设置、进度、自定义书架、AI 接口配置）。清浏览器/应用数据会一起清掉；换设备前请导出需要的书或备份。</p>'
    + '<h3>有哪些主题和语言？</h3><p>「排版」里有 8 套配色：浅色系素纸、米黄、浅绿、雾蓝、暖粉，深色系夜间、墨黑、暮蓝；界面可在「排版 → 语言」里切换中文 / English / 中英双语（中文为主、英文并列）。首页也能直接切换浅色 / 深色、滚动 / 翻页和语言。自动阅读在底栏 ▶ 或「排版 → 自动阅读」：1–10 档调速，翻页模式按页停、滚动模式平滑滚动，手动翻页或点句子会暂停。</p>'
    + '<h3>怎么升级到最新版？</h3><p>打开「更多 → 关于 Emendleaf」，点<b>「检查更新 · 升级最新版」</b>：有新版本会直接给出这台设备对应的安装包（安卓 APK / Windows EXE / 单文件 HTML），点下载后由系统浏览器下载，再覆盖安装或替换旧文件即可——书架、设置、划线笔记与进度都会保留。平时不联网，只有点检查更新才读一次版本清单；也可以点「兰兰软件集」看全部工具和最新版本。</p>'
    + '<h3>AI 功能要联网吗？安全吗？</h3><p>AI 改稿、伴读预读、解释、问词、追问都是<b>默认关闭</b>且<b>自备接口</b>：在「更多 → AI 接口设置」填一个 OpenAI 兼容接口和密钥，密钥只存在本机、不写进导出文件；只有你点了相应按钮才会把那一小段（那一段 / 那一章 / 那一句 + 你的问题）发出去，不发全书、不带设备标识。不填不点就一个请求都不发。AI 给的是提示和建议，采纳或参考前由你判断。</p>'
    + '<p class="sign">还有没写到的，请直接反馈；这一版先这样，按你的意见继续改。</p>',
    '<h3>Which formats are supported?</h3><p>TXT (UTF-8 / UTF-16 / GB18030 detected automatically), EPUB (text extracted in spine order and split into chapters) and plain-text Markdown. A <b>ZIP archive</b> also works as a book box: the TXT / MD / EPUB files inside are unpacked and imported one by one, while images and system thumbnails are skipped; password-protected, ZIP64 or nested archives need to be unpacked by hand first. RAR / 7Z / PDF are not supported yet — they are recognised and you are told to unpack them first. Images and complex layout inside EPUB are not restored yet; “Export EPUB” builds a fresh EPUB (revised) from the current text — TXT books can be exported as EPUB too — and never touches your original file.</p>'
    + '<h3>How do I highlight a sentence or add a note?</h3><p><b>Tap a sentence</b> in the text: in paged mode tap the middle of the screen (the sides still turn pages); in scroll mode just tap the sentence. A sentence card rises from the bottom — tap one of the four colour dots to highlight, “Add note” to write, “Copy” to copy. On a phone, tap the left / right side to turn pages or swipe. Highlights can be recoloured or removed, and a sentence can be bookmarked; notes take quick tags (foreshadow / character / question / quote / context) and can be edited later. The lower half of the “Companion” panel lists every highlight and note — filter by colour, notes only, or search by keyword — with “Jump” back to the sentence and “Edit” to change the note.</p>'
    + '<h3>What is a companion pre-read? Can it be wrong?</h3><p>The companion uses the OpenAI-compatible endpoint <b>you</b> entered to pre-read a chapter before you read it: a short guide, hard words (official titles, places, forms of address, allusions) with glosses, margin notes (background, echoes, who is who) and a one-line summary to carry into the next chapter. It is AI-generated and <b>may be wrong, incomplete or misleading</b> — hints only; trust the text and reliable references. Each call sends only that chapter’s text (trimmed if very long) and the previous summary; “Explain this sentence” sends only that sentence with a little context.</p>'
    + '<h3>Does the companion cost money?</h3><p>The app is free and bundles no key; pre-reading and explanations run on your own endpoint account and are billed by that provider. The panel shows a rough input estimate (“1 character ≈ 1 token”) for the chapters left; the provider’s bill is the source of truth. You can pause at any time, pre-read just this chapter or the next five, and “Clear packs” removes only companion packs — highlights and the text stay.</p>'
    + '<h3>What is in the offline mini dictionary?</h3><p>About 170 built-in entries: official titles (governor, inspector, 尚书令, 中郎将…), institutions (recommendation system, nine-rank system, military colonies…), regions (Guanzhong, Jiangdong, Jingzhou, Luoyang…), peoples and objects — all offline. The sentence card recognises entries in a sentence and shows “dict” chips. If a word is missing, tap “Ask companion” to have the AI explain it in context.</p>'
    + '<h3>How are characters recognised?</h3><p>Fully offline: common Chinese surnames plus a count of names appearing in front of speech / action cues, along with patterns such as “named …” and “A is B’s …”; aliases come from “nicknamed …” and “everyone calls him …”. No large language model, no network; misreads and misses happen — merge a split character in its card, “ignore” words that are not names, or unify a name with “Edit”. Large books (millions of characters, over a thousand chapters) are organised in the background in slices so the interface stays responsive, then a notice tells you how many characters were found.</p>'
    + '<h3>Why does the map show only 30 people?</h3><p>Big books have hundreds of characters and drawing them all makes a tangle. The map shows the top 30 core characters (by mentions and relations) by default; switch above to “with relations” or “all”. Each character card still has the full chapter strip and relation evidence.</p>'
    + '<h3>How reliable are the relations?</h3><p>Explicit relations are only taken from sentences shaped like “A is B’s …” or “A’s … is B”, and each one comes with its original sentence — click it to jump back to the text. <b>Dashed</b> lines in the map are only co-mention guesses (often in the same sentence) and do not mean a real relation. For anything that matters, trust the text itself.</p>'
    + '<h3>How is the “Story” outline made?</h3><p>Per chapter it lists who appears, the explicit relations first stated there, and up to 3 key lines picked from the text — all excerpted by offline rules. It is <b>not a full summary</b>, will miss things, and is no substitute for the text; click any line to jump back and check it. A heat strip at the top shows where the top 8 characters appear across the book (click to jump to that chapter), and the list below shows 20 chapters before and after the current one.</p>'
    + '<h3>How do custom shelves work?</h3><p>Press “Shelf” on the top bar → “New shelf” and name it; in “All”, press a book’s “Shelves” button to put it on one or more shelves. With a shelf selected you can rename it, clear it, delete it (labels only — books stay), remove books from it, search by title / author and sort by recently read, recently added, title or size.</p>'
    + '<h3>Will it damage my book?</h3><p>No: edits go to the copy on this device, never back to your file. The text as imported is kept automatically before your first change (download it from “Edit” or “More”, or restore it in one click).</p>'
    + '<h3>Where is my data stored?</h3><p>IndexedDB (shelf, text, edits, model cache, highlights, bookmarks, companion packs, explanation cache) and localStorage (settings, progress, custom shelves, AI endpoint settings). Clearing browser or app data removes them too — export what you need before switching devices.</p>'
    + '<h3>Themes and languages?</h3><p>“Layout” offers 8 colour schemes: light — Paper, Sepia, Green, Mist, Rose; dark — Night, Ink, Dusk. Switch the interface between 中文, English and bilingual (Chinese with English alongside) in “Layout → Language”. The home screen also switches light / dark, scroll / paged and language directly. Auto-read lives on the bottom-bar ▶ button or “Layout → Auto-read”: 10 speeds, timed page turns in paged mode and smooth scrolling in scroll mode; turning a page or tapping a sentence pauses it.</p>'
    + '<h3>How do I upgrade to the latest version?</h3><p>Open “More → About Emendleaf” and press <b>“Check for updates”</b>. When a newer version exists it offers the package for this device (Android APK / Windows EXE / single-file HTML); pressing download opens your system browser, then install over the old copy or replace the old file — your shelf, settings, highlights, notes and progress stay. The app is offline by default: only a manual check fetches the version list once. “Lanlan’s software collection” opens the full catalogue with the latest versions.</p>'
    + '<h3>Do the AI features need the internet? Are they safe?</h3><p>AI rewrite, companion pre-read, explain, ask a word and follow-up are all <b>off by default</b> and <b>bring-your-own-key</b>: enter an OpenAI-compatible endpoint and key in “More → AI settings”; the key stays on this device and is never written into exports. Only when you press the button is that small piece (the paragraph / the chapter / the sentence plus your question) sent out — never the whole book, no device identifiers. Configure nothing, press nothing — no request at all. AI output is a hint; you decide how to use it.</p>'
    + '<p class="sign">Anything not covered here? Just ask — this is a preview and keeps changing with your feedback.</p>'
  ] },
  disclaimer: { title: ['免责声明', 'Disclaimer'], html: [
    '<p>本软件为本地电子书阅读与辅助整理工具（预览版本），不是任何阅读平台或作品的官方产品，与任何第三方品牌无关联；不从任何阅读平台抓取数据。</p>'
    + '<p>人物识别、关系抽取与同场推测均由离线规则自动生成，<b>可能存在错误、遗漏或误读</b>；伴读预读、解释、问词、追问与 AI 改稿由你自行配置的第三方 AI 接口生成，<b>同样可能有错误、遗漏或误读</b>。这些内容仅作为阅读时的辅助线索，不构成对原作的权威解读；修改、导出前请自行核对并保留原始文件。</p>'
    + '<p>软件不下载、不分发版权内容；导入的书籍内容由使用者自行提供，请支持正版、遵守当地法律法规。AI 功能的费用、可用性与数据处理规则由你选择的接口提供方决定，与本软件作者无关。</p>'
    + '<p>软件按「现状」提供（MIT 许可），作者不对使用后果承担责任。使用即表示理解以上说明。</p>'
    + '<p>本软件以 MIT 许可开源，版权与署名：© 2026 永远的兰兰（Lanlan Eternal）。再分发或改编时请保留版权声明、许可声明与作者署名。</p>'
    + '<p class="sign">© 永远的兰兰（Lanlan Eternal）</p>',
    '<p>This software is a local e-book reader and study aid (preview build). It is not an official product of any reading platform or work, is not affiliated with any third-party brand, and does not scrape data from any reading platform.</p>'
    + '<p>Character recognition, relation extraction and co-mention guesses are produced automatically by offline rules and <b>may be wrong, incomplete or misleading</b>; companion pre-reads, explanations, word glosses, follow-ups and AI rewrite are generated by the third-party AI endpoint you configure yourself and <b>may likewise be wrong, incomplete or misleading</b>. All of it is a reading hint only and not an authoritative reading of the work; check and keep your original files before editing or exporting.</p>'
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
    + '<li>页面、样式、人物与关系分析规则、ZIP / EPUB 解析、故事脉络摘录、自定义书架、划线批注、内置离线小词典（约 170 条，原创编写）、伴读提示词与打包自检脚本均为原创实现，同样以 MIT 授权。</li>'
    + '<li>AI 功能不内置任何模型、不捆绑任何密钥：由使用者自备 OpenAI 兼容接口，按该接口的条款使用。</li>'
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
    + '<li>The page, styles, character and relation rules, ZIP / EPUB parsing, story-outline extraction, custom shelves, highlights and notes, the built-in offline mini dictionary (about 170 original entries), companion prompts, build and self-check scripts are original work, also MIT-licensed.</li>'
    + '<li>AI features bundle no model and no key: you bring your own OpenAI-compatible endpoint and use it under that provider’s terms.</li>'
    + '</ul>'
    + '<p class="sign">© 2026 永远的兰兰 (Lanlan Eternal)</p>'
  ] },
  about: { title: ['关于 Emendleaf', 'About Emendleaf'], html: [
    '<p><b>Emendleaf</b>（emend 校订 + leaf 书页）是一个轻量辅助阅读器：排版够舒服，人物卡、关系图与脉络帮你随时看清“谁是谁”；点一句话就能划线、写想法，或让伴读解释、追问、查词；伴读还能按章预读，先告诉你这一章讲什么、有哪些生词典故；也能就地把错字改掉。</p>'
    + '<h3>版本</h3><p>v0.11.0 预览 · 单文件 HTML（约 440 KB）· Windows 桌面版 / 安卓 APK · 平时离线 · 中文 / English / 中英双语</p>'
    + '<h3>体积目标</h3><p>单文件 HTML、Windows 桌面版、Android APK 都要比同类商业阅读器小：不内置浏览器内核，不打包本地模型，不捆绑任何密钥；只做阅读与辅助整理。</p>'
    + '<h3>这一版新增</h3><p>书签（底栏 ☆ 给当前页加书签、句读卡给句子加书签、「目录」面板列出并跳转）；任意书都能导出 EPUB（TXT 书同样可以）；翻页动画（滑动 / 淡入淡出 / 无动画）；自动阅读（1–10 档调速，翻页按页停、滚动平滑滚动）；写想法支持快捷标签、弹窗改色、直接删除，笔记列表支持搜索 / 按颜色筛选 / 只看有想法 / 直接改想法；界面新增「中英双语」；首页新增浅色 / 深色、滚动 / 翻页、语言快捷开关。此前版本已有：自定义书架、长书优化、人物与关系、脉络热力条、四色划线、离线小词典、免费 key 引导与自备接口的伴读预读。</p>'
    + '<h3>隐私口径</h3><p><b>平时不发起任何网络请求</b>：不注册、不登录、不统计、不收集、不传内容。只在你主动做这些事时才联网：点「检查更新」时读取一次版本清单（约 100 KB，只说「我要最新版号」，不传书、不带设备标识）；以及你自己在「AI 接口设置」里填了接口、又主动点了 AI 功能时——AI 改稿只发正在改的那一段；伴读预读只发那一章原文与上一章小结；解释、问词、追问只发那一句与问题。不发全书、不带设备标识。不配置、不点击就一个请求都没有；点下载由系统浏览器打开官方发布页。所有解析、人物分析、划线与修改都在本机完成。人物与关系来自离线规则，伴读与解释来自你自备的接口，可能有错误、遗漏或误读。</p>'
    + '<h3>许可与署名</h3><p><b>MIT License</b> · © 2026 永远的兰兰（Lanlan Eternal）· 永久免费</p>'
    + '<p class="muted">MIT 许可允许任何人免费使用、复制、修改、合并、发布、分发、再授权及销售本软件，<b>唯一的强制义务是保留版权声明与许可声明</b>：「© 2026 永远的兰兰（Lanlan Eternal）」署名与界面里的作者署名请勿移除或替换；软件按「现状」提供，不附带任何担保。完整 MIT 全文见「开源与许可」。</p>'
    + '<p class="sign">名字取“会校订的书页”。这一版先这样，功能和措辞都会继续改。</p>',
    '<p><b>Emendleaf</b> (emend + leaf) is a light reading companion: comfortable typesetting, character cards, a relations map and chapter threads that keep “who’s who” at hand; tap a sentence to highlight it, add a note, or have the companion explain it, take a follow-up or gloss a word; the companion can also pre-read chapter by chapter (what happens, hard words and allusions); and you can fix typos right where you read.</p>'
    + '<h3>Version</h3><p>v0.11.0 preview · single-file HTML (about 440 KB) · Windows desktop build / Android APK · offline by default · 中文 / English / bilingual</p>'
    + '<h3>Size goal</h3><p>The single-file HTML, the Windows desktop build and the Android APK all aim to stay smaller than comparable commercial readers: no bundled browser engine, no local model, no bundled key — just reading and study aids.</p>'
    + '<h3>New in this version</h3><p>Bookmarks (☆ on the bottom bar for the current page, a button in the sentence card for a sentence, listed and jumpable in “Contents”); any book can be exported as EPUB (TXT books too); page-turn animation (slide / fade / none); auto-read with 10 speeds (timed page turns in paged mode, smooth scrolling in scroll mode); notes gain quick tags, recolouring and deletion in the dialog, and the notes list gains search, colour filter, notes-only and edit-in-place; a new bilingual interface mode; and quick light / dark, scroll / paged and language switches on the home screen. Earlier versions brought custom shelves, large-book work, people &amp; relations, the story heat strip, four-colour highlights, the offline mini dictionary, free-key guidance and the bring-your-own-endpoint <b>companion pre-read</b>.</p>'
    + '<h3>Privacy</h3><p><b>No network requests are made by default</b>: no sign-up, no login, no analytics, no collection, nothing uploaded. Only things you do yourself go online: pressing “Check for updates” fetches the version list once (about 100 KB; it just asks for the latest version number — no book, no device identifier); and if you enter your own endpoint in “AI settings” and press an AI feature yourself — AI rewrite sends the paragraph you are editing; a pre-read pack sends that chapter and the previous summary; explain / ask a word / follow-up send that sentence and your question. Never the whole book, no device identifiers. Configure nothing, press nothing — no request at all. Download opens the official release page in your system browser. Parsing, character analysis, highlights and edits all happen on this device. Characters and relations come from offline rules; companion and explanations come from your own endpoint and may be wrong, incomplete or misleading.</p>'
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
function closeDrops(){ var a = $('#typePop'), b = $('#menuPop'); if (a) a.classList.add('hidden'); if (b) b.classList.add('hidden'); }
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
        if (!zb.books.length){ errs.push(name + T('：这个压缩包里没有能读的书（TXT / MD / EPUB）', ': no readable books inside (TXT / MD / EPUB)')); continue; }
        zipN++;
        for (var j = 0; j < zb.books.length; j++){
          var bn = zb.books[j].name, bd = zb.books[j].data;
          try{
            var k2 = importableKind(bn.toLowerCase(), bd);
            if (k2 !== 'txt' && k2 !== 'epub') throw new Error(T('包里的这本不是能读的书（TXT / MD / EPUB）', 'not a readable book inside (TXT / MD / EPUB)'));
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
  banduStopAll(); autoStop(true);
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
  if (!theme) return; S.theme = theme; applySettings(); saveSettings();
}
function setType(key, val){
  var oldMode = S.mode, oldPage = cur.page, oldPages = cur.pages, oldFrac = cur.frac || 0;
  if (key === 'anim') S.anim = (val === 'fade' || val === 'none') ? val : 'slide';
  else if (key === 'mode' || key === 'font' || key === 'width' || key === 'cols' || key === 'lh' || key === 'ps') S[key] = (key === 'cols' ? parseInt(val, 10) : (key === 'ps' ? parseFloat(val) : val));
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
    case 'toggleType': toggleDrop('#typePop'); break;
    case 'toggleMenu': toggleDrop('#menuPop'); break;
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
      applySettings(); saveSettings(); renderReader(true); applyLang(); toast(T('排版已恢复默认', 'Layout reset to defaults.'));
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
    case 'shPick': SH.cur = el.getAttribute('data-id') || 'all'; SH.q = ''; var sq0 = $('#shQ'); if (sq0) sq0.value = ''; shRefresh(); break;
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
    default: break;
  }
}
function bindGlobal(){
  // delegated clicks
  document.addEventListener('click', function(e){
    var t = e.target;
    if (!t || !t.closest) return;
    var a = t.closest('[data-act]');
    if (a){ handleAct(a.getAttribute('data-act'), a); return; }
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
    var segBtn = t.closest('#typePop .seg button');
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
    if (!t.closest('#menuPop') && !t.closest('[data-act="toggleMenu"]')){ var mp = $('#menuPop'); if (mp) mp.classList.add('hidden'); }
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
    else if (t.id === 'shSort'){ SH.sort = t.value; var sl1 = $('#shList'); if (sl1) sl1.innerHTML = shListHTML(); }
    else if (t.id === 'file'){
      // 先拷成数组再清空 value：FileList 是实时的，value='' 会立刻把它清空（0.4.0 导入没反应的原因）
      var files = Array.prototype.slice.call(t.files || []);
      t.value = '';
      if (files.length) importFiles(files);
    }
  });

  // live search inputs (people / shelf)
  document.addEventListener('input', function(e){
    var t = e.target; if (!t) return;
    if (t.id === 'pplQ'){ PEOPLE_Q = t.value; renderPeopleList(); }
    else if (t.id === 'shQ'){ SH.q = t.value; var sl0 = $('#shList'); if (sl0) sl0.innerHTML = shListHTML(); }
    else if (t.id === 'ntQ'){ NTQ.q = t.value; ntRefreshBody(); }
  });

  // click on reader: paragraph popover + double-click edit
  var reader = $('#reader');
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
      if (e.key === 'Enter' && !e.shiftKey && t.id === 'askIn'){ e.preventDefault(); var sb0 = document.querySelector('#modalMask [data-act="askSend"]'); if (sb0 && !sb0.disabled) handleAct('askSend', sb0); return; }
      if (e.key === 'Escape'){ if (t.id === 'findInput'){ t.blur(); } }
      return;
    }
    if (e.key === 'Escape'){
      if (MODAL_OPEN()){ closeModal(); return; }
      var pop = $('#pop'); if (pop && !pop.classList.contains('hidden')){ hidePop(); return; }
      var openDrop = $('#typePop:not(.hidden), #menuPop:not(.hidden)'); if (openDrop){ closeDrops(); return; }
      if (SENT){ clearSentence(); return; }
      if (cur.edit !== null){ cancelPara(); return; }
      if (SIDE_OPEN){ closeSide(); return; }
      return;
    }
    if (!BOOK) return;
    if (MODAL_OPEN()) return;
    var k = e.key;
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
    if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) importFiles(e.dataTransfer.files);
  });

  window.addEventListener('resize', function(){
    if (BOOK && S.mode === 'paged' && $('#pgInner')){
      clearTimeout(window.__rz);
      window.__rz = setTimeout(function(){ pgReset(true); }, 120);
    }
  });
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
  bindGlobal();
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
/* ================= 检查更新 / 升级（平时不联网，只在点按钮时读一次版本清单） =================
   版本清单：https://podcatcher962.github.io/versions.json（主）与 GitHub raw（备）；
   只读版本号、包名、大小、sha256 与下载地址，不带任何本机信息。
   下载交给系统浏览器：安卓壳里 location.href 由 WebViewClient 交给浏览器，
   Windows 壳里 window.open 由宿主改为系统默认浏览器；页面自己不下载、不覆盖安装。 */
var VER = '0.11.0';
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
  'https://ghfast.top/https://github.com/podcatcher962/',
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
      ghfast: T('镜像 2（ghfast）', 'Mirror 2 (ghfast)'),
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
    var url = aiUrl(AI.url);
    var opt = { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({
      model: AI.model,
      messages: [{ role: 'system', content: aiSysPrompt() }, { role: 'user', content: text }],
      temperature: 0.2,
      stream: false
    }) };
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
  openModal(T('AI 改稿 · 接口设置（可选）', 'AI rewrite · endpoint settings (optional)'),
    '<p>' + T('这是<b>可选</b>功能，默认关闭：不填、不点「AI 改稿」，软件就不会发出任何 AI 请求。', 'This is <b>optional</b> and off by default: unless you fill it in and press “AI rewrite”, the app sends no AI requests at all.') + '</p>'
    + '<div class="ai-free"><div class="ai-free-h">' + T('没有 key？先用免费的', 'No key yet? Start with a free one') + '</div>'
    + '<p class="ai-free-lead">' + T('下面两家<b>注册就能免费拿 key</b>，不用充值、不用绑卡（免费额度以平台当时规则为准；如果平台要你充值，就别充，换另一家）。<b>智谱 GLM-4-Flash</b> 中文好、长期免费，推荐先试它。', 'Both offer a <b>free key on sign-up</b> — no top-up, no card (limits follow each provider\'s current terms; if it asks you to pay, don\'t — try the other). <b>Zhipu GLM-4-Flash</b> is free for good and good at Chinese: try it first.') + '</p>'
    + cards
    + '<p class="muted ai-free-foot">' + T('免费接口可能有限速或次数限制，遇到就换另一家；付费接口按量计费，费用由平台收，与 Emendleaf 无关。', 'Free tiers may be rate-limited; if so, try the other one. Paid endpoints bill you per use — the provider charges you, not Emendleaf.') + '</p>'
    + '</div>'
    + '<p>' + T('也可以填任意 <b>OpenAI 兼容</b>接口（DeepSeek、通义千问、Kimi 等按量付费，或本机 Ollama / LM Studio）。改字时只把<b>正在改的那一段</b>发给这个地址：不发全书、不带设备标识、不发其它段落。', 'You can also fill in any <b>OpenAI-compatible</b> endpoint (DeepSeek, Qwen, Kimi — pay as you go — or a local Ollama / LM Studio). When you rewrite, only <b>the paragraph you are editing</b> is sent to this address: not the whole book, no device identifiers, no other paragraphs.') + '</p>'
    + '<div class="ai-presets"><span class="muted">' + T('快捷填入：', 'Quick fill:') + '</span>' + chips + '</div>'
    + '<label class="ai-lab" for="aiUrl">' + T('接口地址', 'Endpoint URL') + '</label>'
    + '<input type="url" id="aiUrl" class="ai-in" placeholder="https://api.deepseek.com/chat/completions" value="' + escAttr(AI.url) + '" autocomplete="off" spellcheck="false">'
    + '<label class="ai-lab" for="aiModel">' + T('模型名', 'Model') + '</label>'
    + '<input type="text" id="aiModel" class="ai-in" placeholder="deepseek-chat" value="' + escAttr(AI.model) + '" autocomplete="off" spellcheck="false">'
    + '<label class="ai-lab" for="aiKey">' + T('API Key（本机模型可留空）', 'API key (leave empty for a local model)') + '</label>'
    + '<input type="password" id="aiKey" class="ai-in" placeholder="sk-…" value="' + escAttr(AI.key) + '" autocomplete="off" spellcheck="false">'
    + '<p class="muted ai-note">' + T('密钥只保存在这台设备的本地存储里：不进导出文件、不上传到别处，只在请求你填的接口时放在请求头里。公用电脑请不要保存。上面列出的接口都允许网页直接调用（跨域 CORS）。', 'The key stays in this device’s local storage only: not in exports, not sent anywhere else — it only goes in the request header to the endpoint you entered. Do not save it on a shared computer. All endpoints listed above allow browser calls (CORS).') + '</p>'
    + '<div class="modal-foot"><button class="btn" data-act="aiClear">' + T('清除设置', 'Clear') + '</button><button class="btn" data-act="closeModal">' + T('取消', 'Cancel') + '</button><button class="btn primary" data-act="aiSave">' + T('保存', 'Save') + '</button></div>');
}
function aiSaveFromModal(){
  var u = $('#aiUrl') ? $('#aiUrl').value.trim() : '';
  var m = $('#aiModel') ? $('#aiModel').value.trim() : '';
  var k = $('#aiKey') ? $('#aiKey').value : '';
  if (!u || !m){ toast(T('接口地址和模型名都要填。', 'Endpoint and model are both required.'), 2600); return; }
  if (!aiValidUrl(u)){ toast(T('接口地址要以 https:// 开头（本机 127.0.0.1 / localhost 可用 http://）。', 'The endpoint must start with https:// (http:// is allowed only for 127.0.0.1 / localhost).'), 3200); return; }
  aiSave({ url: u, model: m, key: k });
  var then = AI_CFG_THEN; AI_CFG_THEN = false;
  closeModal();
  if (then){ aiRewriteFlow(); return; }
  toast(T('AI 接口已保存（只存在本机）', 'AI endpoint saved (on this device only).'));
}
function aiClearAll(){
  aiSave({});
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
var SH = {q: '', sort: 'recent', cur: 'all'};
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
  if (q) list = list.filter(function(b){ return String(b.title || '').toLowerCase().indexOf(q) >= 0 || String(b.author || '').toLowerCase().indexOf(q) >= 0; });
  function lastRead(b){ var p = prog[b.id]; return (p && p.ts) || 0; }
  var charsOf = {};
  function sizeOf(b){ if (charsOf[b.id] == null) charsOf[b.id] = totalChars(b); return charsOf[b.id]; }
  if (SH.sort === 'title') list.sort(function(a, b){ return String(a.title || '').localeCompare(String(b.title || ''), 'zh-Hans-CN'); });
  else if (SH.sort === 'size') list.sort(function(a, b){ return sizeOf(b) - sizeOf(a); });
  else if (SH.sort === 'added') list.sort(function(a, b){ return (b.added || 0) - (a.added || 0); });
  else list.sort(function(a, b){ return (lastRead(b) - lastRead(a)) || ((b.added || 0) - (a.added || 0)); });
  if (!list.length){
    if (q) return '<div class="empty" style="padding:14px 2px">' + T('这个书架里没有书名或作者带「{1}」的书。', 'No book on this shelf matches “{1}”.', escHtml(trunc(SH.q.trim(), 16))) + '</div>';
    if (SH.cur !== 'all') return '<div class="empty" style="padding:14px 2px">' + T('这个书架还是空的：在「全部」里点某本书的「书架」按钮，把它归进来。', 'This shelf is empty: open “All” and tap a book’s “Shelves” button to put it here.') + '</div>';
    return '<div class="empty" style="padding:6px 2px">' + T('书架还是空的。导入一本 TXT、EPUB 或 ZIP 压缩包开始，或先打开内置的示例书体验。', 'The shelf is empty. Import a TXT, EPUB or ZIP archive to start, or try the built-in sample book first.') + '</div>';
  }
  return list.map(function(b){
    var p = prog[b.id];
    var pct = p ? Math.round(((p.ch + (p.frac || 0)) / Math.max(1, b.chapters.length)) * 100) : 0;
    var fmt = (b.format || 'txt').toUpperCase(); if (fmt === 'DEMO') fmt = 'TXT';
    var sids = SHV.map[b.id] || [];
    var tags = sids.map(function(id){ var s = shById(id); return s ? '<span class="sh-tag">' + escHtml(s.name) + '</span>' : ''; }).join('');
    var lr = lastRead(b);
    return '<div class="sh-row"><div class="sh-ico">' + escHtml(fmt.slice(0, 3)) + '</div>'
      + '<div class="sh-main"><div class="sh-title">' + escHtml(b.title) + '</div>'
      + '<div class="sh-sub">' + escHtml(b.author || T('未知作者', 'Unknown author')) + T(' · {1} 章 · {2} · 已读 {3}%', ' · {1} ch. · {2} · {3}% read', b.chapters.length, shelfFmtSize(sizeOf(b)), Math.min(100, pct)) + (b.modified ? T(' · 已修改', ' · edited') : '') + (lr ? T(' · 最近阅读 {1}', ' · read {1}', escHtml(fmtTime(lr))) : '') + '</div>'
      + (tags ? '<div class="sh-tags">' + tags + '</div>' : '') + '</div>'
      + '<div class="sh-btns"><button class="btn small primary" data-act="openRec" data-id="' + escAttr(b.id) + '">' + T('打开', 'Open') + '</button>'
      + '<button class="btn small" data-act="shAssign" data-id="' + escAttr(b.id) + '">' + T('书架', 'Shelves') + '</button>'
      + (SH.cur !== 'all' ? '<button class="btn small" data-act="shRemoveFrom" data-id="' + escAttr(b.id) + '">' + T('移出', 'Remove') + '</button>' : '')
      + '<button class="btn small danger" data-act="delRec" data-id="' + escAttr(b.id) + '">' + T('删除', 'Delete') + '</button></div></div>';
  }).join('');
}
function shelfBodyHTML(){
  var sorts = [['recent', T('最近阅读', 'Recently read')], ['added', T('最近导入', 'Recently added')], ['title', T('按书名', 'By title')], ['size', T('按大小', 'By size')]];
  return '<div class="sh-chips" id="shChips">' + shChipsHTML() + '</div>'
    + '<div id="shCurAct">' + shCurActHTML() + '</div>'
    + '<div class="field-row sh-search"><input type="search" id="shQ" placeholder="' + escAttr(T('搜书名或作者', 'Search title or author')) + '" value="' + escAttr(SH.q) + '"><select id="shSort" class="sh-sort">' + sorts.map(function(x){ return '<option value="' + x[0] + '"' + (SH.sort === x[0] ? ' selected' : '') + '>' + escHtml(x[1]) + '</option>'; }).join('') + '</select></div>'
    + '<div id="shList">' + shListHTML() + '</div>'
    + '<div class="btn-row" style="margin-top:12px"><button class="btn primary" data-act="importFromShelf">' + T('导入 TXT / EPUB / ZIP', 'Import TXT / EPUB / ZIP') + '</button><button class="btn" data-act="addDemo">' + T('添加示例书《雾川夜航》', 'Add the sample book') + '</button></div>'
    + '<p class="muted" style="margin-top:12px">' + T('书架保存在本机（IndexedDB）；「自定义书架」只是分类标签，一本书可放进多个书架，删书架或清空书架都不会删书。换设备或清缓存前请先导出需要的书。也可以把文件直接拖进窗口导入。', 'The shelf is stored on this device (IndexedDB). Custom shelves are just labels — a book can be on several, and clearing or deleting a shelf never deletes a book. Export the books you need before switching devices or clearing site data. You can also drag files straight into the window.') + '</p>'
    + '<p class="sh-sign"><button class="lnk" data-act="doc" data-doc="open">' + T('© 2026 永远的兰兰（Lanlan Eternal） · MIT 开源许可 · 保留署名', '© 2026 Lanlan Eternal · MIT licence · attribution kept') + '</button></p>';
}
function shRefresh(){
  var c = $('#shChips'); if (c) c.innerHTML = shChipsHTML();
  var a = $('#shCurAct'); if (a) a.innerHTML = shCurActHTML();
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
      return '<div class="bm-row"><button class="toc-item bm-go" data-act="bmGo" data-id="' + escAttr(b.id) + '"><span class="toc-num">★</span><span class="bm-tx">' + escHtml(trunc(t, 40)) + '<small>' + T('第 {1} 章', 'Ch. {1}', b.ch + 1) + (b.s >= 0 ? ' · ' + T('句子', 'sentence') : '') + '</small></span></button><button class="bm-del" data-act="bmDel" data-id="' + escAttr(b.id) + '" title="' + escAttr(T('删除书签', 'Remove bookmark')) + '" aria-label="' + escAttr(T('删除书签', 'Remove bookmark')) + '">×</button></div>';
    }).join('') + '</div><div class="divider"></div>';
  }
  var bmCnt = {};
  BMARKS.forEach(function(b){ bmCnt[b.ch] = (bmCnt[b.ch] || 0) + 1; });
  box.innerHTML = bmHtml + '<p class="pane-note">' + T('共 {1} 章，点标题跳转。带 <span class="toc-bd">✦</span> 的是已预读伴读的章节。', '{1} chapter(s). Click a title to jump. A <span class="toc-bd">✦</span> marks a chapter with a pre-read companion pack.', BOOK.chapters.length) + '</p>' + BOOK.chapters.map(function(ch, i){
    return '<button class="toc-item' + (i === cur.ch ? ' on' : '') + '" data-act="goCh" data-i="' + i + '"><span class="toc-num">' + (i + 1) + '</span><span>' + escHtml(ch.title) + '</span>' + (bmCnt[i] ? ' <span class="toc-bm" title="' + escAttr(T('有 {1} 个书签', '{1} bookmark(s)', bmCnt[i])) + '">★' + bmCnt[i] + '</span>' : '') + (typeof PACK_CI !== 'undefined' && PACK_CI[i] ? ' <span class="toc-bd" title="' + escAttr(T('已预读伴读', 'Pre-read companion')) + '">✦</span>' : '') + '</button>';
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
  if (!namesOn && !nMk && !nTm && !sentOn) return escHtml(text);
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
    var seg = escHtml(text.slice(pos, j));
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
  if (terms.length) chipHtml += terms.slice(0, 6).map(function(t){ return '<button class="sb-term bt-ai" data-act="bdTerm" data-w="' + escAttr(t.w) + '">' + escHtml(t.w) + ' <i>' + T('伴读', 'pack') + '</i></button>'; }).join('');
  if (dictHits.length) chipHtml += dictHits.slice(0, 5).map(function(d){ return '<button class="sb-term bt-dict" data-act="dictPop" data-w="' + escAttr(d.w) + '">' + escHtml(d.w) + ' <i>' + T('词典', 'dict') + '</i></button>'; }).join('');
  var word0 = wordAt(SENT.text, (typeof SENT.off === 'number' ? SENT.off : 0) - SENT.s);
  var notePrev = '';
  if (ov && (ov.note || (ov.tags && ov.tags.length))){
    notePrev = '<div class="sb-noteprev">' + mkTagsHtml(ov) + (ov.note ? '<span class="sb-note-tx">' + escHtml(trunc(ov.note, 90)) + '</span>' : '') + '</div>';
  }
  var bmS = bmAtSent();
  return '<div class="sb-quote">“' + escHtml(trunc(SENT.text, 150)) + '”</div>' + notePrev
    + '<div class="sb-row"><span class="sb-lab">' + T('划线', 'Highlight') + '</span><div class="sb-dots">' + dots + '</div>'
    + '<button class="btn small" data-act="mkNote">' + (ov && ov.note ? T('改想法', 'Edit note') : T('写想法', 'Add note')) + '</button>'
    + (ov ? '<button class="btn small" data-act="mkOff">' + T('取消划线', 'Remove') + '</button>' : '')
    + '<button class="btn small" data-act="mkCopy">' + T('复制', 'Copy') + '</button>'
    + '<button class="btn small" data-act="mkBm">' + (bmS ? '★ ' + T('取消书签', 'Unbookmark') : '☆ ' + T('加书签', 'Bookmark')) + '</button>'
    + '<span class="grow"></span><button class="sb-x" data-act="sbClose" aria-label="' + escAttr(T('关闭', 'Close')) + '">×</button></div>'
    + '<div class="sb-row"><span class="sb-lab">' + T('伴读', 'Companion') + '</span>'
    + '<button class="btn small primary" data-act="sbExplain">✦ ' + T('解释这句', 'Explain this sentence') + '</button>'
    + '<button class="btn small" data-act="sbWord">' + T('问词', 'Ask a word') + (word0 ? '：' + escHtml(word0) : '') + '</button>'
    + (SENT.ch === cur.ch ? '<button class="btn small" data-act="sbAsk">' + T('追问', 'Follow-up') + '</button>' : '')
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
function openNoteModal(){
  if (!BOOK || !SENT) return;
  var m = markExact(SENT.ch, SENT.p, SENT.s, SENT.e);
  if (!m){ m = applyMark('yellow'); if (!m) return; }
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
    '<p class="muted">' + T('这一段划线：', 'Highlighted passage:') + '</p><pre class="ai-prev">“' + escHtml(trunc(m.text, 160)) + '”</pre>'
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
    html += '<div class="nt-ch"><div class="nt-title">' + T('第 {1} 章 · {2}', 'Ch. {1} · {2}', ch + 1, escHtml(title)) + '</div>'
      + arr.map(function(m){
        var tags = mkTagsHtml(m);
        return '<div class="nt-item"><span class="nt-dot md-' + escAttr(m.color || 'yellow') + '"></span><div class="nt-main"><div class="nt-quote">“' + escHtml(trunc(m.text, 100)) + '”</div>' + (tags ? '<div class="nt-tags">' + tags + '</div>' : '') + (m.note ? '<div class="nt-note">' + escHtml(m.note) + '</div>' : '') + '<div class="nt-acts"><button class="lnk" data-act="ntGo" data-id="' + escAttr(m.id) + '">' + T('跳转', 'Jump') + '</button><button class="lnk" data-act="ntEdit" data-id="' + escAttr(m.id) + '">' + T('改想法', 'Edit') + '</button><button class="lnk" data-act="ntDel" data-id="' + escAttr(m.id) + '">' + T('删除', 'Delete') + '</button></div></div></div>';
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
    L.push('> Exported by Emendleaf 0.11. Highlights and notes are yours. Companion packs are AI-generated and may be wrong, incomplete or misleading; trust the text itself.', '');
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
  L.push('> 由 Emendleaf 0.11 导出。划线与想法是你自己的记录；伴读部分由 AI 预读生成，可能有错误、遗漏或误读，请以原文为准。', '');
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
    var url = aiUrl(AI.url);
    var payload = { model: AI.model, messages: messages, temperature: (typeof opts.temperature === 'number' ? opts.temperature : 0.35), stream: false };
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
  });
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

window.EL = {
  VERSION: '0.11.0',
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
  getMK_TAGS: function(){ return MK_TAGS; }
};

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
})();
