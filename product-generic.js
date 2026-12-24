/* 通用產品頁（product-new.html、xdr-mdr.html）：整頁內容讀試算表「產品文案」分頁中代號相符、語系中、
   狀態待審核／完成的列。代號由 <body data-code> 或網址 ?id= 指定。兩種寫法都吃：
   照欄位說明填（「標題｜說明」、1. 2. 3.、【產業別】），或行銷貼的簡報式長文（英文小標、01 / XXX、情境 01） */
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
  /* 回傳 { title, lead[], items[{title, desc}], tail } */
  function parse(v) {
    var out = { title: '', lead: [], items: [], tail: '' }, cur = null, gap = false;
    lines(v).forEach(function (l) {
      if (!l) { gap = true; return; }
      var m = MARK.exec(l);
      if (m) {
        cur = { title: /^\d{1,2}[.、]/.test(l) ? l.slice(m[0].length).trim() : '', desc: '' };
        out.items.push(cur); gap = false; return;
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
        else if (gap && cur.desc) out.tail = l;
        else cur.desc += (cur.desc ? ' ' : '') + l;
      } else if (!out.title) out.title = l;
      else out.lead.push(l);
      gap = false;
    });
    return out;
  }
  /* 「標題  說明 / 標題  說明」或標題、說明各一行 */
  function pairs(list) {
    var tok = [];
    list.join('\n').split(/\s*\/\s*|\n/).forEach(function (s) {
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

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text.replace(/。$/, ''); return e; }
  function $(s) { return document.querySelector(s); }
  function head(id, label, d, fallback) {
    var s = document.getElementById(id), w = s.querySelector('.wrap');
    w.textContent = '';
    var title = d.title || fallback;
    if (title) w.appendChild(el('h2', 'prod-h2', title));
    d.lead.forEach(function (t) { w.appendChild(el('p', 'xdr-lead', t)); });
    s.hidden = false;
    var a = el('a', 'page-tab', label); a.href = '#' + id; $('.page-tabs__links').appendChild(a);
    return w;
  }
  function cards(w, items, icons) {
    if (!items.length) return;
    var n = items.length, g = w.appendChild(el('div', 'xdr-grid' + (n === 1 ? ' xdr-grid--1' : n % 3 ? ' xdr-grid--2' : '')));
    items.forEach(function (it, i) {
      var c = g.appendChild(el('div', 'xdr-card reveal'));
      var ic = c.appendChild(el('i', 'fa-solid ' + icons[i % icons.length] + ' xdr-card__icon')); ic.setAttribute('aria-hidden', 'true');
      c.appendChild(el('h3', 'prod-feat__title', it.title));
      if (it.desc) c.appendChild(el('p', 'prod-feat__desc', it.desc));
    });
  }
  function facts(w, list) {
    var g = el('div', 'xdr-facts');
    list.forEach(function (f) {
      var b = g.appendChild(el('div', 'xdr-fact reveal'));
      b.appendChild(el('strong', '', f.num)); b.appendChild(el('span', '', f.label));
    });
    w.appendChild(g);
    return g;
  }
  function filled(d) { return d.title || d.lead.length || d.items.length; }

  function render(r) {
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

    var intro = parse(r['產品簡介']), pains = parse(r['痛點描述']);
    if (hero.length > 1) intro.lead.unshift(hero.slice(1).join(''));
    /* 簡介只有標題和段落時，和痛點併成一區 */
    if (!intro.items.length && !pains.title) { pains.title = intro.title; pains.lead = intro.lead.concat(pains.lead); }
    else if (filled(intro)) {
      /* 簡介只貼一段話時，整段會被當成標題：改當內文 */
      if (intro.title.length > 40) { intro.lead.unshift(intro.title); intro.title = ''; }
      cards(head('intro', '產品簡介', intro, short + ' 簡介'), intro.items, ['fa-circle-info']);
    }
    if (filled(pains)) cards(head('pains', document.getElementById('intro').hidden ? '產品簡介' : '企業挑戰', pains, short + ' 解決的難題'), pains.items, ['fa-file-circle-xmark', 'fa-bell', 'fa-user-clock', 'fa-triangle-exclamation']);

    /* 關鍵數據欄：全是「數字｜說明」就排成大數字，否則當成解決方案段落 */
    var stat = lines(r['關鍵數據']).filter(Boolean), src = '';
    stat = stat.filter(function (l) { if (/^來源[：:]/.test(l)) { src = l; return false; } return true; });
    if (stat.length && stat.every(function (l) { return l.indexOf('｜') > 0; })) {
      var sw = head('stats', '關鍵數據', { title: '關鍵數據', lead: [] });
      facts(sw, stat.map(function (l) { var p = l.replace(/^[-•・]\s*/, '').split('｜'); return { num: p[0].trim(), label: p.slice(1).join('｜').trim() }; }));
      if (src) sw.appendChild(el('p', 'xdr-lead', src));
    } else if (stat.length) {
      var sol = parse(r['關鍵數據']);
      var body = sol.lead.shift(), rest = sol.lead;
      sol.lead = body ? [body] : [];
      cards(head('solution', '解決方案', sol), pairs(rest), ['fa-bullseye', 'fa-magnifying-glass-chart', 'fa-shield-halved', 'fa-sliders', 'fa-wave-square', 'fa-tower-broadcast']);
    }
    var feat = parse(r['核心功能']);
    if (filled(feat)) cards(head('features', '核心功能', feat, short + ' 核心功能'), feat.items, ['fa-fingerprint', 'fa-timeline', 'fa-lock', 'fa-crosshairs', 'fa-hand', 'fa-sliders']);

    /* 差異化優勢欄：有英文小標時，小標之前是重點數字，之後是服務內容 */
    var diffLines = lines(r['差異化優勢']), at = -1;
    diffLines.some(function (l, i) { if (eyebrow(l)) { at = i; return true; } return false; });
    var nums = at > 0 ? diffLines.slice(0, at).filter(Boolean).join(' ').split(/\s*\/\s*/) : [];
    var diff = parse((at > 0 ? diffLines.slice(at) : diffLines).join('\n'));
    /* 沒有標題行、直接 1. 2. 編號時，parse 不會有 title */
    if (filled(diff)) {
      var w = head('diff', at > -1 ? '服務內容' : '差異化優勢', diff, '為什麼選擇 ' + short);
      if (nums.length > 1) w.insertBefore(facts(w, nums.map(function (f) { var p = f.trim().split(/\s+/); return { num: p.shift(), label: p.join('') }; })), w.firstChild);
      cards(w, diff.items, ['fa-user-check', 'fa-screwdriver-wrench', 'fa-chart-column']);
    }
    var law = parse(r['法規合規對應']);
    if (filled(law)) {
      if (law.title && !law.items.length) law.items = [{ title: law.title, desc: '' }], law.title = '';
      cards(head('law', '法規合規', law, '法規合規對應'), law.items, ['fa-scale-balanced']);
    }
    var sc = parse(r['產業應用情境']);
    if (filled(sc)) {
      var scw = head('scenario', '應用情境', sc, '應用情境');
      cards(scw, sc.items, ['fa-lock', 'fa-user-secret', 'fa-hard-drive', 'fa-headset']);
      if (sc.tail) scw.appendChild(el('p', 'xdr-lead xdr-tail', sc.tail));
    }
    var links = lines(r['外部網址']).map(function (l) { var i = l.lastIndexOf('｜'); return { t: l.slice(0, i).trim(), u: l.slice(i + 1).trim() }; })
      .filter(function (l) { return l.t && /^https?:\/\//i.test(l.u); });
    if (links.length) {
      var lw = head('links', '相關資訊', { title: '相關資訊', lead: [] });
      links.forEach(function (l) {
        var a = lw.appendChild(el('p', 'xdr-lead')).appendChild(el('a', '', l.t)); a.href = l.u; a.target = '_blank'; a.rel = 'noopener';
      });
    }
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
