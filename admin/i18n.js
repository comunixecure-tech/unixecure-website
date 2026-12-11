/* ── 後台：同一篇內容多語系編輯 + 上方發布列 ─────────────────────────────
   一篇文章 / 產品 = 一筆資料，三個語系共用同一個網址代稱（slug）。
   - 主要語系（預設中文）的欄位放在資料最上層，其他語系放在 translations[lang]，只存有填的欄位
   - langStatus：每個語系各自的狀態 { zh:'published', en:'draft' }，沒有這個語系就沒有這個 key
   - status：整筆的代表狀態（任一語系已發布就是 published），給舊列表與前台沿用
   - 網址代稱：任一語系發布後就鎖定，只有管理員確認後才能解鎖
   依賴 app.js（langsOf、CONTENT_LANGS、escapeHtml、STATUS_DOT） */

const I18N_TAB_LABEL = { zh: '中文', en: 'English', ja: '日本語' };

function i18nGet(obj, path) { return path.split('.').reduce((o, k) => (o == null ? o : o[k]), obj); }
function i18nSet(obj, path, value) {
  const keys = path.split('.');
  let o = obj;
  for (let i = 0; i < keys.length - 1; i++) { if (!o[keys[i]] || typeof o[keys[i]] !== 'object') o[keys[i]] = {}; o = o[keys[i]]; }
  o[keys[keys.length - 1]] = value;
}

/* opts:
   existing   既有資料（可為 null）
   copy       複製來源（沒有 existing 時用來帶入語系內容）
   fields     [{ id, path }] 各語系要各自填的欄位（textarea / input 的 id 與資料路徑）
   hide       切到非主要語系時要隱藏的共用欄位 id（隱藏它所在的 .ff；整個區塊用 '#sectionId'）
   slugId     網址代稱 input 的 id（任一語系發布後鎖定）
   previewId  按「預覽」時捲到的元素 id（選填）
   onSwitch   切換語系後呼叫（重畫預覽） */
function createI18n(opts) {
  const src = opts.existing || opts.copy || null;
  const base = langsOf(src)[0];
  const content = {};
  I18N_ORDER.forEach(c => { content[c] = {}; });
  opts.fields.forEach(f => {
    const v = src ? i18nGet(src, f.path) : '';
    content[base][f.path] = v == null ? '' : v;
    I18N_ORDER.filter(c => c !== base).forEach(c => {
      const t = src && src.translations && src.translations[c];
      const tv = t ? i18nGet(t, f.path) : '';
      content[c][f.path] = tv == null ? '' : tv;
    });
  });
  const langStatus = opts.existing ? Object.assign({}, langStatusOf(opts.existing)) : {};
  let active = base;
  let slugUnlocked = false;

  const has = c => opts.fields.some(f => content[c][f.path]);
  const el = id => document.getElementById(id);

  /* 語系頁籤 */
  const tabs = document.createElement('div');
  tabs.className = 'page-tabs i18n-tabs';
  const tabsHost = opts.tabsBefore ? el(opts.tabsBefore) : document.querySelector('.col-split');
  tabsHost.parentNode.insertBefore(tabs, tabsHost);
  function renderTabs() {
    tabs.innerHTML = I18N_ORDER.map(c => {
      const st = langStatus[c];
      const dot = st ? `<span class="tag-dot ${st === 'published' ? 'success' : 'off'}"></span>` : '';
      return `<button type="button" class="page-tab lang-tab${c === active ? ' active' : ''}" data-lang="${c}">${I18N_TAB_LABEL[c]}${dot}</button>`;
    }).join('');
  }

  /* 發布列 */
  const bar = document.createElement('div');
  bar.className = 'pub-bar';
  bar.innerHTML = `<div class="pub-bar__state"><span class="pub-bar__lang"></span><span class="tag tag-gray pub-bar__tag"></span><span class="pub-bar__note"></span></div>
    <div class="pub-bar__actions">
      <button type="button" class="btn btn-secondary" data-act="copyzh" hidden><i class="fa-solid fa-copy"></i>複製中文內容到這個語系</button>
      <button type="button" class="btn btn-secondary" data-act="draft"></button>
      <button type="button" class="btn btn-secondary" data-act="preview"><i class="fa-solid fa-eye"></i>預覽</button>
      <button type="button" class="btn btn-primary" data-act="publish"></button>
    </div>`;
  const head = document.querySelector('.sheet > .page-head');
  head.parentNode.insertBefore(bar, head.nextSibling);
  tabs.parentNode.insertBefore(tabs, tabs); // 維持位置
  bar.parentNode.insertBefore(tabs, bar);
  const footerRight = document.querySelector('.sheet-footer .right');
  if (footerRight) footerRight.hidden = true;

  function refreshBar() {
    const st = langStatus[active];
    bar.querySelector('.pub-bar__lang').textContent = I18N_TAB_LABEL[active];
    const tag = bar.querySelector('.pub-bar__tag');
    tag.innerHTML = st ? `${st === 'published' ? '已發布' : '草稿'}<span class="tag-dot ${st === 'published' ? 'success' : 'off'}"></span>` : '尚未建立<span class="tag-dot off"></span>';
    const draftBtn = bar.querySelector('[data-act=draft]');
    const pubBtn = bar.querySelector('[data-act=publish]');
    const label = el('publishBtn') ? el('publishBtn').textContent.trim() : '發布';
    if (st === 'published') { draftBtn.textContent = '改回草稿'; pubBtn.textContent = '更新'; }
    else { draftBtn.textContent = '儲存草稿'; pubBtn.textContent = /排程/.test(label) ? '排程發布' : '發布'; }
    bar.querySelector('[data-act=copyzh]').hidden = active === base || has(active);
    if (!opts.previewId || !el(opts.previewId)) bar.querySelector('[data-act=preview]').hidden = true;
  }
  const pb = el('publishBtn');
  if (pb) new MutationObserver(refreshBar).observe(pb, { childList: true, characterData: true, subtree: true });

  function populate(lang) {
    opts.fields.forEach(f => {
      const t = el(f.id);
      if (!t) return;
      if (!t.dataset.ph0) t.dataset.ph0 = t.placeholder || '';
      t.value = content[lang][f.path] || '';
      t.placeholder = lang === base ? t.dataset.ph0 : '尚未翻譯，前台會顯示中文內容';
    });
    lockShared(lang !== base);
  }
  /* 共用欄位：其他語系頁籤裡一樣顯示在表單上，但停用並用 Tooltip 提示要回中文頁籤改 */
  function lockShared(on) {
    const ctrls = new Set();
    (opts.hide || []).forEach(id => {
      const t = id.startsWith('#') ? el(id.slice(1)) : el(id);
      if (!t) return;
      const ff = t.closest('.ff');
      if (id.startsWith('#') || !ff) t.querySelectorAll('.ff-control').forEach(c => ctrls.add(c));
      if (ff) { const c = ff.querySelector('.ff-control'); if (c) ctrls.add(c); }
      if (!ff && !id.startsWith('#')) ctrls.add(t);
    });
    ctrls.forEach(c => {
      c.classList.toggle('tip', on); c.classList.toggle('tip-left', on); c.classList.toggle('i18n-locked', on);
      if (on) c.dataset.tip = '共用欄位，請到「' + I18N_TAB_LABEL[base] + '」頁籤修改'; else delete c.dataset.tip;
      c.querySelectorAll('input, select, textarea, button').forEach(x => {
        if (on) { if (!x.disabled) { x.disabled = true; x.dataset.i18nDis = '1'; } }
        else if (x.dataset.i18nDis) { x.disabled = false; delete x.dataset.i18nDis; }
      });
    });
  }
  function sync() { opts.fields.forEach(f => { const t = el(f.id); if (t) content[active][f.path] = t.value; }); }
  function switchTo(lang) {
    sync();
    active = lang;
    populate(lang);
    renderTabs();
    refreshBar();
    if (opts.onSwitch) opts.onSwitch(lang);
  }
  tabs.addEventListener('click', e => { const b = e.target.closest('.lang-tab'); if (b && b.dataset.lang !== active) switchTo(b.dataset.lang); });
  opts.fields.forEach(f => { const t = el(f.id); if (t) t.addEventListener('input', () => { content[active][f.path] = t.value; }); });

  bar.addEventListener('click', e => {
    const b = e.target.closest('[data-act]');
    if (!b) return;
    const act = b.dataset.act;
    if (act === 'draft') el('draftBtn').click();
    else if (act === 'publish') el('publishBtn').click();
    else if (act === 'preview') { const p = el(opts.previewId); if (p) p.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
    else if (act === 'copyzh') {
      sync();
      opts.fields.forEach(f => { content[active][f.path] = content[base][f.path] || ''; });
      populate(active); refreshBar();
      if (opts.onSwitch) opts.onSwitch(active);
    }
  });

  /* 網址代稱鎖定 */
  function anyPublished() { return Object.values(langStatus).some(s => s === 'published'); }
  function applySlugLock() {
    const input = opts.slugId && el(opts.slugId);
    if (!input) return;
    let note = el('slugLockNote');
    const locked = !!opts.existing && anyPublished() && !slugUnlocked;
    input.readOnly = locked;
    if (!note) {
      note = document.createElement('p');
      note.id = 'slugLockNote';
      note.className = 'slug-lock';
      (input.closest('.ff-control') || input.parentNode).appendChild(note);
      note.addEventListener('click', ev => {
        if (!ev.target.closest('[data-unlock]')) return;
        if (!confirm('解鎖網址代稱後，已經發布的舊網址會失效（分享過的連結、搜尋結果都會壞掉）。確定要解鎖嗎？')) return;
        slugUnlocked = true; applySlugLock();
      });
    }
    note.innerHTML = locked
      ? '已有語系發布，網址代稱已鎖定，所有語系共用同一個網址。<button type="button" class="btn btn-link" data-unlock>管理員解鎖</button>'
      : (opts.existing && anyPublished() ? '網址代稱已解鎖，修改後舊網址會失效' : '第一次發布之後網址代稱會鎖定，所有語系共用同一個網址');
  }

  populate(base); renderTabs(); refreshBar(); applySlugLock();

  return {
    active: () => active,
    isBase: () => active === base,
    base,
    /* 存檔前呼叫：把目前頁籤的內容寫回，主要語系欄位覆蓋資料最上層，其他語系放進 translations */
    /* 暫時切回主要語系的畫面跑一次 fn（例如 currentData），讓資料裡由欄位推算出來的值不會吃到其他語系的文字 */
    baseData(fn) {
      sync(); const prev = active;
      if (prev !== base) populate(base);
      const d = fn();
      if (prev !== base) populate(prev);
      return d;
    },
    collect(d) {
      sync();
      opts.fields.forEach(f => { if (!f.derived) i18nSet(d, f.path, String(content[base][f.path] || '').trim()); });
      const tr = {};
      I18N_ORDER.filter(c => c !== base).forEach(c => {
        const out = {};
        opts.fields.forEach(f => { if (content[c][f.path]) i18nSet(out, f.path, content[c][f.path]); });
        if (Object.keys(out).length) tr[c] = out;
      });
      d.translations = tr;
      return d;
    },
    /* 按發布 / 草稿：只改目前這個語系的狀態，再推算整筆代表狀態與語系清單 */
    applyStatus(d, status) {
      langStatus[active] = status;
      if (!langStatus[base]) langStatus[base] = 'draft';
      d.langStatus = Object.assign({}, langStatus);
      d.langs = I18N_ORDER.filter(c => langStatus[c] || c === base);
      d.status = Object.values(langStatus).some(s => s === 'published') ? 'published' : 'draft';
      return d;
    },
    slugLocked: () => !!opts.existing && anyPublished() && !slugUnlocked,
    anyPublished,
  };
}
