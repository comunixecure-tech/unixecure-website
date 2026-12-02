/* 產品總覽、產品介紹、解決方案共用的小工具，資料來自 catalog-data.js */
(function () {
  var D = window.UX_CATALOG;
  var CAT = {}, DOM = {}, PROD = {};
  D.cats.forEach(function (c, i) { CAT[c.key] = c; c.order = i; });
  D.products.sort(function (a, b) { return CAT[a.cat].order - CAT[b.cat].order; });
  D.domains.forEach(function (d) { DOM[d.key] = d; });
  D.products.forEach(function (p) { PROD[p.id] = p; });

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  window.UXC = {
    data: D, CAT: CAT, DOM: DOM, PROD: PROD, esc: esc,
    href: function (p) { return p.href || ('product.html?id=' + encodeURIComponent(p.id)); },
    logoImgs: function (p) {
      var alt = ' alt="' + esc(p.name) + '" loading="lazy"';
      return p.logoDark
        ? '<img class="logo-l" src="' + esc(p.logo) + '"' + alt + ' /><img class="logo-d" src="' + esc(p.logoDark) + '"' + alt + ' />'
        : '<img class="logo-auto" src="' + esc(p.logo) + '"' + alt + ' />';
    },
    logo: function (p) { return '<div class="logo-plate">' + UXC.logoImgs(p) + '</div>'; },
    catTag: function (p) { return '<span class="cat-tag cat-tag--' + p.cat + '">' + esc(CAT[p.cat].name) + '</span>'; },
    // compact：解決方案步驟用，名稱下面改放產品說明，讓人看得懂這一步用的是什麼
    // 卡片頂端色條與漸層用類別色；compact 給解決方案步驟用，不放類別與領域
    tile: function (p, compact) {
      var full = compact !== true;
      var doms = p.dom.map(function (k) { return '<span><i class="fa-solid ' + DOM[k].icon + '"></i>' + esc(DOM[k].name) + '</span>'; }).join('');
      return '<a class="b-tile pt cat-tag--' + p.cat + '" href="' + UXC.href(p) + '">' +
        (full ? '<span class="cat-tag cat-tag--' + p.cat + ' pt__cat">' + esc(CAT[p.cat].name) + '</span>' : '') +
        '<span class="b-tile__logo-slot">' + UXC.logoImgs(p) + '</span>' +
        '<span class="pt__name">' + esc(p.name) + '<span class="pt__sub">' + esc(p.sub) + '</span></span>' +
        (full ? '<span class="pt__doms">' + doms + '</span>' : '') + '</a>';
    },
    meta: function (p) { return CAT[p.cat].name; },
    domPills: function (p, linked) {
      return p.dom.map(function (k) {
        var d = DOM[k], inner = '<i class="fa-solid ' + d.icon + '"></i>' + esc(d.name);
        return linked ? '<a class="dom-pill" href="products.html?dom=' + k + '">' + inner + '</a>' : '<span class="dom-pill">' + inner + '</span>';
      }).join('');
    },
    scenariosOf: function (pid) {
      return D.scenarios.filter(function (s) {
        return s.steps.some(function (st) { return st.products.indexOf(pid) > -1; });
      });
    },
    param: function (k) { return new URLSearchParams(location.search).get(k); }
  };
})();
