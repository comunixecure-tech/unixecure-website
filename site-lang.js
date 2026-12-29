/* 前台語系切換（中／英／日）。每一頁在 <head> 最前面載入，要早於其他會讀試算表的程式。
   1. 內容：試算表各分頁「語系」欄填「英」「日」的列，用代號對到「中」那一列，有填的格子就換掉，沒填的先顯示中文。
      做法是在讀試算表時先把資料換好，其他程式照樣只讀「中」的列，不用各自處理語系。
      「MOC 區塊」分頁沒有語系欄，改讀「內容（英）」「內容（日）」兩欄。
   2. 介面文字（選單、按鈕、頁尾、區塊標題…）：讀「介面文字」分頁，畫面上的中文整句相同就換掉，
      「{}」代表會變動的部分（例：共 {} 項）。沒列在分頁裡的字維持中文。
   目前語系存在 localStorage 的 ux-lang，也可以用網址 ?lang=en、?lang=ja、?lang=zh 指定 */
(function () {
  var SHEET = 'https://docs.google.com/spreadsheets/d/10muKVa2PGvPXsEP-07fZ1GzVV4pKK3DIxrxkDrC8xc8/gviz/tq?tqx=out:csv&headers=1&gid=';
  var UI_GID = 3105, UI_CACHE = 'ux_ui_text_v1';
  var HTML = { zh: 'zh-Hant', en: 'en', ja: 'ja' }, COL = { en: '英', ja: '日' };
  var store = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  var asked = new URLSearchParams(location.search).get('lang');
  if (HTML[asked]) store.set('ux-lang', asked);
  var lang = store.get('ux-lang');
  /* 後台的即時預覽編輯的是中文 */
  if (!HTML[lang] || /[?&]preview=1/.test(location.search) || window.name === 'ux-preview') lang = 'zh';
  /* 各頁把讀到的試算表存在瀏覽器，換語系時要清掉重讀 */
  if ((store.get('ux-lang-cache') || 'zh') !== lang) {
    try { Object.keys(localStorage).forEach(function (k) { if (k.indexOf('ux_sheet_') === 0) localStorage.removeItem(k); }); } catch (e) {}
    store.set('ux-lang-cache', lang);
  }
  window.UXLang = {
    current: lang,
    set: function (l) {
      if (!HTML[l] || l === lang) return;
      store.set('ux-lang', l);
      var u = new URL(location.href); u.searchParams.delete('lang');
      history.replaceState(null, '', u); location.reload();
    }
  };
  if (lang === 'zh') return;
  var root = document.documentElement, col = COL[lang], rawFetch = window.fetch && window.fetch.bind(window);
  root.lang = HTML[lang];

  function parseCsv(text) {
    var rows = [], row = [], cell = '', q = false;
    for (var i = 0; i < text.length; i++) {
      var c = text[i];
      if (q) { if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; } else if (c === '"') q = false; else cell += c; }
      else if (c === '"') q = true;
      else if (c === ',') { row.push(cell); cell = ''; }
      else if (c === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
      else if (c !== '\r') cell += c;
    }
    if (cell || row.length) { row.push(cell); rows.push(row); }
    return rows;
  }
  function toCsv(rows) { return rows.map(function (r) { return r.map(function (c) { return '"' + String(c || '').replace(/"/g, '""') + '"'; }).join(','); }).join('\n'); }

  /* 這些欄位三個語系共用，一律用「中」那一列的 */
  var SHARED = /^(狀態|語系|類別|防護領域|Logo|深色 Logo|圖示|底色主題|插圖網址|開始時間|結束時間|步驟)$|代號$|代稱$/;
  /* 搜尋用的欄位沒翻譯時留空，由頁面自己組標題，不要混中文 */
  var BLANK = /^SEO|^Meta /;
  function localize(csv) {
    var rows = parseCsv(csv), head = (rows[0] || []).map(function (h) { return h.trim(); }), iLang = head.indexOf('語系'), iSt = head.indexOf('狀態');
    var alt = head.indexOf('內容（' + col + '）'), main = head.indexOf('內容');
    if (alt > -1 && main > -1) rows.slice(1).forEach(function (r) { if ((r[alt] || '').trim() && (r[0] || '').trim() !== '狀態') r[main] = r[alt]; });
    if (iLang < 0) return toCsv(rows);
    var keys = head.map(function (h, i) { return /代號$|代稱$/.test(h) ? i : -1; }).filter(function (i) { return i > -1; });
    var keyOf = function (r) { return keys.map(function (i) { return (r[i] || '').trim().toLowerCase(); }).join('|'); };
    var by = {};
    rows.slice(1).forEach(function (r) {
      if ((r[iLang] || '').trim() === col && /^(已填寫|比照舊官網|待審核|完成)$/.test((r[iSt] || '').trim()) && keyOf(r).replace(/\|/g, '')) by[keyOf(r)] = r;
    });
    return toCsv(rows.filter(function (r, i) { return !i || !/^[英日]$/.test((r[iLang] || '').trim()); }).map(function (r, i) {
      var t = i && by[keyOf(r)];
      if (!t) return r;
      return head.map(function (h, k) { return SHARED.test(h) ? r[k] : (t[k] || '').trim() ? t[k] : BLANK.test(h) ? '' : r[k]; });
    }));
  }
  if (rawFetch) window.fetch = function (u, o) {
    if (typeof u !== 'string' || u.indexOf('/gviz/tq') < 0) return rawFetch(u, o);
    return rawFetch(u, o).then(function (r) {
      return r.ok ? r.text().then(function (t) { return new Response(localize(t), { status: 200, headers: { 'content-type': 'text/csv; charset=utf-8' } }); }) : r;
    });
  };

  /* ── 介面文字 ── */
  var dict = null, rules = [], HAN = /[\u3400-\u9fff]/, WIDE = /[\u3001-\u3011\uff01-\uff5e\u3400-\u9fff]/;
  var ATTR = ['title', 'aria-label', 'placeholder', 'alt', 'data-tip'];
  function norm(s) { return s.replace(/\s+/g, ' ').trim(); }
  function build(csv) {
    var rows = parseCsv(csv || ''), head = (rows[0] || []).map(function (h) { return h.trim(); }), a = head.indexOf('中文'), b = head.indexOf(lang === 'en' ? '英文' : '日文');
    if (a < 0 || b < 0) return;
    dict = {}; rules = [];
    rows.slice(1).forEach(function (r) {
      var k = norm(r[a] || ''), v = norm(r[b] || '');
      if (!k || !v) return;
      if (k.indexOf('{}') < 0) { dict[k] = v; return; }
      rules.push([new RegExp('^' + k.split('{}').map(function (x) { return x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }).join('(.+?)') + '$'), v, k.length]);
    });
    rules.sort(function (x, y) { return y[2] - x[2]; });
  }
  /* 程式組字時會用全形標點接起來，英文畫面換成半形 */
  function half(s) {
    if (lang !== 'en' || HAN.test(s)) return s;
    return s.replace(/([.?!])?。(?=\s*\S)/g, function (m, p) { return (p || '.') + ' '; }).replace(/([.?!])?。/g, function (m, p) { return p || '.'; })
      .replace(/：/g, ': ').replace(/、|，/g, ', ').replace(/（/g, ' (').replace(/）/g, ')').replace(/／/g, ' / ').replace(/｜/g, ' | ').replace(/ {2,}/g, ' ');
  }
  function tr(s, deep) {
    var k = norm(s);
    if (!k || !WIDE.test(k)) return s;
    var hit = dict[k];
    if (hit == null) for (var i = 0; i < rules.length && hit == null; i++) {
      var m = rules[i][0].exec(k), n = 1;
      if (m) hit = rules[i][1].replace(/\{\}/g, function () { var x = m[n++] || ''; return deep > 2 ? x : tr(x, (deep || 0) + 1); });
    }
    /* 「身分與存取、AI 安全」這種用頓號接起來的清單，每一段都有翻譯才一起換 */
    if (hit == null && k.indexOf('、') > 0) {
      var parts = k.split('、').map(function (x) { return dict[x.trim()]; });
      if (parts.every(Boolean)) hit = parts.join(lang === 'en' ? ', ' : '、');
    }
    return half(hit == null ? s : /^\s/.test(s) || /\s$/.test(s) ? (/^\s*/.exec(s)[0] + hit + /\s*$/.exec(s)[0]) : hit);
  }
  var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, NOSCRIPT: 1 }, done = new WeakMap();
  function text(n) {
    var p = n.parentNode;
    if (!p || SKIP[p.nodeName] || (p.closest && p.closest('[data-lang]')) || done.get(n) === n.data) return;
    var v = tr(n.data);
    if (lang === 'en' && v !== n.data) v = space(n, v);
    done.set(n, v);
    if (v !== n.data) n.data = v;
  }
  /* 中文標題常拆成「聯絡<em>我們</em>」兩段，英文要在中間補空格 */
  var INLINE = /^(EM|SPAN|STRONG|B|A|SMALL|#text)$/;
  function space(n, v) {
    var side = function (dir) {
      var x = n;
      while (x && !x[dir]) { x = x.parentNode; if (!x || !INLINE.test(x.nodeName)) return ''; }
      x = x && x[dir];
      return x && INLINE.test(x.nodeName) ? x.textContent : '';
    };
    var a = side('previousSibling'), b = side('nextSibling');
    if (/[^\s(]$/.test(a) && /^[A-Za-z0-9&(]/.test(v)) v = ' ' + v;
    if (/^[^\s,.)]/.test(b) && !/^，/.test(b) && /[^\s(]$/.test(v)) v += ' ';
    return v;
  }
  function attrs(e) { ATTR.forEach(function (a) { var v = e.getAttribute(a); if (v && WIDE.test(v)) { var t = tr(v); if (t !== v) e.setAttribute(a, t); } }); }
  function walk(n) {
    if (n.nodeType === 3) return text(n);
    if (n.nodeType !== 1) return;
    attrs(n);
    if (SKIP[n.nodeName]) return;
    for (var c = n.firstChild; c; c = c.nextSibling) walk(c);
  }
  var rawTitle = '', setTitle = '';
  function title() {
    if (document.title !== setTitle) rawTitle = document.title; /* 大標可能晚一點才換好，每次都從原本的標題重算 */
    var raw = rawTitle, t = tr(raw);
    if (t === raw && /[｜|]/.test(raw)) {
      var part = raw.split(/\s*[｜|]\s*/).map(function (x) { return [x, tr(x)]; });
      if (part.every(function (x) { return x[0] !== x[1] || !HAN.test(x[0]) || /[\u3040-\u30ff]/.test(x[0]); })) t = part.map(function (x) { return x[1]; }).join(' | ');
    }
    /* 產品頁的搜尋標題沒翻譯時，改用畫面上的大標 */
    if (HAN.test(t) && (lang === 'en' || !/[\u3040-\u30ff]/.test(t))) { var h = document.querySelector('h1'); if (h && (lang === 'en' ? !HAN.test(h.textContent) : !HAN.test(h.textContent) || /[\u3040-\u30ff]/.test(h.textContent))) t = norm(h.innerText || h.textContent) + ' | uniXecure'; }
    setTitle = t;
    if (t !== document.title) document.title = t;
  }
  function start() {
    walk(document.body); title();
    new MutationObserver(function (list) {
      list.forEach(function (m) {
        if (m.type === 'characterData') text(m.target);
        else if (m.type === 'attributes') attrs(m.target);
        else m.addedNodes.forEach(walk);
      });
      title();
    }).observe(root, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTR });
  }
  /* 換好字才顯示，避免先閃一下中文；試算表太慢或連不到時照樣顯示 */
  var hide = document.createElement('style');
  hide.textContent = 'body{visibility:hidden}';
  document.head.appendChild(hide);
  var shown = false;
  function show() { if (!shown) { shown = true; hide.remove(); } }
  setTimeout(show, 2500);
  var ready = new Promise(function (ok) { if (document.readyState !== 'loading') ok(); else document.addEventListener('DOMContentLoaded', ok); });
  var cached = store.get(UI_CACHE), started = false;
  function go(csv) {
    build(csv);
    if (dict) ready.then(function () { if (started) { done = new WeakMap(); walk(document.body); title(); } else { started = true; start(); } show(); });
  }
  if (cached) go(cached);
  if (rawFetch) rawFetch(SHEET + UI_GID).then(function (r) { if (!r.ok) throw r; return r.text(); }).then(function (t) {
    if (t === cached) return;
    store.set(UI_CACHE, t); go(t);
  }).catch(show); else show();
})();
