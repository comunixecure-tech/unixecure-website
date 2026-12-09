/* 後台內文元件（admin/app.js 的 mountRichText）寫出來的簡易標記，前台用這支轉成 HTML。
   支援：空行分段、**粗體**、[連結](網址)、「- 」列點（縮排兩格一層）、![說明](圖片路徑) */
window.UXMD = (function () {
  function esc(s) { return String(s || '').replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function inline(t) {
    t = esc(t);
    t = t.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, function (_, alt, src) { return '<img src="' + src + '" alt="' + alt + '" style="max-width:100%;border-radius:8px;display:block;margin:16px 0" />'; });
    t = t.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
    return t.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  }
  function list(items) {
    var html = '', stack = [];
    items.forEach(function (it) {
      if (!stack.length) { stack.push(it.indent); html += '<ul><li>' + inline(it.text); return; }
      var top = stack[stack.length - 1];
      if (it.indent === top) html += '</li><li>' + inline(it.text);
      else if (it.indent > top) { stack.push(it.indent); html += '<ul><li>' + inline(it.text); }
      else {
        while (stack.length && stack[stack.length - 1] > it.indent) { html += '</li></ul>'; stack.pop(); }
        if (stack.length && stack[stack.length - 1] === it.indent) html += '</li><li>' + inline(it.text);
        else { stack.push(it.indent); html += '<ul><li>' + inline(it.text); }
      }
    });
    while (stack.length) { html += '</li></ul>'; stack.pop(); }
    return html;
  }
  function render(md) {
    var lines = String(md || '').replace(/\r\n/g, '\n').split('\n'), html = '', para = [], i = 0;
    function flush() { if (para.length) { html += '<p>' + inline(para.join(' ')) + '</p>'; para = []; } }
    while (i < lines.length) {
      var m = lines[i].match(/^(\s*)-\s+(.*)$/);
      if (m) {
        flush(); var items = [];
        while (i < lines.length) { var mm = lines[i].match(/^(\s*)-\s+(.*)$/); if (!mm) break; items.push({ indent: Math.floor(mm[1].length / 2), text: mm[2] }); i++; }
        html += list(items); continue;
      }
      if (lines[i].trim() === '') { flush(); i++; continue; }
      para.push(lines[i].trim()); i++;
    }
    flush();
    return html;
  }
  return { render: render, inline: inline };
})();
