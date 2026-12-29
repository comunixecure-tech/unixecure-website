/* 解決方案維護：每個情境的痛點、目標與分步驟搭配的產品。種子取 catalog-data.js 的 scenarios。
   Demo 只存在這台電腦的瀏覽器（localStorage），前台目前仍讀 catalog-data.js。需先載入 ../catalog-data.js、app.js、simple-list.js */
const SOL_STORE = simpleStore('ux_admin_solutions_v1', () => ((window.UX_CATALOG && window.UX_CATALOG.scenarios) || []).map(s => ({
  ...JSON.parse(JSON.stringify(s)), langs: ['zh'], status: 'published', createdAt: '2026-11-01T09:00', updatedAt: '2026-11-01T09:00',
})));
const solProducts = () => getCatalogProducts();
const solProductName = id => { const p = solProducts().find(x => x.id === id); return p ? p.name : id; };
const solMissing = d => [...new Set((d.steps || []).flatMap(s => s.products || []))].filter(id => !solProducts().some(x => x.id === id));
const solStepsText = steps => (steps || []).map(s => `${s.title}｜${s.products.map(solProductName).join('、')}`).join('\n');

function initSolutionList() {
  initSimpleList(SOL_STORE, {
    csv: 'solutions',
    editor: 'solution-editor.html', copyOf: d => ({ ...d, name: (d.name || '') + '（複製）', status: 'draft' }), empty: '找不到符合的解決方案',
    title: d => d.name, hay: d => [d.name, d.pain, d.goal, solStepsText(d.steps)].join(' '),
    head: '<th style="width:200px">情境名稱</th><th>痛點</th><th style="width:300px">步驟</th><th style="width:96px">語系</th><th style="width:96px">狀態</th>',
    row: d => `<td><span class="cell-title"><i class="fa-solid ${escapeHtml(d.icon || 'fa-lightbulb')}"></i> ${escapeHtml(d.name)}</span></td>
      <td>${d.pain ? escapeHtml(d.pain) : LIST_DASH}</td>
      <td>${(d.steps || []).map(s => escapeHtml(s.title)).join(' → ') || LIST_DASH}${solMissing(d).length ? `<div><span class="tag tag-sm tag-danger tip tip-left" data-tip="引用的產品已下架或刪除，前台那一格會消失：${escapeHtml(solMissing(d).join('、'))}">缺產品</span></div>` : ''}</td>
      <td>${cellTags(langStateChipsHtml(d))}</td>
      <td>${statusTagHtml(d.status === 'draft' ? 'draft' : 'published')}</td>`,
  });
}

function initSolutionEditor() {
  const $ = id => document.getElementById(id);
  const list = $('stepList');
  const prodOpts = sel => '<option value="">選擇產品</option>' + (sel && !solProducts().some(p => p.id === sel) ? `<option value="${escapeHtml(sel)}" selected>（找不到產品：${escapeHtml(sel)}）</option>` : '') + solProducts().map(p => `<option value="${escapeHtml(p.id)}"${p.id === sel ? ' selected' : ''}>${escapeHtml(p.name)}</option>`).join('');
  function prodRow(id) {
    return `<div class="step-card__row"><select class="input">${prodOpts(id)}</select><button type="button" class="btn btn-text btn-sm btn-icon" data-act="rm-prod" title="移除這個產品" aria-label="移除這個產品"><i class="fa-solid fa-xmark"></i></button></div>`;
  }
  function stepCard(st) {
    const d = document.createElement('div'); d.className = 'step-card';
    d.innerHTML = `<div class="step-card__head"><span class="step-card__no"></span>
        <input class="input" type="text" data-k="title" placeholder="步驟名稱，例如 擋入口" value="${escapeHtml(st.title || '')}" />
        <button type="button" class="btn btn-text btn-sm btn-icon" data-act="up" title="上移" aria-label="上移"><i class="fa-solid fa-angle-up"></i></button>
        <button type="button" class="btn btn-text btn-sm btn-icon" data-act="down" title="下移" aria-label="下移"><i class="fa-solid fa-angle-down"></i></button>
        <button type="button" class="btn btn-text btn-sm btn-icon" data-act="rm-step" title="刪除這個步驟" aria-label="刪除這個步驟"><i class="fa-solid fa-trash"></i></button></div>
      <input class="input" type="text" data-k="desc" placeholder="步驟說明（選填）" value="${escapeHtml(st.desc || '')}" />
      <div class="step-card__prods">${(st.products && st.products.length ? st.products : ['']).map(prodRow).join('')}</div>
      <button type="button" class="btn btn-text btn-sm step-add" data-act="add-prod"><i class="fa-solid fa-plus"></i>新增產品</button>`;
    return d;
  }
  const renumber = () => list.querySelectorAll('.step-card__no').forEach((e, i) => { e.textContent = 'STEP ' + (i + 1); });
  const readSteps = () => [...list.querySelectorAll('.step-card')].map(c => ({
    title: c.querySelector('[data-k=title]').value.trim(), desc: c.querySelector('[data-k=desc]').value.trim(),
    products: [...c.querySelectorAll('select')].map(s => s.value).filter(Boolean).filter((v, i, a) => a.indexOf(v) === i),
  })).filter(s => s.title || s.products.length);
  const ed = simpleEditor(SOL_STORE, {
    fields: ['name', 'icon', 'pain', 'goal', 'desc', 'seoTitle', 'seoDesc'], listPage: 'solutions.html', idPrefix: 'solution', trFields: ['name', 'pain', 'goal', 'desc', 'seoTitle', 'seoDesc'], trHide: ['f_icon', 'stepList'], nameOf: d => d.name, copyOf: d => ({ ...d, name: (d.name || '') + '（複製）' }),
    fill: d => { $('formTitle').textContent = '編輯解決方案'; },
    collect: d => { d.steps = readSteps(); return d; },
  });
  ((ed.source && ed.source.steps) || [{ title: '', products: [''] }]).forEach(s => list.appendChild(stepCard(s)));
  renumber();
  $('addStep').addEventListener('click', () => { list.appendChild(stepCard({ title: '', products: [''] })); renumber(); send(); });
  list.addEventListener('click', e => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    const card = b.closest('.step-card'), act = b.dataset.act;
    if (act === 'rm-step') card.remove();
    else if (act === 'up' && card.previousElementSibling) list.insertBefore(card, card.previousElementSibling);
    else if (act === 'down' && card.nextElementSibling) list.insertBefore(card.nextElementSibling, card);
    else if (act === 'add-prod') card.querySelector('.step-card__prods').insertAdjacentHTML('beforeend', prodRow(''));
    else if (act === 'rm-prod') { const rows = card.querySelectorAll('.step-card__row'); if (rows.length > 1) b.closest('.step-card__row').remove(); else rows[0].querySelector('select').value = ''; }
    renumber(); send();
  });
  /* 預覽直接載入前台的解決方案頁（?preview=1），草稿用 postMessage 送進去，樣式跟前台完全一樣。
     前台頁面以 1280 寬渲染，再縮小到預覽欄的寬度 */
  const box = $('articlePreview');
  box.innerHTML = '<div class="fe-frame"><iframe name="ux-preview" title="解決方案預覽" src="../solution.html?preview=1"></iframe></div>';
  const frame = box.querySelector('iframe'), wrap = box.querySelector('.fe-frame');
  let ready = false;
  function fit() {
    const k = Math.min(1, wrap.clientWidth / 1280);
    frame.style.transform = `scale(${k})`;
    frame.style.height = (wrap.clientHeight / k) + 'px';
  }
  new ResizeObserver(fit).observe(wrap); fit();
  function send() {
    if (!ready) return;
    const d = ed.current();
    frame.contentWindow.postMessage({ type: 'ux-solution-preview', scenario: { ...d, id: d.id || 'draft', name: d.name || '（尚未輸入情境名稱）', icon: d.icon || 'fa-lightbulb', pain: d.pain || '', goal: d.goal || '' } }, '*');
  }
  window.addEventListener('message', e => { if (e.data && e.data.type === 'ux-solution-preview-ready') { ready = true; send(); } });
  document.querySelector('form').addEventListener('input', send);
  document.querySelector('form').addEventListener('change', send);
}
