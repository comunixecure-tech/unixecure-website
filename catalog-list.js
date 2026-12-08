/* 產品列表頁共用：搜尋、類別與防護領域篩選。需先載入 catalog-data.js、catalog.js */
(function () {
  var D = UXC.data, esc = UXC.esc;
  /* 同一套列表給三個頁面用：products.html（全部）、own.html（自有產品與服務）、agency.html（代理產品）
     <body data-scope="own|agency"> 決定這頁只列哪些類別 */
  /* 第三方平台與投資事業兩頁都列（2026-12-08） */
  var SCOPE = { own: ['own', 'service', 'third', 'invest'], agency: ['agency', 'third', 'invest'] }[document.body.dataset.scope] || null;
  var products = SCOPE ? D.products.filter(function (p) { return SCOPE.indexOf(p.cat) > -1; }) : D.products;
  var cats = SCOPE ? D.cats.filter(function (c) { return SCOPE.indexOf(c.key) > -1; }) : D.cats;
  var catRow = document.getElementById('catChips').closest('.cat-filter');
  if (cats.length < 2 && catRow) catRow.style.display = 'none';
  var state = { q: UXC.param('q') || '', cats: new Set(), doms: new Set() };
  (UXC.param('cat') || '').split(',').filter(function (k) { return UXC.CAT[k] && (!SCOPE || SCOPE.indexOf(k) > -1); }).forEach(function (k) { state.cats.add(k); });
  (UXC.param('dom') || '').split(',').filter(function (k) { return UXC.DOM[k]; }).forEach(function (k) { state.doms.add(k); });

  var kw = document.getElementById('kw');
  kw.value = state.q;

  document.getElementById('catChips').innerHTML = cats.map(function (c) {
    return '<button type="button" class="cat-chip cat-tag--' + c.key + '" data-cat="' + c.key + '">' + esc(c.name) + '<span class="cat-chip__n"></span></button>';
  }).join('');
  // 只列部分類別的頁面，類別 chip 後面接「看更多類別」連到所有產品組合
  if (SCOPE) document.getElementById('catChips').insertAdjacentHTML('beforeend', '<a class="cat-more" href="products.html">看更多類別 →</a>');
  document.getElementById('domChips').innerHTML = D.domains.map(function (d) {
    return '<button type="button" class="cat-chip" data-dom="' + d.key + '" title="' + esc(d.line) + '"><i class="fa-solid ' + d.icon + '"></i>' + esc(d.name) + '</button>';
  }).join('');

  function hay(p) {
    return [p.name, p.sub, p.tag, p.desc, p.caps.join(' '), UXC.CAT[p.cat].name,
      p.dom.map(function (k) { return UXC.DOM[k].name; }).join(' ')].join(' ').toLowerCase();
  }


  function syncUrl() {
    var q = new URLSearchParams();
    if (state.q) q.set('q', state.q);
    if (state.cats.size) q.set('cat', Array.from(state.cats).join(','));
    if (state.doms.size) q.set('dom', Array.from(state.doms).join(','));
    var s = q.toString();
    history.replaceState(null, '', location.pathname + (s ? '?' + s : ''));
  }

  function inCats(p) { return !state.cats.size || state.cats.has(p.cat); }
  function inDoms(p) { return !state.doms.size || p.dom.some(function (k) { return state.doms.has(k); }); }

  // 另一組沒有對應產品的選項就藏起來，已選的保留，避免選了卻看不到
  function syncChips() {
    document.querySelectorAll('[data-cat]').forEach(function (b) {
      var k = b.dataset.cat, n = products.filter(function (p) { return p.cat === k && inDoms(p); }).length;
      b.classList.toggle('is-on', state.cats.has(k));
      b.hidden = !n && !state.cats.has(k);
      b.querySelector('.cat-chip__n').textContent = n;
    });
    document.querySelectorAll('[data-dom]').forEach(function (b) {
      var k = b.dataset.dom, n = products.filter(function (p) { return p.dom.indexOf(k) > -1 && inCats(p); }).length;
      b.classList.toggle('is-on', state.doms.has(k));
      b.hidden = !n && !state.doms.has(k);
    });
  }

  function render() {
    syncChips();
    var terms = state.q.toLowerCase().split(/\s+/).filter(Boolean);
    var list = products.filter(function (p) {
      return inCats(p) && inDoms(p) && terms.every(function (t) { return hay(p).indexOf(t) > -1; });
    });
    var active = state.q || state.cats.size || state.doms.size;
    document.getElementById('clearBtn').hidden = !active;
    document.getElementById('resultCount').textContent = '共 ' + list.length + ' 項';
    document.getElementById('grid').innerHTML = list.length ? list.map(UXC.tile).join('')
      : '<div class="cat-empty">找不到符合的產品，換個關鍵字或<button type="button" class="cat-clear" data-clear>清除條件</button>試試</div>';
    syncUrl();
  }

  function clearAll() { state.q = ''; kw.value = ''; kwBox && kwBox.classList.remove('is-open'); state.cats.clear(); state.doms.clear(); render(); }

  // 在篩選區或列表的空白處點一下就重置
  var zones = [document.querySelector('.cat-hero'), document.querySelector('.list-main')];
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-cat],[data-dom],[data-clear]');
    if (!b) {
      var blank = !e.target.closest('a,button,input,label,.b-tile') && zones.some(function (z) { return z.contains(e.target); });
      if (blank && !String(window.getSelection())) clearAll();
      return;
    }
    if (b.hasAttribute('data-clear')) return clearAll();
    var set = b.dataset.cat ? state.cats : state.doms, key = b.dataset.cat || b.dataset.dom;
    set.has(key) ? set.delete(key) : set.add(key);
    render();
  });
  document.getElementById('clearBtn').addEventListener('click', clearAll);
  kw.addEventListener('input', function () { state.q = kw.value.trim(); render(); });
  // 搜尋框平常收成放大鏡，點了才展開；有關鍵字時維持展開
  var kwBox = document.getElementById('kwBox');
  function openKw(on) { kwBox.classList.toggle('is-open', on); }
  if (state.q) openKw(true);
  document.getElementById('kwBtn').addEventListener('click', function () {
    if (kwBox.classList.contains('is-open') && !kw.value) { openKw(false); return; }
    openKw(true); kw.focus();
  });
  kw.addEventListener('blur', function () { if (!kw.value) openKw(false); });
  kw.addEventListener('keydown', function (e) { if (e.key === 'Escape') { kw.value = ''; state.q = ''; render(); kw.blur(); } });
  /* 外部（例如代理總頁的防護領域圖）可以切換領域篩選 */
  window.UXList = { hasDom: function (k) { return products.some(function (p) { return p.dom.indexOf(k) > -1; }); }, toggleDom: function (k) { state.doms.has(k) ? state.doms.delete(k) : state.doms.add(k); render(); } };
  render();
})();
