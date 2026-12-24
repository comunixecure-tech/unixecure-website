/* 共同供應契約改讀 Google 試算表「共同供應契約」分頁。只讀狀態「待審核」「完成」、語系「中」的列，
   列順序就是官網顯示順序；有至少一列可用資料就取代 contract-data.js 的示範資料。
   做法同 catalog.js：先用快取同步套用，背景更新，內容有變才重新整理一次。需先載入 contract-data.js */
(function () {
  var URL = 'https://docs.google.com/spreadsheets/d/10muKVa2PGvPXsEP-07fZ1GzVV4pKK3DIxrxkDrC8xc8/gviz/tq?tqx=out:csv&headers=1&gid=591711112';
  var CACHE = 'ux_sheet_contracts_v1';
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
  function apply(csv) {
    var rows = parseCsv(csv), head = (rows[0] || []).map(function (h) { return h.trim(); });
    var list = rows.slice(2).map(function (r) { var o = {}; head.forEach(function (h, i) { o[h] = (r[i] || '').trim(); }); return o; })
      .filter(function (r) { return (r['狀態'] === '待審核' || r['狀態'] === '完成') && (!r['語系'] || r['語系'] === '中') && r['契約名稱']; })
      .map(function (r) { return { brand: r['品牌'], title: r['契約名稱'], no: r['契約編號'], start: r['契約開始日'], end: r['契約結束日'], file: r['契約檔案網址'], items: r['品項'] }; });
    if (list.length) window.UX_CONTRACTS = list;
  }
  var cached = null;
  try { cached = localStorage.getItem(CACHE); if (cached) apply(cached); } catch (e) { /* 讀不到就用示範資料 */ }
  if (window.fetch) {
    fetch(URL).then(function (r) { if (!r.ok) throw r; return r.text(); }).then(function (t) {
      if (t === cached) return;
      localStorage.setItem(CACHE, t);
      /* 資料有變就重新整理一次套用；3 秒內不重複，避免一直重整 */
      if (!window.UX_IS_PREVIEW && Date.now() - (+sessionStorage.getItem('ux_ct_reloaded') || 0) > 3000) { sessionStorage.setItem('ux_ct_reloaded', Date.now()); location.reload(); }
    }).catch(function () { /* 連不到就用上次存的或示範資料 */ });
  }
})();
