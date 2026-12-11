/* 首頁輪播：底色預設、種子資料、前台輪播。後台（admin/slides.html）也讀這支檔案的 THEMES 和 SEED。
   資料存在 localStorage（ux_admin_slides_v1），Demo 階段只有同一個瀏覽器看得到後台改的內容。
   底色是暫定的示意，之後換成設計定稿的底色，只要改 THEMES。 */
(function () {
  var KEY = 'ux_admin_slides_v1';
  var THEMES = {
    aurora: { name: '靛藍極光', bg: 'radial-gradient(ellipse 52% 72% at 80% 22%, rgba(68,83,216,.60), transparent 64%), radial-gradient(ellipse 42% 58% at 4% 92%, rgba(245,183,49,.34), transparent 64%), radial-gradient(ellipse 38% 52% at 20% 58%, rgba(219,72,137,.24), transparent 66%), radial-gradient(130% 110% at 72% 12%, #262e74 0%, #161a3a 46%, #0a0d20 100%)' }, /* token-ok：暫定底色主題，等 Aimi 設計 */
    ocean: { name: '深海藍綠', bg: 'radial-gradient(ellipse 52% 72% at 82% 24%, rgba(20,184,196,.48), transparent 64%), radial-gradient(ellipse 40% 56% at 6% 90%, rgba(60,73,186,.40), transparent 64%), radial-gradient(130% 110% at 72% 12%, #0f3a52 0%, #0b2236 46%, #06111e 100%)' }, /* token-ok：暫定底色主題，等 Aimi 設計 */
    violet: { name: '紫晶光暈', bg: 'radial-gradient(ellipse 52% 72% at 80% 20%, rgba(168,85,247,.48), transparent 64%), radial-gradient(ellipse 40% 56% at 6% 92%, rgba(236,72,153,.30), transparent 64%), radial-gradient(130% 110% at 72% 12%, #3a1f6e 0%, #1e1240 46%, #0c0820 100%)' }, /* token-ok：暫定底色主題，等 Aimi 設計 */
    ember: { name: '暗夜琥珀', bg: 'radial-gradient(ellipse 52% 72% at 82% 22%, rgba(245,158,11,.40), transparent 64%), radial-gradient(ellipse 40% 56% at 4% 90%, rgba(220,38,38,.26), transparent 64%), radial-gradient(130% 110% at 72% 12%, #3a2412 0%, #1f140c 46%, #0d0906 100%)' } /* token-ok：暫定底色主題，等 Aimi 設計 */
  };
  var SEED = [
    { id: 'brand', title: '資訊安全治理', em: '首選廠商', sub: '智慧資安科技 uniXecure，具備首屈一指國內外資安產品、身經百戰資安專家團隊、高效合規的資訊安全流程', ctaText: '聯絡我們', ctaHref: 'contact.html', theme: 'aurora', art: '', langs: ['zh'], status: 'published', startAt: '', endAt: '' },
    { id: 'new-pages', title: '新產品頁上線', em: 'SRMAS、LUCAS', sub: '系統資源監控與跡證保存，產品介紹與核心功能一次看清楚', ctaText: '看 LUCAS', ctaHref: 'lucas.html', theme: 'ocean', art: '', langs: ['zh'], status: 'published', startAt: '', endAt: '' },
    { id: 'agency', title: '國際資安品牌', em: '一站整合', sub: '依八大防護領域找到合適的代理產品', ctaText: '看代理產品', ctaHref: 'products.html?scope=agency', theme: 'violet', art: 'assets/hero-office.jpg', langs: ['zh'], status: 'published', startAt: '', endAt: '' }
  ];
  function load() {
    try { var v = JSON.parse(localStorage.getItem(KEY) || 'null'); if (Array.isArray(v)) return v; } catch (e) {}
    return SEED.map(function (s) { var o = {}; for (var k in s) o[k] = s[k]; return o; });
  }
  function nowLocal() { var d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 16); }
  function live(s, lang) {
    var t = nowLocal();
    return !s.trashed && s.status === 'published' && (!s.langs || !s.langs.length || s.langs.indexOf(lang || 'zh') > -1) &&
      (!s.startAt || s.startAt <= t) && (!s.endAt || s.endAt > t);
  }
  /* 圖片：後台上傳的圖存在媒體庫（dataURL），其餘是網站相對路徑 */
  function imgSrc(v) {
    if (!v) return '';
    try { var m = JSON.parse(localStorage.getItem('ux_admin_media_v1') || '[]').filter(function (x) { return x.path === v && x.data; })[0]; if (m) return m.data; } catch (e) {}
    return v;
  }
  function esc(s) { return String(s || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function slideHtml(s, prefix) {
    var th = THEMES[s.theme] || THEMES.aurora, art = imgSrc(s.art);
    if (art && prefix && !/^(data:|https?:)/.test(art)) art = prefix + art;
    return '<div class="hs-slide' + (art ? ' has-art' : '') + '" style="background:' + th.bg + '">' +
      '<div class="wrap hs-slide__inner"><div class="hs-slide__copy">' +
      '<h2 class="hs-slide__title">' + esc(s.title) + (s.em ? '<br /><span class="underline">' + esc(s.em) + '</span>' : '') + '</h2>' +
      (s.sub ? '<p class="hs-slide__sub">' + esc(s.sub) + '</p>' : '') +
      (s.ctaText ? '<div class="hero__cta-row"><a class="btn btn--primary" href="' + esc(s.ctaHref || '#') + '">' + esc(s.ctaText) + ' <span class="arrow">→</span></a></div>' : '') +
      '</div>' + (art ? '<div class="hs-slide__art"><img src="' + esc(art) + '" alt="" /></div>' : '') + '</div></div>';
  }
  /* 前台輪播的資料來源：Google 試算表「首頁輪播」分頁（列順序＝輪播順序）。
     讀到的內容先存在瀏覽器，下次開頁直接用，同時抓最新版，有變就原地更新；連不到就用上次的或預設 */
  var SHEET_URL = 'https://docs.google.com/spreadsheets/d/10muKVa2PGvPXsEP-07fZ1GzVV4pKK3DIxrxkDrC8xc8/gviz/tq?tqx=out:csv&gid=2015434168';
  var SHEET_CACHE = 'ux_sheet_slides_v1';
  var OK = ['待審核', '完成'];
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
  function fromSheet(csv) {
    var rows = parseCsv(csv || ''), head = (rows[0] || []).map(function (h) { return h.trim(); }), out = [];
    rows.slice(1).forEach(function (r, i) {
      var o = {}; head.forEach(function (h, k) { o[h] = (r[k] || '').trim(); });
      if (!o['標題'] || OK.indexOf(o['狀態']) < 0 || (o['語系'] && o['語系'] !== '中')) return;
      out.push({ id: 'row' + i, title: o['標題'], em: o['重點字'], sub: o['副標'], ctaText: o['按鈕文字'], ctaHref: o['按鈕連結'],
        theme: o['底色主題'] || 'aurora', art: o['插圖網址'], langs: ['zh'], status: 'published', startAt: o['開始時間'], endAt: o['結束時間'] });
    });
    return out;
  }
  function frontList() {
    try { var c = localStorage.getItem(SHEET_CACHE); if (c) { var l = fromSheet(c); if (l.length) return l; } } catch (e) {}
    return SEED;
  }
  function mount(root) {
    var track = root.querySelector('.hs-track'), dots = root.querySelector('.hs-dots');
    var els = [], cur = 0, timer = null, frozen = false;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function go(i) {
      cur = (i + els.length) % els.length;
      for (var k = 0; k < els.length; k++) { els[k].classList.toggle('is-on', k === cur); els[k].setAttribute('aria-hidden', k === cur ? 'false' : 'true'); }
      var ds = dots.children; for (var j = 0; j < ds.length; j++) ds[j].classList.toggle('is-on', j === cur);
    }
    function play() { stop(); if (!reduce && !frozen && els.length > 1) timer = setInterval(function () { go(cur + 1); }, 7000); }
    function stop() { if (timer) clearInterval(timer); timer = null; }
    function render(list) {
      var slides = list.filter(function (s) { return live(s, 'zh'); });
      if (!slides.length) slides = [SEED[0]];
      track.innerHTML = slides.map(function (s) { return slideHtml(s); }).join('');
      els = track.children;
      dots.innerHTML = slides.length > 1 ? slides.map(function (s, i) { return '<button type="button" class="hs-dot" aria-label="第 ' + (i + 1) + ' 張"></button>'; }).join('') : '';
      root.querySelectorAll('.hs-arrow').forEach(function (b) { b.hidden = slides.length < 2; });
      go(0); play();
    }
    dots.addEventListener('click', function (e) { var b = e.target.closest('.hs-dot'); if (!b) return; go([].indexOf.call(dots.children, b)); play(); });
    root.addEventListener('click', function (e) { var a = e.target.closest('.hs-arrow'); if (!a) return; go(cur + (a.dataset.dir === 'next' ? 1 : -1)); play(); });
    root.addEventListener('mouseenter', stop); root.addEventListener('mouseleave', play);
    render(frontList());
    if (window.fetch && !window.UX_IS_PREVIEW) {
      fetch(SHEET_URL).then(function (r) { if (!r.ok) throw r; return r.text(); }).then(function (t) {
        if (t === localStorage.getItem(SHEET_CACHE)) return;
        localStorage.setItem(SHEET_CACHE, t);
        if (!frozen) render(frontList());
      }).catch(function () { /* 連不到試算表就用上次存的或預設 */ });
    }
    /* 後台預覽（?preview=1）：只顯示後台正在編輯的這一張，不輪播 */
    if (window.UX_IS_PREVIEW) window.addEventListener('message', function (e) {
      var m = e.data;
      if (!m || m.type !== 'ux-slide-draft') return;
      frozen = true; stop();
      track.innerHTML = slideHtml(m.slide); els = track.children;
      dots.innerHTML = ''; root.querySelectorAll('.hs-arrow').forEach(function (b) { b.hidden = true; });
      go(0);
    });
  }
  window.UX_SLIDES = { KEY: KEY, THEMES: THEMES, SEED: SEED, load: load, live: live, slideHtml: slideHtml, mount: mount };
})();
