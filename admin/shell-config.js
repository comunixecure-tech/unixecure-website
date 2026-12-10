/* 後台外框（側欄、頂部麵包屑、頁尾）沿用設計系統的 shell.js，這裡只設定後台自己的選單。
   設計系統的樣式與互動檔從公司對外 Demo 站呼叫（已公開的檔案），官網 repo 不放一份。
   每頁 <body data-page="…">；編輯頁沿用列表的代號，側欄才會亮在同一項，麵包屑用 window.adminCrumbs 指定。 */
(function () {
  var page = document.body.dataset.page || '';
  var SHEET = 'https://docs.google.com/spreadsheets/d/10muKVa2PGvPXsEP-07fZ1GzVV4pKK3DIxrxkDrC8xc8/edit';
  /* 側欄分組：大項本身不連頁面，底下是各管理頁。組內順序跟前台 Nav 一致 */
  var MENU = [
    { icon: 'fa-arrow-up-right-from-square', label: '回官網', href: '../index.html' },
    { icon: 'fa-house', label: '總覽', page: 'home', href: 'index.html' },
    { icon: 'fa-images', label: '媒體庫', page: 'library', href: 'library.html' },
    { icon: 'fa-display', label: '首頁', chevron: 'up' },
    { child: true, label: '首頁輪播', page: 'slides', href: 'slides.html' },
    { icon: 'fa-box', label: '產品', chevron: 'up' },
    { child: true, label: '自有產品', page: 'own', href: 'own.html' },
    { child: true, label: '代理品牌', page: 'agency', href: 'agency.html' },
    { child: true, label: '代理產品', page: 'agency-items', href: 'agency-items.html' },
    { icon: 'fa-lightbulb', label: '解決方案', page: 'solutions', href: 'solutions.html' },
    { icon: 'fa-newspaper', label: '最新消息', chevron: 'up' },
    { child: true, label: '新聞中心', page: 'news', href: 'news.html' },
    { child: true, label: '成功案例', page: 'cases', href: 'cases.html' },
    { child: true, label: '影音專區', page: 'videos', href: 'videos.html' },
    { child: true, label: '報告書專區', page: 'reports', href: 'reports.html' },
    { child: true, label: '共同供應契約', page: 'contracts', href: 'contracts.html' },
    { icon: 'fa-table', label: '文案試算表（暫用）', chevron: 'up' },
    { child: true, label: '首頁輪播', href: SHEET + '?gid=2015434168#gid=2015434168' },
    { child: true, label: '解決方案', href: SHEET + '?gid=1581824273#gid=1581824273' },
    { child: true, label: '自有產品', href: SHEET + '?gid=2037813989#gid=2037813989' },
    { child: true, label: '代理品牌', href: SHEET + '?gid=3101#gid=3101' },
    { child: true, label: '代理產品', href: SHEET + '?gid=3102#gid=3102' },
    { child: true, label: '新聞中心', href: SHEET + '?gid=1622945071#gid=1622945071' },
    { child: true, label: '成功案例', href: SHEET + '?gid=782254366#gid=782254366' },
    { child: true, label: '影音專區', href: SHEET + '?gid=2038325726#gid=2038325726' },
    { child: true, label: '報告書專區', href: SHEET + '?gid=459761755#gid=459761755' },
    { child: true, label: '共同供應契約', href: SHEET + '?gid=591711112#gid=591711112' }
  ];
  var label = '', parent = '';
  MENU.forEach(function (m) { if (!m.child) { if (m.page === page) { label = m.label; parent = ''; } else if (!label) parent = m.label; } else if (m.page === page) label = m.label; });
  var crumbs = window.adminCrumbs || [label];
  if (parent && label) crumbs = [parent].concat(crumbs);
  var pages = {};
  pages[page] = { crumbs: crumbs };
  window.uiShell = {
    brand: '官網後台',
    logo: ' ',
    themeClass: 'theme-base',
    menu: MENU,
    pages: pages,
    footer: { left: 'uniXecure 官網內容管理後台　智慧資安科技股份有限公司 © 2026', showTime: true }
  };
  /* 初期上稿暫時走試算表，之後會有獨立的產品上稿專區：側欄這一組標醒目 */
  function mark() {
    var sb = document.querySelector('.sidebar'); if (!sb) return;
    sb.querySelectorAll('*').forEach(function (el) {
      if (el.children.length === 0 && /^文案試算表/.test(el.textContent.trim())) {
        var row = el.closest('li,a,.menu-item,div') || el;
        if (row) row.classList.add('menu-hl');
        var wrap = el.closest('.menu-group,li') ; if (wrap) wrap.classList.add('menu-hl-group');
      }
    });
  }
  document.addEventListener('DOMContentLoaded', function () {
    mark(); var sb = document.querySelector('.sidebar');
    if (sb) new MutationObserver(mark).observe(sb, { childList: true, subtree: true });
    setTimeout(mark, 300); setTimeout(mark, 1200);
  });
})();

/* 還沒接資料庫的頁面：醒目提示不要在這裡編輯存檔（內容不會出現在官網，也只存在這台瀏覽器）。
   所有上稿頁都顯示（內容要到試算表編輯，後台只是示意）。有對應試算表的頁面，提示裡附連結 */
(function () {
  var BASE = 'https://docs.google.com/spreadsheets/d/10muKVa2PGvPXsEP-07fZ1GzVV4pKK3DIxrxkDrC8xc8/edit';
  var SHEETS = {
    own: { gid: '2037813989', name: '新產品文案', live: 1 },
    agency: { gid: '3101', name: '代理品牌', live: 1 },
    'agency-items': { gid: '3102', name: '代理產品', live: 1 },
    news: { gid: '1622945071', name: '新聞中心' },
    cases: { gid: '782254366', name: '成功案例' },
    videos: { gid: '2038325726', name: '影音專區' },
    reports: { gid: '459761755', name: '報告書專區' },
    contracts: { gid: '591711112', name: '共同供應契約' },
    slides: { gid: '2015434168', name: '首頁輪播', live: 1 },
    solutions: { gid: '1581824273', name: '解決方案', live: 1 }
  };
  var NOT_WIRED = ['own', 'agency', 'agency-items', 'slides', 'solutions', 'news', 'cases', 'videos', 'reports', 'contracts', 'library'];
  var page = document.body.dataset.page || '';
  if (NOT_WIRED.indexOf(page) < 0) return;
  function add() {
    if (document.querySelector('.unwired-note')) return;
    var sh = SHEETS[page];
    var tip = sh
      ? '請改到試算表「<a href="' + BASE + '?gid=' + sh.gid + '#gid=' + sh.gid + '" target="_blank" rel="noopener">' + sh.name + '</a>」編輯' + (sh.live ? '，前台讀的是它' : '，目前只是上稿存放處，前台還沒讀取')
      : '請自己開一個 Excel 儲存資料';
    var n = document.createElement('div');
    n.className = 'unwired-note';
    n.setAttribute('role', 'alert');
    n.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i><span><strong>這裡還沒有接資料庫，請不要在這裡編輯存檔</strong>，在這裡改的內容不會出現在官網，也只存在這台電腦的瀏覽器，' + tip + '</span>';
    var nav = document.querySelector('.main > .nav');
    if (nav) nav.insertAdjacentElement('afterend', n); else document.body.insertBefore(n, document.body.firstChild);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', add); else add();
})();

/* 側欄的分組預設收合（只展開目前所在頁的那一組），點大項可展開／收合 */
(function () {
  function setup() {
    var list = document.querySelector('.sidebar .menu-list');
    if (!list || list.dataset.fold) return;
    list.dataset.fold = '1';
    var heads = [].slice.call(list.querySelectorAll('.menu-item')).filter(function (el) { return el.querySelector('.chevron'); });
    heads.forEach(function (h) {
      var kids = [], n = h.nextElementSibling;
      while (n && n.classList.contains('child')) { kids.push(n); n = n.nextElementSibling; }
      if (!kids.length) return;
      var open = /^文案試算表/.test(h.textContent.trim()) || kids.some(function (k) { return k.classList.contains('current'); });
      function apply() {
        kids.forEach(function (k) { k.style.display = open ? '' : 'none'; });
        var c = h.querySelector('.chevron');
        if (c) c.className = c.className.replace(/fa-angle-(up|down)/, 'fa-angle-' + (open ? 'up' : 'down'));
        h.setAttribute('aria-expanded', open);
      }
      h.addEventListener('click', function () { open = !open; apply(); });
      apply();
    });
  }
  document.addEventListener('DOMContentLoaded', function () {
    var tries = 0;
    (function wait() { if (document.querySelector('.sidebar .menu-list')) setup(); else if (tries++ < 20) setTimeout(wait, 100); })();
  });
})();
