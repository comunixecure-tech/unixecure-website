/* 頁面 SEO：補上 description、分享用 og 標籤、canonical。
   優先順序：試算表「頁面 SEO」分頁（行銷填）→ 頁面本身的標題與內容（自動帶入）→ 預設值。
   試算表只認固定頁面（以檔名對應）；新聞、案例、報告書、產品等內頁沿用各自的 SEO 欄位或標題。
   注意：這是瀏覽器執行後才寫入，搜尋引擎與社群預覽抓不抓得到要看對方；正式版建議由後端在伺服器端輸出 */
(function () {
  if (window.UX_IS_PREVIEW) return;
  var URL = 'https://docs.google.com/spreadsheets/d/10muKVa2PGvPXsEP-07fZ1GzVV4pKK3DIxrxkDrC8xc8/gviz/tq?tqx=out:csv&headers=1&gid=1234220550';
  var CACHE = 'ux_sheet_seo_v1';
  var SITE = 'uniXecure 智慧資安科技';
  var DEFAULT_IMG = 'assets/hero-office.jpg';
  var page = location.pathname.split('/').pop() || 'index.html';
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
  function mine(csv) {
    if (!csv) return null;
    var rows = parseCsv(csv), head = (rows[0] || []).map(function (h) { return h.trim(); }), found = null;
    rows.slice(2).forEach(function (r) {
      var o = {}; head.forEach(function (h, i) { o[h] = (r[i] || '').trim(); });
      if ((o['頁面'] || '').toLowerCase() === page.toLowerCase()) found = o;
    });
    return found;
  }
  function meta(attr, key, val) {
    if (!val) return;
    var el = document.head.querySelector('meta[' + attr + '="' + key + '"]');
    if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el); }
    el.setAttribute('content', val);
  }
  function abs(u) { try { return new window.URL(u, location.href).href; } catch (e) { return u; } }
  function firstText() {
    var el = document.querySelector('.page-hero__sub, .it-head__lede, .article__lead, .rep-hero__desc, main p, .hero p, p');
    var t = el ? el.textContent.replace(/\s+/g, ' ').trim() : '';
    return t.length > 110 ? t.slice(0, 108) + '…' : t;
  }
  function apply() {
    var row = null;
    try { row = mine(localStorage.getItem(CACHE)); } catch (e) { /* 沒有快取就用自動值 */ }
    var title = (row && row['標題']) || document.title;
    var existing = document.head.querySelector('meta[name="description"]');
    var desc = (row && row['描述']) || (existing && existing.content) || firstText();
    var img = (row && row['分享圖網址']) || (document.head.querySelector('meta[property="og:image"]') || {}).content || DEFAULT_IMG;
    if (row && row['標題']) document.title = row['標題'];
    meta('name', 'description', desc);
    meta('property', 'og:title', title);
    meta('property', 'og:description', desc);
    meta('property', 'og:image', abs(img));
    meta('property', 'og:type', 'website');
    meta('property', 'og:site_name', SITE);
    meta('property', 'og:locale', 'zh_TW');
    meta('name', 'twitter:card', 'summary_large_image');
    var can = document.head.querySelector('link[rel="canonical"]');
    if (!can) { can = document.createElement('link'); can.rel = 'canonical'; document.head.appendChild(can); }
    can.href = location.origin + location.pathname + location.search.replace(/[?&](preview|tag)=[^&]*/g, '');
  }
  function start() { apply(); setTimeout(apply, 1500); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  if (window.fetch) {
    fetch(URL).then(function (r) { if (!r.ok) throw r; return r.text(); }).then(function (t) {
      try { if (localStorage.getItem(CACHE) !== t) { localStorage.setItem(CACHE, t); apply(); } } catch (e) { /* 存不了就算了 */ }
    }).catch(function () { /* 連不到就用上次的或自動值 */ });
  }
})();
