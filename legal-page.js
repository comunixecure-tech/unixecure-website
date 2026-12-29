/* 條款與聲明頁（privacy.html、security-service-terms.html）：依內文的 h2 產生左側章節目錄，捲動時標示目前章節。
   換正式條款時只要改內文，不用另外維護目錄 */
(function () {
  var toc = document.querySelector('.legal__toc'), heads = [].slice.call(document.querySelectorAll('.legal-body h2'));
  if (!toc || !heads.length) return;
  var links = heads.map(function (h, i) {
    if (!h.id) h.id = 's' + (i + 1);
    var a = document.createElement('a');
    a.href = '#' + h.id; a.textContent = h.textContent;
    toc.appendChild(a);
    return a;
  });
  function mark() {
    var now = 0;
    heads.forEach(function (h, i) { if (h.getBoundingClientRect().top < 160) now = i; });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) now = heads.length - 1;
    links.forEach(function (a, i) { a.classList.toggle('is-active', i === now); });
  }
  window.addEventListener('scroll', mark, { passive: true });
  mark();
})();
