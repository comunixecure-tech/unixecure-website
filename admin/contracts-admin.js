/* 共同供應契約維護：契約主檔（品牌、名稱、編號、期間、檔案）與品項明細。種子取 ../contract-data.js。
   Demo 只存在這台電腦的瀏覽器（localStorage），前台目前仍讀 contract-data.js。需先載入 app.js、simple-list.js */
const CT_STORE = simpleStore('ux_admin_contracts_v1', () => (window.UX_CONTRACTS || []).map((c, i) => ({
  id: 'ct-' + c.no, ...c, file: '', items: '', langs: ['zh'], status: 'published', createdAt: '2026-11-01T09:00', updatedAt: '2026-11-01T09:00',
})));
/* 民國日期 115/03/31 → 是否已過期 */
function ctExpired(end) {
  const m = /^(\d{2,3})\/(\d{1,2})\/(\d{1,2})$/.exec(end || ''); if (!m) return false;
  return new Date(+m[1] + 1911, +m[2] - 1, +m[3], 23, 59) < new Date();
}

function initContractList() {
  initSimpleList(CT_STORE, {
    editor: 'contract-editor.html', empty: '找不到符合的契約',
    title: d => d.title, hay: d => [d.brand, d.title, d.no].join(' '),
    head: '<th style="width:110px">品牌</th><th>契約名稱</th><th style="width:110px">契約編號</th><th style="width:200px">契約期間</th><th style="width:96px">期間狀態</th><th style="width:96px">狀態</th>',
    row: d => `<td>${escapeHtml(d.brand || '')}</td>
      <td><span class="cell-title">${escapeHtml(d.title)}</span></td>
      <td>${escapeHtml(d.no || '')}</td>
      <td>${escapeHtml(d.start || '')} – ${escapeHtml(d.end || '')}</td>
      <td>${ctExpired(d.end) ? '<span class="tag tag-gray">已到期<span class="tag-dot off"></span></span>' : '<span class="tag tag-gray">有效<span class="tag-dot success"></span></span>'}</td>
      <td>${statusTagHtml(d.status === 'draft' ? 'draft' : 'published')}</td>`,
  });
}

function initContractEditor() {
  const $ = id => document.getElementById(id);
  const ed = simpleEditor(CT_STORE, {
    fields: ['brand', 'title', 'no', 'start', 'end', 'file', 'items'], listPage: 'contracts.html', idPrefix: 'contract', nameOf: d => d.title,
    fill: () => { $('formTitle').textContent = '編輯共同供應契約'; },
  });
  function preview() {
    const d = ed.current();
    const items = (d.items || '').split('\n').map(l => l.trim()).filter(Boolean).map(l => l.split('｜'));
    $('articlePreview').innerHTML = `<div class="mock-article">
      <div class="mock-article__crumb">首頁 / 最新 / 共同供應契約</div>
      <h2 class="mock-article__title">${escapeHtml(d.title) || '(尚未輸入契約名稱)'}${d.no ? `（${escapeHtml(d.no)}）` : ''}</h2>
      <p class="mock-article__lead">契約編號　${escapeHtml(d.no)}<br />契約期間　${escapeHtml(d.start)} – ${escapeHtml(d.end)}</p>
      ${items.length ? `<div class="mock-article__h2">品項明細</div><div class="mock-article__body"><ul>${items.map(i => `<li><strong>${escapeHtml(i[0])}</strong>　${i.slice(1).map(escapeHtml).join('｜')}</li>`).join('')}</ul></div>` : ''}
    </div>`;
  }
  document.querySelector('form').addEventListener('input', preview);
  preview();
}
