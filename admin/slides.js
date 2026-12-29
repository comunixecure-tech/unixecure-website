/* 首頁輪播管理：列表（拖曳排序）與編輯頁。底色和種子資料在 ../home-slides.js（前台同一份）。
   需先載入 ../home-slides.js、app.js、library.js。 */
const SLIDES = window.UX_SLIDES;
function loadSlides() { return SLIDES.load(); }
function saveSlides(list) { localStorage.setItem(SLIDES.KEY, JSON.stringify(list)); }
function slideState(d) {
  if (d.status === 'draft') return ['草稿', 'tag-gray'];
  const t = nowLocalInputValue();
  if (d.startAt && d.startAt > t) return ['排程中', 'tag-blue'];
  if (d.endAt && d.endAt <= t) return ['已下架', 'tag-gray'];
  return ['播放中', 'tag-green'];
}
function themeSwatch(key) { const th = SLIDES.THEMES[key] || SLIDES.THEMES.aurora; return `<span class="theme-swatch" style="background:${th.bg}"></span>${escapeHtml(th.name)}`; }

function initSlideList() {
  let tab = 'active';
  const $ = id => document.getElementById(id);
  mountCsvButton($('actions'), 'slides', loadSlides);
  function render() {
    const all = loadSlides(), pool = all.filter(d => tab === 'trash' ? d.trashed : !d.trashed);
    $('count').textContent = `共 ${pool.length} 張`;
    const head = tab === 'trash'
      ? '<th>標題</th><th style="width:150px">刪除時間</th><th class="col-actions sticky-r" style="width:140px">操作</th>'
      : '<th style="width:40px" aria-label="拖曳排序"></th><th class="num-col" style="width:64px">順序</th><th>標題</th><th style="width:160px">底色</th><th style="width:96px">右側插圖</th><th style="width:220px">播放期間</th><th style="width:96px">語系</th><th style="width:96px">狀態</th><th class="col-actions sticky-r" style="width:136px">操作</th>';
    $('table').querySelector('thead').innerHTML = `<tr>${head}</tr>`;
    const title = d => escapeHtml(d.title) + (d.em ? ' ' + escapeHtml(d.em) : '');
    $('table').querySelector('tbody').innerHTML = pool.length ? pool.map((d, i) => {
      if (tab === 'trash') return `<tr><td><span class="cell-title">${title(d)}</span></td><td>${escapeHtml(listDate((d.trashedAt || '').slice(0, 16)))}</td>
        <td class="col-actions sticky-r"><div class="row-actions"><span class="row-action action" data-act="restore" data-id="${d.id}">還原</span><span class="row-action danger" data-act="purge" data-id="${d.id}">永久刪除</span></div></td></tr>`;
      const st = slideState(d);
      const period = d.startAt || d.endAt ? `${d.startAt ? listDate(d.startAt) : '現在'} ～ ${d.endAt ? listDate(d.endAt) : '不下架'}` : '一直播放';
      return `<tr data-id="${d.id}" draggable="true">
        <td class="drag-cell" title="拖曳調整順序"><i class="fa-solid fa-grip-vertical"></i></td>
        <td class="num-col order-num">${i + 1}</td>
        <td><span class="cell-title">${title(d)}</span></td>
        <td>${themeSwatch(d.theme)}</td>
        <td>${d.art ? `<img class="logo-cell" src="${escapeHtml(mediaSrc(d.art))}" alt="" />` : LIST_DASH}</td>
        <td>${escapeHtml(period)}</td>
        <td>${cellTags(langStateChipsHtml(d))}</td>
        <td><span class="tag tag-sm ${st[1]}">${st[0]}</span></td>
        <td class="col-actions sticky-r"><div class="row-actions"><a class="row-action action" href="slides-editor.html?id=${encodeURIComponent(d.id)}">編輯</a><a class="row-action action" href="slides-editor.html?copy=${encodeURIComponent(d.id)}">複製</a><span class="row-action danger" data-act="trash" data-id="${d.id}">刪除</span></div></td>
      </tr>`;
    }).join('') : `<tr><td colspan="9" class="empty-state">${tab === 'trash' ? '垃圾桶是空的' : '還沒有輪播，首頁會顯示預設的第一張'}</td></tr>`;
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
      const list = loadSlides(), [item] = list.splice(list.findIndex(x => x.id === dragId), 1);
      let to = list.findIndex(x => x.id === targetId); if (!before) to += 1;
      list.splice(to, 0, item); saveSlides(list);
    }
    dragId = null; render();
  });
  tbody.addEventListener('click', async e => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    const list = loadSlides(), d = list.find(x => x.id === b.dataset.id); if (!d) return;
    if (b.dataset.act === 'trash') {
      if (!await kitConfirm({ title: `確定要刪除「${d.title}」嗎？`, desc: '會先移到垃圾桶，首頁就不會播放，之後還可以還原', okText: '刪除', danger: true })) return;
      d.trashed = true; d.trashedAt = new Date().toISOString();
    }
    if (b.dataset.act === 'restore') { d.trashed = false; d.trashedAt = null; }
    if (b.dataset.act === 'purge') {
      if (!await kitConfirm({ title: `確定要永久刪除「${d.title}」嗎？`, desc: '永久刪除後無法復原', okText: '永久刪除', danger: true })) return;
      list.splice(list.indexOf(d), 1);
    }
    saveSlides(list); render();
  });
  document.querySelector('.page-tabs').addEventListener('click', e => {
    const t = e.target.closest('[data-tab]'); if (!t || t.dataset.tab === tab) return;
    tab = t.dataset.tab;
    document.querySelectorAll('.page-tab').forEach(x => x.classList.toggle('active', x === t));
    $('trashDesc').hidden = tab !== 'trash'; $('actions').hidden = tab === 'trash';
    render();
  });
  render();
}

function initSlideEditor() {
  const $ = id => document.getElementById(id);
  const editId = new URLSearchParams(location.search).get('id');
  const existing = editId ? loadSlides().find(x => x.id === editId) : null;
  const copyId = new URLSearchParams(location.search).get('copy');
  const orig = !existing && copyId ? loadSlides().find(x => x.id === copyId) : null;
  /* 複製：沿用內容，標題加「（複製）」，上下架時間清空 */
  const source = existing || (orig ? { ...orig, title: (orig.title || '') + '（複製）', startAt: '', endAt: '' } : null);
  let theme = source ? source.theme : 'aurora';
  $('themeField').innerHTML = Object.keys(SLIDES.THEMES).map(k => `<label class="theme-opt"><input type="radio" name="theme" value="${k}"${k === theme ? ' checked' : ''} /><span class="theme-opt__sw" style="background:${SLIDES.THEMES[k].bg}"></span><span>${escapeHtml(SLIDES.THEMES[k].name)}</span></label>`).join('');
  const F = ['title', 'em', 'sub', 'ctaText', 'ctaHref', 'art', 'startAt', 'endAt'];
  if (existing) {
    document.title = 'uniXecure 後台｜編輯輪播';
    $('formTitle').textContent = '編輯輪播';
    F.forEach(k => { $('f_' + k).value = existing[k] || ''; });
  } else if (source) F.forEach(k => { $('f_' + k).value = source[k] || ''; });
  attachMediaPicker($('f_art'));
  const i18n = createI18n({
    existing, copy: existing ? null : source, fields: ['title', 'em', 'sub', 'ctaText'].map(k => ({ id: 'f_' + k, path: k })),
    hide: ['f_ctaHref', 'f_art', 'f_startAt', 'f_endAt', 'themeField'], onSwitch: () => renderPreview(),
  });
  function currentData() {
    const d = { ...(existing || {}), theme: (document.querySelector('input[name=theme]:checked') || {}).value || 'aurora' };
    F.forEach(k => { d[k] = $('f_' + k).value.trim(); });
    return d;
  }
  const frame = framePreview($('slidePreview'), '../index.html?preview=1', { height: 520 });
  function renderPreview() { frame.post({ type: 'ux-slide-draft', slide: currentData() }); }
  const form = document.querySelector('form');
  form.addEventListener('input', renderPreview); form.addEventListener('change', renderPreview);
  $('f_art').addEventListener('change', renderPreview);
  new MutationObserver(renderPreview).observe($('f_art'), { attributes: true });
  function save(status) {
    const d = i18n.collect(i18n.baseData(currentData));
    if (!d.title) { alert('請先輸入標題'); return; }
    if (d.startAt && d.endAt && d.endAt <= d.startAt) { alert('下架時間要晚於上架時間'); return; }
    i18n.applyStatus(d, status); d.updatedAt = new Date().toISOString();
    const list = loadSlides();
    if (existing) list[list.findIndex(x => x.id === existing.id)] = d;
    else { d.id = 'slide-' + Date.now().toString(36); d.createdAt = d.updatedAt; list.push(d); }
    saveSlides(list);
    location.href = 'slides.html';
  }
  $('draftBtn').addEventListener('click', () => save('draft'));
  $('publishBtn').addEventListener('click', () => save('published'));
  renderPreview();
  setInterval(() => { if ($('f_art').value !== (renderPreview.last || '')) { renderPreview.last = $('f_art').value; renderPreview(); } }, 600);
}
