/* 簡單排序列表的共用邏輯：拖曳排序、垃圾桶、關鍵字。解決方案、共同供應契約用。
   cfg：{ key, seed(), hay(d), title(d), head, row(d, order), editor, empty } */
function simpleStore(key, seed) {
  return {
    load() { const raw = localStorage.getItem(key); if (raw) { try { return JSON.parse(raw); } catch (e) { /* 壞掉就重來 */ } } return seed(); },
    save(list) { localStorage.setItem(key, JSON.stringify(list)); },
  };
}

function initSimpleList(store, cfg) {
  let tab = 'active', kw = '';
  const $ = id => document.getElementById(id);
  const cols = (cfg.head.match(/<th/g) || []).length + 2;
  let qm = () => true;
  function render() {
    const pool = store.load().filter(d => tab === 'trash' ? d.trashed : !d.trashed);
    const rows = pool.filter(d => qm(d) && (!kw || cfg.hay(d).toLowerCase().includes(kw)));
    const canDrag = tab === 'active' && !kw && cfg.sortable !== false;
    $('count').textContent = `共 ${rows.length} 筆`;
    $('dragHint').hidden = true;
    $('table').querySelector('thead').innerHTML = tab === 'trash'
      ? '<tr><th>名稱</th><th style="width:150px">刪除時間</th><th class="col-actions sticky-r" style="width:140px">操作</th></tr>'
      : `<tr>${cfg.sortable === false ? '' : '<th style="width:40px" aria-label="拖曳排序"></th><th class="num-col" style="width:64px">順序</th>'}${cfg.head}<th class="col-actions sticky-r" style="width:136px">操作</th></tr>`;
    $('table').querySelector('tbody').innerHTML = rows.length ? rows.map(d => {
      if (tab === 'trash') return `<tr><td><span class="cell-title">${escapeHtml(cfg.title(d))}</span></td><td>${escapeHtml(listDate((d.trashedAt || '').slice(0, 16)))}</td>
        <td class="col-actions sticky-r"><div class="row-actions"><span class="row-action action" data-act="restore" data-id="${d.id}">還原</span><span class="row-action danger" data-act="purge" data-id="${d.id}">永久刪除</span></div></td></tr>`;
      return `<tr data-id="${d.id}"${canDrag ? ' draggable="true"' : ''}>
        ${cfg.sortable === false ? '' : `<td class="drag-cell"${canDrag ? ' title="拖曳調整順序"' : ''}>${canDrag ? '<i class="fa-solid fa-grip-vertical"></i>' : ''}</td><td class="num-col order-num">${pool.indexOf(d) + 1}</td>`}
        ${cfg.row(d)}
        <td class="col-actions sticky-r"><div class="row-actions"><a class="row-action action" href="${cfg.editor}?id=${encodeURIComponent(d.id)}">編輯</a>${cfg.copyOf ? `<a class="row-action action" href="${cfg.editor}?copy=${encodeURIComponent(d.id)}">複製</a>` : ''}<span class="row-action danger" data-act="trash" data-id="${d.id}">刪除</span></div></td>
      </tr>`;
    }).join('') : `<tr><td colspan="${cols}" class="empty-state">${tab === 'trash' && !pool.length ? '垃圾桶是空的' : cfg.empty}</td></tr>`;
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
      const list = store.load(), [item] = list.splice(list.findIndex(x => x.id === dragId), 1);
      let to = list.findIndex(x => x.id === targetId); if (!before) to += 1;
      list.splice(to, 0, item); store.save(list);
    }
    dragId = null; render();
  });
  tbody.addEventListener('click', async e => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    const list = store.load(), d = list.find(x => x.id === b.dataset.id); if (!d) return;
    if (b.dataset.act === 'trash') {
      if (!await kitConfirm({ title: `確定要刪除「${cfg.title(d)}」嗎？`, desc: '會先移到垃圾桶，之後還可以還原', okText: '刪除', danger: true })) return;
      d.trashed = true; d.trashedAt = new Date().toISOString();
    }
    if (b.dataset.act === 'restore') { d.trashed = false; d.trashedAt = null; }
    if (b.dataset.act === 'purge') {
      if (!await kitConfirm({ title: `確定要永久刪除「${cfg.title(d)}」嗎？`, desc: '永久刪除後無法復原', okText: '永久刪除', danger: true })) return;
      list.splice(list.indexOf(d), 1);
    }
    store.save(list); render();
  });
  mountCsvButton($('actions'), cfg.csv, store.load);
  qm = mountQuickFilter(document.querySelector('.toolbar-search'), quickFilterGroups(cfg.quick), render);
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

/* 編輯頁共用：讀現有資料、存檔（新增時用 slug 產生 id） */
function simpleEditor(store, { fields, listPage, nameOf, idPrefix, collect, fill, copyOf, trFields, trHide }) {
  const $ = id => document.getElementById(id);
  const qs = new URLSearchParams(location.search), editId = qs.get('id'), copyId = qs.get('copy');
  const existing = editId ? store.load().find(x => x.id === editId) : null;
  /* ?copy=某筆：以那筆的內容當新增的起點，copyOf 負責清掉要重填的欄位（編號、代稱等） */
  let source = existing;
  if (!existing && copyId && copyOf) {
    const orig = store.load().find(x => x.id === copyId);
    if (orig) { source = copyOf(JSON.parse(JSON.stringify(orig))); ['id', 'createdAt', 'updatedAt', 'trashed', 'trashedAt'].forEach(k => delete source[k]); }
  }
  if (source) {
    fields.forEach(k => { if ($('f_' + k)) $('f_' + k).value = source[k] || ''; });
    if (existing) {
      if (fill) fill(existing);
      if (existing.updatedAt) $('metaHint').textContent = `最後編輯時間：${listDate(existing.updatedAt.slice(0, 16))}`;
    } else $('metaHint').textContent = '這是複製出來的內容，儲存後才會新增，請記得改掉編號、名稱這類不能重複的欄位';
  }
  /* 多語系：trFields 是各語系各自要填的欄位名稱，trHide 是切到其他語系時要藏起來的共用欄位 id */
  const i18n = createI18n({
    existing, copy: existing ? null : source, fields: (trFields || []).map(k => ({ id: 'f_' + k, path: k })),
    hide: trHide || [], onSwitch: () => { const f = document.querySelector('form'); if (f) f.dispatchEvent(new Event('input', { bubbles: true })); },
  });
  function current() {
    const d = { ...(source || {}) };
    fields.forEach(k => { if ($('f_' + k)) d[k] = $('f_' + k).value.trim(); });
    return collect ? collect(d) : d;
  }
  function save(status) {
    const d = i18n.collect(current());
    if (!nameOf(d)) { alert('請先填寫名稱'); return; }
    i18n.applyStatus(d, status); d.updatedAt = new Date().toISOString();
    const list = store.load();
    if (existing) list[list.findIndex(x => x.id === existing.id)] = d;
    else {
      const base = slugify(nameOf(d)) || idPrefix; let id = base, n = 2;
      while (list.some(x => x.id === id)) id = `${base}-${n++}`;
      d.id = id; d.createdAt = d.updatedAt; list.push(d);
    }
    store.save(list);
    location.href = listPage;
  }
  $('draftBtn').addEventListener('click', () => save('draft'));
  $('publishBtn').addEventListener('click', () => save('published'));
  return { existing, source, current, i18n };
}
