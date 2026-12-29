/* 自有產品與服務：每個產品一頁的文案，欄位跟「自有產品文案」試算表一樣。
   上線前前台以試算表為準（product-sheet.js），這裡是正式上線後的管理方式；陣列順序＝產品總覽的顯示順序。
   需先載入 ../catalog-data.js、app.js、library.js。 */
const OWN_KEY = 'ux_admin_own_v1';
/* [欄位代號, 標籤, 試算表欄名, 列數, 格式提示] */
const OWN_FIELDS = [
  ['hero', 'Hero 一句話價值主張', 'Hero 一句話價值主張', 2, '20～40 字，說清楚解決什麼問題'],
  ['intro', '產品簡介', '產品簡介', 3, '「大標｜一段說明文」，缺一不放'],
  ['pains', '痛點描述', '痛點描述', 4, '2～3 點，一行一點，每點 30～50 字'],
  ['stats', '關鍵數據', '關鍵數據', 4, '一行一組「數字或關鍵字｜說明」，最後一行「來源：…」'],
  ['features', '核心功能', '核心功能', 6, '3～5 項，一行一項「標題｜說明」'],
  ['diffs', '差異化優勢', '差異化優勢', 4, '2～3 項，一行一項'],
  ['law', '法規合規對應', '法規合規對應', 4, '選填，一行一項「法規名｜條文｜如何滿足」'],
  ['scenarios', '產業應用情境', '產業應用情境', 4, '一行一則「產業別｜情境說明」'],
  ['links', '外部網址', '外部網址', 3, '一行一個「標題｜網址」'],
  ['seoTitle', 'SEO Title', 'SEO Title', 1, '30 字內，產品名＋主要關鍵字'],
  ['meta', 'Meta Description', 'Meta Description', 3, '70～110 字，痛點＋解法＋行動'],
];
const OWN_CAT = { own: '自研產品', service: '資安服務', third: '第三方平台', invest: '投資事業' };
/* 正式名稱（CLAUDE.md 產品清單與文案試算表），種子資料用 */
const OWN_NAMES = {
  raven: ['', 'Risk Analytics & Visualization for Exposure Neutralization'], heis: ['資安意識人因分析系統', 'Human Error Insight System'],
  srmas: ['系統資源監控暨告警系統', 'Smart Resource Monitoring and Alerting System'], lucas: ['跡證保存系統', 'Log Unified Central Analysis System'], qatlas: ['量子韌性密碼資產盤點治理平台', 'Quantum-Resilient Crypto Inventory & Governance'],
  assessment: ['資安檢測服務', 'Security Assessment'],
  xdrmdr: ['延伸偵測與託管應變服務', 'Extended Detection & Managed Response'], socmdr: ['資安監控託管服務', 'Security Operations Center / MSSP'],
};

function ownSeed() {
  return getCatalogProducts().filter(p => p.cat in OWN_CAT).map(p => ({
    id: p.id, code: p.name, cat: p.cat, nameZh: OWN_NAMES[p.id] ? OWN_NAMES[p.id][0] : (p.sub || ''), nameEn: OWN_NAMES[p.id] ? OWN_NAMES[p.id][1] : '', href: p.href || '',
    hero: p.tag || '', intro: '', pains: '', stats: '', features: (p.caps || []).join('\n'), diffs: '', law: '', scenarios: '', links: '',
    seoTitle: '', meta: p.desc || '', logo: p.logo || '', langs: ['zh'], status: 'published',
    createdAt: '2026-11-01T09:00', updatedAt: '2026-11-01T09:00',
  }));
}
function loadOwn() {
  const raw = localStorage.getItem(OWN_KEY);
  if (raw) { try { return JSON.parse(raw); } catch (e) { /* 壞掉就重來 */ } }
  return ownSeed();
}
function saveOwn(list) { localStorage.setItem(OWN_KEY, JSON.stringify(list)); }

function initOwnList() {
  let tab = 'active', kw = '';
  let qm = () => true;
  const $ = id => document.getElementById(id);
  mountCsvButton($('actions'), 'own', loadOwn);
  const hay = d => [d.code, d.nameZh, d.nameEn, d.hero].join(' ').toLowerCase();
  const filled = d => OWN_FIELDS.filter(f => (d[f[0]] || '').trim()).length;
  function render() {
    const all = loadOwn();
    const pool = all.filter(d => tab === 'trash' ? d.trashed : !d.trashed);
    const rows = pool.filter(d => qm(d) && (!kw || hay(d).includes(kw)));
    const canDrag = tab === 'active' && !kw;
    $('count').textContent = `共 ${rows.length} 筆`;
    $('dragHint').hidden = tab !== 'active' || !kw;
    const head = tab === 'trash'
      ? '<th>代號</th><th style="width:150px">刪除時間</th><th class="col-actions sticky-r" style="width:140px">操作</th>'
      : '<th style="width:40px" aria-label="拖曳排序"></th><th class="num-col" style="width:64px">順序</th><th style="width:180px">代號</th><th>中文名稱</th><th style="width:110px">類別</th><th style="width:150px">產品頁</th><th class="num-col" style="width:110px">文案填寫</th><th style="width:96px">語系</th><th style="width:96px">狀態</th><th class="col-actions sticky-r" style="width:136px">操作</th>';
    $('table').querySelector('thead').innerHTML = `<tr>${head}</tr>`;
    $('table').querySelector('tbody').innerHTML = rows.length ? rows.map(d => {
      if (tab === 'trash') return `<tr><td><span class="cell-title">${escapeHtml(d.code)}</span></td><td>${escapeHtml(listDate((d.trashedAt || '').slice(0, 16)))}</td>
        <td class="col-actions sticky-r"><div class="row-actions"><span class="row-action action" data-act="restore" data-id="${d.id}">還原</span><span class="row-action danger" data-act="purge" data-id="${d.id}">永久刪除</span></div></td></tr>`;
      return `<tr data-id="${d.id}"${canDrag ? ' draggable="true"' : ''}>
        <td class="drag-cell"${canDrag ? ' title="拖曳調整順序"' : ''}>${canDrag ? '<i class="fa-solid fa-grip-vertical"></i>' : ''}</td>
        <td class="num-col order-num">${pool.indexOf(d) + 1}</td>
        <td><span class="cell-title">${escapeHtml(d.code)}</span></td>
        <td>${d.nameZh ? escapeHtml(d.nameZh) : LIST_DASH}</td>
        <td>${escapeHtml(OWN_CAT[d.cat] || '')}</td>
        <td>${d.href ? `<a class="row-action detail" href="../${escapeHtml(d.href)}" target="_blank" rel="noopener">${escapeHtml(d.href)}</a>` : LIST_DASH}</td>
        <td class="num-col">${filled(d)} / ${OWN_FIELDS.length}</td>
        <td>${cellTags(langStateChipsHtml(d))}</td>
        <td>${statusTagHtml(d.status === 'draft' ? 'draft' : 'published')}</td>
        <td class="col-actions sticky-r"><div class="row-actions"><a class="row-action action" href="own-editor.html?id=${encodeURIComponent(d.id)}">編輯</a><a class="row-action action" href="own-editor.html?copy=${encodeURIComponent(d.id)}">複製</a><span class="row-action danger" data-act="trash" data-id="${d.id}">刪除</span></div></td>
      </tr>`;
    }).join('') : `<tr><td colspan="10" class="empty-state">${tab === 'trash' && !pool.length ? '垃圾桶是空的' : '找不到符合的產品'}</td></tr>`;
  }
  let dragId = null;
  const tbody = $('table').querySelector('tbody');
  const clearMarks = () => tbody.querySelectorAll('.drop-before, .drop-after').forEach(r => r.classList.remove('drop-before', 'drop-after'));
  tbody.addEventListener('dragstart', e => { const tr = e.target.closest('tr[data-id]'); if (!tr) return; dragId = tr.dataset.id; tr.classList.add('is-dragging'); e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', dragId); });
  tbody.addEventListener('dragover', e => { const tr = e.target.closest('tr[data-id]'); if (!tr || !dragId) return; e.preventDefault(); clearMarks(); const r = tr.getBoundingClientRect(); if (tr.dataset.id !== dragId) tr.classList.add(e.clientY < r.top + r.height / 2 ? 'drop-before' : 'drop-after'); });
  tbody.addEventListener('dragend', () => { dragId = null; clearMarks(); tbody.querySelectorAll('.is-dragging').forEach(r => r.classList.remove('is-dragging')); });
  tbody.addEventListener('drop', e => {
    const tr = e.target.closest('tr[data-id]'); if (!tr || !dragId) return; e.preventDefault();
    const before = tr.classList.contains('drop-before'), targetId = tr.dataset.id;
    if (targetId !== dragId) {
      const list = loadOwn(), [item] = list.splice(list.findIndex(x => x.id === dragId), 1);
      let to = list.findIndex(x => x.id === targetId); if (!before) to += 1;
      list.splice(to, 0, item); saveOwn(list);
    }
    dragId = null; render();
  });
  tbody.addEventListener('click', async e => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    const list = loadOwn(), d = list.find(x => x.id === b.dataset.id); if (!d) return;
    if (b.dataset.act === 'trash') {
      if (!await kitConfirm({ title: `確定要刪除「${d.code}」嗎？`, desc: '會先移到垃圾桶，之後還可以還原', okText: '刪除', danger: true })) return;
      d.trashed = true; d.trashedAt = new Date().toISOString();
    }
    if (b.dataset.act === 'restore') { d.trashed = false; d.trashedAt = null; }
    if (b.dataset.act === 'purge') {
      if (!await kitConfirm({ title: `確定要永久刪除「${d.code}」嗎？`, desc: '永久刪除後無法復原', okText: '永久刪除', danger: true })) return;
      list.splice(list.indexOf(d), 1);
    }
    saveOwn(list); render();
  });
  qm = mountQuickFilter(document.querySelector('.toolbar-search'), quickFilterGroups(), render);
  $('kw').addEventListener('input', e => { kw = e.target.value.trim().toLowerCase(); render(); });
  document.querySelector('.page-tabs').addEventListener('click', e => {
    const t = e.target.closest('[data-tab]'); if (!t || t.dataset.tab === tab) return;
    tab = t.dataset.tab;
    document.querySelectorAll('.page-tab').forEach(x => x.classList.toggle('active', x === t));
    $('trashDesc').hidden = tab !== 'trash'; $('actions').hidden = tab === 'trash';
    render();
  });
  render();
}

function initOwnEditor() {
  const $ = id => document.getElementById(id);
  const editId = new URLSearchParams(location.search).get('id');
  const existing = editId ? loadOwn().find(x => x.id === editId) : null;
  const copyId = new URLSearchParams(location.search).get('copy');
  /* 複製：以那一筆的內容當新增的起點，名稱加「（複製）」，儲存後才會新增 */
  const copySrc = !existing && copyId ? (() => { const o = loadOwn().find(x => x.id === copyId); if (!o) return null; const c = JSON.parse(JSON.stringify(o)); ['id', 'createdAt', 'updatedAt', 'trashed', 'trashedAt'].forEach(k => delete c[k]); c.code = (c.code || '') + '（複製）'; return c; })() : null;
  const src = existing || copySrc;
  $('copyFields').innerHTML = OWN_FIELDS.map(([k, label, , rows, hint]) => `<div class="ff">
      <label>${label}</label>
      <div class="ff-control">${rows > 1 ? `<textarea class="input" id="f_${k}" rows="${rows}"></textarea>` : `<input class="input" type="text" id="f_${k}" />`}<p class="help">${hint}</p></div>
    </div>`).join('');
  mountRichText('f_intro', { minHeight: 140 });
  const BASIC = ['code', 'nameZh', 'nameEn', 'href'];
  if (src) {
    if (existing) {
    document.title = 'uniXecure 後台｜編輯自有產品';
    $('formTitle').textContent = '編輯自有產品';
    }
    BASIC.concat(OWN_FIELDS.map(f => f[0])).forEach(k => { $('f_' + k).value = src[k] || ''; });
    $('f_cat').value = src.cat || 'own';
    if (existing && existing.updatedAt) $('metaHint').textContent = `最後編輯時間：${listDate(existing.updatedAt.slice(0, 16))}`;
    else if (copySrc) $('metaHint').textContent = '這是複製出來的內容，儲存後才會新增，請記得改掉產品代號';
  }
  const i18n = createI18n({
    existing, copy: existing ? null : src, fields: OWN_FIELDS.map(f => ({ id: 'f_' + f[0], path: f[0] })),
    hide: ['f_cat', 'f_code', 'f_nameZh', 'f_nameEn', 'f_href'], onSwitch: () => renderPreview(),
  });
  const lines = v => (v || '').split('\n').map(x => x.trim()).filter(Boolean);
  function currentData() {
    const d = { ...(src || {}), cat: $('f_cat').value };
    BASIC.concat(OWN_FIELDS.map(f => f[0])).forEach(k => { d[k] = $('f_' + k).value.trim(); });
    return d;
  }
  /* 預覽直接嵌前台的產品頁：有自己頁面的（raven.html 之類）用那一頁，把文案欄位當成試算表那一列送進去；
     沒有自己頁面的（第三方、投資事業）用通用產品頁 product.html 重畫 */
  const SHEET_KEYS = { nameEn: '產品英文全名' };
  OWN_FIELDS.forEach(f => { SHEET_KEYS[f[0]] = f[1]; });
  let frame = null, frameUrl = '';
  function pageUrl(d) {
    const h = (d.href || '').trim();
    return /^[\w-]+\.html$/.test(h) ? `../${h}?preview=1` : `../product.html?preview=1&id=${encodeURIComponent(d.id || 'draft')}`;
  }
  function renderPreview() {
    const d = currentData(), url = pageUrl(d);
    if (url !== frameUrl) { frameUrl = url; frame = framePreview($('articlePreview'), url, { height: 760 }); }
    if (/product\.html/.test(url)) {
      let caps = lines(d.features).map(l => l.split('｜')[0]);
      if (!caps.length) caps = ['範例功能一', '範例功能二', '範例功能三']; /* 還沒填時用範例撐住版面，只在預覽，不會存進資料 */
      frame.post({ type: 'ux-product-draft', baseId: d.id, product: { name: d.code || '產品代號', sub: d.nameZh || d.nameEn || '產品中文名稱', tag: d.hero || '一句話說明這個產品解決什麼問題', desc: d.meta || d.hero || '產品簡介會顯示在這裡', caps, cat: d.cat, links: [] } });
    } else {
      const row = {};
      Object.keys(SHEET_KEYS).forEach(k => { row[SHEET_KEYS[k]] = d[k] || ''; });
      frame.post({ type: 'ux-sheet-draft', row });
    }
  }
  document.querySelector('form').addEventListener('input', renderPreview);
  function save(status) {
    const d = i18n.collect(i18n.baseData(currentData));
    if (!d.code) { alert('請先輸入產品代號'); return; }
    i18n.applyStatus(d, status); d.updatedAt = new Date().toISOString();
    const list = loadOwn();
    if (existing) list[list.findIndex(x => x.id === existing.id)] = d;
    else {
      let id = slugify(d.code) || 'product', n = 2;
      while (list.some(x => x.id === id)) id = `${slugify(d.code) || 'product'}-${n++}`;
      d.id = id; d.createdAt = d.updatedAt; list.push(d);
    }
    saveOwn(list);
    location.href = 'own.html';
  }
  $('draftBtn').addEventListener('click', () => save('draft'));
  $('publishBtn').addEventListener('click', () => save('published'));
  renderPreview();
}
