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
    // 這一頁沒有對應產品的領域淡化、不能點，避免點了變空白
    if (window.UXList && !window.UXList.hasDom(d.key)) el.classList.add('is-empty');
    el.style.setProperty('--x', x.toFixed(2) + '%'); el.style.setProperty('--y', y.toFixed(2) + '%'); el.style.setProperty('--nc', COLORS[d.key]);
    el.innerHTML = '<span class="ho__ic"><i class="fa-solid ' + d.icon + '"></i></span><span class="ho__name">' + esc(d.name) + '</span>';
    box.appendChild(el); nodes.push(el);
  });
  var cur = 0, paused = false;
  function light() {
    nodes.forEach(function (n, i) { n.classList.toggle('is-lit', i === cur); flows[i].classList.toggle('is-lit', i === cur); });
    cur = (cur + 1) % nodes.length;
  }
  box.addEventListener('mouseover', function (e) { var n = e.target.closest('.ho__node'); if (!n) return; paused = true; cur = nodes.indexOf(n); light(); cur = (cur + 1) % nodes.length; });
  box.addEventListener('mouseleave', function () { paused = false; });
  if (!window.matchMedia || !window.matchMedia('(prefers-reduced-motion: reduce)').matches) setInterval(function () { if (!paused) light(); }, 1800);
  light();
  if (onPick) box.addEventListener('click', function (e) { var n = e.target.closest('.ho__node'); if (!n) return; e.preventDefault(); onPick(n.dataset.k); });
};
