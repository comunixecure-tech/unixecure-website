/* 影音專區與報告書的上稿：列表頁與編輯頁共用。
   需先載入 ../catalog-data.js、../newsroom-data.js、app.js。種子資料直接取前台「最新消息」的同一份。 */
const REPORT_TYPES = ['白皮書', '技術文件', '產品型錄'];

/* 站台相對路徑在後台底下要往上一層 */
function adminSrc(u) { return mediaSrc(u); }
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
    columns: () => [{ key: 'videoUrl', label: '影片網址', width: 220, sort: d => d.videoUrl || '', filter: 'kw', text: d => d.videoUrl || '',
      cell: d => d.videoUrl ? escapeHtml(d.videoUrl) : '<span class="cell-dash">尚未上傳</span>' }],
    trashDesc: '確定不要了再永久刪除',
    fields: ['title', 'videoUrl', 'cover'],
  },
  reports: {
    name: '報告書專區', unit: '報告書', idPrefix: 'r', storageKey: 'ux_admin_reports_v1', seedType: 'report',
    columns: C => [C.slug,
      { key: 'reportType', label: '文件類型', width: 110, sort: d => d.reportType || '', filter: 'enum',
        options: () => [...REPORT_TYPES.map(v => ({ value: v, label: v })), { value: NONE_VALUE, label: '（未設定）' }],
        values: d => d.reportType ? [d.reportType] : [], text: d => d.reportType || '', cell: d => d.reportType ? escapeHtml(d.reportType) : LIST_DASH },
      { key: 'year', label: '年份', width: 80, hidden: true, sort: d => d.year || '', filter: 'kw', text: d => d.year || '', cell: d => d.year ? escapeHtml(d.year) : LIST_DASH }],
    trashDesc: '垃圾桶裡的報告書仍佔用原本的網址，避免還原後撞網址，確定不要了再永久刪除',
    fields: ['title', 'publishAt', 'year', 'reportType', 'desc', 'highlights', 'cover', 'fileUrl', 'slug', 'seoTitle', 'seoDesc'],
  },
};
function mediaStatus(type, d) { return MEDIA[type].noDate ? (d.status === 'draft' ? 'draft' : 'published') : getStatus(d); }
function mediaStore(type) { const m = MEDIA[type]; return createContentStore(m.storageKey, newsroomSeed(m.seedType), m.idPrefix); }

/* ── 列表頁:共用 app.js 的 createAdminList ───────────────── */
function initMediaList(type) {
  const m = MEDIA[type], store = mediaStore(type);
  const C = commonColumns({
    statusOf: d => mediaStatus(type, d),
    statusOrder: m.noDate ? ['published', 'draft'] : ['published', 'scheduled', 'draft'],
    thumb: d => mediaThumb(type, d),
    slugPrefix: '/reports/',
  });
  const byDate = (a, b) => ((m.noDate ? b.createdAt : b.publishAt) || '').localeCompare((m.noDate ? a.createdAt : a.publishAt) || '');
  createAdminList({
    mount: document.getElementById('list'),
    key: type, unit: m.unit, newHref: `${type}-editor.html`, newLabel: `新增${m.unit}`,
    columns: [C.cover, C.title, ...m.columns(C), C.products, C.domains, C.langs, C.status, ...(m.noDate ? [] : [C.date])],
    loadActive: () => store.loadActive().sort(byDate),
    loadTrashed: () => store.loadTrashed(),
    onCopy: id => { const src = store.getById(id); return src ? store.upsert(cloneForCopy(src)).id : null; },
    onTrash: id => store.trashById(id), onRestore: id => store.restoreById(id), onPurge: id => store.purgeById(id),
    trashDesc: m.trashDesc,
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
  attachMediaPicker($('f_cover'));
  const productPicker = createProductPicker($('productPicker'), existing ? existing.productIds : [], ids => { domainPicker.setDerived(derivedDomains(ids)); renderPreview(); });
  domainPicker.setDerived(derivedDomains(productPicker.getProducts()));

  if (existing) {
    document.title = `uniXecure 後台｜編輯${m.unit}`;
    $('formTitle').textContent = $('crumbCurrent').textContent = `編輯${m.unit}`;
    m.fields.forEach(f => { $('f_' + f).value = existing[f] || ''; });
    if (existing.updatedAt) $('metaHint').textContent = `最後編輯時間：${listDate(existing.updatedAt.slice(0, 16))}，目前狀態：${STATUS_LABEL[mediaStatus(type, existing)]}`;
  }

  function currentData() {
    const d = { ...(existing || {}) };
    m.fields.forEach(f => { d[f] = f === 'highlights' ? $('f_' + f).value : $('f_' + f).value.trim(); });
    d.productIds = productPicker.getProducts();
    d.domains = domainPicker.getDomains();
    return d;
  }

  const i18n = createI18n({
    existing,
    fields: (type === 'videos' ? ['title'] : ['title', 'desc', 'highlights', 'fileUrl', 'seoTitle', 'seoDesc']).map(f => ({ id: 'f_' + f, path: f })),
    hide: (type === 'videos' ? ['f_videoUrl', 'f_cover'] : ['f_publishAt', 'f_year', 'f_reportType', 'f_cover', 'f_slug']).concat(['productPicker', 'domainPicker']),
    slugId: type === 'reports' ? 'f_slug' : null, previewId: type === 'reports' ? 'articlePreview' : 'cardPreview', onSwitch: () => renderPreview(),
  });
  const cardFrame = framePreview($('cardPreview'), `../newsroom.html?tab=${type === 'videos' ? 'videos' : 'reports'}&preview=1`, { height: type === 'videos' ? 340 : 400 });
  const articleFrame = type === 'reports' ? framePreview($('articlePreview'), '../reports-detail.html?preview=1') : null;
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
    const cov = img ? feSrc(img) : '';
    if (type === 'videos') {
      cardFrame.post({ type: 'ux-card-draft', kind: 'video', cover: cov, prods: d.productIds, item: { title: d.title || '(尚未輸入標題)' } });
    } else {
      cardFrame.post({ type: 'ux-card-draft', kind: 'report', cover: cov, prods: d.productIds, item: { title: d.title || '(尚未輸入標題)', year: d.year || '', rtype: d.reportType || '' } });
    }
    if (type === 'videos') return;
    const points = d.highlights.split('\n').map(x => x.trim()).filter(Boolean);
    articleFrame.send([
      { sel: '.rep-hero__meta', text: [d.year, d.reportType].filter(Boolean).join(' · ') || '尚未設定年份與類型' },
      { sel: '.rep-hero__title', text: d.title || '(尚未輸入標題)' },
      { sel: '.rep-hero__desc', text: d.desc || '(尚未輸入摘要)' },
      { sel: '.rep-hero__cover', html: img ? `<img src="${escapeHtml(feSrc(img))}" alt="" style="width:100%;height:100%;object-fit:cover" />` : '' },
      { sel: '.rep-points', html: points.map(x => `<div class="rep-point"><i class="fa-solid fa-circle-check"></i><span>${escapeHtml(x)}</span></div>`).join('') || '<p>(尚未輸入內容重點)</p>' },
      { sel: '.gd,.more-sec,.article__pagenav', hide: true },
    ]);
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
    $('f_title').addEventListener('input', () => { if (!slugTouched && i18n.isBase()) { $('f_slug').value = slugify($('f_title').value); checkSlug(); } });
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
    const d = i18n.collect(currentData());
    if (!d.title) { alert('請至少輸入標題再儲存'); return; }
    if (m.noDate) delete d.publishAt;
    else if (status === 'published' && !d.publishAt) d.publishAt = nowLocalInputValue();
    if (type === 'reports') {
      if (!d.year) d.year = (d.publishAt || nowLocalInputValue()).slice(0, 4);
      if (!d.slug) d.slug = 'r' + Date.now();
      const s = checkSlug();
      if (s === 'live' || s === 'trash') { alert('這個網址(slug)已經被使用，請先修改再儲存'); return; }
    }
    i18n.applyStatus(d, status);
    store.upsert(d);
    location.href = list;
  }
  $('draftBtn').addEventListener('click', () => save('draft'));
  $('publishBtn').addEventListener('click', () => save('published'));
  updatePublishBtn();
  renderPreview();
}
