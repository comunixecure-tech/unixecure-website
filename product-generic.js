/* 通用產品頁（product-new.html、xdr-mdr.html）：整頁內容讀試算表「產品文案」分頁中代號相符、語系中、
   狀態待審核／完成的列。代號由 <body data-code> 或網址 ?id= 指定。兩種寫法都吃：
   照欄位說明填（「標題｜說明」、1. 2. 3.、【產業別】），或行銷貼的簡報式長文（英文小標、01 / XXX、情境 01）。
   簡報式長文常整段貼到隔壁欄，所以關鍵數據、核心功能、差異化優勢、法規四欄是看內容判斷放哪個區塊，不看貼在哪一欄（kindOf）。
   版型與背景用 site-blocks.js，頁面只放 <div id="pgBody"> */
(function () {
  var URL = 'https://docs.google.com/spreadsheets/d/10muKVa2PGvPXsEP-07fZ1GzVV4pKK3DIxrxkDrC8xc8/gviz/tq?tqx=out:csv&headers=1&gid=2037813989';
  var CACHE = 'ux_sheet_copy_v1';
  var code = (document.body.getAttribute('data-code') || new URLSearchParams(location.search).get('id') || '').trim().toLowerCase();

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
  function pick(csv) {
    var rows = parseCsv(csv || ''), head = (rows[0] || []).map(function (h) { return h.trim(); });
    return rows.slice(1).map(function (r) { var o = {}; head.forEach(function (h, i) { o[h] = (r[i] || '').replace(/\r/g, '').trim(); }); return o; })
      .filter(function (o) { return (o['產品代號'] || '').trim().toLowerCase() === code && (!o['語系'] || o['語系'] === '中') && (o['狀態'] === '待審核' || o['狀態'] === '完成'); })[0];
  }

  var MARK = /^(?:\d{1,2}\s*\/.*|情境\s*\d+|\d{1,2}[.、](?!\d)\s*)/;
  function eyebrow(l) { return /^[A-Z0-9 &\/×+\-]+$/.test(l) && /[A-Z]{3}/.test(l); }
  function lines(v) { return (v || '').split('\n').map(function (l) { return l.trim(); }); }
  /* 回傳 { title, lead[], items[{title, desc, gain}], tail[] }；gain 是簡報式長文每項最後一句的效益 */
  function parse(v) {
    var out = { title: '', lead: [], items: [], tail: [] }, cur = null, gap = false, slash = false;
    lines(v).forEach(function (l) {
      if (!l) { gap = true; return; }
      var m = MARK.exec(l);
      if (m) {
        if (/^\d{1,2}\s*\//.test(l)) slash = true;
        cur = { title: /^\d{1,2}[.、]/.test(l) ? l.slice(m[0].length).trim() : '', desc: '', gain: '' };
        out.items.push(cur); out.tail = []; gap = false; return;
      }
      if (eyebrow(l)) return;
      l = l.replace(/^[-•・]\s*/, '');
      var b = /^【(.+)】$/.exec(l), pipe = l.indexOf('｜');
      if (b) { cur = { title: b[1], desc: '' }; out.items.push(cur); gap = false; return; }
      if (pipe > 0 && !(cur && !cur.title)) {
        out.items.push({ title: l.slice(0, pipe).trim(), desc: l.slice(pipe + 1).split('｜').map(function (x) { return x.trim(); }).join('：') });
        cur = null; gap = false; return;
      }
      if (cur) {
        if (!cur.title) cur.title = l;
        else if (out.tail.length || (gap && cur.desc)) out.tail.push(l); /* 項目之後空一行的收尾句 */
        else cur.desc += (cur.desc ? ' ' : '') + l;
      } else if (!out.title) out.title = l;
      else out.lead.push(l);
      gap = false;
    });
    if (slash) out.items.forEach(function (it) {
      var m = /^(.+。)\s*([^。]+。?)$/.exec(it.desc.replace(/。\s*\d$/, '。')); /* 句尾多貼的一個數字略過 */
      if (m) { it.desc = m[1]; it.gain = m[2]; }
    });
    return out;
  }
  /* 「標題  說明 / 標題  說明」或標題、說明各一行 */
  function pairs(list) {
    var tok = [];
    list.join('\n').split(/\s+\/\s*|\s*\/\s+|\n/).forEach(function (s) {
      s.split(/\s{2,}|\t/).forEach(function (x, i, all) {
        x = x.trim(); if (!x) return;
        /* 「上一項說明 下一項標題   下一項說明」只隔一個空格時拆開 */
        var m = tok.length % 2 && i === 0 && all.length > 1 && /^(.{10,}) (\S{2,8})$/.exec(x);
        if (m) tok.push(m[1], m[2]); else tok.push(x);
      });
    });
    var out = [];
    for (var i = 0; i < tok.length; i += 2) out.push({ title: tok[i], desc: tok[i + 1] || '' });
    return out;
  }

  /* 一欄內容屬於哪個區塊 */
  function divider(l) { return eyebrow(l) && /\s/.test(l); }
  function kindOf(v, fallback) {
    var L = lines(v).filter(Boolean);
    if (!L.length) return '';
    var nums = L.filter(function (l) { return /^\d{1,2}\s*\//.test(l); }).length, at = L.findIndex(divider);
    if (at > 0 && !L.slice(0, at).some(function (l) { return MARK.test(l); })) return 'service'; /* 重點數字＋英文小標＋服務內容 */
    if (nums > 2) return 'features';
    if (/^OUR SOLUTION/.test(L[0]) || (!nums && v.split(/\s\/|\/\s/).length > 3)) return 'solution';
    if (fallback === 'stats' && !L.every(function (l) { return l.indexOf('｜') > 0 || /^來源[：:]/.test(l); })) return 'solution';
    return fallback;
  }
  /* 「數字  說明 / 數字  說明」，或數字、說明各一行 */
  function numbers(list) {
    if (/\s\/|\/\s/.test(list.join(' '))) return list.join(' ').split(/\s*\/\s*/).map(function (f) { var p = f.trim().split(/\s+/); return [p.shift(), p.join('')]; });
    var out = [];
    for (var i = 0; i + 1 < list.length; i += 2) out.push([list[i], list[i + 1]]);
    return out;
  }

  function $(s) { return document.querySelector(s); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  function esc(v) { return String(v || '').replace(/。$/, '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function row(it) { return [esc(it.title), esc(it.desc), esc(it.gain)]; }
  function filled(d) { return d.title || d.lead.length || d.items.length; }
  var ICONS = ['fa-bullseye', 'fa-diagram-project', 'fa-shield-halved', 'fa-file-shield', 'fa-wave-square', 'fa-tower-broadcast'];

  function render(r) {
    var B = window.UXBlocks;
    var zh = lines(r['產品中文名稱']).filter(Boolean), hero = lines(r['Hero 一句話價值主張']).filter(Boolean);
    var short = zh.length > 1 ? zh[0] : r['產品代號'], long = zh.length > 1 ? zh.slice(1).join(' ') : (zh[0] || '');
    var title = $('.heis-hero__title');
    title.textContent = short;
    if (long && long !== short) { title.appendChild(el('br')); title.appendChild(el('em', '', long)); }
    var full = (short + ' ' + long).trim();
    $('.breadcrumb__current').textContent = full;
    $('.page-tabs__brand-name').textContent = full;
    $('.heis-hero__tag').textContent = r['產品英文全名'] || '';
    $('.heis-hero__lede').textContent = hero[0] || '';
    var cta = $('.cta__title');
    if (cta && cta.firstChild) cta.firstChild.textContent = '想了解 ' + short + ' 如何協助您？';
    document.title = r['SEO Title'] || (full + '｜uniXecure');
    if (r['Meta Description']) $('meta[name="description"]').setAttribute('content', r['Meta Description']);

    var secs = [];
    function add(id, label, tone, html) { if (html) secs.push({ id: id, label: label, tone: tone, html: html }); }
    function lead(d) { return B.texts(d.lead.map(esc), true); }

    /* 先把四欄依內容分到各區塊 */
    var got = { stats: '', solution: '', features: '', service: '', diff: '', law: '' };
    [['關鍵數據', 'stats'], ['核心功能', 'features'], ['差異化優勢', 'diff'], ['法規合規對應', 'law']].forEach(function (c) {
      var k = kindOf(r[c[0]], c[1]);
      if (k) got[k] = got[k] ? got[k] + '\n' + r[c[0]] : r[c[0]];
    });
    var facts = [], src = '', service = null;
    if (got.stats) lines(got.stats).filter(Boolean).forEach(function (l) {
      if (/^來源[：:]/.test(l)) { src = l; return; }
      var p = l.replace(/^[-•・]\s*/, '').split('｜'); facts.push([p[0].trim(), p.slice(1).join('｜').trim()]);
    });
    if (got.service) {
      var L = lines(got.service), at = L.findIndex(divider);
      facts = facts.concat(numbers(L.slice(0, at).filter(Boolean)));
      service = parse(L.slice(at).join('\n'));
    }
    var factsHtml = facts.length ? B.facts(facts.map(function (f) { return [esc(f[0]), esc(f[1])]; })) + (src ? '<p class="pg-text pg-text--center">' + esc(src) + '</p>' : '') : '';

    /* 簡介：痛點欄沒有標題、簡介欄有短標題時，那段其實是企業挑戰的開頭 */
    var intro = parse(r['產品簡介']), pains = parse(r['痛點描述']);
    if (!intro.items.length && !pains.title && pains.items.length && intro.title && intro.title.length <= 40) {
      pains.title = intro.title; pains.lead = intro.lead.concat(pains.lead); intro = { title: '', lead: [], items: [], tail: [] };
    }
    if (intro.title.length > 40) { intro.lead.unshift(intro.title); intro.title = ''; }
    if (hero.length > 1) intro.lead.unshift(hero.slice(1).join(''));
    if (filled(intro) || factsHtml) add('intro', '產品簡介', 'glow', B.h2(esc(intro.title || long || short)) + lead(intro) + (intro.items.length ? B.rows(intro.items.map(row)) : '') + factsHtml);
    if (filled(pains)) add('pains', '企業挑戰', 'white', pains.items.length ? B.split(esc(pains.title || short + ' 解決的難題'), pains.lead.map(esc), B.rows(pains.items.map(row))) : B.h2(esc(pains.title)) + lead(pains));

    if (got.solution) {
      var sol = parse(got.solution), rest = sol.lead.slice(1);
      sol.lead = sol.lead.slice(0, 1);
      var ps = pairs(rest).concat(sol.items);
      add('solution', '解決方案', 'dots', B.h2(esc(sol.title)) + lead(sol) + (ps.length ? '<div class="pg-gap">' + B.points(ps.map(function (it, i) { return [ICONS[i % ICONS.length], esc(it.title), esc(it.desc)]; })) + '</div>' : ''));
    }
    var feat = parse(got.features);
    if (filled(feat)) add('features', '核心功能', 'amber', B.h2(esc(feat.title || short + ' 核心功能')) + lead(feat) + B.feats(feat.items.map(row)));
    if (service && filled(service)) add('service', '服務內容', 'dark', B.split(esc(service.title), service.lead.map(esc), B.rows(service.items.map(row))));
    var diff = parse(got.diff);
    if (filled(diff)) add('diff', '差異化優勢', 'dark', B.split(esc(diff.title || '為什麼選擇 ' + short), diff.lead.map(esc), B.rows(diff.items.map(row))));
    var law = parse(got.law);
    if (filled(law)) {
      if (law.title && !law.items.length) { law.items = [{ title: law.title }]; law.title = ''; }
      add('law', '法規合規', 'white', B.split(esc(law.title || '法規合規對應'), law.lead.map(esc), B.rows(law.items.map(row))));
    }
    var sc = parse(r['產業應用情境']);
    if (filled(sc)) add('scenario', '應用情境', 'white', B.h2(esc(sc.title || '應用情境')) + lead(sc) + B.when(sc.items.map(row)) +
      (sc.tail.length ? '<div class="pg-tail"><b>' + esc(sc.tail[0]) + '</b>' + B.texts(sc.tail.slice(1).map(esc)) + '</div>' : ''));
    var links = lines(r['外部網址']).map(function (l) { var i = l.lastIndexOf('｜'); return { t: l.slice(0, i).trim(), u: l.slice(i + 1).trim() }; })
      .filter(function (l) { return l.t && /^https?:\/\//i.test(l.u); });
    if (links.length) add('links', '相關資訊', 'dots', B.h2('相關資訊') + links.map(function (l) { return '<p class="pg-text pg-text--center"><a href="' + esc(l.u) + '" target="_blank" rel="noopener">' + esc(l.t) + '</a></p>'; }).join(''));

    var body = document.getElementById('pgBody');
    body.innerHTML = B.sections(secs.map(function (s) { return [s.tone, s.html]; }));
    secs.forEach(function (s, i) {
      body.children[i].id = s.id;
      var a = el('a', 'page-tab', s.label); a.href = '#' + s.id; $('.page-tabs__links').appendChild(a);
    });
    [].forEach.call(body.querySelectorAll('.pg-rows li, .pg-feat, .pg-when li, .pg-points > div'), function (n) { n.classList.add('reveal'); });
    B.ctaBg(body.lastElementChild);
    spy();
  }
  /* 頁籤跟著捲動位置亮起 */
  function spy() {
    var tabs = [].slice.call(document.querySelectorAll('.page-tab')), nav = $('.page-tabs');
    function on() {
      var cur = tabs[0];
      tabs.forEach(function (t) { var s = $(t.getAttribute('href')); if (s && s.getBoundingClientRect().top < 200) cur = t; });
      tabs.forEach(function (t) { t.classList.toggle('is-active', t === cur); });
      nav.classList.toggle('is-stuck', nav.getBoundingClientRect().top <= 72);
    }
    window.addEventListener('scroll', on, { passive: true }); on();
  }

  var done = false;
  function show(csv) {
    if (done) return false;
    var row = csv && pick(csv);
    if (!row) return false;
    done = true; render(row);
    var m = document.getElementById('productEmpty'); if (m) m.hidden = true;
    if (window.initProductPage) window.initProductPage();
    return true;
  }
  var cached = null;
  try { cached = localStorage.getItem(CACHE); } catch (e) {}
  var timer = setTimeout(function () { show(cached); }, 3000);
  fetch(URL).then(function (r) { if (!r.ok) throw r; return r.text(); }).then(function (t) {
    clearTimeout(timer);
    try { localStorage.setItem(CACHE, t); } catch (e) {}
    if (!show(t) && !done) { var m = document.getElementById('productEmpty'); if (m) m.hidden = false; }
  }).catch(function () { clearTimeout(timer); show(cached); });
})();
