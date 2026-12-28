/* 內頁共用區塊：背景款式與展開收合。內容由試算表產生的頁面（service-group.js、moc-hero.js）與靜態頁都能用
   UXBlocks.section(款式, 內容)：背景沿用產品頁現有的設計（bright/product.css），只有 5 款
     glow 藍琥珀光暈（產品簡介）、white 白底、amber 琥珀底（核心功能）、dark 深底（差異化優勢）、dots 淺藍點點（相關資訊）
   UXBlocks.loop(元素, [[名稱, 說明], …])：循環流程圖，樣式在 bright/service-group.css 的 .loop
   UXBlocks.fold(標題, 內容, 是否預設展開)、UXBlocks.folds([...])：展開收合，樣式在 bright/sections.css 的 .fold
   文字區塊的版型（樣式在 bright/sections.css 的 .pg-*，參數都是已經跳脫過的 HTML）：
     split(標題, 說明, 右欄) 左標題右內容、rows([[標題, 說明, 效益], …]) 編號列、points([[圖示, 標題, 說明], …]) 無框重點、
     feats([[標題, 說明, 效益], …]) 編號卡片、facts([[數字, 說明], …]) 大數字、when([[情境, 做法], …]) 情境對照、shot(網址, 說明) 產品畫面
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
  /* 循環流程圖：steps＝[[名稱, 說明], …]，3～8 步。圈上只放短名稱（最多兩行），完整名稱和說明放中間，
     所以其他語系字變長也不會撞在一起；窄螢幕時說明移到圖下方。自動輪播，滑過、聚焦時暫停，點過就停在那一步 */
  function loop(el, steps) {
    clearInterval(el._loop);
    var esc = function (s) { return String(s || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    var n = steps.length, at = function (i, r) { var a = (i / n) * 2 * Math.PI - Math.PI / 2; return [(50 + r * Math.cos(a)).toFixed(2), (50 + r * Math.sin(a)).toFixed(2)]; };
    var arrows = '', nodes = '', panels = '';
    steps.forEach(function (s, i) {
      var p = at(i, 36), m = at(i + .5, 36);
      arrows += '<path class="loop__arrow" d="M-1,-1.4 L1,0 L-1,1.4" transform="translate(' + m[0] + ' ' + m[1] + ') rotate(' + ((i + .5) / n * 360) + ')" />';
      nodes += '<button type="button" class="loop__node' + (p[1] < 20 ? ' is-top' : '') + '" style="--x:' + p[0] + '%;--y:' + p[1] + '%" title="' + esc(s[0]) + '" aria-label="' + (i + 1) + ' ' + esc(s[0]) + '"><span class="loop__n">' + (i + 1) + '</span><span class="loop__name" aria-hidden="true">' + esc(s[0]) + '</span></button>';
      panels += '<li><b>' + esc(s[0]) + '</b>' + (s[1] ? '<span>' + esc(s[1]) + '</span>' : '') + '</li>';
    });
    el.innerHTML = '<div class="loop"><div class="loop__stage"><svg class="loop__ring" viewBox="0 0 100 100" aria-hidden="true"><circle class="loop__halo" cx="50" cy="50" r="46" /><circle class="loop__base" cx="50" cy="50" r="36" /><circle class="loop__dash" cx="50" cy="50" r="36" />' + arrows + '</svg>' + nodes + '</div><ol class="loop__panels">' + panels + '</ol></div>';
    var ns = el.querySelectorAll('.loop__node'), ps = el.querySelectorAll('.loop__panels li'), cur = 0, hold = false;
    function go(i) { cur = i; [ns, ps].forEach(function (l) { l.forEach(function (x, k) { x.classList.toggle('is-on', k === i); }); }); }
    ns.forEach(function (b, i) { b.addEventListener('click', function () { clearInterval(el._loop); go(i); }); });
    var box = el.firstChild;
    box.addEventListener('mouseenter', function () { hold = true; }); box.addEventListener('mouseleave', function () { hold = false; });
    box.addEventListener('focusin', function () { hold = true; }); box.addEventListener('focusout', function () { hold = false; });
    go(0);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) el._loop = setInterval(function () { if (!hold && !document.hidden) go((cur + 1) % n); }, 4000);
  }
  function h2(v) { return v ? '<h2 class="prod-h2">' + v + '</h2>' : ''; }
  function texts(list, center) { return list.map(function (t) { return '<p class="pg-text' + (center ? ' pg-text--center' : '') + '">' + t + '</p>'; }).join(''); }
  function split(title, lead, right) { return '<div class="pg-split"><div class="pg-split__head">' + h2(title) + texts(lead) + '</div><div>' + right + '</div></div>'; }
  function no(i) { return (i < 9 ? '0' : '') + (i + 1); }
  function p(v, cls) { return v ? '<p' + (cls ? ' class="' + cls + '"' : '') + '>' + v + '</p>' : ''; }
  function rows(list) { return '<ol class="pg-rows">' + list.map(function (x, i) { return '<li><span class="pg-rows__n">' + no(i) + '</span><div>' + (x[0] ? '<h3>' + x[0] + '</h3>' : '') + p(x[1]) + p(x[2], 'pg-gain') + '</div></li>'; }).join('') + '</ol>'; }
  function points(list) { return '<div class="pg-points' + (list.length % 3 && list.length < 5 ? ' pg-points--2' : '') + '">' + list.map(function (x) { return '<div><i class="fa-solid ' + x[0] + '" aria-hidden="true"></i><h3>' + x[1] + '</h3>' + p(x[2]) + '</div>'; }).join('') + '</div>'; }
  function feats(list) { return '<div class="pg-feats' + (list.length === 5 ? ' pg-feats--5' : list.length === 4 || list.length === 2 ? ' pg-feats--2' : '') + '">' + list.map(function (x, i) { return '<div class="pg-feat"><span class="pg-feat__n">' + no(i) + '</span><h3>' + x[0] + '</h3>' + p(x[1]) + p(x[2], 'pg-gain') + '</div>'; }).join('') + '</div>'; }
  function facts(list) { return '<div class="pg-facts">' + list.map(function (x) { return '<div><strong>' + x[0] + '</strong><span>' + x[1] + '</span></div>'; }).join('') + '</div>'; }
  function when(list) { return '<ul class="pg-when">' + list.map(function (x) { return '<li><b>' + x[0] + '</b><i class="fa-solid fa-arrow-right" aria-hidden="true"></i><span>' + (x[1] || '') + '</span></li>'; }).join('') + '</ul>'; }
  function shot(src, alt, wide) { return '<figure class="pg-shot' + (wide ? ' pg-shot--wide' : '') + '"><a href="' + src + '" target="_blank" rel="noopener"><img src="' + src + '" alt="' + alt + '" /></a><figcaption>' + alt + '</figcaption></figure>'; }
  window.UXBlocks = { h2: h2, texts: texts, split: split, rows: rows, points: points, feats: feats, facts: facts, when: when, shot: shot, loop: loop, section: section, sections: sections, fold: fold, folds: folds, ctaBg: ctaBg };
})();
