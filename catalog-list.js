/* 產品列表頁共用：搜尋、類別與防護領域篩選。需先載入 catalog-data.js、catalog.js */
(function () {
  var D = UXC.data, esc = UXC.esc;
  /* 自有產品、代理、所有產品共用 products.html。網址 ?scope=own|agency 是「縮減檢視」：只列該範圍的類別，
     其他類別先藏起來，點「看更多類別」才全部展開；沒有 scope 就是全部。?cat= 預選類別。第三方平台與投資事業兩邊都列 */
  var SCOPES = { own: ['own', 'service', 'third', 'invest'], agency: ['agency', 'third', 'invest'] };
  var scope = SCOPES[UXC.param('scope')] ? UXC.param('scope') : '';
  var cats = D.cats;
  var inScope = function (k) { return !scope || SCOPES[scope].indexOf(k) > -1; };
  var state = { q: UXC.param('q') || '', cats: new Set(), doms: new Set() };
  (UXC.param('cat') || '').split(',').filter(function (k) { return UXC.CAT[k]; }).forEach(function (k) { state.cats.add(k); if (!inScope(k)) scope = ''; });
  (UXC.param('dom') || '').split(',').filter(function (k) { return UXC.DOM[k]; }).forEach(function (k) { state.doms.add(k); });
  var allProducts = D.products;
  function scoped() { return scope ? allProducts.filter(function (p) { return inScope(p.cat); }) : allProducts; }
  /* 標題與說明跟著類別換：選了單一類別用該類別的標題，否則依範圍 */
  var TITLE = { own: ['自研產品', '／檢測服務'], service: ['自有資安', '服務'], third: ['第三方平台', '／整合服務'], invest: ['投資', '事業'], agency: ['代理', '品牌'] };
  var SCOPE_TITLE = { own: ['產品', '與服務'], agency: ['代理', '品牌'], '': ['所有產品', '組合'] };
  var SUB = {
    own: 'uniXecure 自主研發的資安產品與專業服務，依防護領域篩選就能找到合適的組合',
    agency: 'uniXecure 代理的國際資安品牌，依八大防護領域整理',
    '': '自有產品、資安服務和代理品牌一起看，依產品類別或防護領域篩選，也能直接搜尋遇到的資安問題'
  };
  function syncHead() {
    var one = state.cats.size === 1 ? Array.from(state.cats)[0] : '';
    var t = (one && TITLE[one]) || SCOPE_TITLE[scope];
    var h = document.getElementById('pageTitle'), sub = document.getElementById('pageSub');
    if (h) h.innerHTML = t[0] + '<em>' + t[1] + '</em>';
    if (sub) sub.textContent = SUB[scope];
    /* MOC 區塊只在「產品與服務」出現，見 moc-hero.js */
    var hero = document.querySelector('.cat-hero'); if (hero) hero.classList.toggle('is-own', scope === 'own');
    var note = document.getElementById('catNote');
    if (note) note.hidden = false;
    var title = (t[0] + t[1]).replace('／', '／') + ' | uniXecure';
    document.title = title;
  }

  var kw = document.getElementById('kw');
  kw.value = state.q;

  document.getElementById('catChips').innerHTML = cats.map(function (c) {
    return '<button type="button" class="cat-chip cat-tag--' + c.key + '" data-cat="' + c.key + '">' + esc(c.name) + '<span class="cat-chip__n"></span></button>';
  }).join('');
  // 縮減檢視時，類別 chip 後面接「看更多類別」，點了全部展開
  document.getElementById('catChips').insertAdjacentHTML('beforeend', '<button type="button" class="cat-more" id="catMore">看更多類別 →</button>');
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
    if (scope) q.set('scope', scope);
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
      var k = b.dataset.cat, n = scoped().filter(function (p) { return p.cat === k && inDoms(p); }).length;
      b.classList.toggle('is-on', state.cats.has(k));
      b.hidden = (!inScope(k) && !state.cats.has(k)) || (!n && !state.cats.has(k));
      b.querySelector('.cat-chip__n').textContent = n;
    });
    document.querySelectorAll('[data-dom]').forEach(function (b) {
      var k = b.dataset.dom, n = scoped().filter(function (p) { return p.dom.indexOf(k) > -1 && inCats(p); }).length;
      b.classList.toggle('is-on', state.doms.has(k));
      b.setAttribute('aria-pressed', state.doms.has(k));
      b.hidden = !n && !state.doms.has(k);
    });
  }

  function render() {
    syncChips();
    syncHead();
    var more = document.getElementById('catMore'); if (more) more.hidden = !scope;
    var terms = state.q.toLowerCase().split(/\s+/).filter(Boolean);
    var list = scoped().filter(function (p) {
      return inCats(p) && inDoms(p) && terms.every(function (t) { return hay(p).indexOf(t) > -1; });
    });
    var active = state.q || state.cats.size || state.doms.size;
    document.getElementById('clearBtn').hidden = !active;
    document.getElementById('resultCount').textContent = '共 ' + list.length + ' 項';
    document.getElementById('grid').innerHTML = list.length ? list.map(UXC.tile).join('')
      : '<div class="cat-empty">找不到符合的產品，換個關鍵字或<button type="button" class="cat-clear" data-clear>清除條件</button>試試</div>';
    syncUrl();
    if (UXList.onChange) UXList.onChange();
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
  document.getElementById('catMore').addEventListener('click', function () { scope = ''; render(); });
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
  /* 防護領域圖（hero-orbit.js）和防護領域標籤互相連動：圖讀 isOn／hasDom，篩選有變動時由 onChange 通知圖重畫 */
  window.UXList = { hasDom: function (k) { return state.doms.has(k) || scoped().some(function (p) { return p.dom.indexOf(k) > -1 && inCats(p); }); }, isOn: function (k) { return state.doms.has(k); }, onChange: null, toggleDom: function (k) { state.doms.has(k) ? state.doms.delete(k) : state.doms.add(k); render(); } };
  render();
})();
