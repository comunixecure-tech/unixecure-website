/* 新聞、成功案例、報告書的內頁：網址帶 ?s=代稱 時，依試算表那一列的資料重畫內容。
   沒帶 ?s=、或找不到那一列，就維持原本的示範內頁。需先載入 md-lite.js、newsroom-sheet.js */
(function () {
  var s = (/[?&]s=([^&]+)/.exec(location.search) || [])[1];
  if (!s || window.UX_IS_PREVIEW) return;
  s = decodeURIComponent(s).toLowerCase();
  var it = ((window.UX_NEWSROOM || {}).items || []).filter(function (x) { return x._d && x.id.toLowerCase() === s; })[0];
  if (!it) return;
  var d = it._d;
  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function md(t) { return window.UXMD ? UXMD.render(t || '') : ''; }
  function inl(t) { return md(t).replace(/^<p>|<\/p>$/g, ''); }
  function put(sel, o) {
    document.querySelectorAll(sel).forEach(function (el) {
      if (o.html != null) el.innerHTML = o.html;
      if (o.text != null) el.textContent = o.text;
      if (o.hide != null) el.style.display = o.hide ? 'none' : '';
    });
  }
  var date = (it.date || '').replace(/-/g, ' / ');
  /* 標籤由相關產品自動帶入，連到該產品頁 */
  var tags = (it.prods || []).map(function (id) { var p = window.UXC && UXC.data.products.filter(function (x) { return x.id === id; })[0]; return p ? '<a class="tag tag--outline" href="' + esc(UXC.href(p)) + '">#' + esc(p.name) + '</a>' : ''; }).join('');
  var cta = d.ctaText && d.ctaUrl ? '<a class="nav__cta" href="' + esc(d.ctaUrl) + '">' + esc(d.ctaText) + ' <i class="fa-solid fa-arrow-right"></i></a>' : '';
  var banner = it.__cover ? '<img src="' + esc(it.__cover) + '" alt="" style="width:100%;height:100%;object-fit:cover" />' : '';
  document.title = it.title + ' | uniXecure';
  var ops = [{ sel: '#articleTitle,.rep-hero__title', text: it.title }, { sel: '.article__promo', hide: true }, { sel: '.article__pagenav,.more-sec', hide: true }, { sel: '.read-subnav__title', text: it.title }];
  if (/news-detail/.test(location.pathname)) {
    ops.push({ sel: '.article-hero__date', html: '<i class="fa-regular fa-calendar"></i>' + date },
      { sel: '.article__lead', text: it.desc, hide: !it.desc },
      { sel: '.article__banner', html: banner, hide: !banner },
      { sel: '.article__body', html: md(d.body) },
      { sel: '.article__promo-cta', html: cta, hide: !cta },
      { sel: '.article__tags', html: tags, hide: !tags });
  } else if (/cases-detail/.test(location.pathname)) {
    var sec = function (h, t) { return t ? '<h2>' + h + '</h2>' + md(t) : ''; };
    /* 導入方案：填的字對得到產品就放 logo 和連結；沒填就用「相關產品」 */
    var own = (window.UXC && UXC.data.products) || [];
    var find = function (n) {
      var t = n.toLowerCase();
      return (window.UXC && UXC.byCode(n)) || own.filter(function (x) { return t.indexOf(x.name.toLowerCase()) >= 0; }).sort(function (x, y) { return y.name.length - x.name.length; })[0];
    };
    var picks = d.solutions.length ? d.solutions.map(function (n) { return { text: n, p: find(n) }; })
      : it.prods.map(function (id) { return UXC.PROD[id]; }).filter(Boolean).map(function (p) { return { text: '', p: p }; });
    var sols = picks.map(function (x) {
      var p = x.p;
      if (!p) return '<div class="case-product__item case-product__item--text"><span class="case-product__name">' + esc(x.text) + '</span></div>';
      /* 只填代號或品牌名時補上產品副標，logo 旁邊才不會重複同一個字 */
      var bare = !x.text || UXC.byCode(x.text) === p || x.text.toLowerCase() === p.name.toLowerCase();
      var label = bare ? (p.cat === 'service' ? p.name : p.sub || p.name) : x.text;
      return '<div class="case-product__item"><div class="case-product__logobox">' + UXC.logoImgs(p) + '</div><a class="case-product__link" href="' + esc(UXC.href(p)) + '">' + esc(label) + ' <i class="fa-solid fa-arrow-right"></i></a></div>';
    }).join('');
    var subLogos = picks.filter(function (x, i, l) { return x.p && l.findIndex(function (y) { return y.p === x.p; }) === i; }).slice(0, 3).map(function (x) { return '<span class="read-subnav__plogo">' + UXC.logoImgs(x.p) + '</span>'; }).join('');
    ops.push({ sel: '.article-hero__crumb .breadcrumb__current-mid:last-of-type', text: it.ind || '' },
      { sel: '.read-subnav__meta', html: (it.ind ? '<span class="tag tag--indigo">' + esc(it.ind) + '</span>' : '') + subLogos },
      { sel: '.article > a.tag', text: it.ind || '', hide: !it.ind },
      { sel: '.article__lead', html: inl(d.intro || it.desc), hide: !(d.intro || it.desc) },
      { sel: '.article__banner', html: banner, hide: !banner },
      { sel: '.article__body', html: sec('客戶需求', d.need) + sec('解決方案', d.solution) + sec('創造價值', d.value) },
      { sel: '.case-product', html: '<div class="case-product__label">導入方案</div>' + sols, hide: !sols },
      { sel: '.article__promo-cta', html: cta, hide: !cta },
      { sel: '.article__tags', html: tags, hide: !tags });
  } else if (/reports-detail/.test(location.pathname)) {
    ops.push({ sel: '.gd', hide: true }, { sel: '.rep-hero__meta', text: [it.year, it.rtype].filter(Boolean).join(' · ') },
      { sel: '.rep-hero__desc', text: it.desc },
      { sel: '.rep-hero__cover', html: banner, hide: !banner },
      { sel: '.rep-points', html: (d.points || []).map(function (x) { return '<div class="rep-point"><i class="fa-solid fa-circle-check"></i><span>' + esc(x) + '</span></div>'; }).join('') });
  }
  ops.forEach(function (o) { put(o.sel, o); });
})();
