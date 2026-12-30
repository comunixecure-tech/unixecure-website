/* 產品總覽、產品介紹、解決方案共用的小工具，資料來自 catalog-data.js */
(function () {
  var D = window.UX_CATALOG;
  var CAT = {}, DOM = {}, PROD = {};

  /* 代理品牌與產品：上線前以 Google 試算表的「代理品牌」「代理產品」分頁為準（2026-12-08 決定）。
     列的順序就是官網顯示順序；狀態「已填寫」「比照舊官網」才採用，「下架」會拿掉，其他狀態先沿用 catalog-data.js 的內容。
     試算表沒有的品牌不顯示。讀到的內容先存在瀏覽器，下次開頁直接用，同時抓最新版，有變就重新整理一次。
     正式上線後改讀後台（admin/agency.html、agency-items.html），這段換成後台 API */
  var AG_SHEET = 'https://docs.google.com/spreadsheets/d/10muKVa2PGvPXsEP-07fZ1GzVV4pKK3DIxrxkDrC8xc8/gviz/tq?tqx=out:csv&headers=1&gid=';
  var AG_GID = { brands: 3101, items: 3102, solutions: 1581824273, copy: 2037813989 }, AG_CACHE = 'ux_sheet_agency_v1';
  var OK = ['已填寫', '比照舊官網', '待審核', '完成'];
  function parseCsv(text) {
    var rows = [], row = [], cell = '', q = false;
    for (var i = 0; i < text.length; i++) {
      var c = text[i];
      if (q) { if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; } else if (c === '"') q = false; else cell += c; }
      else if (c === '"') q = true;
      else if (c === ',') { row.push(cell); cell = ''; }
      else if (c === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
      else if (c !== '\r') cell += c;
    }
    if (cell || row.length) { row.push(cell); rows.push(row); }
    return rows;
  }
  function table(rows) {
    var head = (rows[0] || []).map(function (h) { return h.trim(); });
    return rows.slice(1).map(function (r) { var o = {}; head.forEach(function (h, i) { o[h] = (r[i] || '').trim(); }); return o; });
  }
  function lines(v) { return (v || '').split('\n').map(function (x) { return x.trim(); }).filter(Boolean); }
  function mediaImg(v) {
    try { var m = JSON.parse(localStorage.getItem('ux_admin_media_v1') || '[]').filter(function (x) { return x.path === v && x.data; })[0]; if (m) return m.data; } catch (e) {}
    return v;
  }
  var LINK_TYPE = { '官網與文件': 'site', '型錄下載': 'pdf', '影片': 'video', '媒體報導': 'media' };
  function clone(o) { return JSON.parse(JSON.stringify(o || {})); }
  /* 品牌代號行銷可能寫成大小寫不同、帶 ™，或「tippingpoint（TrendAI）」這樣加註別名：第一個當網址用的代號，其餘只用來對應產品 */
  function brandKeys(v) {
    return (v || '').split(/[（()）]/).map(function (x) { return x.replace(/[™®\s]/g, '').toLowerCase(); }).filter(Boolean);
  }
  /* 產品代號可以直接寫產品全名，轉成網址用的代號（Vulcan Attack → vulcan-attack） */
  function slug(v) { return v.split('｜')[0].trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || v.trim(); }
  /* 去掉列點符號、重複空格，PDF 複製過來的部首字（⽅）換回一般字 */
  function tidy(v) { return (v || '').replace(/[\u2F00-\u2FDF]/g, function (c) { return c.normalize('NFKC'); }).replace(/[ \t]{2,}/g, ' ').trim(); }
  function bullets(v) { return lines(tidy(v)).map(function (l) { return l.replace(/^[•・\-]\s*/, ''); }).filter(Boolean); }
  /* 「代理產品」分頁的欄位名稱跟「產品文案」一致（2026-12-29 Aimi），改名前的舊名稱也認得 */
  var COL = { '產品中文名稱': '產品名稱', 'Hero 一句話價值主張': '一句話說明', '痛點描述': '企業需求痛點', '產業應用情境': '效益與應用情境', 'SEO Title': 'SEO 標題', 'Meta Description': 'SEO 描述' };
  function rename(r) { Object.keys(COL).forEach(function (k) { if (!r[k] && r[COL[k]]) r[k] = r[COL[k]]; }); return r; }
  /* 一行一項「標題｜說明」；有編號時，編號下一行沒有編號的字是這一項的說明；【標題】下一行起是說明 */
  function entries(v) {
    var out = [], cur = null;
    lines(tidy(v)).forEach(function (l) {
      var b = /^【(.+?)】(.*)$/.exec(l), n = /^\d+[.、．)](?!\d)\s*/.exec(l), t = l.replace(/^(?:\d+[.、．)](?!\d)|[-•・])\s*/, ''), i = t.indexOf('｜');
      if (b) out.push(cur = { title: b[1].trim(), desc: b[2].trim() });
      else if (i > 0) { out.push({ title: t.slice(0, i).trim(), desc: t.slice(i + 1).trim() }); cur = null; }
      else if (n) out.push(cur = { title: t, desc: '' });
      else if (cur) cur.desc += (cur.desc ? '\n' : '') + t;
      else out.push({ title: '', desc: t });
    });
    /* 只有一句話的項目，短的當標題，長的當說明 */
    out.forEach(function (x) { if (x.title && !x.desc && (x.title.length > 16 || /[，、；。,;]/.test(x.title))) { x.desc = x.title; x.title = ''; } });
    return out;
  }
  /* 「標題｜說明」或「標題：說明」 */
  function pair(l, sep) { var i = l.indexOf(sep); return i < 0 ? { title: l, desc: '' } : { title: l.slice(0, i).trim(), desc: l.slice(i + 1).trim() }; }
  function same(a, b) { var f = function (x) { return (x || '').replace(/[\s。]/g, ''); }; return !!f(a) && f(a) === f(b); }
  function domKeys(v) {
    return (v || '').split(/[、,，\n]+/).map(function (n) { n = n.trim(); return (D.domains.filter(function (d) { return d.name === n; })[0] || {}).key; }).filter(Boolean);
  }
  /* 品牌的防護領域＝旗下產品加總、重複的只算一次；有產品還沒填（或沒有產品）時，連品牌自己那欄一起算 */
  function sumDoms(items, own) {
    var out = [], add = function (k) { if (out.indexOf(k) < 0) out.push(k); };
    items.forEach(function (o) { o.dom.forEach(add); });
    if (!items.length || items.some(function (o) { return !o.dom.length; })) own.forEach(add);
    return out;
  }
  function toItem(it) {
    it = rename(it);
    var o = { id: slug(it['產品代號']), code: tidy(it['產品代號'].split('｜')[0]) };
    o.name = tidy(it['產品中文名稱']).replace(/\s*｜\s*/, ' ') || o.code;
    o.sub = tidy(it['Hero 一句話價值主張']); o.dom = domKeys(it['防護領域']);
    o.en = tidy(it['產品英文全名']); o.seoTitle = tidy(it['SEO Title']); o.seoDesc = tidy(it['Meta Description']);
    o.links = lines(it['外部網址']).map(function (l) { var i = l.lastIndexOf('｜'); return { type: 'link', label: l.slice(0, i).trim(), url: l.slice(i + 1).trim() }; })
      .filter(function (l) { return l.label && /^https?:\/\//i.test(l.url); });
    if (it['產品簡介']) {
      var intro = tidy(it['產品簡介']), first = lines(intro);
      var d = o.detail = { lede: tidy(it['產品導言']), featuresLead: tidy(it['核心功能導言']),
        pains: bullets(it['痛點描述']),
        features: bullets(it['核心功能']).map(function (l) { return pair(l, '｜'); }),
        stats: lines(it['關鍵數據']).filter(function (l) { return !/^來源[：:]/.test(l); }).map(function (l) { return pair(l.replace(/^(?:\d+[.、．)](?!\d)|[-•・])\s*/, ''), '｜'); }),
        statsSrc: (lines(it['關鍵數據']).filter(function (l) { return /^來源[：:]/.test(l); })[0] || '').replace(/^來源[：:]\s*/, ''),
        diff: entries(it['差異化優勢']), law: bullets(it['法規合規對應']).map(function (l) { return l.split('｜').map(function (x) { return x.trim(); }); }),
        uses: /【.+?】|｜/.test(it['產業應用情境'] || '') ? entries(it['產業應用情境']) : bullets(it['產業應用情境']).map(function (l) { return pair(l, '：'); }),
        match: bullets(it['相關方案搭配']).join('\n'), archText: tidy(it['架構圖說明']), storyHtml: '' };
      /* 同一句話貼在好幾欄時只留一次 */
      if (first.length > 1 && same(first[0], d.lede)) intro = first.slice(1).join('\n\n');
      d.intro = intro;
      if (same(d.featuresLead, intro) || same(d.featuresLead, d.lede)) d.featuresLead = '';
    }
    return o;
  }
  function applyAgency(raw) {
    var base = {}; D.products.forEach(function (p) { if (p.cat === 'agency') base[p.id] = p; });
    var langOk = function (r) { return !r['語系'] || r['語系'] === '中'; };
    var all = table(parseCsv(raw.items || '')).filter(function (r) { return r['品牌代號'] && r['產品代號'] && langOk(r) && r['狀態'] !== '下架'; });
    var seen = {}, out = [], used = [];
    table(parseCsv(raw.brands || '')).forEach(function (r) {
      var keys = brandKeys(r['品牌代號']), id = keys[0], st = r['狀態'];
      if (!id || seen[id] || !langOk(r)) return;
      var rows = all.filter(function (it) { return keys.indexOf(brandKeys(it['品牌代號'])[0]) > -1; });
      used = used.concat(rows);
      if (st === '下架') return;
      var ok = OK.indexOf(st) > -1;
      if (!ok && !base[id]) return;
      seen[id] = 1;
      var p = clone(base[id]);
      if (ok) {
        p.id = id; p.cat = 'agency';
        p.name = r['品牌名稱'] || p.name || id;
        if (r['產品／方案']) p.sub = tidy(r['產品／方案']);
        /* 一句話賣點可以寫「主標｜…」「副標｜…」兩行；有副標時，過長的「產品／方案」改用副標 */
        var tag = lines(r['一句話賣點']).map(function (l) { return pair(tidy(l), '｜'); });
        tag.forEach(function (t, i) {
          if (t.title === '副標') { if (p.sub.length > 40) p.sub = t.desc; } else if (!i) p.tag = t.title === '主標' ? t.desc : tidy(r['一句話賣點']);
        });
        if (r['品牌介紹']) p.desc = tidy(r['品牌介紹']);
        if (r['核心能力']) p.caps = bullets(r['核心能力']);
        if (r['防護領域']) p.dom = domKeys(r['防護領域']);
        if (r['Logo']) p.logo = mediaImg(r['Logo']);
        if (r['深色 Logo']) p.logoDark = mediaImg(r['深色 Logo']);
        if (r['相關資源']) p.links = lines(r['相關資源']).map(function (l) {
          var x = l.split('｜'), url = (x[2] || '').trim();
          return url ? { type: LINK_TYPE[(x[0] || '').trim()] || 'site', label: (x[1] || '').trim(), url: url }
            : { type: LINK_TYPE[(x[0] || '').trim()] || 'video', label: (x[1] || '').trim(), url: '', soon: true };
        });
      }
      p.dom = p.dom || []; p.caps = p.caps || []; p.links = p.links || [];
      var live = rows.filter(function (it) { return OK.indexOf(it['狀態']) > -1; });
      if (live.length) { p.items = live.map(toItem); p.dom = sumDoms(p.items, p.dom); }
      out.push(p);
    });
    /* 代理產品分頁有、代理品牌分頁還沒開列的品牌：先用產品那一列的內容補一張品牌卡，沒有 logo 時顯示品牌名稱 */
    var extra = {};
    all.forEach(function (it) {
      if (used.indexOf(it) > -1 || OK.indexOf(it['狀態']) < 0) return;
      var id = brandKeys(it['品牌代號'])[0], o = toItem(it), name = tidy(it['品牌代號']);
      if (!extra[id]) out.push(extra[id] = { id: id, cat: 'agency', name: name, sub: o.name.indexOf(name) === 0 && o.name !== name ? o.name.slice(name.length).trim() : o.sub, tag: o.sub, desc: o.detail ? o.detail.intro : o.sub, dom: [], caps: [], links: [], items: [] });
      extra[id].items.push(o); extra[id].dom = sumDoms(extra[id].items, []);
    });
    if (out.length) D.products = D.products.filter(function (p) { return p.cat !== 'agency'; }).concat(out);
  }
  /* 解決方案：同一份試算表的「解決方案」分頁，一列一個情境，列順序＝官網順序；步驟一行一步「步驟名稱｜產品代號、產品代號」 */
  function applySolutions(csv) {
    var ids = {}; D.products.forEach(function (p) { ids[p.id] = 1; });
    var out = [];
    table(parseCsv(csv || '')).forEach(function (r) {
      if (!r['情境代號'] || !r['情境名稱'] || OK.indexOf(r['狀態']) < 0 || (r['語系'] && r['語系'] !== '中')) return;
      var steps = lines(r['步驟']).map(function (l) {
        var x = l.split('｜'), st = { title: (x[0] || '').trim(), products: (x[1] || '').split(/[、,，\s]+/).map(function (v) { v = v.trim().toLowerCase(); return OLD_ID[v] || v; }).filter(function (v) { return ids[v]; }) };
        return st;
      }).filter(function (st) { return st.title; });
      var o = { id: r['情境代號'].toLowerCase(), name: r['情境名稱'], icon: r['圖示'] || 'fa-lightbulb', pain: r['痛點'], goal: r['目標'], steps: steps };
      if (r['情境說明']) o.desc = r['情境說明'];
      out.push(o);
    });
    if (out.length) D.scenarios = out;
  }
  /* 「產品文案」分頁裡、官網還沒有專屬頁面的代號，自動加進產品清單，頁面用 product-new.html */
  function applyNew(csv) {
    if (!csv) return;
    var domKey = {}; D.domains.forEach(function (d) { domKey[d.name] = d.key; });
    var have = {};
    D.products.forEach(function (p) { have[p.id] = 1; if (p.href) have[p.href.replace(/\.html.*$/, '')] = 1; });
    /* 健診、原始碼檢測已併入資安檢測服務；MOC 另有自己的分頁 */
    ['health', 'source-code', '資安健診', '原始碼檢測', 'moc'].forEach(function (k) { have[k] = 1; });
    table(parseCsv(csv)).forEach(function (r) {
      var id = (r['產品代號'] || '').toLowerCase(), name = lines(r['產品中文名稱']);
      if (!id || have[id] || !name.length || OK.indexOf(r['狀態']) < 0 || (r['語系'] && r['語系'] !== '中')) return;
      have[id] = 1;
      var t = r['類別'] || '';
      var cat = /服務/.test(t) ? 'service' : /第三方/.test(t) ? 'third' : /投資/.test(t) ? 'invest' : /代理/.test(t) ? 'agency' : 'own';
      D.products.push({ id: id, name: name.length > 1 ? name[0] : r['產品代號'], sub: name.length > 1 ? name.slice(1).join(' ') : name[0], cat: cat,
        href: 'product-new.html?id=' + encodeURIComponent(id), logo: 'ds/unixecure-logo-black-trim.png', logoDark: 'ds/unixecure-logo-white-trim.png',
        dom: (r['防護領域'] || '').split(/[、,，\n]+/).map(function (n) { return domKey[n.trim()]; }).filter(Boolean),
        tag: lines(r['Hero 一句話價值主張'])[0] || '', desc: lines(r['Hero 一句話價值主張']).join(''), caps: [], links: [] });
    });
  }
  /* 已有專屬頁面的自研產品與自有服務：卡片副標用試算表的「產品中文名稱」（2026-12-24） */
  var SHEET_ID_OF = { 'raven': 'raven', 'heis': 'heis', 'srmas': 'srmas', 'lucas': 'lucas', 'q-atlas': 'qatlas', 'soc-mssp': 'socmdr', 'xdr-mdr': 'xdrmdr', 'assessment': 'assessment' };
  /* 併入資安檢測服務的舊代號，新聞與解決方案標到舊代號時對到新的 */
  var OLD_ID = { 'health': 'assessment', 'source-code': 'assessment', 'sourcecode': 'assessment', 'pentest': 'assessment' };
  function applyNames(csv) {
    var by = {}; D.products.forEach(function (p) { by[p.id] = p; });
    table(parseCsv(csv || '')).forEach(function (r) {
      var p = by[SHEET_ID_OF[(r['產品代號'] || '').trim().toLowerCase()]];
      if (!p || OK.indexOf(r['狀態']) < 0 || (r['語系'] && r['語系'] !== '中')) return;
      var name = lines(r['產品中文名稱']), squash = function (v) { return v.replace(/\s/g, ''); };
      if (name.length && squash(p.name).indexOf(squash(name[0])) === 0) { if (name.length === 1) p.name = name[0]; name = name.slice(1); }
      p.sub = name.join(' ');
      var hero = lines(r['Hero 一句話價值主張']);
      p.tag = hero[0] || ''; p.desc = hero.join('');
    });
  }
  var agCached = null;
  try {
    agCached = localStorage.getItem(AG_CACHE);
    if (agCached) { var agc = JSON.parse(agCached); applyNew(agc.copy); applyNames(agc.copy); applyAgency(agc); applySolutions(agc.solutions); }
  } catch (e) { /* 讀不到就照原本資料 */ }
  if (window.fetch) {
    var get = function (gid) { return fetch(AG_SHEET + gid).then(function (r) { if (!r.ok) throw r; return r.text(); }); };
    Promise.all([get(AG_GID.brands), get(AG_GID.items), get(AG_GID.solutions), get(AG_GID.copy)]).then(function (t) {
      var next = JSON.stringify({ brands: t[0], items: t[1], solutions: t[2], copy: t[3] });
      if (next === agCached) return;
      localStorage.setItem(AG_CACHE, next);
      /* 資料有變就重新整理一次套用；3 秒內不重複，避免一直重整 */
      if (!window.UX_IS_PREVIEW && !window.UX_NO_RELOAD && Date.now() - (+sessionStorage.getItem('ux_ag_reloaded') || 0) > 3000) { sessionStorage.setItem('ux_ag_reloaded', Date.now()); location.reload(); }
    }).catch(function () { /* 連不到試算表就用上次存的或原本資料 */ });
  }

  /* 暫時隱藏：catalog-data.js 裡標 hidden 的產品不出現在任何列表；要恢復就拿掉該欄位並把導覽加回來（2026-12-24） */
  D.products = D.products.filter(function (p) { return !p.hidden; });
  /* 解決方案這次不上線（2026-12-24）：產品頁不顯示「搭配的解決方案」，要上線時改成 true */
  var SHOW_SOLUTIONS = false;
  D.cats.forEach(function (c, i) { CAT[c.key] = c; c.order = i; });
  D.products.sort(function (a, b) { return CAT[a.cat].order - CAT[b.cat].order; });
  D.domains.forEach(function (d) { DOM[d.key] = d; });
  D.products.forEach(function (p) { PROD[p.id] = p; });

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function tileHtml(p, href, name, sub, doms, full, desc) {
    return '<a class="b-tile pt cat-tag--' + p.cat + '" href="' + esc(href) + '">' +
      (full ? '<span class="pt__cat">' + esc(CAT[p.cat].name) + '</span>' : '') +
      '<span class="b-tile__logo-slot">' + UXC.logoImgs(p) + '</span>' +
      '<span class="pt__name">' + esc(name) + '</span>' + (desc ? '<span class="pt__desc">' + esc(desc) + '</span>' : '<span class="pt__sub">' + esc(sub) + '</span>') +
      (full && !desc ? '<span class="pt__doms">' + doms + '</span>' : '') + '</a>';
  }
  /* 產品跟品牌同名時改放產品說明，避免重複。卡片裡有好幾個連結，外層改用 div，品牌名稱的連結鋪滿整張卡片 */
  function brandTile(p, hits) {
    var max = hits.length > 5 ? 4 : 5;
    return '<div class="b-tile pt pt--items cat-tag--' + p.cat + '"><span class="pt__cat">' + esc(CAT[p.cat].name) + '</span>' +
      '<span class="b-tile__logo-slot">' + UXC.logoImgs(p) + '</span>' +
      '<a class="pt__name" href="' + esc(UXC.href(p)) + '">' + esc(p.name) + '</a><ul class="pt__items">' +
      hits.slice(0, max).map(function (n) { return '<li><a href="' + esc(n.t.href) + '">' + esc(squash(n.key) === squash(p.name) && n.t.sub || n.key) + '</a></li>'; }).join('') +
      (hits.length > max ? '<li><a href="' + esc(UXC.href(p)) + '">+' + (hits.length - max) + '</a></li>' : '') + '</ul>' +
      '<span class="pt__doms">' + target(p).doms + '</span></div>';
  }
  function target(p) { return { p: p, href: UXC.href(p), name: p.name, sub: p.sub, doms: p.dom.map(function (k) { return esc(DOM[k].name); }).join('、') }; }
  function squash(v) { return String(v || '').normalize('NFKC').toLowerCase().replace(/tm$|[™®\s\/+\-_.]/g, ''); }
  /* 去掉中文名或公司名的寫法：台眾 UPAS → UPAS */
  function shortBrand(n) { return n.replace(/^(?:[\u4e00-\u9fff]+|AIFT|Trend Micro)\s+/, ''); }
  var ALIAS = { soc: 'socmdr', mssp: 'socmdr', socmssp: 'socmdr', xdr: 'xdrmdr', mdr: 'xdrmdr', xdrmdr: 'xdrmdr',
    '資安檢測': 'assessment', '資安健檢': 'assessment', '資安健診': 'assessment', '弱點掃描': 'assessment', '滲透測試': 'assessment', '原始碼檢測': 'assessment',
    '趨勢科技': 'tippingpoint', trendmicro: 'tippingpoint', trendai: 'tippingpoint' };
  /* 代理品牌旗下的產品：full 是含品牌名的寫法，key 是單獨寫產品名 */
  function itemTargets(p) {
    return p.cat !== 'agency' || (p.items || []).length < 2 ? [] : allTargets(p);
  }
  function allTargets(p) {
    return (p.cat === 'agency' && p.items || []).map(function (o) {
      var c = o.code || o.name, n = c.indexOf(p.name + ' ') === 0 ? c.slice(p.name.length + 1) : c, w = n.split(' ')[0];
      var key = /^Insight/.test(w) ? w : n;
      /* 產品名稱拿掉開頭的英文代號，剩下的就是說明 */
      var at = o.name.indexOf(key), rest = at < 0 ? '' : o.name.slice(at + key.length).trim();
      return { id: o.id, dom: o.dom || [], key: key, full: c.indexOf(p.name + ' ') === 0 ? p.name + ' ' + key : c,
        t: { p: p, href: 'product.html?id=' + encodeURIComponent(p.id) + '&item=' + encodeURIComponent(o.id), name: key, sub: rest || o.sub || '', doms: '' } };
    });
  }
  /* 文字裡可以認得的名稱，長的排前面；太一般的產品名（exactOnly）只在單獨填寫時才認 */
  function pickNames(selfId) {
    var out = [];
    D.products.forEach(function (p) {
      if (p.id !== selfId) {
        var t = target(p), short = shortBrand(p.name);
        out.push({ key: p.name, t: t });
        if (short !== p.name) out.push({ key: short, t: t });
      }
      itemTargets(p).forEach(function (n) {
        out.push({ key: n.key, t: n.t, exactOnly: !/^[A-Z][A-Za-z ]{5,}$/.test(n.key) });
        if (n.full !== n.key) out.push({ key: n.full, t: n.t });
      });
    });
    return out.sort(function (a, b) { return b.key.length - a.key.length; });
  }

  window.UXC = {
    toItem: toItem,
    data: D, CAT: CAT, DOM: DOM, PROD: PROD, esc: esc,
    href: function (p) { return p.href || ('product.html?id=' + encodeURIComponent(p.id)); },
    logoImgs: function (p) {
      if (!p.logo) return '<span class="logo-text">' + esc(p.name) + '</span>';
      var alt = ' alt="' + esc(p.name) + '" loading="lazy"';
      return p.logoDark
        ? '<img class="logo-l" src="' + esc(p.logo) + '"' + alt + ' /><img class="logo-d" src="' + esc(p.logoDark) + '"' + alt + ' />'
        : '<img class="logo-auto" src="' + esc(p.logo) + '"' + alt + ' />';
    },
    logo: function (p) { return '<div class="logo-plate">' + UXC.logoImgs(p) + '</div>'; },
    catTag: function (p) { return '<span class="cat-tag cat-tag--' + p.cat + '">' + esc(CAT[p.cat].name) + '</span>'; },
    // compact：解決方案步驟用，名稱下面改放產品說明，讓人看得懂這一步用的是什麼
    // 卡片頂端色條與漸層用類別色；compact 給解決方案步驟用，不放類別與領域
    // doms：列表頁選了防護領域時傳入，代理品牌卡片會列出符合的旗下產品，各自連到該產品
    domHits: function (p, doms) {
      return doms && doms.length ? allTargets(p).filter(function (n) { return n.dom.some(function (k) { return doms.indexOf(k) > -1; }); }) : [];
    },
    tile: function (p, compact, doms) {
      var full = compact !== true, hits = UXC.domHits(p, doms);
      if (hits.length) return brandTile(p, hits);
      return tileHtml(p, UXC.href(p), p.name, p.sub, full ? p.dom.map(function (k) { return esc(DOM[k].name); }).join('、') : '', full);
    },
    /* 「相關方案搭配」「導入方案」共用：文字裡提到的產品做成產品卡片，文字照原文放在卡片上方，不加超連結。
       寫法不限：整句話、只寫產品名稱（一行一個或用「、」分隔）、「產品名稱｜說明」（說明放在那張卡片上）。
       selfId 是目前所在的品牌，旗下產品也認得；extra 是另外要加的產品 id（成功案例的「相關產品」） */
    picks: function (text, selfId, extra) {
      var cards = [], seen = {}, notes = [], names = pickNames(selfId);
      function add(t, desc) {
        if (!t || seen[t.href]) return;
        seen[t.href] = 1;
        cards.push(tileHtml(t.p, t.href, t.name, desc ? '' : t.sub, desc ? '' : t.doms, true, desc));
      }
      function exact(v) {
        var k = squash(v), hit = names.filter(function (n) { return squash(n.key) === k; })[0], p = hit ? null : UXC.byName(v);
        return hit ? hit.t : p && p.id !== selfId ? target(p) : null;
      }
      /* 後台送來的是選好的產品與說明，不從文字裡認：{ text, items:[{ key, desc }] }，key 是品牌代號或「品牌代號/產品代號」 */
      if (text && typeof text === 'object') {
        (text.items || []).forEach(function (x) {
          var k = x.key.split('/'), p = PROD[k[0]];
          /* 旗下產品先用代號找，找不到再用名稱，都沒有就照選的名稱放 */
          var it = p && k[1] ? itemTargets(p).filter(function (n) { return n.id === k[1]; })[0] : null, t = it ? it.t : k[1] ? exact(x.name) : null;
          if (p && k[1] && !t) t = { p: p, href: 'product.html?id=' + encodeURIComponent(p.id) + '&item=' + encodeURIComponent(k[1]), name: x.name, sub: '', doms: '' };
          if (p) add(t || target(p), x.desc);
        });
        return { cards: cards, notes: String(text.text || '').split('\n').map(function (l) { return l.trim().replace(/。$/, ''); }).filter(Boolean) };
      }
      String(text || '').split('\n').forEach(function (l) {
        l = l.trim().replace(/^[•・\-]\s*/, '').replace(/。$/, '');
        if (!l) return;
        var m = /^([^｜|：:]+)[｜|：:](.+)$/.exec(l), one = exact(l) || (m && exact(m[1]));
        if (one) { add(one, exact(l) ? '' : m[2].trim()); return; }
        /* 整行都是產品名稱（、，／和 分隔都可以）就只放卡片 */
        var split = function (re) { return l.split(re).map(function (x) { return x.trim(); }).filter(Boolean).map(exact); };
        var hits = split(/[、,，]/), loose = split(/[、,，\/／&＆]|和|與|及/);
        if (hits.every(Boolean) || loose.every(Boolean)) { (hits.every(Boolean) ? hits : loose).forEach(function (t) { add(t); }); return; }
        notes.push(l);
        /* 依出現順序，長的名稱優先，避免「Rapid7 InsightVM」被拆成兩張 */
        var rest = l, found = [];
        names.forEach(function (n) {
          if (n.exactOnly) return;
          var m = new RegExp('(^|[^A-Za-z0-9])' + n.key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![A-Za-z0-9])').exec(rest);
          if (!m) return;
          found.push([m.index, n.t]);
          rest = rest.split(n.key).join(new Array(n.key.length + 1).join('\u0000'));
        });
        found.sort(function (x, y) { return x[0] - y[0]; }).forEach(function (f) { add(f[1]); });
        hits.forEach(function (t) { add(t); });
      });
      (extra || []).forEach(function (id) { if (PROD[id]) add(target(PROD[id])); });
      return { cards: cards, notes: notes };
    },
    /* 行銷填的產品名稱或代號對到產品：大小寫、空格、符號不同都認得，常見的別名列在 ALIAS */
    byName: function (v) {
      var k = squash(v), p = UXC.byCode(v) || PROD[ALIAS[k]];
      return p || D.products.filter(function (x) { return k && (squash(x.name) === k || squash(shortBrand(x.name)) === k || x.id === k); })[0];
    },
    /* 成功案例的「導入方案」整塊 */
    picksCase: function (text, extra) {
      var m = UXC.picks(text, '', extra);
      if (!m.cards.length && !m.notes.length) return '';
      return '<h2 class="case-product__title">導入方案</h2>' + m.notes.map(function (n) { return '<p class="case-product__text">' + esc(n) + '</p>'; }).join('') +
        (m.cards.length ? '<div class="pick-grid">' + m.cards.join('') + '</div>' : '');
    },
    meta: function (p) { return CAT[p.cat].name; },
    domPills: function (p, linked) {
      return p.dom.map(function (k) {
        var inner = esc(DOM[k].name);
        return linked ? '<a class="dom-pill" href="products.html?dom=' + k + '">' + inner + '</a>' : '<span class="dom-pill">' + inner + '</span>';
      }).join('');
    },
    scenariosOf: function (pid) {
      if (!SHOW_SOLUTIONS) return [];
      return D.scenarios.filter(function (s) {
        return s.steps.some(function (st) { return st.products.indexOf(pid) > -1; });
      });
    },
    alias: function (id) { return OLD_ID[id] || id; },
    byCode: function (code) { var c = String(code || '').trim().toLowerCase(); return PROD[SHEET_ID_OF[c] || UXC.alias(c)]; },
    param: function (k) { return new URLSearchParams(location.search).get(k); }
  };
})();
