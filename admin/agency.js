/* 代理產品維護：列表（可拖曳排序）與編輯頁共用。
   種子資料取官網產品總覽的同一份（catalog-data.js 裡類別是「代理產品」的項目），
   排序就是官網「代理產品」列表的顯示順序，前台 catalog.js 會讀這份。Demo 只存在這台電腦的瀏覽器（localStorage）。
   需先載入 ../catalog-data.js、app.js、library.js。 */
const AGENCY_KEY = 'ux_admin_agency_v1';
const AGENCY_LINK_TYPES = [
  { value: 'site', label: '官網與文件' },
  { value: 'pdf', label: '型錄下載' },
  { value: 'video', label: '影片' },
  { value: 'media', label: '媒體報導' },
];

function agencySeed() {
  return getCatalogProducts().filter(p => p.cat === 'agency').map(p => ({
    ...JSON.parse(JSON.stringify(p)),
    title: p.name, domains: p.dom || [], langs: ['zh'], status: 'published',
    createdAt: '2026-11-01T09:00', updatedAt: '2026-11-01T09:00',
  }));
}
function loadAgency() {
  const raw = localStorage.getItem(AGENCY_KEY);
  if (raw) { try { return JSON.parse(raw); } catch (e) { /* 壞掉就重來 */ } }
  return agencySeed();
}
function saveAgency(list) { localStorage.setItem(AGENCY_KEY, JSON.stringify(list)); }
function agencyStatus(d) { return d.status === 'draft' ? 'draft' : 'published'; }

/* ── 列表頁 ─────────────────────────────── */
function initAgencyList() {
  let tab = 'active', kw = '';
  const $ = id => document.getElementById(id);
  const hay = d => [d.title, d.sub, d.tag, d.desc, (d.caps || []).join(' '), (d.domains || []).map(domainLabel).join(' ')].join(' ').toLowerCase();

  function render() {
    const all = loadAgency();
    const pool = all.filter(d => tab === 'trash' ? d.trashed : !d.trashed);
    const rows = pool.filter(d => !kw || hay(d).includes(kw));
    const canDrag = tab === 'active' && !kw;
    $('count').textContent = `共 ${rows.length} 筆`;
    $('dragHint').hidden = tab !== 'active' || !kw;
    const head = tab === 'trash'
      ? '<th style="width:112px">Logo</th><th>品牌名稱</th><th style="width:150px">刪除時間</th><th class="col-actions sticky-r" style="width:140px">操作</th>'
      : '<th style="width:40px" aria-label="拖曳排序"></th><th class="num-col" style="width:64px">順序</th><th style="width:112px">Logo</th><th style="width:160px">品牌名稱</th><th>產品／方案</th><th style="width:150px">防護領域</th><th style="width:120px">語系</th><th style="width:96px">狀態</th><th class="col-actions sticky-r" style="width:112px">操作</th>';
    $('table').querySelector('thead').innerHTML = `<tr>${head}</tr>`;
    const logo = d => d.logo ? `<img class="logo-cell" src="${escapeHtml(mediaSrc(d.logo))}" alt="" />` : LIST_DASH;
    $('table').querySelector('tbody').innerHTML = rows.length ? rows.map(d => {
      const order = pool.indexOf(d) + 1;
      if (tab === 'trash') return `<tr><td>${logo(d)}</td><td><span class="cell-title">${escapeHtml(d.title)}</span></td><td>${escapeHtml(listDate((d.trashedAt || '').slice(0, 16)))}</td>
        <td class="col-actions sticky-r"><div class="row-actions"><span class="row-action action" data-act="restore" data-id="${d.id}">還原</span><span class="row-action danger" data-act="purge" data-id="${d.id}">永久刪除</span></div></td></tr>`;
      return `<tr data-id="${d.id}"${canDrag ? ' draggable="true"' : ''}>
        <td class="drag-cell"${canDrag ? ' title="拖曳調整順序"' : ''}>${canDrag ? '<i class="fa-solid fa-grip-vertical"></i>' : ''}</td>
        <td class="num-col order-num">${order}</td>
        <td>${logo(d)}</td>
        <td><span class="cell-title">${escapeHtml(d.title)}</span></td>
        <td>${d.sub ? escapeHtml(d.sub) : LIST_DASH}</td>
        <td>${cellTags(domainChipsHtml(d.domains, 1, LIST_TAG, LIST_DASH))}</td>
        <td>${cellTags(langChipsHtml(langsOf(d), LIST_TAG))}</td>
        <td>${statusTagHtml(agencyStatus(d))}</td>
        <td class="col-actions sticky-r"><div class="row-actions"><a class="row-action action" href="agency-editor.html?id=${encodeURIComponent(d.id)}">編輯</a><span class="row-action danger" data-act="trash" data-id="${d.id}">刪除</span></div></td>
      </tr>`;
    }).join('') : `<tr><td colspan="9" class="empty-state">${tab === 'trash' && !pool.length ? '垃圾桶是空的' : '找不到符合的代理產品'}</td></tr>`;
  }

  /* 拖曳排序：放開時寫回儲存順序（垃圾桶裡的項目維持在原位置） */
  let dragId = null;
  const tbody = $('table').querySelector('tbody');
  function clearMarks() { tbody.querySelectorAll('.drop-before, .drop-after').forEach(r => r.classList.remove('drop-before', 'drop-after')); }
  tbody.addEventListener('dragstart', e => {
    const tr = e.target.closest('tr[data-id]'); if (!tr) return;
    dragId = tr.dataset.id; tr.classList.add('is-dragging');
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', dragId);
  });
  tbody.addEventListener('dragover', e => {
    const tr = e.target.closest('tr[data-id]'); if (!tr || !dragId) return;
    e.preventDefault();
    clearMarks();
    const r = tr.getBoundingClientRect();
    if (tr.dataset.id !== dragId) tr.classList.add(e.clientY < r.top + r.height / 2 ? 'drop-before' : 'drop-after');
  });
  tbody.addEventListener('dragend', () => { dragId = null; clearMarks(); tbody.querySelectorAll('.is-dragging').forEach(r => r.classList.remove('is-dragging')); });
  tbody.addEventListener('drop', e => {
    const tr = e.target.closest('tr[data-id]'); if (!tr || !dragId) return;
    e.preventDefault();
    const before = tr.classList.contains('drop-before'), targetId = tr.dataset.id;
    if (targetId !== dragId) {
      const list = loadAgency();
      const from = list.findIndex(x => x.id === dragId);
      const [item] = list.splice(from, 1);
      let to = list.findIndex(x => x.id === targetId);
      if (!before) to += 1;
      list.splice(to, 0, item);
      saveAgency(list);
    }
    dragId = null; render();
  });

  tbody.addEventListener('click', async e => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    const list = loadAgency(), d = list.find(x => x.id === b.dataset.id); if (!d) return;
    if (b.dataset.act === 'trash') {
      if (!await kitConfirm({ title: `確定要刪除「${d.title}」嗎？`, desc: '會先移到垃圾桶，官網上就看不到了，之後還可以還原', okText: '刪除', danger: true })) return;
      d.trashed = true; d.trashedAt = new Date().toISOString();
    }
    if (b.dataset.act === 'restore') { d.trashed = false; d.trashedAt = null; }
    if (b.dataset.act === 'purge') {
      if (!await kitConfirm({ title: `確定要永久刪除「${d.title}」嗎？`, desc: '永久刪除後無法復原', okText: '永久刪除', danger: true })) return;
      list.splice(list.indexOf(d), 1);
    }
    saveAgency(list); render();
  });
  $('kw').addEventListener('input', e => { kw = e.target.value.trim().toLowerCase(); render(); });
  document.querySelector('.page-tabs').addEventListener('click', e => {
    const t = e.target.closest('[data-tab]'); if (!t || t.dataset.tab === tab) return;
    tab = t.dataset.tab;
    document.querySelectorAll('.page-tab').forEach(x => x.classList.toggle('active', x === t));
    $('trashDesc').hidden = tab !== 'trash';
    $('actions').hidden = tab === 'trash';
    render();
  });
  render();
}

/* ── 編輯頁 ─────────────────────────────── */
function initAgencyEditor() {
  const $ = id => document.getElementById(id);
  const editId = new URLSearchParams(location.search).get('id');
  const existing = editId ? loadAgency().find(x => x.id === editId) : null;
  let links = existing && existing.links ? existing.links.map(l => ({ ...l })) : [];

  if (existing) {
    document.title = 'uniXecure 後台｜編輯代理產品';
    $('formTitle').textContent = '編輯代理產品';
    const crumb = $('crumbCurrent'); if (crumb) crumb.textContent = '編輯代理產品';
    $('f_title').value = existing.title || '';
    $('f_sub').value = existing.sub || '';
    $('f_logo').value = existing.logo || '';
    $('f_logoDark').value = existing.logoDark || '';
    $('f_tag').value = existing.tag || '';
    $('f_desc').value = existing.desc || '';
    $('f_caps').value = (existing.caps || []).join('\n');
    if (existing.updatedAt) $('metaHint').textContent = `最後編輯時間：${listDate(existing.updatedAt.slice(0, 16))}，目前狀態：${STATUS_LABEL[agencyStatus(existing)]}`;
    const items = existing.items || [];
    if (items.length) {
      $('itemsField').hidden = false;
      $('itemsList').innerHTML = items.map(it => `<div>${escapeHtml(it.name)}<span class="cell-dash">　${escapeHtml(it.sub || '')}</span></div>`).join('');
    }
  }
  attachMediaPicker($('f_logo'));
  attachMediaPicker($('f_logoDark'));
  const langField = createLangField($('langField'), existing ? existing.langs : null);
  const domainPicker = createDomainPicker($('domainPicker'), existing ? existing.domains : [], () => renderPreview());

  function renderLinks() {
    $('linksList').innerHTML = links.map((l, i) => `<div class="repeat-item">
      <div class="repeat-row">
        <select class="input input-native" data-i="${i}" data-f="type" aria-label="連結類型">${AGENCY_LINK_TYPES.map(t => `<option value="${t.value}"${l.type === t.value ? ' selected' : ''}>${t.label}</option>`).join('')}</select>
        <input class="input" type="text" data-i="${i}" data-f="label" placeholder="顯示文字" value="${escapeHtml(l.label || '')}" />
        <button type="button" class="btn btn-secondary btn-icon" data-remove="${i}" title="刪除這一筆" aria-label="刪除這一筆"><i class="fa-solid fa-xmark"></i></button>
      </div>
      <input class="input" type="text" data-i="${i}" data-f="url" placeholder="https://" value="${escapeHtml(l.url || '')}" />
    </div>`).join('');
  }
  $('linksList').addEventListener('input', e => { const el = e.target.closest('[data-f]'); if (el) links[el.dataset.i][el.dataset.f] = el.value; });
  $('linksList').addEventListener('change', e => { const el = e.target.closest('[data-f]'); if (el) links[el.dataset.i][el.dataset.f] = el.value; });
  $('linksList').addEventListener('click', e => { const b = e.target.closest('[data-remove]'); if (b) { links.splice(Number(b.dataset.remove), 1); renderLinks(); } });
  $('addLinkBtn').addEventListener('click', () => { links.push({ type: 'site', label: '', url: '' }); renderLinks(); });

  function currentData() {
    const caps = $('f_caps').value.split('\n').map(x => x.trim()).filter(Boolean);
    return {
      ...(existing || {}),
      title: $('f_title').value.trim(), name: $('f_title').value.trim(), sub: $('f_sub').value.trim(),
      logo: $('f_logo').value.trim(), logoDark: $('f_logoDark').value.trim(),
      tag: $('f_tag').value.trim(), desc: $('f_desc').value.trim(), caps,
      links: links.filter(l => l.url.trim()).map(l => ({ type: l.type, label: l.label.trim() || AGENCY_LINK_TYPES.find(t => t.value === l.type).label, url: l.url.trim() })),
      domains: domainPicker.getDomains(), dom: domainPicker.getDomains(), langs: langField.get(), cat: 'agency',
    };
  }

  function renderPreview() {
    const d = currentData();
    const logo = d.logo ? `<img src="${escapeHtml(mediaSrc(d.logo))}" alt="" />` : '<span class="mock-empty-logo">Logo</span>';
    const doms = d.domains.map(domainLabel).join('、');
    $('cardPreview').innerHTML = `<div class="mock-tile">
      <span class="mock-tile__cat">代理產品</span>
      <span class="mock-tile__logo">${logo}</span>
      <span class="mock-tile__name">${escapeHtml(d.title) || '(尚未輸入品牌名稱)'}</span>
      <span class="mock-tile__sub">${escapeHtml(d.sub)}</span>
      <span class="mock-tile__doms">${escapeHtml(doms)}</span>
    </div>`;
    $('articlePreview').innerHTML = `<div class="mock-article">
      <div class="mock-article__crumb">首頁 / 代理產品 / ${escapeHtml(d.title)}</div>
      <h2 class="mock-article__title">${escapeHtml(d.title) || '(尚未輸入品牌名稱)'}</h2>
      <p class="mock-article__lead"><strong>${escapeHtml(d.tag) || '(尚未輸入一句話賣點)'}</strong><br />${escapeHtml(d.desc) || '(尚未輸入產品介紹)'}</p>
      ${d.caps.length ? `<div class="mock-article__h2">核心能力</div><div class="mock-article__tags">${d.caps.map(c => `<span class="mock-article__tag">${escapeHtml(c)}</span>`).join('')}</div>` : ''}
      ${d.links.length ? `<div class="mock-article__h2">相關資源</div><div class="mock-article__body"><ul>${d.links.map(l => `<li><a href="${escapeHtml(l.url)}" target="_blank" rel="noopener">${escapeHtml(l.label)}</a></li>`).join('')}</ul></div>` : ''}
    </div>`;
  }
  ['f_title', 'f_sub', 'f_logo', 'f_logoDark', 'f_tag', 'f_desc', 'f_caps'].forEach(id => $(id).addEventListener('input', renderPreview));
  $('linksList').addEventListener('input', renderPreview);
  $('linksList').addEventListener('click', renderPreview);
  $('addLinkBtn').addEventListener('click', renderPreview);

  function save(status) {
    const d = currentData();
    if (!d.title) { alert('請先輸入品牌名稱'); return; }
    if (!langsOk(d.langs)) return;
    d.status = status;
    d.updatedAt = new Date().toISOString();
    const list = loadAgency();
    if (existing) list[list.findIndex(x => x.id === existing.id)] = d;
    else {
      let id = slugify(d.title) || 'agency', n = 2;
      while (list.some(x => x.id === id)) id = `${slugify(d.title) || 'agency'}-${n++}`;
      d.id = id; d.createdAt = d.updatedAt;
      list.push(d); /* 新增的排在最後，回列表再拖到想要的位置 */
    }
    saveAgency(list);
    location.href = 'agency.html';
  }
  $('draftBtn').addEventListener('click', () => save('draft'));
  $('publishBtn').addEventListener('click', () => save('published'));
  renderLinks();
  renderPreview();
}
