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
    tile: function (p) {
      return '<a class="b-tile" href="' + UXC.href(p) + '"><span class="b-tile__logo-slot">' + UXC.logoImgs(p) + '</span>' +
        '<span class="b-tile__name">' + esc(p.name) + '</span><span class="b-tile__cue">查看產品 <i class="fa-solid fa-arrow-right"></i></span></a>';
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
