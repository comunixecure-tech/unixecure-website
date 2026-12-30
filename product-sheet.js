/* 產品頁文案即時串接 Google Sheets：只吃狀態為「已填寫」「比照舊官網」的列，欄位格式依試算表第 2 列的說明解析。
   以試算表為準（2026-12-24 她定）：欄位寫「（待補）」就顯示「（待補）」；有填但格式解析不出來就照原文顯示。
   行銷補完文案後（2026-12-28），名稱、一句話以外的欄位整格空白代表這個產品沒有這段，整段不顯示。
   只有試算表讀不到時，才會看到頁面裡原本的字。 */
(function () {
  var SHEET_ID = '10muKVa2PGvPXsEP-07fZ1GzVV4pKK3DIxrxkDrC8xc8';
  var GID = '2037813989';
  var OK_STATUS = ['已填寫', '比照舊官網', '待審核', '完成'];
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
    /* 半形「|」當成全形「｜」 */
    v = (v || '').replace(/[ \t]*\|[ \t]*/g, '｜').trim();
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

  /* 中文換行接起來不加空格，英數之間才加；「- 」開頭的列點自成一行 */
  function join(l) {
    var bul = false;
    return l.reduce(function (a, b) {
      var was = bul; bul = /^[-•・]\s*/.test(b);
      if (bul) return a + '\n・' + b.replace(/^[-•・]\s*/, '');
      return a + (was ? '\n' : /[\w,.]$/.test(a) && /^\w/.test(b) ? ' ' : '') + b;
    }, '');
  }

  /* 一項只有一行時：「標題｜說明」拆成標題和說明；16 個字內、中間沒有標點的短句當標題；其他當說明 */
  var SHORT = 16;
  function splitItem(lines) {
    var l = lines.slice();
    l[0] = strip(l[0]);
    var i = l[0].indexOf('｜');
    if (i > 0) l.splice(0, 1, l[0].slice(0, i).trim(), l[0].slice(i + 1).trim());
    l = l.filter(Boolean);
    if (!l.length) return { desc: '' };
    if (l.length >= 2) return { title: l[0], desc: noDot(join(l.slice(1))) };
    var one = noDot(l[0]);
    return one.length <= SHORT && !/[，、；。,;]/.test(one) ? { title: one, desc: '' } : { desc: one };
  }

  /* 沒有編號也沒有｜，寫成「短標題換行接一段說明」、項目之間空一行：短標題之前的段落都屬於上一項，上一項接著的段落照原文分行。
     第一段不是這種寫法就回傳空陣列，交給原本的規則 */
  function titled(v) {
    if (v.indexOf('｜') > -1) return [];
    var b = blocks(v), out = [];
    function isHead(x) { return x.length > 1 && x[0].length <= 40 && !MARK.test(x[0]) && !/[，。；：:!！?？]|[.,]$/.test(x[0]) && x[1].length > x[0].length && /[，。、]|[,.](\s|$)/.test(x[1]); }
    if (!b.length || !isHead(b[0])) return [];
    b.forEach(function (x) {
      if (isHead(x)) out.push({ title: x[0], d: [join(x.slice(1))] });
      else out[out.length - 1].d.push(x.join('\n'));
    });
    return out.map(function (x) { return { title: x.title, desc: noDot(x.d.join('\n\n')) }; });
  }

  // 標題列（沒有編號）＋ 編號項目；編號下一行沒有編號的字是這一項的說明，中間有沒有空白行都可以
  function parseNumbered(v) {
    var t = titled(v);
    if (t.length) return { lead: '', leadLines: [], items: t };
    var b = blocks(v);
    var anyMark = b.some(function (x) { return MARK.test(x[0]); });
    /* 有數字編號時，「- 」開頭的列點屬於上一項，不另外算一項 */
    var num = /^\d+[.、．)](?!\d)/, anyNum = b.some(function (x) { return num.test(x[0]); });
    var lead = [], lines = [], items = [];
    b.forEach(function (x) {
      if ((anyNum ? num : MARK).test(x[0]) || !anyMark) items.push(x);
      else if (!items.length) { lead.push(x.join(' ')); lines = lines.concat(x); }
      else items[items.length - 1] = items[items.length - 1].concat(x);
    });
    return { lead: lead.join(' '), leadLines: lines, items: items.map(splitItem) };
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

  var TODO = '（待補）';

  /* 大標題、麵包屑、頁籤列名稱跟著「產品中文名稱」走 */
  function syncName(v) {
    var parts = v.split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
    var full = parts.join(' ') || TODO;
    var h1 = $('h1');
    if (h1) {
      var em = $('em', h1), old = h1.textContent.trim();
      var head = em && h1.firstChild !== em ? h1.firstChild.textContent : '';
      if (old !== full) {
        h1.textContent = '';
        if (parts.length > 1) addName(h1, parts[0], parts.slice(1).join(' '), true);
        else if (head && full.indexOf(head.trim()) === 0 && full.length > head.trim().length) addName(h1, head, full.slice(head.trim().length).trim());
        else h1.textContent = full;
      }
    }
    /* 麵包屑、頁籤列前面的產品代號（RAVEN、HEIS…）保留 */
    $$('.breadcrumb__current, .page-tabs__brand-name').forEach(function (el) {
      var m = /^([A-Za-z][A-Za-z-]+) /.exec(el.textContent);
      el.textContent = (m ? m[1] + ' ' : '') + full;
    });
  }
  function addName(h1, a, b, br) {
    h1.appendChild(document.createTextNode(a));
    if (br) h1.appendChild(document.createElement('br'));
    var em = document.createElement('em'); em.textContent = b; h1.appendChild(em);
  }

  function syncHero(r) {
    var lede = $('.raven-hero__lede, .heis-hero__lede');
    /* data-blank-ok：試算表空白就整句留白（資安健診，2026-12-24 她定） */
    if (lede && lede.hasAttribute('data-blank-ok')) lede.textContent = r.hero || '';
    else setText(lede, r.hero || TODO);
    var tag = $('.raven-hero__tag, .heis-hero__tag');
    setText(tag, r.en);
    var h = $('.raven-hero__title, .heis-hero__title');
    show(tag, !(window.UXLang && UXLang.current !== 'zh' && (UXLang.current === 'en' || (h && h.textContent.trim() === (r.en || '').trim())))); /* 大標已經是英文全名時不重複放一次 */
  }

  /* 整段換成一段文字：空格顯示（待補），格式解析不出來就照原文一行一段 */
  function plain(section, v) {
    var wrap = $('.wrap', section);
    var head = $('.prod-h2', section);
    if (!head && section.id === 'intro') { head = document.createElement('h2'); head.className = 'prod-h2'; head.textContent = '產品簡介'; }
    wrap.textContent = '';
    if (head) wrap.appendChild(head);
    (v ? blocks(v).map(function (x) { return x.join('\n'); }) : [TODO]).forEach(function (t) {
      var el = document.createElement('p');
      el.className = 'prod-section__lead';
      el.style.whiteSpace = 'pre-line';
      el.textContent = t;
      wrap.appendChild(el);
    });
    section.hidden = false;
  }

  function syncSeo(r) {
    if (r.seoTitle) document.title = r.seoTitle.replace(/\s+/g, ' ');
    var m = $('meta[name="description"]');
    if (m && r.meta) m.setAttribute('content', r.meta.replace(/\s+/g, ' '));
  }

  /* 空白的選配區塊整段收起來，頁籤列對應的連結也拿掉；寫「（待補）」不算空白 */
  function drop(section) {
    if (!section) return;
    section.hidden = true; section.style.display = 'none';
    if (section.id) $$('.page-tabs a[href="#' + section.id + '"]').forEach(function (a) { a.hidden = true; a.style.display = 'none'; });
  }

  function syncIntro(v) {
    var s = $('#intro');
    if (!s) return;
    if (!v) return plain(s, v);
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

  /* 有些產品頁的卡片原本只有說明，試算表有小標時補一個標題 */
  function titleOf(node, base) {
    var t = $('.' + base + '__title', node), d = $('.' + base + '__desc', node);
    if (!t && d) { t = document.createElement('h3'); t.className = base + '__title'; d.parentNode.insertBefore(t, d); }
    return t;
  }

  function syncLede(v) {
    var wrap = $('#intro .wrap'), old = wrap && $('.js-lede', wrap);
    if (old) old.remove();
    if (!wrap || !v) return;
    var el = document.createElement('p'), at = $('.prod-section__lead', wrap);
    el.className = 'prod-section__lead js-lede'; el.style.fontWeight = 600; el.textContent = noDot(v);
    wrap.insertBefore(el, at);
  }
  function addLead() {
    var h = $('#features .prod-h2'), el = document.createElement('p');
    el.className = 'prod-features__lead';
    if (h) h.parentNode.insertBefore(el, h.nextSibling);
    return el;
  }

  function syncPains(v) {
    var s = $('#pains');
    if (!s) return;
    var d = v && parseNumbered(v);
    if (!d || !d.items.length) return plain(s, v);
    /* 第一行是大標、下面接說明文字時分開放，不要整段塞進大標 */
    var h = $('.prod-h2', s), old = $('.js-pains-note', s), note = d.leadLines.length > 1 && /[，。、；]|[,.;](\s|$)/.test(d.leadLines.slice(1).join(' '));
    if (old) old.remove();
    if (d.lead) setText(h, note ? d.leadLines[0] : d.lead);
    if (note && h) {
      var p = document.createElement('p');
      p.className = 'pg-text pg-text--center js-pains-note'; p.style.whiteSpace = 'pre-line';
      p.textContent = d.leadLines.slice(1).join('\n');
      h.parentNode.insertBefore(p, h.nextSibling);
    }
    rebuild($('.prod-pains__grid', s), d.items, function (node, it) {
      var t = titleOf(node, 'prod-pain');
      setText(t, it.title || ''); show(t, !!it.title);
      setText($('.prod-pain__desc', node), it.desc); show($('.prod-pain__desc', node), !!it.desc);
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
    if (!s) return;
    var items = [], src = '';
    blocks(v).forEach(function (x) {
      var line = x.join(' ');
      if (/^來源[：:]/.test(line)) { src = line.replace(/^來源[：:]\s*/, ''); return; }
      var i = line.indexOf('｜');
      if (i < 0) return;
      items.push({ num: strip(line.slice(0, i)), label: line.slice(i + 1).trim() });
    });
    if (!items.length) return plain(s, v);
    var grid = $('.prod-stats__grid', s);
    rebuild(grid, items, function (node, it) {
      fillNum($('.prod-stat__num', node), it.num);
      setText($('.prod-stat__label', node), it.label);
    });
    grid.style.gridTemplateColumns = items.length === 2 ? '' : 'repeat(' + Math.min(items.length, 4) + ',1fr)';
    setText($('.prod-stats__src', s), src ? '來源：' + src : '');
  }

  function parseFeature(s) {
    var i = s.indexOf('｜');
    var head = s.slice(0, i).trim(), desc = s.slice(i + 1).trim(), title = head, ci = head.indexOf('：');
    if (ci > 0) {
      title = head.slice(0, ci).trim();
      /* 副標自成一行，不加標點 */
      desc = [head.slice(ci + 1).trim(), desc].filter(Boolean).join('\n');
    }
    return { title: title, desc: noDot(desc) };
  }

  /* 「1標題」換行接說明、編號後面沒有標點也認得：編號要從 1 連續往下 */
  function numbered(v) {
    var out = [];
    if (v.indexOf('｜') > -1) return out;
    v.split('\n').forEach(function (l) {
      l = l.trim(); if (!l) return;
      var n = String(out.length + 1);
      if (l.indexOf(n) === 0 && /^[.、．)]?\s*[^\d\s.,%×]/.test(l.slice(n.length))) out.push({ title: l.slice(n.length).replace(/^[.、．)]?\s*/, ''), d: [] });
      else if (out.length) out[out.length - 1].d.push(l);
    });
    return out.length > 1 ? out.map(function (x) { return { title: x.title, desc: noDot(join(x.d)) }; }) : [];
  }

  function syncFeatures(v) {
    var s = $('#features');
    if (!s) return;
    var heading = '', lead = '', items = numbered(v);
    if (!items.length) items = titled(v);
    if (!items.length) blocks(v).forEach(function (x, i) {
      var line = x.join(' ');
      /* 第一項漏打｜，寫成「標題：副標」換行接說明，還是當功能，不當區塊標題 */
      if (line.indexOf('｜') < 0 && x.length > 1 && x[0].indexOf('：') > 0) { items.push(parseFeature(strip(x[0]) + '｜' + join(x.slice(1)))); return; }
      if (line.indexOf('｜') < 0) { if (i === 0) { heading = x[0]; lead = x.slice(1).join(' '); } return; }
      items.push(parseFeature(strip(x.join('\n')))); /* 說明分好幾行就照樣分行 */
    });
    if (!items.length) return plain(s, v);
    if (heading) setText($('.prod-h2', s), heading);
    setText($('.prod-features__lead', s), lead);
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
    /* 超過 5 項時列高縮小，固定在畫面裡捲動時才放得下 */
    acc.classList.toggle('prod-acc--many', items.length > 5);
    if (window.UXBlocks) UXBlocks.hold(s);
    var first = acc.firstElementChild;
    setText($('.prod-feat-shot__cap', s), items[0].title);
    var img = $('.prod-feat-shot img', s);
    if (img && first && first.dataset.shot) img.setAttribute('src', first.dataset.shot);
  }

  function syncDiff(v) {
    var s = $('#diff');
    var list = s && $('.prod-diff__list', s);
    if (!list) return;
    var d = v ? parseNumbered(v) : { items: [] };
    if (!d.items.length) d.items = [{ desc: v || TODO }];
    rebuild($('.prod-diff__list', s), d.items, function (node, it, i) {
      setText($('.prod-diff__num', node), (i < 9 ? '0' : '') + (i + 1));
      var t = titleOf(node, 'prod-diff');
      setText(t, it.title || ''); show(t, !!it.title);
      setText($('.prod-diff__desc', node), it.desc); show($('.prod-diff__desc', node), !!it.desc);
    });
  }

  function syncLaw(v) {
    var s = $('#diff');
    var table = s && $('.prod-table', s);
    if (!table) return;
    /* 法規是選配欄：空白就整張表連小標一起不顯示 */
    show($('.prod-diff__proof-label', s), !!v);
    show(table.closest('.prod-table-wrap') || table, !!v);
    var note = $('.prod-diff__law-lead', s);
    if (note) note.remove();
    if (!v) return;
    var rows, lines = v.split('\n').map(strip).filter(Boolean), cut = /：|:\s/, colon = v.indexOf('｜') < 0 && lines.filter(function (l) { return cut.test(l); }).length > 1;
    if (colon) {
      /* 沒打｜、用冒號隔開的「法規：要求」一行一列；開頭沒有冒號的句子放在表格上方 */
      var lead = [];
      while (lines.length && !cut.test(lines[0])) lead.push(lines.shift());
      if (lead.length) {
        note = document.createElement('p'); note.className = 'prod-diff__desc prod-diff__law-lead'; note.textContent = lead.map(noDot).join('\n');
        var box = table.closest('.prod-table-wrap') || table;
        box.parentNode.insertBefore(note, box);
      }
      rows = lines.map(function (l) { var m = cut.exec(l); return m ? [l.slice(0, m.index).trim(), l.slice(m.index + m[0].length).trim()] : [l]; });
    } else rows = blocks(v).map(function (x) {
      return strip(x.join(' ')).split('｜').map(function (p) { return p.trim(); });
    }).filter(function (p) { return p[0]; });
    if (!rows.length) return;
    var three = rows.some(function (p) { return p.length >= 3; });
    var ths = $$('thead th', table);
    if (!three && ths.length === 3) ths[colon ? 2 : 1].remove();
    var tbody = $('tbody', table);
    tbody.textContent = '';
    rows.forEach(function (p) {
      var cells = (three ? [p[0], p[1] || '', p.slice(2).join('｜')] : [p[0], p.slice(1).join('｜')]).map(noDot);
      var tr = document.createElement('tr');
      cells.forEach(function (c) { var td = document.createElement('td'); td.textContent = c; tr.appendChild(td); });
      tbody.appendChild(tr);
    });
  }

  /* 情境區塊一律用 HEIS 產業情境的設計（六角底圖＋左圖右文卡片，site-blocks.js 的 scenes），一張卡片時撐滿寬度 */
  function addDeco(s) {
    s.classList.add('prod-scenario');
    if (!$('.prod-scenario__deco', s)) s.insertAdjacentHTML('afterbegin', window.UXBlocks.sceneDeco);
  }
  function esc(v) { return String(v || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function scenes(s, wrap, list) {
    addDeco(s);
    wrap.insertAdjacentHTML('beforeend', window.UXBlocks.scenes(list.map(function (x) { return x.map(esc); })));
    $$('.prod-scenario__card', wrap).forEach(function (c) { c.classList.add('is-in'); });
  }
  function add(p, tag, cls, t) { var e = document.createElement(tag); if (cls) e.className = cls; if (t) e.textContent = t; p.appendChild(e); return e; }

  /* 頁面原本沒有情境區塊時補一段，頁籤也補一顆 */
  function makeScenario(label) {
    var s = document.createElement('section'); s.id = 'scenario'; s.className = 'page-section page-section--white';
    s.innerHTML = '<div class="wrap"></div>';
    var at = $('#diff') || $('#features');
    if (!at) return null;
    at.parentNode.insertBefore(s, at.nextSibling);
    var tab = $('.page-tabs a[href="#' + at.id + '"]');
    if (tab) {
      var a = document.createElement('a'); a.className = 'page-tab'; a.href = '#scenario'; a.textContent = label;
      tab.parentNode.insertBefore(a, tab.nextSibling);
      /* 頁面內建的頁籤反白只認得原本的頁籤，後加的這顆自己處理 */
      var on = function () { $$('.page-tab').forEach(function (t) { t.classList.toggle('is-active', t === a); }); };
      a.addEventListener('click', on);
      $$('.page-tab').forEach(function (t) { if (t !== a) t.addEventListener('click', function () { a.classList.remove('is-active'); }); });
      new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) on();
          else if (a.classList.contains('is-active') && e.boundingClientRect.top > 0) { a.classList.remove('is-active'); tab.classList.add('is-active'); }
        });
      }, { rootMargin: '-140px 0px -50% 0px' }).observe(s);
    }
    return s;
  }

  /* 文案照試算表原文放，不改寫、不拆句。【產業別】或「產業別｜說明」是卡片標題，下一行起是說明；
     完全沒有標題時一行一張卡片，只放原句 */
  function syncScenario(v) {
    var s = $('#scenario'), h2 = '', lead = [], cards = [], cur = null, marked = /【.+?】|｜/.test(v);
    v.split('\n').map(function (l) { return l.trim(); }).filter(Boolean).forEach(function (l, i) {
      var m = /^【(.+?)】(.*)$/.exec(l), p = l.indexOf('｜');
      if (m) cards.push(cur = { industry: m[1].trim(), text: [m[2].trim()] });
      else if (!marked) cards.push({ industry: '', text: [strip(l)] });
      else if (p > 0) { cards.push({ industry: strip(l.slice(0, p)), text: [l.slice(p + 1).trim()] }); cur = null; }
      else if (cur) cur.text.push(l);
      else if (!i) h2 = l;
      else lead.push(l);
    });
    lead = lead.join(' ');
    if (!cards.length) return s && plain(s, v);
    cards.forEach(function (c) { c.desc = noDot(join(c.text.filter(Boolean))); });
    if (!s) {
      s = makeScenario('應用情境');
      if (!s) return;
      var wrap = $('.wrap', s);
      add(wrap, 'h2', 'prod-h2', h2 || '應用情境');
      if (lead) add(wrap, 'p', 'prod-scenario__lead', lead);
      scenes(s, wrap, cards.map(function (c) { return [c.industry, c.desc]; }));
      return;
    }
    if (h2) setText($('.prod-h2', s), h2);
    setText($('.prod-scenario__lead', s), lead);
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
    if (!window.UXRelated) return;
    var links = blocks(v).map(function (x) {
      var line = x.join(' '), i = line.lastIndexOf('｜');
      return i < 0 ? null : { t: line.slice(0, i).trim(), u: line.slice(i + 1).trim() };
    }).filter(function (l) { return l && /^https?:\/\//i.test(l.u); });
    window.UXRelated.render(code, links);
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
    guard(syncName, f('產品中文名稱'));
    var r = { hero: f('Hero 一句話價值主張'), en: f('產品英文全名'), seoTitle: f('SEO Title'), meta: f('Meta Description') };
    guard(syncSeo, r);
    guard(syncHero, r);
    function sec(fn, name, sel) {
      var i = col(name);
      if (i > -1 && !(hit[i] || '').trim()) return drop($(sel));
      /* 後台預覽：原本空白、後來填了要再出現 */
      if (window.UX_IS_PREVIEW && $(sel)) [$(sel)].concat($$('.page-tabs a[href="' + sel + '"]')).forEach(function (x) { x.hidden = false; x.style.display = ''; });
      guard(fn, f(name));
    }
    sec(syncIntro, '產品簡介', '#intro');
    sec(syncPains, '痛點描述', '#pains');
    sec(syncStats, '關鍵數據', '.prod-stats');
    sec(syncFeatures, '核心功能', '#features');
    sec(syncDiff, '差異化優勢', '#diff');
    guard(syncLaw, f('法規合規對應'));
    sec(syncScenario, '產業應用情境', '#scenario');
    guard(syncLinks, f('外部網址'));
    /* 跟代理產品共用的欄位：導言放在該段說明上方，相關方案搭配放在相關資訊前面 */
    guard(syncLede, f('產品導言'));
    if (f('核心功能導言')) setText($('#features .prod-features__lead') || addLead(), f('核心功能導言'));
    if (window.UXBlocks) UXBlocks.addMatch(f('相關方案搭配'), code, $('#scenario') || $('#diff'), $('#related'));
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
