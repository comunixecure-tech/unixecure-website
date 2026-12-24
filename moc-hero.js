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
  /* 第一行沒有「｜」就是標題，其餘一行一張卡「重點｜說明」 */
  function block(v, tone, cols, icons) {
    var p = parts(v), title = p.length && p[0].length === 1 ? p.shift()[0] : '';
    if (!p.length) return '';
    return UXBlocks.section(tone, (title ? '<h2 class="prod-h2">' + esc(title) + '</h2>' : '') +
      '<div class="sg-grid sg-grid--' + cols + '">' + p.map(function (x, i) {
        return '<div class="sg-card"><i class="fa-solid ' + icons[i % icons.length] + ' sg-card__icon" aria-hidden="true"></i><h3>' + esc(x[0]) + '</h3>' + (x[1] ? '<p>' + esc(x[1]) + '</p>' : '') + '</div>';
      }).join('') + '</div>');
  }
  function render(csv) {
    var f = {};
    parseCsv(csv || '').forEach(function (r) { f[(r[0] || '').trim()] = (r[1] || '').trim(); });
    var ok = /^(待審核|完成)$/.test(f['狀態']) && f['名稱'];
    hero.classList.toggle('has-moc', !!ok);
    document.body.classList.toggle('is-moc', !!ok);
    before.innerHTML = after.innerHTML = '';
    if (!ok) return;
    before.innerHTML = block(f['企業困境'], 'glow', 4, ['fa-virus', 'fa-user-clock', 'fa-diagram-project', 'fa-scale-balanced']) +
      block(f['服務成效'], 'amber', 4, ['fa-bolt', 'fa-gauge-high', 'fa-tower-broadcast', 'fa-arrows-rotate']);
    after.innerHTML = block(f['認證說明'], 'dark', 3, ['fa-certificate', 'fa-shield-halved', 'fa-laptop']) +
      block(f['產業情境'], 'dots', 2, ['fa-landmark', 'fa-industry', 'fa-hospital', 'fa-building-columns']);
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
