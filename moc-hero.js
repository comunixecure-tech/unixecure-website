/* 「產品與服務」頁（products.html?scope=own）上方的 MOC 區塊，內容讀試算表「MOC 區塊」分頁（欄位｜內容）。
   MOC 出現時不放標題與篩選區塊，改放介紹區塊（困境、成效、認證、產業情境，留空就不顯示），產品卡片夾在中間。
   網址帶了 cat／dom／q（從選單直接點類別）、狀態寫「下架」、或讀不到試算表時，維持原本的篩選列表。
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
  function parts(v) { return (v || '').split('\n').map(function (l) { return l.trim().replace(/。$/, ''); }).filter(Boolean).map(function (l) { return l.split('｜').map(function (x) { return x.trim().replace(/^([^。]*)。$/, '$1'); }); }); }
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
    /* 一項後面換行接著寫的句子（沒有「｜」）併回上一項的說明，貼長文也不會漏字 */
    o.items = p.reduce(function (list, x) {
      var last = list[list.length - 1];
      if (x.length === 1 && last && last.length > 1) last[1] += '\n' + x[0]; else list.push(x);
      return list;
    }, []);
    return o;
  }
  function h2(o) { return o.title ? '<h2 class="prod-h2">' + esc(o.title) + '</h2>' : ''; }
  /* 頓號分隔的短詞折行時不切斷 */
  function seg(v) { return (v || '').split(/(?<=、)/).map(function (x) { return '<span class="moc-seg">' + esc(x) + '</span>'; }).join(''); }
  function lead(o) { return o.lead ? '<p class="moc-lead">' + esc(o.lead) + '</p>' : ''; }
  function lines(v) { return esc(v || '').replace(/\n/g, '<br />'); }
  function ic(name) { return '<i class="fa-solid ' + name + '" aria-hidden="true"></i>'; }
  /* 四段刻意用不同版型，避免整頁都是卡片 */
  function pains(v) { /* 左標題、右清單 */
    var o = read(v), IC = ['fa-virus', 'fa-user-clock', 'fa-diagram-project', 'fa-scale-balanced'];
    return !o.items.length ? '' : UXBlocks.section('glow', '<div class="moc-pains"><div class="moc-pains__head">' + h2(o) + (o.lead ? '<p>' + esc(o.lead) + '</p>' : '') + '</div><ul class="moc-pains__list">' + o.items.map(function (x, i) {
      return '<li>' + ic(IC[i % 4]) + '<div><h3>' + esc(x[0]) + '</h3><p>' + lines(x[1]) + '</p></div></li>';
    }).join('') + '</ul></div>');
  }
  function gains(v, nums) { /* 藍色漸層橫幅放大數字，下面一排短句 */
    var o = read(v), n = parts(nums).slice(0, 3), t = function (x) { return [esc(x[0]), lines(x[1])]; };
    return !o.items.length && !n.length ? '' : UXBlocks.section('dots', '<div class="moc-band">' + h2(o) + UXBlocks.gains(n.map(t), o.items.map(t)) + '</div>');
  }
  function certs(v) { /* 左說明、右圓形徽章 */
    var o = read(v);
    return !o.items.length ? '' : UXBlocks.section('dark', h2(o) + lead(o) + '<ul class="moc-seals">' + o.items.map(function (x) {
      return '<li><div><h3>' + esc(x[0]) + '</h3><p>' + lines(x[1]) + '</p></div><div class="moc-seals__row">' + (x[2] || '').split(/[、,，]+/).filter(Boolean).map(function (b) {
        var w = b.trim().split(/\s+/), last = w.length > 1 ? w.pop() : '';
        return '<span class="moc-seal"><span>' + (last ? '<small>' + esc(w.join(' ')) + '</small>' + esc(last) : esc(w[0])) + '</span></span>';
      }).join('') + '</div></li>';
    }).join('') + '</ul>');
  }
  function trades(v) { /* 照片橫幅，滑過或點選展開 */
    var o = read(v), IMG = ['07', '12', '13', '08'];
    return !o.items.length ? '' : UXBlocks.section('scene', h2(o) + lead(o) + '<div class="moc-trades">' + o.items.map(function (x, i) {
      var src = /^https:\/\//.test(x[2] || '') ? x[2] : 'assets/placeholder/ph-' + IMG[i % 4] + '.avif';
      return '<button type="button" class="moc-trade' + (i ? '' : ' is-on') + '" aria-expanded="' + !i + '"><img src="' + esc(src) + '" alt="" loading="lazy" /><span class="moc-trade__txt"><b>' + esc(x[0]) + '</b><span class="moc-trade__more"><span>' + esc(x[1]) + '</span></span></span></button>';
    }).join('') + '</div>');
  }
  /* 治理循環圖：左邊三層防線匯入中間的 MOC 核心，右邊是成效，下面接事前、事中、事後三個階段 */
  function wires(n, out) {
    var d = '';
    for (var i = 0; i < n; i++) for (var j = -1; j < 2; j++) {
      var y = 100 * (i + .5) / n + j * 2, m = 50 + j * 2, path = out ? 'M0,' + m + ' C60,' + m + ' 40,' + y + ' 100,' + y : 'M0,' + y + ' C60,' + y + ' 40,' + m + ' 100,' + m, c = out ? '#a0e375' : COLOR[i % 4];
      d += '<path class="moc__line" style="--lc:' + c + '" d="' + path + '" /><path class="moc__dash" style="--lc:' + c + ';--d:' + ((i * 3 + j + 1) * .2).toFixed(1) + 's" d="' + path + '" />';
    }
    return '<svg class="moc-loop__wire" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">' + d + '</svg>';
  }
  function loop(f, layers, core, stages) {
    var o = read(f['治理循環']), out = read(f['服務成效']).items;
    return UXBlocks.section('dark', h2(o) + lead(o) +
      '<div class="moc-loop"><ul class="moc-loop__in">' + layers.map(function (p, i) {
        return '<li class="moc__layer" style="--lc:' + COLOR[i % 4] + '"><span class="moc__layer-ic">' + ic(LAYER_IC[i % 4]) + '</span><div><h3>' + esc(p[0]) + '</h3><p>' + seg(p[1]) + '</p></div></li>';
      }).join('') + '</ul>' + wires(layers.length) +
      '<div class="moc-loop__core"><div class="moc__hex" aria-hidden="true"><span>MOC</span></div><h3>' + esc(core[0]) + '</h3><p>' + esc(core[1]) + '</p><ul>' + (core[2] || '').split(/[、,，]+/).filter(Boolean).map(function (x) { return '<li>' + esc(x.trim()) + '</li>'; }).join('') + '</ul></div>' +
      wires(out.length, true) + '<ul class="moc-loop__out">' + out.map(function (x) { return '<li>' + ic('fa-circle-check') + '<div><h3>' + esc(x[0]) + '</h3><p>' + lines(x[1]) + '</p></div></li>'; }).join('') + '</ul></div>' +
      '<ol class="moc-loop__stages">' + stages.map(function (p, i) { return '<li><h3>' + ic(STAGE_IC[i % 3]) + esc(p[0]) + '</h3><p>' + esc(p[1]) + '</p>' + (p[2] ? '<p class="moc-loop__point">' + esc(p[2]) + '</p>' : '') + '</li>'; }).join('') + '</ol>');
  }
  /* 主視覺右側：MOC 核心與三個階段環繞，細節放在下面的治理循環圖 */
  function orbit(stages) {
    var R = 38, wire = '', node = '';
    stages.forEach(function (p, i) {
      var a = -Math.PI / 2 + i * 2 * Math.PI / stages.length, x = Math.cos(a), y = Math.sin(a), c = COLOR[i % 4], at = function (r) { return (50 + r * x).toFixed(2) + ',' + (50 + r * y).toFixed(2); };
      wire += '<path class="moc__line" style="--lc:' + c + '" d="M' + at(18) + ' L' + at(30) + '" /><path class="moc__dash" style="--lc:' + c + ';--d:' + i * .2 + 's" d="M' + at(18) + ' L' + at(30) + '" />';
      node += '<div class="moc-orbit__node" style="--lc:' + c + ';left:' + (50 + R * x).toFixed(2) + '%;top:' + (50 + R * y).toFixed(2) + '%"><span class="moc__layer-ic">' + ic(STAGE_IC[i % 3]) + '</span><b>' + esc(p[0]) + '</b></div>';
    });
    return '<div class="moc-orbit"><svg class="ho__rings" viewBox="0 0 100 100" aria-hidden="true"><circle class="ho__ring ho__ring--dash" cx="50" cy="50" r="24" /><circle class="ho__ring" cx="50" cy="50" r="38" /><circle class="ho__ring ho__ring--dash ho__ring--rev" cx="50" cy="50" r="48" />' + wire + '</svg><div class="moc__hex" aria-hidden="true"><span>MOC</span></div>' + node + '</div>';
  }
  /* 服務項目：依分層分組，每項「產品代號｜名稱｜說明｜重點」，文字全部照試算表 */
  function services(v, layers) {
    var o = read(v), seen = {}, B = !!window.__mocB;
    if (!o.items.length) return '';
    o.items.forEach(function (x) { seen[(x[0] || '').toUpperCase()] = x; });
    function item(code, c) {
      var x = seen[code.trim().toUpperCase()], p = UXC.byCode(code);
      if (!x) return '';
      var logo = p && p.cat === 'own' && p.logo, tag = p ? 'a' : 'div';
      return '<' + tag + (p ? ' href="' + UXC.href(p) + '"' : '') + ' class="moc-svc__item" style="--lc:' + c + '">' +
        '<div class="moc-svc__id">' + (logo ? '<img class="moc-svc__logo" src="' + esc(p.logo) + '" alt="" /><img class="moc-svc__logo moc-svc__logo--dark" src="' + esc(p.logoDark || p.logo) + '" alt="" />' : '') + '<h4>' + esc(x[1]) + '</h4></div>' +
        '<div class="moc-svc__txt"><p>' + esc(x[2]) + '</p>' + (x[3] ? '<p class="moc-svc__point">' + ic('fa-circle-check') + esc(x[3]) + '</p>' : '') + '</div>' + (p ? '<span class="moc-svc__go">' + ic('fa-arrow-right') + '</span>' : '') + '</' + tag + '>';
    }
    var groups = layers.map(function (l, i) { return { name: l[0], desc: l[1], i: i, html: (l[2] || '').split(/[、,，]+/).map(function (c) { return item(c, COLOR[i % 4]); }).join('') }; }).filter(function (g) { return g.html; });
    /* 試算表沒列到的自有產品自動接在最後，名稱和說明讀「產品文案」，新產品才不會從這頁消失 */
    var used = {};
    layers.forEach(function (l) { (l[2] || '').split(/[、,，]+/).forEach(function (c) { var p = UXC.byCode(c); if (p) used[p.id] = 1; }); });
    var rest = Object.keys(UXC.PROD).map(function (k) { return UXC.PROD[k]; }).filter(function (p) { return p.cat === 'own' && !p.hidden && !used[p.id]; });
    if (rest.length) groups.push({ name: '其他自有產品', desc: '', i: 3, html: rest.map(function (p) { seen[p.id.toUpperCase()] = ['', p.name + (p.sub ? ' ' + p.sub : ''), p.desc || '', '']; return item(p.id, COLOR[3]); }).join('') });
    var head = function (g) { return '<span class="moc-svc__ic">' + ic(LAYER_IC[g.i % 4]) + '</span><span><b>' + esc(g.name) + '</b><small>' + seg(g.desc) + '</small></span>'; };
    return UXBlocks.section('white', h2(o) + lead(o) + (B
      ? '<div class="moc-svc moc-svc--tabs"><div class="moc-svc__nav">' + groups.map(function (g, i) { return '<button type="button" class="moc-svc__head' + (i ? '' : ' is-on') + '" aria-expanded="' + !i + '">' + head(g) + '</button>'; }).join('') + '</div><div class="moc-svc__panels">' + groups.map(function (g, i) { return '<div class="moc-svc__list"' + (i ? ' hidden' : '') + '>' + g.html + '</div>'; }).join('') + '</div></div>'
      : '<div class="moc-svc">' + groups.map(function (g) { return '<section class="moc-svc__group"><h3 class="moc-svc__head">' + head(g) + '</h3><div class="moc-svc__list">' + g.html + '</div></section>'; }).join('') + '</div>') +
      '<p class="moc-all"><a href="products.html">看所有產品組合 →</a></p>');
  }
  before.addEventListener('click', function (e) {
    var b = e.target.closest('.moc-svc__nav .moc-svc__head'); if (!b) return;
    var all = [].slice.call(b.parentNode.children), panels = b.closest('.moc-svc').querySelectorAll('.moc-svc__list');
    all.forEach(function (x, i) { x.classList.toggle('is-on', x === b); x.setAttribute('aria-expanded', x === b); panels[i].hidden = x !== b; });
  });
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
    /* 「狀態」列可以不放，有寫的話照其他分頁的規則 */
    var ok = (!f['狀態'] || /^(待審核|完成)$/.test(f['狀態'])) && f['名稱'];
    hero.classList.toggle('has-moc', !!ok);
    document.body.classList.toggle('is-moc', !!ok);
    before.innerHTML = after.innerHTML = '';
    if (!ok) return;
    var n = /^(MOC)\s*(.+)$/.exec(f['名稱']), layers = parts(f['分層']), core = parts(f['核心'])[0] || [], stages = parts(f['三階段']);
    var full = !!f['治理循環'], list = services(f['服務項目'], layers); /* 有填這兩列時用完整版：循環圖移到下方，服務項目取代產品卡片 */
    document.body.classList.toggle('has-svc', !!list);
    before.innerHTML = pains(f['企業困境']) + (full ? loop(f, layers.slice(0, 3), core, stages) : '') + (full ? list + gains('', f['關鍵數字']) : gains(f['服務成效'], f['關鍵數字']) + list);
    after.innerHTML = certs(f['認證說明']) + trades(f['產業情境']);
    var top = layers.slice(0, 3), low = layers.slice(3);
    box.innerHTML = '<div class="moc__copy">' +
        '<h1 class="moc__name">' + (n ? esc(n[1]) + ' <em>' + esc(n[2]) + '</em>' : esc(f['名稱'])) + '</h1>' +
        (f['一句話'] ? '<p class="moc__lede">' + esc(f['一句話'].replace(/。$/, '')) + '</p>' : '') +
        (f['導言'] ? '<p class="moc__lede">' + esc(f['導言']) + '</p>' : '') +
        '<a class="btn btn--primary moc__cta" href="contact.html">聯絡我們 <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>' +
        '<ul class="moc__certs">' + parts(f['認證']).map(function (p) { return '<li><i class="fa-solid fa-circle-check" aria-hidden="true"></i>' + esc(p.join(' ')) + '</li>'; }).join('') + '</ul>' +
      '</div>' + (full ? orbit(stages) : '<div class="moc__map">' +
        row(top, 0) + flow(top.length, 0, true) +
        '<div class="moc__core"><div class="moc__hex" aria-hidden="true"><span>MOC</span></div><div class="moc__core-main">' +
          (core[0] ? '<p class="moc__core-title">' + esc(core[0]) + (core[1] ? '<span>' + esc(core[1]) + '</span>' : '') + '</p>' : '') +
          '<ol class="moc__stages">' + stages.map(function (p, i) { return '<li><b><i class="fa-solid ' + STAGE_IC[i % 3] + '" aria-hidden="true"></i>' + esc(p[0]) + '</b><span>' + esc(p[1]) + '</span></li>'; }).join('') + '</ol>' +
        '</div></div>' +
        (low.length ? flow(low.length, 3, false) + row(low, 3) : '') +
      '</div>');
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
