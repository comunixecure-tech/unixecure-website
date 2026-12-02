/* 最新消息整併資料：新聞、成功案例、影音、報告書、活動共用同一份。
   層級規則：上稿時只需要填 prods（產品代號，對應 catalog-data.js），產品類別、防護領域都由產品自動帶入。
   沒有對應產品的內容（例如活動、通則型新聞）才用 dom 補充防護領域，這類內容沒有產品類別。
   篩選列某一組的可選項目整站不到 2 種時，該組不顯示。
   cases／videos／reports／events 的 date 是原型暫定值，只用來排序「全部」頁籤。 */
window.UX_NEWSROOM = {
 "items": [
  {
   "id": "n1",
   "type": "news",
   "date": "2026-05-12",
   "title": "uniXecure 攜手主管機關推動公部門 G-SOC 2.0 升級",
   "desc": "強化跨部會威脅情資聯防能力，打造一體化資安韌性，並與行政院資安處協同建置跨部會事件通報機制，同步導入自動化派工與分級應變流程，大幅縮短從事件發現到跨機關協處完成的整體時間，並定期產出合規報告供主管機關查核。",
   "prods": [
    "raven"
   ],
   "link": "news-detail.html"
  },
  {
   "id": "n2",
   "type": "news",
   "date": "2026-04-28",
   "title": "RAVEN 監控中心通過 ISO 27701 隱私資訊管理驗證",
   "desc": "成為國內少數同時取得 ISO 27001 與 27701 雙證的資安維運廠商，強化個資保護與安全管理雙軌並行。",
   "prods": [
    "raven"
   ],
   "link": "news-detail.html"
  },
  {
   "id": "n3",
   "type": "news",
   "date": "2026-03-15",
   "title": "HEIS 全面升級 AI 行為意識分析引擎，導入跨語系情境模擬與主管儀表板整合功能更新版本說明",
   "desc": "以行為訊號量化員工資安意識，識別準確率提升 47%，並支援多語系報表輸出與主管儀表板整合。",
   "prods": [
    "heis"
   ],
   "link": "news-detail.html"
  },
  {
   "id": "n4",
   "type": "news",
   "date": "2026-02-20",
   "title": "SRMAS 新增雲端資源異常告警模組",
   "desc": "即時偵測雲端主機資源異常波動，結合告警規則引擎，降低誤報並縮短事件應變時間。",
   "prods": [
    "srmas"
   ],
   "link": "news-detail.html"
  },
  {
   "id": "n5",
   "type": "news",
   "date": "2025-12-09",
   "title": "LUCAS 跡證保存系統通過司法鑑識標準相容測試",
   "desc": "完成第三方鑑識工具相容性驗證，確保跡證保存鏈完整可供法遵佐證。",
   "prods": [
    "lucas"
   ],
   "link": "news-detail.html"
  },
  {
   "id": "n6",
   "type": "news",
   "date": "2025-10-30",
   "title": "uniXecure 資安監控維運中心通過 ISO 20000 續驗",
   "desc": "服務管理制度持續優化，維運 SLA 達成率連續三年超過 99.5%。",
   "prods": [
    "raven"
   ],
   "link": "news-detail.html"
  },
  {
   "id": "n7",
   "type": "news",
   "date": "2025-09-18",
   "title": "HEIS 攜手金融業者完成大規模社交工程演練",
   "desc": "涵蓋逾萬名員工的模擬釣魚演練，協助客戶掌握真實風險缺口並優化教育訓練。",
   "prods": [
    "heis"
   ],
   "link": "news-detail.html"
  },
  {
   "id": "n8",
   "type": "news",
   "date": "2025-08-05",
   "title": "uniXecure 出席資安大會分享公部門聯防實務",
   "desc": "分享跨機關資安事件協處經驗，探討 G-SOC 架構下的自動化應變流程。",
   "prods": [
    "raven"
   ],
   "link": "news-detail.html"
  },
  {
   "id": "n9",
   "type": "news",
   "date": "2025-06-22",
   "title": "SRMAS 支援多雲環境資源監控儀表板",
   "desc": "整合公有雲與地端資源監控視角，提供單一儀表板管理跨環境維運狀態。",
   "prods": [
    "srmas"
   ],
   "link": "news-detail.html"
  },
  {
   "id": "n10",
   "type": "news",
   "date": "2025-04-11",
   "title": "LUCAS 新版本強化日誌保存效能",
   "desc": "重新設計儲存架構，大量日誌寫入效能提升逾 2 倍，降低儲存成本。",
   "prods": [
    "lucas"
   ],
   "link": "news-detail.html"
  },
  {
   "id": "c1",
   "type": "case",
   "date": "2026-04-16",
   "title": "某政府機關導入 RAVEN 強化跨部會聯防監控",
   "desc": "透過 24 小時資安監控維運，整合跨部會威脅情資，事件平均應變時間縮短逾 60%。",
   "prods": [
    "raven"
   ],
   "ind": "政府/教育",
   "link": "cases-detail.html"
  },
  {
   "id": "c2",
   "type": "case",
   "date": "2026-03-10",
   "title": "某金融業者以 HEIS 提升員工資安意識",
   "desc": "導入行為分析與模擬釣魚演練，員工資安意識識別準確率大幅提升，降低社交工程風險。",
   "prods": [
    "heis"
   ],
   "ind": "金融",
   "link": "cases-detail.html"
  },
  {
   "id": "c3",
   "type": "case",
   "date": "2026-02-05",
   "title": "某製造業大廠以 SRMAS 監控雲端與地端資源",
   "desc": "整合多雲與地端維運視角，即時告警機制降低系統異常導致的產線中斷風險。",
   "prods": [
    "srmas"
   ],
   "ind": "一般製造",
   "link": "cases-detail.html"
  },
  {
   "id": "c4",
   "type": "case",
   "date": "2025-12-12",
   "title": "某金融機構以 LUCAS 完善跡證保存鏈",
   "desc": "建立符合法遵要求的日誌保存架構，協助內部稽核與法律訴訟佐證需求。",
   "prods": [
    "lucas"
   ],
   "ind": "金融",
   "link": "cases-detail.html"
  },
  {
   "id": "c5",
   "type": "case",
   "date": "2025-10-08",
   "title": "某醫療機構委託 RAVEN 進行全院資安監控",
   "desc": "因應病歷資料保護法規要求，建置全天候資安監控機制並定期產出合規報告。",
   "prods": [
    "raven"
   ],
   "ind": "醫療",
   "link": "cases-detail.html"
  },
  {
   "id": "c6",
   "type": "case",
   "date": "2025-09-03",
   "title": "某政府機關以 HEIS 執行全員資安教育訓練",
   "desc": "涵蓋逾千名公務人員的模擬演練與教育訓練，有效提升整體資安意識水準。",
   "prods": [
    "heis"
   ],
   "ind": "政府/教育",
   "link": "cases-detail.html"
  },
  {
   "id": "v1",
   "type": "video",
   "date": "2026-05-20",
   "title": "uniXecure 智慧資安科技服務總覽",
   "prods": [
    "raven"
   ],
   "vtype": "產品介紹",
   "dur": "04:20",
   "link": "https://www.youtube.com/@unixecure3203"
  },
  {
   "id": "v2",
   "type": "video",
   "date": "2026-04-02",
   "title": "走進 RAVEN：24 小時資安監控現場直擊",
   "prods": [
    "raven"
   ],
   "vtype": "維運直擊",
   "dur": "07:18",
   "link": "https://www.youtube.com/@unixecure3203"
  },
  {
   "id": "v3",
   "type": "video",
   "date": "2026-03-12",
   "title": "2026 台灣資安威脅態勢分析與因應策略",
   "prods": [
    "raven"
   ],
   "vtype": "趨勢分析",
   "dur": "12:05",
   "link": "https://www.youtube.com/@unixecure3203"
  },
  {
   "id": "v4",
   "type": "video",
   "date": "2026-02-18",
   "title": "HEIS 資安意識人因分析系統功能介紹",
   "prods": [
    "heis"
   ],
   "vtype": "產品介紹",
   "dur": "05:42",
   "link": "https://www.youtube.com/@unixecure3203"
  },
  {
   "id": "v5",
   "type": "video",
   "date": "2026-01-22",
   "title": "SRMAS 系統資源監控暨告警系統操作演示",
   "prods": [
    "srmas"
   ],
   "vtype": "產品介紹",
   "dur": "06:10",
   "link": "https://www.youtube.com/@unixecure3203"
  },
  {
   "id": "v6",
   "type": "video",
   "date": "2025-12-05",
   "title": "LUCAS 跡證保存系統合規應用場景",
   "prods": [
    "lucas"
   ],
   "vtype": "產品介紹",
   "dur": "05:03",
   "link": "https://www.youtube.com/@unixecure3203"
  },
  {
   "id": "v7",
   "type": "video",
   "date": "2025-11-14",
   "title": "社交工程演練實戰：從識別到防範",
   "prods": [
    "heis"
   ],
   "vtype": "趨勢分析",
   "dur": "09:37",
   "link": "https://www.youtube.com/@unixecure3203"
  },
  {
   "id": "v8",
   "type": "video",
   "date": "2025-10-02",
   "title": "跡證鑑識案例分享：從事件到結案",
   "prods": [
    "lucas"
   ],
   "vtype": "維運直擊",
   "dur": "08:12",
   "link": "https://www.youtube.com/@unixecure3203"
  },
  {
   "id": "v9",
   "type": "video",
   "date": "2025-09-09",
   "title": "雲端資源監控的下一步：多雲時代的挑戰",
   "prods": [
    "srmas"
   ],
   "vtype": "趨勢分析",
   "dur": "10:24",
   "link": "https://www.youtube.com/@unixecure3203"
  },
  {
   "id": "r1",
   "type": "report",
   "date": "2026-03-01",
   "title": "全域聯防終極指南",
   "prods": [],
   "rtype": "白皮書",
   "year": "2026",
   "link": "reports-detail.html",
   "dom": [
    "soc"
   ]
  },
  {
   "id": "r2",
   "type": "report",
   "date": "2026-02-01",
   "title": "RAVEN 資安監控維運中心技術架構白皮書",
   "prods": [
    "raven"
   ],
   "rtype": "技術文件",
   "year": "2026",
   "link": "reports-detail.html"
  },
  {
   "id": "r3",
   "type": "report",
   "date": "2026-01-15",
   "title": "HEIS 資安意識人因分析系統產品型錄",
   "prods": [
    "heis"
   ],
   "rtype": "產品型錄",
   "year": "2026",
   "link": "reports-detail.html"
  },
  {
   "id": "r4",
   "type": "report",
   "date": "2025-11-20",
   "title": "公部門 G-SOC 聯防架構導入指南",
   "prods": [
    "raven"
   ],
   "rtype": "白皮書",
   "year": "2025",
   "link": "reports-detail.html"
  },
  {
   "id": "r5",
   "type": "report",
   "date": "2025-09-10",
   "title": "SRMAS 系統資源監控暨告警系統技術手冊",
   "prods": [
    "srmas"
   ],
   "rtype": "技術文件",
   "year": "2025",
   "link": "reports-detail.html"
  },
  {
   "id": "r6",
   "type": "report",
   "date": "2025-07-05",
   "title": "LUCAS 跡證保存系統產品型錄",
   "prods": [
    "lucas"
   ],
   "rtype": "產品型錄",
   "year": "2025",
   "link": "reports-detail.html"
  },
  {
   "id": "r7",
   "type": "report",
   "date": "2025-05-12",
   "title": "2025 台灣企業資安意識調查報告",
   "prods": [
    "heis"
   ],
   "rtype": "白皮書",
   "year": "2025",
   "link": "reports-detail.html"
  },
  {
   "id": "r8",
   "type": "report",
   "date": "2025-03-18",
   "title": "跡證保存與法遵鑑識實務指引",
   "prods": [
    "lucas"
   ],
   "rtype": "技術文件",
   "year": "2025",
   "link": "reports-detail.html"
  },
  {
   "id": "e1",
   "type": "news",
   "date": "2026-08-18",
   "title": "從 GCB 到 EDR：政府機關資安合規實戰",
   "prods": [],
   "loc": "線上 Zoom",
   "link": "news-detail-event.html",
   "dom": [
    "app",
    "soc"
   ],
   "event": true,
   "desc": "活動地點：線上 Zoom，Webinar"
  },
  {
   "id": "e2",
   "type": "news",
   "date": "2026-09-02",
   "title": "uniXecure × CYBERSEC 資安年會：上市公司、金融業與公部門的中區進行式定位識與提前佈局、自評檢核兩大主題展區現場直擊",
   "prods": [],
   "loc": "南港展覽館",
   "link": "news-detail-event.html",
   "event": true,
   "desc": "活動地點：南港展覽館，實體展覽"
  },
  {
   "id": "e3",
   "type": "news",
   "date": "2026-09-25",
   "title": "資安太空號邀您一同探索數位宇宙",
   "prods": [],
   "loc": "線上直播",
   "link": "news-detail-event.html",
   "event": true,
   "desc": "活動地點：線上直播，Webinar"
  },
  {
   "id": "e4",
   "type": "news",
   "date": "2026-10-14",
   "title": "跡證保存與法遵鑑識實務工作坊：從日誌搜集、保存鏈完整性驗證到官司提供與官司案例解析的完整學習旅程",
   "prods": [
    "lucas"
   ],
   "loc": "台北場",
   "link": "news-detail-event.html",
   "event": true,
   "desc": "活動地點：台北場，教育訓練"
  },
  {
   "id": "e5",
   "type": "news",
   "date": "2026-05-12",
   "title": "2026 智慧城市資安高峰論壇",
   "prods": [],
   "loc": "台北世貿",
   "link": "news-detail-event.html",
   "event": true,
   "desc": "活動地點：台北世貿，實體展覽"
  },
  {
   "id": "e6",
   "type": "news",
   "date": "2026-04-08",
   "title": "HEIS 人因風險分析新版功能發表會",
   "prods": [
    "heis"
   ],
   "loc": "線上直播",
   "link": "news-detail-event.html",
   "event": true,
   "desc": "活動地點：線上直播，Webinar"
  },
  {
   "id": "e7",
   "type": "news",
   "date": "2026-03-21",
   "title": "公部門 G-SOC 聯防串接教育訓練",
   "prods": [
    "raven"
   ],
   "loc": "台中場",
   "link": "news-detail-event.html",
   "event": true,
   "desc": "活動地點：台中場，教育訓練"
  },
  {
   "id": "e8",
   "type": "news",
   "date": "2026-02-06",
   "title": "資安產業趨勢交流餐會",
   "prods": [],
   "loc": "台北君悅",
   "link": "news-detail-event.html",
   "event": true,
   "desc": "活動地點：台北君悅，實體展覽"
  }
 ]
};
