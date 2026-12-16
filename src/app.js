/*!
 * Emendleaf 0.6.0 — a light reading companion (single-file HTML, bilingual zh / en)
 * Copyright (c) 2026 永远的兰兰 (Lanlan Eternal)
 * Released under the MIT License. Keep this copyright notice and the licence
 * notice in all copies or substantial portions of the Software.
 * 本软件以 MIT 许可发布；复制、修改或再分发时请务必保留以上版权与署名声明。
 */
(function(){
'use strict';

/* ================= i18n ================= */
var LANG = 'zh';
function T(zh, en, a, b, c, d){
  var s = (LANG === 'en' ? en : zh);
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
  '目录':'Contents','人物':'People','关系':'Relations','脉络':'Story','查找':'Find','修改':'Edit',
  '书架':'Shelf','导入':'Import','排版':'Layout','更多':'More','未打开书籍':'No book open',
  '阅读辅助':'Reading tools','辅助面板':'Side panel','收起面板':'Collapse panel','人物卡':'Character card','关闭':'Close',
  '全图':'Map','环形':'Ring','星图':'Star','树':'Tree','中心':'Center','显示同场推测（虚线）':'Co-mention guesses (dashed)',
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
  '使用说明':'User guide','常见问题':'FAQ','免责声明':'Disclaimer','开源与许可':'Open source & licence','关于 Emendleaf':'About Emendleaf','v0.6 原型':'v0.6 preview',
  '导出故事脉络 Markdown':'Export story outline (MD)','分章脉络':'chapter threads',
  '导出本书 TXT':'Export this book as TXT','按当前文字':'current text',
  '导出修订版 EPUB':'Export revised EPUB','EPUB 书':'EPUB books',
  '导出人物关系 Markdown':'Export character map (MD)','人物+关系':'people + relations',
  '下载原始备份':'Download original backup','导入时的文本':'text as imported'
};
function applyLang(){
  LANG = (S.lang === 'en') ? 'en' : 'zh';
  var h = document.documentElement;
  h.setAttribute('lang', LANG === 'en' ? 'en' : 'zh-CN');
  h.setAttribute('data-lang', LANG);
  function tr(el, att, k){
    var v = LANG === 'en' ? (STATIC_EN[k] || k) : k;
    if (att) el.setAttribute(att, v); else el.textContent = v;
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
var DEF = { theme:'paper', font:'serif', size:19, lh:1.85, ps:0.5, width:'720', mode:'paged', cols:1, highlight:true, coShow:true, graphMode:'force', graphCenter:'', lang:'zh' };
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
    try{ r = indexedDB.open(DB_NAME, 1); }catch(e){ rej(e); return; }
    r.onupgradeneeded = function(){ var db = r.result; if (!db.objectStoreNames.contains('books')) db.createObjectStore('books', {keyPath:'id'}); };
    r.onsuccess = function(){ dbp = r.result; res(dbp); };
    r.onerror = function(){ rej(r.error || new Error('idb error')); };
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
  try{ var p = progAll(); p[BOOK.id] = {ch: cur.ch, page: cur.page, frac: cur.frac || 0}; localStorage.setItem(PROG_KEY, JSON.stringify(p)); }catch(e){}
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
var CH_RE = /^\s*(第[零〇一二三四五六七八九十百千万两\d]+[章节回卷部篇集话](?:[\s　:：·、\-—]*[^\n]{0,30})?)\s*$/;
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
    if (ln && ln.length <= 36 && CH_RE.test(ln)){
      if (curTitle !== null || normParas(buf.join('\n'))) flush();
      curTitle = ln.replace(/\s+/g, ' ');
    } else {
      buf.push(lines[i]);
    }
  }
  flush();
  if (!chs.length) chs.push({title: fallbackTitle || '正文', text: ''});
  return chs;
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
var NAME_BLACK = {'高声':1,'低声':1,'轻声':1,'大声':1,'小声':1,'沉声':1,'冷声':1,'柔声':1,'高声':1,'白天':1,'白色':1,'黄金':1,'石头':1,'马上':1,'方才':1,'江湖':1,'林子':1,'高兴':1,'为何':1,'何时':1,'何处':1,'老人':1,'少年':1,'船夫':1,'师父':1,'师兄':1,'师弟':1,'师姐':1,'师妹':1};
var RELS = ['师父','师傅','徒弟','弟子','老师','学生','师兄','师弟','师姐','师妹','父亲','母亲','儿子','女儿','哥哥','姐姐','弟弟','妹妹','丈夫','妻子','未婚妻','未婚夫','爷爷','奶奶','孙子','孙女','外公','外婆','表哥','表姐','表弟','表妹','舅舅','舅妈','叔叔','阿姨','朋友','好友','邻居','对手','仇人','恩人','管家','主人','仆人','上司','下属','侍卫','随从','养父','养母','养子','养女','同门','搭档','师父'];
var INV = {'师父':'徒弟','师傅':'徒弟','徒弟':'师父','弟子':'师父','老师':'学生','学生':'老师','丈夫':'妻子','妻子':'丈夫','未婚妻':'未婚夫','未婚夫':'未婚妻','爷爷':'孙辈','奶奶':'孙辈','孙子':'祖辈','孙女':'祖辈','养父':'养子','养母':'养女','养子':'养父','养女':'养母','上司':'下属','下属':'上司','主人':'仆人','仆人':'主人'};
var SPEECH_VERBS = ['说道','问道','答道','喊道','笑道','叫道','吼道','骂道','叹道','低声道','轻声道','沉声道','冷声道','大声道','小声道','笑着说','冷笑着说','点头','摇头','皱眉','笑了笑','笑了','看着','望着','看向','回头','转身','站起','站起身','坐下','走进','走出','走过来','走过去','开口','叹了口气','想了想','应声','回答','问','说','道','喊','答','叫','笑','叹','哭','愣','瞪','望'];
var VERB_RE = new RegExp(SPEECH_VERBS.slice().sort(byLenDesc).map(escRe).join('|'), 'g');

function validName(c){
  if (!c || c.length < 2 || c.length > 4) return false;
  var isComp = COMPOUND.indexOf(c.slice(0, 2)) >= 0;
  var rest;
  if (isComp && c.length >= 3) rest = c.slice(2);
  else if (SURNAMES.indexOf(c.charAt(0)) >= 0) rest = c.slice(1);
  else return false;
  if (rest.length < 1 || rest.length > 2) return false;
  for (var i = 0; i < c.length; i++) if (STOP_CHARS.indexOf(c.charAt(i)) >= 0) return false;
  if (NAME_BLACK[c]) return false;
  // avoid words ending with common verb/particle characters
  if ('的了着过性地得'.indexOf(c.charAt(c.length - 1)) >= 0) return false;
  if ('点摇皱笑看望转站坐走开叹想应回低轻大小冷喊说道问答叫哭愣瞪头'.indexOf(c.charAt(c.length - 1)) >= 0) return false;
  return true;
}
function sentAt(text, pos){
  var a = pos, b = pos;
  while (a > 0 && '。！？!?\n'.indexOf(text.charAt(a - 1)) < 0) a--;
  while (b < text.length && '。！？!?\n'.indexOf(text.charAt(b)) < 0) b++;
  if (b < text.length && text.charAt(b) !== '\n') b++;
  return text.slice(a, b).replace(/^[\s“”"‘’']+/, '').trim();
}
function analyzeBook(book){
  var chapters = (book && book.chapters) || [];
  var manual = (book && book.manual) || {};
  var votes = {};
  chapters.forEach(function(ch){
    var text = ch.text || '';
    VERB_RE.lastIndex = 0; var m;
    while ((m = VERB_RE.exec(text))){
      var idx = m.index;
      for (var k = 2; k <= 4; k++){
        if (idx < k) continue;
        var cand = text.substr(idx - k, k);
        if (validName(cand)) votes[cand] = (votes[cand] || 0) + 1;
      }
    }
    var re2 = /(?:名叫|叫做|叫作)([\u4e00-\u9fa5]{2,4})/g;
    while ((m = re2.exec(text))){ if (validName(m[1])) votes[m[1]] = (votes[m[1]] || 0) + 2; }
  });
  var mergedFrom = {};
  Object.keys(manual).forEach(function(to){ (manual[to] || []).forEach(function(from){ mergedFrom[from] = to; }); });
  var names = Object.keys(votes).filter(function(n){ return votes[n] >= 2 && !mergedFrom[n]; });
  Object.keys(manual).forEach(function(to){ if (names.indexOf(to) < 0 && !mergedFrom[to]) names.push(to); });

  var fullText = chapters.map(function(c){ return c.text || ''; }).join('\n');
  var aliasOf = {};
  if (names.length){
    var NP0 = names.slice().sort(byLenDesc).map(escRe).join('|');
    function addAlias(n, a){
      a = String(a || '').replace(/[，。、；：！？,.;:!?\s]/g, '');
      if (!a || a.length > 4 || a === n) return;
      if (names.indexOf(a) >= 0 || mergedFrom[a]) return;
      for (var i = 0; i < a.length; i++) if ('的了是在和与把被就都也又还只吗呢吧啊他她它我你们这那哪着过地得个之其么'.indexOf(a.charAt(i)) >= 0) return;
      var arr = aliasOf[n] || (aliasOf[n] = []);
      if (arr.indexOf(a) < 0) arr.push(a);
    }
    var ra = new RegExp('(' + NP0 + ')(?:的)?(?:绰号|外号|别名)(?:叫做|叫|是|为)?[“"「『]?([\\u4e00-\\u9fa5]{1,4})', 'g');
    var m;
    while ((m = ra.exec(fullText))) addAlias(m[1], m[2]);
    var rb = new RegExp('(?:都|常|总|大伙|大家)(?:叫|喊|称)(' + NP0 + ')[“"「『]([^”"」』]{1,4})[”"」』]', 'g');
    while ((m = rb.exec(fullText))) addAlias(m[1], m[2]);
  }
  // manual aliases and merged canonical names
  names.forEach(function(n){ (manual[n] || []).forEach(function(f){ var arr = aliasOf[n] || (aliasOf[n] = []); if (arr.indexOf(f) < 0) arr.push(f); }); });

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
  if (TOK_SRC){
    chapters.forEach(function(ch, ci){
      var text = ch.text || '', re = new RegExp(TOK_SRC, 'g'), m;
      while ((m = re.exec(text))){
        var id = aliasMap[m[0]];
        if (!id) continue;
        counts[id] = (counts[id] || 0) + 1;
        var cmap = chCounts[id] || (chCounts[id] = {});
        cmap[ci] = (cmap[ci] || 0) + 1;
        if (!first[id]) first[id] = {ch: ci, quote: sentAt(text, m.index)};
      }
    });
  }
  var chars = names.filter(function(n){ return counts[n] > 0; }).map(function(n){
    return {id: n, name: n, aliases: (aliasOf[n] || []).slice(), count: counts[n], first: first[n] || null};
  });
  chars.sort(function(a, b){ return b.count - a.count || ((a.first && a.first.ch || 0) - (b.first && b.first.ch || 0)); });
  var byId = {};
  chars.forEach(function(c){ byId[c.id] = c; });

  var facts = [], factIdx = {}, co = [], coIdx = {};
  if (names.length){
    var NP = names.slice().sort(byLenDesc).map(escRe).join('|');
    var RP = RELS.slice().sort(byLenDesc).map(escRe).join('|');
    var re1s = '(' + NP + ')(?:是|乃是|正是|就是|乃|为)(' + NP + ')的(' + RP + ')';
    var re2s = '(' + NP + ')的(' + RP + ')(?:是|叫|名叫|正是|乃是|为)(' + NP + ')';
    chapters.forEach(function(ch, ci){
      var text = ch.text || '';
      var sentRe = /[^。！？!?…\n]+[。！？!?…]*/g, sm;
      while ((sm = sentRe.exec(text))){
        var s = sm[0], quote = s.replace(/^[\s“”"‘’']+/, '').trim();
        if (!quote) continue;
        var re1 = new RegExp(re1s, 'g'), m;
        while ((m = re1.exec(s))){
          var sub = m[1], obj = m[2], rel = m[3];
          if (sub !== obj) addFact(sub, obj, rel, ci, quote);
        }
        var re2 = new RegExp(re2s, 'g');
        while ((m = re2.exec(s))){
          var sub2 = m[3], obj2 = m[1], rel2 = m[2];
          if (sub2 !== obj2) addFact(sub2, obj2, rel2, ci, quote);
        }
        if (TOK_SRC){
          var ids = {}, tre = new RegExp(TOK_SRC, 'g'), tm;
          while ((tm = tre.exec(s))){ var id = aliasMap[tm[0]]; if (id) ids[id] = 1; }
          var idl = Object.keys(ids).sort();
          for (var i = 0; i < idl.length; i++) for (var j = i + 1; j < idl.length; j++){
            var a = idl[i], b = idl[j], k = a + '|' + b;
            if (!coIdx[k]){ coIdx[k] = co.length; co.push({a: a, b: b, n: 0, ch: ci, quote: quote}); }
            co[coIdx[k]].n++;
          }
        }
      }
    });
  }
  function addFact(sub, obj, rel, ci, quote){
    var key = sub + '|' + rel + '|' + obj;
    if (!factIdx[key]){ factIdx[key] = facts.length; facts.push({sub: sub, obj: obj, rel: rel, ev: []}); }
    var f = facts[factIdx[key]];
    if (f.ev.length < 4 && !f.ev.some(function(x){ return x.quote === quote; })) f.ev.push({ch: ci, quote: quote});
  }
  co.sort(function(a, b){ return b.n - a.n; });
  var model = {chars: chars, byId: byId, facts: facts, co: co, aliasMap: aliasMap, tokens: tokens, _src: TOK_SRC, names: names, chCounts: chCounts};
  return model;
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
  chs.forEach(function(ch, ci){
    var text = ch.text || '';
    var cList = [];
    chars.forEach(function(c){
      var n = (chCounts[c.id] || {})[ci] || 0;
      if (n > 0) cList.push({id: c.id, name: c.name, n: n});
    });
    cList.sort(function(a, b){ return b.n - a.n; });
    var fl = (factByCh[ci] || []).slice(0, 4);
    var sents = [], sm, sre = /[^。！？!?…\n]+[。！？!?…]*/g;
    while ((sm = sre.exec(text))){
      var ss = sm[0].replace(/^[\s“”"‘’'「『]+|[\s]+$/g, '');
      if (ss.length < 8 || ss.length > 96) continue;
      var score = 0, nIds = 0;
      if (model._src){
        var ids = {}, tre = new RegExp(model._src, 'g'), tm;
        while ((tm = tre.exec(ss))){ var tid = model.aliasMap[tm[0]]; if (tid) ids[tid] = 1; }
        nIds = Object.keys(ids).length;
      }
      if (nIds) score += 2 + Math.min(2, nIds - 1);
      if (CUE.test(ss)) score += 1;
      if (/(?:是|乃是|正是|就是|为)[^，。]{1,8}的|的[^，。]{1,4}(?:是|叫|正是)/.test(ss)) score += 1;
      if (!nIds && chars.length) score -= 2;
      sents.push({q: ss, i: sm.index, score: score});
    }
    fl.forEach(function(x){
      var evq = _storyNorm((x.fact.ev[0] && x.fact.ev[0].quote) || '');
      if (!evq) return;
      sents.forEach(function(x2){
        var q2 = _storyNorm(x2.q);
        if (q2 === evq || (q2.length >= 8 && evq.indexOf(q2) >= 0)) x2.score += 3;
      });
    });
    var minScore = chars.length ? 3 : 1;
    var ranked = sents.filter(function(x){ return x.score >= minScore; }).sort(function(a, b){ return b.score - a.score || a.i - b.i; });
    if (!ranked.length){
      var best = sents.slice().sort(function(a, b){ return b.score - a.score || a.i - b.i; })[0];
      if (best && best.score > 0) ranked = [best];
    }
    var pick = ranked.slice(0, 3).sort(function(a, b){ return a.i - b.i; });
    var seen = {}, keys = [];
    pick.forEach(function(x){ if (!seen[x.q]){ seen[x.q] = 1; keys.push(x.q); } });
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
function reanalyze(){ MODEL = analyzeBook(BOOK); GINFO = null; }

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
  box.innerHTML = '<div class="welcome">'
    + '<div class="w-mark"><span class="leaf"></span>Emendleaf</div>'
    + '<h1>' + T('一本会帮你看清“谁是谁”的轻量阅读器', 'A light reader that helps you keep track of who’s who') + '</h1>'
    + '<p>' + T('导入 <b>TXT</b>、<b>EPUB</b> 或 <b>ZIP</b> 压缩包（解开逐本导入），舒适地读；正文里的人名会自动标出来，点一下就是人物卡与关系证据；「脉络」按章摘录出场人物、关系线索与关键句。支持就地改错字、查找替换、人名全书统一，修改前自动留原始备份。',
        'Import a <b>TXT</b>, <b>EPUB</b> or a <b>ZIP</b> archive (unpacked book by book) and read comfortably. Names in the text are marked automatically — click one for its character card and the evidence behind each relation; “Story” outlines each chapter’s cast, relation clues and key lines. Fix typos in place, find &amp; replace, unify a name across the book; the original is backed up before your first change.') + '</p>'
    + '<div class="w-btns"><button class="btn primary" data-act="import">' + T('导入一本书', 'Import a book') + '</button><button class="btn" data-act="addDemoOpen">' + T('打开示例书《雾川夜航》', 'Open the sample book') + '</button><button class="btn" data-act="shelf">' + T('书架', 'Shelf') + '</button></div>'
    + '<p class="w-note">' + T('v0.6 原型 · 平时离线：不注册、不收集、不上传 · 只有点「检查更新」，或你配置后点「AI 改稿」时才联网', 'v0.6 preview · offline by default: no sign-up, no tracking, nothing uploaded · online only when you press “Check for updates”, or “AI rewrite” after you configure it') + '</p>'
    + '<p class="w-note w-sign"><button class="lnk" data-act="doc" data-doc="open">' + T('© 2026 永远的兰兰（Lanlan Eternal）· MIT 开源许可 · 保留署名', '© 2026 Lanlan Eternal · MIT licence · attribution kept') + '</button></p>'
    + '</div>';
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
  else paras.forEach(function(p, i){ html += '<p class="para" data-p="' + i + '">' + paraHTML(p) + '</p>'; });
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
  if (instant){
    inner.style.transition = 'none';
    inner.style.transform = 'translateX(' + (-cur.page * step) + 'px)';
    void inner.offsetWidth;
    inner.style.transition = '';
  } else {
    inner.style.transform = 'translateX(' + (-cur.page * step) + 'px)';
  }
  inner.setAttribute('data-page', String(cur.page));
}
function goPage(p){
  if (!BOOK || S.mode !== 'paged') return;
  if (p < 0) p = 0; if (p > cur.pages - 1) p = cur.pages - 1;
  if (p === cur.page) return;
  hidePop(); clearNameOn();
  cur.page = p; applyPage(false); updateBar(); saveProgressSoon();
}
function nextPg(){
  if (!BOOK) return;
  if (S.mode !== 'paged'){ nextCh(); return; }
  if (cur.page < cur.pages - 1) goPage(cur.page + 1);
  else if (cur.ch < BOOK.chapters.length - 1) goChapter(cur.ch + 1);
  else toast(T('已经是最后一页了', 'Already on the last page.'));
}
function prevPg(){
  if (!BOOK) return;
  if (S.mode !== 'paged'){ prevCh(); return; }
  if (cur.page > 0) goPage(cur.page - 1);
  else if (cur.ch > 0){
    goChapter(cur.ch - 1);
    if (S.mode === 'paged'){ cur.page = cur.pages - 1; applyPage(true); updateBar(); saveProgressSoon(); }
  }
}
function goChapter(i){
  if (!BOOK) return;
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
  if (txt === '') arr.splice(pIdx, 1); else arr[pIdx] = txt;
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
}
function openSide(tab){
  if (!BOOK){ toast(T('先导入或打开一本书', 'Import or open a book first.')); return; }
  if (SIDE_OPEN && SIDE_TAB === tab){ closeSide(); return; }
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
  var names = chars.map(function(c){ return c.id; });
  var pairs = buildPairs(MODEL);
  var center = (MODEL.byId[S.graphCenter] ? S.graphCenter : names[0]);
  var W = 380, H = 430, pos;
  if (S.graphMode === 'circle') pos = layoutCircle(names, W, H);
  else if (S.graphMode === 'star') pos = layoutStar(names, pairs, center, W, H);
  else if (S.graphMode === 'tree') pos = layoutTree(names, pairs, center, W, H);
  else pos = layoutForce(names, pairs, W, H);

  var pairSet = {};
  pairs.forEach(function(p){ pairSet[p.key] = 1; });
  GCO = (MODEL.co || []).filter(function(c){ return c.n >= 2 && !pairSet[pairKey(c.a, c.b)]; }).slice(0, 10);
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
  info.innerHTML = T('点<b>人物</b>看卡片，点<b>实线</b>看原文依据。<br>实线＝原文「A 是 B 的某某」抽出的明确关系（线上短词是 A 对 B 的关系词）；虚线＝同场推测，只表示常出现在同一句，不等于有关系。',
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
    + '<div class="pop-row"><button class="btn small" data-act="centerGo" data-cid="' + escAttr(id) + '">' + T('关系图居中', 'Center in map') + '</button><button class="btn small" data-act="findGo" data-cid="' + escAttr(id) + '">' + T('查找此人', 'Find this name') + '</button></div>'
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
    if (BOOK.format !== 'epub'){ toast(T('这不是 EPUB 书；TXT 书请导出 TXT', 'This is not an EPUB book; export it as TXT instead.')); return; }
    downloadBytes(safeName(BOOK.title) + T('-修订版.epub', '-revised.epub'), buildEpub(BOOK), 'application/epub+zip');
    toast(T('已导出修订版 EPUB（按当前文字重新排版）', 'Exported the revised EPUB (re-typeset from the current text).'));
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
    '<p class="muted">Emendleaf 0.6 · 轻量辅助阅读器 · 单文件 HTML / Windows 桌面版 / 安卓 APK</p>'
    + '<h3>三步上手</h3><ol>'
    + '<li><b>导入</b>：点顶栏「导入」选 TXT、EPUB 或 ZIP 压缩包（ZIP 会解开逐本导入；也可以把文件直接拖进窗口）；已有的书在「书架」里。</li>'
    + '<li><b>阅读</b>：默认翻页——<b>点屏幕左半边上一页、右半边下一页</b>（手机上也可以左右滑动；底栏「上一页 / 下一页」和键盘 <span class="kbd">←</span> <span class="kbd">→</span>、<span class="kbd">PageUp</span> <span class="kbd">PageDown</span>、空格同样能翻）。滚动模式用方向键切章，<span class="kbd">PageUp</span> <span class="kbd">PageDown</span> 翻动。「排版」里可改滚动/翻页、单双栏、字号、行距、段距、字体、主题（浅色、深色与多种护眼底色）、纸张宽度，以及界面语言（中文 / English）。</li>'
    + '<li><b>辅助阅读</b>：正文人名会自动标出，<b>点名字</b>弹出人物卡；顶栏「人物」看名单，「关系」看关系图——实线是原文明确关系，点线看原文句子；虚线是同场推测；「脉络」按章列出出场人物、关系线索与关键句（离线规则摘录，点一句跳回原文）。「查找」「修改」在同一个侧栏里。</li>'
    + '</ol>'
    + '<h3>改错字与修订</h3><ul>'
    + '<li>正文里<b>双击任意一段</b>（手机 / 触屏上<b>长按段落约半秒</b>）即可就地改字（只改文字），点「保存修改」；Esc 取消。翻页模式下手机不靠双击改字，连续快速点屏是翻页。</li>'
    + '<li>「修改」面板：查找替换、人名全书统一、下载原始备份、一键还原原始文本。</li>'
    + '<li><b>AI 改稿（可选）</b>：在「更多 → AI 改稿设置」里填自己的 OpenAI 兼容接口与密钥；改字时点「✦ AI 改稿」，只把<b>正在改的这一段</b>发给这个接口，给出建议后你看过再决定采纳。不填、不点就完全不联网。</li>'
    + '<li>「更多」里可导出 TXT、修订版 EPUB、人物关系 Markdown、故事脉络 Markdown、原始备份。</li>'
    + '</ul>'
    + '<h3>鼠标与快捷键</h3><ul>'
    + '<li>翻页模式：点阅读区左半边上一页、右半边下一页（电脑上点纸页左侧 / 右侧留白也可以）；<span class="kbd">←</span> <span class="kbd">→</span> <span class="kbd">↑</span> <span class="kbd">↓</span> <span class="kbd">PageUp</span> <span class="kbd">PageDown</span> <span class="kbd">空格</span> 翻页；滚动模式：<span class="kbd">←</span> <span class="kbd">→</span> 切换上下章。</li>'
    + '<li>Esc：关闭弹窗 / 人物卡 / 侧栏，取消正在进行的就地编辑。</li>'
    + '</ul>'
    + '<h3>数据与隐私</h3>'
    + '<p>所有文字、解析、分析与修改都在本机完成。<b>平时不发起任何网络请求</b>：不注册、不登录、不统计。只在你主动做两件事时才联网：一是在「更多 → 关于 Emendleaf」里点「检查更新」，读取一次版本清单（约 100 KB，不传书、不带设备标识）；二是你在「更多 → AI 改稿设置」里自己填了接口，并在改字时点了「✦ AI 改稿」并确认，这时只把<b>正在改的那一段</b>发给你填的接口（不发全书、不发其它段落、不带设备标识）。不配置、不点击就一个请求都没有；点「下载」由系统浏览器打开官方发布页。数据存本机 IndexedDB / localStorage，AI 密钥单独存在本机 localStorage 里、不进导出文件；换浏览器、换设备或清缓存前请先导出需要的书或备份。</p>'
    + '<p class="sign">© 永远的兰兰（Lanlan Eternal）</p>',
    '<p class="muted">Emendleaf 0.6 · a light reading companion · single-file HTML / Windows desktop build / Android APK</p>'
    + '<h3>Three steps</h3><ol>'
    + '<li><b>Import</b>: click “Import” on the top bar and choose a TXT, EPUB or ZIP archive (ZIP archives are unpacked book by book; you can also drag a file into the window). Books already here are in “Shelf”.</li>'
    + '<li><b>Read</b>: page-turning is the default — <b>tap the left half of the screen for the previous page, the right half for the next</b> (on a phone you can also swipe left / right; “Prev / Next” on the bottom bar and the <span class="kbd">←</span> <span class="kbd">→</span>, <span class="kbd">PageUp</span> <span class="kbd">PageDown</span> and Space keys work too). In scroll mode the arrows switch chapters and <span class="kbd">PageUp</span> <span class="kbd">PageDown</span> scroll. “Layout” lets you change scroll/paged, one or two columns, font size, line height, paragraph gap, typeface, theme (light, dark and several eye-care tints), page width and the interface language (中文 / English).</li>'
    + '<li><b>Reading aids</b>: names in the text are marked automatically — <b>click a name</b> for its character card. “People” on the top bar lists everyone; “Relations” draws the map: solid lines are explicit relations from the text (click one to see the sentence), dashed lines are co-mention guesses; “Story” outlines each chapter’s cast, relation clues and key lines (rule-based excerpts — click a line to jump back). “Find” and “Edit” live in the same side panel.</li>'
    + '</ol>'
    + '<h3>Fixing typos &amp; revising</h3><ul>'
    + '<li><b>Double-click any paragraph</b> in the text to edit it in place (text only), then click “Save”; press Esc to cancel. On a phone / touch screen, <b>press and hold a paragraph for about half a second</b> instead — in paged mode quick repeated taps turn pages rather than start an edit.</li>'
    + '<li>The “Edit” panel has find &amp; replace, unify-a-name across the book, download the original backup and restore the original text in one click.</li>'
    + '<li><b>AI rewrite (optional)</b>: enter your own OpenAI-compatible endpoint and key in “More → AI rewrite settings”; while editing a paragraph, press “✦ AI rewrite” and only <b>that paragraph</b> is sent to your endpoint. You see the suggestion and decide whether to accept. Configure nothing, press nothing — no network at all.</li>'
    + '<li>“More” exports the book as TXT, a revised EPUB, a character-map Markdown file, a story-outline Markdown file, and the original backup.</li>'
    + '</ul>'
    + '<h3>Mouse &amp; keyboard</h3><ul>'
    + '<li>Paged mode: click the left half of the reading area for the previous page, the right half for the next (on a computer the left / right margins beside the page work too); <span class="kbd">←</span> <span class="kbd">→</span> <span class="kbd">↑</span> <span class="kbd">↓</span> <span class="kbd">PageUp</span> <span class="kbd">PageDown</span> <span class="kbd">Space</span> turn pages; scroll mode: <span class="kbd">←</span> <span class="kbd">→</span> go to the previous / next chapter.</li>'
    + '<li>Esc closes a dialog, character card or the side panel, and cancels an in-place edit.</li>'
    + '</ul>'
    + '<h3>Data &amp; privacy</h3>'
    + '<p>All text, parsing, analysis and edits are done on this device. <b>No network requests are made by default</b>: no sign-up, no login, no analytics. Only two things you do yourself go online: pressing “Check for updates” in “More → About Emendleaf” fetches the version list once (about 100 KB; no book, no device identifiers); and if you enter your own endpoint in “More → AI rewrite settings” and press “✦ AI rewrite” while editing and confirm, only <b>the paragraph you are editing</b> is sent to that endpoint (not the book, not other paragraphs, no device identifiers). Configure nothing, press nothing — no request at all. Download opens the official release page in your system browser. Data is kept in the local IndexedDB / localStorage; the AI key is kept separately in local storage and never written to exports — export the books or backups you need before switching browsers or devices, or clearing site data.</p>'
    + '<p class="sign">© 永远的兰兰 (Lanlan Eternal)</p>'
  ] },
  faq: { title: ['常见问题', 'FAQ'], html: [
    '<h3>支持什么格式？</h3><p>TXT（UTF-8 / UTF-16 / GB18030 自动识别）、EPUB（按书脊顺序抽取文字，自动分章）和纯文本的 MD。也可以把 <b>ZIP 压缩包</b>直接当「书箱」导入：包里的 TXT / MD / EPUB 会逐个解开导入，图片、系统缩略图这类非书文件自动略过；带密码、ZIP64 或压缩包套压缩包的要先手动解压。RAR / 7Z / PDF 暂不支持，会明确提示「请先解压再导入」。EPUB 的图片、复杂排版暂不还原；导出「修订版 EPUB」时按当前文字重新生成一本新 EPUB，不会碰你的原文件。</p>'
    + '<h3>人物是怎么识别出来的？</h3><p>完全离线：常见姓氏 + 对话/动作提示词前的姓名出现次数统计；别名来自「绰号叫…」「都叫某某…」这类句式。不是大模型，不联网；可能出现漏识或误识，可在人物卡里合并被误拆的人、用「修改」统一人名。</p>'
    + '<h3>关系准吗？</h3><p>明确关系只抽取「A 是 B 的某某」「A 的某某是 B」这类句子，并附原文原句，点一下就能跳回原文。关系图里的<b>虚线</b>只是同场推测（常出现在同一句），不等于真的有关系。重要人物设定请以原文为准。</p>'
    + '<h3>「脉络」是怎么来的？</h3><p>按章列出出场人物、把本章第一次出现的明确关系作为线索，再从原文里挑出最多 3 句关键句——全部是离线规则摘录，<b>不是完整摘要</b>，会漏掉线索，也不能代替读原文；点任意一句可以跳回原文核对。</p>'
    + '<h3>会改坏原书吗？</h3><p>不会直接写回你的文件：修改只发生在本机副本。第一次修改前会自动保留导入时的原始文本（可在「修改」或「更多」里下载原始备份，也可一键还原）。</p>'
    + '<h3>数据存在哪？</h3><p>IndexedDB（书架、正文、修改）与 localStorage（设置、进度）。清浏览器/应用数据会一起清掉；换设备前请导出需要的书或备份。</p>'
    + '<h3>有哪些主题和语言？</h3><p>「排版」里有 8 套配色：浅色系素纸、米黄、浅绿、雾蓝、暖粉，深色系夜间、墨黑、暮蓝；界面可在「排版 → 语言」里切换中文 / English。</p>'
    + '<h3>怎么这么小？</h3><p>这是一份单文件 HTML，不打包语音模型、不内置浏览器内核、不接在线 AI。Windows 桌面版用系统自带的 WebView2 装同一份 HTML；安卓版也有 APK，用系统 WebView 跑同一份页面。可选的自带密钥 AI 改稿默认关闭：不填接口、不点按钮就不联网，点了也只发正在改的那一段。</p>'
    + '<h3>为什么选了双栏 / 纸张宽度却没反应？</h3><p>屏幕太窄或纸张宽度不足时，双栏会自动降回单栏，以免每行只剩一两个字；窄屏上「排版」里的双栏与纸张宽度会直接灰掉并给出提示，放大窗口或换宽屏设备就能用。</p><h3>手机怎么翻页、怎么改错字？</h3><p>翻页模式下点屏幕左半边上一页、右半边下一页（也可左右滑）；长按正文段落约半秒进入就地改字（只改文字），点「保存修改」；「取消」或返回键退出。滚动模式仍可双击改字。</p>'
    + '<h3>怎么升级到最新版？</h3><p>打开「更多 → 关于 Emendleaf」，点<b>「检查更新 · 升级最新版」</b>：有新版本会直接给出这台设备对应的安装包（安卓 APK / Windows EXE / 单文件 HTML），点下载后由系统浏览器下载，再覆盖安装或替换旧文件即可——书架、设置与进度都会保留。平时不联网，只有点检查更新才读一次版本清单；也可以点「兰兰软件集」看全部工具和最新版本。</p>'
    + '<h3>「AI 改稿」要联网吗？安全吗？</h3><p>默认关闭，而且是<b>自备接口</b>：你在「更多 → AI 改稿设置」里填一个 OpenAI 兼容接口（DeepSeek、通义千问、Kimi、硅基流动等）和密钥；只有你在改字时点「✦ AI 改稿」并确认，才会把<b>正在改的那一段</b>发出去，不发全书、不带设备标识。密钥只存在本机，不写进导出文件；不填不点就一个请求都不发。模型给的是建议，采纳前由你过目，采纳后仍可「还原为原始文本」。</p>'
    + '<p class="sign">还有没写到的，请直接反馈；原型阶段按你的意见迭代。</p>',
    '<h3>Which formats are supported?</h3><p>TXT (UTF-8 / UTF-16 / GB18030 detected automatically), EPUB (text extracted in spine order and split into chapters) and plain-text Markdown. A <b>ZIP archive</b> also works as a book box: the TXT / MD / EPUB files inside are unpacked and imported one by one, while images and system thumbnails are skipped; password-protected, ZIP64 or nested archives need to be unpacked by hand first. RAR / 7Z / PDF are not supported yet — they are recognised and you are told to unpack them first. Images and complex layout inside EPUB are not restored yet; “Export revised EPUB” builds a fresh EPUB from the current text and never touches your original file.</p>'
    + '<h3>How are characters recognised?</h3><p>Fully offline: common Chinese surnames plus a count of names appearing in front of speech / action cues; aliases come from sentence patterns such as “nicknamed …” or “everyone calls him …”. No large language model, no network; misreads and misses happen — merge a split character in its card, or unify a name with “Edit”.</p>'
    + '<h3>How reliable are the relations?</h3><p>Explicit relations are only taken from sentences shaped like “A is B’s …” or “A’s … is B”, and each one comes with its original sentence — click it to jump back to the text. <b>Dashed</b> lines in the map are only co-mention guesses (often in the same sentence) and do not mean a real relation. For anything that matters, trust the text itself.</p>'
    + '<h3>How is the “Story” outline made?</h3><p>Per chapter it lists who appears, the explicit relations first stated there, and up to 3 key lines picked from the text — all excerpted by offline rules. It is <b>not a full summary</b>, will miss things, and is no substitute for the text; click any line to jump back and check it.</p>'
    + '<h3>Will it damage my book?</h3><p>No: edits go to the copy on this device, never back to your file. The text as imported is kept automatically before your first change (download it from “Edit” or “More”, or restore it in one click).</p>'
    + '<h3>Where is my data stored?</h3><p>IndexedDB (shelf, text, edits) and localStorage (settings, progress). Clearing browser or app data removes them too — export what you need before switching devices.</p>'
    + '<h3>Themes and languages?</h3><p>“Layout” offers 8 colour schemes: light — Paper, Sepia, Green, Mist, Rose; dark — Night, Ink, Dusk. Switch the interface between 中文 and English in “Layout → Language”.</p>'
    + '<h3>Why is it so small?</h3><p>It is one HTML file with no speech model, no bundled browser engine and no online AI. The Windows desktop build wraps the very same HTML in the system WebView2; an Android APK runs the same page in the system WebView. An optional bring-your-own-key AI rewrite is off by default: nothing is sent unless you fill in an endpoint and press it — and then only the paragraph you are editing.</p>'
    + '<h3>Why do two-column / page width do nothing?</h3><p>On a narrow window or with a narrow page width it falls back to one column so lines never end up with one or two characters. On a narrow screen the two-column and page-width controls in “Layout” are greyed out with a hint; enlarge the window or move to a wider screen to use them.</p><h3>How do I turn pages and fix typos on a phone?</h3><p>In paged mode tap the left half of the screen for the previous page and the right half for the next (swiping left / right works too). To edit a paragraph in place, press and hold it for about half a second, change the text, then tap “Save” (or “Cancel” / the back button). In scroll mode double-tap still edits.</p>'
    + '<h3>How do I upgrade to the latest version?</h3><p>Open “More → About Emendleaf” and press <b>“Check for updates”</b>. When a newer version exists it offers the package for this device (Android APK / Windows EXE / single-file HTML); pressing download opens your system browser, then install over the old copy or replace the old file — your shelf, settings and progress stay. The app is offline by default: only a manual check fetches the version list once. “Lanlan’s software collection” opens the full catalogue with the latest versions.</p>'
    + '<h3>Does “AI rewrite” need the internet? Is it safe?</h3><p>It is off by default and works as a <b>bring-your-own-key</b> feature: you enter an OpenAI-compatible endpoint (DeepSeek, Qwen, Kimi, SiliconFlow, etc.) and key in “More → AI rewrite settings”. Only when you press “✦ AI rewrite” while editing and confirm is <b>the paragraph you are editing</b> sent out — not the book, no device identifiers. The key stays on this device and is never written into exports; configure nothing, press nothing — no request at all. The model only suggests: you review it before accepting, and the original can still be restored afterwards.</p>'
    + '<p class="sign">Anything not covered here? Just ask — this is a preview and changes with your feedback.</p>'
  ] },
  disclaimer: { title: ['免责声明', 'Disclaimer'], html: [
    '<p>本软件为本地电子书阅读与辅助整理工具（原型版本），不是任何阅读平台或作品的官方产品，与任何第三方品牌无关联。</p>'
    + '<p>人物识别、关系抽取与同场推测均由离线规则自动生成，<b>可能存在错误、遗漏或误读</b>，仅作为阅读时的辅助线索，不构成对原作的权威解读；修改、导出前请自行核对并保留原始文件。</p>'
    + '<p>软件不下载、不分发版权内容；导入的书籍内容由使用者自行提供，请支持正版、遵守当地法律法规。</p>'
    + '<p>软件按「现状」提供（MIT 许可），作者不对使用后果承担责任。使用即表示理解以上说明。</p>'
    + '<p>本软件以 MIT 许可开源，版权与署名：© 2026 永远的兰兰（Lanlan Eternal）。再分发或改编时请保留版权声明、许可声明与作者署名。</p>'
    + '<p class="sign">© 永远的兰兰（Lanlan Eternal）</p>',
    '<p>This software is a local e-book reader and study aid (preview build). It is not an official product of any reading platform or work, and is not affiliated with any third-party brand.</p>'
    + '<p>Character recognition, relation extraction and co-mention guesses are produced automatically by offline rules and <b>may be wrong, incomplete or misleading</b>. They are reading hints only and not an authoritative reading of the work; check and keep your original files before editing or exporting.</p>'
    + '<p>The software does not download or distribute copyrighted content; the books you import are supplied by you. Please support lawful, licensed copies and follow the laws of your jurisdiction.</p>'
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
    + '<li>页面、样式、人物与关系分析规则、ZIP / EPUB 解析、故事脉络摘录、打包与自检脚本均为原创实现，同样以 MIT 授权。</li>'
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
    + '<li>The page, styles, character and relation rules, ZIP / EPUB parsing, story-outline extraction, build and self-check scripts are original work, also MIT-licensed.</li>'
    + '</ul>'
    + '<p class="sign">© 2026 永远的兰兰 (Lanlan Eternal)</p>'
  ] },
  about: { title: ['关于 Emendleaf', 'About Emendleaf'], html: [
    '<p><b>Emendleaf</b>（emend 校订 + leaf 书页）是一个轻量辅助阅读器：排版够舒服，人物卡与关系图帮你随时看清“谁是谁”，还能就地把错字改掉；「脉络」按章摘录出场人物、关系线索与关键句。</p>'
    + '<h3>版本</h3><p>v0.6.0 原型 · 单文件 HTML（约 250 KB）· Windows 桌面版 / 安卓 APK · 平时离线 · 中文 / English</p>'
    + '<h3>体积目标</h3><p>单文件 HTML、Windows 桌面版、Android APK 都要比同类商业阅读器小：不打包语音模型、不内置浏览器内核，只做阅读与辅助整理。</p>'
    + '<h3>隐私口径</h3><p><b>平时不发起任何网络请求</b>：不注册、不登录、不统计、不收集、不传内容。只在你主动做两件事时才联网：点「检查更新」时读取一次版本清单（约 100 KB，只说「我要最新版号」，不传书、不带设备标识）；以及你自己在「更多 → AI 改稿设置」里填了接口、又在改字时点了「AI 改稿」并确认时，只把正在改的那一段发给你填的接口。不配置、不点击就一个请求都没有；点下载由系统浏览器打开官方发布页。所有解析、人物分析、修改与导出都在本机完成。人物与关系来自离线规则，不是在线大模型。</p>'
    + '<h3>许可与署名</h3><p><b>MIT License</b> · © 2026 永远的兰兰（Lanlan Eternal）· 永久免费</p>'
    + '<p class="muted">MIT 许可允许任何人免费使用、复制、修改、合并、发布、分发、再授权及销售本软件，<b>唯一的强制义务是保留版权声明与许可声明</b>：「© 2026 永远的兰兰（Lanlan Eternal）」署名与界面里的作者署名请勿移除或替换；软件按「现状」提供，不附带任何担保。完整 MIT 全文见「开源与许可」。</p>'
    + '<p class="sign">名字取“会校订的书页”。原型阶段，功能和措辞都会继续改。</p>',
    '<p><b>Emendleaf</b> (emend + leaf) is a light reading companion: comfortable typesetting, character cards and a relations map that keep “who’s who” at hand, and typo fixes right where you read; “Story” outlines each chapter’s cast, relation clues and key lines.</p>'
    + '<h3>Version</h3><p>v0.6.0 preview · single-file HTML (about 250 KB) · Windows desktop build / Android APK · offline by default · 中文 / English</p>'
    + '<h3>Size goal</h3><p>The single-file HTML, the Windows desktop build and the Android APK all aim to stay smaller than comparable commercial readers: no speech model, no bundled browser engine — just reading and study aids.</p>'
    + '<h3>Privacy</h3><p><b>No network requests are made by default</b>: no sign-up, no login, no analytics, no collection, nothing uploaded. Only two things you do yourself go online: pressing “Check for updates” fetches the version list once (about 100 KB; it just asks for the latest version number — no book, no device identifier); and if you enter your own endpoint in “More → AI rewrite settings” and press “AI rewrite” while editing and confirm, only the paragraph you are editing is sent to that endpoint. Configure nothing, press nothing — no request at all. Download opens the official release page in your system browser. Parsing, character analysis, editing and export all happen on this device. Characters and relations come from offline rules, not an online model.</p>'
    + '<h3>Licence &amp; attribution</h3><p><b>MIT License</b> · © 2026 永远的兰兰 (Lanlan Eternal) · free of charge</p>'
    + '<p class="muted">The MIT licence lets anyone use, copy, modify, merge, publish, distribute, sublicense and sell the software free of charge; <b>the only mandatory condition is keeping the copyright and licence notices</b>: do not remove or replace the credit “© 2026 永远的兰兰 (Lanlan Eternal)” or the author credit shown in the interface. The software is provided “as is”, without warranty of any kind. Full MIT text: see “Open source &amp; licence”.</p>'
    + '<p class="sign">Named for “a leaf that emends”. This is a preview — features and wording will keep changing.</p>'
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
  BOOK = rec; cur.edit = null; hidePop();
  try{ reanalyze(); }catch(e){ MODEL = {chars:[],byId:{},facts:[],co:[],aliasMap:{},tokens:[],_src:'',names:[]}; }
  FIND = []; GINFO = null; cur.frac = 0;
  var pr = loadProgress(id) || {ch: 0, page: 0, frac: 0};
  cur.ch = Math.max(0, Math.min(pr.ch || 0, Math.max(0, BOOK.chapters.length - 1)));
  cur.page = 0;
  closeModal(); closeDrops(); closeSide();
  try{ localStorage.setItem(LAST_KEY, id); }catch(e){}
  renderReader(false);
  if (S.mode === 'paged'){ cur.page = Math.max(0, Math.min(pr.page || 0, cur.pages - 1)); applyPage(true); updateBar(); }
  else { var box = $('#reader'); box.scrollTop = (pr.frac || 0) * Math.max(0, box.scrollHeight - box.clientHeight); cur.frac = pr.frac || 0; updateBar(); }
  updateTitle();
  if (SIDE_OPEN){ renderPane(SIDE_TAB); }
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
  if (key === 'mode' || key === 'font' || key === 'width' || key === 'cols' || key === 'lh' || key === 'ps') S[key] = (key === 'cols' ? parseInt(val, 10) : (key === 'ps' ? parseFloat(val) : val));
  else if (key === 'lang'){ S.lang = (val === 'en' ? 'en' : 'zh'); applySettings(); saveSettings(); applyLang(); return; }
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
      var keep = {coShow: S.coShow, graphMode: S.graphMode, graphCenter: S.graphCenter, lang: S.lang};
      S = {}; for (var k in DEF) S[k] = DEF[k];
      S.coShow = keep.coShow; S.graphMode = keep.graphMode; S.graphCenter = keep.graphCenter; S.lang = keep.lang;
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
    else if (t.id === 'file'){
      // 先拷成数组再清空 value：FileList 是实时的，value='' 会立刻把它清空（0.4.0 导入没反应的原因）
      var files = Array.prototype.slice.call(t.files || []);
      t.value = '';
      if (files.length) importFiles(files);
    }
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
    if (S.mode !== 'paged') return;
    if (sup || popShown() || dropsOpen()) return;
    if (touch){
      if (Math.abs(dx) < 12 && Math.abs(dy) < 12 && dt < 650){
        var dir = readerZone(e.clientX, e.clientY);
        if (dir) tapTurn(dir);
      } else if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.4 && dt < 800){
        tapTurn(dx < 0 ? 1 : -1);
      }
    } else if (Math.abs(dx) < 6 && Math.abs(dy) < 6 && dt < 600){
      var dir2 = readerZone(e.clientX, e.clientY);
      if (dir2){
        TAP_TIMER = setTimeout(function(){
          TAP_TIMER = null;
          if (!BOOK || S.mode !== 'paged' || cur.edit !== null || MODAL_OPEN() || popShown() || dropsOpen()) return;
          try{ if (window.getSelection && String(window.getSelection()).length) return; }catch(err){}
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

  // find input enter
  document.addEventListener('keydown', function(e){
    var t = e.target; var tag = (t && t.tagName) ? t.tagName.toLowerCase() : '';
    if (tag === 'input' || tag === 'textarea' || tag === 'select' || (t && t.isContentEditable)){
      if (e.key === 'Enter' && t.id === 'findInput'){ e.preventDefault(); runFind(); }
      if (e.key === 'Escape'){ if (t.id === 'findInput'){ t.blur(); } }
      return;
    }
    if (e.key === 'Escape'){
      if (MODAL_OPEN()){ closeModal(); return; }
      var pop = $('#pop'); if (pop && !pop.classList.contains('hidden')){ hidePop(); return; }
      var openDrop = $('#typePop:not(.hidden), #menuPop:not(.hidden)'); if (openDrop){ closeDrops(); return; }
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
var VER = '0.6.0';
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
  'https://ghproxy.net/https://github.com/podcatcher962/'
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
  { name: ['DeepSeek', 'DeepSeek'], url: 'https://api.deepseek.com/chat/completions', model: 'deepseek-chat' },
  { name: ['通义千问', 'Qwen (DashScope)'], url: 'https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions', model: 'qwen-plus' },
  { name: ['Kimi', 'Kimi'], url: 'https://api.moonshot.cn/v1/chat/completions', model: 'moonshot-v1-8k' },
  { name: ['硅基流动', 'SiliconFlow'], url: 'https://api.siliconflow.cn/v1/chat/completions', model: 'deepseek-ai/DeepSeek-V3' }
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
    return '<button type="button" class="ai-chip" data-act="aiPreset" data-i="' + i + '">' + escHtml(LANG === 'en' ? p.name[1] : p.name[0]) + '</button>';
  }).join('');
  openModal(T('AI 改稿 · 接口设置（可选）', 'AI rewrite · endpoint settings (optional)'),
    '<p>' + T('这是<b>可选</b>功能，默认关闭：不填、不点「AI 改稿」，软件就不会发出任何 AI 请求。', 'This is <b>optional</b> and off by default: unless you fill it in and press “AI rewrite”, the app sends no AI requests at all.') + '</p>'
    + '<p>' + T('填一个 <b>OpenAI 兼容</b>接口（DeepSeek、通义千问、Kimi、硅基流动、本机 Ollama / LM Studio 等都行）。改字时只把<b>正在改的那一段</b>发给这个地址：不发全书、不带设备标识、不发其它段落。', 'Fill in an <b>OpenAI-compatible</b> endpoint (DeepSeek, Qwen, Kimi, SiliconFlow, local Ollama / LM Studio, etc.). When you rewrite, only <b>the paragraph you are editing</b> is sent to this address: not the whole book, no device identifiers, no other paragraphs.') + '</p>'
    + '<div class="ai-presets"><span class="muted">' + T('快捷填入：', 'Quick fill:') + '</span>' + chips + '</div>'
    + '<label class="ai-lab" for="aiUrl">' + T('接口地址', 'Endpoint URL') + '</label>'
    + '<input type="url" id="aiUrl" class="ai-in" placeholder="https://api.deepseek.com/chat/completions" value="' + escAttr(AI.url) + '" autocomplete="off" spellcheck="false">'
    + '<label class="ai-lab" for="aiModel">' + T('模型名', 'Model') + '</label>'
    + '<input type="text" id="aiModel" class="ai-in" placeholder="deepseek-chat" value="' + escAttr(AI.model) + '" autocomplete="off" spellcheck="false">'
    + '<label class="ai-lab" for="aiKey">' + T('API Key（本机模型可留空）', 'API key (leave empty for a local model)') + '</label>'
    + '<input type="password" id="aiKey" class="ai-in" placeholder="sk-…" value="' + escAttr(AI.key) + '" autocomplete="off" spellcheck="false">'
    + '<p class="muted ai-note">' + T('密钥只保存在这台设备的本地存储里：不进导出文件、不上传到别处，只在请求你填的接口时放在请求头里。公用电脑请不要保存。接口需要允许网页直接调用（跨域 CORS）；上面四个快捷项都支持。', 'The key stays in this device’s local storage only: not in exports, not sent anywhere else — it only goes in the request header to the endpoint you entered. Do not save it on a shared computer. The endpoint must allow browser calls (CORS); the four quick fills above do.') + '</p>'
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
  BOOK.chapters[req.ch].text = arr.join('\n');
  BOOK.modified = true; cur.edit = null; AI_REQ = null;
  afterMutation(T('已采纳 AI 建议并保存（原始备份已保留）', 'AI suggestion accepted and saved (original backup kept).'));
}

window.EL = {
  VERSION: '0.6.0',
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
  refresh: function(){ if (BOOK){ reanalyze(); renderReader(true); updateTitle(); } }
};

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
})();
