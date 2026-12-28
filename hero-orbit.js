/* 八大防護領域環繞圖（原本在首頁 banner，現在放代理產品總頁）。
   UXOrbit(容器, 節點連結產生函式, 點節點時的處理)；容器裡要有 .ho__rings（svg）和 .ho__nodes */
window.UXOrbit = function (root, hrefFor, onPick) {
  var D = window.UX_CATALOG, rings = root.querySelector('.ho__rings'), box = root.querySelector('.ho__nodes');
  if (!D || !rings || !box) return;
  var R = 36, R0 = 15.5, R1 = 6.2, ns = 'http://www.w3.org/2000/svg', nodes = [], flows = [];
  // 八個領域沿圈依色相漸變，每個領域有自己的醒目色（取自 kit 色票）
  var COLORS = { id: '#7997e1', net: '#bd95e3', mail: 'var(--chart-3)', app: 'var(--chart-5)', ot: 'var(--chart-7)', pqc: 'var(--secondary-400)', ai: 'var(--chart-12)', soc: 'var(--chart-13)' };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  D.domains.forEach(function (d, i) {
    var a = -Math.PI / 2 + i * 2 * Math.PI / D.domains.length, x = 50 + R * Math.cos(a), y = 50 + R * Math.sin(a);
    // 連線從中心六角形外緣出發、到節點圓圈邊緣為止，角度與圓心對齊
    function pt(r) { return [(50 + r * Math.cos(a)).toFixed(2), (50 + r * Math.sin(a)).toFixed(2)]; }
    function line(cls) {
      var p1 = pt(R0), p2 = pt(R - R1), l = document.createElementNS(ns, 'line');
      l.setAttribute('class', cls); l.setAttribute('x1', p1[0]); l.setAttribute('y1', p1[1]); l.setAttribute('x2', p2[0]); l.setAttribute('y2', p2[1]);
      rings.appendChild(l); return l;
    }
    line('ho__spoke');
    var f = line('ho__flow'); f.style.setProperty('--d', (i * 0.18).toFixed(2) + 's'); f.style.setProperty('--nc', COLORS[d.key]); flows.push(f);
    var el = document.createElement('a');
    el.className = 'ho__node'; el.href = hrefFor ? hrefFor(d.key) : 'products.html?dom=' + d.key; el.dataset.k = d.key; el.title = d.line;
    el.style.setProperty('--x', x.toFixed(2) + '%'); el.style.setProperty('--y', y.toFixed(2) + '%'); el.style.setProperty('--nc', COLORS[d.key]);
    el.innerHTML = '<span class="ho__ic"><i class="fa-solid ' + d.icon + '"></i></span><span class="ho__name">' + esc(d.name) + '</span>';
    box.appendChild(el); nodes.push(el);
  });
  /* 節點和篩選區的防護領域標籤連動：滑過其中一個，另一邊一起亮；選取狀態以篩選條件為準。
     沒滑過也沒選取時，節點輪流亮起當裝飾，標籤不跟著動 */
  var L = window.UXList, cur = 0, over = '';
  function chip(k) { return document.querySelector('.cat-chip[data-dom="' + k + '"]'); }
  function on(k) { return !!(L && L.isOn(k)); }
  function paint() {
    var picked = nodes.some(function (n) { return on(n.dataset.k); });
    nodes.forEach(function (n, i) {
      var k = n.dataset.k, lit = over ? k === over : !picked && i === cur, c = chip(k);
      n.classList.toggle('is-lit', lit); n.classList.toggle('is-on', on(k));
      // 沒有對應產品的領域淡化、不能點，避免點了變空白
      n.classList.toggle('is-empty', !!L && !L.hasDom(k));
      if (on(k)) n.setAttribute('aria-current', 'true'); else n.removeAttribute('aria-current');
      flows[i].classList.toggle('is-lit', lit || on(k));
      if (c) c.classList.toggle('is-hover', k === over);
    });
    return picked;
  }
  function watch(el, sel, key) {
    if (!el) return;
    var set = function (e) { var n = e.target.closest(sel), k = n ? n.dataset[key] : ''; if (k !== over) { over = k; paint(); } };
    var off = function () { over = ''; paint(); };
    el.addEventListener('mouseover', set); el.addEventListener('focusin', set);
    el.addEventListener('mouseleave', off); el.addEventListener('focusout', off);
  }
  watch(box, '.ho__node', 'k');
  watch(document.getElementById('domChips'), '.cat-chip', 'dom');
  nodes.forEach(function (n) { var c = chip(n.dataset.k); if (c) c.style.setProperty('--nc', COLORS[n.dataset.k]); });
  if (L) L.onChange = paint;
  if (!window.matchMedia || !window.matchMedia('(prefers-reduced-motion: reduce)').matches) setInterval(function () { if (!over && !paint()) { cur = (cur + 1) % nodes.length; paint(); } }, 1800);
  paint();
  if (onPick) box.addEventListener('click', function (e) { var n = e.target.closest('.ho__node'); if (!n) return; e.preventDefault(); onPick(n.dataset.k); });
};
