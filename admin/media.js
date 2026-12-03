/* 影音專區與報告書的上稿：列表頁與編輯頁共用。
   需先載入 ../catalog-data.js、../newsroom-data.js、app.js。種子資料直接取前台「最新消息」的同一份。 */
const REPORT_TYPES = ['白皮書', '技術文件', '產品型錄'];

/* 站台相對路徑在後台底下要往上一層 */
function adminSrc(u) { return !u ? '' : /^(https?:|data:|\.\.\/)/.test(u) ? u : '../' + u; }
function youtubeId(url) { const m = (url || '').match(/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/)([\w-]{11})/); return m ? m[1] : ''; }
function mediaThumb(type, d) {
  if (d.cover) return adminSrc(d.cover);
  const id = type === 'videos' ? youtubeId(d.videoUrl) : '';
  return id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : '';
}

function newsroomSeed(type) {
  return ((window.UX_NEWSROOM && window.UX_NEWSROOM.items) || []).filter(i => i.type === type).map((i, n) => {
    const base = {
      id: i.id, title: i.title, publishAt: i.date + 'T09:00', productIds: i.prods || [], domains: i.dom || [],
      cover: '', status: 'published', createdAt: i.date + 'T09:00', updatedAt: i.date + 'T09:00',
    };
    if (type === 'video') { const { publishAt, ...rest } = base; return { ...rest, videoUrl: '' }; }
    const first = i.id === 'r1';
    return {
      ...base, slug: i.id, reportType: i.rtype, year: i.year, fileUrl: '', seoTitle: '', seoDesc: '',
      cover: first ? 'assets/reports/rep-detail-cover.jpg' : `assets/reports/rep-stock-${(n % 4) + 1}.jpg`,
      desc: first ? '從跨機關情資共享到自動化應變，掌握建構全域聯防體系的關鍵步驟與實務案例。' : '',
      highlights: first ? '跨機關情資共享的架構設計與常見導入挑戰\n自動化威脅應變流程的建置步驟與工具選型建議\n3 個公部門與關鍵基礎設施產業實務導入案例\n聯防成效評估指標與治理框架建議' : '',
    };
  });
}

const MEDIA = {
  videos: {
    name: '影音專區', unit: '影片', idPrefix: 'v', storageKey: 'ux_admin_videos_v1', seedType: 'video',
    noDate: true, /* 影片不填發布時間，只有草稿／已發布，列表依建立順序排 */
    columns: [],
    cell: () => '',
    sub: d => d.videoUrl ? escapeHtml(d.videoUrl) : '尚未填影片網址',
    fields: ['title', 'videoUrl', 'cover'],
  },
  reports: {
    name: '報告書專區', unit: '報告書', idPrefix: 'r', storageKey: 'ux_admin_reports_v1', seedType: 'report',
    columns: [{ key: 'reportType', label: '文件類型', width: '110px' }, { key: 'year', label: '年份', width: '60px' }],
    cell: (key, d) => key === 'reportType' ? `<span class="data-sub">${escapeHtml(d.reportType) || '—'}</span>` : `<div class="data-date">${escapeHtml(d.year) || '—'}</div>`,
    sub: d => '/' + escapeHtml(d.slug || ''),
    fields: ['title', 'publishAt', 'year', 'reportType', 'desc', 'highlights', 'cover', 'fileUrl', 'slug', 'seoTitle', 'seoDesc'],
  },
};
function mediaStatus(type, d) { return MEDIA[type].noDate ? (d.status === 'draft' ? 'draft' : 'published') : getStatus(d); }
function mediaStore(type) { const m = MEDIA[type]; return createContentStore(m.storageKey, newsroomSeed(m.seedType), m.idPrefix); }

/* ── 列表頁 ───────────────────────────────── */
function initMediaList(type) {
  const m = MEDIA[type], store = mediaStore(type), editor = `${type}-editor.html`;
  const $ = id => document.getElementById(id);
  let showTrash = false;
  const COLUMNS = [
    { key: 'cover', label: '封面', width: '64px' },
    { key: 'title', label: '標題', width: 'minmax(220px,1fr)', locked: true },
    ...m.columns,
    { key: 'products', label: '相關產品', width: '140px' },
    { key: 'domains', label: '防護領域', width: '140px' },
    { key: 'status', label: '狀態', width: '100px' },
    ...(m.noDate ? [] : [{ key: 'date', label: '日期', width: '90px' }]),
    { key: 'actions', label: '操作', width: '160px', align: 'right', locked: true },
  ];
  const sel = { status: new Set(), products: new Set(), domains: new Set(), reportType: new Set() };
  const STATUS_ORDER = m.noDate ? ['published', 'draft'] : ['published', 'scheduled', 'draft'];
  const options = {
    status: ['狀態篩選', () => STATUS_ORDER.map(v => ({ value: v, label: STATUS_LABEL[v] }))],
    products: ['相關產品篩選', () => getCatalogProducts().map(p => ({ value: p.id, label: p.name }))],
    domains: ['防護領域篩選', () => getProtectionDomains().map(d => ({ value: d.key, label: d.name }))],
    reportType: ['文件類型篩選', () => REPORT_TYPES.map(v => ({ value: v, label: v }))],
  };
  const thumb = d => `<img class="data-thumb" src="${escapeHtml(mediaThumb(type, d))}" alt="" onerror="this.style.visibility='hidden'" />`;
  const chips = html => `<div style="display:flex;flex-wrap:wrap;gap:4px">${html}</div>`;
  const dash = '<span class="data-sub">—</span>';
  function cell(key, d) {
    switch (key) {
      case 'cover': return thumb(d);
      case 'title': return `<div><div class="data-title">${escapeHtml(d.title)}</div><div class="data-sub">${m.sub(d)}</div></div>`;
      case 'products': return chips(productChipsHtml(d.productIds, 2, 'data-tag', dash));
      case 'domains': return chips(domainChipsHtml(effectiveDomains(d), 2, 'data-tag', dash));
      case 'status': { const s = mediaStatus(type, d); return `<span class="status-badge status-badge--${s}">${STATUS_LABEL[s]}</span>`; }
      case 'date': return `<div class="data-date">${dateTimeCellHtml(d.publishAt)}</div>`;
      case 'actions': return `<div class="data-actions"><a class="btn btn-sm" href="${editor}?id=${d.id}">編輯</a><button type="button" class="btn btn-sm btn-danger" data-act="trash" data-id="${d.id}">移到垃圾桶</button></div>`;
      default: return m.cell(key, d);
    }
  }
  let visibleCols = COLUMNS;
  const pagination = createPagination($('pageSizePicker'), $('pagination'), `ux_admin_${type}_pagesize_v1`, render);
  const headerFilter = createHeaderFilter($('thFilterPanel'), $('dataList'), () => { pagination.resetPage(); render(); });
  function headerCell(c) {
    if (options[c.key]) return headerFilter.headerCell(c.key, c.label, options[c.key][0], options[c.key][1], sel[c.key]);
    return `<div${c.align === 'right' ? ' style="text-align:right"' : ''}>${c.label}</div>`;
  }
  function render() {
    const kw = $('kw').value.trim().toLowerCase();
    let list = store.loadActive().filter(d => !kw || d.title.toLowerCase().includes(kw))
      .sort((a, b) => ((m.noDate ? b.createdAt : b.publishAt) || '').localeCompare((m.noDate ? a.createdAt : a.publishAt) || ''));
    if (sel.status.size) list = list.filter(d => sel.status.has(mediaStatus(type, d)));
    if (sel.products.size) list = list.filter(d => (d.productIds || []).some(id => sel.products.has(id)));
    if (sel.domains.size) list = list.filter(d => effectiveDomains(d).some(k => sel.domains.has(k)));
    if (sel.reportType.size) list = list.filter(d => sel.reportType.has(d.reportType));
    const { pageList, total, totalPages } = pagination.paginate(list);
    const head = `<div class="data-row data-row--head">${visibleCols.map(headerCell).join('')}</div>`;
    $('dataList').innerHTML = head + (total
      ? pageList.map(d => `<div class="data-row">${visibleCols.map(c => cell(c.key, d)).join('')}</div>`).join('')
      : `<div class="empty-state">找不到符合的${m.unit}，試試看清空搜尋關鍵字或篩選條件</div>`);
    pagination.renderControls(total, totalPages);
    headerFilter.syncPanel();
    $('trashToggle').textContent = `垃圾桶(${store.loadTrashed().length})`;
    if (showTrash) renderTrash();
  }
  function renderTrash() {
    const list = store.loadTrashed();
    const head = '<div class="data-row data-row--head"><div>封面</div><div>標題</div><div>相關產品</div><div>刪除時間</div><div style="text-align:right">操作</div></div>';
    $('trashList').innerHTML = head + (list.length ? list.map(d => `
      <div class="data-row">${thumb(d)}
        <div><div class="data-title">${escapeHtml(d.title)}</div><div class="data-sub">${m.sub(d)}</div></div>
        ${chips(productChipsHtml(d.productIds, 2, 'data-tag', dash))}
        <div class="data-date">${dateTimeCellHtml((d.trashedAt || '').slice(0, 16))}</div>
        <div class="data-actions"><button type="button" class="btn btn-sm" data-act="restore" data-id="${d.id}">還原</button><button type="button" class="btn btn-sm btn-danger" data-act="purge" data-id="${d.id}">永久刪除</button></div>
      </div>`).join('') : '<div class="empty-state">垃圾桶是空的</div>');
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-act]');
    if (!b) return;
    const { act, id } = b.dataset;
    if (act === 'trash') { if (!confirm('移到垃圾桶?之後還可以還原，不會馬上消失。')) return; store.trashById(id); }
    if (act === 'restore') store.restoreById(id);
    if (act === 'purge') { if (!confirm('永久刪除後無法復原，確定嗎?')) return; store.purgeById(id); }
    render(); if (showTrash) renderTrash();
  });
  $('kw').addEventListener('input', () => { pagination.resetPage(); render(); });
  $('trashToggle').addEventListener('click', () => {
    showTrash = !showTrash;
    $('trashSection').style.display = showTrash ? 'block' : 'none';
    if (showTrash) renderTrash();
  });
  createColumnToggle($('colToggle'), `ux_admin_${type}_cols_v1`, COLUMNS, keys => {
    visibleCols = COLUMNS.filter(c => keys.includes(c.key));
    $('dataList').style.setProperty('--cols', visibleCols.map(c => c.width).join(' '));
    render();
  });
}

/* ── 編輯頁 ───────────────────────────────── */
function initMediaEditor(type) {
  const m = MEDIA[type], store = mediaStore(type), list = `${type}.html`;
  const $ = id => document.getElementById(id);
  const editId = new URLSearchParams(location.search).get('id');
  const existing = editId ? store.getById(editId) : null;
  let slugTouched = !!existing;
  if (type === 'reports') $('f_reportType').insertAdjacentHTML('beforeend', REPORT_TYPES.map(v => `<option>${v}</option>`).join(''));
  const domainPicker = createDomainPicker($('domainPicker'), existing ? existing.domains : [], () => renderPreview());
  const productPicker = createProductPicker($('productPicker'), existing ? existing.productIds : [], ids => { domainPicker.setDerived(derivedDomains(ids)); renderPreview(); });
  domainPicker.setDerived(derivedDomains(productPicker.getProducts()));

  if (existing) {
    document.title = `uniXecure 後台｜編輯${m.unit}`;
    $('formTitle').textContent = $('crumbCurrent').textContent = `編輯${m.unit}`;
    m.fields.forEach(f => { $('f_' + f).value = existing[f] || ''; });
    if (existing.updatedAt) $('metaHint').textContent = `最後編輯時間：${formatDateTime(existing.updatedAt.slice(0, 16))}，目前狀態：${STATUS_LABEL[mediaStatus(type, existing)]}`;
  }

  function currentData() {
    const d = { ...(existing || {}) };
    m.fields.forEach(f => { d[f] = f === 'highlights' ? $('f_' + f).value : $('f_' + f).value.trim(); });
    d.productIds = productPicker.getProducts();
    d.domains = domainPicker.getDomains();
    return d;
  }

  function renderPreview() {
    const d = currentData(), img = mediaThumb(type, d);
    const scheduled = !m.noDate && d.publishAt && new Date(d.publishAt).getTime() > Date.now();
    const badge = scheduled ? '<div class="status-badge status-badge--scheduled" style="margin-bottom:10px">已排程</div>' : '';
    const cover = $('coverPreview');
    if (img) { cover.src = img; cover.style.display = 'block'; } else cover.style.display = 'none';
    const prods = productChipsHtml(d.productIds, 3, 'mock-card__tag');
    const picture = img ? `<img src="${escapeHtml(img)}" alt="" />` : '';
    const title = escapeHtml(d.title) || '(尚未輸入標題)';
    const domText = effectiveDomains(d).map(domainLabel).join('、') || '尚未帶入';
    if (type === 'videos') {
      $('cardPreview').innerHTML = `${badge}<div class="mock-video"><div class="mock-video__thumb">${picture}<span class="mock-video__play"><i class="fa-solid fa-play"></i></span></div>
        <div class="mock-video__body"><div class="mock-video__prods">${prods}</div><p class="mock-card__title">${title}</p></div></div>
        <p class="mock-note">防護領域：${escapeHtml(domText)}</p>`;
      return;
    }
    const meta = [d.year, d.reportType].filter(Boolean).map(escapeHtml).join(' · ') || '尚未設定年份與類型';
    $('cardPreview').innerHTML = `${badge}<div class="mock-report"><div class="mock-report__cover">${picture}</div><p class="mock-card__date">${meta}</p><p class="mock-card__title">${title}</p></div>
      <p class="mock-note">相關產品：${d.productIds.map(productName).map(escapeHtml).join('、') || '無'}<br />防護領域：${escapeHtml(domText)}</p>`;
    const points = d.highlights.split('\n').map(x => x.trim()).filter(Boolean);
    $('articlePreview').innerHTML = `<div class="mock-article"><div class="mock-article__crumb">首頁 / 最新消息 / 報告書專區</div>
      <div class="mock-article__date">${meta}</div><h2 class="mock-article__title">${title}</h2>
      <p class="mock-article__lead">${escapeHtml(d.desc) || '(尚未輸入摘要)'}</p>
      <div class="mock-article__h2">本報告內容</div>
      <div class="mock-article__body">${points.length ? `<ul>${points.map(x => `<li>${escapeHtml(x)}</li>`).join('')}</ul>` : '<p>(尚未輸入內容重點)</p>'}</div></div>`;
  }

  function checkSlug() {
    if (type !== 'reports') return 'free';
    const r = store.checkSlugStatus($('f_slug').value.trim(), existing ? existing.id : null);
    const bad = r.status === 'live' || r.status === 'trash';
    $('slugHint').textContent = bad ? `這個網址已經被「${r.title}」使用中${r.status === 'trash' ? '（在垃圾桶裡）' : ''}，請換一個` : '';
    $('slugHint').className = bad ? 'slug-hint slug-hint--error' : 'slug-hint';
    return r.status;
  }
  if (type === 'reports') {
    $('f_title').addEventListener('input', () => { if (!slugTouched) { $('f_slug').value = slugify($('f_title').value); checkSlug(); } });
    $('f_slug').addEventListener('input', () => { slugTouched = true; checkSlug(); });
    /* 年份留空時跟著發布日期帶入 */
    $('f_publishAt').addEventListener('change', () => { if (!$('f_year').value) { $('f_year').value = $('f_publishAt').value.slice(0, 4); renderPreview(); } });
  }

  function updatePublishBtn() {
    if (m.noDate) return;
    const v = $('f_publishAt').value;
    $('publishBtn').textContent = v && new Date(v).getTime() > Date.now() ? '排程發布' : '立即發布';
  }
  if (!m.noDate) $('f_publishAt').addEventListener('input', updatePublishBtn);
  m.fields.forEach(f => $('f_' + f).addEventListener('input', renderPreview));

  function save(status) {
    const d = currentData();
    if (!d.title) { alert('請至少輸入標題再儲存'); return; }
    if (m.noDate) delete d.publishAt;
    else if (status === 'published' && !d.publishAt) d.publishAt = nowLocalInputValue();
    if (type === 'reports') {
      if (!d.year) d.year = (d.publishAt || nowLocalInputValue()).slice(0, 4);
      if (!d.slug) d.slug = 'r' + Date.now();
      const s = checkSlug();
      if (s === 'live' || s === 'trash') { alert('這個網址(slug)已經被使用，請先修改再儲存'); return; }
    }
    d.status = status;
    store.upsert(d);
    location.href = list;
  }
  $('draftBtn').addEventListener('click', () => save('draft'));
  $('publishBtn').addEventListener('click', () => save('published'));
  updatePublishBtn();
  renderPreview();
}
