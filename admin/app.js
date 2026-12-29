/* ── 共用資料層(demo 用 localStorage 模擬資料庫)───────────── */
const STORAGE_KEY = 'ux_admin_news_v2';

const PRODUCT_TAGS = ['RAVEN', 'HEIS', 'SRMAS', 'LUCAS', 'Q-Atlas', '資安檢測服務'];

/* 舊資料相容用：以前「導入方案」存的是產品全名，靠這份對回產品（現在改存產品 id，見 createPickField） */
const SOLUTION_PRESETS = [
  { name: 'RAVEN 資安監控維運中心', nameEn: 'RAVEN Managed Security Operations Center', nameJa: 'RAVEN セキュリティ運用監視センター', url: 'raven.html', logo: 'raven', tag: 'RAVEN' },
  { name: 'HEIS 資安意識人因分析系統', nameEn: 'HEIS Human Error Insight System', nameJa: 'HEIS セキュリティ意識ヒューマンエラー分析システム', url: 'heis.html', logo: 'heis', tag: 'HEIS' },
  { name: 'SRMAS 系統資源監控暨告警系統', nameEn: 'SRMAS System Resource Monitoring & Alerting System', nameJa: 'SRMAS システムリソース監視・アラートシステム', url: 'srmas.html', logo: 'srmas', tag: 'SRMAS' },
  { name: 'LUCAS 跡證保存系統', nameEn: 'LUCAS Log Unified Central Analysis System', nameJa: 'LUCAS ログ統合保存システム', url: 'lucas.html', logo: 'lucas', tag: 'LUCAS' },
  { name: 'Q-Atlas 量子韌性密碼資產盤點治理平台', nameEn: 'Q-Atlas Quantum-Resilient Crypto Inventory & Governance', nameJa: 'Q-Atlas 量子耐性暗号資産棚卸・ガバナンスプラットフォーム', url: 'q-atlas.html', logo: null, tag: 'Q-Atlas' },
  { name: '資安檢測服務', nameEn: 'Security Assessment', nameJa: 'セキュリティ診断サービス', url: 'security-assessment.html', logo: null, tag: '資安檢測服務' },
];

const SEED_NEWS = [
  {
    id: 'n1', slug: 'gsoc-2-0-upgrade',
    title: 'uniXecure 攜手主管機關推動公部門 G-SOC 2.0 升級',
    publishAt: '2026-05-12T09:00',
    desc: '強化跨部會威脅情資聯防能力，打造一體化資安韌性，並與行政院資安處協同建置跨部會事件通報機制。',
    cover: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80',
    tags: ['RAVEN', '公部門', 'SOC'],
    domains: ['app', 'soc'],
    body: '隨著跨機關資安威脅日益複雜，單一機關獨立應變已難以因應大規模、跨系統的攻擊行動。uniXecure 攜手主管機關，協同建置跨部會事件通報機制。\n\n本次升級重點如下:\n- 自動化派工與分級應變流程\n  - 依事件嚴重度自動指派處理單位\n  - 支援跨機關協作案件追蹤\n- 定期產出**合規報告**供主管機關查核\n- 詳細架構請參考 [RAVEN 產品介紹](raven.html)\n\n大幅縮短從事件發現到跨機關協處完成的整體時間。',
    seoTitle: '', seoDesc: '', status: 'published',
    createdAt: '2026-05-10T10:00', updatedAt: '2026-05-12T09:00',
  },
  {
    id: 'n2', slug: 'raven-iso27701',
    title: 'RAVEN 監控中心通過 ISO 27701 隱私資訊管理驗證',
    publishAt: '2026-04-28T09:00',
    desc: '成為國內少數同時取得 ISO 27001 與 27701 雙證的資安維運廠商，強化個資保護與安全管理雙軌並行。',
    cover: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80',
    tags: ['RAVEN', '合規認證'],
    domains: ['app', 'soc'],
    body: 'uniXecure 資安監控維運中心正式通過 ISO 27701 隱私資訊管理系統驗證，成為國內少數同時具備 ISO 27001 與 27701 雙證的資安維運廠商。\n\n此次驗證涵蓋客戶個資蒐集、處理、傳輸與刪除全流程，確保監控維運服務在資安防護之外，也符合國際隱私保護標準。',
    seoTitle: '', seoDesc: '', status: 'published',
    createdAt: '2026-04-25T10:00', updatedAt: '2026-04-28T09:00',
  },
  {
    id: 'n3', slug: 'heis-ai-engine-upgrade',
    title: 'HEIS 全面升級 AI 行為意識分析引擎',
    publishAt: '2026-03-15T09:00',
    desc: '以行為訊號量化員工資安意識，識別準確率提升 47%，並支援多語系報表輸出與主管儀表板整合。',
    cover: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80',
    tags: ['HEIS', 'AI', '產品更新'],
    domains: ['mail'],
    body: 'HEIS 資安意識人因分析系統推出全新 AI 行為意識分析引擎，透過量化員工日常行為訊號，識別高風險使用者的準確率較前一版本提升 **47%**。\n\n新版本同步支援:\n- 跨語系情境模擬\n- 主管儀表板整合\n- 自動化週報輸出\n\n協助企業更直觀掌握全員資安意識現況。',
    seoTitle: '', seoDesc: '', status: 'published',
    createdAt: '2026-03-12T10:00', updatedAt: '2026-03-15T09:00',
  },
  {
    id: 'n4', slug: 'srmas-cloud-alert-module',
    title: 'SRMAS 新增雲端資源異常告警模組',
    publishAt: '2026-11-05T09:00',
    desc: '即時偵測雲端主機資源異常波動，結合告警規則引擎，降低誤報並縮短事件應變時間。',
    cover: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80',
    tags: ['SRMAS', '雲端監控'],
    domains: ['soc'],
    body: 'SRMAS 系統資源監控暨告警系統推出雲端資源異常告警模組，可即時偵測雲端主機 CPU、記憶體與網路流量的異常波動。\n\n結合可調校的告警規則引擎，協助維運團隊降低誤報干擾，將人力聚焦在真正需要處理的異常事件上。',
    seoTitle: '', seoDesc: '', status: 'published',
    createdAt: '2026-02-18T10:00', updatedAt: '2026-02-20T09:00',
  },
  {
    id: 'n5', slug: 'lucas-forensic-compat',
    title: 'LUCAS 跡證保存系統通過司法鑑識標準相容測試',
    publishAt: '2025-12-09T09:00',
    desc: '完成第三方鑑識工具相容性驗證，確保跡證保存鏈完整可供法遵佐證。',
    cover: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80',
    tags: ['LUCAS', '法遵鑑識'],
    domains: ['soc'],
    body: 'LUCAS 跡證保存系統完成與主流第三方司法鑑識工具的相容性驗證測試，確保系統輸出的日誌與跡證資料能無縫銜接既有鑑識流程。\n\n此次驗證強化了跡證保存鏈的完整性與可信度，協助企業在面對法規稽核或司法程序時，能提供具公信力的佐證資料。',
    seoTitle: '', seoDesc: '', status: 'published',
    createdAt: '2025-12-05T10:00', updatedAt: '2025-12-09T09:00',
  },
  {
    id: 'n6', slug: 'raven-iso20000-renewal',
    title: 'uniXecure 資安監控維運中心通過 ISO 20000 續驗',
    publishAt: '2025-10-30T09:00',
    desc: '服務管理制度持續優化，維運 SLA 達成率連續三年超過 99.5%。',
    cover: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80',
    tags: ['RAVEN', '合規認證'],
    domains: ['app', 'soc'],
    body: 'uniXecure 資安監控維運中心通過 ISO 20000 資訊服務管理系統續驗，顯示公司服務管理制度持續優化並穩定運作。\n\n過去三年，維運中心的 SLA 達成率皆維持在 99.5% 以上，展現高可用性與服務穩定度。',
    seoTitle: '', seoDesc: '', status: 'published',
    createdAt: '2025-10-28T10:00', updatedAt: '2025-10-30T09:00',
  },
  {
    id: 'n7', slug: 'raven-heis-joint-webinar-preview',
    title: 'RAVEN × HEIS 聯合技術分享會即將登場(排程發布示範)',
    publishAt: '2026-10-20T10:00',
    desc: '這則新聞的發布時間設定在未來，用來示範「排程發布」功能——時間到之前會顯示「已排程」。',
    cover: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80',
    tags: ['RAVEN', 'HEIS', '活動預告'],
    domains: ['app', 'soc', 'mail'],
    body: '這是一則示範用的新聞，發布日期設定在未來時間。\n\n在發布時間到達之前，列表會顯示**已排程**狀態;時間一到，系統會自動視為已發布，不需要手動切換。',
    seoTitle: '', seoDesc: '', status: 'published',
    createdAt: '2026-07-28T10:00', updatedAt: '2026-07-28T10:00',
  },
  {
    id: 'n8', slug: 'lucas-next-version-draft',
    title: 'LUCAS 下一版功能預告',
    publishAt: '2026-09-01T09:00',
    desc: '這是一篇草稿示範——內容還在編輯中，不會出現在官網上，直到按下「發布」為止。',
    cover: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80',
    tags: ['LUCAS', '草稿示範'],
    domains: ['soc'],
    body: '內容尚在撰寫中……',
    seoTitle: '', seoDesc: '', status: 'draft',
    createdAt: '2026-07-29T15:00', updatedAt: '2026-07-29T15:00',
  },
];

function loadNews() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_NEWS));
    return SEED_NEWS.map(withProducts);
  }
  try { return JSON.parse(raw).map(normalizeNews).map(withProducts); } catch (e) { return SEED_NEWS.map(withProducts); }
}

/* 舊資料相容:早期版本有獨立的 prods(產品線)欄位,併入 tags */
function normalizeNews(n) {
  if (!n.prods) return n;
  const { prods, ...rest } = n;
  return { ...rest, tags: sortTags([...prods, ...(n.tags || [])]) };
}

function saveNewsList(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

function getNewsById(id) {
  return loadNews().find(n => n.id === id) || null;
}

function upsertNews(item) {
  const list = loadNews();
  const now = new Date().toISOString();
  item.updatedAt = now;
  addTagsToPool(item.tags);
  if (item.id) {
    const idx = list.findIndex(n => n.id === item.id);
    if (idx > -1) { list[idx] = item; saveNewsList(list); return item; }
  }
  item.id = 'n' + Date.now();
  item.createdAt = now;
  list.unshift(item);
  saveNewsList(list);
  return item;
}

/* 複製一筆內容：標題加「（複製）」，網址代稱、發布時間清空，狀態回草稿；extra 可再清別的欄位 */
function cloneForCopy(src, extra) {
  const c = JSON.parse(JSON.stringify(src));
  ['id', 'createdAt', 'updatedAt', 'trashed', 'trashedAt'].forEach(k => delete c[k]);
  c.title = (src.title || '') + '（複製）';
  c.slug = ''; c.publishAt = ''; c.status = 'draft';
  return Object.assign(c, extra || {});
}

/* 目前時間,格式與 <input type=datetime-local> 的 value 一致(YYYY-MM-DDTHH:MM) */
function nowLocalInputValue() {
  const d = new Date();
  const p = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
}

/* ── 格式化 / 狀態判斷 ─────────────────────────────────── */
function formatDateTime(v) {
  if (!v) return '';
  const [d, t] = v.split('T');
  return d.replaceAll('-', ' / ') + (t ? ' ' + t : '');
}

/* 列表用:日期與時間固定分行顯示,欄位不用跟著最長的那筆撐寬 */
function dateTimeCellHtml(v) {
  if (!v) return '';
  const [d, t] = v.split('T');
  return `${d.replaceAll('-', ' / ')}${t ? `<div class="data-date__time">${t}</div>` : ''}`;
}

function isScheduled(item) {
  if (!item.publishAt) return false;
  return new Date(item.publishAt).getTime() > Date.now();
}

/* 回傳 'draft' | 'scheduled' | 'published' */
function getStatus(item) {
  if (item.status === 'draft') return 'draft';
  if (isScheduled(item)) return 'scheduled';
  return 'published';
}

const STATUS_LABEL = { draft: '草稿', scheduled: '已排程', published: '已發布' };

function slugify(str) {
  return (str || '').toString().trim().toLowerCase()
    .replace(/[^\w一-龥]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/* ── 垃圾桶(軟刪除)────────────────────────────────────
   刪除不會真的從資料裡移除,只標記 trashed;文章還在垃圾桶裡時
   仍會佔用它的 slug(避免還原後撞網址)。永久刪除才會真的清掉,
   清掉之後 slug 就完全釋放,可以重新使用。──────────────── */
function loadActiveNews() { return loadNews().filter(n => !n.trashed); }
function loadTrashedNews() { return loadNews().filter(n => n.trashed); }

function trashNewsById(id) {
  const list = loadNews();
  const idx = list.findIndex(n => n.id === id);
  if (idx === -1) return;
  list[idx].trashed = true;
  list[idx].trashedAt = new Date().toISOString();
  saveNewsList(list);
}

function restoreNewsById(id) {
  const list = loadNews();
  const idx = list.findIndex(n => n.id === id);
  if (idx === -1) return;
  list[idx].trashed = false;
  list[idx].trashedAt = null;
  saveNewsList(list);
}

function purgeNewsById(id) {
  saveNewsList(loadNews().filter(n => n.id !== id));
}

/* 回傳 slug 使用狀態:
   free = 可以使用(不管是全新的,還是曾經被永久刪除過的舊 slug)
   self = 就是這篇文章目前已存的 slug,不算衝突
   live = 被其他「現存」文章使用中
   trash = 被垃圾桶裡的文章佔用中(還沒永久刪除,還原時會需要這個網址)
   兩種衝突都會擋存檔;permanently 刪除過的文章不會留下任何紀錄,可以直接重用。
*/
function checkSlugStatus(slug, excludeId) {
  if (!slug) return { status: 'free' };
  const hit = loadNews().find(n => n.slug === slug);
  if (!hit) return { status: 'free' };
  if (hit.id === excludeId) return { status: 'self' };
  return { status: hit.trashed ? 'trash' : 'live', title: hit.title };
}

/* ── 通用內容資料層工廠(成功案例 / 影音專區共用,新聞中心維持原本寫法不動,
   避免更動已經驗證過的邏輯)。行為與上面新聞中心的資料層一致:load 時自動塞入種子資料、
   軟刪除進垃圾桶、slug 衝突檢查同樣區分 free/self/live/trash。──────────── */
function createContentStore(storageKey, seedData, idPrefix) {
  function load() {
    const raw = localStorage.getItem(storageKey);
    if (!raw) {
      localStorage.setItem(storageKey, JSON.stringify(seedData));
      return seedData.map(withProducts);
    }
    try { return JSON.parse(raw).map(withProducts); } catch (e) { return seedData.map(withProducts); }
  }
  function saveList(list) { localStorage.setItem(storageKey, JSON.stringify(list)); }
  function loadActive() { return load().filter(x => !x.trashed); }
  function loadTrashed() { return load().filter(x => x.trashed); }
  function getById(id) { return load().find(x => x.id === id) || null; }

  function upsert(item) {
    const list = load();
    const now = new Date().toISOString();
    item.updatedAt = now;
    if (item.tags) addTagsToPool(item.tags);
    if (item.id) {
      const idx = list.findIndex(x => x.id === item.id);
      if (idx > -1) { list[idx] = item; saveList(list); return item; }
    }
    item.id = idPrefix + Date.now();
    item.createdAt = now;
    list.unshift(item);
    saveList(list);
    return item;
  }

  function trashById(id) {
    const list = load();
    const idx = list.findIndex(x => x.id === id);
    if (idx === -1) return;
    list[idx].trashed = true;
    list[idx].trashedAt = new Date().toISOString();
    saveList(list);
  }
  function restoreById(id) {
    const list = load();
    const idx = list.findIndex(x => x.id === id);
    if (idx === -1) return;
    list[idx].trashed = false;
    list[idx].trashedAt = null;
    saveList(list);
  }
  function purgeById(id) { saveList(load().filter(x => x.id !== id)); }

  function checkSlugStatus(slug, excludeId) {
    if (!slug) return { status: 'free' };
    const hit = load().find(x => x.slug === slug);
    if (!hit) return { status: 'free' };
    if (hit.id === excludeId) return { status: 'self' };
    return { status: hit.trashed ? 'trash' : 'live', title: hit.title };
  }

  return { load, loadActive, loadTrashed, getById, upsert, trashById, restoreById, purgeById, checkSlugStatus };
}

/* ── 成功案例種子資料 ─────────────────────────────────────
   產業別固定選項,跟官網 cases.html 的篩選下拉選單對齊。 */
const CASE_INDUSTRIES = ['一般製造', '科技製造', '零售/流通', '一般服務', '政府/教育', '醫療', '金融', '資訊服務', '其他產業'];

/* 產業別翻譯字典(翻一次全站共用,不是每篇文章各自翻)。 */
const CASE_INDUSTRIES_I18N = {
  en: {
    '一般製造': 'General Manufacturing', '科技製造': 'Tech Manufacturing', '零售/流通': 'Retail / Distribution',
    '一般服務': 'General Services', '政府/教育': 'Government / Education', '醫療': 'Healthcare',
    '金融': 'Financial Services', '資訊服務': 'IT Services', '其他產業': 'Other Industries',
  },
  ja: {
    '一般製造': '一般製造業', '科技製造': 'テクノロジー製造', '零售/流通': '小売・流通',
    '一般服務': '一般サービス', '政府/教育': '政府・教育', '醫療': '医療',
    '金融': '金融', '資訊服務': 'IT サービス', '其他產業': 'その他業種',
  },
};

/* ── 多語系(新聞中心／成功案例共用同一套邏輯)──────────────────
   支援語言:繁中(基礎/永遠存在) + 英文 + 日文。
   有限選項欄位(標籤、產業別、自家產品名稱)翻一次存成上面這種全站共用字典,不會不一致。
   標籤本身依你的決定不翻譯,維持代碼原文。
   自由文案欄位(標題/摘要/內文/SEO/網址代稱)才需要每篇文章各自翻譯,存在該篇文章的
   translations[lang] 底下,只存「有翻的欄位」,沒填的欄位畫面上自動 fallback 回繁中內容。
   之後要接 AI 自動翻譯,只是把結果寫進 translations[lang],資料結構不用改。──────────── */
const SUPPORTED_LANGS = [
  { code: 'zh', label: '繁中' },
  { code: 'en', label: 'EN' },
  { code: 'ja', label: '日本語' },
];

/* ── 內容語系:每篇內容只屬於一個語系,只出現在那個語系的官網(2026-12-08 決定單選)。
   英文版、日文版要另外新增一篇,所以某些文章可以只有中文、某些語系不出現。
   資料存成 langs:['zh'] 這種只有一個值的陣列,之後要改回複選不用轉資料。
   舊資料沒有這個欄位,一律當作中文。 */
const CONTENT_LANGS = [
  { code: 'zh', label: '中文' },
  { code: 'en', label: '英文' },
  { code: 'ja', label: '日文' },
];
function langsOf(item) { return (item && Array.isArray(item.langs) && item.langs.length) ? item.langs : ['zh']; }
function langLabel(code) { const l = CONTENT_LANGS.find(x => x.code === code); return l ? l.label : code; }
function langChipsHtml(codes, cls) { return codes.map(c => `<span class="${cls}">${escapeHtml(langLabel(c))}</span>`).join(''); }
/* 表單上的語系欄位:一排 radio,單選 */
let langFieldSeq = 0;
function createLangField(root, initial, onChange) {
  let picked = (initial && initial[0]) || 'zh';
  const name = 'lang' + (++langFieldSeq);
  root.innerHTML = `<div class="choice-group">${CONTENT_LANGS.map(l =>
    `<label class="radio-row"><input type="radio" name="${name}" value="${l.code}"${picked === l.code ? ' checked' : ''} /><span>${l.label}</span></label>`).join('')}</div>`;
  root.addEventListener('change', e => {
    const r = e.target.closest('input[type=radio]');
    if (!r) return;
    picked = r.value;
    if (onChange) onChange(get());
  });
  function get() { return [picked]; }
  return { get };
}
const I18N_ORDER = ['zh', 'en', 'ja'];
/* 列表用：這筆資料每個語系的狀態（舊資料沒有 langStatus 就用整筆狀態推） */
function langStatusOf(item) {
  if (item && item.langStatus && Object.keys(item.langStatus).length) return item.langStatus;
  const base = langsOf(item)[0];
  return { [base]: item && item.status === 'draft' ? 'draft' : 'published' };
}
function langStateChipsHtml(item) {
  const st = langStatusOf(item);
  return I18N_ORDER.filter(c => st[c]).map(c =>
    `<span class="tag tag-gray">${escapeHtml(langLabel(c))}<span class="tag-dot ${st[c] === 'published' ? 'success' : 'off'}"></span></span>`).join('');
}
/* 列表左上語系篩選的額外選項：缺英文版、缺日文版 */
function langQuickValues(item) {
  const have = Object.keys(langStatusOf(item));
  const v = langsOf(item).slice();
  ['en', 'ja'].forEach(c => { if (!have.includes(c)) v.push('no-' + c); });
  return v;
}
const LANG_QUICK_OPTIONS = () => CONTENT_LANGS.map(l => ({ value: l.code, label: l.label }))
  .concat([{ value: 'no-en', label: '缺英文版' }, { value: 'no-ja', label: '缺日文版' }]);

/* 存檔前檢查:沒勾任何語系就擋下 */
function langsOk(langs) {
  if (langs && langs.length) return true;
  alert('請至少勾選一個語系，這篇內容才知道要出現在哪裡');
  return false;
}

/* 取得某語言 + 欄位的「有效顯示值」:該語言有填就用該語言的,沒填就 fallback 回繁中基礎內容。
   field 支援 'body.intro' 這種路徑,給巢狀欄位用。 */
function getLocalizedField(item, lang, field) {
  const path = field.split('.');
  const digFrom = root => path.reduce((o, k) => (o == null ? o : o[k]), root);
  if (lang !== 'zh') {
    const v = digFrom(item.translations && item.translations[lang]);
    if (v !== undefined && v !== null && v !== '') return v;
  }
  return digFrom(item);
}

/* 產業別的翻譯顯示值(字典查詢,查不到就照原文顯示) */
function getIndustryLabel(industry, lang) {
  if (!industry || lang === 'zh') return industry || '';
  return (CASE_INDUSTRIES_I18N[lang] && CASE_INDUSTRIES_I18N[lang][industry]) || industry;
}

/* ── 成功案例欄位完成度(只看必要欄位:標題／摘要／內文四段,選填欄位不算)────
   純顯示用,不擋存檔/發布;之後其他模組要套用同樣邏輯,換這份欄位清單就好。 */
const CASE_REQUIRED_FIELDS = [
  { key: 'title', label: '標題' },
  { key: 'desc', label: '摘要' },
  { key: 'body.intro', label: '說明' },
  { key: 'body.need', label: '客戶需求' },
  { key: 'body.solution', label: '解決方案' },
  { key: 'body.value', label: '創造價值' },
];
function getCaseCompletion(item) {
  const items = CASE_REQUIRED_FIELDS.map(f => {
    const v = f.key.split('.').reduce((o, k) => (o == null ? o : o[k]), item);
    return { ...f, done: !!(v && String(v).trim()) };
  });
  return { items, filled: items.filter(i => i.done).length, total: items.length };
}

const SEED_CASES = [
  {
    id: 'c1', slug: 'gov-cross-agency-raven',
    title: '某政府機關導入 RAVEN 強化跨部會聯防監控',
    industry: '政府/教育',
    tags: ['RAVEN', '跨機關聯防'],
    domains: ['app', 'soc'],
    publishAt: '2026-05-20T09:00',
    desc: '透過 24 小時資安監控維運，整合跨部會威脅情資，事件平均應變時間縮短逾 60%。',
    cover: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80',
    body: {
      intro: '面對日益頻繁的跨機關網路攻擊，該政府機關過去仰賴各單位獨立的資安監控機制，事件研判與情資交換缺乏統一窗口，難以在攻擊初期掌握全貌。',
      need: '27 個下屬機關各自建置防護措施，告警規則與通報流程不一致，一旦發生跨機關串連攻擊，資安團隊得耗費大量人力彙整各單位回報資料，往往在釐清全貌時已錯失第一時間應變的黃金時機。',
      solution: 'uniXecure 導入 [RAVEN](raven.html) 風險分析暨視覺化平台，建置跨機關聯防指揮中心，統一彙整各下屬機關的資安事件與威脅情資，並以視覺化儀表板呈現攻擊路徑與影響範圍，讓資安團隊能即時掌握全局。',
      value: '導入後，該機關已完成 27 個下屬機關的連線整合，建立起跨機關威脅情資聯防機制，大幅提升整體資安韌性。',
    },
    solutions: [
      { name: 'RAVEN 資安監控維運中心', url: 'raven.html' },
      { name: 'Claroty OT 資安防護平台', url: '' },
    ],
    /* 多語系示範:EN 全部翻完,JA 只翻了標題／摘要,其餘留空示範 fallback 回繁中內容 */
    translations: {
      en: {
        slug: 'gov-agency-raven-cross-department-defense',
        title: 'Government Agency Strengthens Cross-Department Defense with RAVEN',
        desc: 'Around-the-clock security monitoring consolidates cross-agency threat intel, cutting average incident response time by over 60%.',
        body: {
          intro: 'Facing increasingly frequent cross-agency cyberattacks, this government agency previously relied on each unit’s independent monitoring, with no unified channel for incident triage or intelligence sharing.',
          need: 'Each of the 27 subordinate agencies maintained its own protections with inconsistent alert rules and reporting flows. When a coordinated cross-agency attack occurred, the security team had to manually consolidate reports from every unit, often missing the golden window for first response.',
          solution: 'uniXecure deployed the [RAVEN](raven.html) risk analytics and visualization platform to build a cross-agency defense command center, consolidating security events and threat intelligence across all subordinate agencies with a visual dashboard showing attack paths and impact scope in real time.',
          value: 'After deployment, the agency completed connectivity integration across all 27 subordinate agencies, establishing a cross-agency threat intelligence defense mechanism that significantly strengthened overall security resilience.',
        },
      },
      ja: {
        title: '某政府機関、RAVEN で省庁間連携防御を強化',
        desc: '24 時間体制のセキュリティ監視により省庁間の脅威インテリジェンスを統合し、平均インシデント対応時間を 60% 以上短縮。',
      },
    },
    ctaText: '', ctaUrl: '', seoTitle: '', seoDesc: '', status: 'published',
    createdAt: '2026-05-15T10:00', updatedAt: '2026-05-20T09:00',
  },
  {
    id: 'c2', slug: 'financial-heis-awareness',
    title: '某金融業者以 HEIS 提升員工資安意識',
    industry: '金融',
    tags: ['HEIS'],
    domains: ['mail'],
    publishAt: '2026-04-10T09:00',
    desc: '導入行為分析與模擬釣魚演練，員工資安意識識別準確率大幅提升，降低社交工程風險。',
    cover: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80',
    body: {
      intro: '該金融業者過去員工資安意識訓練多為年度單次課程，缺乏持續性的行為監測，難以掌握實際風險缺口。',
      need: '員工面對社交工程與釣魚郵件的辨識能力參差不齊，且無法量化訓練成效，資安主管難以向管理層說明投資效益。',
      solution: 'uniXecure 導入 [HEIS](heis.html) 資安意識人因分析系統，透過模擬釣魚演練與行為訊號分析量化每位員工的風險等級，並提供主管儀表板追蹤全公司訓練成效。',
      value: '導入後員工資安意識識別準確率大幅提升，模擬演練的誤點擊率明顯下降，有效降低社交工程造成的資安風險。',
    },
    solutions: [{ name: 'HEIS 資安意識人因分析系統', url: 'heis.html' }],
    ctaText: '', ctaUrl: '', seoTitle: '', seoDesc: '', status: 'published',
    createdAt: '2026-04-05T10:00', updatedAt: '2026-04-10T09:00',
  },
  {
    id: 'c3', slug: 'manufacturing-srmas-monitoring',
    title: '某製造業大廠以 SRMAS 監控雲端與地端資源',
    industry: '一般製造',
    tags: ['SRMAS'],
    domains: ['soc'],
    publishAt: '2026-02-25T09:00',
    desc: '整合多雲與地端維運視角，即時告警機制降低系統異常導致的產線中斷風險。',
    cover: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80',
    body: {
      intro: '該製造業大廠橫跨多個雲端平台與地端機房，過去各環境監控系統各自獨立，難以即時掌握整體資源健康狀況。',
      need: '系統異常發生時，維運團隊得分頭查詢不同平台的監控介面，拉長事件應變時間，曾因此造成產線短暫中斷。',
      solution: 'uniXecure 導入 SRMAS 系統資源監控暨告警系統，整合多雲與地端環境的監控視角，建立統一告警規則引擎，即時通知維運團隊異常事件。',
      value: '導入後系統異常平均應變時間明顯縮短，產線因系統問題中斷的次數大幅降低。',
    },
    solutions: [{ name: 'SRMAS 系統資源監控暨告警系統', url: '' }],
    ctaText: '', ctaUrl: '', seoTitle: '', seoDesc: '', status: 'published',
    createdAt: '2026-02-20T10:00', updatedAt: '2026-02-25T09:00',
  },
  {
    id: 'c4', slug: 'financial-lucas-forensic',
    title: '某金融機構以 LUCAS 完善跡證保存鏈',
    industry: '金融',
    tags: ['LUCAS'],
    domains: ['soc'],
    publishAt: '2025-12-15T09:00',
    desc: '建立符合法遵要求的日誌保存架構，協助內部稽核與法律訴訟佐證需求。',
    cover: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80',
    body: {
      intro: '該金融機構因應法規要求，需要建立可長期保存且不可竄改的日誌與跡證保存機制，供稽核與司法程序使用。',
      need: '既有日誌分散在多套系統，保存格式不一致，內部稽核與外部查核時得花大量時間彙整比對，也難以證明保存鏈完整未經竄改。',
      solution: 'uniXecure 導入 LUCAS 跡證保存系統，統一彙整各系統日誌並建立具公信力的保存鏈，完整記錄每一筆資料的存取與異動軌跡。',
      value: '導入後內部稽核作業時間大幅縮短，也讓該機構在面對法律訴訟時能提供具公信力的佐證資料。',
    },
    solutions: [{ name: 'LUCAS 跡證保存系統', url: '' }],
    ctaText: '', ctaUrl: '', seoTitle: '', seoDesc: '', status: 'published',
    createdAt: '2025-12-10T10:00', updatedAt: '2025-12-15T09:00',
  },
  {
    id: 'c5', slug: 'healthcare-raven-monitoring',
    title: '某醫療機構委託 RAVEN 進行全院資安監控',
    industry: '醫療',
    tags: ['RAVEN'],
    domains: ['app', 'soc'],
    publishAt: '2025-10-08T09:00',
    desc: '因應病歷資料保護法規要求，建置全天候資安監控機制並定期產出合規報告。',
    cover: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80',
    body: {
      intro: '該醫療機構持有大量病患個資與病歷資料，資安防護等級須符合主管機關法規要求，但內部缺乏 24 小時監控量能。',
      need: '院內資安人力有限，無法全天候監控各項系統告警，一旦下班時間發生異常事件，往往隔天上班才發現，錯失第一時間應變機會。',
      solution: 'uniXecure 委託 [RAVEN](raven.html) 資安監控維運中心提供全天候監控服務，即時偵測異常事件並依嚴重度分級通報，同時定期產出合規報告供院方留存查核。',
      value: '導入後該機構具備全天候資安監控能力，並順利通過主管機關的法規查核。',
    },
    solutions: [{ name: 'RAVEN 資安監控維運中心', url: 'raven.html' }],
    ctaText: '', ctaUrl: '', seoTitle: '', seoDesc: '', status: 'published',
    createdAt: '2025-10-03T10:00', updatedAt: '2025-10-08T09:00',
  },
  {
    id: 'c6', slug: 'government-heis-training',
    title: '某政府機關以 HEIS 執行全員資安教育訓練',
    industry: '政府/教育',
    tags: ['HEIS'],
    domains: ['mail'],
    publishAt: '2025-08-12T09:00',
    desc: '涵蓋逾千名公務人員的模擬演練與教育訓練，有效提升整體資安意識水準。',
    cover: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80',
    body: {
      intro: '該政府機關每年須依規定辦理全員資安教育訓練，但過去以單次講習為主，難以掌握同仁實際的風險意識水準。',
      need: '逾千名公務人員分屬不同單位與職等，統一辦理實體講習成本高，訓練成效也無法量化，難以向上級機關說明具體改善情形。',
      solution: 'uniXecure 導入 [HEIS](heis.html) 資安意識人因分析系統，以線上模擬釣魚演練搭配情境化教育訓練，並提供主管儀表板彙整全院訓練成效。',
      value: '導入後完成逾千名公務人員的訓練覆蓋，整體資安意識水準明顯提升，也讓機關具備可量化的成效數據供上級查核。',
    },
    solutions: [{ name: 'HEIS 資安意識人因分析系統', url: 'heis.html' }],
    ctaText: '', ctaUrl: '', seoTitle: '', seoDesc: '', status: 'published',
    createdAt: '2025-08-07T10:00', updatedAt: '2025-08-12T09:00',
  },
];

/* ── 極簡 Markdown → HTML(支援粗體、連結、圖片、巢狀列點)── */
/* ── 標籤(新聞 / 成功案例 / 影音專區共用同一套語言)──────────
   還沒有資料庫後端,但共用邏輯先在這裡定案,之後接後端只是換掉存取方式:
   1. PRODUCT_TAGS 是固定的產品代碼,所有模組都能選,順序也一律排最前面(見 sortTags)。
   2. 自訂標籤(非產品代碼)一律寫進同一個 TAG_POOL_KEY,不分模組,新聞中心加的標籤
      成功案例選標籤時馬上看得到,反之亦然。
   3. 「常用標籤」的使用次數統計要橫跨所有模組,不能只看新聞中心自己的資料,
      不然使用者在成功案例常用的標籤在新聞中心編輯頁完全排不到前面,語言就不是真的共用。
      TAG_SOURCES 註冊每個模組的 storage key + 種子資料,之後新增影音專區只要在這裡加一行。 */
const TAG_POOL_KEY = 'ux_admin_tags_v1';

const TAG_SOURCES = [
  { key: STORAGE_KEY, seed: SEED_NEWS },
  { key: 'ux_admin_cases_v1', seed: SEED_CASES },
];

function loadCustomTags() {
  try { return JSON.parse(localStorage.getItem(TAG_POOL_KEY)) || []; } catch (e) { return []; }
}

function addTagsToPool(tags) {
  const set = new Set(loadCustomTags());
  (tags || []).forEach(t => { if (!PRODUCT_TAGS.includes(t)) set.add(t); });
  localStorage.setItem(TAG_POOL_KEY, JSON.stringify([...set]));
}

/* 常用標籤 = 標籤池 + 所有模組(TAG_SOURCES)目前用到的標籤(扣掉產品標籤),依使用次數排序 */
function getCommonTags() {
  const count = new Map();
  TAG_SOURCES.forEach(src => {
    let list = src.seed;
    try { const raw = localStorage.getItem(src.key); if (raw) list = JSON.parse(raw); } catch (e) {}
    (list || []).forEach(item => (item.tags || []).forEach(t => count.set(t, (count.get(t) || 0) + 1)));
  });
  loadCustomTags().forEach(t => { if (!count.has(t)) count.set(t, 0); });
  return [...count.entries()].filter(([t]) => !PRODUCT_TAGS.includes(t)).sort((a, b) => b[1] - a[1]).map(([t]) => t);
}

/* 產品標籤排前面(依 PRODUCT_TAGS 順序),其餘維持原順序 */
function sortTags(tags) {
  const uniq = [...new Set(tags || [])];
  return [...PRODUCT_TAGS.filter(p => uniq.includes(p)), ...uniq.filter(t => !PRODUCT_TAGS.includes(t))];
}

/* 標籤改成由「相關產品」自動帶入（2026-12-11 她定），不再手動輸入 */
function autoTagsFromProducts(ids) {
  return (ids || []).map(id => { const p = productById(id); return p ? p.name : ''; }).filter(Boolean);
}

/* 輸入的標籤若和既有標籤只差大小寫,一律用既有寫法(避免 Raven / RAVEN 變兩個) */
function canonicalTag(raw) {
  const t = (raw || '').trim().replace(/^#+/, '').trim();
  if (!t) return '';
  return [...PRODUCT_TAGS, ...getCommonTags()].find(x => x.toLowerCase() === t.toLowerCase()) || t;
}

/* 列表 / 預覽用:最多顯示 max 個,其餘收成 +N */
function tagChipsHtml(tags, max, cls, emptyHtml = '') {
  const list = sortTags(tags);
  if (!list.length) return emptyHtml;
  const shown = list.slice(0, max).map(t => `<span class="${cls}">${escapeHtml(t)}</span>`).join(' ');
  return shown + (list.length > max ? ` <span class="${cls} tag-more">+${list.length - max}</span>` : '');
}

/* ── 防護領域（前台「最新消息」的篩選維度）──────────────────
   選項來自 ../catalog-data.js 的 domains；頁面沒載入那支檔案時選項會是空的。 */
function getProtectionDomains() { return (window.UX_CATALOG && window.UX_CATALOG.domains) || []; }
function domainLabel(key) { const d = getProtectionDomains().find(x => x.key === key); return d ? d.name : key; }

/* ── 層級規則（跟前台「最新消息」一致）──────────────────────
   上稿只需要選「相關產品」(productIds)，產品類別與防護領域由 ../catalog-data.js 的產品資料帶入。
   item.domains 只存「手動補充」的防護領域，給沒有對應產品的內容用。 */
const TAG_PRODUCT_ID = { RAVEN: 'raven', HEIS: 'heis', SRMAS: 'srmas', LUCAS: 'lucas', 'Q-Atlas': 'qatlas', '資安檢測服務': 'assessment', '資安健診': 'assessment' };
const BRAND_PRODUCT_ID = {
  CHELPIS: 'chelpis', Delinea: 'delinea', illumio: 'illumio', Claroty: 'claroty', Entrust: 'entrust', TrendAI: 'tippingpoint',
  Rapid7: 'rapid7', CelloPoint: 'cellopoint', Invicti: 'invicti', 'Recorded Future': 'recordedfuture', Tufin: 'tufin',
  OPSWAT: 'opswat', eLock: 'elock',
};
function getCatalogProducts() { return (window.UX_CATALOG && window.UX_CATALOG.products) || []; }
function getCatalogCats() { return (window.UX_CATALOG && window.UX_CATALOG.cats) || []; }
function productById(id) { return getCatalogProducts().find(p => p.id === id) || null; }
function productName(id) { const p = productById(id); return p ? p.name : id; }
function productIdOfSolution(name) {
  const preset = SOLUTION_PRESETS.find(p => p.name === name);
  return preset ? TAG_PRODUCT_ID[preset.tag] : BRAND_PRODUCT_ID[name];
}
function derivedDomains(productIds) {
  const set = new Set();
  (productIds || []).forEach(id => { const p = productById(id); if (p) p.dom.forEach(k => set.add(k)); });
  return getProtectionDomains().map(d => d.key).filter(k => set.has(k));
}
/* 實際生效的防護領域 = 產品帶入 + 手動補充 */
function effectiveDomains(item) {
  const set = new Set([...derivedDomains(item.productIds), ...(item.domains || [])]);
  return getProtectionDomains().map(d => d.key).filter(k => set.has(k));
}
/* 舊資料相容:沒有 productIds 的資料，從產品標籤與導入方案推回相關產品，產品標籤不再重複保留在標籤欄 */
function withProducts(item) {
  if (item.productIds || !getCatalogProducts().length) return item;
  const ids = [
    ...(item.tags || []).map(t => TAG_PRODUCT_ID[t]),
    ...(item.solutions || []).map(s => productIdOfSolution(s.name)),
  ].filter(Boolean);
  const productIds = [...new Set(ids)];
  const derived = derivedDomains(productIds);
  const out = { ...item, productIds, domains: (item.domains || []).filter(k => !derived.includes(k)) };
  if (item.tags) out.tags = item.tags.filter(t => !TAG_PRODUCT_ID[t]);
  return out;
}
function productChipsHtml(ids, max, cls, emptyHtml = '') {
  const list = ids || [];
  if (!list.length) return emptyHtml;
  const shown = list.slice(0, max).map(id => `<span class="${cls}">${escapeHtml(productName(id))}</span>`).join(' ');
  return shown + (list.length > max ? ` <span class="${cls} tag-more">+${list.length - max}</span>` : '');
}

/* 編輯頁用:相關產品。設計系統的多選欄位:選好的產品以 tag 排在框內，下拉依產品類別分組打勾，可搜尋；
   下方灰字顯示自動帶入的產品類別 */
function createProductPicker(root, initial, onChange) {
  let selected = (initial || []).filter(id => productById(id));
  root.classList.add('prod-picker');
  root.innerHTML = `
    <div class="tag-field">
      <span class="prod-picker__tags"></span>
      <input type="text" placeholder="搜尋產品或品牌" aria-label="搜尋產品" />
      <i class="fa-solid fa-angle-down"></i>
    </div>
    <div class="dropdown prod-picker__menu"></div>
    <p class="help prod-picker__auto"></p>`;
  const search = root.querySelector('input');
  const menu = root.querySelector('.prod-picker__menu');
  function renderMenu() {
    const kw = search.value.trim().toLowerCase();
    menu.innerHTML = getCatalogCats().map(c => {
      const list = getCatalogProducts().filter(p => p.cat === c.key && (!kw || (p.name + ' ' + p.sub).toLowerCase().includes(kw)));
      if (!list.length) return '';
      return `<div class="dropdown-hint">${escapeHtml(c.name)}</div>` + list.map(p =>
        `<label class="dropdown-option"><input type="checkbox" data-product="${p.id}" ${selected.includes(p.id) ? 'checked' : ''} />${escapeHtml(p.name)}</label>`).join('');
    }).join('') || '<div class="dropdown-hint">找不到符合的產品</div>';
  }
  function render() {
    root.querySelector('.prod-picker__tags').innerHTML = selected.map(id =>
      `<span class="tag tag-gray" data-product-remove="${id}">${escapeHtml(productName(id))} <i class="fa-solid fa-circle-xmark"></i></span>`).join('');
    search.placeholder = selected.length ? '' : '搜尋產品或品牌';
    const cats = getCatalogCats().filter(c => selected.some(id => productById(id).cat === c.key)).map(c => c.name);
    root.querySelector('.prod-picker__auto').textContent = `自動帶入的產品類別：${cats.length ? cats.join('、') : '無（不會出現在產品類別篩選）'}`;
    renderMenu();
  }
  function change() { render(); onChange && onChange(selected); }
  root.addEventListener('change', e => {
    const cb = e.target.closest('[data-product]');
    if (!cb) return;
    const id = cb.dataset.product;
    selected = cb.checked ? [...selected, id] : selected.filter(x => x !== id);
    change();
  });
  root.addEventListener('click', e => {
    const rm = e.target.closest('[data-product-remove]');
    if (rm && (e.target.closest('svg') || e.target.tagName === 'I')) {
      selected = selected.filter(x => x !== rm.dataset.productRemove);
      change();
      return;
    }
    if (e.target.closest('.tag-field')) { root.classList.add('open'); search.focus(); }
  });
  search.addEventListener('focus', () => root.classList.add('open'));
  search.addEventListener('input', () => { root.classList.add('open'); renderMenu(); });
  document.addEventListener('click', e => { if (!root.contains(e.target)) root.classList.remove('open'); });
  render();
  return {
    getProducts: () => selected,
    add(id) { if (productById(id) && !selected.includes(id)) { selected = [...selected, id]; change(); } },
  };
}

/* 列表用:純文字版,最多顯示 max 個,其餘收成 +N */
function domainChipsHtml(keys, max, cls, emptyHtml = '') {
  const list = keys || [];
  if (!list.length) return emptyHtml;
  const shown = list.slice(0, max).map(k => `<span class="${cls}">${escapeHtml(domainLabel(k))}</span>`).join(' ');
  return shown + (list.length > max ? ` <span class="${cls} tag-more">+${list.length - max}</span>` : '');
}

/* 編輯頁用:防護領域。設計系統的 checkbox 群:產品帶入的領域是「鎖定已選」(灰底灰勾、不能點)，其餘可手動補選；
   getDomains 只回傳手動補選的部分 */
function createDomainPicker(root, initial, onChange) {
  let selected = (initial || []).filter(k => getProtectionDomains().some(d => d.key === k));
  let derived = [];
  function render() {
    root.innerHTML = `<div class="choice-group">${getProtectionDomains().map(d => {
      const auto = derived.includes(d.key);
      return `<label class="checkbox-row"${auto ? ' title="由相關產品帶入"' : ''}><input type="checkbox" data-domain="${d.key}" ${auto || selected.includes(d.key) ? 'checked' : ''} ${auto ? 'disabled' : ''} />${escapeHtml(d.name)}</label>`;
    }).join('')}</div>`;
  }
  root.addEventListener('change', e => {
    const cb = e.target.closest('[data-domain]');
    if (!cb) return;
    const k = cb.dataset.domain;
    selected = cb.checked ? [...selected, k] : selected.filter(x => x !== k);
    onChange && onChange(selected);
  });
  render();
  return {
    getDomains: () => getProtectionDomains().map(d => d.key).filter(k => selected.includes(k) && !derived.includes(k)),
    setDerived(keys) { derived = keys || []; render(); },
  };
}

/* 「導入方案」列表欄用:純文字版(不帶 logo),最多顯示 max 個,其餘收成 +N */
/* 自有產品與代理產品的文案欄位：名稱、順序、格式兩邊一致，跟試算表表頭一樣（2026-12-29 Aimi）
   [欄位代號, 標籤, 試算表欄名, 列數, 格式提示]；picks 是產品卡片欄位（createPickField） */
const PRODUCT_COPY_FIELDS = [
  ['hero', 'Hero 一句話價值主張', 'Hero 一句話價值主張', 2, '20～40 字，說清楚解決什麼問題'],
  ['lede', '產品導言', '產品導言', 2, '選填，1～2 句'],
  ['intro', '產品簡介', '產品簡介', 3, '「大標｜一段說明文」，缺一不放'],
  ['pains', '痛點描述', '痛點描述', 4, '2～3 點，一行一點，每點 30～50 字'],
  ['stats', '關鍵數據', '關鍵數據', 4, '一行一組「數字或關鍵字｜說明」，最後一行「來源：…」'],
  ['featuresLead', '核心功能導言', '核心功能導言', 1, '選填，一句'],
  ['features', '核心功能', '核心功能', 6, '3～5 項，一行一項「標題｜說明」'],
  ['diffs', '差異化優勢', '差異化優勢', 4, '2～3 項，一行一項'],
  ['law', '法規合規對應', '法規合規對應', 4, '選填，一行一項「法規名｜條文｜如何滿足」'],
  ['archText', '架構圖說明', '架構圖說明', 2, '選填，有架構圖才顯示'],
  ['scenarios', '產業應用情境', '產業應用情境', 4, '一行一則「產業別｜情境說明」'],
  ['picksText', '相關方案搭配', '相關方案搭配', 2, '選填，下面選的產品會做成卡片，文字放在卡片上方', 'picks'],
  ['links', '外部網址', '外部網址', 3, '一行一個「標題｜網址」'],
  ['seoTitle', 'SEO Title', 'SEO Title', 1, '30 字內，產品名＋主要關鍵字'],
  ['meta', 'Meta Description', 'Meta Description', 3, '70～110 字，痛點＋解法＋行動'],
];
function productCopyFieldsHtml(hints = {}) {
  return PRODUCT_COPY_FIELDS.map(([k, label, , rows, hint, kind]) => `<div class="ff">
      <label>${label}</label>
      <div class="ff-control">${rows > 1 ? `<textarea class="input" id="f_${k}" rows="${rows}"></textarea>` : `<input class="input" type="text" id="f_${k}" />`}<p class="help">${hints[k] || hint}</p>${kind === 'picks' ? '<div id="pickField"></div><textarea id="f_picksDesc" hidden></textarea>' : ''}</div>
    </div>`).join('');
}
/* ── 產品卡片欄位（成功案例「導入方案」、自有與代理產品「相關方案搭配」共用）──────────
   存成 picks: [{ product, item, name, desc }]，陣列順序＝前台卡片順序
   product  產品或品牌的 id；item  旗下產品的 id，選到品牌這層就留空
   name     選的當下的名稱（旗下產品改 id 時還認得）；desc  選填，寫了會取代卡片上原本的說明
   連結、logo、防護領域都由產品資料帶入，不另外存
   desc 要翻譯，所以各語系的說明另存在 picksDesc（{ 'rapid7/insightvm': '說明' } 的 JSON），交給 i18n.js 處理 */
const pickKey = x => x.product + (x.item ? '/' + x.item : '');
function agencyItemsOf(brandId) {
  return typeof loadAgencyItems === 'function' ? loadAgencyItems().filter(x => x.brand === brandId && !x.trashed) : [];
}
function pickProductIds(picks) { return [...new Set((picks || []).map(x => x.product))]; }
function picksDescJson(picks) {
  const o = {};
  (picks || []).forEach(x => { if (x.desc) o[pickKey(x)] = x.desc; });
  return Object.keys(o).length ? JSON.stringify(o) : '';
}
/* 舊資料相容：以前「導入方案」是 [{ name, url }]、「相關產品」另外選，合併成同一份；對不到產品的名稱留在上方文字 */
function withPicks(item) {
  if (item.picks || !getCatalogProducts().length) return item;
  const picks = [], left = [];
  const add = id => { if (!picks.some(x => x.product === id)) picks.push({ product: id, item: '', name: productName(id), desc: '' }); };
  (item.solutions || []).filter(s => s.name).forEach(s => {
    const id = productIdOfSolution(s.name) || (getCatalogProducts().find(p => s.name.toLowerCase().startsWith(p.name.toLowerCase() + ' ')) || {}).id;
    if (id) add(id); else left.push(s.name);
  });
  (item.productIds || []).forEach(add);
  const out = { ...item, picks, picksText: item.picksText || left.join('\n'), productIds: pickProductIds(picks) };
  delete out.solutions;
  return out;
}
/* 送給前台預覽的格式（catalog.js 的 UXC.picks） */
function picksForPreview(picks, text) {
  return { text: text || '', items: (picks || []).map(x => ({ key: pickKey(x), name: x.name, desc: x.desc })) };
}
/* root 放選好的產品清單與加入欄位；descEl 是藏起來的 textarea（各語系說明的 JSON，列進 createI18n 的 fields） */
function createPickField(root, descEl, initial, opts) {
  opts = opts || {};
  let picks = (initial || []).filter(x => productById(x.product)).map(x => ({ ...x }));
  let locked = false, disabled = false, dragging = -1;
  const readDesc = () => { try { return JSON.parse(descEl.value || '{}'); } catch (e) { return {}; } };
  root.classList.add('pick-field');
  root.innerHTML = `
    <div class="pick-list"></div>
    <div class="prod-picker">
      <div class="input"><input type="text" placeholder="搜尋並加入產品" aria-label="搜尋並加入產品" /><i class="fa-solid fa-magnifying-glass"></i></div>
      <div class="dropdown prod-picker__menu"></div>
    </div>`;
  const list = root.querySelector('.pick-list'), box = root.querySelector('.prod-picker');
  const search = box.querySelector('input'), menu = box.querySelector('.prod-picker__menu');
  const changed = () => { if (opts.onChange) opts.onChange(picks); };

  function renderMenu() {
    const kw = search.value.trim().toLowerCase(), self = opts.exclude ? opts.exclude() : '';
    const hit = t => !kw || t.toLowerCase().includes(kw);
    const option = (key, name, isItem) => `<label class="dropdown-option${isItem ? ' is-item' : ''}"><input type="checkbox" data-pick="${escapeHtml(key)}"${picks.some(x => pickKey(x) === key) ? ' checked' : ''} />${escapeHtml(name)}</label>`;
    menu.innerHTML = getCatalogCats().map(c => {
      const rows = getCatalogProducts().filter(p => p.cat === c.key).map(p => {
        const byBrand = hit(p.name + ' ' + p.sub);
        const items = agencyItemsOf(p.id).filter(it => p.id + '/' + it.id !== self && (byBrand || hit(it.name)));
        if (!byBrand && !items.length) return '';
        return (p.id === self.split('/')[0] ? (items.length ? `<div class="dropdown-hint">${escapeHtml(p.name)}</div>` : '') : option(p.id, p.name)) +
          items.map(it => option(p.id + '/' + it.id, it.name, true)).join('');
      }).join('');
      return rows ? `<div class="dropdown-hint">${escapeHtml(c.name)}</div>${rows}` : '';
    }).join('') || '<div class="dropdown-hint">找不到符合的產品</div>';
  }
  function render() {
    const desc = readDesc(), off = locked || disabled;
    list.hidden = !picks.length;
    list.innerHTML = picks.map((x, i) => {
      const brand = x.item ? productName(x.product) + ' ' : '';
      return `<div class="pick-row" data-i="${i}">
        <span class="pick-row__grip"${off ? '' : ' draggable="true" title="拖曳調整順序"'}><i class="fa-solid fa-grip-vertical"></i></span>
        <div class="pick-row__main">
          <div class="pick-row__name">${escapeHtml(x.name.startsWith(brand) ? x.name : brand + x.name)}</div>
          <input class="input input-sm" type="text" data-desc="${i}" value="${escapeHtml(desc[pickKey(x)] || '')}" placeholder="${escapeHtml(locked && x.desc ? x.desc : '說明，選填，留空會用產品原本的說明')}" aria-label="${escapeHtml(x.name)}的說明"${disabled ? ' disabled' : ''} />
        </div>
        <button type="button" class="btn btn-sm btn-secondary btn-icon" data-remove="${i}" title="移除" aria-label="移除${escapeHtml(x.name)}"${off ? ' disabled' : ''}><i class="fa-solid fa-xmark"></i></button>
      </div>`;
    }).join('');
    search.disabled = off;
    box.classList.toggle('i18n-locked', locked);
    if (off) box.classList.remove('open');
    renderMenu();
  }
  list.addEventListener('input', e => {
    const i = e.target.dataset.desc;
    if (i === undefined) return;
    const o = readDesc(), key = pickKey(picks[i]), v = e.target.value.trim();
    if (v) o[key] = v; else delete o[key];
    if (!locked) picks[i].desc = v;
    descEl.value = Object.keys(o).length ? JSON.stringify(o) : '';
    descEl.dispatchEvent(new Event('input'));
    changed();
  });
  list.addEventListener('click', e => {
    const b = e.target.closest('[data-remove]');
    if (b) { picks.splice(Number(b.dataset.remove), 1); render(); changed(); }
  });
  const clearMarks = () => list.querySelectorAll('.drop-before, .drop-after').forEach(r => r.classList.remove('drop-before', 'drop-after'));
  list.addEventListener('dragstart', e => {
    const r = e.target.closest('.pick-row'); if (!r) return;
    dragging = Number(r.dataset.i); r.classList.add('is-dragging');
    e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', ''); e.dataTransfer.setDragImage(r, 12, 12);
  });
  list.addEventListener('dragover', e => {
    const r = e.target.closest('.pick-row'); if (!r || dragging < 0) return;
    e.preventDefault(); clearMarks();
    const q = r.getBoundingClientRect();
    if (Number(r.dataset.i) !== dragging) r.classList.add(e.clientY < q.top + q.height / 2 ? 'drop-before' : 'drop-after');
  });
  list.addEventListener('drop', e => {
    const r = e.target.closest('.pick-row'); if (!r || dragging < 0) return;
    e.preventDefault();
    let to = Number(r.dataset.i) + (r.classList.contains('drop-after') ? 1 : 0);
    const [x] = picks.splice(dragging, 1);
    if (to > dragging) to -= 1;
    picks.splice(to, 0, x); dragging = -1;
    render(); changed();
  });
  list.addEventListener('dragend', () => { dragging = -1; clearMarks(); list.querySelectorAll('.is-dragging').forEach(r => r.classList.remove('is-dragging')); });
  menu.addEventListener('change', e => {
    const key = e.target.dataset.pick; if (!key) return;
    if (e.target.checked) {
      const [product, item] = key.split('/');
      const it = item && agencyItemsOf(product).find(x => x.id === item);
      picks.push({ product, item: item || '', name: it ? it.name : productName(product), desc: readDesc()[key] || '' });
    } else picks = picks.filter(x => pickKey(x) !== key);
    render(); changed();
  });
  search.addEventListener('focus', () => { renderMenu(); box.classList.add('open'); });
  search.addEventListener('input', () => { box.classList.add('open'); renderMenu(); });
  document.addEventListener('click', e => { if (!box.contains(e.target) && box.classList.contains('open')) { box.classList.remove('open'); search.value = ''; } });
  render();
  return {
    get: () => picks.map(x => ({ ...x })),
    /* 目前語系看到的內容：沒翻譯的說明先用中文 */
    local() { const o = readDesc(); return picks.map(x => ({ ...x, desc: o[pickKey(x)] || x.desc })); },
    /* 切到其他語系：只能改說明，產品與順序各語系共用 */
    setLang(isBase) { locked = !isBase; render(); },
    setDisabled(v) { if (v !== disabled) { disabled = v; render(); } },
  };
}

/* 標籤選擇元件:設計系統的多選欄位(已選標籤排在框內、輸入後按 Enter 新增)，下方列出還沒選的常用標籤，點一下加入 */
function createTagPicker(root, initial, onChange) {
  let selected = sortTags(initial);
  root.classList.add('tag-picker');
  root.innerHTML = `
    <div class="tag-field">
      <span class="tag-picker__tags"></span>
      <input type="text" placeholder="輸入後按 Enter 新增" aria-label="新增標籤" />
    </div>
    <div class="tag-picker__suggest"></div>`;
  const input = root.querySelector('input');

  function render() {
    root.querySelector('.tag-picker__tags').innerHTML = selected.map(t =>
      `<span class="tag tag-gray" data-remove="${escapeHtml(t)}">${escapeHtml(t)} <i class="fa-solid fa-circle-xmark"></i></span>`).join('');
    const common = getCommonTags().filter(t => !selected.includes(t)).slice(0, 6);
    root.querySelector('.tag-picker__suggest').innerHTML = common.length
      ? `<span class="tag-picker__label">常用標籤</span>${common.map(t => `<span class="tag tag-gray tag-pick" data-toggle="${escapeHtml(t)}"><i class="fa-solid fa-plus"></i>${escapeHtml(t)}</span>`).join('')}`
      : '';
  }
  function change() { render(); onChange && onChange(selected); }
  function add(raw) {
    const t = canonicalTag(raw);
    if (t && !selected.includes(t)) { selected = sortTags([...selected, t]); change(); }
  }

  root.addEventListener('click', e => {
    const tg = e.target.closest('[data-toggle]');
    const rm = e.target.closest('[data-remove]');
    if (tg) { add(tg.dataset.toggle); return; }
    if (rm && (e.target.closest('svg') || e.target.tagName === 'I')) {
      selected = selected.filter(x => x !== rm.dataset.remove);
      change();
      return;
    }
    if (e.target.closest('.tag-field')) input.focus();
  });
  input.addEventListener('keydown', e => {
    if (e.isComposing || e.keyCode === 229) return;
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      add(input.value); input.value = '';
    } else if (e.key === 'Backspace' && !input.value && selected.length) {
      selected = selected.slice(0, -1); change();
    }
  });
  input.addEventListener('input', e => {
    if (e.isComposing || !/[,，]/.test(input.value)) return;
    input.value.split(/[,，]/).forEach(add);
    input.value = '';
  });
  input.addEventListener('blur', () => { add(input.value); input.value = ''; });

  render();
  return { getTags: () => selected, addTag: add };
}

/* ── 設計系統元件的小工具 ──────────────────────────────── */
/* 狀態:灰底 tag ＋ 尾端色點(已發布綠、已排程黃、草稿灰) */
const STATUS_DOT = { published: 'success', scheduled: 'warning', draft: 'off' };
/* 列表的日期時間:一行顯示 2026/12/03 09:00 */
/* 列表左上的並排按鈕篩選：語系、狀態（可複選，都沒選＝全部）。
   groups：[{ key, label, options:[{value,label}], values(d) → [值] }]；回傳 match(d)。
   元件跟設計系統一樣用 .view-toggle.multi-select，選中的按鈕是 btn-primary（kit.js 負責切換樣式） */
function quickFilterGroups(opts) {
  const o = Object.assign({ langs: true, statuses: ['published', 'draft'], statusOf: d => (d.status === 'draft' ? 'draft' : 'published') }, opts || {});
  const g = [];
  if (o.langs) g.push({ key: 'langs', label: '語系', options: LANG_QUICK_OPTIONS(), values: langQuickValues });
  if (o.statuses) g.push({ key: 'status', label: '狀態', options: o.statuses.map(v => ({ value: v, label: STATUS_LABEL[v] })), values: d => [o.statusOf(d)] });
  return g;
}
function mountQuickFilter(afterEl, groups, onChange) {
  if (!afterEl || !groups.length) return () => true;
  const box = document.createElement('span');
  box.className = 'quick-filters';
  box.innerHTML = groups.map(g => `<span class="view-toggle multi-select" data-qf="${g.key}" role="group" aria-label="${escapeHtml(g.label)}">${g.options.map(o => `<button type="button" class="btn btn-sm btn-secondary" data-view="${escapeHtml(o.value)}" title="${escapeHtml(g.label)}：${escapeHtml(o.label)}">${escapeHtml(o.label)}</button>`).join('')}</span>`).join('');
  afterEl.after(box);
  const picked = key => new Set([...box.querySelectorAll(`[data-qf="${key}"] .btn-primary`)].map(b => b.dataset.view));
  /* kit.js 先切換按鈕樣式，等它做完再重畫列表 */
  /* kit.js 在 document 的捕獲階段處理並擋掉事件，所以這裡也掛在 document 捕獲階段（後掛，所以排在它後面） */
  document.addEventListener('click', e => { if (box.contains(e.target) && e.target.closest('[data-view]')) setTimeout(onChange, 0); }, true);
  return d => groups.every(g => { const sel = picked(g.key); return !sel.size || g.values(d).some(v => sel.has(v)); });
}

function listDate(v) { return v ? v.replace('T', ' ').replaceAll('-', '/') : ''; }
function statusTagHtml(s) { return `<span class="tag tag-gray">${STATUS_LABEL[s]}<span class="tag-dot ${STATUS_DOT[s]}"></span></span>`; }
/* 列表用 S 尺寸灰色 tag，最多顯示 max 個 */
const LIST_TAG = 'tag tag-gray';
const LIST_DASH = '<span class="cell-dash">—</span>';
function cellTags(html) { return `<span class="cell-tags">${html}</span>`; }
function listThumbHtml(src) { if (src && typeof mediaSrc === 'function') src = mediaSrc(src); return src ? `<img class="list-thumb" src="${escapeHtml(src)}" alt="" onerror="this.style.visibility='hidden'" />` : '<span class="list-thumb"></span>'; }

/* 確認框(設計系統的 modal-confirm):破壞性操作標題轉紅、主要按鈕用 Danger。回傳 Promise<boolean> */
function kitConfirm({ title, desc = '', okText = '確定', danger = false }) {
  return new Promise(resolve => {
    const ov = document.createElement('div');
    ov.className = 'overlay open';
    ov.innerHTML = `<div class="modal modal-confirm" role="dialog" aria-modal="true">
      <div class="modal-body"><p class="confirm-title${danger ? ' is-danger' : ''}">${escapeHtml(title)}</p>${desc ? `<p>${escapeHtml(desc)}</p>` : ''}</div>
      <div class="modal-footer"><button type="button" class="btn btn-secondary" data-ans="0">取消</button><button type="button" class="btn ${danger ? 'btn-danger' : 'btn-primary'}" data-ans="1">${escapeHtml(okText)}</button></div>
    </div>`;
    function done(v) { ov.remove(); document.removeEventListener('keydown', onKey); resolve(v); }
    function onKey(e) { if (e.key === 'Escape') done(false); }
    ov.addEventListener('click', e => {
      const b = e.target.closest('[data-ans]');
      if (b) done(b.dataset.ans === '1');
      else if (e.target === ov) done(false);
    });
    document.addEventListener('keydown', onKey);
    document.body.appendChild(ov);
    ov.querySelector('[data-ans="1"]').focus();
  });
}

/* ── 匯出 CSV 備份（各列表共用）：匯出這個列表的全部內容（含草稿、垃圾桶，不受搜尋與篩選影響），一筆一列、一個欄位一欄。
   多個值或各語系內容這類巢狀資料以 JSON 放在同一格；檔頭加 BOM，用 Excel 打開中文才不會變亂碼 */
function toCsv(list) {
  const keys = [...new Set(list.flatMap(d => Object.keys(d)))];
  const cell = v => {
    const s = v == null ? '' : typeof v === 'object' ? JSON.stringify(v) : String(v);
    return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return '\ufeff' + [keys, ...list.map(d => keys.map(k => d[k]))].map(r => r.map(cell).join(',')).join('\r\n');
}
function mountCsvButton(box, name, load, before = null) {
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'btn btn-secondary btn-icon btn-sm'; b.title = '匯出 CSV'; b.setAttribute('aria-label', '匯出 CSV');
  b.innerHTML = '<i class="fa-solid fa-download"></i>';
  b.addEventListener('click', () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([toCsv(load())], { type: 'text/csv;charset=utf-8' }));
    a.download = `unixecure-${name}-${nowLocalInputValue().slice(0, 10)}.csv`; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });
  box.insertBefore(b, before);
}

/* ── 列表頁(共用):設計系統「列表頁」範式 ──────────────────────
   頁籤(內容｜垃圾桶) → 工具列(搜尋框、每頁顯示 chip、共 N 筆｜新增、欄位設定) → 表格 → 分頁。
   表格每個資料欄都有排序與篩選 icon；欄寬加總超過內容區才左右捲動，捲動時名稱欄(含左邊的封面)與操作欄固定。
   columns 每欄:{ key, label, width(px，不給＝彈性欄), locked, hidden(預設隱藏), sticky:'l'|'r',
     cell(item) → html, sort(item) → 排序值, filter:'enum'|'kw', options() → [{value,label}], values(item) → [值], text(item) → 關鍵字比對文字 }
   cfg:{ mount, key, unit, newHref, newLabel, columns, loadActive, loadTrashed, onTrash, onRestore, onPurge, trashDesc } */
const NONE_VALUE = '__none__';
function createAdminList(cfg) {
  const PAGE_SIZES = [10, 20, 50, 100];
  const store = k => `ux_admin_${cfg.key}_${k}`;
  let pageSize = Number(localStorage.getItem(store('pagesize_v2'))) || 10;
  if (!PAGE_SIZES.includes(pageSize)) pageSize = 10;
  let page = 1, tab = 'active', kw = '', sort = null, openMenu = null;
  const filters = {}; /* enum:Set(取消勾選的值)；kw:字串 */
  cfg.columns.forEach(c => { if (c.filter === 'enum') filters[c.key] = new Set(); if (c.filter === 'kw') filters[c.key] = ''; });
  /* 語系、狀態改成工具列左上的並排按鈕，表頭就不再放篩選（避免同一條件兩處可篩） */
  const quickCols = cfg.columns.filter(c => c.quick);
  let quickMatch = () => true;

  let hidden;
  try { hidden = JSON.parse(localStorage.getItem(store('hidden_v2'))); } catch (e) { hidden = null; }
  if (!Array.isArray(hidden)) hidden = cfg.columns.filter(c => c.hidden).map(c => c.key);

  const actionsCol = { key: 'actions', label: '操作', width: tab === 'trash' ? 140 : (cfg.onCopy ? 136 : 112), locked: true, sticky: 'r', isActions: true };
  const trashedCol = { key: 'trashedAt', label: '刪除時間', width: 150, sort: d => d.trashedAt || '', filter: 'kw', text: d => listDate((d.trashedAt || '').slice(0, 16)), cell: d => escapeHtml(listDate((d.trashedAt || '').slice(0, 16))) };
  cfg.columns.forEach(c => { if (c.key === 'trashedAt') Object.assign(trashedCol, c); });

  function visibleCols() {
    if (tab === 'trash') {
      const keep = cfg.columns.filter(c => c.key === 'cover' || c.key === 'title');
      return [...keep, trashedCol, { ...actionsCol, width: 140 }];
    }
    return [...cfg.columns.filter(c => c.locked || !hidden.includes(c.key)), actionsCol];
  }

  const m = cfg.mount;
  m.innerHTML = `
    <div class="page-tabs" role="tablist">
      <button type="button" class="page-tab active" data-tab="active">內容</button>
      <button type="button" class="page-tab" data-tab="trash">垃圾桶</button>
    </div>
    <p class="tab-desc" data-el="trashDesc" hidden>${escapeHtml(cfg.trashDesc || '垃圾桶裡的內容仍佔用原本的網址，確定不要了再永久刪除')}</p>
    <div class="toolbar">
      <div class="toolbar-left">
        <div class="input input-sm toolbar-search"><input type="text" placeholder="關鍵字" aria-label="關鍵字" data-el="kw" /><i class="fa-solid fa-magnifying-glass"></i></div>
        <span class="toolbar-sep"></span>
        <div class="filter-chips">
          <span class="chip setting" data-el="sizeChip"><span data-el="sizeText"></span> <i class="fa-solid fa-sort"></i>
            <div class="chip-menu">${PAGE_SIZES.map(n => `<div data-size="${n}">${n} 筆</div>`).join('')}</div>
          </span>
        </div>
        <span class="count-note" data-el="count"></span>
      </div>
      <div class="toolbar-actions" data-el="actions">
        <a class="btn btn-primary btn-sm" href="${cfg.newHref}"><i class="fa-solid fa-plus"></i>${escapeHtml(cfg.newLabel)}</a>
        <span class="col-config" data-el="colConfig">
          <button type="button" class="btn btn-secondary btn-icon btn-sm" title="編輯顯示欄位" aria-label="編輯顯示欄位" data-el="colBtn"><i class="fa-solid fa-sliders"></i></button>
          <div class="col-menu" data-el="colMenu"></div>
        </span>
      </div>
    </div>
    <div class="table cols-fixed scroll-x at-l at-r" data-el="table"><table><colgroup></colgroup><thead></thead><tbody></tbody></table></div>
    <div class="pagination" data-el="pager"></div>`;
  const $ = n => m.querySelector(`[data-el="${n}"]`);
  const tableWrap = $('table'), table = tableWrap.querySelector('table');
  mountCsvButton($('actions'), cfg.key, () => [...cfg.loadActive(), ...cfg.loadTrashed()], $('colConfig'));
  quickMatch = mountQuickFilter(m.querySelector('.toolbar-search'), quickCols.map(c => ({ key: c.key, label: c.label, options: c.options(), values: c.values })), () => { page = 1; render(); });

  /* ── 表頭與欄寬:換頁籤、改顯示欄位時才重畫(篩選選單裡的輸入框才不會一直失焦) */
  function renderHead() {
    const cols = visibleCols();
    let left = 0, minW = 0;
    table.querySelector('colgroup').innerHTML = cols.map(c => { minW += c.width || 200; return c.width ? `<col style="width:${c.width}px">` : '<col>'; }).join('');
    table.style.minWidth = minW + 'px';
    table.querySelector('thead').innerHTML = `<tr>${cols.map(c => {
      const st = stickyAttr(c, left); if (c.sticky === 'l') left += c.width || 0;
      if (c.isActions) return `<th class="col-actions sticky-r">操作</th>`;
      const icons = (c.sort ? '<i class="fa-solid fa-sort"></i>' : '') + (c.filter ? '<i class="fa-solid fa-filter"></i>' : '');
      return `<th data-key="${c.key}"${st}><span class="th-in"><span class="th-label">${escapeHtml(c.label)}</span>${icons}</span>${c.filter ? `<div class="col-menu">${colMenuHtml(c)}</div>` : ''}</th>`;
    }).join('')}</tr>`;
    syncHeadState();
  }
  function stickyAttr(c, left) {
    if (c.sticky === 'l') return ` class="sticky-l" style="left:${left}px"`;
    if (c.sticky === 'r') return ' class="sticky-r"';
    return '';
  }
  function colMenuHtml(c) {
    if (c.filter === 'kw') return `<div class="hint">關鍵字篩選</div><input class="kw" type="text" placeholder="輸入${escapeHtml(c.label)}關鍵字" value="${escapeHtml(filters[c.key])}" />`;
    const opts = c.options();
    return `<div class="hint">欄位篩選</div>${opts.map(o => `<label><input type="checkbox" data-value="${escapeHtml(o.value)}" ${filters[c.key].has(o.value) ? '' : 'checked'} /><span>${escapeHtml(o.label)}</span></label>`).join('')}`;
  }
  function syncHeadState() {
    table.querySelectorAll('thead th[data-key]').forEach(th => {
      const k = th.dataset.key, f = filters[k];
      th.classList.toggle('filtered', f instanceof Set ? f.size > 0 : !!(f && f.trim()));
      const on = sort && sort.key === k;
      th.classList.toggle('sorted', !!on);
      const icon = th.querySelector('.fa-sort, .fa-sort-up, .fa-sort-down');
      const want = on ? 'fa-sort-' + sort.dir : 'fa-sort';
      if (icon && !icon.classList.contains(want)) {
        const i = document.createElement('i'); i.className = 'fa-solid ' + want; icon.replaceWith(i);
      }
    });
  }

  /* ── 篩選、排序、分頁 */
  function passes(d) {
    if (!quickMatch(d)) return false;
    if (kw) {
      const hay = cfg.columns.filter(c => c.text).map(c => c.text(d)).join(' ').toLowerCase();
      if (!hay.includes(kw)) return false;
    }
    return visibleCols().every(c => {
      const f = filters[c.key];
      if (f instanceof Set) {
        if (!f.size) return true;
        const vals = c.values(d);
        return (vals.length ? vals : [NONE_VALUE]).some(v => !f.has(v));
      }
      if (typeof f === 'string' && f.trim()) return (c.text(d) || '').toLowerCase().includes(f.trim().toLowerCase());
      return true;
    });
  }
  function render() {
    const cols = visibleCols();
    let list = (tab === 'trash' ? cfg.loadTrashed() : cfg.loadActive()).filter(passes);
    if (sort) {
      const c = cols.find(x => x.key === sort.key);
      if (c) list = [...list].sort((a, b) => {
        const x = c.sort(a), y = c.sort(b);
        const r = typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y), 'zh-Hant');
        return sort.dir === 'up' ? r : -r;
      });
    }
    const total = list.length, pages = Math.max(1, Math.ceil(total / pageSize));
    if (page > pages) page = pages;
    const rows = list.slice((page - 1) * pageSize, page * pageSize);
    table.querySelector('tbody').innerHTML = rows.length ? rows.map(d => {
      let left = 0;
      return `<tr>${cols.map(c => {
        const st = stickyAttr(c, left); if (c.sticky === 'l') left += c.width || 0;
        if (c.isActions) return `<td class="col-actions sticky-r"><div class="row-actions">${actionsHtml(d)}</div></td>`;
        return `<td${st}>${c.cell(d)}</td>`;
      }).join('')}</tr>`;
    }).join('') : `<tr><td colspan="${cols.length}" class="empty-state">${tab === 'trash' && !cfg.loadTrashed().length ? '垃圾桶是空的' : `找不到符合的${escapeHtml(cfg.unit)}，試試看清空關鍵字或篩選條件`}</td></tr>`;
    $('count').textContent = `共 ${total} 筆`;
    $('sizeText').textContent = `每頁顯示：${pageSize} 筆`;
    $('sizeChip').querySelectorAll('[data-size]').forEach(o => o.classList.toggle('current', Number(o.dataset.size) === pageSize));
    renderPager(total, pages);
    syncHeadState();
    updateShadow();
  }
  function actionsHtml(d) {
    if (tab === 'trash') return `<span class="row-action action" data-act="restore" data-id="${d.id}">還原</span><span class="row-action danger" data-act="purge" data-id="${d.id}">永久刪除</span>`;
    return `<a class="row-action action" href="${cfg.newHref}?id=${d.id}">編輯</a>${cfg.onCopy ? `<span class="row-action action" data-act="copy" data-id="${d.id}">複製</span>` : ''}<span class="row-action danger" data-act="trash" data-id="${d.id}">刪除</span>`;
  }
  function renderPager(total, pages) {
    const pager = $('pager');
    if (!total) { pager.hidden = true; return; }
    pager.hidden = false;
    const btn = (p, inner, title) => `<button type="button" class="page" data-page="${p}" title="${title}" aria-label="${title}">${inner}</button>`;
    let from = Math.max(1, page - 3), to = Math.min(pages, from + 6); from = Math.max(1, to - 6);
    const nums = []; for (let p = from; p <= to; p++) nums.push(`<button type="button" class="page${p === page ? ' current' : ''}" data-page="${p}">${p}</button>`);
    pager.innerHTML = btn(1, '<i class="fa-solid fa-angles-left"></i>', '首頁') + btn(page - 1, '<i class="fa-solid fa-angle-left"></i>', '上一頁')
      + nums.join('') + btn(page + 1, '<i class="fa-solid fa-angle-right"></i>', '下一頁') + btn(pages, '<i class="fa-solid fa-angles-right"></i>', '末頁')
      + `<span class="jump">跳至 <span class="mini-input"><select aria-label="跳至頁數" data-el="jump">${Array.from({ length: pages }, (_, i) => `<option value="${i + 1}"${i + 1 === page ? ' selected' : ''}>${i + 1}</option>`).join('')}</select><i class="fa-solid fa-angle-down"></i></span> 頁</span>`;
    pager.querySelectorAll('[data-page][title]').forEach(b => {
      const p = Number(b.dataset.page);
      b.disabled = p < 1 || p > pages || p === page;
    });
  }
  function updateShadow() {
    const x = tableWrap.scrollLeft, max = tableWrap.scrollWidth - tableWrap.clientWidth;
    tableWrap.classList.toggle('at-l', x <= 0);
    tableWrap.classList.toggle('at-r', x >= max - 1);
  }

  /* ── 顯示欄位設定 */
  function renderColMenu() {
    $('colMenu').innerHTML = '<div class="hint">顯示欄位設定</div>' + cfg.columns.map(c => c.locked
      ? `<label class="locked"><input type="checkbox" checked disabled /><span>${escapeHtml(c.label)}</span></label>`
      : `<label><input type="checkbox" data-col="${c.key}" ${hidden.includes(c.key) ? '' : 'checked'} /><span>${escapeHtml(c.label)}</span></label>`).join('')
      + '<label class="locked"><input type="checkbox" checked disabled /><span>操作</span></label>';
  }

  /* ── 互動 */
  function closeMenus(except) {
    table.querySelectorAll('th.menu-open').forEach(th => { if (th !== except) th.classList.remove('menu-open'); });
    if (except !== $('colConfig')) $('colConfig').classList.remove('menu-open');
    if (except !== $('sizeChip')) $('sizeChip').classList.remove('open');
  }
  function openColMenu(th) {
    closeMenus(th);
    const open = !th.classList.contains('menu-open');
    th.classList.toggle('menu-open', open);
    if (!open) return;
    /* 選單用固定定位，不被可左右捲動的表格框裁掉 */
    const menu = th.querySelector('.col-menu'), r = th.getBoundingClientRect();
    menu.style.position = 'fixed';
    menu.style.top = (r.bottom + 2) + 'px';
    menu.style.left = Math.min(r.left + 12, window.innerWidth - 216) + 'px';
    const k = menu.querySelector('.kw'); if (k) k.focus();
  }
  table.querySelector('thead').addEventListener('click', e => {
    const th = e.target.closest('th[data-key]');
    if (!th) return;
    if (e.target.closest('.col-menu')) return;
    if (e.target.closest('.fa-sort, .fa-sort-up, .fa-sort-down')) {
      const k = th.dataset.key;
      sort = !sort || sort.key !== k ? { key: k, dir: 'up' } : sort.dir === 'up' ? { key: k, dir: 'down' } : null;
      render();
      return;
    }
    if (e.target.closest('.fa-filter')) { e.stopPropagation(); openColMenu(th); }
  });
  table.querySelector('thead').addEventListener('change', e => {
    const cb = e.target.closest('.col-menu input[type=checkbox]');
    if (!cb) return;
    const set = filters[cb.closest('th').dataset.key];
    cb.checked ? set.delete(cb.dataset.value) : set.add(cb.dataset.value);
    page = 1; render();
  });
  table.querySelector('thead').addEventListener('input', e => {
    const k = e.target.closest('.col-menu .kw');
    if (!k) return;
    filters[k.closest('th').dataset.key] = k.value;
    page = 1; render();
  });
  $('kw').addEventListener('input', e => { kw = e.target.value.trim().toLowerCase(); page = 1; render(); });
  $('sizeChip').addEventListener('click', e => {
    const o = e.target.closest('[data-size]');
    if (o) {
      pageSize = Number(o.dataset.size);
      localStorage.setItem(store('pagesize_v2'), String(pageSize));
      page = 1; $('sizeChip').classList.remove('open'); render();
      return;
    }
    closeMenus($('sizeChip'));
    $('sizeChip').classList.toggle('open');
  });
  $('colBtn').addEventListener('click', e => {
    e.stopPropagation();
    closeMenus($('colConfig'));
    $('colConfig').classList.toggle('menu-open');
  });
  $('colMenu').addEventListener('change', e => {
    const cb = e.target.closest('[data-col]');
    if (!cb) return;
    const k = cb.dataset.col;
    hidden = cb.checked ? hidden.filter(x => x !== k) : [...hidden, k];
    localStorage.setItem(store('hidden_v2'), JSON.stringify(hidden));
    renderHead(); render();
  });
  $('pager').addEventListener('click', e => {
    const b = e.target.closest('[data-page]');
    if (!b || b.disabled) return;
    page = Number(b.dataset.page); render();
  });
  $('pager').addEventListener('change', e => { if (e.target.matches('[data-el="jump"]')) { page = Number(e.target.value); render(); } });
  m.querySelector('.page-tabs').addEventListener('click', e => {
    const t = e.target.closest('[data-tab]');
    if (!t || t.dataset.tab === tab) return;
    tab = t.dataset.tab;
    m.querySelectorAll('.page-tab').forEach(x => x.classList.toggle('active', x === t));
    $('trashDesc').hidden = tab !== 'trash';
    $('actions').hidden = tab === 'trash';
    sort = null; page = 1;
    renderHead(); render();
  });
  tbodyActions();
  function tbodyActions() {
    table.querySelector('tbody').addEventListener('click', async e => {
      const b = e.target.closest('[data-act]');
      if (!b) return;
      const { act, id } = b.dataset;
      const item = [...cfg.loadActive(), ...cfg.loadTrashed()].find(x => x.id === id);
      const name = item ? item.title : '';
      if (act === 'copy' && cfg.onCopy) { const nid = cfg.onCopy(id); if (nid) location.href = `${cfg.newHref}?id=${nid}`; return; }
      if (act === 'trash' && await kitConfirm({ title: `確定要刪除「${name}」嗎？`, desc: '會先移到垃圾桶，之後還可以還原', okText: '刪除', danger: true })) cfg.onTrash(id);
      if (act === 'restore') cfg.onRestore(id);
      if (act === 'purge' && await kitConfirm({ title: `確定要永久刪除「${name}」嗎？`, desc: '永久刪除後無法復原', okText: '永久刪除', danger: true })) cfg.onPurge(id);
      render();
    });
  }
  document.addEventListener('click', e => {
    if (e.target.closest('.col-menu') || e.target.closest('.fa-filter') || e.target.closest('[data-el="sizeChip"]') || e.target.closest('[data-el="colConfig"]')) return;
    closeMenus(null);
  });
  /* 捲動時收起固定定位的篩選選單，免得選單跟表頭分家 */
  document.addEventListener('scroll', e => { if (!(e.target.closest && e.target.closest('.col-menu'))) table.querySelectorAll('th.menu-open').forEach(th => th.classList.remove('menu-open')); }, true);
  tableWrap.addEventListener('scroll', updateShadow);
  window.addEventListener('resize', updateShadow);

  renderColMenu();
  renderHead();
  render();
  return { render };
}

/* 列表通用欄位:每一頁共用的封面、標題、相關產品、防護領域、狀態、日期 */
function commonColumns(opts) {
  const o = Object.assign({ statusOf: getStatus, statusOrder: ['published', 'scheduled', 'draft'], thumb: d => d.cover || '', slugPrefix: '/' }, opts || {});
  return {
    cover: { key: 'cover', label: '封面', width: 64, sticky: 'l', cell: d => listThumbHtml(o.thumb(d)) },
    title: { key: 'title', label: '標題', locked: true, sticky: 'l', sort: d => d.title || '', filter: 'kw', text: d => d.title || '', cell: d => `<span class="cell-title">${escapeHtml(d.title)}</span>` },
    slug: { key: 'slug', label: '網址代稱', width: 180, hidden: true, sort: d => d.slug || '', filter: 'kw', text: d => d.slug || '', cell: d => d.slug ? escapeHtml(o.slugPrefix + d.slug) : LIST_DASH },
    tags: { key: 'tags', label: '標籤', width: 160, hidden: true, sort: d => (d.tags || []).join(','), filter: 'enum',
      options: () => [...getCommonTags().map(v => ({ value: v, label: v })), { value: NONE_VALUE, label: '（未設定）' }], values: d => d.tags || [],
      text: d => (d.tags || []).join(' '), cell: d => cellTags(tagChipsHtml(d.tags, 2, LIST_TAG, LIST_DASH)) },
    products: { key: 'products', label: '相關產品', width: 140, sort: d => (d.productIds || []).map(productName).join(','), filter: 'enum',
      options: () => [...getCatalogProducts().map(p => ({ value: p.id, label: p.name })), { value: NONE_VALUE, label: '（未設定）' }], values: d => d.productIds || [],
      text: d => (d.productIds || []).map(productName).join(' '), cell: d => cellTags(productChipsHtml(d.productIds, 2, LIST_TAG, LIST_DASH)) },
    domains: { key: 'domains', label: '防護領域', width: 130, sort: d => effectiveDomains(d).map(domainLabel).join(','), filter: 'enum',
      options: () => [...getProtectionDomains().map(x => ({ value: x.key, label: x.name })), { value: NONE_VALUE, label: '（未設定）' }], values: d => effectiveDomains(d),
      text: d => effectiveDomains(d).map(domainLabel).join(' '), cell: d => cellTags(domainChipsHtml(effectiveDomains(d), 1, LIST_TAG, LIST_DASH)) },
    langs: { key: 'langs', label: '語系', width: 120, sort: d => langsOf(d).join(','), quick: true,
      options: LANG_QUICK_OPTIONS, values: langQuickValues,
      text: d => langsOf(d).map(langLabel).join(' '), cell: d => cellTags(langStateChipsHtml(d)) },
    status: { key: 'status', label: '狀態', width: 96, sort: d => o.statusOrder.indexOf(o.statusOf(d)), quick: true,
      options: () => o.statusOrder.map(v => ({ value: v, label: STATUS_LABEL[v] })), values: d => [o.statusOf(d)], cell: d => statusTagHtml(o.statusOf(d)) },
    date: { key: 'date', label: '發布時間', width: 140, sort: d => d.publishAt || '', filter: 'kw', text: d => listDate(d.publishAt), cell: d => d.publishAt ? escapeHtml(listDate(d.publishAt)) : LIST_DASH },
  };
}

/* 外框載入後:麵包屑最後一層加上 id，編輯頁才能把「新增」改成「編輯」 */
(function () {
  const last = document.querySelector('.breadcrumb .crumb.last');
  if (last && !document.getElementById('crumbCurrent')) last.id = 'crumbCurrent';
})();

function escapeHtml(s) {
  return (s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function mdInline(text) {
  let t = escapeHtml(text);
  /* 圖片網址可能是媒體庫的路徑，預覽時換成真正的圖 */
  t = t.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_, alt, src) => `<img src="${typeof mediaSrc === 'function' ? escapeHtml(mediaSrc(src.replace(/&amp;/g, '&'))) : src}" alt="${alt}" class="mock-article__img" />`);
  t = t.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
  t = t.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  return t;
}

function mdRenderList(items) {
  let html = '';
  const stack = [];
  items.forEach(({ indent, text }) => {
    if (!stack.length) {
      stack.push(indent);
      html += `<ul><li>${mdInline(text)}`;
    } else {
      const top = stack[stack.length - 1];
      if (indent === top) {
        html += `</li><li>${mdInline(text)}`;
      } else if (indent > top) {
        stack.push(indent);
        html += `<ul><li>${mdInline(text)}`;
      } else {
        while (stack.length && stack[stack.length - 1] > indent) {
          html += '</li></ul>';
          stack.pop();
        }
        if (stack.length && stack[stack.length - 1] === indent) {
          html += `</li><li>${mdInline(text)}`;
        } else {
          stack.push(indent);
          html += `<ul><li>${mdInline(text)}`;
        }
      }
    }
  });
  while (stack.length) { html += '</li></ul>'; stack.pop(); }
  return html;
}

function mdToHtml(md) {
  const lines = (md || '').replace(/\r\n/g, '\n').split('\n');
  let html = '';
  let i = 0;
  let para = [];
  const flushPara = () => {
    if (para.length) { html += `<p>${mdInline(para.join(' '))}</p>`; para = []; }
  };
  while (i < lines.length) {
    const m = lines[i].match(/^(\s*)-\s+(.*)$/);
    if (m) {
      flushPara();
      const items = [];
      while (i < lines.length) {
        const mm = lines[i].match(/^(\s*)-\s+(.*)$/);
        if (!mm) break;
        items.push({ indent: Math.floor(mm[1].length / 2), text: mm[2] });
        i++;
      }
      html += mdRenderList(items);
      continue;
    }
    if (lines[i].trim() === '') { flushPara(); i++; continue; }
    para.push(lines[i].trim());
    i++;
  }
  flushPara();
  return html || '<p style="color:var(--ink-4)">(尚未輸入內文)</p>';
}

/* ── Markdown 工具列:操作 textarea 的小工具 ──────────────── */
function mdInsertAtCursor(textarea, before, after, placeholder) {
  const start = textarea.selectionStart, end = textarea.selectionEnd;
  const val = textarea.value;
  const selected = val.slice(start, end) || placeholder;
  textarea.value = val.slice(0, start) + before + selected + after + val.slice(end);
  const pos = start + before.length + selected.length + after.length;
  textarea.focus();
  textarea.setSelectionRange(pos, pos);
  textarea.dispatchEvent(new Event('input', { bubbles: true }));
}

function mdPrefixLines(textarea, prefixFn) {
  const start = textarea.selectionStart, end = textarea.selectionEnd;
  const val = textarea.value;
  const lineStart = val.lastIndexOf('\n', start - 1) + 1;
  let lineEnd = val.indexOf('\n', end);
  if (lineEnd === -1) lineEnd = val.length;
  const block = val.slice(lineStart, lineEnd);
  const newBlock = block.split('\n').map(prefixFn).join('\n');
  textarea.value = val.slice(0, lineStart) + newBlock + val.slice(lineEnd);
  textarea.focus();
  textarea.setSelectionRange(lineStart, lineStart + newBlock.length);
  textarea.dispatchEvent(new Event('input', { bubbles: true }));
}


/* ── 產品 Logo Sprite(跟官網 site-chrome.js 用同一份 SVG symbol 定義,後台預覽卡片顯示真實產品 logo 用)──
   官網之後若更新 logo 圖案,這裡要手動同步。 */
(function () {
  if (document.getElementById('uxLogoSprite')) return;
  const wrap = document.createElement('div');
  wrap.innerHTML = `<svg id="uxLogoSprite" class="logo-sprite" width="0" height="0" aria-hidden="true" focusable="false" style="position:absolute;width:0;height:0;overflow:hidden">
    <symbol id="lg-raven" viewBox="0 0 1770 500"><g>
    <path fill="#E2231A" d="M397.76,314.89l26.48-45.85c.59-1.03.59-2.29,0-3.31l-26.46-45.86c-1.28-2.21-4.46-2.21-5.74,0l-26.48,45.85c-.59,1.03-.59,2.29,0,3.31l26.46,45.86c1.28,2.21,4.46,2.21,5.74,0Z"></path>
    <path fill="#E2231A" d="M474.75,314.89l26.48-45.85c.59-1.03.59-2.29,0-3.31l-26.46-45.86c-1.28-2.21-4.46-2.21-5.74,0l-26.48,45.85c-.59,1.03-.59,2.29,0,3.31l26.46,45.86c1.28,2.21,4.46,2.21,5.74,0Z"></path>
    <path fill="#E2231A" d="M436.52,382.33l26.48-45.85c.59-1.03.59-2.29,0-3.31l-26.46-45.86c-1.28-2.21-4.46-2.21-5.74,0l-26.48,45.85c-.59,1.03-.59,2.29,0,3.31l26.46,45.86c1.28,2.21,4.46,2.21,5.74,0h0Z"></path>
    <path fill="#E2231A" d="M436.52,247.45l26.48-45.85c.59-1.03.59-2.29,0-3.31l-26.46-45.86c-1.28-2.21-4.46-2.21-5.74,0l-26.48,45.85c-.59,1.03-.59,2.29,0,3.31l26.46,45.86c1.28,2.21,4.46,2.21,5.74,0Z"></path>
    <path fill="currentColor" d="M234.67,156.1c-.07-1.31.67-2.54,1.87-3.09,50.8-23.09,109.56-36.31,172.11-36.31,36.89,0,72.43,4.62,105.82,13.13,1.91.49,3.79-.86,3.92-2.82.09-1.36.18-2.73.25-4.1.07-1.31-.67-2.53-1.86-3.08-50.8-23.1-109.52-36.31-172.08-36.31s-121.32,13.21-172.11,36.3c-1.2.54-1.94,1.78-1.87,3.09,6.61,125.11,74.16,233.32,172.31,293.07,1.02.62,2.31.62,3.33,0,1.76-1.07,3.5-2.16,5.24-3.27s1.94-3.57.41-4.97c-67.76-62.3-112.07-151.56-117.35-251.65h.01Z"></path>
  </g>
  <g>
    <path fill="currentColor" d="M630.49,334.76h-45.73v-169.38h114.64c12.33,0,22.79,1.27,31.38,3.81,8.59,2.55,15.57,6.16,20.95,10.86,5.38,4.68,9.29,10.33,11.71,16.94,2.42,6.62,3.63,14,3.63,22.14,0,7.14-1.01,13.4-3.02,18.74-2.01,5.34-4.73,9.92-8.14,13.74-3.41,3.82-7.37,7.04-11.89,9.67s-9.29,4.82-14.3,6.53l55.47,66.94h-53.5l-51.28-62.37h-49.93v62.37h0ZM720.85,218.88c0-3.29-.43-6.09-1.29-8.38-.86-2.31-2.36-4.18-4.5-5.62s-4.99-2.49-8.57-3.14c-3.57-.66-8.03-.98-13.38-.98h-62.63v36.24h62.63c5.34,0,9.8-.32,13.38-.98,3.58-.66,6.43-1.71,8.57-3.14,2.13-1.44,3.63-3.31,4.5-5.61.86-2.31,1.29-5.09,1.29-8.38h0Z"></path>
    <path fill="currentColor" d="M938.94,302.7h-94.43l-15.9,32.06h-51.04l88.64-169.38h51.04l88.64,169.38h-51.03l-15.91-32.06h-.01ZM860.91,269.66h61.89l-30.82-62.37-31.07,62.37Z"></path>
    <path fill="currentColor" d="M1101.47,334.76h-53.25l-85.68-169.38h51.04l61.64,127.47,61.52-127.47h51.03l-86.29,169.38h-.01Z"></path>
    <path fill="currentColor" d="M1199.37,334.76v-169.38h171.48v36.11h-124.51v27.99h118.1v36.11h-118.1v33.04h126.24v36.13h-173.21Z"></path>
    <path fill="currentColor" d="M1551.47,334.76l-114.28-116.38v116.38h-45.73v-169.38h49.68l114.4,116.86v-116.86h45.49v169.38h-49.56Z"></path>
  </g></symbol>
    <symbol id="lg-heis" viewBox="0 0 1770 500"><g>
    <path fill="currentColor" d="M857.64,334.44v-70.53h-116.2v70.53h-45.67v-169.13h45.67v61.55h116.2v-61.55h45.67v169.13h-45.67Z"></path>
    <path fill="currentColor" d="M968.84,334.44v-169.13h171.23v36.07h-124.33v27.94h117.92v36.07h-117.92v32.99h126.05v36.07h-172.95Z"></path>
    <path fill="currentColor" d="M1198.46,334.44v-169.13h45.67v169.13h-45.67Z"></path>
    <path fill="currentColor" d="M1473.89,214.74c-3.28-1.48-24.47-8.69-31.28-10.37-6.81-1.68-14.21-3.08-22.2-4.22-7.99-1.13-16.19-1.7-24.59-1.7-6.73,0-12.46.2-17.22.59-4.75.39-8.74.9-11.98,1.52-3.24.62-5.8,1.35-7.69,2.17-1.89.82-3.34,1.66-4.35,2.52-1.01.86-1.66,1.72-1.95,2.58s-.44,1.64-.44,2.34c0,2.34,1.26,4.39,3.78,6.15,2.52,1.76,5.97,3.32,10.34,4.69,4.37,1.37,9.46,2.66,15.26,3.87,5.8,1.21,11.96,2.46,18.48,3.75,6.52,1.29,13.24,2.69,20.18,4.22,6.94,1.52,13.66,3.3,20.18,5.33,6.52,2.03,12.68,4.39,18.48,7.09,5.8,2.69,10.89,5.84,15.26,9.43s7.82,7.73,10.34,12.42c2.52,4.69,3.78,10.03,3.78,16.05,0,7.73-1.47,14.37-4.41,19.91-2.94,5.54-6.87,10.23-11.79,14.06-4.92,3.83-10.62,6.89-17.09,9.2-6.47,2.3-13.26,4.08-20.37,5.33-7.1,1.25-14.29,2.07-21.57,2.46-7.27.39-14.19.59-20.75.59-17.15,0-33.02-1.31-47.61-3.92-14.59-2.62-27.47-5.88-38.66-9.78v-38.42c11.52,5.94,24.66,10.58,39.41,13.94,14.76,3.36,30.54,5.04,47.36,5.04,9.92,0,18.01-.49,24.28-1.46s11.16-2.23,14.69-3.75c3.53-1.52,5.93-3.18,7.19-4.98,1.26-1.8,1.89-3.51,1.89-5.15,0-2.58-1.26-4.82-3.78-6.74s-5.97-3.59-10.34-5.04c-4.37-1.44-9.46-2.77-15.26-3.98-5.8-1.21-11.96-2.42-18.48-3.63-6.52-1.21-13.22-2.52-20.12-3.92-6.89-1.41-13.6-3.07-20.12-4.98-6.52-1.91-12.68-4.14-18.48-6.68-5.8-2.54-10.89-5.54-15.26-9.02-4.37-3.48-7.82-7.5-10.34-12.07-2.52-4.57-3.78-9.86-3.78-15.87,0-7.11,1.35-13.24,4.04-18.39,2.69-5.15,6.33-9.55,10.91-13.18,4.58-3.63,9.88-6.58,15.89-8.84,6.01-2.26,12.34-4.02,18.98-5.27,6.64-1.25,13.37-2.11,20.18-2.58,6.81-.47,13.28-.7,19.42-.7,6.73,0,13.64.31,20.75.94,7.1.62,14.1,1.5,21,2.64,6.89,1.13,13.56,2.44,19.99,3.92,6.43,1.48,12.38,3.05,17.85,4.69v37.25Z"></path>
  </g>
  <g>
    <path fill="currentColor" d="M345.84,155.87c-.07-1.31.68-2.55,1.87-3.09,50.92-23.15,109.83-36.4,172.54-36.4,36.98,0,72.62,4.63,106.08,13.17,1.91.49,3.8-.86,3.93-2.83.09-1.37.18-2.74.25-4.11.07-1.31-.67-2.54-1.87-3.08-50.92-23.15-109.79-36.4-172.51-36.4s-121.62,13.24-172.54,36.4c-1.2.54-1.94,1.78-1.88,3.1,6.62,125.42,74.35,233.91,172.74,293.8,1.02.62,2.32.62,3.34,0,1.76-1.08,3.51-2.17,5.25-3.28,1.75-1.11,1.94-3.58.41-4.99-67.93-62.45-112.35-151.94-117.65-252.28Z"></path>
    <path fill="#E2231A" d="M613.08,265.76l-26.54-45.98c-1.28-2.21-4.47-2.22-5.75-.01l-33.06,56.82c-1.29,2.21-4.48,2.2-5.75-.02l-32.62-56.76c-1.28-2.22-4.48-2.22-5.76,0l-26.55,45.95c-.59,1.03-.59,2.29,0,3.32l37.9,65.95h0s1.35,2.34,1.35,2.34l.02.03h0l26.12,45.27c1.28,2.22,4.48,2.22,5.76,0l27.51-47.62-.5-.86,37.86-65.08c.6-1.03.6-2.3,0-3.33Z"></path>
    <path fill="#E2231A" d="M548.21,221.15l18.95-32.81c.59-1.03.59-2.29,0-3.32l-18.95-32.81c-1.28-2.22-4.48-2.22-5.76,0l-18.95,32.81c-.59,1.03-.59,2.29,0,3.32l18.95,32.81c1.28,2.22,4.48,2.22,5.76,0Z"></path>
  </g></symbol>
    <symbol id="lg-srmas" viewBox="0 0 1770 500"><g>
    <path fill="currentColor" d="M233.08,155.87c-.07-1.31.68-2.55,1.87-3.09,50.92-23.15,109.83-36.4,172.54-36.4,36.98,0,72.62,4.63,106.08,13.17,1.91.49,3.8-.86,3.93-2.83.09-1.37.18-2.74.25-4.11.07-1.31-.67-2.54-1.87-3.08-50.92-23.15-109.79-36.4-172.51-36.4s-121.62,13.24-172.54,36.4c-1.2.54-1.94,1.78-1.88,3.1,6.62,125.42,74.35,233.91,172.74,293.8,1.02.62,2.32.62,3.34,0,1.76-1.08,3.51-2.17,5.25-3.28s1.94-3.58.41-4.99c-67.93-62.45-112.35-151.94-117.65-252.28Z"></path>
    <path fill="#E2231A" d="M388.99,301.9l18.95-32.81c.59-1.03.59-2.29,0-3.32l-18.95-32.81c-1.28-2.22-4.48-2.22-5.76,0l-18.95,32.81c-.59,1.03-.59,2.29,0,3.32l18.95,32.81c1.28,2.22,4.48,2.22,5.76,0Z"></path>
    <path fill="#E2231A" d="M481.38,301.9l18.95-32.81c.59-1.03.59-2.29,0-3.32l-18.95-32.81c-1.28-2.22-4.48-2.22-5.76,0l-18.95,32.81c-.59,1.03-.59,2.29,0,3.32l18.95,32.81c1.28,2.22,4.48,2.22,5.76,0Z"></path>
    <path fill="#E2231A" d="M435.18,316.44l26.55-45.96c.59-1.03.59-2.29,0-3.32l-26.53-45.97c-1.28-2.22-4.48-2.22-5.76,0l-26.55,45.96c-.59,1.03-.59,2.29,0,3.32l26.53,45.97c1.28,2.22,4.48,2.22,5.76,0Z"></path>
  </g>
  <g>
    <path fill="currentColor" d="M822.59,334.69h-43.52v-169.13h109.1c11.73,0,21.68,1.27,29.85,3.82,8.17,2.54,14.82,6.15,19.94,10.83,5.12,4.68,8.84,10.32,11.14,16.93,2.31,6.61,3.46,13.97,3.46,22.1,0,7.14-.96,13.38-2.87,18.71-1.92,5.33-4.5,9.91-7.74,13.73-3.25,3.82-7.02,7.04-11.32,9.66-4.3,2.63-8.84,4.8-13.61,6.52l52.79,66.84h-50.91l-48.8-62.29h-47.51v62.29ZM908.57,218.98c0-3.28-.41-6.07-1.23-8.37-.82-2.3-2.25-4.16-4.28-5.6-2.03-1.44-4.75-2.48-8.15-3.14-3.4-.66-7.64-.98-12.73-.98h-59.59v36.19h59.59c5.08,0,9.33-.33,12.73-.98,3.4-.66,6.12-1.7,8.15-3.14,2.03-1.44,3.46-3.3,4.28-5.6.82-2.3,1.23-5.09,1.23-8.37Z"></path>
    <path fill="currentColor" d="M1166.69,334.69v-118.79l-57.48,118.79h-40.12l-57.48-118.79v118.79h-41.81v-169.13h56.8l62.55,128.02,62.55-128.02h56.57v169.13h-41.59Z"></path>
    <path fill="currentColor" d="M1355.95,302.44h-86.41l-14.55,32h-46.7l81.11-169.13h46.7l81.11,169.13h-46.7l-14.55-32ZM1284.54,269.45h56.63l-28.2-62.29-28.43,62.29Z"></path>
    <path fill="currentColor" d="M754.68,214.36c-3.3-1.46-7.65-3.12-13.06-4.97-5.41-1.85-11.54-3.6-18.39-5.26-6.85-1.65-14.29-3.04-22.32-4.16-8.03-1.11-16.28-1.67-24.73-1.67-6.76,0-12.54.19-17.31.57-4.78.4-8.8.89-12.05,1.51-3.26.62-5.84,1.33-7.74,2.14-1.9.81-3.36,1.64-4.38,2.48-1.01.85-1.67,1.7-1.97,2.55s-.44,1.62-.44,2.32c0,2.31,1.27,4.33,3.81,6.06s6,3.28,10.4,4.62c4.4,1.35,9.51,2.62,15.34,3.81,5.83,1.19,12.03,2.43,18.58,3.7,6.55,1.27,13.31,2.66,20.29,4.16,6.98,1.5,13.74,3.25,20.29,5.26,6.55,2,12.74,4.34,18.57,6.99,5.84,2.66,10.95,5.76,15.34,9.31,4.4,3.55,7.86,7.63,10.4,12.25,2.54,4.62,3.8,9.91,3.8,15.84,0,7.63-1.48,14.18-4.44,19.65-2.96,5.48-6.91,10.1-11.86,13.88-4.94,3.78-10.67,6.8-17.18,9.07-6.51,2.27-13.34,4.02-20.48,5.26-7.14,1.23-14.37,2.04-21.68,2.44-7.31.38-14.26.57-20.86.57-17.24,0-33.2-1.29-47.87-3.87-14.67-2.58-27.63-5.8-38.87-9.65v-37.92c11.58,5.85,24.79,10.44,39.63,13.76,14.84,3.31,30.71,4.96,47.62,4.96,9.97,0,18.11-.48,24.41-1.44,6.3-.96,11.22-2.2,14.77-3.69,3.55-1.51,5.96-3.14,7.23-4.92,1.27-1.77,1.91-3.46,1.91-5.08,0-2.55-1.27-4.76-3.81-6.65-2.54-1.88-6-3.54-10.4-4.97-4.4-1.42-9.51-2.73-15.34-3.92-5.84-1.19-12.03-2.39-18.58-3.58-6.55-1.19-13.3-2.49-20.23-3.88-6.94-1.39-13.67-3.02-20.23-4.91-6.55-1.89-12.74-4.09-18.58-6.59-5.83-2.51-10.95-5.48-15.34-8.9s-7.86-7.4-10.4-11.91c-2.54-4.5-3.81-9.72-3.81-15.66,0-7.01,1.35-13.07,4.06-18.15,2.71-5.09,6.36-9.42,10.97-13,4.61-3.58,9.93-6.5,15.98-8.73,6.04-2.23,12.4-3.97,19.08-5.2,6.68-1.23,13.44-2.09,20.29-2.55,6.84-.46,13.35-.69,19.53-.69,6.76,0,13.71.3,20.86.92,7.14.62,14.18,1.49,21.11,2.6,6.93,1.12,13.63,2.42,20.1,3.88,6.47,1.46,12.45,3,17.94,4.62v36.76Z"></path>
    <path fill="currentColor" d="M1586.57,214.36c-3.3-1.46-7.65-3.12-13.06-4.97-5.41-1.85-11.54-3.6-18.39-5.26-6.85-1.65-14.29-3.04-22.32-4.16-8.03-1.11-16.28-1.67-24.73-1.67-6.76,0-12.54.19-17.31.57-4.78.4-8.8.89-12.05,1.51-3.26.62-5.84,1.33-7.74,2.14-1.9.81-3.36,1.64-4.38,2.48-1.01.85-1.67,1.7-1.97,2.55s-.44,1.62-.44,2.32c0,2.31,1.27,4.33,3.81,6.06s6,3.28,10.4,4.62c4.4,1.35,9.51,2.62,15.34,3.81s12.03,2.43,18.58,3.7c6.55,1.27,13.31,2.66,20.29,4.16,6.98,1.5,13.74,3.25,20.29,5.26,6.55,2,12.74,4.34,18.57,6.99,5.84,2.66,10.95,5.76,15.34,9.31,4.4,3.55,7.86,7.63,10.4,12.25,2.54,4.62,3.8,9.91,3.8,15.84,0,7.63-1.48,14.18-4.44,19.65-2.96,5.48-6.91,10.1-11.86,13.88-4.94,3.78-10.67,6.8-17.18,9.07-6.51,2.27-13.34,4.02-20.48,5.26-7.14,1.23-14.37,2.04-21.68,2.44-7.31.38-14.26.57-20.86.57-17.24,0-33.2-1.29-47.87-3.87s-27.63-5.8-38.87-9.65v-37.92c11.58,5.85,24.79,10.44,39.63,13.76,14.84,3.31,30.71,4.96,47.62,4.96,9.97,0,18.11-.48,24.41-1.44,6.3-.96,11.22-2.2,14.77-3.69,3.55-1.51,5.96-3.14,7.23-4.92,1.27-1.77,1.91-3.46,1.91-5.08,0-2.55-1.27-4.76-3.81-6.65-2.54-1.88-6-3.54-10.4-4.97-4.4-1.42-9.51-2.73-15.34-3.92-5.84-1.19-12.03-2.39-18.58-3.58-6.55-1.19-13.3-2.49-20.23-3.88-6.94-1.39-13.67-3.02-20.23-4.91-6.55-1.89-12.74-4.09-18.58-6.59-5.83-2.51-10.48-5.48-14.69-8.9-4.4-3.43-7.86-7.4-10.4-11.91-2.54-4.5-3.81-9.72-3.81-15.66,0-7.01,1.35-13.07,4.06-18.15,2.71-5.09,6.36-9.42,10.97-13,4.61-3.58,9.93-6.5,15.98-8.73,6.04-2.23,12.4-3.97,19.08-5.2,6.68-1.23,13.44-2.09,20.29-2.55,6.84-.46,13.35-.69,19.53-.69,6.76,0,13.71.3,20.86.92,7.14.62,14.18,1.49,21.11,2.6,6.93,1.12,13.63,2.42,20.1,3.88,6.47,1.46,12.45,3,17.94,4.62v36.76Z"></path>
  </g></symbol>
    <symbol id="lg-lucas" viewBox="0 0 1770 500"><g>
    <path fill="currentColor" d="M234.51,156.34c-.07-1.31.67-2.54,1.86-3.08,50.67-23.04,109.28-36.22,171.68-36.22,36.8,0,72.25,4.61,105.55,13.1,1.9.49,3.78-.85,3.91-2.81.09-1.36.18-2.72.25-4.09.07-1.3-.67-2.53-1.86-3.07-50.67-23.04-109.24-36.22-171.65-36.22s-121.01,13.18-171.68,36.21c-1.19.54-1.93,1.77-1.87,3.08,6.59,124.8,73.97,232.74,171.88,292.33,1.02.62,2.31.62,3.33,0,1.75-1.07,3.49-2.16,5.23-3.26,1.74-1.11,1.93-3.56.41-4.96-67.59-62.14-111.79-151.18-117.06-251.02Z"></path>
    <path fill="#E2231A" d="M473.99,314.73l26.42-45.73c.59-1.02.59-2.28,0-3.31l-26.4-45.74c-1.27-2.2-4.45-2.21-5.73,0l-26.42,45.73c-.59,1.02-.59,2.28,0,3.31l26.4,45.74c1.27,2.2,4.45,2.21,5.73,0Z"></path>
    <path fill="#E2231A" d="M426.01,265.68l36.53-63.65c.58-1.02.58-2.27,0-3.29l-26.4-46.05c-1.27-2.22-4.46-2.22-5.74,0l-64.84,112.98c-.58,1.02-.58,2.27,0,3.29l64.79,113.01c1.27,2.22,4.46,2.22,5.74,0l26.43-46.05c.58-1.02.58-2.27,0-3.29l-36.5-63.68c-.58-1.02-.58-2.27,0-3.29Z"></path>
  </g>
  <g>
    <path fill="currentColor" d="M583.72,334.76v-169.38h45.11v132.28h121.95v37.1h-167.05Z"></path>
    <path fill="currentColor" d="M951.47,297.39c-4.01,7.19-10.03,13.47-18.05,18.83-8.01,5.38-18.02,9.61-30.01,12.74-11.99,3.12-26,4.67-42.04,4.67s-30.09-1.55-42.16-4.67c-12.07-3.13-22.11-7.36-30.13-12.74-8.02-5.37-14.03-11.65-18.04-18.83-4.01-7.19-6.01-14.84-6.01-22.98v-107.92h43.63v92.17c0,5.44.69,10.6,2.07,15.45,1.37,4.86,3.97,9.11,7.78,12.74,3.81,3.63,9.16,6.51,16.04,8.64,6.88,2.13,15.82,3.2,26.82,3.2s19.81-1.07,26.65-3.2c6.84-2.14,12.16-5.02,15.98-8.64,3.82-3.64,6.39-7.88,7.72-12.74,1.34-4.85,2.01-10.01,2.01-15.45v-92.17h43.75v107.92c0,8.14-2.01,15.79-6.01,22.98Z"></path>
    <path fill="currentColor" d="M1152.18,325.74c-5.74,1.87-11.67,3.49-17.81,4.86-6.13,1.36-12.6,2.4-19.4,3.1-6.8.71-14.09,1.05-21.87,1.05-16.51,0-31.7-1.75-45.57-5.27-13.87-3.51-25.82-8.8-35.84-15.87-10.03-7.07-17.82-15.9-23.41-26.47-5.58-10.58-8.37-22.94-8.37-37.07s2.79-26.49,8.37-37.08c5.58-10.58,13.38-19.41,23.41-26.47,10.02-7.07,21.97-12.36,35.84-15.87,13.87-3.52,29.07-5.27,45.57-5.27,7.78,0,15.07.34,21.87,1.05,6.8.7,13.26,1.74,19.4,3.1,6.13,1.37,12.06,2.99,17.81,4.86,5.74,1.88,11.44,3.99,17.1,6.33v39.12c-4.48-2.42-9.2-4.82-14.15-7.21-4.95-2.37-10.41-4.53-16.39-6.43-5.97-1.92-12.54-3.48-19.69-4.69-7.16-1.21-15.21-1.82-24.17-1.82-13.76,0-25.17,1.41-34.25,4.22-9.08,2.81-16.33,6.57-21.76,11.25-5.42,4.68-9.24,10.06-11.44,16.11-2.2,6.05-3.3,12.32-3.3,18.8,0,4.29.47,8.53,1.42,12.7.94,4.18,2.52,8.13,4.71,11.84,2.2,3.71,5.07,7.12,8.61,10.25,3.54,3.12,7.94,5.81,13.21,8.08,5.26,2.26,11.42,4.04,18.45,5.33,7.03,1.29,15.15,1.94,24.35,1.94s17.02-.57,24.17-1.7c7.15-1.13,13.72-2.64,19.69-4.51,5.98-1.87,11.44-4,16.39-6.39,4.95-2.37,9.67-4.81,14.15-7.32v39.13c-5.66,2.34-11.36,4.45-17.1,6.32Z"></path>
    <path fill="currentColor" d="M1346.32,302.7h-99.15l-16.7,32.05h-53.58l93.07-169.38h53.58l93.07,169.38h-53.59l-16.7-32.05ZM1264.39,269.67h64.98l-32.36-62.38-32.62,62.38Z"></path>
    <path fill="currentColor" d="M1588.22,215.27c-3.16-1.46-7.32-3.12-12.5-4.97-5.18-1.85-11.05-3.6-17.6-5.26-6.56-1.65-13.68-3.04-21.36-4.16-7.69-1.11-15.58-1.67-23.67-1.67-6.47,0-12,.19-16.57.57-4.57.4-8.42.89-11.53,1.51-3.12.62-5.59,1.33-7.41,2.14s-3.22,1.64-4.19,2.48c-.97.85-1.6,1.7-1.88,2.55s-.42,1.62-.42,2.32c0,2.31,1.22,4.33,3.64,6.06,2.43,1.74,5.74,3.28,9.95,4.62,4.21,1.35,9.1,2.62,14.69,3.81,5.58,1.19,11.51,2.43,17.78,3.7,6.27,1.27,12.74,2.66,19.42,4.16,6.68,1.5,13.15,3.25,19.42,5.26,6.27,2,12.2,4.34,17.78,6.99,5.59,2.66,10.48,5.76,14.69,9.31,4.21,3.55,7.53,7.63,9.96,12.25,2.43,4.62,3.64,9.91,3.64,15.84,0,7.63-1.41,14.18-4.25,19.65-2.84,5.48-6.61,10.1-11.35,13.88-4.73,3.78-10.21,6.8-16.45,9.07-6.23,2.27-12.77,4.02-19.6,5.26-6.84,1.23-13.75,2.04-20.75,2.44-7,.38-13.65.57-19.97.57-16.5,0-31.78-1.29-45.82-3.87-14.04-2.58-26.44-5.8-37.2-9.65v-37.92c11.09,5.85,23.73,10.44,37.93,13.76,14.2,3.31,29.39,4.96,45.58,4.96,9.55,0,17.33-.48,23.36-1.44,6.03-.96,10.74-2.2,14.14-3.69,3.4-1.51,5.71-3.14,6.92-4.92,1.22-1.77,1.82-3.46,1.82-5.08,0-2.55-1.22-4.76-3.64-6.65-2.43-1.88-5.75-3.54-9.95-4.97-4.21-1.42-9.1-2.73-14.69-3.92-5.59-1.19-11.52-2.39-17.78-3.58-6.27-1.19-12.73-2.49-19.36-3.88-6.64-1.39-13.09-3.02-19.36-4.91-6.27-1.89-12.2-4.09-17.78-6.59-5.58-2.51-10.48-5.48-14.69-8.9-4.21-3.43-7.53-7.4-9.95-11.91-2.43-4.5-3.64-9.72-3.64-15.66,0-7.01,1.29-13.07,3.88-18.15,2.59-5.09,6.09-9.42,10.5-13,4.41-3.58,9.5-6.5,15.29-8.73,5.78-2.23,11.87-3.97,18.27-5.2,6.39-1.23,12.87-2.09,19.42-2.55,6.55-.46,12.78-.69,18.69-.69,6.47,0,13.13.3,19.97.92,6.84.62,13.57,1.49,20.21,2.6,6.63,1.12,13.05,2.42,19.23,3.88s11.92,3,17.17,4.62v36.76Z"></path>
  </g></symbol>
  </svg>`;
  document.body.prepend(wrap.firstElementChild);
})();

/* 編輯頁「放大預覽」：右側預覽欄太窄時，用寬抽屜(955)看官網實際寬度的斷行。
   抽屜打開時複製一份目前的預覽內容(拿掉 id，避免跟原本的預覽重複) */
(function () {
  const btn = document.querySelector('[data-preview-expand]');
  const src = document.querySelector('.preview-stages');
  if (!btn || !src) return;
  const ov = document.createElement('div');
  ov.className = 'overlay';
  ov.id = 'previewDrawer';
  ov.style.justifyContent = 'flex-end';
  ov.innerHTML = `<div class="drawer drawer-wide">
    <div class="drawer-header">放大預覽<button type="button" class="close" data-close aria-label="關閉"><i class="fa-solid fa-xmark"></i></button></div>
    <div class="drawer-body"></div>
    <div class="drawer-footer"><button type="button" class="btn btn-secondary" data-close>關閉</button></div>
  </div>`;
  document.body.appendChild(ov);
  btn.setAttribute('data-open', '#previewDrawer');
  btn.addEventListener('click', () => {
    const clone = src.cloneNode(true);
    clone.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
    const body = ov.querySelector('.drawer-body');
    body.innerHTML = '';
    body.appendChild(clone);
  });
})();

/* ───── 即時預覽：直接嵌前台頁面（?preview=1），草稿用 ops 送進去，樣式跟前台完全一樣 ─────
   ops 格式見 ../preview-bridge.js；前台頁以 1280 寬渲染再縮到預覽欄寬度 */
function feSrc(v) { const s = mediaSrc(v); return /^\.\.\//.test(s) ? s.slice(3) : s; }
function framePreview(host, url, opts) {
  opts = opts || {};
  const box = host.closest('.preview-box'); if (box) box.classList.add('preview-box--frame');
  host.innerHTML = '<div class="fe-frame"><iframe name="ux-preview" title="前台預覽" src="' + url + '"></iframe></div>';
  const wrap = host.firstChild, frame = wrap.firstChild;
  if (opts.height) wrap.style.height = opts.height + 'px';
  let ready = false, queued = null;
  function fit() {
    const k = Math.min(1, wrap.clientWidth / 1280);
    frame.style.transform = 'scale(' + k + ')';
    frame.style.height = (wrap.clientHeight / k) + 'px';
  }
  new ResizeObserver(fit).observe(wrap); fit();
  function post(msg) { frame.contentWindow.postMessage(msg, '*'); }
  window.addEventListener('message', e => {
    if (e.source !== frame.contentWindow || !e.data || e.data.type !== 'ux-preview-ready') return;
    ready = true; if (queued) post(queued);
  });
  /* 前台頁重新載入時（發出 ready）會把最後一次草稿再送一次 */
  return { send(ops) { this.post({ type: 'ux-patch', ops }); }, post(m) { queued = m; if (ready) post(m); } };
}
const feDate = s => '<i class="fa-regular fa-calendar"></i>' + (formatDateTime(s) || '尚未設定日期').replace(/-/g, ' / ');
const feTags = tags => sortTags(tags).map(t => `<a class="tag tag--outline" href="#">#${escapeHtml(t)}</a>`).join('');
const feCta = (text, url) => text && url ? `<a class="nav__cta" href="#">${escapeHtml(text)} <i class="fa-solid fa-arrow-right"></i></a>` : '';

/* ───── 內文編輯元件（工具列＋文字框）─────
   所有「複雜內文」都用這一組：新聞內文、成功案例、代理產品簡介、自有產品簡介…
   要改工具列（加按鈕、改樣式）只改這裡，用到的地方都會跟著變。
   用法：把原本的 <textarea id="f_xxx"> 留著，呼叫 mountRichText('f_xxx') 就會在上方補上工具列。
   前台用 ../md-lite.js 的 UXMD.render() 轉成 HTML */
function mountRichText(id, opts) {
  opts = opts || {};
  const ta = typeof id === 'string' ? document.getElementById(id) : id;
  if (!ta || ta.dataset.rich) return null;
  ta.dataset.rich = '1';
  const bar = document.createElement('div');
  bar.className = 'md-toolbar';
  bar.innerHTML = ['bold:粗體', 'link:連結', 'list:列點', 'indent:縮排', 'image:插入圖片'].map(x => { const [k, t] = x.split(':'); return `<button type="button" class="btn btn-sm btn-secondary md-btn" data-md="${k}">${t}</button>`; }).join('');
  ta.parentNode.insertBefore(bar, ta);
  if (!ta.style.minHeight) ta.style.minHeight = (opts.minHeight || 160) + 'px';
  if (!ta.placeholder) ta.placeholder = '空行分段，可用上方工具列插入粗體、連結、列點、圖片';
  const act = {
    bold: () => mdInsertAtCursor(ta, '**', '**', '粗體文字'),
    link: () => { const url = prompt('請輸入連結網址', 'https://'); if (url) mdInsertAtCursor(ta, '[', `](${url})`, '連結文字'); },
    list: () => mdPrefixLines(ta, l => l.trim() === '' ? l : (/^\s*-\s+/.test(l) ? l : '- ' + l.replace(/^\s+/, ''))),
    indent: () => mdPrefixLines(ta, l => l.trim() === '' ? l : '  ' + l),
    image: () => {
      const pos = [ta.selectionStart, ta.selectionEnd];
      openMediaPicker({ title: '插入圖片', onPick: m => { ta.focus(); ta.setSelectionRange(pos[0], pos[1]); mdInsertAtCursor(ta, `\n![${m.alt || ''}](${m.path})\n`, '', ''); } });
    },
  };
  bar.addEventListener('click', e => { const b = e.target.closest('[data-md]'); if (b && !b.disabled) act[b.dataset.md](); });
  return {
    setDisabled(on) { ta.disabled = on; bar.querySelectorAll('button').forEach(b => { b.disabled = on; }); },
  };
}

/* ── 欄位太擠時允許列表左右捲動，名稱欄（連同它左邊的拖曳、順序欄）凍結在左，操作欄凍結在右 ──
   適用 #table.table.cols-fixed 的簡單列表，內容重畫時自動重新套用 */
(function autoScrollTables() {
  function apply(wrap) {
    const table = wrap.querySelector('table'), row = table.querySelector('tbody tr[data-id], tbody tr');
    if (!row || row.children.length < 2) return;
    const cells = [...row.children];
    let nameIdx = cells.findIndex(c => c.querySelector('.cell-title'));
    if (nameIdx < 0) nameIdx = 0;
    const ths = [...table.querySelectorAll('thead th')];
    const widths = ths.map(th => parseFloat(th.style.width) || 0);
    table.style.minWidth = widths.reduce((s, w) => s + (w || 240), 0) + 'px';
    let left = 0;
    for (let i = 0; i <= nameIdx && i < ths.length; i++) {
      const w = widths[i] || 240;
      [ths[i], ...[...table.querySelectorAll('tbody tr')].map(r => r.children[i]).filter(Boolean)].forEach(c => {
        if (c.colSpan > 1) return;
        c.classList.add('sticky-l'); c.style.left = left + 'px';
        if (!widths[i]) c.style.minWidth = '240px';
      });
      left += w;
    }
    wrap.classList.add('scroll-x');
    const sync = () => {
      wrap.classList.toggle('at-l', wrap.scrollLeft <= 0);
      wrap.classList.toggle('at-r', wrap.scrollLeft >= wrap.scrollWidth - wrap.clientWidth - 1);
    };
    if (!wrap._scrollBound) { wrap._scrollBound = true; wrap.addEventListener('scroll', sync); window.addEventListener('resize', sync); }
    sync();
  }
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.table.cols-fixed[id="table"]').forEach(wrap => {
      new MutationObserver(() => apply(wrap)).observe(wrap, { childList: true, subtree: true });
      apply(wrap);
    });
  });
})();
