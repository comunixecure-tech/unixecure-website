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
  function md(t) { return window.UXMD ? UXMD.render(t || '', { rich: true }) : ''; }
  /* 內文第一行常重複文章標題，上方已有大標就不再放一次 */
  function body(t) {
    var f = function (x) { return x.replace(/^標題：/, '').replace(/[\s#*]/g, ''); }, m = /^\s*([^\n]+)\n+/.exec(t || '');
    return md(m && f(m[1]) === f(it.title) ? t.slice(m[0].length) : t);
  }
  function inl(t) { return md(t).replace(/^<p>|<\/p>$/g, ''); }
  function same(body, desc) { var f = function (t) { return (t || '').replace(/[\s*]/g, ''); }; return f(body).indexOf(f(desc).slice(0, 24)) > -1; }
  function put(sel, o) {
    document.querySelectorAll(sel).forEach(function (el) {
      if (o.html != null) el.innerHTML = o.html;
      if (o.text != null) el.textContent = o.text;
      if (o.hide != null) el.style.display = o.hide ? 'none' : '';
    });
  }
  /* 文末「更多新聞／更多案例」：同類型的其他三則，有共同相關產品的優先，其次照日期新到舊；卡片樣式跟最新消息「全部」頁籤相同 */
  function more() {
    if (it.type !== 'news' && it.type !== 'case') return '';
    var hit = function (x) { return (x.prods || []).some(function (p) { return it.prods.indexOf(p) > -1; }) ? 1 : 0; };
    var list = UX_NEWSROOM.items.filter(function (x) { return x._d && x.type === it.type && x.id !== it.id && x.title !== '（待補標題）'; })
      .sort(function (a, b) { return hit(b) - hit(a) || (a.date < b.date ? 1 : -1); }).slice(0, 3);
    if (!list.length) return '';
    return '<div class="more-sec__title">' + (it.type === 'news' ? '更多新聞' : '更多案例') + '</div><div class="lc-grid lc-grid--3 nr-cols">' + list.map(function (x, i) {
      var logos = window.UXC ? x.prods.map(function (id) { var p = UXC.PROD[id]; return p ? '<span class="nr-logo" title="' + esc(p.name) + '">' + UXC.logoImgs(p) + '</span>' : ''; }).join('') : '';
      var meta = x.type === 'case' ? x.ind : (x.date === '2000-01-01' ? '' : x.date.replace(/-/g, ' / ')) + (x.event ? ' · 活動' : '');
      return '<a class="lc-card lc-card--col" href="' + esc(x.link) + '"><div class="lc-thumb"><img src="' + esc(x.__cover || 'assets/placeholder/ph-0' + (i + 1) + '.avif') + '" alt="" loading="lazy" style="width:100%;height:100%;object-fit:cover" /></div>' +
        '<div class="lc-body"><div class="lc-meta-line"><span>' + esc(meta) + '</span>' + (logos ? '<div class="nr-logos">' + logos + '</div>' : '') + '</div><h3 class="lc-title">' + esc(x.title) + '</h3></div></a>';
    }).join('') + '</div>';
  }
  var date = (it.date || '').replace(/-/g, ' / ');
  /* 標籤由相關產品自動帶入，連到該產品頁 */
  var tags = (it.prods || []).map(function (id) { var p = window.UXC && UXC.data.products.filter(function (x) { return x.id === id; })[0]; return p ? '<a class="tag tag--outline" href="' + esc(UXC.href(p)) + '">#' + esc(p.name) + '</a>' : ''; }).join('');
  var cta = d.ctaText && d.ctaUrl ? '<a class="nav__cta" href="' + esc(d.ctaUrl) + '">' + esc(d.ctaText) + ' <i class="fa-solid fa-arrow-right"></i></a>' : '';
  var banner = it.__cover ? '<img src="' + esc(it.__cover) + '" alt="" style="width:100%;height:100%;object-fit:cover" />' : '';
  document.title = it.title + ' | uniXecure';
  var ops = [{ sel: '#articleTitle,.rep-hero__title', text: it.title }, { sel: '.article__promo', hide: true }, { sel: '.article__pagenav', hide: true }, { sel: '.more-sec', html: more(), hide: !more() }, { sel: '.read-subnav__title', text: it.title }];
  if (/news-detail/.test(location.pathname)) {
    ops.push({ sel: '.article-hero__date', html: '<i class="fa-regular fa-calendar"></i>' + date },
      /* 摘要常是內文第一段的開頭，內文已經有就不重複放 */
      { sel: '.article__lead', text: it.desc, hide: !it.desc || same(d.body, it.desc) },
      { sel: '.article__banner', html: banner, hide: !banner },
      { sel: '.article__body', html: body(d.body) },
      { sel: '.article__promo-cta', html: cta, hide: !cta },
      { sel: '.article__tags', html: tags, hide: !tags });
  } else if (/cases-detail/.test(location.pathname)) {
    var sec = function (h, t) { return t ? '<h2>' + h + '</h2>' + md(t) : ''; };
    /* 導入方案：提到的產品和「相關產品」都做成產品卡片，其他文字照原文放在上方 */
    var sols = window.UXC ? UXC.picksCase(d.solutions, it.prods) : '';
    var subLogos = it.prods.slice(0, 3).map(function (id) { var p = window.UXC && UXC.PROD[id]; return p ? '<span class="read-subnav__plogo">' + UXC.logoImgs(p) + '</span>' : ''; }).join('');
    ops.push({ sel: '.article-hero__crumb .breadcrumb__current-mid:last-of-type', text: it.ind || '' },
      { sel: '.read-subnav__meta', html: (it.ind ? '<span class="tag tag--indigo">' + esc(it.ind) + '</span>' : '') + subLogos },
      { sel: '.article > a.tag', text: it.ind || '', hide: !it.ind },
      { sel: '.article__lead', html: inl(d.intro || it.desc), hide: !(d.intro || it.desc) },
      { sel: '.article__banner', html: banner, hide: !banner },
      { sel: '.article__body', html: sec('客戶需求', d.need) + sec('解決方案', d.solution) + sec('創造價值', d.value) },
      { sel: '.case-product', html: sols, hide: !sols },
      { sel: '.article__promo-cta', html: cta, hide: !cta },
      { sel: '.article__tags', html: tags, hide: !tags });
  } else if (/reports-detail/.test(location.pathname)) {
    /* 內文有寫 ## 就用 report-page.js 的版型；沒有就維持一行一項的打勾清單 */
    var pts = (d.points || []).map(function (x) { return '<div class="rep-point"><i class="fa-solid fa-circle-check"></i><span>' + esc(x) + '</span></div>'; }).join('');
    ops.push({ sel: '.rep-hero__meta', text: [it.year, it.rtype].filter(Boolean).join(' · ') },
      { sel: '.rep-hero__desc', text: it.desc, hide: !it.desc },
      { sel: '.rep-hero__cover', html: banner, hide: !banner },
      { sel: '.rep-form__name', text: it.title },
      { sel: '#repBody', html: /^## /m.test(d.pointsMd) ? UXReport.render(d.pointsMd) : pts ? UXBlocks.section('white', '<h2 class="prod-h2">本報告內容</h2><div class="rep-points">' + pts + '</div>') : '' });
  }
  ops.forEach(function (o) { put(o.sel, o); });
})();
