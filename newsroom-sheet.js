/* 最新消息：新聞、成功案例、影音、報告書改讀 Google 試算表（同一份文件的四個分頁），行銷改表就上線。
   規則：只讀狀態「待審核」「完成」、語系「中」的列；日期晚於今天的視為排程，先不顯示。
   某一類在試算表有至少一列可用資料，就整類取代 newsroom-data.js 的示範資料；沒有就維持示範資料。
   做法同 catalog.js：先用上次存的快取同步套用，再背景更新，內容有變才重新整理一次。
   需先載入 catalog.js、newsroom-data.js */
(function () {
  var BASE = 'https://docs.google.com/spreadsheets/d/10muKVa2PGvPXsEP-07fZ1GzVV4pKK3DIxrxkDrC8xc8/gviz/tq?tqx=out:csv&headers=1&gid=';
  var GID = { news: 1622945071, cases: 782254366, videos: 2038325726, reports: 459761755 };
  var CACHE = 'ux_sheet_newsroom_v1';
  var NR = window.UX_NEWSROOM = window.UX_NEWSROOM || { items: [] }; /* 內頁沒載入示範資料時也能用 */
  var PLACEHOLDER = '（待補標題）';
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
  function table(csv) {
    var rows = parseCsv(csv || ''), head = (rows[0] || []).map(function (h) { return h.trim(); });
    return rows.slice(2).map(function (r) { var o = {}; head.forEach(function (h, i) { o[h] = (r[i] || '').trim(); }); return o; });
  }
  var today = new Date().toISOString().slice(0, 10);
  function usable(r, dateKey) {
    if (!(r['狀態'] === '待審核' || r['狀態'] === '完成')) return false;
    if (r['語系'] && r['語系'] !== '中') return false;
    var d = (r[dateKey] || '').slice(0, 10);
    return !d || d <= today;
  }
  var ids = {};
  ((window.UXC && UXC.data.products) || []).forEach(function (p) { ids[p.id] = 1; });
  function prods(v) { return (v || '').split(/[、,，\s]+/).map(function (x) { x = x.trim().toLowerCase(); var p = window.UXC && UXC.byCode && UXC.byCode(x); /* 產品代號（SOC-MSSP、Q-Atlas）與頁面代號都認得 */ return p ? p.id : x; }).filter(function (x, i, a) { return x && a.indexOf(x) === i && (!window.UXC || ids[x]); }); }
  function words(v) { return (v || '').split(/[、,，\n]+/).map(function (x) { return x.trim(); }).filter(Boolean); }
  function ytThumb(u) { var m = /(?:v=|youtu\.be\/|\/shorts\/)([\w-]{6,})/.exec(u || ''); return m ? 'https://img.youtube.com/vi/' + m[1] + '/hqdefault.jpg' : ''; }
  function base(r, type, i, dateKey) {
    var d = (r[dateKey] || '').slice(0, 10);
    /* _d 是內頁（news-detail 等）要用的欄位；網址代稱有填就用它當 ?s= 的值，沒填用「類型＋第幾列」 */
    return { id: (r['網址代稱'] || '').toLowerCase() || ('s' + type[0] + i), type: type, date: d || '2000-01-01', title: r['標題'] || PLACEHOLDER, desc: r['摘要'] || '', prods: prods(r['相關產品']), link: '#', __cover: r['封面圖網址'] || '',
      _d: { body: r['內文'] || '', ctaText: r['按鈕文字'] || '', ctaUrl: r['按鈕連結'] || '', intro: r['說明'] || '', need: r['客戶需求'] || '', solution: r['解決方案'] || '', value: r['創造價值'] || '', solutions: words(r['導入方案']), points: (r['本報告內容'] || '').split('\n').map(function (x) { return x.trim(); }).filter(Boolean), file: r['報告檔案網址'] || '' } };
  }
  var MAP = {
    news: function (rows) {
      return rows.filter(function (r) { return usable(r, '發布時間'); }).map(function (r, i) {
        var o = base(r, 'news', i, '發布時間'); o.link = 'news-detail.html?s=' + encodeURIComponent(o.id);
        if (r['類別'] === '活動') { o.event = true; o.loc = r['活動地點'] || ''; }
        return o;
      });
    },
    cases: function (rows) {
      return rows.filter(function (r) { return usable(r, '發布時間'); }).map(function (r, i) {
        var o = base(r, 'case', i, '發布時間'); o.link = 'cases-detail.html?s=' + encodeURIComponent(o.id); o.ind = r['產業別'] || ''; return o;
      });
    },
    videos: function (rows) {
      return rows.filter(function (r) { return usable(r, '發布時間'); }).map(function (r, i) {
        var o = base(r, 'video', i, '發布時間'); o.link = r['影片網址'] || '#'; o.vtype = r['影片類型'] || '';
        if (!o.__cover) o.__cover = ytThumb(o.link); return o;
      });
    },
    reports: function (rows) {
      return rows.filter(function (r) { return usable(r, '發布時間'); }).map(function (r, i) {
        var o = base(r, 'report', i, '發布時間'); o.link = 'reports-detail.html?s=' + encodeURIComponent(o.id);
        o.rtype = r['文件類型'] || ''; o.year = r['年份'] || o.date.slice(0, 4); return o;
      });
    }
  };
  var TYPE = { news: 'news', cases: 'case', videos: 'video', reports: 'report' };
  function apply(raw) {
    Object.keys(MAP).forEach(function (k) {
      var list = MAP[k](table(raw[k]));
      if (!list.length) return;
      NR.items = NR.items.filter(function (x) { return x.type !== TYPE[k]; }).concat(list);
    });
  }
  var cached = null;
  try { cached = localStorage.getItem(CACHE); if (cached) apply(JSON.parse(cached)); } catch (e) { /* 讀不到就用示範資料 */ }
  if (window.fetch) {
    var get = function (gid) { return fetch(BASE + gid).then(function (r) { if (!r.ok) throw r; return r.text(); }); };
    Promise.all(Object.keys(GID).map(function (k) { return get(GID[k]); })).then(function (t) {
      var raw = {}; Object.keys(GID).forEach(function (k, i) { raw[k] = t[i]; });
      var next = JSON.stringify(raw);
      if (next === cached) return;
      localStorage.setItem(CACHE, next);
      /* 資料有變就重新整理一次套用；3 秒內不重複，避免一直重整 */
      if (!window.UX_IS_PREVIEW && Date.now() - (+sessionStorage.getItem('ux_nr_reloaded') || 0) > 3000) { sessionStorage.setItem('ux_nr_reloaded', Date.now()); location.reload(); }
    }).catch(function () { /* 連不到就用上次存的或示範資料 */ });
  }
})();
