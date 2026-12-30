/* 一個服務底下有多個子服務的頁面：上方用試算表「產品文案」該服務的列，頁籤與內容用「資安檢測」分頁
   （服務代號＝<body data-code>，列順序＝頁籤順序，子服務代號填「總覽」的列放共用的大標與流程）。
   每個子服務有自己的網址 ?item=代號。只讀狀態「已填寫」「比照舊官網」、語系「中」；空白欄位整段不顯示 */
(function () {
  var BASE = 'https://docs.google.com/spreadsheets/d/10muKVa2PGvPXsEP-07fZ1GzVV4pKK3DIxrxkDrC8xc8/gviz/tq?tqx=out:csv&headers=1&gid=';
  var CACHE = 'ux_sheet_service_group_v1';
  var code = (document.body.getAttribute('data-code') || '').toLowerCase();
  var ICON = { health: 'fa-stethoscope', va: 'fa-magnifying-glass-chart', pt: 'fa-crosshairs', sast: 'fa-code', sca: 'fa-cubes', ai: 'fa-robot' };
  /* 每項服務的主色：總覽卡片 hover 與該項詳細頁（大標、光暈、步驟、圖示）共用，順序是一般、文字用深色、深色模式用淺色。沒列到的用頁面預設綠色 */
  var HUE = { health: ['#41a320', '#1b7510', '#a0e375'], va: ['#2795fb', '#1356b4', '#7dcdfd'], pt: ['#e1251b', '#a20d1e', '#f69074'],
    sast: ['#5a75d7', '#3c49ba', '#a4bbec'], sca: ['#dd6e02', '#b74c06', '#ffcd4a'], ai: ['#8449ae', '#602c82', '#bd95e3'] };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var nav = $('#itemTabs'), links = $('.page-tabs__links', nav), scroller = $('.wrap', nav), box = $('#sgContent');
  var data = null, svcName = '資安檢測服務', copy = {};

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
      .filter(function (o) { return (o[key] || '').toLowerCase() === code && /^(已填寫|比照舊官網|待審核|完成)$/.test(o['狀態']) && (!o['語系'] || o['語系'] === '中'); });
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
  function fold(title, body, open) { return UXBlocks.fold(t(title), body, open); }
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
    return UXBlocks.folds(groups.map(function (g, i) {
      return fold(g.name, g.items.map(function (x) {
        return '<div><h4>' + t(x[1]) + '</h4><p>' + t(x[2]) + '</p>' + (x[3] ? '<p class="sg-ask"><i class="fa-regular fa-circle-question" aria-hidden="true"></i> ' + t(x[3]) + '</p>' : '') + '</div>';
      }).join(''), i === 0);
    }));
  }
  function hue(id) { var c = HUE[id] || HUE.health; return '--pa:' + c[0] + ';--pa2:' + c[1] + ';--pa-soft:' + c[2]; }
  function url(id) { return location.pathname.split('/').pop() + (id ? '?item=' + encodeURIComponent(id) : ''); }

  function overview() {
    var o = data.home || {};
    return [
      ['dots', h2(o['大標'] || '服務項目') + '<div class="sg-grid">' + data.subs.map(function (s) {
        return '<a class="sg-card" data-item="' + esc(s.id) + '" href="' + url(s.id) + '" style="' + hue(s.id) + '"><i class="fa-solid ' + (ICON[s.id] || 'fa-shield-halved') + ' sg-card__icon" aria-hidden="true"></i>' +
          '<h3>' + t(s['子服務名稱']) + '</h3><p>' + t(s['一句話說明']) + '</p><i class="fa-solid fa-arrow-right sg-card__go" aria-hidden="true"></i></a>';
      }).join('') + '</div>']
    ];
  }
  /* 同功能的區塊跟產品頁用同一個版型：檢測項目＝核心功能的卡片（淺藍底，有分組時改展開收合）、情境示例與服務效益＝產業情境卡片、
     報告內容＝打勾重點、常見問題與檢測前準備＝左標題右清單。格式對不上時退回 either() */
  function pairs(v) {
    var p = parts(v);
    return p.length && p.every(function (x) { return x.length > 1; }) ? p.map(function (x) { return [t(x[0]), t(x.slice(1).join('｜'))]; }) : null;
  }
  function detail(s) {
    var B = UXBlocks, items = parts(s['檢測項目']), names = {}, story = pairs(s['情境示例']), report = pairs(s['報告內容']), faq = pairs(s['常見問題']);
    items.forEach(function (x) { names[x[0]] = 1; });
    var grouped = items.some(function (x) { return x.length > 2; }) && Object.keys(names).length < items.length;
    var flat = !grouped && items.length && items.every(function (x) { return x.length > 1; });
    /* 情境示例是同一件事的先後幾步，放在同一張情境卡片裡 */
    var scene = !s['情境示例'] ? '' : story ? B.scenes([['', '<dl class="scene-steps">' + story.map(function (x) { return '<div><dt>' + x[0] + '</dt><dd>' + x[1] + '</dd></div>'; }).join('') + '</dl>']]) : either(s['情境示例']);
    var gain = !s['服務效益'] ? '' : B.scenes([['服務效益', lines(s['服務效益']).map(function (l) { return t(l.replace('｜', '：')); }).join('<br>')]], scene);
    var prep = lines(s['檢測前準備']).map(function (l) { return t(l.replace('｜', '：')); });
    return [
      ['glow', h2(s['大標'] || s['子服務名稱']) + lines(s['服務說明']).map(function (l) { return '<p class="sg-lead">' + t(l) + '</p>'; }).join('')],
      ['dots', s['檢測項目'] && h2('檢測項目') + (flat ? B.cards(items.map(function (x) {
        return x.length > 2 ? [t(x[1]), t(x[2]) + (x[3] ? '<span class="sg-ask">' + t(x[3]) + '</span>' : '')] : [t(x[0]), t(x[1])];
      })) : checks(s['檢測項目']))],
      ['scene', (scene || gain) && (scene ? h2('情境示例') + scene : '') + gain],
      ['dots', s['報告內容'] && h2('報告內容') + (report ? B.gains([], report) : either(s['報告內容']))],
      ['glow', faq ? B.dilemma('常見問題', prep.length ? ['<b>檢測前準備</b>' + prep.join('<br>')] : [], faq) : s['常見問題'] ? h2('常見問題') + either(s['常見問題']) : ''],
      ['dots', !faq && prep.length && h2('檢測前準備') + prep.map(function (l) { return '<p class="sg-lead">' + l + '</p>'; }).join('')],
      ['dots', s['補充說明'] && h2('補充說明') + either(s['補充說明'])]
    ];
  }

  /* 主視覺跟著頁籤換：名稱、一句話、該項的服務流程（沒填流程就用總覽的） */
  function heroOf(s) {
    var m = /^(.+?)(服務)$/.exec(svcName), flow = parts((s && s['服務流程']) || (data.home || {})['服務流程']);
    $('.heis-hero__title').innerHTML = s ? t(s['子服務名稱']) : m ? t(m[1]) + '<em>' + m[2] + '</em>' : t(svcName);
    /* 「分類」欄不顯示：總覽小卡和子服務頁都拿掉了，試算表欄位保留（2026-12-29） */
    var tag = $('.heis-hero__tag');
    tag.textContent = s ? '' : copy['產品英文全名'] || '';
    tag.hidden = !tag.textContent;
    $('.heis-hero__lede').innerHTML = t(s ? s['一句話說明'] : (data.home || {})['一句話說明'] || lines(copy['Hero 一句話價值主張']).join(''));
    $('#sgSteps').innerHTML = flow.length > 1 ? UXBlocks.steps(flow.map(function (p) { return [t(p[0]), t(p[1])]; })) : '';
  }

  function current() { return new URLSearchParams(location.search).get('item') || ''; }
  function open(id, scroll) {
    var s = data.subs.filter(function (x) { return x.id === id; })[0];
    document.body.style.cssText = hue(s ? s.id : '');
    document.body.classList.toggle('sg-item', !!s);
    box.innerHTML = UXBlocks.sections(s ? detail(s) : overview());
    var from = $('.page-tab.is-active', links), to = null;
    links.querySelectorAll('.page-tab').forEach(function (a) { var on = a.dataset.item === (s ? s.id : ''); a.classList.toggle('is-active', on); if (on) to = a; });
    document.title = (s ? s['子服務名稱'] + '｜' : '') + (svcName || '資安檢測服務') + '｜uniXecure 智慧資安科技';
    $('.breadcrumb__current').textContent = (svcName || '資安檢測服務') + (s ? '／' + s['子服務名稱'] : '');
    heroOf(s);
    if (scroll) { slide(from, to); window.scrollTo({ top: 0, behavior: 'smooth' }); }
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
      copy = r;
      var zh = lines(r['產品中文名稱']); svcName = zh.join(' ');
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
  function get(gid) { return fetch(BASE + gid).then(function (r) { if (!r.ok) throw r; return r.text(); }); }
  Promise.all([get(2037813989), get(3103)]).then(function (v) {
    var next = JSON.stringify({ copy: v[0], subs: v[1] });
    if (next === cached) return;
    try { localStorage.setItem(CACHE, next); } catch (e) {}
    render(JSON.parse(next));
  }).catch(function () { if (!data) box.innerHTML = '<p class="sg-note">內容暫時讀取不到，請稍後再試</p>'; });
})();
