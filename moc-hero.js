/* 「產品與服務」頁（products.html?scope=own）上方的 MOC 區塊，內容讀試算表「MOC 區塊」分頁（欄位｜內容）。
   MOC 出現時不放標題與篩選區塊，改放介紹區塊（困境、成效、認證、產業情境，留空就不顯示），產品卡片夾在中間。
   網址帶了 cat／dom／q（從選單直接點類別）、狀態不是「待審核」「完成」、或讀不到試算表時，維持原本的篩選列表。
   分層一行一層「分層名稱｜說明｜產品代號、產品代號」，代號同「產品文案」分頁，官網沒有的代號略過 */
(function () {
  var URL = 'https://docs.google.com/spreadsheets/d/10muKVa2PGvPXsEP-07fZ1GzVV4pKK3DIxrxkDrC8xc8/gviz/tq?tqx=out:csv&headers=1&gid=3104';
  var CACHE = 'ux_sheet_moc_v1';
  var hero = document.querySelector('.cat-hero'), box = document.getElementById('moc');
  if (!hero || !box || !window.UXC || UXC.param('scope') !== 'own' || UXC.param('cat') || UXC.param('dom') || UXC.param('q')) return;
  var esc = UXC.esc;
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
  function parts(v) { return (v || '').split('\n').map(function (l) { return l.trim().replace(/。$/, ''); }).filter(Boolean).map(function (l) { return l.split('｜').map(function (x) { return x.trim(); }); }); }
  function chip(code) {
    var p = UXC.byCode(code);
    if (!p) return '';
    var own = p.cat === 'own' && p.logoDark;
    return '<a class="moc__chip" href="' + UXC.href(p) + '">' + (own ? '<img src="' + esc(p.logoDark) + '" alt="' + esc(p.name) + '" />' : esc(p.name)) + '</a>';
  }
  /* 主視覺圖：前三層在上、其餘在下，流動虛線往中間的 MOC 核心匯聚（畫法同首頁三層架構圖） */
  var COLOR = ['#a4bbec', '#bd95e3', '#ffcd4a', '#a0e375'], LAYER_IC = ['fa-users', 'fa-tower-broadcast', 'fa-desktop', 'fa-user-tie'], STAGE_IC = ['fa-shield-halved', 'fa-eye', 'fa-bolt'];
  function row(list, from) {
    return '<div class="moc__row" style="--n:' + list.length + '">' + list.map(function (p, i) {
      var k = (from + i) % 4;
      return '<div class="moc__layer" style="--lc:' + COLOR[k] + '"><div class="moc__layer-head"><span class="moc__layer-ic"><i class="fa-solid ' + LAYER_IC[k] + '" aria-hidden="true"></i></span><div><b>' + esc(p[0]) + '</b><span>' + esc(p[1]) + '</span></div></div>' +
        '<div class="moc__chips">' + (p[2] || '').split(/[、,，]+/).map(chip).join('') + '</div></div>';
    }).join('') + '</div>';
  }
  function flow(n, from, down) {
    var out = '';
    for (var i = 0; i < n; i++) for (var j = -1; j < 2; j++) {
      var x = 600 * (i + .5) / n + j * (n === 1 ? 120 : 24), d = down ? 'M' + x + ',0 C' + x + ',40 300,24 300,64' : 'M' + x + ',64 C' + x + ',24 300,40 300,0';
      out += '<path class="moc__line" style="--lc:' + COLOR[(from + i) % 4] + '" d="' + d + '" /><path class="moc__dash" style="--lc:' + COLOR[(from + i) % 4] + ';--d:' + ((i * 3 + j + 1) * .2).toFixed(1) + 's" d="' + d + '" />';
    }
    return '<svg class="moc__flow" viewBox="0 0 600 64" preserveAspectRatio="none" aria-hidden="true">' + out + '</svg>';
  }
  var before = document.getElementById('mocBefore'), after = document.getElementById('mocAfter');
  /* 開頭沒有「｜」的行：第一行標題、第二行導言；其餘一行一項 */
  function read(v) {
    var p = parts(v), o = { title: '', lead: '' };
    if (p.length && p[0].length === 1) o.title = p.shift()[0];
    if (p.length && p[0].length === 1) o.lead = p.shift()[0];
    o.items = p;
    return o;
  }
  function h2(o) { return o.title ? '<h2 class="prod-h2">' + esc(o.title) + '</h2>' : ''; }
  function ic(name) { return '<i class="fa-solid ' + name + '" aria-hidden="true"></i>'; }
  /* 四段刻意用不同版型，避免整頁都是卡片 */
  function pains(v) { /* 左標題、右清單 */
    var o = read(v), IC = ['fa-virus', 'fa-user-clock', 'fa-diagram-project', 'fa-scale-balanced'];
    return !o.items.length ? '' : UXBlocks.section('glow', '<div class="moc-pains"><div class="moc-pains__head">' + h2(o) + (o.lead ? '<p>' + esc(o.lead) + '</p>' : '') + '</div><ul class="moc-pains__list">' + o.items.map(function (x, i) {
      return '<li>' + ic(IC[i % 4]) + '<div><h3>' + esc(x[0]) + '</h3><p>' + esc(x[1]) + '</p></div></li>';
    }).join('') + '</ul></div>');
  }
  function gains(v, nums) { /* 大數字＋一排短句 */
    var o = read(v), n = parts(nums).slice(0, 3);
    return !o.items.length ? '' : UXBlocks.section('amber', h2(o) + (n.length ? '<dl class="moc-nums">' + n.map(function (x) {
      return '<div><dt>' + esc(x[0]) + '</dt><dd>' + esc(x[1]) + '</dd></div>';
    }).join('') + '</dl>' : '') + '<ul class="moc-gains">' + o.items.map(function (x) {
      return '<li><h3>' + ic('fa-circle-check') + esc(x[0]) + '</h3><p>' + esc(x[1]) + '</p></li>';
    }).join('') + '</ul>');
  }
  function certs(v) { /* 左說明、右圓形徽章 */
    var o = read(v);
    return !o.items.length ? '' : UXBlocks.section('dark', h2(o) + '<ul class="moc-seals">' + o.items.map(function (x) {
      return '<li><div><h3>' + esc(x[0]) + '</h3><p>' + esc(x[1]) + '</p></div><div class="moc-seals__row">' + (x[2] || '').split(/[、,，]+/).filter(Boolean).map(function (b) {
        var w = b.trim().split(/\s+/), last = w.length > 1 ? w.pop() : '';
        return '<span class="moc-seal"><span>' + (last ? '<small>' + esc(w.join(' ')) + '</small>' + esc(last) : esc(w[0])) + '</span></span>';
      }).join('') + '</div></li>';
    }).join('') + '</ul>');
  }
  function trades(v) { /* 照片橫幅，滑過或點選展開 */
    var o = read(v), IMG = ['07', '12', '13', '08'];
    return !o.items.length ? '' : UXBlocks.section('white', h2(o) + '<div class="moc-trades">' + o.items.map(function (x, i) {
      var src = /^https:\/\//.test(x[2] || '') ? x[2] : 'assets/placeholder/ph-' + IMG[i % 4] + '.avif';
      return '<button type="button" class="moc-trade' + (i ? '' : ' is-on') + '" aria-expanded="' + !i + '"><img src="' + esc(src) + '" alt="" loading="lazy" /><span class="moc-trade__txt"><b>' + esc(x[0]) + '</b><span class="moc-trade__more"><span>' + esc(x[1]) + '</span></span></span></button>';
    }).join('') + '</div>');
  }
  function pick(e) {
    var b = e.target.closest && e.target.closest('.moc-trade');
    if (!b || b.classList.contains('is-on')) return;
    b.parentNode.querySelectorAll('.moc-trade').forEach(function (x) { x.classList.toggle('is-on', x === b); x.setAttribute('aria-expanded', x === b); });
  }
  ['click', 'focusin'].forEach(function (n) { after.addEventListener(n, pick); });
  if (matchMedia('(hover: hover)').matches) after.addEventListener('mouseover', pick);
  function render(csv) {
    var f = {};
    parseCsv(csv || '').forEach(function (r) { f[(r[0] || '').trim()] = (r[1] || '').trim(); });
    var ok = /^(待審核|完成)$/.test(f['狀態']) && f['名稱'];
    hero.classList.toggle('has-moc', !!ok);
    document.body.classList.toggle('is-moc', !!ok);
    before.innerHTML = after.innerHTML = '';
    if (!ok) return;
    before.innerHTML = pains(f['企業困境']) + gains(f['服務成效'], f['關鍵數字']);
    after.innerHTML = certs(f['認證說明']) + trades(f['產業情境']);
    UXBlocks.ctaBg(after.lastElementChild);
    var n = /^(MOC)\s*(.+)$/.exec(f['名稱']), layers = parts(f['分層']), core = parts(f['核心'])[0] || [];
    var top = layers.slice(0, 3), low = layers.slice(3);
    box.innerHTML = '<div class="moc__copy">' +
        '<h1 class="moc__name">' + (n ? esc(n[1]) + ' <em>' + esc(n[2]) + '</em>' : esc(f['名稱'])) + '</h1>' +
        (f['一句話'] ? '<p class="moc__lede">' + esc(f['一句話'].replace(/。$/, '')) + '</p>' : '') +
        '<a class="btn btn--primary moc__cta" href="contact.html">聯絡我們 <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>' +
        '<ul class="moc__certs">' + parts(f['認證']).map(function (p) { return '<li><i class="fa-solid fa-circle-check" aria-hidden="true"></i>' + esc(p.join(' ')) + '</li>'; }).join('') + '</ul>' +
      '</div><div class="moc__map">' +
        row(top, 0) + flow(top.length, 0, true) +
        '<div class="moc__core"><div class="moc__hex" aria-hidden="true"><span>MOC</span></div><div class="moc__core-main">' +
          (core[0] ? '<p class="moc__core-title">' + esc(core[0]) + (core[1] ? '<span>' + esc(core[1]) + '</span>' : '') + '</p>' : '') +
          '<ol class="moc__stages">' + parts(f['三階段']).map(function (p, i) { return '<li><b><i class="fa-solid ' + STAGE_IC[i % 3] + '" aria-hidden="true"></i>' + esc(p[0]) + '</b><span>' + esc(p[1]) + '</span></li>'; }).join('') + '</ol>' +
        '</div></div>' +
        (low.length ? flow(low.length, 3, false) + row(low, 3) : '') +
      '</div>';
  }
  var cached = null;
  try { cached = localStorage.getItem(CACHE); } catch (e) {}
  if (cached) render(cached);
  else hero.classList.add('moc-wait'); /* 第一次開頁先不顯示環繞圖，避免閃一下 */
  function done() { hero.classList.remove('moc-wait'); }
  setTimeout(done, 3000);
  fetch(URL).then(function (r) { if (!r.ok) throw r; return r.text(); }).then(function (t) {
    try { localStorage.setItem(CACHE, t); } catch (e) {}
    if (t !== cached) render(t);
    done();
  }).catch(done);
})();
