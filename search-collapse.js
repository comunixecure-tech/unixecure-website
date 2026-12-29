/* 頁首右上角的收合搜尋（產品列表、最新消息、共同供應契約共用）
   平常只露放大鏡，點了才展開輸入框；有關鍵字時維持展開，按 Esc 清空
   用法：.ux-search.ux-search--collapse ＞ button.ux-search__btn ＋ input；程式改了 input.value 之後呼叫 UXSearch.sync(box) */
(function () {
  function sync(box) { var i = box.querySelector('input'); box.classList.toggle('is-open', !!i.value || document.activeElement === i); }
  document.querySelectorAll('.ux-search--collapse').forEach(function (box) {
    var input = box.querySelector('input'), btn = box.querySelector('.ux-search__btn');
    btn.addEventListener('mousedown', function (e) { e.preventDefault(); }); // 展開時點放大鏡不要先觸發 blur
    btn.addEventListener('click', function () {
      if (box.classList.contains('is-open') && !input.value) { input.blur(); box.classList.remove('is-open'); return; }
      box.classList.add('is-open'); input.focus();
    });
    input.addEventListener('focus', function () { box.classList.add('is-open'); });
    input.addEventListener('blur', function () { if (!input.value) box.classList.remove('is-open'); });
    input.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      input.value = ''; input.dispatchEvent(new Event('input', { bubbles: true })); input.blur(); sync(box);
    });
    sync(box);
  });
  window.UXSearch = { sync: sync };
})();
