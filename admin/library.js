/* 媒體庫：圖片集中放在這裡，其他頁要放圖時從這裡挑（也可以在挑選視窗裡直接上傳）。
   Demo 只存在這台電腦的瀏覽器（localStorage），上傳的圖會先縮到長邊 1600px 再存，
   正式版要改成上傳到伺服器或雲端儲存，欄位結構可以沿用。
   每張圖有一個「網址」(path)：官網既有的圖就是站內路徑；上傳的圖是 uploads/media/… 的虛擬路徑，
   內容欄位（封面、內文圖片）存的都是這個網址，畫面顯示時再用 mediaSrc() 換成真正的圖。
   需先載入 app.js（escapeHtml、kitConfirm）。 */
const MEDIA_LIB_KEY = 'ux_admin_media_v1';
const MEDIA_MAX_EDGE = 1600;

/* 種子：官網 repo 裡現有的示意圖片，加上新聞示範資料用的圖庫照片 */
const MEDIA_SEED = (() => {
  const site = [
    ...Array.from({ length: 13 }, (_, i) => `assets/placeholder/ph-${String(i + 1).padStart(2, '0')}.avif`),
    'assets/reports/rep-detail-cover.jpg', 'assets/reports/rep-stock-1.jpg', 'assets/reports/rep-stock-2.jpg',
    'assets/reports/rep-stock-3.jpg', 'assets/reports/rep-stock-4.jpg', 'assets/hero-office.jpg',
  ];
  const stock = [
    'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80',
  ];
  const at = '2026-11-01T09:00';
  return [
    ...site.map((p, i) => ({ id: 'img' + (i + 1), path: p, name: p.split('/').pop(), alt: '', createdAt: at })),
    ...stock.map((u, i) => ({ id: 'stk' + (i + 1), path: u, name: `圖庫照片-${i + 1}.jpg`, alt: '', createdAt: at })),
  ];
})();

function loadMediaLib() {
  const raw = localStorage.getItem(MEDIA_LIB_KEY);
  if (!raw) return MEDIA_SEED.map(x => ({ ...x }));
  try { return JSON.parse(raw); } catch (e) { return MEDIA_SEED.map(x => ({ ...x })); }
}
function saveMediaLib(list) {
  try { localStorage.setItem(MEDIA_LIB_KEY, JSON.stringify(list)); return true; }
  catch (e) {
    alert('瀏覽器的暫存空間滿了（這是 Demo 的限制，正式版會存到伺服器），請先永久刪除幾張不用的圖再上傳');
    return false;
  }
}
function activeMedia() { return loadMediaLib().filter(x => !x.trashed); }

/* 內容欄位存的網址 → 後台畫面上真正能顯示的圖片來源 */
function mediaSrc(v) {
  if (!v) return '';
  const hit = loadMediaLib().find(x => x.path === v);
  if (hit && hit.data) return hit.data;
  return /^(https?:|data:|\.\.\/|\/)/.test(v) ? v : '../' + v;
}
function mediaByPath(v) { return loadMediaLib().find(x => x.path === v) || null; }

function fileSizeText(bytes) {
  if (!bytes) return '';
  return bytes > 1024 * 1024 ? (bytes / 1024 / 1024).toFixed(1) + ' MB' : Math.max(1, Math.round(bytes / 1024)) + ' KB';
}
function dataUrlBytes(d) { return d ? Math.round((d.length - d.indexOf(',') - 1) * 3 / 4) : 0; }

/* 讀檔 → 縮圖 → 存進媒體庫，回傳新增的項目 */
function readImageFile(file) {
  return new Promise((resolve, reject) => {
    const fr = new FileReader();
    fr.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, MEDIA_MAX_EDGE / Math.max(img.width, img.height));
        const w = Math.round(img.width * scale), h = Math.round(img.height * scale);
        const c = document.createElement('canvas'); c.width = w; c.height = h;
        c.getContext('2d').drawImage(img, 0, 0, w, h);
        const png = file.type === 'image/png' || file.type === 'image/svg+xml';
        resolve({ data: c.toDataURL(png ? 'image/png' : 'image/jpeg', 0.82), w, h, png });
      };
      img.onerror = () => reject(new Error('讀不到這張圖'));
      img.src = fr.result;
    };
    fr.onerror = () => reject(fr.error);
    fr.readAsDataURL(file);
  });
}
async function addMediaFiles(files) {
  const imgs = [...files].filter(f => /^image\//.test(f.type));
  if (!imgs.length) { alert('只能上傳圖片檔（JPG、PNG、GIF、WebP、SVG）'); return []; }
  const list = loadMediaLib(), added = [];
  const today = new Date().toISOString().slice(0, 10).replaceAll('-', '');
  for (const f of imgs) {
    try {
      const r = await readImageFile(f);
      const base = f.name.replace(/\.[^.]+$/, '').replace(/[^\w一-鿿-]+/g, '-').replace(/^-+|-+$/g, '') || 'image';
      let path = `uploads/media/${today}-${base}.${r.png ? 'png' : 'jpg'}`, n = 2;
      while (list.some(x => x.path === path)) path = `uploads/media/${today}-${base}-${n++}.${r.png ? 'png' : 'jpg'}`;
      const item = { id: 'm' + Date.now() + Math.random().toString(36).slice(2, 6), path, name: f.name, alt: '', w: r.w, h: r.h, bytes: dataUrlBytes(r.data), data: r.data, createdAt: nowLocalInputValue() };
      list.unshift(item); added.push(item);
    } catch (e) { alert(`「${f.name}」讀取失敗，請換一張試試`); }
  }
  if (added.length && !saveMediaLib(list)) return [];
  return added;
}

/* 圖片卡片（媒體庫頁與挑選視窗共用） */
function mediaTileHtml(m, selected) {
  const meta = [m.w && m.h ? `${m.w}×${m.h}` : '', fileSizeText(m.bytes)].filter(Boolean).join('・');
  return `<button type="button" class="media-tile${selected ? ' is-selected' : ''}" data-media="${escapeHtml(m.id)}" title="${escapeHtml(m.name)}">
    <span class="media-tile__img"><img src="${escapeHtml(mediaSrc(m.path))}" alt="${escapeHtml(m.alt)}" loading="lazy" /></span>
    <span class="media-tile__name">${escapeHtml(m.name)}</span>
    ${meta ? `<span class="media-tile__meta">${escapeHtml(meta)}</span>` : ''}
  </button>`;
}
function mediaMatches(m, kw) { return !kw || [m.name, m.alt, m.path].join(' ').toLowerCase().includes(kw); }

/* ── 從媒體庫挑一張圖：跳窗（要使用者做選擇，所以用跳窗不用抽屜） ── */
function openMediaPicker({ onPick, title = '從媒體庫選擇' }) {
  let kw = '', picked = null;
  const ov = document.createElement('div');
  ov.className = 'overlay open';
  ov.innerHTML = `<div class="modal modal-wide" role="dialog" aria-modal="true">
    <div class="modal-header">${escapeHtml(title)}</div>
    <div class="modal-body media-picker">
      <div class="toolbar">
        <div class="toolbar-left">
          <div class="input input-sm toolbar-search"><input type="text" placeholder="關鍵字" aria-label="關鍵字" data-el="kw" /><i class="fa-solid fa-magnifying-glass"></i></div>
          <span class="count-note" data-el="count"></span>
        </div>
        <div class="toolbar-actions">
          <label class="btn btn-secondary btn-sm"><i class="fa-solid fa-arrow-up-from-bracket"></i>上傳圖片<input type="file" accept="image/*" multiple hidden data-el="file" /></label>
        </div>
      </div>
      <div class="media-grid media-grid--picker" data-el="grid"></div>
    </div>
    <div class="modal-footer"><button type="button" class="btn btn-secondary" data-act="cancel">取消</button><button type="button" class="btn btn-primary" data-act="ok" disabled>選擇這張</button></div>
  </div>`;
  const $ = n => ov.querySelector(`[data-el="${n}"]`);
  function render() {
    const list = activeMedia().filter(m => mediaMatches(m, kw));
    $('count').textContent = `共 ${list.length} 張`;
    $('grid').innerHTML = list.length ? list.map(m => mediaTileHtml(m, picked === m.id)).join('')
      : '<p class="empty-state">找不到符合的圖片，可以直接上傳一張</p>';
    ov.querySelector('[data-act="ok"]').disabled = !picked;
  }
  function close() { ov.remove(); document.removeEventListener('keydown', onKey); }
  function choose() {
    const m = activeMedia().find(x => x.id === picked);
    if (!m) return;
    close(); onPick(m);
  }
  function onKey(e) { if (e.key === 'Escape') close(); }
  $('kw').addEventListener('input', e => { kw = e.target.value.trim().toLowerCase(); render(); });
  $('file').addEventListener('change', async e => {
    const added = await addMediaFiles(e.target.files);
    e.target.value = '';
    if (added.length) { picked = added[0].id; kw = ''; $('kw').value = ''; }
    render();
  });
  $('grid').addEventListener('click', e => { const t = e.target.closest('[data-media]'); if (t) { picked = t.dataset.media; render(); } });
  $('grid').addEventListener('dblclick', e => { const t = e.target.closest('[data-media]'); if (t) { picked = t.dataset.media; choose(); } });
  ov.addEventListener('click', e => {
    const a = e.target.closest('[data-act]');
    if (a && a.dataset.act === 'cancel') close();
    if (a && a.dataset.act === 'ok') choose();
    if (e.target === ov) close();
  });
  document.addEventListener('keydown', onKey);
  document.body.appendChild(ov);
  render();
  $('kw').focus();
}

/* 在圖片網址欄位旁加「媒體庫」按鈕：選好就把網址填進欄位，並觸發 input 讓預覽更新 */
function attachMediaPicker(input) {
  if (!input || input.dataset.mediaPicker) return;
  input.dataset.mediaPicker = '1';
  const row = document.createElement('div');
  row.className = 'row media-field';
  input.parentNode.insertBefore(row, input);
  row.appendChild(input);
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'btn btn-secondary';
  btn.innerHTML = '<i class="fa-solid fa-images"></i>媒體庫';
  row.appendChild(btn);
  btn.addEventListener('click', () => openMediaPicker({
    onPick: m => {
      input.value = m.path;
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.dispatchEvent(new Event('change', { bubbles: true }));
    },
  }));
  input.placeholder = '從媒體庫選擇，或貼上圖片網址';
}
