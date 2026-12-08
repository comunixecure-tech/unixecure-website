/* 後台外框（側欄、頂部麵包屑、頁尾）沿用設計系統的 shell.js，這裡只設定後台自己的選單。
   設計系統的樣式與互動檔從公司對外 Demo 站呼叫（已公開的檔案），官網 repo 不放一份。
   每頁 <body data-page="…">；編輯頁沿用列表的代號，側欄才會亮在同一項，麵包屑用 window.adminCrumbs 指定。 */
(function () {
  var page = document.body.dataset.page || '';
  var MENU = [
    { icon: 'fa-house', label: '總覽', page: 'home', href: 'index.html' },
    { icon: 'fa-newspaper', label: '新聞中心', page: 'news', href: 'news.html' },
    { icon: 'fa-trophy', label: '成功案例', page: 'cases', href: 'cases.html' },
    { icon: 'fa-circle-play', label: '影音專區', page: 'videos', href: 'videos.html' },
    { icon: 'fa-file-lines', label: '報告書專區', page: 'reports', href: 'reports.html' },
    { icon: 'fa-handshake', label: '代理產品', page: 'agency', href: 'agency.html' },
    { icon: 'fa-images', label: '媒體庫', page: 'library', href: 'library.html' },
    { icon: 'fa-table', label: '產品頁文案', href: 'https://docs.google.com/spreadsheets/d/10muKVa2PGvPXsEP-07fZ1GzVV4pKK3DIxrxkDrC8xc8/edit?gid=2037813989#gid=2037813989' },
    { icon: 'fa-arrow-up-right-from-square', label: '回官網', href: '../index.html' }
  ];
  var label = (MENU.find(function (m) { return m.page === page; }) || {}).label || '';
  var pages = {};
  pages[page] = { crumbs: window.adminCrumbs || [label] };
  window.uiShell = {
    brand: '官網後台',
    logo: 'fa-pen-to-square',
    themeClass: 'theme-base',
    menu: MENU,
    pages: pages,
    footer: { left: 'uniXecure 官網內容管理後台　智慧資安科技股份有限公司 © 2026', showTime: true }
  };
})();
