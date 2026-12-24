/* 內頁共用區塊：背景款式與展開收合。內容由試算表產生的頁面（service-group.js、moc-hero.js）與靜態頁都能用
   UXBlocks.section(款式, 內容)：背景沿用產品頁現有的設計（bright/product.css），只有 5 款
     glow 藍琥珀光暈（產品簡介）、white 白底、amber 琥珀底（核心功能）、dark 深底（差異化優勢）、dots 淺藍點點（相關資訊）
   UXBlocks.fold(標題, 內容, 是否預設展開)、UXBlocks.folds([...])：展開收合，樣式在 bright/sections.css 的 .fold
     靜態頁直接寫 <div class="fold-list"><details class="fold"><summary>…</summary><div class="fold__body"><div class="fold__inner">…</div></div></details></div>，載入這支檔案就有動畫 */
(function () {
  var TONE = {
    glow: ['prod-intro', '<div class="prod-intro__bg" aria-hidden="true"><div class="prod-intro__glow prod-intro__glow--a"></div><div class="prod-intro__glow prod-intro__glow--b"></div></div>'],
    white: ['page-section--white', ''],
    amber: ['prod-features', '<div class="prod-features__deco" aria-hidden="true"></div>'],
    dark: ['page-section--dark', ''],
    dots: ['page-section--tint sg-dots', '<div class="prod-related__dots" aria-hidden="true"></div>']
  };
  function section(tone, body) {
    var t = TONE[tone] || TONE.white;
    return '<section class="page-section sg-sec ' + t[0] + '">' + t[1] + '<div class="wrap">' + body + '</div></section>';
  }
  /* list＝[[款式, 內容], …]，內容空白的略過；相鄰兩段同款、或最後一段是深底（會跟頁尾黏在一起）時換一款 */
  function sections(list) {
    var prev = '';
    list = list.filter(function (x) { return x && x[1]; });
    return list.map(function (x, i) {
      var tone = x[0];
      if (tone === 'dark' && i === list.length - 1) tone = 'dots';
      if (tone === prev) tone = prev === 'white' ? 'dots' : 'white';
      prev = tone;
      return section(tone, x[1]);
    }).join('');
  }
  /* 內容是動態產生時，把 CTA 上緣底色對齊最後一段 */
  function ctaBg(last) {
    var cta = document.querySelector('.cta');
    if (cta && last) cta.style.setProperty('--cta-bg', getComputedStyle(last).backgroundColor);
  }
  function fold(title, body, open) {
    return '<details class="fold"' + (open ? ' open' : '') + '><summary>' + title + '<i class="fa-solid fa-chevron-down" aria-hidden="true"></i></summary><div class="fold__body"><div class="fold__inner">' + body + '</div></div></details>';
  }
  function folds(items) { return '<div class="fold-list">' + items.join('') + '</div>'; }

  /* 展開收合動畫：高度由 .fold.is-shut 控制，收合時等動畫跑完才真的關閉 <details> */
  document.addEventListener('click', function (e) {
    var sum = e.target.closest('.fold > summary');
    if (!sum || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    e.preventDefault();
    var d = sum.parentNode;
    clearTimeout(d._fold);
    if (d.open && !d.classList.contains('is-shut')) {
      d.classList.add('is-shut');
      d._fold = setTimeout(function () { d.open = false; d.classList.remove('is-shut'); }, 420);
    } else {
      /* 先以收合狀態畫一次，再放開，展開才有過渡 */
      if (!d.open) { d.classList.add('is-shut'); d.open = true; }
      requestAnimationFrame(function () { requestAnimationFrame(function () { d.classList.remove('is-shut'); }); });
    }
  });
  window.UXBlocks = { section: section, sections: sections, fold: fold, folds: folds, ctaBg: ctaBg };
})();
