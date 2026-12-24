/* 「產品與服務」頁（products.html?scope=own）上方的 MOC 區塊，內容讀試算表「MOC 區塊」分頁（欄位｜內容）。
   狀態不是「待審核」「完成」、或讀不到試算表時，維持原本的八大防護領域環繞圖。
   分層一行一層「分層名稱｜說明｜產品代號、產品代號」，代號同「產品文案」分頁，官網沒有的代號略過 */
(function () {
  var URL = 'https://docs.google.com/spreadsheets/d/10muKVa2PGvPXsEP-07fZ1GzVV4pKK3DIxrxkDrC8xc8/gviz/tq?tqx=out:csv&headers=1&gid=3104';
  var CACHE = 'ux_sheet_moc_v1';
  var hero = document.querySelector('.cat-hero'), box = document.getElementById('moc');
  if (!hero || !box || !window.UXC) return;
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
  function render(csv) {
    var f = {};
    parseCsv(csv || '').forEach(function (r) { f[(r[0] || '').trim()] = (r[1] || '').trim(); });
    var ok = /^(待審核|完成)$/.test(f['狀態']) && f['名稱'];
    hero.classList.toggle('has-moc', !!ok);
    if (!ok) return;
    var n = /^(MOC)\s*(.+)$/.exec(f['名稱']);
    box.innerHTML = '<div class="moc__copy">' +
        '<h2 class="moc__name">' + (n ? esc(n[1]) + ' <em>' + esc(n[2]) + '</em>' : esc(f['名稱'])) + '</h2>' +
        (f['一句話'] ? '<p class="moc__lede">' + esc(f['一句話'].replace(/。$/, '')) + '</p>' : '') +
        '<ol class="moc__stages">' + parts(f['三階段']).map(function (p) { return '<li><b>' + esc(p[0]) + '</b><span>' + esc(p[1]) + '</span></li>'; }).join('') + '</ol>' +
        '<ul class="moc__certs">' + parts(f['認證']).map(function (p) { return '<li><i class="fa-solid fa-circle-check" aria-hidden="true"></i>' + esc(p.join(' ')) + '</li>'; }).join('') + '</ul>' +
      '</div><div class="moc__layers">' + parts(f['分層']).map(function (p) {
        return '<div class="moc__layer"><div class="moc__layer-text"><b>' + esc(p[0]) + '</b><span>' + esc(p[1]) + '</span></div>' +
          '<div class="moc__chips">' + (p[2] || '').split(/[、,，]+/).map(chip).join('') + '</div></div>';
      }).join('') + '</div>';
  }
  var cached = null;
  try { cached = localStorage.getItem(CACHE); } catch (e) {}
  if (cached) render(cached);
  else hero.classList.add('moc-wait'); /* 第一次開頁先不顯示環繞圖，避免閃一下 */
  /* 從選單直接選了類別進來的人要找產品，跳過 MOC 直接到產品標題 */
  var preset = UXC.param('cat') || UXC.param('dom') || UXC.param('q');
  function jump() {
    if (!preset || !hero.classList.contains('is-own') || !hero.classList.contains('has-moc')) return;
    preset = '';
    var h = document.querySelector('.agency-hero');
    window.scrollTo({ top: h.getBoundingClientRect().top + window.scrollY - 104, behavior: 'instant' });
  }
  /* 等整頁長度排好才捲，否則會捲不到位；使用者已經自己捲動就不動 */
  ['wheel', 'touchstart', 'keydown'].forEach(function (n) { window.addEventListener(n, function () { preset = ''; }, { once: true, passive: true }); });
  function ready() { if (document.readyState === 'complete') setTimeout(jump, 0); }
  window.addEventListener('load', ready);
  function done() { hero.classList.remove('moc-wait'); ready(); }
  setTimeout(done, 3000);
  fetch(URL).then(function (r) { if (!r.ok) throw r; return r.text(); }).then(function (t) {
    try { localStorage.setItem(CACHE, t); } catch (e) {}
    if (t !== cached) render(t);
    done();
  }).catch(done);
})();
