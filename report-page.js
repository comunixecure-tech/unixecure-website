/* 報告書內頁的內文版型（排列參考舊官網，樣式沿用網站現有區塊）。內容來自試算表「報告書專區」的「本報告內容」欄，用跟新聞內文一樣的標記：
     ## 標題          一個區塊
     ### 小標＋內文    區塊裡的一張卡片，內文可以用「- 」列點；列點後面再接一行，會當成資料出處靠右放
     1. 名稱          並排的步驟方塊。有步驟的區塊起改用深底，後面的區塊接在同一塊深底裡
     步驟後面接「### 小標」，會排成圍著公司 logo 的六角圖；步驟和小標中間那一行放在 logo 下面
   沒有寫 ## 的舊格式（一行一項重點）維持打勾清單 */
(function () {
  function parse(md) {
    var secs = [], s = null, it = null;
    String(md || '').replace(/\r\n/g, '\n').split('\n').forEach(function (l) {
      var m;
      if ((m = /^##\s+(.*)$/.exec(l))) { secs.push(s = { title: m[1], lead: [], steps: [], note: [], items: [] }); it = null; }
      else if (!s) return;
      else if ((m = /^###\s+(.*)$/.exec(l))) s.items.push(it = { title: m[1], body: [] });
      else if (it) it.body.push(l);
      else if ((m = /^\d+\.\s+(.*)$/.exec(l))) s.steps.push(m[1]);
      else if (l.trim()) (s.steps.length ? s.note : s.lead).push(l.trim());
    });
    return secs;
  }
  function render(md) {
    var B = window.UXBlocks, I = window.UXMD.inline, M = function (t) { return window.UXMD.render(t, { rich: true }); };
    function cards(s) {
      return B.pains(s.items.map(function (x) { return [I(x.title), '@@']; })).split('<p class="prod-pain__desc">@@</p>').reduce(function (a, part, i) {
        return a + '<div class="prod-pain__desc rep-md">' + M(s.items[i - 1].body.join('\n')) + '</div>' + part;
      });
    }
    function hex(s) {
      return '<div class="rep-hex"><div class="rep-hex__core"><div><img src="ds/unixecure-logo-white.png" alt="uniXecure" />' + (s.note.length ? '<span>' + s.note.map(I).join('<br />') + '</span>' : '') + '</div></div>' +
        s.items.map(function (x) { return '<div class="rep-hex__cell"><div><h3>' + I(x.title) + '</h3><p>' + x.body.filter(function (l) { return l.trim(); }).map(I).join('<br />') + '</p></div></div>'; }).join('') + '</div>';
    }
    function block(s) {
      return '<div class="rep-block">' + B.h2(I(s.title)) + (s.lead.length ? '<p class="rep-lead">' + s.lead.map(I).join('<br />') + '</p>' : '') +
        (s.steps.length ? '<ol class="rep-steps">' + s.steps.map(function (t, i) { return '<li>' + (i + 1) + '. ' + I(t) + '</li>'; }).join('') + '</ol>' : '') +
        (s.items.length ? (s.steps.length && s.items.length === 4 ? hex(s) : cards(s)) : '') + '</div>';
    }
    var light = [], dark = [];
    parse(md).forEach(function (s) { (dark.length || s.steps.length ? dark : light).push(block(s)); });
    return light.map(function (h, i) { return B.section(i % 2 ? 'dots' : 'white', h); }).join('') + (dark.length ? B.section('dark', dark.join('')) : '');
  }
  window.UXReport = { render: render };
})();
