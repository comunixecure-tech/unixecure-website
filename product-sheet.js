/* 產品頁文案即時串接 Google Sheets：只吃狀態為「待審核」「完成」的列，欄位格式依試算表第 2 列的說明解析。
   某欄是空的或寫「（待補）」就保留頁面原本寫死的內容。 */
(function () {
  var SHEET_ID = '10muKVa2PGvPXsEP-07fZ1GzVV4pKK3DIxrxkDrC8xc8';
  var GID = '2037813989';
  var OK_STATUS = ['待審核', '完成'];
  var PAGE_LANG = '中'; /* 試算表「語系」欄的值：中／英／日，之後做英日文版時依頁面語系切換 */
  var URL = 'https://docs.google.com/spreadsheets/d/' + SHEET_ID + '/gviz/tq?tqx=out:csv&headers=1&gid=' + GID;
  var MARK = /^\s*(?:\d+[.、．)](?!\d)|[-•・])\s*/;

  var code = document.body.getAttribute('data-sheet-product');
  if (!code) return;
  /* 試算表「產品代號」可以填頁面上的代號（LUCAS），也可以填頁面網址的 slug（lucas.html → lucas），大小寫不拘 */
  var slug = (location.pathname.split('/').pop() || '').replace(/\.html?$/i, '').toLowerCase();
  function codeOk(v) { v = (v || '').trim().toLowerCase(); return !!v && (v === code.toLowerCase() || v === slug); }

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function setText(el, t) { if (el) el.textContent = t; }
  function show(el, on) { if (el) el.style.display = on ? '' : 'none'; }

  function parseCsv(text) {
    var rows = [], row = [], cell = '', q = false;
    for (var i = 0; i < text.length; i++) {
      var c = text[i];
      if (q) {
        if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
        else if (c === '"') q = false;
        else cell += c;
      } else if (c === '"') q = true;
      else if (c === ',') { row.push(cell); cell = ''; }
      else if (c === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
      else if (c !== '\r') cell += c;
    }
    if (cell || row.length) { row.push(cell); rows.push(row); }
    return rows;
  }

  function clean(v) {
    v = (v || '').trim();
    return (!v || /^（待補/.test(v)) ? '' : v;
  }

  // 有空白行就用空白行分段，否則一行一段；每段是去掉空行的行陣列
  function blocks(t) {
    t = t.replace(/\r/g, '');
    var parts = /\n\s*\n/.test(t) ? t.split(/\n\s*\n/) : t.split('\n');
    return parts.map(function (b) {
      return b.split('\n').map(function (l) { return l.trim(); }).filter(Boolean);
    }).filter(function (b) { return b.length; });
  }
  function strip(s) { return s.replace(MARK, '').trim(); }
  function noDot(s) { return s.replace(/。$/, ''); }

  function splitItem(lines) {
    var l = lines.slice();
    l[0] = strip(l[0]);
    return l.length >= 2 ? { title: l[0], desc: noDot(l.slice(1).join(' ')) } : { desc: noDot(l[0]) };
  }

  // 標題列（沒有編號）＋ 編號項目；項目兩行以上時第一行是標題
  function parseNumbered(v) {
    var b = blocks(v);
    var anyMark = b.some(function (x) { return MARK.test(x[0]); });
    var lead = [], items = [];
    b.forEach(function (x) {
      if (MARK.test(x[0]) || !anyMark) items.push(splitItem(x));
      else if (!items.length) lead.push(x.join(' '));
    });
    return { lead: lead.join(' '), items: items };
  }

  // 沿用既有節點（保留圖示、圖片、動畫 class），不夠就複製最後一個，多的移除
  function rebuild(container, items, fill) {
    var nodes = Array.prototype.slice.call(container.children);
    if (!nodes.length || !items.length) return;
    items.forEach(function (item, i) {
      var node = nodes[i];
      if (!node) {
        node = nodes[nodes.length - 1].cloneNode(true);
        container.insertBefore(node, nodes[nodes.length - 1].nextSibling);
        nodes.push(node);
      }
      fill(node, item, i);
    });
    nodes.slice(items.length).forEach(function (n) { n.remove(); });
  }

  function syncHero(r) {
    var lede = $('.raven-hero__lede, .heis-hero__lede');
    if (lede && r.hero) setText(lede, r.hero);
    var tag = $('.raven-hero__tag, .heis-hero__tag');
    if (tag && r.en) setText(tag, r.en);
  }

  function syncSeo(r) {
    if (r.seoTitle) document.title = r.seoTitle.replace(/\s+/g, ' ');
    var m = $('meta[name="description"]');
    if (m && r.meta) m.setAttribute('content', r.meta.replace(/\s+/g, ' '));
  }

  function syncIntro(v) {
    var s = $('#intro');
    if (!s || !v) return;
    var b = blocks(v), h2 = '', body;
    if (b.length > 1) { h2 = b[0].join(' '); body = b.slice(1); }
    else if (b[0].length === 1 && b[0][0].indexOf('｜') > 0) {
      var p = b[0][0].split('｜'); h2 = p[0].trim(); body = [[p.slice(1).join('｜').trim()]];
    } else body = b;
    var wrap = $('.wrap', s);
    wrap.textContent = '';
    if (h2) { var h = document.createElement('h2'); h.className = 'prod-h2'; h.textContent = h2; wrap.appendChild(h); }
    if (window.UXMD) {
      /* 簡介可以用後台內文元件的標記（粗體、連結、列點、圖片） */
      var box = document.createElement('div');
      box.className = 'prod-section__lead';
      box.innerHTML = window.UXMD.render(body.map(function (x) { return x.join('\n'); }).join('\n\n'));
      wrap.appendChild(box);
    } else body.forEach(function (x) {
      var el = document.createElement('p');
      el.className = 'prod-section__lead';
      el.textContent = x.join(' ');
      wrap.appendChild(el);
    });
    s.hidden = false;
  }

  function syncPains(v) {
    var s = $('#pains');
    if (!s || !v) return;
    var d = parseNumbered(v);
    if (!d.items.length) return;
    if (d.lead) setText($('.prod-h2', s), d.lead);
    rebuild($('.prod-pains__grid', s), d.items, function (node, it) {
      var t = $('.prod-pain__title', node);
      setText(t, it.title || ''); show(t, !!it.title);
      setText($('.prod-pain__desc', node), it.desc);
    });
  }

  function fillNum(el, txt) {
    el.textContent = '';
    el.style.fontSize = '';
    var prefix = /^(No\.)\s*(.*)$/i.exec(txt), rest = txt;
    if (prefix) rest = prefix[2];
    var n = /^(\d[\d,]*(?:\.\d+)?)(.*)$/.exec(rest);
    if (!n) { el.textContent = txt; if (txt.length > 6) el.style.fontSize = '32px'; return; }
    if (prefix) { var sp = document.createElement('span'); sp.className = 'prod-stat__num-prefix'; sp.textContent = prefix[1]; el.appendChild(sp); }
    var num = n[1], v = parseFloat(num.replace(/,/g, ''));
    if (/^\d{4,}$/.test(num) && !(v >= 1900 && v <= 2100)) num = num.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    el.appendChild(document.createTextNode(num));
    if (n[2].trim()) { var u = document.createElement('span'); u.textContent = n[2].trim(); el.appendChild(u); }
  }

  function syncStats(v) {
    var s = $('.prod-stats');
    if (!s || !v) return;
    var items = [], src = '';
    blocks(v).forEach(function (x) {
      var line = x.join(' ');
      if (/^來源[：:]/.test(line)) { src = line.replace(/^來源[：:]\s*/, ''); return; }
      var i = line.indexOf('｜');
      if (i < 0) return;
      items.push({ num: strip(line.slice(0, i)), label: line.slice(i + 1).trim() });
    });
    if (!items.length) return;
    var grid = $('.prod-stats__grid', s);
    rebuild(grid, items, function (node, it) {
      fillNum($('.prod-stat__num', node), it.num);
      setText($('.prod-stat__label', node), it.label);
    });
    grid.style.gridTemplateColumns = items.length === 2 ? '' : 'repeat(' + Math.min(items.length, 4) + ',1fr)';
    if (src) setText($('.prod-stats__src', s), '資料來源：' + src);
  }

  function parseFeature(s) {
    var i = s.indexOf('｜');
    var head = s.slice(0, i).trim(), desc = s.slice(i + 1).trim(), title = head, ci = head.indexOf('：');
    if (ci > 0) {
      title = head.slice(0, ci).trim();
      var sub = head.slice(ci + 1).trim();
      desc = sub + (desc ? '。' + desc : '');
    }
    return { title: title, desc: noDot(desc) };
  }

  function syncFeatures(v) {
    var s = $('#features');
    if (!s || !v) return;
    var heading = '', lead = '', items = [];
    blocks(v).forEach(function (x, i) {
      var line = x.join(' ');
      if (line.indexOf('｜') < 0) { if (i === 0) { heading = x[0]; lead = x.slice(1).join(' '); } return; }
      items.push(parseFeature(strip(line)));
    });
    if (!items.length) return;
    if (heading) setText($('.prod-h2', s), heading);
    if (lead) setText($('.prod-features__lead', s), lead);
    var acc = $('.prod-acc', s);
    /* 沒有配圖的產品頁用橫排卡片（.prod-features__grid），沒有手風琴 */
    if (!acc) {
      var grid = $('.prod-features__grid', s);
      if (grid) rebuild(grid, items, function (node, it) {
        setText($('.prod-feat__title', node), it.title);
        setText($('.prod-feat__desc', node), it.desc);
      });
      return;
    }
    rebuild(acc, items, function (node, it, i) {
      setText($('.prod-acc__title', node), it.title);
      setText($('.prod-acc__desc', node), it.desc);
      node.classList.toggle('is-active', i === 0);
      var row = $('.prod-acc__row', node);
      if (row) row.setAttribute('aria-expanded', i === 0 ? 'true' : 'false');
    });
    var first = acc.firstElementChild;
    setText($('.prod-feat-shot__cap', s), items[0].title);
    var img = $('.prod-feat-shot img', s);
    if (img && first && first.dataset.shot) img.setAttribute('src', first.dataset.shot);
  }

  function syncDiff(v) {
    var s = $('#diff');
    if (!s || !v) return;
    var d = parseNumbered(v);
    if (!d.items.length) return;
    rebuild($('.prod-diff__list', s), d.items, function (node, it, i) {
      setText($('.prod-diff__num', node), (i < 9 ? '0' : '') + (i + 1));
      var t = $('.prod-diff__title', node);
      setText(t, it.title || ''); show(t, !!it.title);
      setText($('.prod-diff__desc', node), it.desc);
    });
  }

  function syncLaw(v) {
    var s = $('#diff');
    var table = s && $('.prod-table', s);
    if (!table || !v) return;
    var rows = blocks(v).map(function (x) {
      return strip(x.join(' ')).split('｜').map(function (p) { return p.trim(); });
    }).filter(function (p) { return p[0]; });
    if (!rows.length) return;
    var three = rows.some(function (p) { return p.length >= 3; });
    var ths = $$('thead th', table);
    if (!three && ths.length === 3) ths[1].remove();
    var tbody = $('tbody', table);
    tbody.textContent = '';
    rows.forEach(function (p) {
      var cells = (three ? [p[0], p[1] || '', p.slice(2).join('｜')] : [p[0], p.slice(1).join('｜')]).map(noDot);
      var tr = document.createElement('tr');
      cells.forEach(function (c) { var td = document.createElement('td'); td.textContent = c; tr.appendChild(td); });
      tbody.appendChild(tr);
    });
  }

  function syncScenario(v) {
    var s = $('#scenario');
    if (!s || !v) return;
    var h2 = '', lead = '', cards = [];
    blocks(v).forEach(function (x, i) {
      var m = /^【(.+)】$/.exec(x[0]), pipe = x.length === 1 && x[0].indexOf('｜') > 0 && i > 0;
      if (m) cards.push({ industry: m[1], desc: x.slice(1).join(' ') });
      else if (pipe) { var p = x[0].split('｜'); cards.push({ industry: p[0].trim(), desc: p.slice(1).join('｜').trim() }); }
      else if (i === 0) { h2 = x[0]; lead = x.slice(1).join(' '); }
    });
    if (!cards.length) return;
    cards.forEach(function (c) {
      if (c.desc.indexOf(c.industry) === 0) c.desc = c.desc.slice(c.industry.length).trim();
      c.desc = noDot(c.desc);
    });
    if (h2) setText($('.prod-h2', s), h2);
    if (lead) setText($('.prod-scenario__lead', s), lead);
    rebuild($('.prod-scenario__grid', s), cards, function (node, it) {
      setText($('.prod-scenario__industry', node), it.industry);
      setText($('.prod-scenario__desc', node), it.desc);
    });
    // 複製出來的卡片要有各自的圖片欄位 id，避免跟原本的互相覆蓋
    $$('.prod-scenario__card', s).forEach(function (node, i) {
      var slot = $('image-slot', node);
      if (slot && i >= 4) { slot.id = 'sc-' + code.toLowerCase() + '-' + (i + 1); slot.setAttribute('placeholder', cards[i].industry + '配圖'); }
    });
  }

  function syncLinks(v) {
    var grid = $('#relatedGrid');
    if (!grid || !v) return;
    var links = blocks(v).map(function (x) {
      var line = x.join(' '), i = line.lastIndexOf('｜');
      return i < 0 ? null : { t: line.slice(0, i).trim(), u: line.slice(i + 1).trim() };
    }).filter(function (l) { return l && /^https?:\/\//i.test(l.u); });
    if (!links.length) return;
    var old = $$('.prod-related__card', grid).filter(function (c) { return $('.prod-related__tag--link', c); });
    if (!old.length) return;
    var at = old[0];
    links.forEach(function (l) {
      var c = old[0].cloneNode(true);
      c.setAttribute('href', l.u);
      c.setAttribute('target', '_blank');
      c.setAttribute('rel', 'noopener');
      setText($('.prod-related__title', c), l.t);
      setText($('.prod-related__date', c), '');
      grid.insertBefore(c, at);
    });
    old.forEach(function (c) { c.remove(); });
  }

  function guard(fn, v) { try { fn(v); } catch (e) { if (window.console) console.warn('product-sheet:', e); } }

  function apply(rows) {
    var head = rows[0] || [];
    function col(name) { return head.indexOf(name); }
    var iCode = col('產品代號'), iStatus = col('狀態'), iLang = col('語系');
    if (iCode < 0 || iStatus < 0) return;
    /* 同一個產品每個語系各一列；官網目前只有中文，所以只吃語系是「中」的列（沒有語系欄或留空也當中文） */
    var hit = rows.slice(1).filter(function (r) {
      var lang = iLang < 0 ? '' : (r[iLang] || '').trim();
      return codeOk(r[iCode]) && OK_STATUS.indexOf((r[iStatus] || '').trim()) > -1 && (!lang || lang === PAGE_LANG);
    })[0];
    if (!hit) return;
    function f(name) { var i = col(name); return i < 0 ? '' : clean(hit[i]); }
    var r = { hero: f('Hero 一句話價值主張'), en: f('產品英文全名'), seoTitle: f('SEO Title'), meta: f('Meta Description') };
    guard(syncSeo, r);
    guard(syncHero, r);
    guard(syncIntro, f('產品簡介'));
    guard(syncPains, f('痛點描述'));
    guard(syncStats, f('關鍵數據'));
    guard(syncFeatures, f('核心功能'));
    guard(syncDiff, f('差異化優勢'));
    guard(syncLaw, f('法規合規對應'));
    guard(syncScenario, f('產業應用情境'));
    guard(syncLinks, f('外部網址'));
  }

  function finish() { if (typeof window.initProductPage === 'function') window.initProductPage(); }

  /* 後台預覽（?preview=1）：不讀試算表，改吃後台送來的草稿，欄位名稱跟試算表表頭一樣 */
  if (window.UX_IS_PREVIEW) {
    window.addEventListener('message', function (e) {
      var m = e.data;
      if (!m || m.type !== 'ux-sheet-draft') return;
      var keys = Object.keys(m.row || {});
      var head = ['產品代號', '狀態', '語系'].concat(keys);
      apply([head, [code, '完成', '中'].concat(keys.map(function (k) { return m.row[k]; }))]);
    });
    finish();
    return;
  }
  fetch(URL).then(function (r) { return r.text(); }).then(function (text) {
    if (window.__productInited) return;
    apply(parseCsv(text));
  }).catch(function () {}).then(finish);
})();
