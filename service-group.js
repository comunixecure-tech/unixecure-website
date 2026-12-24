/* 一個服務底下有多個子服務的頁面：上方用試算表「產品文案」該服務的列，頁籤與內容用「服務子項目」分頁
   （服務代號＝<body data-code>，列順序＝頁籤順序，子服務代號填「總覽」的列放共用的大標與流程）。
   每個子服務有自己的網址 ?item=代號。只讀狀態「待審核」「完成」、語系「中」；空白欄位整段不顯示 */
(function () {
  var BASE = 'https://docs.google.com/spreadsheets/d/10muKVa2PGvPXsEP-07fZ1GzVV4pKK3DIxrxkDrC8xc8/gviz/tq?tqx=out:csv&headers=1&gid=';
  var CACHE = 'ux_sheet_service_group_v1';
  var code = (document.body.getAttribute('data-code') || '').toLowerCase();
  var ICON = { health: 'fa-stethoscope', va: 'fa-magnifying-glass-chart', pt: 'fa-crosshairs', sast: 'fa-code', sca: 'fa-cubes', ai: 'fa-robot' };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var nav = $('#itemTabs'), links = $('.page-tabs__links', nav), scroller = $('.wrap', nav), box = $('#sgContent');
  var data = null, svcName = '';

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
  function rowsOf(csv, key) {
    var rows = parseCsv(csv || ''), head = (rows[0] || []).map(function (h) { return h.trim(); });
    return rows.slice(1).map(function (r) { var o = {}; head.forEach(function (h, i) { o[h] = (r[i] || '').trim(); }); return o; })
      .filter(function (o) { return (o[key] || '').toLowerCase() === code && (o['狀態'] === '待審核' || o['狀態'] === '完成') && (!o['語系'] || o['語系'] === '中'); });
  }
  function esc(s) { return String(s || '').replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  /* 只有一句的短文結尾不放句號，多句段落保留 */
  function t(s) { s = (s || '').trim(); return esc((s.match(/。/g) || []).length === 1 ? s.replace(/。$/, '') : s); }
  function lines(v) { return (v || '').split('\n').map(function (l) { return l.trim(); }).filter(Boolean); }
  function parts(v) { return lines(v).map(function (l) { return l.split('｜').map(function (x) { return x.trim(); }); }); }

  function h2(s) { return '<h2 class="prod-h2">' + t(s) + '</h2>'; }
  function cols(n) { return n === 1 ? ' sg-grid--1' : n === 2 || n === 4 ? ' sg-grid--2' : ''; }
  function cards(list) {
    return '<div class="sg-grid' + cols(list.length) + '">' + list.map(function (p) {
      return '<div class="sg-card"><h3>' + t(p[0]) + '</h3>' + (p[1] ? '<p>' + t(p.slice(1).join('｜')) + '</p>' : '') + '</div>';
    }).join('') + '</div>';
  }
  function fold(title, body, open) {
    return '<details class="sg-fold"' + (open ? ' open' : '') + '><summary>' + t(title) + '<i class="fa-solid fa-chevron-down" aria-hidden="true"></i></summary><div class="sg-fold__body">' + body + '</div></details>';
  }
  function flow(v) {
    return '<ol class="sg-flow">' + parts(v).map(function (p, i) {
      return '<li><span class="sg-flow__n">' + (i + 1) + '</span><h3>' + t(p[0]) + '</h3>' + (p[1] ? '<p>' + t(p[1]) + '</p>' : '') + '</li>';
    }).join('') + '</ol>';
  }
  /* 「標題｜說明」一行一項；沒有「｜」就當一段話 */
  function either(v) {
    var p = parts(v);
    return p.length && p.every(function (x) { return x.length > 1; }) ? cards(p) : lines(v).map(function (l) { return '<p class="sg-lead">' + t(l) + '</p>'; }).join('');
  }
  function checks(v) {
    var p = parts(v);
    if (!p.some(function (x) { return x.length > 2; })) return either(v);
    var groups = [], by = {};
    p.forEach(function (x) {
      if (x.length < 3) x = ['其他項目'].concat(x);
      if (!by[x[0]]) groups.push(by[x[0]] = { name: x[0], items: [] });
      by[x[0]].items.push(x);
    });
    return '<div class="sg-folds">' + groups.map(function (g, i) {
      return fold(g.name, g.items.map(function (x) {
        return '<div><h4>' + t(x[1]) + '</h4><p>' + t(x[2]) + '</p>' + (x[3] ? '<p class="sg-ask"><i class="fa-regular fa-circle-question" aria-hidden="true"></i> ' + t(x[3]) + '</p>' : '') + '</div>';
      }).join(''), i === 0);
    }).join('') + '</div>';
  }
  function url(id) { return location.pathname.split('/').pop() + (id ? '?item=' + encodeURIComponent(id) : ''); }

  function overview() {
    var o = data.home || {};
    return [
      h2(o['大標'] || '服務項目') + '<div class="sg-grid">' + data.subs.map(function (s) {
        return '<a class="sg-card" data-item="' + esc(s.id) + '" href="' + url(s.id) + '"><i class="fa-solid ' + (ICON[s.id] || 'fa-shield-halved') + ' sg-card__icon" aria-hidden="true"></i>' +
          (s['分類'] ? '<span class="sg-card__cat">' + t(s['分類']) + '</span>' : '') + '<h3>' + t(s['子服務名稱']) + '</h3><p>' + t(s['一句話說明']) + '</p><span class="sg-card__more">查看內容 →</span></a>';
      }).join('') + '</div>',
      o['服務流程'] && h2('服務流程') + flow(o['服務流程'])
    ];
  }
  function detail(s) {
    /* 服務效益、檢測前準備都是一小段話，並排成兩張卡 */
    var out = parts(s['報告內容']), extra = [['服務效益', s['服務效益']], ['檢測前準備', s['檢測前準備']]].filter(function (x) { return x[1]; });
    return [
      h2(s['大標'] || s['子服務名稱']) + lines(s['服務說明']).map(function (l) { return '<p class="sg-lead">' + t(l) + '</p>'; }).join(''),
      s['檢測項目'] && h2('檢測項目') + checks(s['檢測項目']),
      s['情境示例'] && h2('情境示例') + either(s['情境示例']),
      s['服務流程'] && h2('服務流程') + flow(s['服務流程']),
      out.length && h2('報告內容') + either(s['報告內容']),
      extra.length === 1 ? h2(extra[0][0]) + either(extra[0][1]) : extra.length && '<div class="sg-grid sg-grid--2">' + extra.map(function (x) {
        return '<div class="sg-card"><h3>' + x[0] + '</h3>' + lines(x[1]).map(function (l) { return '<p>' + t(l.replace('｜', '：')) + '</p>'; }).join('') + '</div>';
      }).join('') + '</div>',
      s['常見問題'] && h2('常見問題') + '<div class="sg-folds">' + parts(s['常見問題']).map(function (p) { return fold(p[0], '<p>' + t(p.slice(1).join('｜')) + '</p>'); }).join('') + '</div>',
      s['補充說明'] && h2('補充說明') + either(s['補充說明'])
    ];
  }

  function current() { return new URLSearchParams(location.search).get('item') || ''; }
  function open(id, scroll) {
    var s = data.subs.filter(function (x) { return x.id === id; })[0];
    box.innerHTML = (s ? detail(s) : overview()).filter(Boolean).map(function (h, i) {
      return '<section class="page-section sg-sec page-section--' + (i % 2 ? 'tint' : 'white') + '"><div class="wrap">' + h + '</div></section>';
    }).join('');
    var from = $('.page-tab.is-active', links), to = null;
    links.querySelectorAll('.page-tab').forEach(function (a) { var on = a.dataset.item === (s ? s.id : ''); a.classList.toggle('is-active', on); if (on) to = a; });
    document.title = (s ? s['子服務名稱'] + '｜' : '') + (svcName || '資安檢測服務') + '｜uniXecure 智慧資安科技';
    $('.breadcrumb__current').textContent = (svcName || '資安檢測服務') + (s ? '／' + s['子服務名稱'] : '');
    /* 上方區塊是動態的，把 CTA 上緣底色對齊最後一段 */
    var cta = $('.cta'), last = box.lastElementChild;
    if (cta && last) cta.style.setProperty('--cta-bg', getComputedStyle(last).backgroundColor);
    if (scroll) { slide(from, to); window.scrollTo({ top: box.offsetTop - 72 - nav.offsetHeight, behavior: 'smooth' }); }
    if (to) scroller.scrollTo({ left: to.offsetLeft - (scroller.clientWidth - to.offsetWidth) / 2, behavior: scroll ? 'smooth' : 'auto' });
    edges();
  }
  function edges() {
    nav.classList.toggle('has-left', scroller.scrollLeft > 2);
    nav.classList.toggle('has-right', scroller.scrollLeft + scroller.clientWidth < scroller.scrollWidth - 2);
  }
  /* 頁籤底線從原本的頁籤滑到新的頁籤，做法同 product.html */
  var timer = 0;
  function slide(from, to) {
    if (!from || !to || from === to || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
    var old = $('.pt-bar', links); if (old) old.remove();
    clearTimeout(timer);
    var bar = document.createElement('span'); bar.className = 'pt-bar';
    bar.style.width = from.offsetWidth + 'px'; bar.style.transform = 'translateX(' + from.offsetLeft + 'px)';
    links.appendChild(bar); nav.classList.add('is-sliding'); bar.getBoundingClientRect();
    setTimeout(function () { bar.style.width = to.offsetWidth + 'px'; bar.style.transform = 'translateX(' + to.offsetLeft + 'px)'; }, 30);
    timer = setTimeout(function () { nav.classList.remove('is-sliding'); bar.remove(); }, 1000);
  }

  function render(raw) {
    var r = rowsOf(raw.copy, '產品代號')[0], subs = rowsOf(raw.subs, '服務代號');
    if (r) {
      var zh = lines(r['產品中文名稱']); svcName = zh.join(' ');
      var m = /^(.+?)(服務)$/.exec(svcName);
      $('.heis-hero__title').innerHTML = m ? t(m[1]) + '<em>' + m[2] + '</em>' : t(svcName);
      $('.heis-hero__tag').textContent = r['產品英文全名'] || '';
      $('.heis-hero__lede').innerHTML = t(lines(r['Hero 一句話價值主張']).join(''));
      if (r['Meta Description']) $('meta[name="description"]').setAttribute('content', r['Meta Description']);
    }
    data = { home: null, subs: [] };
    subs.forEach(function (s) {
      s.id = (s['子服務代號'] || '').toLowerCase();
      if (s.id === '總覽') data.home = s; else if (s.id && s['子服務名稱']) data.subs.push(s);
    });
    if (!data.subs.length) { nav.hidden = true; box.innerHTML = '<p class="sg-note">內容準備中</p>'; return; }
    links.innerHTML = '<a class="page-tab" data-item="" href="' + url() + '">總覽</a>' + data.subs.map(function (s) {
      return '<a class="page-tab" data-item="' + esc(s.id) + '" href="' + url(s.id) + '">' + t(s['子服務名稱']) + '</a>';
    }).join('');
    nav.hidden = false;
    open(current(), false);
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-item]');
    if (!a || e.metaKey || e.ctrlKey || !data) return;
    e.preventDefault();
    history.pushState(null, '', a.getAttribute('href'));
    open(a.dataset.item, true);
  });
  window.addEventListener('popstate', function () { if (data) open(current(), false); });
  window.addEventListener('resize', edges);
  scroller.addEventListener('scroll', edges, { passive: true });
  $('.pt-arrow--l', nav).addEventListener('click', function () { scroller.scrollBy({ left: -scroller.clientWidth * 0.6, behavior: 'smooth' }); });
  $('.pt-arrow--r', nav).addEventListener('click', function () { scroller.scrollBy({ left: scroller.clientWidth * 0.6, behavior: 'smooth' }); });

  var cached = null;
  try { cached = localStorage.getItem(CACHE); if (cached) render(JSON.parse(cached)); } catch (e) { cached = null; }
  /* 從其他頁直接連到某個子服務時，捲到內容 */
  function jump() { if (current() && data && data.subs.length) window.scrollTo({ top: box.offsetTop - 72 - nav.offsetHeight }); }
  if (cached) requestAnimationFrame(jump);
  function get(gid) { return fetch(BASE + gid).then(function (r) { if (!r.ok) throw r; return r.text(); }); }
  Promise.all([get(2037813989), get(3103)]).then(function (v) {
    var next = JSON.stringify({ copy: v[0], subs: v[1] });
    if (next === cached) return;
    try { localStorage.setItem(CACHE, next); } catch (e) {}
    render(JSON.parse(next));
    if (!cached) jump();
  }).catch(function () { if (!data) box.innerHTML = '<p class="sg-note">內容暫時讀取不到，請稍後再試</p>'; });
})();
