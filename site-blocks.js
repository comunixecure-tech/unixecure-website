/* 內頁共用區塊：背景款式與展開收合。內容由試算表產生的頁面（service-group.js、moc-hero.js）與靜態頁都能用
   UXBlocks.section(款式, 內容)：背景沿用產品頁現有的設計（bright/product.css），只有 5 款
     glow 藍琥珀光暈（產品簡介）、white 白底、amber 琥珀底（核心功能）、dark 深底（差異化優勢）、dots 淺藍點點（相關資訊），另有 scene 白底加六角底圖（產業情境）
   UXBlocks.steps([[名稱, 說明], …])：流程步驟清單，樣式在 bright/service-group.css 的 .step-list
   UXBlocks.fold(標題, 內容, 是否預設展開)、UXBlocks.folds([...])：展開收合，樣式在 bright/sections.css 的 .fold
   試算表文案用的版型，全部沿用網站現有的設計，不要為了新文案另外發明（參數都是已經跳脫過的 HTML）：
     pains([[標題, 說明], …]) 痛點／挑戰卡片、stats([[數字, 說明], …]) 關鍵數據、dilemma(標題, [說明], [[標題, 說明], …]) 左標題右清單（MOC 四大困境、常見問題）、
     gains([[數字, 說明], …], [[標題, 說明], …]) MOC 大數字＋打勾重點、cards([[標題, 說明], …]) LUCAS／SRMAS 核心功能卡片、
     acc([[標題, 說明], …], [{src, alt}, …]) RAVEN 核心功能（手風琴＋右側附圖）、diff([[標題, 說明], …]) 「為什麼選擇」深底清單、
     scenes([[標題, 說明], …]) 情境／效益卡片（背景用 scene 款式）、shot(網址, 說明, 是否置中) 圖片
     靜態頁直接寫 <div class="fold-list"><details class="fold"><summary>…</summary><div class="fold__body"><div class="fold__inner">…</div></div></details></div>，載入這支檔案就有動畫 */
(function () {
  var HEX = '<svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="sc-pg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#DB4889"/><stop offset="100%" stop-color="#3C49BA"/></linearGradient></defs>' +
    [['a', '150,-120 359,32 279,278 21,278 -59,32', '0.09'], ['c', '950,40 1055,116 1015,239 885,239 845,116', '0.06'], ['d', '600,281 781,412 712,625 488,625 419,412', '0.08']].map(function (h) {
      return '<g class="pc-float pc-float--' + h[0] + '"><polygon points="' + h[1] + '" fill="url(#sc-pg)" opacity="' + h[2] + '"/></g>';
    }).join('') + '</svg>';
  var DECO = '<div class="prod-scenario__deco" aria-hidden="true">' + HEX + '</div>';
  var TONE = {
    glow: ['prod-intro', '<div class="prod-intro__bg" aria-hidden="true"><div class="prod-intro__glow prod-intro__glow--a"></div><div class="prod-intro__glow prod-intro__glow--b"></div></div>'],
    white: ['page-section--white', ''],
    amber: ['prod-features', '<div class="prod-features__deco" aria-hidden="true"></div>'],
    dark: ['page-section--dark', ''],
    dots: ['page-section--tint', ''],
    scene: ['page-section--white prod-scenario', DECO]
  };
  /* pin：核心功能固定在畫面上、捲動時逐項切換附圖，跟 RAVEN、HEIS 同一個版型 */
  function section(tone, body, pin) {
    var t = TONE[tone] || TONE.white, wrap = '<div class="wrap">' + body + '</div>';
    return '<section class="page-section sg-sec ' + t[0] + '">' + t[1] + (pin ? '<div class="prod-features__pin-track"><div class="prod-features__pin-inner">' + wrap + '</div></div>' : wrap) + '</section>';
  }
  /* list＝[[款式, 內容, 是否固定捲動], …]，內容空白的略過；相鄰兩段同款、或最後一段是深底（會跟頁尾黏在一起）時換一款 */
  function sections(list) {
    var prev = '';
    list = list.filter(function (x) { return x && x[1]; });
    return list.map(function (x, i) {
      var tone = x[0];
      if (tone === 'dark' && i === list.length - 1) tone = 'dots';
      if (tone === prev || (tone === 'white' && prev === 'scene')) tone = prev === 'white' ? 'dots' : 'white';
      prev = tone;
      return section(tone, x[1], x[2]);
    }).join('');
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
  /* 流程步驟清單（資安檢測主視覺右側）：steps＝[[名稱, 說明], …]，由上往下排，每一步的說明都直接看得到 */
  function steps(list) {
    return '<ol class="step-list">' + list.map(function (x, i) {
      return '<li><span class="step-list__n" aria-hidden="true">' + (i + 1) + '</span><div><b>' + x[0] + '</b>' + (x[1] ? '<p>' + x[1] + '</p>' : '') + '</div></li>';
    }).join('') + '</ol>';
  }
  function h2(v) { return v ? '<h2 class="prod-h2">' + v + '</h2>' : ''; }
  function texts(list, center) { return list.map(function (t) { return '<p class="pg-text' + (center ? ' pg-text--center' : '') + '">' + t + '</p>'; }).join(''); }
  function no(i) { return (i < 9 ? '0' : '') + (i + 1); }
  function ic(name, cls) { return '<i class="fa-solid ' + name + (cls ? ' ' + cls : '') + '" aria-hidden="true"></i>'; }
  function p(v, cls) { return v ? '<p' + (cls ? ' class="' + cls + '"' : '') + '>' + v + '</p>' : ''; }
  /* 依內容挑圖示，挑不到就照順序輪替 */
  var ICONS = [[/告警|雜訊|誤報/, 'fa-bell'], [/關聯|整合|串聯|分散|孤立/, 'fa-diagram-project'], [/勒索|惡意|無檔案|零時差|病毒/, 'fa-virus'], [/人力|人才|專家|團隊/, 'fa-user-shield'],
    [/耗時|緩慢|延宕|貿然|時間/, 'fa-user-clock'], [/法規|合規|稽核/, 'fa-scale-balanced'], [/自動化|劇本/, 'fa-gears'], [/雲端/, 'fa-cloud'], [/金鑰|加密|憑證/, 'fa-key'], [/報告|報表|儀表板/, 'fa-chart-line'],
    [/獵捕|狩獵|搜尋|偵測/, 'fa-magnifying-glass-chart'], [/政策|規則|調校/, 'fa-sliders'], [/AI|智慧/, 'fa-microchip'], [/郵件|釣魚/, 'fa-envelope-open-text'], [/權限|帳號|身分/, 'fa-user-lock'], [/供應/, 'fa-link'], [/弱點|漏洞/, 'fa-bug'], [/永續/, 'fa-leaf'], [/隱憂/, 'fa-triangle-exclamation']];
  var SPARE = ['fa-shield-halved', 'fa-eye', 'fa-layer-group', 'fa-network-wired', 'fa-server', 'fa-bullseye'];
  function icons(list) {
    var used = {}, k = 0;
    return list.map(function (x) {
      var hit = ICONS.filter(function (c) { return !used[c[1]] && c[0].test(x[0]); })[0] || ICONS.filter(function (c) { return !used[c[1]] && c[0].test(x[1] || ''); })[0];
      var name = hit ? hit[1] : SPARE[k++ % SPARE.length];
      used[name] = 1; return name;
    });
  }
  /* 2、4 項排兩欄，5 項上三下二，其餘三欄 */
  function cols(base, n) { return base + (n === 2 || n === 4 ? ' ' + base + '--2' : n === 5 ? ' ' + base + '--5' : ''); }
  /* 每一項都只有短標題、沒有說明時，圖示和標題排成一行，卡片才不會空 */
  function pains(list) { var I = icons(list); var brief = list.every(function (x) { return !x[1]; }); return '<div class="' + cols('prod-pains__grid', list.length) + (brief ? ' prod-pains__grid--brief' : '') + '">' + list.map(function (x, i) { return '<div class="prod-pain reveal"><div class="prod-pain__icon">' + ic(I[i]) + '</div><h3 class="prod-pain__title">' + x[0] + '</h3>' + p(x[1], 'prod-pain__desc') + '</div>'; }).join('') + '</div>'; }
  function dilemma(title, lead, list) {
    var I = icons(list);
    return '<div class="moc-pains"><div class="moc-pains__head">' + h2(title) + lead.map(function (t) { return p(t); }).join('') + '</div><ul class="moc-pains__list">' + list.map(function (x, i) { return '<li class="reveal">' + ic(I[i]) + '<div><h3>' + x[0] + '</h3>' + p(x[1]) + '</div></li>'; }).join('') + '</ul></div>';
  }
  function gains(nums, list) {
    return (nums.length ? '<dl class="moc-nums" style="--n:' + nums.length + '">' + nums.map(function (x) { return '<div><dt>' + x[0] + '</dt><dd>' + x[1] + '</dd></div>'; }).join('') + '</dl>' : '') +
      (list.length ? '<ul class="moc-gains" style="--n:' + (list.length % 4 ? 3 : 4) + '">' + list.map(function (x) { return '<li class="reveal"><h3>' + ic('fa-circle-check') + x[0] + '</h3>' + p(x[1]) + '</li>'; }).join('') + '</ul>' : '');
  }
  /* 關鍵數據：開頭是數字時，後面的單位縮小 */
  function stats(list) {
    return '<div class="prod-stats__grid" style="grid-template-columns:repeat(' + Math.min(list.length, 4) + ',1fr)">' + list.map(function (x) {
      var m = /^(\d[\d,.]*)([^\d×x\/\s].*)$/.exec(x[0]);
      return '<div class="prod-stat reveal"><div class="prod-stat__num">' + (m ? m[1] + '<span>' + m[2] + '</span>' : x[0]) + '</div>' + p(x[1], 'prod-stat__label') + '</div>';
    }).join('') + '</div>';
  }
  /* 手風琴：先把最長那一項的高度留好，切換時整塊高度不變，標題才不會跟著跳 */
  function hold(root) {
    (root || document).querySelectorAll('.prod-acc').forEach(function (acc) {
      if (acc._hold) acc._hold.disconnect();
      var texts = [].slice.call(acc.querySelectorAll('.prod-acc__desc'));
      var fit = function () {
        var rows = 0, max = 0;
        acc.querySelectorAll('.prod-acc__row').forEach(function (r) { rows += r.offsetHeight; });
        texts.forEach(function (d) { max = Math.max(max, d.offsetHeight); });
        acc.style.setProperty('--acc-open', max + 'px');
        acc.style.minHeight = rows + max + 'px';
      };
      if (window.ResizeObserver) { acc._hold = new ResizeObserver(fit); texts.forEach(function (d) { acc._hold.observe(d); }); }
      fit();
    });
  }
  function cards(list) { var I = icons(list); return '<div class="' + cols('prod-features__grid', list.length) + '">' + list.map(function (x, i) { return '<div class="prod-feat reveal">' + ic(I[i], 'prod-feat__icon') + '<h3 class="prod-feat__title">' + x[0] + '</h3>' + p(x[1], 'prod-feat__desc') + '</div>'; }).join('') + '</div>'; }
  /* 圖比項目少時平均分給各項 */
  function acc(list, shots) {
    return '<div class="prod-features__split"><div class="prod-acc__card"><div class="prod-acc' + (list.length > 5 ? ' prod-acc--many' : '') + '">' + list.map(function (x, i) {
      var s = shots[Math.floor(i * shots.length / list.length)];
      return '<div class="prod-acc__item' + (i ? '' : ' is-active') + '" data-src="' + s.src + '" data-alt="' + s.alt + '"><button type="button" class="prod-acc__row" aria-expanded="' + !i + '">' + '<span class="prod-acc__title">' + x[0] + '</span></button><div class="prod-acc__panel">' + p(x[1], 'prod-acc__desc') + '</div></div>';
    }).join('') + '</div></div><div class="prod-features__shotcol"><figure class="prod-feat-shot" style="margin:0"><img src="' + shots[0].src + '" alt="' + shots[0].alt + '" /></figure></div></div>';
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.prod-acc__item[data-src] .prod-acc__row');
    if (b) pickAcc(b.parentNode);
  });
  function pickAcc(item) {
    var box = item.closest('.prod-features__split'), img = box.querySelector('.prod-feat-shot img');
    box.querySelectorAll('.prod-acc__item').forEach(function (x) { x.classList.toggle('is-active', x === item); x.firstChild.setAttribute('aria-expanded', x === item); });
    if (img.getAttribute('src') === item.dataset.src) return;
    img.src = item.dataset.src; img.alt = item.dataset.alt;
  }
  /* 固定捲動的核心功能：依捲動進度切到對應的項目，窄螢幕不固定、維持點選 */
  function scrollAcc() {
    if (window.innerWidth <= 860) return;
    document.querySelectorAll('.prod-features__pin-track').forEach(function (track) {
      var items = track.querySelectorAll('.prod-acc__item[data-src]'), r = track.getBoundingClientRect(), total = r.height - window.innerHeight;
      if (!items.length || total <= 0) return;
      var i = Math.min(items.length - 1, Math.floor(Math.min(Math.max(-r.top, 0), total) / total * items.length));
      if (!items[i].classList.contains('is-active')) pickAcc(items[i]);
    });
  }
  var ticking = false;
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(function () { ticking = false; scrollAcc(); }); } }, { passive: true });
  function diff(list) { return '<div class="prod-diff__list">' + list.map(function (x, i) { return '<div class="prod-diff__row reveal"><div class="prod-diff__num">' + no(i) + '</div><div>' + (x[0] ? '<h3 class="prod-diff__title">' + x[0] + '</h3>' : '') + p(x[1], 'prod-diff__desc') + '</div></div>'; }).join('') + '</div>'; }
  /* 法規合規對應表格：rows＝[[法規, 要求, 如何滿足], …]，只寫兩欄時就放兩欄 */
  function law(rows, name) {
    var three = rows.some(function (r) { return r.length > 2; });
    return '<div class="prod-diff__proof-label">法規合規對應</div><div class="prod-table-wrap reveal"><table class="prod-table"><thead><tr><th>法規名稱</th>' + (three ? '<th>對應要求</th>' : '') + '<th>' + name + ' 如何滿足</th></tr></thead><tbody>' +
      rows.map(function (r) { return '<tr>' + (three ? [r[0], r[1] || '', r.slice(2).join('｜')] : [r[0], r[1] || '']).map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
  }
  /* 相關方案搭配：文字照原文，提到的產品做成卡片。自有、代理產品頁共用，自有產品頁沒有產品清單，有填這一欄時才載入 */
  function load(src) { return new Promise(function (ok, no) { var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); }
  function catalog() {
    if (window.UXC) return Promise.resolve();
    window.UX_NO_RELOAD = true;
    if (!document.querySelector('link[href*="bright/catalog.css"]')) { var c = document.createElement('link'); c.rel = 'stylesheet'; c.href = 'bright/catalog.css'; document.head.appendChild(c); }
    return load('catalog-data.js').then(function () { return load('catalog.js'); });
  }
  function match(text, selfId, fallback) {
    var m = UXC.picks(text, selfId), list = m.cards.length ? m.cards : fallback || [];
    return h2('相關方案搭配') + m.notes.map(function (n) { return '<p class="pg-text pg-text--center">' + UXC.esc(n) + '</p>'; }).join('') +
      (list.length ? '<div class="pick-grid' + (m.notes.length ? ' pg-gap' : '') + '">' + list.join('') + '</div>' : '');
  }
  /* 自有產品頁：在 before 前面（沒有就在 after 後面）補上這一段 */
  function addMatch(text, code, after, before) {
    var run = addMatch.run = (addMatch.run || 0) + 1, old = document.getElementById('match');
    if (old) old.remove();
    if (!text || !after) return;
    catalog().then(function () {
      if (run !== addMatch.run) return;
      var self = UXC.byCode(code), box = document.createElement('div');
      box.innerHTML = section('dots', match(text, self && self.id));
      var s = box.firstChild; s.id = 'match';
      s.querySelectorAll('.reveal').forEach(function (x) { x.classList.add('is-visible'); });
      if (before) before.parentNode.insertBefore(s, before); else after.parentNode.insertBefore(s, after.nextSibling);
    });
  }
  /* 情境卡片的照片是示意圖：依內容挑，同一頁不重複，挑不到就照順序輪替 */
  var PHOTO = [[/製造|工廠|產線/, '12'], [/金融|銀行|保險/, '04'], [/科技|電信|軟體公司/, '08'], [/能源|石化|電力/, '09'], [/勒索|惡意/, '11'], [/帳號|權限/, '10'], [/CVE|程式碼/, '02'], [/USB|外洩|外接/, '01'], [/團隊|7×24/, '13'], [/稽核|法遵|評鑑/, '08'], [/更新/, '05']];
  function photos(list, prev) {
    var used = {}, spare = ['13', '07', '05', '06', '08', '02'];
    (prev || '').replace(/ph-(\d+)\.avif/g, function (m, n) { used[n] = 1; });
    return list.map(function (x) {
      var t = PHOTO.filter(function (c) { return !used[c[1]] && c[0].test(x[0]); })[0] || PHOTO.filter(function (c) { return !used[c[1]] && c[0].test(x[1] || ''); })[0];
      var n = t ? t[1] : spare.filter(function (c) { return !used[c]; })[0] || '13';
      used[n] = 1; return 'assets/placeholder/ph-' + n + '.avif';
    });
  }
  /* prev：同一頁前面已經放過的情境卡片，照片不要重複 */
  function scenes(list, prev) {
    var P = photos(list, prev);
    return '<div class="prod-scenario__grid' + (list.length === 1 ? ' prod-scenario__grid--one' : list.length === 3 ? ' prod-scenario__grid--3' : '') + '">' + list.map(function (x, i) {
      return '<div class="prod-scenario__card reveal"><div class="prod-scenario__thumb"><img src="' + P[i] + '" alt="" loading="lazy" /></div><div class="prod-scenario__body">' + (x[0] ? '<span class="prod-scenario__industry">' + x[0] + '</span>' : '') + (/^</.test(x[1] || '') ? x[1] : p(x[1], 'prod-scenario__desc')) + '</div></div>';
    }).join('') + '</div>';
  }
  function shot(src, alt, wide, noCap) { return '<figure class="pg-shot' + (wide ? ' pg-shot--wide' : '') + '"><a href="' + src + '" target="_blank" rel="noopener"><img src="' + src + '" alt="' + alt + '" /></a>' + (noCap ? '' : '<figcaption>' + alt + '</figcaption>') + '</figure>'; }
  window.UXBlocks = { h2: h2, texts: texts, pains: pains, dilemma: dilemma, gains: gains, stats: stats, cards: cards, acc: acc, hold: hold, diff: diff, law: law, match: match, addMatch: addMatch, scenes: scenes, sceneDeco: DECO, shot: shot, steps: steps, section: section, sections: sections, fold: fold, folds: folds };
})();
