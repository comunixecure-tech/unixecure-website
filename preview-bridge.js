/* 後台編輯頁用 iframe 載入前台頁面（網址加 ?preview=1）做即時預覽，樣式跟前台完全一樣。
   - 拿掉站台外框（導覽列、頁尾、CTA）
   - 收到後台送來的 { type:'ux-patch', ops:[…] } 就改頁面內容：
       { sel, html }  換內容；{ sel, text } 換文字；{ sel, hide:true } 隱藏；{ sel, attr:{名稱:值} } 換屬性
   - 需要整頁重畫的頁面（product.html）改讀 sessionStorage 的 ux_preview 草稿，由頁面自己處理 */
(function () {
  /* 有些頁面會改寫網址（newsroom）或重新載入一次（catalog.js），所以也認 iframe 的名稱 */
  if (!/[?&]preview=1/.test(location.search) && window.name !== 'ux-preview') return;
  document.documentElement.classList.add('is-preview'); window.UX_IS_PREVIEW = true;
  window.UX_PREVIEW = (function () { try { return JSON.parse(sessionStorage.getItem('ux_preview')); } catch (e) { return null; } })();
  window.addEventListener('message', function (e) {
    var m = e.data;
    if (!m || m.type !== 'ux-patch') return;
    (m.ops || []).forEach(function (o) {
      document.querySelectorAll(o.sel).forEach(function (el) {
        if (o.html != null) el.innerHTML = o.html;
        if (o.text != null) el.textContent = o.text;
        if (o.attr) Object.keys(o.attr).forEach(function (k) { el.setAttribute(k, o.attr[k]); });
        el.style.display = o.hide ? 'none' : (o.hide === false ? '' : el.style.display);
      });
    });
  });
  function ready() { if (window.parent !== window) window.parent.postMessage({ type: 'ux-preview-ready' }, '*'); }
  if (document.readyState === 'complete') ready(); else window.addEventListener('load', ready);
})();
