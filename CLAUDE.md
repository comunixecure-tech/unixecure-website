# 專案常駐記憶

## 產品清單（uniXecure 自研產品）

僅以下 5 款為現行自研產品（Q-Atlas 於 2026-12-14 加入）。**不要再提及 SIVAS、SOC 等其他舊產品名稱。**SESC、NEITHNET、AUTENTREND、SIVAS 資安弱點通報系統已於 2026-12-24 拍板下架（官網預覽站當天移除，頁面備份在 `_archive/`）；服務類的「SOC／MSSP 資安監控託管服務」是現行服務名稱，不算舊產品代號（2026-12-08）

| 代號  | 中文名稱             | 英文全名                                                       | Logo 檔                           |
| ----- | -------------------- | -------------------------------------------------------------- | --------------------------------- |
| RAVEN | （待補，暫不顯示中文名） | Risk Analytics & Visualization for Exposure Neutralization     | `assets/products/RAVEN.svg`       |
| HEIS  | 資安意識人因分析系統 | Human Error Insight System                                     | `assets/products/HEIS.svg`        |
| SRMAS | 系統資源監控暨告警系統 | Smart Resource Monitoring and Alerting System                  | `assets/products/SRMAS.svg`       |
| LUCAS | 跡證保存系統         | Log Unified Central Analysis System                            | `assets/products/LUCAS.svg`       |
| Q-Atlas | 量子韌性密碼資產盤點治理平台 | Quantum-Resilient Crypto Inventory & Governance | `assets/products/Q-Atlas.svg` |

### 使用規則
- 在卡片 / 主視覺等版面，產品識別優先使用 logo（`assets/products/<CODE>.svg`），不要再用純文字代號。
- 產品 logo 一律保留原始 SVG 配色，直接用 `<img>` 呈現，**不要用 CSS mask 重新上色**（過去的彩色/灰色 mask 版本是錯誤）。代理產品 logo 同樣保留原廠配色，不另外填色。
- 中文名稱、英文全名以本表為準；不要自行翻譯或縮寫。
- RAVEN 中文名稱使用者會再補；在此之前**不要編造中文名**，只用「RAVEN」代號即可。
- 任何位置出現 SIVAS / SOC 等舊代號都應視為錯誤，刪除或替換為上表 5 款之一（SOC／MSSP 服務見上方例外）

### 尺寸與字體一律偶數（或 4 的倍數）
- 全站所有 CSS 數值（font-size、line-height、padding、margin、gap、width/height、border-radius、top/left/right/bottom、box-shadow 偏移等）一律使用偶數，理想上是 4 的倍數
- 新增樣式時直接挑偶數值，不要用 13px、15px、17px、19px 等奇數
- hairline border（`border: 1px solid ...`）維持 1px，不受此規則影響

### 卡片與按鈕禁止邊框（border）
- 卡片一律**不要用 border 做邊界**，改用背景色 + box-shadow（或 hover 時的位移＋陰影）建立層次感
- 按鈕同樣不用 border，**除了 secondary／ghost／outline 樣式的按鈕**——這類按鈕本來就靠邊框當作視覺樣式，維持原樣即可
- 卡片預設狀態下不要有任何邊框或邊緣色；hover 也不要靠 border-color 變化提示，只用 transform（位移）與 box-shadow
- 新增卡片元件時直接套用這個原則，不要重新引入 `border: 1px solid ...`

## 設計 token（2026-12-11 Aimi 拍板：方案 B）

官網跟產品共用 UI Kit 的 token，盡量不要另做一套
- `ds/tokens.css`：從 unixecure-ui-kit 複製，**不要直接改**，用 `bash tools/sync-kit-tokens.sh` 同步
- `ds/site-tokens.css`：官網延伸層，只放 kit 沒有、官網一定要的值（深色深藍底、次要文字色、hover 陰影、版寬、動態）。新增 `--site-*` 前先問 Aimi
- 字體用 kit 的系統字 `var(--font-family)`（PingFang TC），不再載入台北黑體
- 允許值：字級 12／14／16／20／24／30／36／50、字重 400／600、圓角 2／4／8／999px、陰影 `--shadow-normal`／`--shadow-nav`／`--site-shadow-hover`、間距 0／1／2／4／8／12／16／24／32／48／64／96
- 改完跑 `node tools/check-tokens.mjs`，有不符合的值會列出來；真的要例外就在那一行加 `/* token-ok */`
- 後台頁面（`admin/`）的樣式讀 repo 內的固定版本：`ds/tokens.css` 與 `admin/vendor/`（kit.css、kit.js、shell.js），不再讀產品 Demo 站。kit 更新時跑 `bash tools/sync-kit-tokens.sh` 與 `bash tools/sync-kit-admin.sh` 同步，不要直接改 `admin/vendor/`
- 舊變數 `--b-*`、`--ux-*` 已停用；舊樣式檔 `ds/colors_and_type.css` 與台北黑體字型檔（41 MB）已於 2026-12-11 刪除，後台編輯頁改用 kit
- 顏色：文字、底色、框線用 kit 語意變數或 `--site-*`；插圖、裝飾要固定色時只能寫 kit 色票裡的色碼（kit 的 primary、gray、狀態色變數在深色模式會換色，插圖不要用），kit 找不到相近色的用 `--site-art-*`（12/11 已把插圖色碼全部吸到 kit 最近的顏色）。inline SVG 的 `stop-color` 等屬性不能用變數，保留色碼
- 半透明色只留白、黑的 rgba，其他寫 `color-mix(in srgb, kit 色碼 N%, transparent)`；行高用 1／1.3／1.5／1.75 或 kit 字級的行高（18／24／28／32／36／40／48／70px）；字距一律不設（0）（12/11 已全部收斂）
- 動畫時間：transition 只用 `--site-dur-fast`（120ms）／`--site-dur`（200ms）／`--site-dur-slow`（400ms）／`--site-dur-reveal`（800ms，進場、輪播、進度條）；循環的裝飾動畫不限
- 圖層：z-index 元件內部只用 -1～3，整頁層級用 `--site-z-*`（sticky 90、手機選單 99、導覽列 100、下拉 200、浮動按鈕 900、最上層 1000）
- 尺寸、位移（寬高、top／left、translate）一律偶數，1px 細線除外
- 首頁輪播的底色主題（home-slides.js 的 THEMES）只用 kit 色票固定色碼，以 color-mix 組成光暈，輪播固定深底白字

## 產品文案一律以試算表為準（2026-12-24 Aimi 拍板）
- 自研產品與自有服務的名稱、副標、一句話（列表卡片、導覽下拉、首頁產品卡、產品頁大標與麵包屑）都讀「產品文案」分頁，不要再寫死在 HTML／JS
- 產品頁的區塊欄位（簡介、痛點、關鍵數據、核心功能、差異化、法規、情境）整格空白就整段不顯示，寫「（待補）」才顯示「（待補）」；名稱與一句話空白仍顯示「（待補）」（2026-12-28 行銷補完文案後調整）
- 產品頁「相關資訊」只放真的內容（試算表外部網址＋最新消息裡有標到該產品的列，見 related.js），不放示範假資料

## 版型跟著行銷文案走（2026-12-28）
- 行銷貼的格式常跟欄位說明不同（編號黏著標題、少打｜、簡報式長文整段貼到隔壁欄、列點符號、品牌代號加註別名），解析盡量放寬，不要要求行銷重貼。SOC、XDR 這種簡報式長文由 `product-generic.js` 看內容判斷區塊，不看貼在哪一欄
- 自研產品頁的「痛點描述」「差異化優勢」小標判斷（`product-sheet.js` 的 `splitItem`）：編號下一行接說明，或「標題｜說明」，前段都當小標；一項只有一句時，16 個字內且中間沒標點當小標，其他當說明
- **自有產品（「產品文案」）和代理產品（「代理產品」）的欄位名稱、順序、頁面區塊都一致**（2026-12-29 Aimi）：以「產品文案」的欄位名稱為準，`catalog.js` 的 `COL` 讓改名前的舊名稱也認得。一邊加欄位或區塊，另一邊也要一起加。後台兩個編輯頁共用 `admin/app.js` 的 `PRODUCT_COPY_FIELDS`，改一處兩邊都會變。區塊順序：簡介、企業挑戰、關鍵數據、核心功能、架構圖、差異化優勢與法規、應用情境、相關方案搭配、相關資訊；空白就不顯示
- 「產業應用情境」沒寫標題時，自有和代理都顯示「應用情境」，一律用 HEIS 的產業情境區塊，不另立新標題或新版型：【產業別】下一行起是說明；完全沒寫標題時一行一張卡片，只放原句（2026-12-28 Aimi）
- **文案照試算表原文放，程式不要改寫、拆句、補字**（2026-12-28 Aimi，行銷要審稿）：可以做的只有拿掉編號、列點符號、結尾句號，以及辨認「標題｜說明」這類格式；格式怪或套不上的列出來給 Aimi。試算表沒寫區塊標題時用中性的欄位名稱（企業挑戰、關鍵數據、產業情境），不要自己想標題
- **行銷貼什麼，網站就顯示什麼**（2026-12-29 Aimi）：把原稿搬進試算表時也要放全文，不濃縮、不挑重點；版面放不下就改版面，不改文案。搬完用原稿逐句比對一次，有哪句沒放要列給 Aimi
- **功能類似的區塊共用同一個樣式**（2026-12-28 Aimi，自有、代理、資安檢測、關於我們都一樣）：痛點＝`pains`、關鍵數據＝`stats`、核心功能＝琥珀底 `cards`／`acc`（資安檢測的檢測項目改淺藍底）、差異化優勢＝深底 `diff`、情境與效益＝`scenes`、打勾重點＝`gains`、常見問題＝`dilemma`。卡片標題 20、內文 16，各產品不要不同。MOC 總覽頁是例外，維持自己的版型
- 手風琴的高度由 `UXBlocks.hold()` 先留好、附圖固定 16:10，切換時標題不能跳動；新的手風琴記得呼叫
- 有截圖的核心功能一律用「左邊編號清單、右邊截圖延伸到畫面右緣」（`prod-features__split`），不加外框和星星；沒有截圖就用卡片（2026-12-28 Aimi 選 B）
- CTA 上緣的底色由 `site-chrome.js` 的 `followBg` 自動跟著最後一個區塊（含切換頁籤、語系、深色），各頁不要自己設 `--cta-bg`（2026-12-28 Aimi：底色要連貫）
- 捲動進場 `.reveal` 由 `site-chrome.js` 統一處理，試算表載入後才產生的區塊也會顯示，不用每頁另外寫
- 代理品牌與旗下產品頁的「相關資訊」跟自有產品頁同一個版型（2026-12-28 Aimi），有標到該品牌的內容才顯示，排在「同領域的其他產品」前面；內容依品牌標記，同品牌的產品頁看到的都一樣
- 區塊的外框也共用（2026-12-28 Aimi：有共用樣式就用，不要有的留白、有的很特殊）：底色只用 `UXBlocks` 的款式（glow／white／amber／dots／dark／scene），相鄰兩段不同款；淺藍底和白底由 `.page-section` 自帶點點，不留純色。上下留白一律 96（860px 以下 64），標題用 `.prod-h2`（30 置中），只有左右分欄的版型標題靠左 36。代理品牌頁首的背景跟自有產品頁首同一套，淺色模式再更接近純色（logo 後面不放光暈）；廠商 logo 維持原廠配色、不加底板，本身顏色淺就照原樣（2026-12-28 Aimi）
- 代理的核心功能：單一產品的品牌頁（例：Tufin）有兩張以上不同附圖時，跟自有產品一樣固定捲動；旗下產品的頁籤、只有一張圖的都維持點選（2026-12-28 Aimi）。附圖用 `UX_SHOTS` 的 `at` 指定對應第幾項功能（從 0 起算），功能順序有換要一起改
- 代理品牌頁的品牌介紹放在頁首，不另外開第二區塊（2026-12-28 Aimi，標籤太多）：核心能力用綠色打勾一排（不用標籤、勾勾不用藍色），跟下面的核心功能標題或旗下產品名稱重複時不放（例：Illumio、Vulcan）；防護領域接在品牌名稱右邊，只用灰色文字，不加圖示和底色；「相關資源」（影片、型錄、官網）併進「相關資訊」，跟新聞影音用同一種卡片、排在前面（`related.js`），不另做小卡片
- 代理品牌頁首的領域圖與防護領域標籤連動（`hero-orbit.js`）：滑過、選取任一邊，另一邊一起變，顏色用同一個領域色
- 行銷多寫的內容盡量套網站現有的區塊設計，不要另外發明版型（2026-12-28 Aimi）。做法集中在 `site-blocks.js`：`pains`（HEIS 痛點卡片）、`stats`（關鍵數據）、`dilemma`（左標題右清單）、`gains`（MOC 大數字＋打勾重點）、`cards`（LUCAS／SRMAS 核心功能卡片）、`acc`（RAVEN 手風琴＋右側附圖）、`diff`（「為什麼選擇」深底清單）、`scenes`（HEIS 產業情境卡片）
- 琥珀底不放大數字和藍字；大數字放淺藍底用藍字，MOC 頁的放在主視覺最下面一排用白字，不另開一段：沒有標題又用特殊底色會突兀（2026-12-30 Aimi）
- 報告書內頁的排列參考舊官網（2026-12-29 Aimi）：封面放頁首右側、卡片、深底三步驟與六角圖、最後是下載表單；版型在 `report-page.js`，內容寫在試算表「本報告內容」欄，標記寫法見檔案開頭說明
- 圖片不加視窗外框，因為不一定是產品畫面；長得一樣的兩個區塊盡量不要連著放，能併就併（例：代理產品頁的「相關方案搭配」跟同領域產品併成一段）
- 代理產品的「相關方案搭配」和成功案例的「導入方案」都用產品卡片（`UXC.picks`，2026-12-29 Aimi：卡片比清單大氣，不用文字加超連結）：試算表照常寫，提到的產品自動做成卡片，文字照原文放在卡片上方；也可以只寫產品名稱，或「產品名稱｜說明」把說明放在卡片上。有搭配方案時不另放「同領域的其他產品」
- 行銷選產品的方式（2026-12-29 Aimi）：試算表的「相關產品」用下拉複選（值以「, 」分隔，舊的「、」也認得），成功案例的「導入方案」只是選填文字。新增產品或品牌時，四個分頁（新聞中心、成功案例、影音專區、報告書專區）的下拉選項要一起加。手打的名稱由 `UXC.byName`、`UXC.picks` 盡量放寬認，別名加在 `catalog.js` 的 `ALIAS`；「SOC」「XDR」這種一般詞只在單獨填寫時才認，句子裡不認
- 真實後台不從文字認產品，改用選的：成功案例「導入方案」和自有、代理產品「相關方案搭配」共用同一組欄位（`admin/app.js` 的 `createPickField`），存 `picks: [{ product, item, name, desc }]` 加上方文字 `picksText`，可選到旗下產品，順序就是卡片順序，連結自動帶
- 「產品文案」分頁沒有「解決方案」欄：解決方案的標題、說明、重點寫在「產品簡介」欄（重點一行一項「標題｜說明」），服務特色寫在「差異化優勢」欄
- 區塊盡量不要只有一張圖或一排標題：架構圖用圖名當標題，說明讀「代理產品」分頁的「架構圖說明」欄（空白就不放）；痛點可寫「標題｜說明」，全部只有短標題時 `UXBlocks.pains` 會改成圖示和標題一行的矮卡片
- 代理產品頁的原廠畫面放 `assets/agents/shots/`，對應表是 `catalog-data.js` 的 `UX_SHOTS`。放圖前先看有沒有真實 IP、帳號、人名、授權報告，有就不放
- 新聞、案例內文的樣式寫在試算表裡（2026-12-29，`md-lite.js` 的 rich）：`## 標題`、`### 小標`、`**粗體**`、`- 列點`、`1. 編號`、`| 表格 |`（格內換行寫 `<br>`）。顏色和字級一律用網站樣式，不照舊官網逐字上色。產品文案沒開 rich，維持原本寫法。新聞與活動不放聯絡窗口的姓名、電話、信箱（2026-12-29 Aimi）
- 新聞、案例內文最下面放「更多新聞」「更多案例」三張卡片（`detail-sheet.js` 的 `more`）：同類型、有共同相關產品的優先，其次日期新到舊；不放上一則／下一則，分享列上下不加分隔線（2026-12-29）
- 新聞與案例的圖片放 `assets/news/`、`assets/cases/`（檔名是發布日期，寬度上限 1600），試算表填網站路徑，不連舊官網（2026-12-29 Aimi，舊站會關）
- 代理的防護領域填在「代理產品」分頁（下拉複選），品牌自動加總旗下產品、重複只算一次；有產品還沒填或品牌沒有產品時，連「代理品牌」那欄一起算（`catalog.js` 的 `sumDoms`）。列表頁點防護領域時，品牌卡片會列出符合的產品，各自連到該產品：產品收在卡片裡的白色小卡片，「以下是「○○」符合的產品」只在列表最上面放一行小字，不在每張卡片重複（2026-12-30 Aimi）（2026-12-30 行銷提、Aimi 同意）
- 「代理產品」分頁有、「代理品牌」分頁沒有的品牌，會先自動補一張文字卡，之後補上品牌列就會換掉

## 資安檢測服務與 MOC（2026-12-24 Aimi 拍板）
- 資安健診、原始碼檢測、滲透測試、弱點掃描、第三方元件、AI Agent 六項併成一張卡片「資安檢測服務」，頁面 `security-assessment.html`，頁內用頁籤切換，每項有自己的網址 `?item=`；舊的 `health.html`、`source-code.html` 只負責轉址
- 內容讀試算表「資安檢測」分頁（gid 3103，`service-group.js`），一列一個子服務，列順序就是頁籤順序，空白欄位整段不顯示。主視覺會跟著頁籤換名稱、一句話與右側的服務流程步驟清單（2026-12-28 Aimi 選，取代循環圖）（該項沒填流程就用總覽的）。之後別的服務底下也有多個小服務時，盡量沿用這個做法，不另開版面
- 子服務頁的區塊跟產品頁共用樣式（2026-12-28 Aimi，取代「每段盡量用不同版型」）：檢測項目用淺藍底（2026-12-30 Aimi：黃配藍不好看；有分組用展開收合、沒分組用 `cards`），情境示例與服務效益用 `scenes`，報告內容 `gains`，常見問題與檢測前準備 `dilemma`。「分類」不顯示在畫面上（小卡、主視覺都不放，2026-12-29），試算表欄位保留
- 六項服務各有一個主色，定在 `service-group.js` 的 `HUE`：總覽卡片平常只有深灰，hover 才染成該色，詳細頁的大標、光暈、步驟、圖示用同一色（2026-12-30 Aimi）。新增服務時要一起加
- MOC 是產品之上的一層，不做成卡片，放在 `products.html?scope=own` 上方（`moc-hero.js`，讀「MOC 區塊」分頁 gid 3104）。這時不放標題和篩選區塊，改放困境、成效、認證、產業情境四段介紹（同一個分頁的欄位，留空不顯示），產品卡片夾在中間；四段刻意用不同版型（左標題右清單、徽章列、照片橫幅），盡量不要又改回一整排卡片；網址帶類別（`&cat=`）或加一列「狀態」寫「下架」時回到一般的篩選列表（平常不需要「狀態」這一列）

- MOC 頁文案照行銷原稿全文放，程式沒有字數限制，也不要自己縮短（2026-12-29 Aimi）。「MOC 區塊」分頁有「治理循環」「服務項目」「導言」列時，用完整版型：環繞圖、治理循環圖、依分層列出自有產品（說明各自寫在「服務項目」）；沒有這幾列就維持舊版型

## 多語系（2026-12-28）
- 右上角可切繁中／英文／日文（簡中沒有內容，先不放）。程式只有 `site-lang.js`，每頁在 `<head>` 最前面載入，新增頁面記得加；記在 localStorage `ux-lang`，網址也可用 `?lang=en`
- 內容：試算表「產品文案」「資安檢測」「代理品牌」「代理產品」「首頁輪播」各分頁用「語系＝英／日」的列，代號要跟中文列一樣，同一個產品的中英日三列排在一起方便校稿；「MOC 區塊」用「內容（英）」「內容（日）」兩欄。空的格子先顯示中文
- 介面文字（選單、按鈕、頁尾、區塊標題、寫死的文案）：「介面文字」分頁（gid 3105），畫面上的中文整句跟「中文」欄相同才會換，`{}` 代表會變動的部分
- 改了網站上寫死的中文，要同步改「介面文字」那一列的中文，不然英日文會退回中文；其他程式照舊只讀「中」的列，不用各自處理語系
- 新聞、案例、影音、報告書、共契品項目前只有中文，英日文版照樣顯示中文
- 英日文字比較長：不要寫死高度，選單與按鈕留意折行；英文版大標已經是英文全名時，不重複放上方小字

## 品牌
- 品牌名：**uniXecure**（智慧資安科技）
- 設計系統：Unixecure Design System（見附加 skill）

## 官網設計規範

### 語系與文案
- 網站支援多語系切換，**所有頁面禁止出現純裝飾性的英文小標（eyebrow label）**。
  - 錯誤示範：`<div class="eyebrow">CERTIFICATIONS</div>` 放在中文標題上方
  - 正確做法：直接從中文 `<h2>` 或 `<h3>` 開始，不需英文前綴
  - 理由：切換語系後英文小標仍會殘留，造成混排，視覺上也顯得冗餘
- 已清除英文小標的頁面：`index.html`、`about.html`、`contract.html`、`contract-detail.html`
- 新建任何頁面時，**一律不加英文 eyebrow**；修改現有頁面時，若發現殘留請一併移除

### 共同供應契約
- 2026-12-24 起放在 Nav 頂層，選單名稱用「共契採購」；頁面標題維持「共同供應契約」
- 列表頁：`contract.html`；內頁：`contract-detail.html`
- Nav 中所有頁面的「共同供應契約」連結一律指向 `contract.html`

### 內頁 Hero 規範（.page-hero）
所有內頁 hero 使用 `bright/sections.css` 的 `.page-hero` 共用類，確保高度與風格一致。

```html
<!-- 一般內頁（有底部空間）-->
<header class="page-hero [page-slug]-hero" id="top">
  <div class="page-hero__deco" aria-hidden="true"><!-- 裝飾 SVG --></div>
  <div class="wrap">
    <h1 class="page-hero__title">標題<em>重點</em></h1>
    <p class="page-hero__sub">副標說明文字</p>
  </div>
</header>

<!-- 有 Tab 導覽列的內頁（底部 padding = 0，讓 tabs 貼底）-->
<header class="page-hero page-hero--tabs [page-slug]-hero" id="top">
  ...
  <nav class="...tabs">...</nav>
</header>
```

- 標準 padding：上 `148px`、下 `64px`（`--tabs` 變體下方為 `0`），由 `.page-hero` 控制
- 標題字級：`clamp(36px, 5vw, 50px)`，統一由 `.page-hero__title` 控制，**不要在 page-slug CSS 中覆寫 font-size**
- 副標用 `.page-hero__sub`（同理）
- page-slug 專屬 CSS 只放背景色差異或裝飾圖層，不動 padding 與字級
- 已套用此規範：`about.html`（--tabs）、`contract.html`

### 內頁 CSS 規範（新增頁面必讀）

所有內頁**只載入下列共用 CSS**，不要再新增其他全域 CSS：

```html
<link rel="stylesheet" href="ds/tokens.css" />
<link rel="stylesheet" href="ds/site-tokens.css" />
<link rel="stylesheet" href="bright/bright.css" />
<link rel="stylesheet" href="bright/sections.css" />
```

架構類 CSS（`bright/architecture.css`）僅首頁需要，內頁不要引入。

#### 可直接使用的共用 class（不要在頁面 `<style>` 重複定義）

| 用途 | Class |
|------|-------|
| 內頁 Hero（一般） | `page-hero [page-slug]-hero` |
| 內頁 Hero（有 Tab） | `page-hero page-hero--tabs [page-slug]-hero` |
| Hero 標題 | `page-hero__title`（禁止在頁面 CSS 覆寫 font-size）|
| Hero 副標 | `page-hero__sub` |
| 內頁 Section | `page-section` |
| Section 背景 | `page-section--tint` / `--white` / `--dark`；區塊多的頁面盡量用 `site-blocks.js` 的 6 款背景（glow／white／amber／dark／dots／scene，沿用產品頁設計），避免藍白純色一直交錯 |
| 流程步驟清單 | `UXBlocks.steps([[名稱, 說明], …])`（`site-blocks.js`），由上往下排，每一步的說明都直接看得到，步數和字長不限；步驟之間的虛線會往下流動，跟首頁三層圖一致 |
| 展開收合（常見問題等） | `fold-list` ＞ `fold`（`details`），載入 `site-blocks.js` 就有動畫，不另外寫 |
| 麵包屑 | `breadcrumb` / `breadcrumb__sep` / `breadcrumb__current` |
| 卡片 hover 動畫 | `card-hover`（搭配任何卡片元素） |
| 容器寬度 | `wrap` |
| 滾動顯現 | `reveal` |

#### 頁面專屬 `<style>` 只放以下內容
- `[page-slug]-hero` 的背景色 / 裝飾圖層
- 該頁獨有的 layout 元件（如 contract 的篩選列、detail 的資料表）
- **禁止**：在頁面 `<style>` 重新定義 padding、font-size、color 等已由共用 class 管控的屬性

#### 新增/編輯頁面前必查清單（避免規則漂移）
動手寫頁面 `<style>` 之前，先確認要寫的 class 名稱有沒有已經存在於共用 CSS：
1. `grep` 一次 `bright/*.css`，確認這個 class（或同用途的規則）是否已存在
2. 若已存在 → 直接套用共用 class，不要在頁面 style 重新定義
3. 若某段樣式在 2 個以上頁面重複出現 → 應該搬進共用 CSS（`bright/bright.css` 全站通用、`bright/list-page.css` 清單/detail 頁通用、`bright/product.css` 產品頁通用），不要留在頁面 style 裡各自維護
4. Detail 頁（news/events/cases/reports-detail）通用骨架已在 `bright/list-page.css`：`.detail-content`、`.article`（預設 760px）、`.btn-back`、`.detail-page .nav.is-scrolled` — 頁面 style 只需保留 `.detail-page{background:...}` 這種頁面專屬色差
5. Nav active 樣式（`.nav__link[aria-current="page"]`、`.nav.is-scrolled`）已在 `bright/bright.css`，任何頁面都不需要再寫

#### 字級
- 只能用 kit 的字級：12／14／16／20／24／30／36／50（標籤與 meta 14、內文 16、導引文字 20），18px 已停用
- 標題由 `page-hero__title` 或 `arch__title` 控制，不另設

#### 內頁 Hero 裝飾規則
`.page-hero::before`（點格紋）**所有內頁自動出現**，不需處理。

`page-hero__deco`（六角 SVG）依頁面類型決定：
- 有 `page-hero--tabs` 的頁面（如 about）→ **不加**，tab 列已提供底部視覺收尾
- 無 tabs 的獨立內頁（如 contract、產品頁、活動頁）→ **加上**，補足視覺份量

```html
<!-- 無 tabs 獨立內頁：加 deco -->
<header class="page-hero [page-slug]-hero">
  <div class="page-hero__deco" aria-hidden="true">
    <!-- 六角 SVG，參考 contract.html -->
  </div>
  <div class="wrap"> ... </div>
</header>

<!-- 有 tabs 內頁：不加 deco -->
<header class="page-hero page-hero--tabs [page-slug]-hero">
  <div class="wrap"> ... </div>
  <nav class="...tabs"> ... </nav>
</header>
```

#### 例外：可新增專屬 CSS 的情況
- 產品內頁（複雜的功能說明區塊、截圖展示）
- 新聞 / 案例內頁（文章排版、引言樣式）
- 活動頁（倒數計時、報名表單等互動元件）

這些情況才在 `bright/` 下新增對應 CSS 檔，命名為 `[feature].css`。

### 卡片設計禁止事項

**卡片上嚴禁任何彩色邊條裝飾**，包括但不限於：
- `::before` / `::after` 偽元素製作的頂部色條（`height: 3px`、`height: 4px` 等）
- `::before` / `::after` 偽元素製作的左側色條（`width: 3px`、`width: 5px` 等）
- `border-top`、`border-left` 使用品牌色或自訂 CSS 變數製作的彩色邊框

卡片只用填色對比與陰影建立層次感，不用邊框（見上方「卡片與按鈕禁止邊框」）

### 卡片 hover
- 卡片 hover 只用位移（transform）與陰影，不浮現邊框、不變 `border-color`（可點擊、不可點擊都一樣）
- 延伸原則：減少 outline／硬邊界的使用，卡片以填色對比與陰影界定

### 文案結尾不加句號
- 短句、標題、卡片內文的結尾**一律不加句號**（顯得破碎）；只有多句連續的段落文才用句號。
- 短句、大標裡盡量不加逗號（2026-12-30 Aimi）：例「完成盤點不等於完成遷移」。行銷寫的標題有逗號時先列給 Aimi，不要自己改

### 產品頁 Hero 附圖規則
依實際素材情況，固定套用以下四種模式之一（各頁自己的 `.[product]-hero__device` 容器內處理）：

| 情境 | 處理方式 |
|------|---------|
| 只有 desktop 截圖 | 只放 macOS 視窗框，置中或靠右（如 heis.html） |
| 只有 mobile 截圖 | 只放手機框，置中即可，不硬湊桌機框 |
| 兩者都有 | 桌機視窗為主，手機框疊在右下角（如 raven.html） |
| 完全沒有截圖 | 不放裝置框佔位圖，改用 `bright/hero-art.css` 的抽象裝飾插畫（純裝飾、無 UI 文案、跨語系安全）；只留三片飄浮的透明玻璃，不加底板（2026-12-29 Aimi），樣式在 `bright/product-hero.css`，SRMAS、LUCAS、SOC、XDR 共用 |

- 主視覺圖不是產品畫面時不加視窗外框，用 `.heis-hero__pic`；Q-Atlas 主視覺是儀表板視窗，右下角疊風險矩陣小卡 `.heis-hero__card`，不用 AI 生成的情境圖（2026-12-29 Aimi）；同一張圖在一頁盡量只出現一次，沒有其他圖時核心功能改用卡片（2026-12-28 Aimi）。Q-Atlas 已有四張產品截圖（`assets/products/qatlas/`，左上角是完整 logo，上方列的架構模式、權限預覽已拿掉），核心功能比照 RAVEN 用左邊清單、右邊截圖（2026-12-29 Aimi）

### 產品頁的聯絡按鈕（2026-12-29）
- 自有產品與服務頁的主視覺按鈕寫「諮詢 ○○」，連到 `contact.html?product=代號#contactForm`，自動把「諮詢 ○○」寫進表單的「其他諮詢項目」輸入框，不另開欄位（Aimi）；頁尾聯絡卡片用 `btn-href` 帶同一個網址。目前不能提供產品展示，按鈕不寫「預約展示」
- 這些頁面右上角的「聯絡我們」用外框樣式（`nav__cta--line`，`site-chrome.js` 依 `OWN_PAGES` 自動套），第一屏盡量只留一顆實心按鈕
- 新增自有產品頁時，`contact.html` 的 `NAMES` 要一起加代號與名稱

### 產品頁 CMS 欄位規範
建立/改版產品頁文案時，依下列欄位與建議字數整理，缺欄位的區塊比照前述「選配區塊」規則整段不顯示：

| 欄位 | 字數／格式 |
|------|-----------|
| 產品代號 | 英文縮寫 |
| 產品中文名稱 / 英文全名 | 需與 Foster 查證正式名稱 |
| Hero 一句話價值主張 | 20–40 字，說清楚解決什麼問題，避免形容詞堆疊 |
| 產品簡介 | 大標｜一段說明文（一組，缺一不放） |
| 痛點描述 | 2–3 點，一行一點，每點 30–50 字 |
| 關鍵數據 | 2–3 組，「數字或關鍵字｜說明（20 字內）」，需附出處 |
| 核心功能 | 3–5 項，「標題（12 字內）｜說明 30–50 字」，配圖另外提供 |
| 差異化優勢 | 2–3 項，每項 40–60 字，避免與核心功能重複 |
| 法規合規對應 | 「法規名＋條文」一行一項，沒有可留白（選配） |
| 產業應用情境 | 「產業別（4–8 字）＋情境說明（60–100 字，不用句號）」2–3 則，可增減 |
| 外部網址 | 標題｜網址；內部連結系統自動帶 |
| SEO Title | 30 字內，產品名＋主要關鍵字 |
| Meta Description | 70–110 字，痛點＋解法＋行動 |
| 文案負責人 / 狀態 | 未填寫／比照舊官網／已填寫／下架，網站只顯示「已填寫」「比照舊官網」（2026-12-29 Aimi，全部分頁共用；程式仍認得舊值待審核、完成） |

### 產品頁模板（bright/product.css）
- 產品內頁共用模板樣式在 `bright/product.css`（prod-* 類），區塊順序：麵包屑 → Hero → 痛點 → 關鍵數據 → 核心功能 → 差異化優勢 → 客戶案例 → 法規合規（選配）→ 中段轉換 → 聯絡表單
- **不放「相關產品推薦」區塊**（產品數量少，已移除）
- 客戶案例**不放客戶 logo 列**，且客戶一律匿名、只以行業別稱呼（如「某政府機關」「某金融業者」），不寫出可識別的客戶名稱
- 卡片內 icon **不加區塊底色**（避免卡片包卡片感）；核心功能卡 icon 用放大、漸層透明的水印樣式
- 核心功能標題格式：`{產品代號} 核心功能`（如「RAVEN 核心功能」），所有產品頁比照
- 核心功能配圖規則：
  - 有配圖 → 用 `prod-features__split`：左邊 `prod-acc` 編號清單，右邊 `prod-features__shotcol` 截圖，每項用 `data-shot` 指定圖，點選或捲動時切換（參考 raven.html）
  - 整個核心功能都沒配圖 → 維持原本橫排 `.prod-features__grid`（三欄），不加 `__split` 與附圖區、不加 JS

### 小字突顯時不要再加括號
- 若已用小字級／淺色 `<span>` 來區別次要說明，文案本身**不要再包圓括號（）**。
  - 錯誤：`<span style="font-size:12px">（巴黎科技大樓）</span>`
  - 正確：`<span style="font-size:12px">巴黎科技大樓</span>`
  - 理由：字級與顏色已足夠區分主從，括號是多餘的視覺雜訊

### Nav 連結規範
- 子選單的產品與服務一律顯示完整全名（各語系都不截斷），名稱在上、全名在下，下拉跟版心同寬（2026-12-28 Aimi）
- 子選單的自研產品放產品 logo（左）和全名（右），服務沒有 logo 維持文字；用 `site-chrome.js` 的 logo sprite `#lg-代號`，新增產品要一起加（2026-12-29 Aimi）
- 子選單不加外框，用陰影區分；「產品與服務」右側不留圖片位置（2026-12-29 Aimi）
- 子選單會標示目前所在頁面（`site-chrome.js` 的 `markCurrent`）；新增自有產品或服務頁時，把檔名加進 `OWN_PAGES`
- 關於我們 → 公司簡介：`about.html`
- 「關於」下拉（2026-12-29）：公司簡介、資訊安全服務條款（`security-service-terms.html`），頁尾也有條款連結；認證與得獎是公司簡介裡的一段，不放進選單（2026-12-29 Aimi）；舊網址 `security-terms.html` 只負責轉址（2026-12-29 Aimi 改名）
- 條款與聲明類的頁面共用 `.legal`／`.legal-body`（`bright/list-page.css`），左側目錄由 `legal-page.js` 依 h2 自動產生，換條文只改內文
- 共契採購（Nav 頂層）：`contract.html`
- 暫時隱藏（2026-12-24）：解決方案、Janus、uberAgent、Cortex XDR／XSIAM、Cortex XSOAR。頁面與資料保留，之後一直沒有要上再刪
- 其餘未完成頁面暫用 `href="#"`

### 頁籤與筆數
- 列表頁的搜尋放標題列最右邊，平常只露放大鏡，點了才展開（`ux-search--collapse`＋`search-collapse.js`），不放整條搜尋框；其他下拉篩選跟它一起放進 `page-hero__tools`。搜尋位置固定，不因狀態改變左右或換行；清除是輸入框裡的小叉叉（自動加上），不另放「清除條件」按鈕（2026-12-29 Aimi）
- 頁籤上不放數字（看起來像可以點），筆數只在頁籤列最右側放一個「共 N 筆」，跟著目前頁籤和篩選變（2026-12-29 Aimi）

### 清單頁篩選 / 標籤點擊（news.html 為第一個案例）
- 從內頁標籤（`#RAVEN` 等）點擊回集合頁時，用 `?tag=xxx` 帶入，直接塞進關鍵字搜尋框觸發同一套篩選即可；不另外顯示「篩選中」chip 或提示文字，保留關鍵字 input 內容本身作為唯一狀態呈現。
- **待辦（純 UI 階段先記錄，接 CMS/後台時處理）**：目前關鍵字搜尋只比對 title/desc 純文字。之後應同時比對「內文全文」與獨立的「標籤（tags）」欄位，讓從標籤連結進來的篩選與手動關鍵字搜尋都能準確命中（即使標籤字眼沒有逐字出現在標題/描述裡）。`news.html` 的 `applyFilter()` 內已留 TODO 註解，其餘清單頁（events/cases/videos/reports）之後套用同樣的標籤點擊機制時，一併比照處理。

---

## 首頁三層架構圖技術規範

### 流向 SVG 路徑規則（`arch-flow`）

首頁三層架構的連接流向線統一使用 `viewBox="0 0 920 80"` 的 SVG，有兩種變體：

#### converge（向上匯聚，`arch-flow--converge`）
資料從各節點往上收攏到核心，路徑起點在 y=80（底部），終點在 y=18：
```html
<path d="M{x},80 C{x},60 460,38 460,18" />
```

#### diverge（向下發散，`arch-flow--diverge`）
核心往下展開到各產品卡，路徑起點在 y=62（頂部），終點在 y=0：
```html
<path d="M460,62 C460,42 {x},20 {x},0" />
```

#### 節點 x 座標（左右各三個）
| 位置 | 左群組 | 右群組 |
|------|--------|--------|
| 第一 | 175    | 631    |
| 第二 | 232    | 688    |
| 第三 | 289    | 745    |

每條路徑都有兩個疊層：`.flow-base`（靜態底色線）和 `.flow-dash`（動態虛線，帶 `--d` CSS 變數設定延遲）。

---

## hero-art.css 共用說明

**檔案位置**：`bright/hero-art.css`

首頁與各產品頁 hero 右側的抽象數位插圖（分層玻璃面板）共用同一套 CSS，不重複撰寫。

### 使用方式
在需要 hero 插圖的頁面載入此 CSS，並使用以下 HTML 結構：
```html
<link rel="stylesheet" href="bright/hero-art.css" />

<div class="hero-art" aria-hidden="true">
  <div class="hero-art__stage">
    <div class="hero-art__grid"></div>
    <div class="hero-art__glow hero-art__glow--indigo"></div>
    <div class="hero-art__glow hero-art__glow--amber"></div>
    <div class="hero-art__panes">
      <!-- .hero-art__pane × N -->
    </div>
    <!-- 節點、連線等裝飾元素 -->
  </div>
</div>
```

### 設計原則
- 純裝飾、無產品 UI 文案，跨語系安全
- 輕微呼吸浮動（`heroBreath`）＋節點微閃（`heroNode`）動畫
- 尊重 `prefers-reduced-motion`，已在 CSS 內處理
- **不要**在頁面 `<style>` 重複定義任何 `.hero-art__*` 規則
