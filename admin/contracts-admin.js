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
    csv: 'contracts',
    editor: 'contract-editor.html', copyOf: d => d, empty: '找不到符合的契約',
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

/* 品牌下拉：代理品牌清單加上已建立契約用過的品牌，新品牌請先到「代理品牌」建立 */
function ctBrandNames(extra) {
  const set = new Set();
  getCatalogProducts().filter(p => p.cat === 'agency').forEach(p => set.add(p.name));
  CT_STORE.load().forEach(d => d.brand && set.add(d.brand));
  if (extra) set.add(extra);
  return [...set].sort((a, b) => a.localeCompare(b, 'en'));
}
function initContractEditor() {
  const $ = id => document.getElementById(id);
  const fillBrands = cur => { $('f_brand').innerHTML = '<option value="">選擇品牌</option>' + ctBrandNames(cur).map(b => `<option value="${escapeHtml(b)}">${escapeHtml(b)}</option>`).join(''); if (cur) $('f_brand').value = cur; };
  fillBrands('');
  const ed = simpleEditor(CT_STORE, {
    fields: ['brand', 'title', 'no', 'start', 'end', 'file', 'items'], listPage: 'contracts.html', idPrefix: 'contract', trFields: ['title', 'items'], trHide: ['f_brand', 'f_no', 'f_start', 'f_end', 'f_file'], nameOf: d => d.title, copyOf: d => ({ ...d, title: (d.title || '') + '（複製）', no: '' }),
    fill: () => { $('formTitle').textContent = '編輯共同供應契約'; },
  });
  const frame = framePreview($('articlePreview'), '../contract.html?preview=1', { height: 760 });
  function preview() { frame.post({ type: 'ux-contract-draft', contract: ed.current() }); }
  document.querySelector('form').addEventListener('input', preview);
  preview();
}
