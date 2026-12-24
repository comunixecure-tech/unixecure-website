/* XDR／MDR 產品頁：整頁內容讀試算表「產品文案」分頁中代號 XDR-MDR、語系中、狀態待審核／完成的列。
   行銷貼的是簡報式長文（小標、01 / XXX、情境 01），這裡依內容自動分段，欄位怎麼分都能排出來 */
(function () {
  var URL = 'https://docs.google.com/spreadsheets/d/10muKVa2PGvPXsEP-07fZ1GzVV4pKK3DIxrxkDrC8xc8/gviz/tq?tqx=out:csv&headers=1&gid=2037813989';
  var CACHE = 'ux_sheet_xdr_v1';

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
      .filter(function (o) { return (o['產品代號'] || '').toUpperCase() === 'XDR-MDR' && (!o['語系'] || o['語系'] === '中') && (o['狀態'] === '待審核' || o['狀態'] === '完成'); })[0];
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
  function head(id, d) {
    var s = document.getElementById(id), w = s.querySelector('.wrap');
    w.textContent = '';
    if (d.title) w.appendChild(el('h2', 'prod-h2', d.title));
    d.lead.forEach(function (t) { w.appendChild(el('p', 'xdr-lead', t)); });
    s.hidden = false;
    var tab = document.querySelector('.page-tab[href="#' + id + '"]'); if (tab) tab.hidden = false;
    return w;
  }
  function cards(w, items, icons) {
    if (!items.length) return;
    var g = w.appendChild(el('div', 'xdr-grid' + (items.length % 3 ? ' xdr-grid--2' : '')));
    items.forEach(function (it, i) {
      var c = g.appendChild(el('div', 'xdr-card reveal'));
      var ic = c.appendChild(el('i', 'fa-solid ' + icons[i % icons.length] + ' xdr-card__icon')); ic.setAttribute('aria-hidden', 'true');
      c.appendChild(el('h3', 'prod-feat__title', it.title));
      if (it.desc) c.appendChild(el('p', 'prod-feat__desc', it.desc));
    });
  }

  function render(r) {
    var name = lines(r['產品中文名稱']).filter(Boolean), hero = lines(r['Hero 一句話價值主張']).filter(Boolean);
    var $ = function (s) { return document.querySelector(s); };
    if (name.length > 1) { $('.heis-hero__title').textContent = name[0]; $('.heis-hero__title').appendChild(el('br')); $('.heis-hero__title').appendChild(el('em', '', name.slice(1).join(' '))); }
    if (r['產品英文全名']) $('.heis-hero__tag').textContent = r['產品英文全名'];
    if (hero.length) $('.heis-hero__lede').textContent = hero[0];
    if (r['SEO Title']) document.title = r['SEO Title'];
    if (r['Meta Description']) $('meta[name="description"]').setAttribute('content', r['Meta Description']);

    var intro = parse(r['產品簡介']), pains = parse(r['痛點描述']);
    if (intro.title || pains.items.length) {
      if (hero.length > 1) intro.lead.unshift(hero.slice(1).join(''));
      cards(head('pains', intro), pains.items, ['fa-file-circle-xmark', 'fa-bell', 'fa-user-clock', 'fa-triangle-exclamation']);
    }
    var sol = parse(r['關鍵數據']);
    if (sol.title) {
      var body = sol.lead.shift();
      var rest = sol.lead; sol.lead = body ? [body] : [];
      cards(head('solution', sol), pairs(rest), ['fa-bullseye', 'fa-magnifying-glass-chart', 'fa-shield-halved', 'fa-sliders', 'fa-wave-square', 'fa-tower-broadcast']);
    }
    var feat = parse(r['核心功能']);
    feat.title = feat.title || 'XDR + MDR 核心功能';
    if (feat.items.length) cards(head('features', feat), feat.items, ['fa-fingerprint', 'fa-timeline', 'fa-lock', 'fa-crosshairs', 'fa-hand', 'fa-sliders']);

    /* 差異化優勢欄：英文小標之前是重點數字，之後是 MDR 服務 */
    var diffLines = lines(r['差異化優勢']), at = -1;
    diffLines.some(function (l, i) { if (eyebrow(l)) { at = i; return true; } return false; });
    var facts = at > 0 ? diffLines.slice(0, at).filter(Boolean).join(' ').split(/\s*\/\s*/) : [];
    var mdr = parse((at > 0 ? diffLines.slice(at) : diffLines).join('\n'));
    if (mdr.title) {
      var w = head('mdr', mdr);
      if (facts.length > 1) {
        var fg = el('div', 'xdr-facts');
        facts.forEach(function (f) {
          var p = f.trim().split(/\s+/), b = fg.appendChild(el('div', 'xdr-fact reveal'));
          b.appendChild(el('strong', '', p.shift())); b.appendChild(el('span', '', p.join('')));
        });
        w.insertBefore(fg, w.firstChild);
      }
      cards(w, mdr.items, ['fa-user-check', 'fa-screwdriver-wrench', 'fa-chart-column']);
    }
    var sc = parse(r['產業應用情境']);
    if (sc.items.length) {
      var sw = head('scenario', sc);
      cards(sw, sc.items, ['fa-lock', 'fa-user-secret', 'fa-hard-drive', 'fa-headset']);
      if (sc.tail) { var p = sw.appendChild(el('p', 'xdr-lead', sc.tail)); p.style.marginTop = '32px'; }
    }
  }

  var done = false;
  function show(csv) {
    if (done) return false;
    var row = csv && pick(csv);
    if (!row) return false;
    done = true; render(row);
    if (window.initProductPage) window.initProductPage();
    return true;
  }
  var cached = null;
  try { cached = localStorage.getItem(CACHE); } catch (e) {}
  var timer = setTimeout(function () { show(cached); }, 3000);
  fetch(URL).then(function (r) { if (!r.ok) throw r; return r.text(); }).then(function (t) {
    clearTimeout(timer);
    try { localStorage.setItem(CACHE, t); } catch (e) {}
    show(t);
  }).catch(function () { clearTimeout(timer); show(cached); });
})();
