/* 產品頁「相關資訊」：只放真的內容。來源是試算表「產品文案」的外部網址，加上新聞中心、成功案例、影音、報告書分頁裡
   「相關產品」有標到這個產品、而且有標題的列。兩邊都沒有就整段連頁籤一起藏起來。需先載入 newsroom-sheet.js */
(function () {
  var TAG = { news: '新聞', event: '活動', video: '影片', case: '成功案例', report: '報告書', link: '相關連結', pdf: '型錄下載', site: '官網與文件', media: '媒體報導' };
  var norm = function (v) { return String(v || '').toLowerCase().replace(/[-\s]/g, ''); };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function news(id) {
    return ((window.UX_NEWSROOM && UX_NEWSROOM.items) || []).filter(function (x) {
      /* __cover 只有試算表讀進來的列才有，示範資料一律不算 */
      return x.__cover !== undefined && x.title !== '（待補標題）' && (x.prods || []).some(function (p) { return norm(p) === norm(id); });
    }).sort(function (a, b) { return a.date < b.date ? 1 : -1; }).map(function (x) {
      return { type: x.event ? 'event' : x.type, title: x.title, url: x.link, date: x.date === '2000-01-01' ? '' : x.date.replace(/-/g, ' / '), thumb: x.__cover };
    });
  }
  function host(u) { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return ''; } }
  /* 試算表「相關資源」：影片排最前面，YouTube 自動帶縮圖，日期的位置放網站名稱 */
  function links(list) {
    var ORDER = ['video', 'pdf', 'site', 'media'];
    return (list || []).filter(function (l) { return l.url; }).sort(function (a, b) { return ORDER.indexOf(a.type) - ORDER.indexOf(b.type); }).map(function (l) {
      var yt = /youtu/.test(l.url) && /(?:v=|youtu\.be\/|\/shorts\/)([\w-]{6,})/.exec(l.url);
      return { type: l.type, title: l.label, url: l.url, date: host(l.url), thumb: yt ? 'https://img.youtube.com/vi/' + yt[1] + '/hqdefault.jpg' : '' };
    });
  }
  function card(r, n) {
    var out = /^https?:/i.test(r.url);
    return '<a class="prod-related__card card-hover' + (n >= 4 ? ' is-hidden' : '') + '" href="' + esc(r.url) + '"' + (out ? ' target="_blank" rel="noopener"' : '') + '>' +
      '<div class="prod-related__thumb"><img src="' + esc(r.thumb || 'assets/placeholder/ph-0' + (n % 8 + 1) + '.avif') + '" alt="" loading="lazy" /></div>' +
      '<div class="prod-related__body"><span class="prod-related__tag prod-related__tag--' + r.type + '">' + TAG[r.type] + '</span>' +
      '<h3 class="prod-related__title">' + esc(r.title) + '</h3><span class="prod-related__date">' + esc(r.date || '') + '</span></div></a>';
  }
  window.UXRelated = {
    items: function (id, list) { return links(list).concat(news(id)); }, card: card,
    /* 靜態產品頁：links 是試算表外部網址 */
    render: function (id, links) {
      var s = document.getElementById('related'), grid = document.getElementById('relatedGrid');
      if (!s || !grid) return;
      var list = (links || []).map(function (l) { return { type: 'link', title: l.t, url: l.u, date: host(l.u) }; }).concat(news(id));
      var tab = document.querySelector('.page-tab[href="#related"]');
      s.hidden = !list.length; if (tab) tab.hidden = !list.length;
      grid.innerHTML = list.map(card).join('').replace(/card-hover/g, 'card-hover reveal is-visible');
    }
  };
})();
