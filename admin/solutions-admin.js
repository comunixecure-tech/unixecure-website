/* 解決方案維護：每個情境的痛點、目標與分步驟搭配的產品。種子取 catalog-data.js 的 scenarios。
   Demo 只存在這台電腦的瀏覽器（localStorage），前台目前仍讀 catalog-data.js。需先載入 ../catalog-data.js、app.js、simple-list.js */
const SOL_STORE = simpleStore('ux_admin_solutions_v1', () => ((window.UX_CATALOG && window.UX_CATALOG.scenarios) || []).map(s => ({
  ...JSON.parse(JSON.stringify(s)), langs: ['zh'], status: 'published', createdAt: '2026-11-01T09:00', updatedAt: '2026-11-01T09:00',
})));
const solProducts = () => getCatalogProducts();
const solProductName = id => { const p = solProducts().find(x => x.id === id); return p ? p.name : id; };
const solStepsText = steps => (steps || []).map(s => `${s.title}｜${s.products.map(solProductName).join('、')}`).join('\n');
function solParseSteps(text) {
  const bad = [];
  const steps = text.split('\n').map(l => l.trim()).filter(Boolean).map(l => {
    const [title, prods = ''] = l.split('｜');
    const ids = prods.split(/[、,，]/).map(x => x.trim()).filter(Boolean).map(n => {
      const p = solProducts().find(x => x.name.toLowerCase() === n.toLowerCase() || x.id === n.toLowerCase());
      if (!p) bad.push(n);
      return p ? p.id : null;
    }).filter(Boolean);
    return { title: title.trim(), products: ids };
  });
  return { steps, bad };
}

function initSolutionList() {
  initSimpleList(SOL_STORE, {
    editor: 'solution-editor.html', empty: '找不到符合的解決方案',
    title: d => d.name, hay: d => [d.name, d.pain, d.goal, solStepsText(d.steps)].join(' '),
    head: '<th style="width:200px">情境名稱</th><th>痛點</th><th style="width:300px">步驟</th><th style="width:96px">語系</th><th style="width:96px">狀態</th>',
    row: d => `<td><span class="cell-title"><i class="fa-solid ${escapeHtml(d.icon || 'fa-lightbulb')}"></i> ${escapeHtml(d.name)}</span></td>
      <td>${d.pain ? escapeHtml(d.pain) : LIST_DASH}</td>
      <td>${(d.steps || []).map(s => escapeHtml(s.title)).join(' → ') || LIST_DASH}</td>
      <td>${cellTags(langChipsHtml(langsOf(d), LIST_TAG))}</td>
      <td>${statusTagHtml(d.status === 'draft' ? 'draft' : 'published')}</td>`,
  });
}

function initSolutionEditor() {
  const $ = id => document.getElementById(id);
  $('productHint').textContent = '可用的產品名稱：' + solProducts().map(p => p.name).join('、');
  const ed = simpleEditor(SOL_STORE, {
    fields: ['name', 'icon', 'pain', 'goal'], listPage: 'solutions.html', idPrefix: 'solution', nameOf: d => d.name,
    fill: d => { $('f_steps').value = solStepsText(d.steps); $('formTitle').textContent = '編輯解決方案'; },
    collect: d => { d.steps = solParseSteps($('f_steps').value).steps; return d; },
  });
  function preview() {
    const d = ed.current(), { bad } = solParseSteps($('f_steps').value);
    $('stepsWarn').hidden = !bad.length;
    $('stepsWarn').textContent = bad.length ? '找不到這些產品，存檔時會略過：' + bad.join('、') : '';
    $('articlePreview').innerHTML = `<div class="mock-article">
      <div class="mock-article__crumb">首頁 / 解決方案 / ${escapeHtml(d.name)}</div>
      <h2 class="mock-article__title"><i class="fa-solid ${escapeHtml(d.icon || 'fa-lightbulb')}"></i> ${escapeHtml(d.name) || '(尚未輸入情境名稱)'}</h2>
      <p class="mock-article__lead">${escapeHtml(d.pain)}<br /><strong>${escapeHtml(d.goal)}</strong></p>
      <div class="mock-article__body"><ol>${d.steps.map(s => `<li><strong>${escapeHtml(s.title)}</strong>　${s.products.map(solProductName).map(escapeHtml).join('、')}</li>`).join('')}</ol></div>
    </div>`;
  }
  document.querySelector('form').addEventListener('input', preview);
  preview();
}
