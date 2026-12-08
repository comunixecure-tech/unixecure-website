/* 後台外框（側欄、頂部麵包屑、頁尾）沿用設計系統的 shell.js，這裡只設定後台自己的選單。
   設計系統的樣式與互動檔從公司對外 Demo 站呼叫（已公開的檔案），官網 repo 不放一份。
   每頁 <body data-page="…">；編輯頁沿用列表的代號，側欄才會亮在同一項，麵包屑用 window.adminCrumbs 指定。 */
(function () {
  var page = document.body.dataset.page || '';
  var SHEET = 'https://docs.google.com/spreadsheets/d/10muKVa2PGvPXsEP-07fZ1GzVV4pKK3DIxrxkDrC8xc8/edit';
  /* 側欄分組：大項本身不連頁面，底下是各管理頁。組內順序跟前台 Nav 一致 */
  var MENU = [
    { icon: 'fa-house', label: '總覽', page: 'home', href: 'index.html' },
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
    { icon: 'fa-images', label: '媒體庫', page: 'library', href: 'library.html' },
    { icon: 'fa-table', label: '文案試算表', chevron: 'up' },
    { child: true, label: '自有產品文案', href: SHEET + '?gid=2037813989#gid=2037813989' },
    { child: true, label: '代理產品文案', href: SHEET + '?gid=3101#gid=3101' },
    { icon: 'fa-arrow-up-right-from-square', label: '回官網', href: '../index.html' }
  ];
  var label = '', parent = '';
  MENU.forEach(function (m) { if (!m.child) { if (m.page === page) { label = m.label; parent = ''; } else if (!label) parent = m.label; } else if (m.page === page) label = m.label; });
  var crumbs = window.adminCrumbs || [label];
  if (parent && label) crumbs = [parent].concat(crumbs);
  var pages = {};
  pages[page] = { crumbs: crumbs };
  window.uiShell = {
    brand: '官網後台',
    logo: 'fa-pen-to-square',
    themeClass: 'theme-base',
    menu: MENU,
    pages: pages,
    footer: { left: 'uniXecure 官網內容管理後台　智慧資安科技股份有限公司 © 2026', showTime: true }
  };
})();
