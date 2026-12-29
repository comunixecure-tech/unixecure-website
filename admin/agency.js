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
  let qm = () => true;
  const $ = id => document.getElementById(id);
  mountCsvButton($('actions'), 'agency-brands', loadAgency);
  const hay = d => [d.title, d.sub, d.tag, d.desc, (d.caps || []).join(' '), (d.domains || []).map(domainLabel).join(' ')].join(' ').toLowerCase();

  function render() {
    const all = loadAgency();
    const pool = all.filter(d => tab === 'trash' ? d.trashed : !d.trashed);
    const rows = pool.filter(d => qm(d) && (!kw || hay(d).includes(kw)));
    const canDrag = tab === 'active' && !kw;
    $('count').textContent = `共 ${rows.length} 筆`;
    $('dragHint').hidden = true;
    const head = tab === 'trash'
      ? '<th style="width:112px">Logo</th><th>品牌名稱</th><th style="width:150px">刪除時間</th><th class="col-actions sticky-r" style="width:140px">操作</th>'
      : '<th style="width:40px" aria-label="拖曳排序"></th><th class="num-col" style="width:64px">順序</th><th style="width:112px">Logo</th><th style="width:160px">品牌名稱</th><th>產品／方案</th><th style="width:150px">防護領域</th><th class="num-col" style="width:80px">產品數</th><th style="width:120px">語系</th><th style="width:96px">狀態</th><th class="col-actions sticky-r" style="width:136px">操作</th>';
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
        <td class="num-col">${itemCount(d.id) ? `<a class="row-action detail" href="agency-items.html?brand=${encodeURIComponent(d.id)}">${itemCount(d.id)}</a>` : LIST_DASH}</td>
        <td>${cellTags(langStateChipsHtml(d))}</td>
        <td>${statusTagHtml(agencyStatus(d))}</td>
        <td class="col-actions sticky-r"><div class="row-actions"><a class="row-action action" href="agency-editor.html?id=${encodeURIComponent(d.id)}">編輯</a><a class="row-action action" href="agency-editor.html?copy=${encodeURIComponent(d.id)}">複製</a><span class="row-action danger" data-act="trash" data-id="${d.id}">刪除</span></div></td>
      </tr>`;
    }).join('') : `<tr><td colspan="10" class="empty-state">${tab === 'trash' && !pool.length ? '垃圾桶是空的' : '找不到符合的代理品牌'}</td></tr>`;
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
  qm = mountQuickFilter(document.querySelector('.toolbar-search'), quickFilterGroups(), render);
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
  const copyId = new URLSearchParams(location.search).get('copy');
  /* 複製：以那一筆的內容當新增的起點，名稱加「（複製）」，儲存後才會新增 */
  const copySrc = !existing && copyId ? (() => { const o = loadAgency().find(x => x.id === copyId); if (!o) return null; const c = JSON.parse(JSON.stringify(o)); ['id', 'createdAt', 'updatedAt', 'trashed', 'trashedAt'].forEach(k => delete c[k]); c.title = (c.title || '') + '（複製）'; return c; })() : null;
  const src = existing || copySrc;
  let links = src && src.links ? src.links.map(l => ({ ...l })) : [];

  if (existing) {
    document.title = 'uniXecure 後台｜編輯代理品牌';
    $('formTitle').textContent = '編輯代理品牌';
    const crumb = $('crumbCurrent'); if (crumb) crumb.textContent = '編輯代理品牌';
    $('f_title').value = existing.title || '';
    $('f_sub').value = existing.sub || '';
    $('f_logo').value = existing.logo || '';
    $('f_logoDark').value = existing.logoDark || '';
    $('f_tag').value = existing.tag || '';
    $('f_desc').value = existing.desc || '';
    $('f_seoTitle').value = existing.seoTitle || ''; $('f_seoDesc').value = existing.seoDesc || '';
    $('f_caps').value = (existing.caps || []).join('\n');
    if (existing.updatedAt) $('metaHint').textContent = `最後編輯時間：${listDate(existing.updatedAt.slice(0, 16))}，目前狀態：${STATUS_LABEL[agencyStatus(existing)]}`;
    const items = loadAgencyItems().filter(x => x.brand === existing.id && !x.trashed);
    $('itemsLink').href = 'agency-items.html?brand=' + encodeURIComponent(existing.id);
    if (items.length) {
      $('itemsField').hidden = false;
      $('itemsList').innerHTML = items.map(it => `<div>${escapeHtml(it.name)}<span class="cell-dash">　${escapeHtml(it.sub || '')}</span></div>`).join('');
    }
  }
  if (copySrc) {
    $('f_title').value = copySrc.title || ''; $('f_sub').value = copySrc.sub || ''; $('f_logo').value = copySrc.logo || ''; $('f_logoDark').value = copySrc.logoDark || '';
    $('f_tag').value = copySrc.tag || ''; $('f_desc').value = copySrc.desc || ''; $('f_seoTitle').value = copySrc.seoTitle || ''; $('f_seoDesc').value = copySrc.seoDesc || ''; $('f_caps').value = (copySrc.caps || []).join('\n');
    $('metaHint').textContent = '這是複製出來的內容，儲存後才會新增，請記得改掉品牌名稱';
  }
  attachMediaPicker($('f_logo'));
  attachMediaPicker($('f_logoDark'));
  const i18n = createI18n({
    existing, copy: existing ? null : src,
    fields: [{ id: 'f_title', path: 'title' }, { id: 'f_sub', path: 'sub' }, { id: 'f_tag', path: 'tag' }, { id: 'f_desc', path: 'desc' }, { id: 'f_seoTitle', path: 'seoTitle' }, { id: 'f_seoDesc', path: 'seoDesc' }, { id: 'f_caps', path: 'caps', derived: true }],
    hide: ['f_logo', 'f_logoDark', 'linksList', 'domainPicker'], onSwitch: () => renderPreview(),
  });
  const domainPicker = createDomainPicker($('domainPicker'), src ? src.domains : [], () => renderPreview());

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
      ...(src || {}),
      title: $('f_title').value.trim(), name: $('f_title').value.trim(), sub: $('f_sub').value.trim(),
      logo: $('f_logo').value.trim(), logoDark: $('f_logoDark').value.trim(),
      tag: $('f_tag').value.trim(), desc: $('f_desc').value.trim(), seoTitle: $('f_seoTitle').value.trim(), seoDesc: $('f_seoDesc').value.trim(), caps,
      links: links.filter(l => l.url.trim()).map(l => ({ type: l.type, label: l.label.trim() || AGENCY_LINK_TYPES.find(t => t.value === l.type).label, url: l.url.trim() })),
      domains: domainPicker.getDomains(), dom: domainPicker.getDomains(), cat: 'agency',
    };
  }

  const articleFrame = framePreview($('articlePreview'), '../product.html?preview=1&id=' + encodeURIComponent(existing ? existing.id : 'draft'), { height: 760 });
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
    articleFrame.post({ type: 'ux-product-draft', baseId: d.id || 'draft', product: { id: d.id || 'draft', cat: 'agency', name: d.title || '品牌名稱', sub: d.sub || '品牌一句話介紹', logo: d.logo ? feSrc(d.logo) : '', logoDark: d.logoDark ? feSrc(d.logoDark) : '', tag: d.tag || '品牌主視覺標語', desc: d.desc || '品牌介紹會顯示在這裡', caps: (d.caps && d.caps.length) ? d.caps : ['範例特色一', '範例特色二', '範例特色三'], links: d.links, dom: d.dom } });
  }
  ['f_title', 'f_sub', 'f_logo', 'f_logoDark', 'f_tag', 'f_desc', 'f_caps'].forEach(id => $(id).addEventListener('input', renderPreview));
  $('linksList').addEventListener('input', renderPreview);
  $('linksList').addEventListener('click', renderPreview);
  $('addLinkBtn').addEventListener('click', renderPreview);

  function save(status) {
    const d = i18n.collect(i18n.baseData(currentData));
    if (!d.title) { alert('請先輸入品牌名稱'); return; }
    i18n.applyStatus(d, status);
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

/* ══ 代理產品（品牌底下的產品）════════════════════════
   每筆掛在一個品牌（brand＝品牌代號）底下，陣列順序＝同品牌內的顯示順序。
   種子取 catalog-data.js 各品牌的 items。 */
const AGENCY_ITEMS_KEY = 'ux_admin_agency_items_v1';
/* 試算表「代理產品」已經有、catalog-data.js 還沒有的旗下產品，先放名稱與一句話，選產品時才選得到 */
const AGENCY_ITEMS_EXTRA = [
  ['rapid7', 'rapid7-exposure-command', 'Exposure Command', '找出最該優先處理的風險'],
  ['rapid7', 'rapid7-insightvm', 'InsightVM', '讓修補資源用在最重要處'],
  ['entrust', 'entrust-nshield-hsm', 'nShield HSM', '企業級硬體安全模組'],
  ['entrust', 'entrust-csp-compliance-manager', 'CSP Compliance Manager', '加密資產治理與合規管理'],
  ['entrust', 'entrust-pki-hub-certificate-manager', 'PKI Hub & Certificate Manager', '企業 PKI 與憑證自動化管理'],
  ['entrust', 'entrust-csp-key-secrets-management', 'CSP Key & Secrets Management', '集中管理跨環境金鑰與機密'],
  ['entrust', 'entrust-code-signing-gateway', 'Code Signing Gateway', '讓軟體簽章可控、可追蹤'],
  ['entrust', 'entrust-encryption', 'Encryption', '保護非結構化資料，結合集中金鑰管理降低資料外洩風險'],
  ['vulcan', 'vulcan-attack', 'Vulcan Attack', 'AI 上線前，主動找出安全弱點'],
  ['vulcan', 'vulcan-protect', 'Vulcan Protect', '即時守護 AI 的輸入與輸出'],
  ['vulcan', 'vulcan-harness', 'Vulcan Harness', '代理式 AI 的執行期治理'],
];
function agencyItemsSeed() {
  const out = [];
  getCatalogProducts().filter(p => p.cat === 'agency').forEach(p => {
    (p.items || []).forEach(it => {
      const d = it.detail || {};
      out.push({
        id: it.id, brand: p.id, name: it.name, sub: it.sub || '', tag: '',
        lede: d.lede || '', intro: d.intro || '', featuresLead: d.featuresLead || '', features: d.features || [],
        storyHtml: d.storyHtml || '', langs: ['zh'], status: 'published',
        createdAt: '2026-11-01T09:00', updatedAt: '2026-11-01T09:00',
      });
    });
    AGENCY_ITEMS_EXTRA.filter(x => x[0] === p.id && !out.some(o => o.id === x[1])).forEach(x => out.push({
      id: x[1], brand: x[0], name: x[2], sub: x[3], tag: '', lede: '', intro: '', featuresLead: '', features: [], langs: ['zh'], status: 'published',
      createdAt: '2026-12-29T09:00', updatedAt: '2026-12-29T09:00',
    }));
  });
  return out;
}
function loadAgencyItems() {
  const raw = localStorage.getItem(AGENCY_ITEMS_KEY);
  if (raw) { try { return JSON.parse(raw); } catch (e) { /* 壞掉就重來 */ } }
  return agencyItemsSeed();
}
function saveAgencyItems(list) { localStorage.setItem(AGENCY_ITEMS_KEY, JSON.stringify(list)); }
function itemCount(brandId) { return loadAgencyItems().filter(x => x.brand === brandId && !x.trashed).length; }
function brandName(id) { const b = loadAgency().find(x => x.id === id); return b ? b.title : id; }

function initAgencyItemList() {
  let tab = 'active', kw = '', brand = new URLSearchParams(location.search).get('brand') || '';
  let qm = () => true;
  const $ = id => document.getElementById(id);
  mountCsvButton($('actions'), 'agency-products', loadAgencyItems);
  const brands = loadAgency().filter(b => !b.trashed);
  $('brandSel').innerHTML = '<option value="">全部品牌</option>' + brands.map(b => `<option value="${escapeHtml(b.id)}"${b.id === brand ? ' selected' : ''}>${escapeHtml(b.title)}</option>`).join('');
  const hay = d => [d.name, d.sub, d.lede, d.intro, brandName(d.brand)].join(' ').toLowerCase();

  function render() {
    const all = loadAgencyItems();
    const pool = all.filter(d => (tab === 'trash' ? d.trashed : !d.trashed) && (!brand || d.brand === brand));
    const rows = pool.filter(d => qm(d) && (!kw || hay(d).includes(kw)));
    const canDrag = tab === 'active' && !kw;
    $('count').textContent = `共 ${rows.length} 筆`;
    $('dragHint').hidden = true;
    const head = tab === 'trash'
      ? '<th>產品名稱</th><th style="width:160px">品牌</th><th style="width:150px">刪除時間</th><th class="col-actions sticky-r" style="width:140px">操作</th>'
      : '<th style="width:40px" aria-label="拖曳排序"></th><th class="num-col" style="width:64px">順序</th><th style="width:200px">產品名稱</th><th style="width:140px">品牌</th><th>一句話說明</th><th style="width:96px">完整介紹</th><th style="width:96px">語系</th><th style="width:96px">狀態</th><th class="col-actions sticky-r" style="width:136px">操作</th>';
    $('table').querySelector('thead').innerHTML = `<tr>${head}</tr>`;
    $('table').querySelector('tbody').innerHTML = rows.length ? rows.map(d => {
      if (tab === 'trash') return `<tr><td><span class="cell-title">${escapeHtml(d.name)}</span></td><td>${escapeHtml(brandName(d.brand))}</td><td>${escapeHtml(listDate((d.trashedAt || '').slice(0, 16)))}</td>
        <td class="col-actions sticky-r"><div class="row-actions"><span class="row-action action" data-act="restore" data-id="${d.id}">還原</span><span class="row-action danger" data-act="purge" data-id="${d.id}">永久刪除</span></div></td></tr>`;
      const order = pool.filter(x => x.brand === d.brand).indexOf(d) + 1;
      return `<tr data-id="${d.id}"${canDrag ? ' draggable="true"' : ''}>
        <td class="drag-cell"${canDrag ? ' title="拖曳調整順序"' : ''}>${canDrag ? '<i class="fa-solid fa-grip-vertical"></i>' : ''}</td>
        <td class="num-col order-num">${order}</td>
        <td><span class="cell-title">${escapeHtml(d.name)}</span></td>
        <td>${escapeHtml(brandName(d.brand))}</td>
        <td>${d.sub ? escapeHtml(d.sub) : LIST_DASH}</td>
        <td>${d.intro ? '<span class="tag tag-sm tag-green">已填</span>' : '<span class="tag tag-sm tag-gray">準備中</span>'}</td>
        <td>${cellTags(langStateChipsHtml(d))}</td>
        <td>${statusTagHtml(d.status === 'draft' ? 'draft' : 'published')}</td>
        <td class="col-actions sticky-r"><div class="row-actions"><a class="row-action action" href="agency-item-editor.html?id=${encodeURIComponent(d.id)}">編輯</a><a class="row-action action" href="agency-item-editor.html?copy=${encodeURIComponent(d.id)}">複製</a><span class="row-action danger" data-act="trash" data-id="${d.id}">刪除</span></div></td>
      </tr>`;
    }).join('') : `<tr><td colspan="9" class="empty-state">${tab === 'trash' && !pool.length ? '垃圾桶是空的' : '找不到符合的代理產品'}</td></tr>`;
    $('addBtn').href = 'agency-item-editor.html' + (brand ? '?brand=' + encodeURIComponent(brand) : '');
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
    const dragBrand = (loadAgencyItems().find(x => x.id === dragId) || {}).brand, targetBrand = (loadAgencyItems().find(x => x.id === targetId) || {}).brand;
    if (targetId !== dragId && dragBrand === targetBrand) {
      const list = loadAgencyItems(), from = list.findIndex(x => x.id === dragId), [item] = list.splice(from, 1);
      let to = list.findIndex(x => x.id === targetId); if (!before) to += 1;
      list.splice(to, 0, item); saveAgencyItems(list);
    }
    dragId = null; render();
  });
  tbody.addEventListener('click', async e => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    const list = loadAgencyItems(), d = list.find(x => x.id === b.dataset.id); if (!d) return;
    if (b.dataset.act === 'trash') {
      if (!await kitConfirm({ title: `確定要刪除「${d.name}」嗎？`, desc: '會先移到垃圾桶，之後還可以還原', okText: '刪除', danger: true })) return;
      d.trashed = true; d.trashedAt = new Date().toISOString();
    }
    if (b.dataset.act === 'restore') { d.trashed = false; d.trashedAt = null; }
    if (b.dataset.act === 'purge') {
      if (!await kitConfirm({ title: `確定要永久刪除「${d.name}」嗎？`, desc: '永久刪除後無法復原', okText: '永久刪除', danger: true })) return;
      list.splice(list.indexOf(d), 1);
    }
    saveAgencyItems(list); render();
  });
  qm = mountQuickFilter(document.querySelector('.toolbar-search'), quickFilterGroups(), render);
  $('kw').addEventListener('input', e => { kw = e.target.value.trim().toLowerCase(); render(); });
  $('brandSel').addEventListener('change', e => { brand = e.target.value; render(); });
  document.querySelector('.page-tabs').addEventListener('click', e => {
    const t = e.target.closest('[data-tab]'); if (!t || t.dataset.tab === tab) return;
    tab = t.dataset.tab;
    document.querySelectorAll('.page-tab').forEach(x => x.classList.toggle('active', x === t));
    $('trashDesc').hidden = tab !== 'trash'; $('actions').hidden = tab === 'trash';
    render();
  });
  render();
}

function initAgencyItemEditor() {
  const $ = id => document.getElementById(id);
  const qs = new URLSearchParams(location.search);
  const editId = qs.get('id');
  const existing = editId ? loadAgencyItems().find(x => x.id === editId) : null;
  const copyId = qs.get('copy');
  /* 複製：以那一筆的內容當新增的起點，名稱加「（複製）」，儲存後才會新增 */
  const copySrc = !existing && copyId ? (() => { const o = loadAgencyItems().find(x => x.id === copyId); if (!o) return null; const c = JSON.parse(JSON.stringify(o)); ['id', 'createdAt', 'updatedAt', 'trashed', 'trashedAt'].forEach(k => delete c[k]); c.name = (c.name || '') + '（複製）'; return c; })() : null;
  const src = existing || copySrc;
  if (src) src.picksDesc = picksDescJson(src.picks);
  let pickField = null;
  const brands = loadAgency().filter(b => !b.trashed);
  const curBrand = src ? src.brand : (qs.get('brand') || '');
  $('f_brand').innerHTML = '<option value="">選擇品牌</option>' + brands.map(b => `<option value="${escapeHtml(b.id)}"${b.id === curBrand ? ' selected' : ''}>${escapeHtml(b.title)}</option>`).join('');
  const INTRO_SOON = '完整介紹準備中';
  const introRich = mountRichText('f_intro', { minHeight: 140 });
  const ledeEl = $('f_lede'), flEl = $('f_featuresLead'), featEl = $('f_features');
  const isSoon = () => { const v = $('f_intro').value.trim(); return !v || v === INTRO_SOON; };
  function syncIntroState() {
    const soon = isSoon();
    [ledeEl, flEl, featEl, $('f_picksText')].forEach(el => { el.disabled = soon; });
    if (pickField) pickField.setDisabled(soon);
  }
  if (existing) {
    document.title = 'uniXecure 後台｜編輯代理產品';
    $('formTitle').textContent = '編輯代理產品';
    ['name', 'sub', 'lede', 'intro', 'featuresLead', 'picksText', 'seoTitle', 'seoDesc'].forEach(k => { $('f_' + k).value = existing[k] || ''; });
    $('f_features').value = (existing.features || []).map(f => f.title + '｜' + f.desc).join('\n');
    $('storyNote').hidden = !existing.storyHtml;
    if (existing.updatedAt) $('metaHint').textContent = `最後編輯時間：${listDate(existing.updatedAt.slice(0, 16))}`;
  }
  if (copySrc) {
    ['name', 'sub', 'lede', 'intro', 'featuresLead', 'picksText', 'seoTitle', 'seoDesc'].forEach(k => { $('f_' + k).value = copySrc[k] || ''; });
    $('f_features').value = (copySrc.features || []).map(f => f.title + '｜' + f.desc).join('\n');
    $('metaHint').textContent = '這是複製出來的內容，儲存後才會新增，請記得改掉產品名稱';
  }
  if (!$('f_intro').value.trim()) $('f_intro').value = INTRO_SOON;
  $('f_intro').addEventListener('input', syncIntroState);
  $('f_intro').addEventListener('blur', () => { if (!$('f_intro').value.trim()) { $('f_intro').value = INTRO_SOON; } syncIntroState(); $('f_intro').dispatchEvent(new Event('change', { bubbles: true })); });
  syncIntroState();
  const i18n = createI18n({
    existing, copy: existing ? null : src,
    fields: [{ id: 'f_name', path: 'name' }, { id: 'f_sub', path: 'sub' }, { id: 'f_lede', path: 'lede', derived: true }, { id: 'f_intro', path: 'intro', derived: true },
      { id: 'f_featuresLead', path: 'featuresLead', derived: true }, { id: 'f_seoTitle', path: 'seoTitle' }, { id: 'f_seoDesc', path: 'seoDesc' }, { id: 'f_features', path: 'features', derived: true },
      { id: 'f_picksText', path: 'picksText', derived: true }, { id: 'f_picksDesc', path: 'picksDesc', derived: true }],
    hide: ['f_brand'], onSwitch: () => { pickField.setLang(i18n.isBase()); syncIntroState(); renderPreview(); },
  });
  pickField = createPickField($('pickField'), $('f_picksDesc'), src ? src.picks : [], {
    onChange: () => renderPreview(), exclude: () => $('f_brand').value + '/' + (existing ? existing.id : ''),
  });
  syncIntroState();
  function currentData() {
    const features = $('f_features').value.split('\n').map(x => x.trim()).filter(Boolean).map(line => {
      const i = line.indexOf('｜'); return i < 0 ? { title: line, desc: '' } : { title: line.slice(0, i).trim(), desc: line.slice(i + 1).trim() };
    });
    const d = { ...(src || {}), brand: $('f_brand').value, features, picks: pickField.get() };
    ['name', 'sub', 'lede', 'intro', 'featuresLead', 'picksText', 'seoTitle', 'seoDesc'].forEach(k => { d[k] = $('f_' + k).value.trim(); });
    /* 簡介維持預設文字或沒填：視為還沒有完整介紹，導言、核心功能和相關方案搭配一起清空 */
    if (isSoon()) { d.intro = ''; d.lede = ''; d.featuresLead = ''; d.features = []; d.picks = []; d.picksText = ''; }
    return d;
  }
  const articleFrame = framePreview($('articlePreview'), '../product.html?preview=1&id=' + encodeURIComponent(curBrand || 'draft'), { height: 760 });
  function renderPreview() {
    const d = currentData();
    if (!d.brand) { articleFrame.post({ type: 'ux-product-draft', baseId: '', product: { id: 'draft', cat: 'agency', name: '品牌名稱', sub: '請先在左側選擇品牌，預覽才會帶入品牌樣式', tag: '品牌主視覺標語', desc: '品牌介紹會顯示在這裡', caps: ['範例特色一', '範例特色二', '範例特色三'], links: [] } }); return; }
    articleFrame.post({ type: 'ux-product-draft', baseId: d.brand, item: { id: d.id, name: d.name, sub: d.sub, lede: d.lede, intro: d.intro, featuresLead: d.featuresLead, features: d.features, match: d.picks.length || d.picksText ? picksForPreview(pickField.local(), d.picksText) : '', storyHtml: d.storyHtml } });
  }
  document.querySelector('form').addEventListener('input', renderPreview);
  document.querySelector('form').addEventListener('change', renderPreview);
  function save(status) {
    const d = i18n.collect(i18n.baseData(currentData));
    if (!d.brand) { alert('請先選擇品牌'); return; }
    if (!d.name) { alert('請先輸入產品名稱'); return; }
    i18n.applyStatus(d, status); d.updatedAt = new Date().toISOString();
    const list = loadAgencyItems();
    if (existing) list[list.findIndex(x => x.id === existing.id)] = d;
    else {
      let id = slugify(d.name) || 'item', n = 2;
      while (list.some(x => x.id === id)) id = `${slugify(d.name) || 'item'}-${n++}`;
      d.id = id; d.createdAt = d.updatedAt; list.push(d);
    }
    saveAgencyItems(list);
    location.href = 'agency-items.html?brand=' + encodeURIComponent(d.brand);
  }
  $('draftBtn').addEventListener('click', () => save('draft'));
  $('publishBtn').addEventListener('click', () => save('published'));
  $('backBtn').href = 'agency-items.html' + (curBrand ? '?brand=' + encodeURIComponent(curBrand) : '');
  renderPreview();
}
