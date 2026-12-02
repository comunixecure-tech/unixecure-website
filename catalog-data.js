/* 產品總覽與解決方案共用資料：產品分「類別」與「防護領域」兩個維度，一個產品可屬多個領域 */
window.UX_CATALOG = {
 "cats": [
  {
   "key": "own",
   "name": "自研產品／檢測服務"
  },
  {
   "key": "service",
   "name": "自有資安服務"
  },
  {
   "key": "agency",
   "name": "代理產品"
  },
  {
   "key": "third",
   "name": "第三方平台／整合服務"
  },
  {
   "key": "invest",
   "name": "投資事業"
  }
 ],
 "domains": [
  {
   "key": "id",
   "name": "身分與存取",
   "line": "帳號登入、特權與無密碼驗證",
   "icon": "fa-id-badge"
  },
  {
   "key": "net",
   "name": "網路與零信任",
   "line": "微分段、存取控管與入侵防禦",
   "icon": "fa-network-wired"
  },
  {
   "key": "mail",
   "name": "郵件與人因",
   "line": "釣魚、BEC 與員工資安意識",
   "icon": "fa-envelope"
  },
  {
   "key": "app",
   "name": "應用與曝險",
   "line": "弱點、組態與攻擊面管理",
   "icon": "fa-bug"
  },
  {
   "key": "ot",
   "name": "工控與檔案交換",
   "line": "OT 可視性、USB 與檔案淨化",
   "icon": "fa-industry"
  },
  {
   "key": "pqc",
   "name": "密碼與後量子",
   "line": "PKI、金鑰、PQC 盤點與遷移",
   "icon": "fa-key"
  },
  {
   "key": "ai",
   "name": "AI 安全",
   "line": "生成式 AI 與 AI Agent 治理",
   "icon": "fa-robot"
  },
  {
   "key": "soc",
   "name": "偵測與維運",
   "line": "SOC、情資、自動化與跡證",
   "icon": "fa-tower-broadcast"
  }
 ],
 "products": [
  {
   "id": "authentrend",
   "name": "AuthenTrend",
   "sub": "ATKey 指紋 FIDO2 金鑰",
   "cat": "agency",
   "dom": [
    "id"
   ],
   "logo": "assets/agents/authentrend.png",
   "tag": "指紋一觸，無密碼登入。",
   "desc": "以指紋辨識結合 FIDO2／U2F 協定的硬體安全金鑰，提供多因素驗證與無密碼登入，有效抵禦帳密竊取與釣魚攻擊，完美支援零信任與遠距辦公。",
   "caps": [
    "FIDO2 指紋金鑰",
    "無密碼登入",
    "Entra ID／Windows 整合",
    "USB／NFC／BLE"
   ],
   "links": [
    {
     "type": "site",
     "label": "產品展示",
     "url": "https://fidoalliance.org/showcase/atkey-pro"
    },
    {
     "type": "pdf",
     "label": "型錄 PDF",
     "url": "https://mm.digikey.com/Volume0/opasdata/d220001/medias/docus/3850/ATKeyPro.pdf"
    },
    {
     "type": "video",
     "label": "ATKey.Pro",
     "url": "https://www.youtube.com/watch?v=jSVUKUubHiY"
    },
    {
     "type": "video",
     "label": "ATKey.Card 無密碼",
     "url": "https://www.youtube.com/watch?v=mBZ9W_y6L8Y"
    }
   ],
   "logoDark": "assets/agents-white/authentrend-white.png"
  },
  {
   "id": "cellopoint",
   "name": "Cellopoint",
   "sub": "SEG 郵件安全閘道器／COP 雲端郵件防護",
   "cat": "agency",
   "dom": [
    "mail"
   ],
   "logo": "assets/agents/cellopoint.png",
   "tag": "惡意郵件，在抵達信箱前就攔下。",
   "desc": "多層掃描結合 AI 偵測，攔阻釣魚郵件、惡意附件、勒索郵件與商務郵件詐騙（BEC），可部署於地端、VM 或公有雲，同時補強 Microsoft 365 與 Google Workspace 的郵件防護。",
   "caps": [
    "AI 釣魚偵測",
    "BEC 變臉詐騙防護",
    "APT URL／File 防護",
    "郵件歸檔與 DLP"
   ],
   "links": [
    {
     "type": "site",
     "label": "官網：SEG 郵件安全閘道器",
     "url": "https://www.cellopoint.com/seg?lang=zh"
    },
    {
     "type": "pdf",
     "label": "產品組合 PDF",
     "url": "https://www.cellopoint.com/_files/ugd/5f5fb0_81f85077e917481ca2faecfe3d5a6577.pdf"
    },
    {
     "type": "pdf",
     "label": "SEG 型錄 PDF",
     "url": "https://www.cellopoint.com/_files/ugd/5f5fb0_92543ffebca34aabbdb6b7a18d195fab.pdf"
    },
    {
     "type": "video",
     "label": "郵件統一威脅管理",
     "url": "https://www.youtube.com/watch?v=ymAyX8mdz_Y"
    }
   ],
   "logoDark": "assets/agents-white/cellopoint-white.png"
  },
  {
   "id": "claroty",
   "name": "Claroty",
   "sub": "xDome 網實系統（CPS）資安平台",
   "cat": "agency",
   "dom": [
    "ot"
   ],
   "logo": "assets/agents/claroty.png",
   "tag": "看見產線上的每一台設備。",
   "desc": "專為 OT／ICS 工控環境打造，提供設備資產盤點、網路流量監控、異常行為偵測與威脅識別，讓製造場域與關鍵基礎設施的工控網路全面可視、風險可控。",
   "caps": [
    "OT 資產盤點",
    "弱點與風險管理",
    "網路防護政策",
    "威脅偵測"
   ],
   "links": [
    {
     "type": "site",
     "label": "官網",
     "url": "https://claroty.com/"
    },
    {
     "type": "pdf",
     "label": "xDome 型錄 PDF",
     "url": "https://web-assets.claroty.com/resource-downloads/xdome_ds_0123.pdf"
    },
    {
     "type": "video",
     "label": "xDome 總覽（繁中）",
     "url": "https://www.youtube.com/watch?v=fJXfITilBJs"
    },
    {
     "type": "video",
     "label": "xDome Overview",
     "url": "https://www.youtube.com/watch?v=eGvoMWONyCU"
    }
   ],
   "logoDark": "assets/agents-white/claroty-white.png"
  },
  {
   "id": "delinea",
   "name": "Delinea",
   "sub": "Secret Server 特權帳號管理（PAM）",
   "cat": "agency",
   "dom": [
    "id",
    "ai"
   ],
   "logo": "assets/agents/delinea.png",
   "tag": "高權限帳號，集中保管、全程留痕。",
   "desc": "集中管理高權限帳號與密碼保管，結合權限申請、即時（JIT）授權、操作錄影與稽核追蹤，防範內部濫權與帳號外洩，也能管住 AI Agent 使用的機敏憑證。",
   "caps": [
    "特權密碼保管庫",
    "自動輪替",
    "Session 錄影",
    "JIT 授權"
   ],
   "links": [
    {
     "type": "pdf",
     "label": "型錄 PDF：Secret Server",
     "url": "https://delinea.com/hubfs/Delinea/datasheets/delinea-datasheet-secret-server.pdf"
    },
    {
     "type": "site",
     "label": "官方文件",
     "url": "https://docs.delinea.com/ss/start.htm"
    },
    {
     "type": "video",
     "label": "Vault 功能示範",
     "url": "https://www.youtube.com/watch?v=4lSH7ien0a4"
    },
    {
     "type": "video",
     "label": "零常駐特權 JIT",
     "url": "https://www.youtube.com/watch?v=LJQ3fgA3WFY"
    }
   ],
   "logoDark": "assets/agents-white/delinea-white.png"
  },
  {
   "id": "elock",
   "name": "e-Lock",
   "sub": "電子簽署與文件簽核",
   "cat": "agency",
   "dom": [
    "pqc",
    "id"
   ],
   "logo": "assets/agents/elock.png",
   "tag": "簽署流程數位化，身分與文件都可信。",
   "desc": "提供電子簽署與文件簽核解決方案，涵蓋桌面、伺服器與網頁簽署，透過 API／SDK 整合既有系統，完成文件簽署、流程追蹤與簽署者身分驗證。",
   "caps": [
    "電子／數位簽章",
    "簽核流程追蹤",
    "API／SDK 整合",
    "稽核軌跡與時戳"
   ],
   "links": [
    {
     "type": "site",
     "label": "官網",
     "url": "https://elock.com/"
    }
   ]
  },
  {
   "id": "entrust",
   "name": "Entrust",
   "sub": "PKI、憑證生命週期與 nShield HSM",
   "cat": "agency",
   "dom": [
    "pqc",
    "id"
   ],
   "logo": "assets/agents/entrust.png",
   "tag": "數位信任的根基，從金鑰到憑證。",
   "desc": "提供 PKI、憑證生命週期管理、金鑰管理與 nShield 硬體安全模組，應用於使用者身分驗證、裝置信任、資料保護與安全通訊；Cryptographic Security Platform 更把加密資產治理與 PQC 轉型整合在同一平台。",
   "caps": [
    "PKI／PKIaaS",
    "憑證生命週期管理",
    "nShield HSM",
    "加密資產治理"
   ],
   "links": [
    {
     "type": "video",
     "label": "CSP 總覽示範",
     "url": "https://www.youtube.com/watch?v=ZZnHRxzCr-c"
    },
    {
     "type": "video",
     "label": "Cryptographic Security Platform",
     "url": "https://www.youtube.com/watch?v=7TkAE4CyWEk"
    },
    {
     "type": "pdf",
     "label": "PKIaaS 型錄 PDF",
     "url": "https://www.entrust.com/de/sites/default/files/2026-03/csp-pki-as-a-service-ds.pdf"
    },
    {
     "type": "site",
     "label": "nShield 整合文件",
     "url": "https://nshielddocs.entrust.com/interops-docs/entrust-pki-hub/intro.html"
    }
   ],
   "shot": "assets/catalog/shots/entrust.jpg",
   "logoDark": "assets/agents-white/entrust-white.png"
  },
  {
   "id": "illumio",
   "name": "Illumio",
   "sub": "Segmentation 零信任微分段",
   "cat": "agency",
   "dom": [
    "net"
   ],
   "logo": "assets/agents/illumio.svg",
   "tag": "攻擊者進得來，也走不動。",
   "desc": "以微分段技術細緻控管工作負載與系統間連線，即時呈現流量地圖，限制攻擊者在內網橫向移動，把勒索軟體的擴散範圍縮到最小。",
   "caps": [
    "流量可視地圖",
    "工作負載微分段",
    "勒索軟體圍堵",
    "混合雲一致政策"
   ],
   "links": [
    {
     "type": "site",
     "label": "官網：Breach Containment 平台",
     "url": "https://www.illumio.com/platform"
    },
    {
     "type": "site",
     "label": "微分段說明",
     "url": "https://www.illumio.com/glossary/microsegmentation"
    },
    {
     "type": "video",
     "label": "Illumio Endpoint 示範",
     "url": "https://www.youtube.com/watch?v=pEHVRBaKjM4"
    },
    {
     "type": "video",
     "label": "CloudSecure 示範",
     "url": "https://www.youtube.com/watch?v=Y5Z2fH7HkEM"
    }
   ],
   "shot": "assets/catalog/shots/illumio_map.jpg",
   "logoDark": "assets/agents-white/illumio-white.svg"
  },
  {
   "id": "invicti",
   "name": "Invicti",
   "sub": "Web 與 API 應用程式安全測試（DAST）",
   "cat": "agency",
   "dom": [
    "app"
   ],
   "logo": "assets/agents/invicti.png",
   "tag": "找出真正可被利用的弱點。",
   "desc": "自動掃描 Web 應用程式與 API，以 Proof-Based Scanning 驗證 SQL Injection、XSS、驗證缺陷等常見漏洞，並探索影子 API，協助開發與資安團隊在上線前完成修補。",
   "caps": [
    "DAST 動態掃描",
    "API 探索與測試",
    "Proof-Based 驗證",
    "CI/CD 整合"
   ],
   "links": [
    {
     "type": "site",
     "label": "平台總覽",
     "url": "https://www.invicti.com/platform-overview"
    },
    {
     "type": "site",
     "label": "DAST 產品頁",
     "url": "https://invicti.com/product/dast"
    },
    {
     "type": "video",
     "label": "Enterprise 示範",
     "url": "https://www.youtube.com/watch?v=Xdxtl9QxeKY"
    },
    {
     "type": "video",
     "label": "60 秒完成掃描設定",
     "url": "https://www.youtube.com/shorts/OJ6yKfYzjCQ"
    }
   ],
   "logoDark": "assets/agents-white/invicti-white.png"
  },
  {
   "id": "neithnet",
   "name": "NeithNet",
   "sub": "騰曜網路科技 威脅偵測與事件分析",
   "cat": "agency",
   "dom": [
    "soc"
   ],
   "logo": "assets/agents/neithnet.png",
   "tag": "在地情資，提早一步看見威脅。",
   "desc": "以台灣在地威脅情資為核心，提供網路流量分析、威脅偵測與事件分析，搭配代管式偵測與回應（MDR）與 DNS 安全，協助企業及早發現並處置惡意行為。",
   "caps": [
    "在地威脅情資",
    "網路流量分析",
    "MDR 代管偵測",
    "DNS 安全"
   ],
   "links": [
    {
     "type": "media",
     "label": "CYBERSEC 參展頁",
     "url": "https://cybersec.ithome.com.tw/2025/en/exhibition-page/2826"
    },
    {
     "type": "media",
     "label": "NEITHSeeker MDR",
     "url": "https://cybersec.ithome.com.tw/2024/en/product-page/3026"
    },
    {
     "type": "media",
     "label": "NEITHViewer 流量分析",
     "url": "https://cybersec.ithome.com.tw/2024/en/product-page/3024"
    }
   ]
  },
  {
   "id": "opswat",
   "name": "OPSWAT",
   "sub": "MetaDefender CDR 與可攜媒體防護",
   "cat": "agency",
   "dom": [
    "ot",
    "app"
   ],
   "logo": "assets/agents/opswat.svg",
   "tag": "每一個檔案，進門前先淨化。",
   "desc": "以內容去武裝與重建（Deep CDR）、多引擎掃描、檔案弱點檢測與裝置合規檢查，加上 SBOM 軟體物料清單管理，守住檔案交換、USB 使用與第三方套件帶來的供應鏈風險。",
   "caps": [
    "Deep CDR 淨化",
    "多引擎掃描",
    "MetaDefender Kiosk",
    "SBOM 管理"
   ],
   "links": [
    {
     "type": "site",
     "label": "官網：MetaDefender Kiosk",
     "url": "https://www.opswat.com/products/metadefender/kiosk"
    },
    {
     "type": "pdf",
     "label": "Kiosk 型錄 PDF",
     "url": "https://static.opswat.com/uploads/files/MetaDefender-Kiosk-Brochure-EN.pdf"
    },
    {
     "type": "video",
     "label": "Kiosk 集中管理",
     "url": "https://www.youtube.com/watch?v=ivvmYvmdzPo"
    },
    {
     "type": "video",
     "label": "L1001 OT 場域",
     "url": "https://www.youtube.com/watch?v=Pl93pOchw3U"
    }
   ]
  },
  {
   "id": "rapid7",
   "name": "Rapid7",
   "sub": "Command Platform 曝險管理與偵測回應",
   "cat": "agency",
   "dom": [
    "app",
    "soc"
   ],
   "logo": "assets/agents/rapid7.png",
   "tag": "從端點到雲端，曝險一次看清。",
   "desc": "整合弱點與曝險管理、攻擊面盤點、雲端安全、威脅偵測與回應及安全流程自動化，依資產脈絡與可利用性排定修補優先序，讓修補資源用在刀口上。",
   "caps": [
    "曝險管理",
    "攻擊面盤點",
    "修補優先排序",
    "偵測與回應"
   ],
   "links": [
    {
     "type": "site",
     "label": "Command Platform 介紹",
     "url": "https://www.rapid7.com/blog/post/2024/08/05/introducing-the-rapid7-command-platform/"
    },
    {
     "type": "site",
     "label": "CTEM 解決方案",
     "url": "https://www.rapid7.com/campaign/continuous-threat-exposure-management-ctem-solution/"
    },
    {
     "type": "video",
     "label": "Exposure Command",
     "url": "https://www.youtube.com/watch?v=LbHH7_QcB5o"
    }
   ],
   "logoDark": "assets/agents-white/rapid7-white.png",
   "items": [
    {
     "name": "InsightAppSec",
     "sub": "網站應用程式安全防護",
     "tag": "Cybersecurity 資安",
     "group": "cyber"
    },
    {
     "name": "InsightCloudSec",
     "sub": "雲端資安解決方案",
     "tag": "雲端安全",
     "group": "cloud"
    },
    {
     "name": "InsightIDR",
     "sub": "XDR + SIEM 解決方案",
     "tag": "Cybersecurity 資安",
     "href": "brand-product-detail.html",
     "group": "cyber"
    },
    {
     "name": "Threat Command",
     "sub": "外部威脅情資解決方案",
     "tag": "Cybersecurity 資安",
     "group": "cyber"
    },
    {
     "name": "Metasploit Pro",
     "sub": "滲透測試工具",
     "tag": "滲透測試",
     "group": "vuln"
    },
    {
     "name": "Nexpose",
     "sub": "弱點掃描管理系統",
     "tag": "弱點管理",
     "group": "vuln"
    }
   ],
   "slogan": "The world's only practitioner-first security solutions are here",
   "itemGroups": [
    {
     "key": "cyber",
     "name": "Cybersecurity 資安"
    },
    {
     "key": "cloud",
     "name": "雲端安全"
    },
    {
     "key": "vuln",
     "name": "弱點與滲透測試"
    }
   ],
   "related": [
    {
     "type": "case",
     "title": "某金融業者導入 Rapid7 InsightIDR，強化跨環境威脅偵測與應變效率",
     "date": "",
     "thumb": "assets/placeholder-case-pic-1.png"
    },
    {
     "type": "video",
     "title": "Rapid7 InsightAppSec 產品介紹",
     "date": "",
     "thumb": "assets/placeholder-video-thumb-2.png"
    },
    {
     "type": "event",
     "title": "滲透測試實務工作坊",
     "date": "2026 / 10 / 02",
     "thumb": "assets/placeholder/ph-07.avif"
    },
    {
     "type": "event",
     "title": "Rapid7 資安趨勢論壇：從偵測到應變",
     "date": "2026 / 09 / 10",
     "thumb": "assets/placeholder/ph-13.avif"
    },
    {
     "type": "news",
     "title": "Rapid7 發布年度威脅情資報告，揭露常見攻擊路徑",
     "date": "2026 / 06 / 12",
     "thumb": "assets/placeholder/ph-06.avif"
    },
    {
     "type": "case",
     "title": "某製造業者以 Nexpose 建立全廠區資產弱點盤點與修補流程",
     "date": "",
     "thumb": "assets/placeholder-case-pic-2.png"
    },
    {
     "type": "video",
     "title": "雲端資安治理實務分享",
     "date": "",
     "thumb": "assets/placeholder-video-thumb.png"
    },
    {
     "type": "video",
     "title": "滲透測試導入案例解析",
     "date": "",
     "thumb": "assets/placeholder-video-thumb-3.png"
    },
    {
     "type": "news",
     "title": "uniXecure 攜手 Rapid7 舉辦雲端安全實戰工作坊",
     "date": "2026 / 05 / 03",
     "thumb": "assets/placeholder/ph-01.avif"
    },
    {
     "type": "news",
     "title": "InsightCloudSec 新增多雲態勢管理功能",
     "date": "2026 / 03 / 21",
     "thumb": "assets/placeholder/ph-04.avif"
    }
   ]
  },
  {
   "id": "recordedfuture",
   "name": "Recorded Future",
   "sub": "Intelligence Graph® 威脅情資平台",
   "cat": "agency",
   "dom": [
    "soc"
   ],
   "logo": "assets/agents/recordedfuture.svg",
   "tag": "全球威脅，先一步知道。",
   "desc": "蒐集、分析並關聯外部威脅情資，掌握惡意 IP、惡意網域、勒索組織、暗網情資與攻擊趨勢，以風險評分協助企業提升預警、事件研判與防禦決策速度。",
   "caps": [
    "Intelligence Graph",
    "風險評分",
    "暗網與品牌監控",
    "第三方風險"
   ],
   "links": [
    {
     "type": "site",
     "label": "平台總覽",
     "url": "https://recordedfuture.com/platform"
    },
    {
     "type": "site",
     "label": "Intelligence Graph",
     "url": "https://recordedfuture.com/platform/intelligence-graph"
    },
    {
     "type": "video",
     "label": "認識 Recorded Future",
     "url": "https://www.youtube.com/watch?v=Cc18PBW1Dfo"
    },
    {
     "type": "video",
     "label": "SOC 情資平台",
     "url": "https://www.youtube.com/watch?v=ppoFmE_OSfY"
    }
   ]
  },
  {
   "id": "tufin",
   "name": "Tufin",
   "sub": "Orchestration Suite 防火牆政策管理",
   "cat": "agency",
   "dom": [
    "net"
   ],
   "logo": "assets/agents/tufin.png",
   "tag": "多品牌防火牆，一個畫面管到底。",
   "desc": "統一管理多品牌防火牆與網路設備規則，分析網路存取與變更風險，自動化政策清理與變更流程，降低錯誤設定，並大幅提升合規與稽核效率。",
   "caps": [
    "多品牌規則集中管理",
    "變更自動化",
    "風險與合規分析",
    "稽核報表"
   ],
   "links": [
    {
     "type": "site",
     "label": "官網：Orchestration Suite",
     "url": "https://tufin.com/tufin-orchestration-suite"
    },
    {
     "type": "pdf",
     "label": "產品手冊 PDF",
     "url": "https://lp.tufin.com/rs/769-ICF-145/images/tufin-orchestration-suite-brochure.pdf"
    },
    {
     "type": "video",
     "label": "SecureTrack 總覽",
     "url": "https://www.wwt.com/video/tufin-securetrack-overview"
    }
   ]
  },
  {
   "id": "upas",
   "name": "台眾 UPAS",
   "sub": "UPAS NOC 內網管理整合平台",
   "cat": "agency",
   "dom": [
    "net",
    "app"
   ],
   "logo": "assets/catalog/logos/upas.png",
   "tag": "內網裝置，接上來就看得到。",
   "desc": "多模組資安與 IT 管理平台，涵蓋網路存取控制（NAC）、IP 管理、資產盤點、弱點掃描與修補、組態／GCB 檢測、身分驗證與行動裝置管理，模組可依需求彈性組合。",
   "caps": [
    "NAC 網路存取控制",
    "IP／資產管理",
    "GCB 組態檢測",
    "修補與 MDM"
   ],
   "links": [
    {
     "type": "site",
     "label": "官網",
     "url": "https://www.upas-corp.com/"
    },
    {
     "type": "media",
     "label": "CYBERSEC 參展頁",
     "url": "https://cybersec.ithome.com.tw/2025/exhibition-page/2639"
    }
   ]
  },
  {
   "id": "keypasco",
   "name": "來毅 Keypasco",
   "sub": "多因素身分認證（MFA）",
   "cat": "agency",
   "dom": [
    "id"
   ],
   "logo": "assets/catalog/logos/keypasco.png",
   "tag": "綁定設備，登入就是本人。",
   "desc": "結合裝置特徵、地理位置與多元驗證因子確認使用者身分，以專利雙通道認證架構抵禦中間人與釣魚攻擊，提供完整 API，快速整合既有系統。",
   "caps": [
    "設備綁定認證",
    "雙通道架構",
    "風險引擎",
    "PKI 簽章"
   ],
   "links": [
    {
     "type": "site",
     "label": "官網",
     "url": "https://www.keypasco.com/"
    },
    {
     "type": "media",
     "label": "CIO Taiwan 報導",
     "url": "https://www.cio.com.tw/?p=87959"
    }
   ]
  },
  {
   "id": "rapixus",
   "name": "瑞思 Rapixus",
   "sub": "RapixEngine 資產與組態管理",
   "cat": "agency",
   "dom": [
    "app"
   ],
   "logo": "assets/catalog/logos/rapixus.png",
   "tag": "GCB／FCB 合規，一個中控搞定。",
   "desc": "RapixEngine 資產與組態管理平台，涵蓋政府組態基準（GCB）與金融業組態基準（FCB）檢測、VANS 弱點通報與修補、智慧分流軟體派送與端點管控，另提供零信任與 MDR 方案。",
   "caps": [
    "GCB／FCB 檢測",
    "VANS 弱點通報",
    "智慧分流派送",
    "端點管控"
   ],
   "links": [
    {
     "type": "media",
     "label": "CYBERSEC 參展頁",
     "url": "https://cybersec.ithome.com.tw/2025/en/exhibition-page/2683"
    },
    {
     "type": "media",
     "label": "GCB／FCB 合規檢測",
     "url": "https://cybersec.ithome.com.tw/2024/en/product-page/3243"
    },
    {
     "type": "media",
     "label": "工商時報報導",
     "url": "https://www.ctee.com.tw/news/20240829700807-431202"
    }
   ]
  },
  {
   "id": "zscaler",
   "name": "Zscaler",
   "sub": "Zero Trust Exchange × AI Security",
   "cat": "agency",
   "dom": [
    "net",
    "ai",
    "id"
   ],
   "logo": "assets/catalog/logos/zscaler.png",
   "tag": "人連 AI、人連應用，全程零信任。",
   "desc": "透過 ZIA 控管網際網路與 SaaS 流量，ZPA 以零信任方式存取內部應用；AI Security 讓企業看見生成式 AI 的使用狀況，管理 AI 存取與敏感資料外洩，並涵蓋 AI 應用上線前測試與執行期間的輸入／輸出防護。",
   "caps": [
    "ZIA 上網安全",
    "ZPA 零信任存取",
    "AI 存取與 DLP",
    "AI Guard／Red Teaming"
   ],
   "links": [
    {
     "type": "site",
     "label": "產品 FAQ：AI Security",
     "url": "https://www.zscaler.com/learn/products-and-solution-faq"
    },
    {
     "type": "pdf",
     "label": "Zero Trust 一覽 PDF",
     "url": "https://www.zscaler.com/resources/brochures/zero-trust-for-users-at-a-glance.pdf"
    },
    {
     "type": "video",
     "label": "AI 與資料安全整合",
     "url": "https://www.youtube.com/watch?v=-9Pb5bvFu_g"
    },
    {
     "type": "video",
     "label": "AI Guard 守護 RAG",
     "url": "https://www.youtube.com/watch?v=ddwtuyJESQI"
    }
   ],
   "shot": "assets/catalog/shots/zscaler.jpg",
   "logoDark": "assets/catalog/logos/zscaler-white.png"
  },
  {
   "id": "vulcan",
   "name": "AIFT Vulcan",
   "sub": "Attack × Protect × Harness 生成式 AI 安全",
   "cat": "agency",
   "dom": [
    "ai"
   ],
   "logo": "assets/catalog/logos/vulcan.png",
   "tag": "AI 上線前先攻擊，上線後全程守。",
   "desc": "Vulcan Attack 以自動化紅隊測試辨識提示注入、越獄與資料外洩；Vulcan Protect 監控 AI 輸入與輸出、管理安全護欄；Vulcan Harness 盤點並監控 AI Agent 與工具呼叫，依身分、權限與業務規則控管行動，高風險操作交由人工核准。",
   "caps": [
    "AI 紅隊自動化",
    "執行階段護欄",
    "AI Agent 行為治理",
    "多語系風險模擬"
   ],
   "links": [
    {
     "type": "site",
     "label": "官網",
     "url": "https://www.vulcanlab.ai"
    },
    {
     "type": "site",
     "label": "AWS Marketplace：Vulcan Attack",
     "url": "https://aws.amazon.com/marketplace/pp/prodview-2bstw4jkuwwno"
    },
    {
     "type": "media",
     "label": "iThome 新聞稿",
     "url": "https://www.ithome.com.tw/pr/174189"
    },
    {
     "type": "media",
     "label": "DIGITIMES 報導",
     "url": "https://www.digitimes.com.tw/tech/dt/n/shwnws.asp?CnlID=13&id=735952"
    }
   ],
   "shot": "assets/catalog/shots/vulcan.webp",
   "logoDark": "assets/catalog/logos/vulcan-white.png"
  },
  {
   "id": "tippingpoint",
   "name": "Trend Micro TippingPoint",
   "sub": "Threat Protection System 入侵防禦",
   "cat": "agency",
   "dom": [
    "net"
   ],
   "logo": "assets/catalog/logos/tippingpoint.png",
   "tag": "漏洞還沒修，先用虛擬修補擋住。",
   "desc": "線上即時檢測網路流量，結合深度封包檢查、Zero Day Initiative（ZDI）弱點情資與 Digital Vaccine 防護規則，阻擋漏洞利用與惡意流量，以虛擬修補守住尚未更新的系統。",
   "caps": [
    "NGIPS 線上防禦",
    "ZDI 弱點情資",
    "Digital Vaccine",
    "虛擬修補"
   ],
   "links": [
    {
     "type": "site",
     "label": "官網：TippingPoint",
     "url": "https://www.trendmicro.com/en_sg/business/products/network/intrusion-prevention.html"
    },
    {
     "type": "pdf",
     "label": "TPS 家族型錄 PDF",
     "url": "https://resources.trendmicro.com/rs/945-CXD-062/images/TippingPoint_Threat_Protection_System_Family.pdf"
    },
    {
     "type": "video",
     "label": "Digital Vaccine",
     "url": "https://www.youtube.com/watch?v=r-j48rVNMrk"
    }
   ]
  },
  {
   "id": "chelpis",
   "name": "池安量子 CHELPIS",
   "sub": "PQScan 密碼資產盤點",
   "cat": "agency",
   "dom": [
    "pqc"
   ],
   "logo": "assets/agents/chelpis.png",
   "tag": "現在攔截，未來解密——先把密碼找出來。",
   "desc": "PQScan 專注密碼資產盤點與後量子遷移準備度評估，涵蓋 IP／URL、網域、封包、IPsec／VPN、原始碼與檔案等檢視情境，分析金鑰交換、憑證、加密套件與簽章演算法，產出準備度分數、風險發現與優先改善建議。",
   "caps": [
    "六種掃描方式",
    "KEX／PKI 分析",
    "準備度評分",
    "Top 5 改善建議"
   ],
   "links": [
    {
     "type": "media",
     "label": "NIST CAVP 驗證新聞",
     "url": "https://www.ithome.com.tw/pr/169765"
    },
    {
     "type": "media",
     "label": "PQMP 遷移方案",
     "url": "https://cybersec.ithome.com.tw/2024/en/product-page/3453"
    },
    {
     "type": "media",
     "label": "智慧資安 × 池安 合作",
     "url": "https://www.ctee.com.tw/news/20260429701998-430502"
    }
   ],
   "shot": "assets/catalog/shots/pqscan.jpg",
   "logoDark": "assets/agents/chelpis-white.png"
  },
  {
   "id": "janus",
   "name": "Janus 一安智能",
   "sub": "零信任網路存取與微分段",
   "cat": "invest",
   "dom": [
    "net"
   ],
   "logo": "assets/catalog/logos/janus.png",
   "tag": "認得每一台裝置，只放行該走的路。",
   "desc": "以零信任網路存取控管與微分段為定位，識別裝置通訊行為並設定存取政策，限制未授權連線與內網橫向移動，適用於工控與關鍵基礎設施等場域。",
   "caps": [
    "裝置行為識別",
    "零信任存取政策",
    "內網微分段",
    "工控場域適用"
   ],
   "links": [
    {
     "type": "media",
     "label": "Taiwan News 報導",
     "url": "https://www.taiwannews.com.tw/news/6032579"
    }
   ]
  },
  {
   "id": "qatlas",
   "name": "Q-Atlas",
   "sub": "後量子密碼遷移管理平台",
   "cat": "own",
   "dom": [
    "pqc"
   ],
   "logo": "assets/catalog/logos/qatlas.png",
   "tag": "盤點、排序、時程，一路追到遷移完成。",
   "desc": "對齊金管會《後量子密碼遷移參考指引》的盤點、排序與時程三項要求：彙整多套工具掃描結果與問卷，自動歸戶到應用系統並判定量子安全等級；依 11 個面向評分量子風險與遷移難度，排出遷移波次與時程，逾期即時告警，一鍵產出治理報告與 CycloneDX CBOM。",
   "caps": [
    "多來源彙整歸戶",
    "PQC 等級判定",
    "11 面向風險評分",
    "CycloneDX CBOM"
   ],
   "links": [
    {
     "type": "media",
     "label": "智慧資安 × 池安 合作報導",
     "url": "https://www.ctee.com.tw/news/20260429701998-430502"
    }
   ],
   "shot": "assets/catalog/shots/pqc_map.jpg"
  },
  {
   "id": "heis",
   "name": "HEIS",
   "sub": "人因資安風險管理",
   "cat": "own",
   "dom": [
    "mail"
   ],
   "logo": "assets/products/HEIS.svg",
   "tag": "最後一道防線，是人。",
   "desc": "提供員工資安意識訓練、釣魚郵件模擬演練、訓練成效評估與高風險人員識別，以量化指標追蹤改善成效，建立「訓練 → 演練 → 評估 → 改善」的人因防護閉環；與 uberAgent 從「人」與「機器」兩個維度強化縱深防護。",
   "caps": [
    "釣魚演練",
    "意識訓練",
    "成效量化",
    "高風險人員識別"
   ],
   "links": [
    {
     "type": "video",
     "label": "HEIS 年底公司資安展",
     "url": "",
     "soon": true
    },
    {
     "type": "media",
     "label": "智慧資安「資安心」方案報導",
     "url": "https://uanalyze.com.tw/articles/6549334352"
    }
   ],
   "shot": "assets/products/heis-dashboard-shot.png",
   "href": "heis.html",
   "logoDark": "assets/products/HEIS-white.svg"
  },
  {
   "id": "sesc",
   "name": "SESC",
   "sub": "雲端郵件安全防護平台",
   "cat": "own",
   "dom": [
    "mail"
   ],
   "logo": "assets/catalog/logos/sesc.png",
   "tag": "雲端郵件，多一層專屬防護。",
   "desc": "結合郵件過濾、異常分析與威脅偵測，因應郵件釣魚、惡意附件、帳號濫用與郵件型攻擊，以雲端服務形式快速導入，強化日常溝通安全。",
   "caps": [
    "雲端郵件過濾",
    "異常行為分析",
    "惡意附件偵測",
    "帳號濫用告警"
   ],
   "links": []
  },
  {
   "id": "lucas",
   "name": "LUCAS",
   "sub": "數位跡證留存與事件調查",
   "cat": "own",
   "dom": [
    "soc"
   ],
   "logo": "assets/products/LUCAS.svg",
   "tag": "事件發生後，證據都在。",
   "desc": "Autonomous SOC 第一層的日誌平台，是第一現場的真相：集中彙整跨伺服器、網路與應用系統的日誌，依合規要求長期保存、事件可追溯，並以關聯查詢串起網路與日誌全貌，供事後調查、稽核與 XSIAM 關聯分析使用。",
   "caps": [
    "集中彙整日誌",
    "合規長期保存",
    "關聯查詢",
    "事件追溯"
   ],
   "links": [
    {
     "type": "video",
     "label": "LUCAS 2026 資安展",
     "url": "",
     "soon": true
    },
    {
     "type": "video",
     "label": "LUCAS × uberAgent 聯防",
     "url": "",
     "soon": true
    }
   ],
   "logoDark": "assets/products/LUCAS-white.svg"
  },
  {
   "id": "raven",
   "name": "RAVEN",
   "sub": "曝險分析與可視化平台",
   "cat": "own",
   "dom": [
    "app",
    "soc"
   ],
   "logo": "assets/products/RAVEN.svg",
   "tag": "資產、軟體、弱點，一張圖排好先後。",
   "desc": "Autonomous SOC 第三層的風險視覺化平台，帶企業從「事件救火」走向「曝險治理」：整合多維度數據，以裝置風險分數、軟體 × 弱點曝險關聯圖、CVE 清單（CVSS／KEV 分級）量化風險等級，並由智能助理建議優先處理順序。",
   "caps": [
    "裝置風險分數",
    "軟體 × 弱點關聯圖",
    "CVSS／KEV 分級",
    "智能助理排序"
   ],
   "links": [
    {
     "type": "video",
     "label": "RAVEN 年底公司資安展",
     "url": "",
     "soon": true
    }
   ],
   "shot": "assets/products/raven-dashboard.png",
   "href": "raven.html",
   "logoDark": "assets/products/RAVEN-white.svg"
  },
  {
   "id": "srmas",
   "name": "SRMAS",
   "sub": "系統資源監控管理平台",
   "cat": "own",
   "dom": [
    "soc"
   ],
   "logo": "assets/products/SRMAS.svg",
   "tag": "系統狀態一目了然，異常即時掌握。",
   "desc": "智慧資安自主研發的系統資源監控管理平台，為 MOC 資安監控維運服務的主力產品之一，與 HEIS、SESC 並列，以訂閱式服務提供政府與中小企業持續的系統監控與維運管理，搭配智慧資安監控團隊，串起人員意識到威脅監控的完整防護。",
   "caps": [
    "系統資源監控",
    "異常即時告警",
    "訂閱式服務",
    "MOC 維運整合"
   ],
   "links": [
    {
     "type": "media",
     "label": "CIO Taiwan：MOC 四大主力產品",
     "url": "https://www.cio.com.tw/?p=61289"
    }
   ],
   "logoDark": "assets/products/SRMAS-white.svg"
  },
  {
   "id": "uberagent",
   "name": "uberAgent",
   "sub": "Citrix 端點可觀測性（UXM／ESA）",
   "cat": "third",
   "dom": [
    "soc"
   ],
   "logo": "assets/catalog/logos/uberagent.png",
   "tag": "端點體驗與安全，一個代理看兩面。",
   "desc": "蒐集裝置效能、使用者體驗、應用程式與端點活動等遙測資料，提供 70+ 儀表板與端點安全分析（ESA）威脅偵測引擎，支援 IT 問題分析與資安調查，可與既有 EDR 互補。",
   "caps": [
    "使用者體驗監控",
    "端點安全分析",
    "70+ 儀表板",
    "Splunk 整合"
   ],
   "links": [
    {
     "type": "video",
     "label": "uberAgent 2026 資安展",
     "url": "",
     "soon": true
    },
    {
     "type": "video",
     "label": "LUCAS × uberAgent 聯防",
     "url": "",
     "soon": true
    },
    {
     "type": "site",
     "label": "Citrix 官方文件",
     "url": "https://docs.citrix.com/en-us/uberAgent"
    },
    {
     "type": "site",
     "label": "Splunkbase：uberAgent ESA",
     "url": "https://splunkbase.splunk.com/app/5357"
    }
   ]
  },
  {
   "id": "cortex",
   "name": "Cortex XDR／XSIAM",
   "sub": "Palo Alto Networks AI 驅動 SOC 平台",
   "cat": "third",
   "dom": [
    "soc"
   ],
   "logo": "assets/catalog/logos/paloalto.png",
   "tag": "端點、網路、雲端，告警一次關聯。",
   "desc": "Cortex XDR 整合端點等多來源資料進行威脅偵測與回應；XSIAM 將 EDR、XDR、SOAR、SIEM 等 SOC 能力整合為 AI 驅動平台，進行資料整合、關聯分析與自動化應變，並與智慧資安 SOC／MDR 服務整合運作。",
   "caps": [
    "XDR 偵測回應",
    "XSIAM AI SOC",
    "關聯分析",
    "自動化應變"
   ],
   "links": [
    {
     "type": "site",
     "label": "Cortex 產品總覽",
     "url": "https://www.paloaltonetworks.com/cortex"
    },
    {
     "type": "site",
     "label": "XSIAM 一覽",
     "url": "https://www.paloaltonetworks.com/resources/datasheets/cortex-xsiam-aag"
    },
    {
     "type": "video",
     "label": "XSIAM 平台",
     "url": "https://www.youtube.com/watch?v=s9a4NRoQeLM"
    },
    {
     "type": "site",
     "label": "官方技術文件",
     "url": "https://cortex-docs.paloaltonetworks.com/"
    }
   ],
   "shot": "assets/catalog/shots/xsiam.gif"
  },
  {
   "id": "xsoar",
   "name": "Cortex XSOAR",
   "sub": "SOAR 資安協作與自動化",
   "cat": "third",
   "dom": [
    "soc"
   ],
   "logo": "assets/catalog/logos/paloalto.png",
   "tag": "Playbook 一鍵跑完調查與應變。",
   "desc": "整合告警、威脅情資與各式資安工具，透過 Playbook 自動化調查與應變流程；智慧資安服務團隊依客戶需求整合與客製工作流程，讓 SOC 流程標準化、速度倍增。",
   "caps": [
    "Playbook 自動化",
    "1,000+ 整合套件",
    "案件管理",
    "情資管理（TIM）"
   ],
   "links": [
    {
     "type": "site",
     "label": "Cortex XSOAR",
     "url": "https://www.paloaltonetworks.com/cortex"
    },
    {
     "type": "video",
     "label": "自動化 SOC 應變",
     "url": "https://www.youtube.com/watch?v=Je-iksvS0I8"
    },
    {
     "type": "video",
     "label": "釣魚調查自動化",
     "url": "https://www.youtube.com/watch?v=SY-3L348PoY"
    }
   ]
  },
  {
   "id": "socmdr",
   "name": "SOC／MDR 服務",
   "sub": "資安監控、威脅獵捕與通報",
   "cat": "service",
   "dom": [
    "soc"
   ],
   "logo": "ds/unixecure-logo-black.png",
   "tag": "全天候守護，專家幫你盯著。",
   "desc": "由智慧資安服務團隊提供監控、事件分析、威脅獵捕與通報服務，搭配 Cortex、XSOAR 等平台整合告警與自動化流程，服務範圍與分級通報依合約 SLA 規劃。",
   "caps": [
    "7×24 監控",
    "事件分析",
    "威脅獵捕",
    "分級通報"
   ],
   "links": [
    {
     "type": "video",
     "label": "SOC 監控服務",
     "url": "",
     "soon": true
    },
    {
     "type": "media",
     "label": "CIO Taiwan：智慧資安",
     "url": "https://www.cio.com.tw/tag/unixecure/"
    },
    {
     "type": "media",
     "label": "精誠 × 台灣大「資安心」",
     "url": "https://uanalyze.com.tw/articles/6549334352"
    }
   ],
   "logoDark": "ds/unixecure-logo-white.png"
  },
  {
   "id": "health",
   "name": "資安健診／弱點掃描",
   "sub": "定期深度快照",
   "cat": "service",
   "dom": [
    "app"
   ],
   "logo": "ds/unixecure-logo-black.png",
   "tag": "一次完整體檢，風險排好優先序。",
   "desc": "透過資產盤點、設定基準檢查（CIS Benchmark／GCB）、弱點掃描與人工審視，產出完整暴露面快照報告：高風險弱點清單、CVSS 評級、修補優先順序與改善行動計畫；與 RAVEN 的常態追蹤搭配，形成完整弱點管理閉環。",
   "caps": [
    "資產盤點",
    "CIS／GCB 基準",
    "弱點掃描",
    "改善行動計畫"
   ],
   "links": [
    {
     "type": "media",
     "label": "精誠 × 台灣大「資安心」",
     "url": "https://uanalyze.com.tw/articles/6549334352"
    }
   ],
   "logoDark": "ds/unixecure-logo-white.png"
  },
  {
   "id": "pentest",
   "name": "滲透測試／源碼檢測",
   "sub": "事件前主動驗證",
   "cat": "service",
   "dom": [
    "app"
   ],
   "logo": "ds/unixecure-logo-black.png",
   "tag": "用駭客的方法，先打一遍。",
   "desc": "資安專家模擬真實攻擊手法，對網站、API、內部網路與應用程式執行主動滲透測試；源碼檢測以靜態分析直接審查原始碼，找出邏輯缺陷、注入點與安全設計問題，輸出攻擊路徑重現與修補建議。",
   "caps": [
    "網站／API 滲透",
    "內網滲透",
    "源碼靜態分析",
    "攻擊路徑重現"
   ],
   "links": [
    {
     "type": "media",
     "label": "CIO Taiwan：智慧資安",
     "url": "https://www.cio.com.tw/tag/unixecure/"
    }
   ],
   "logoDark": "ds/unixecure-logo-white.png"
  }
 ],
 "scenarios": [
  {
   "id": "ransom",
   "name": "勒索軟體擴散",
   "icon": "fa-shield-virus",
   "pain": "一台中毒，整個內網跟著停擺。",
   "goal": "把攻擊關在一個格子裡，關鍵系統照常運作。",
   "steps": [
    {
     "title": "擋入口",
     "products": [
      "tippingpoint",
      "cellopoint"
     ]
    },
    {
     "title": "管特權",
     "products": [
      "delinea",
      "authentrend"
     ]
    },
    {
     "title": "切內網",
     "products": [
      "illumio",
      "janus"
     ]
    },
    {
     "title": "快偵測",
     "products": [
      "cortex",
      "socmdr"
     ]
    }
   ]
  },
  {
   "id": "phish",
   "name": "釣魚與 BEC 詐騙",
   "icon": "fa-envelope-open-text",
   "pain": "一封仿冒老闆的信，就能騙走一筆貨款。",
   "goal": "信件進門前過濾，員工點下去前有警覺，帳密被偷也登不進來。",
   "steps": [
    {
     "title": "過濾郵件",
     "products": [
      "cellopoint",
      "sesc"
     ]
    },
    {
     "title": "演練意識",
     "products": [
      "heis"
     ]
    },
    {
     "title": "強化登入",
     "products": [
      "authentrend",
      "keypasco"
     ]
    },
    {
     "title": "自動調查",
     "products": [
      "xsoar"
     ]
    }
   ]
  },
  {
   "id": "pqc",
   "name": "後量子密碼遷移",
   "icon": "fa-atom",
   "pain": "主管機關要求盤點，但密碼散在每一層系統。",
   "goal": "盤點、排序、時程一次到位，持續追蹤到遷移完成。",
   "steps": [
    {
     "title": "治理資產",
     "products": [
      "entrust"
     ]
    },
    {
     "title": "盤點掃描",
     "products": [
      "chelpis"
     ]
    },
    {
     "title": "排序遷移",
     "products": [
      "qatlas"
     ]
    },
    {
     "title": "簽章信任",
     "products": [
      "elock"
     ]
    }
   ]
  },
  {
   "id": "ai",
   "name": "生成式 AI 與 Agent 治理",
   "icon": "fa-robot",
   "pain": "員工天天用 AI，Agent 還會自己呼叫工具。",
   "goal": "AI 上線前先測、上線後全程守，Agent 的權限管得住。",
   "steps": [
    {
     "title": "上線前紅隊",
     "products": [
      "vulcan"
     ]
    },
    {
     "title": "存取與資料防護",
     "products": [
      "zscaler"
     ]
    },
    {
     "title": "Agent 憑證控管",
     "products": [
      "delinea"
     ]
    },
    {
     "title": "持續監控",
     "products": [
      "socmdr"
     ]
    }
   ]
  },
  {
   "id": "ot",
   "name": "工控與製造場域",
   "icon": "fa-industry",
   "pain": "產線設備老舊、不能裝代理，還有 USB 進出。",
   "goal": "看見每台設備、淨化每個檔案、隔開每條產線。",
   "steps": [
    {
     "title": "資產可視",
     "products": [
      "claroty"
     ]
    },
    {
     "title": "檔案淨化",
     "products": [
      "opswat"
     ]
    },
    {
     "title": "產線分段",
     "products": [
      "illumio",
      "janus"
     ]
    },
    {
     "title": "內網准入",
     "products": [
      "upas"
     ]
    }
   ]
  },
  {
   "id": "comply",
   "name": "合規稽核（GCB／FCB）",
   "icon": "fa-clipboard-check",
   "pain": "稽核前一台一台截圖，規則多到不敢動。",
   "goal": "組態、弱點、防火牆規則一次盤清，報表一鍵產出。",
   "steps": [
    {
     "title": "組態基準",
     "products": [
      "rapixus",
      "upas"
     ]
    },
    {
     "title": "規則治理",
     "products": [
      "tufin"
     ]
    },
    {
     "title": "曝險排序",
     "products": [
      "rapid7",
      "raven"
     ]
    },
    {
     "title": "深度健診",
     "products": [
      "health"
     ]
    }
   ]
  },
  {
   "id": "soc",
   "name": "SOC 現代化",
   "icon": "fa-satellite-dish",
   "pain": "告警太多、人太少，情資與工具各自為政。",
   "goal": "告警自動關聯、應變自動執行、證據完整保存。",
   "steps": [
    {
     "title": "資料來源",
     "products": [
      "lucas",
      "uberagent"
     ]
    },
    {
     "title": "AI 核心大腦",
     "products": [
      "cortex",
      "recordedfuture"
     ]
    },
    {
     "title": "自動回應",
     "products": [
      "xsoar",
      "socmdr"
     ]
    },
    {
     "title": "曝險與人因",
     "products": [
      "raven",
      "heis"
     ]
    }
   ]
  },
  {
   "id": "ato",
   "name": "帳號盜用到資料外洩",
   "icon": "fa-user-secret",
   "pain": "四個低風險告警，各自看都像雜訊。",
   "goal": "跨源關聯還原攻擊故事，SOAR 分鐘級自動處置。",
   "steps": [
    {
     "title": "日誌與體驗",
     "products": [
      "lucas",
      "uberagent"
     ]
    },
    {
     "title": "端點偵測",
     "products": [
      "cortex"
     ]
    },
    {
     "title": "關聯判定",
     "products": [
      "recordedfuture"
     ]
    },
    {
     "title": "自動處置",
     "products": [
      "xsoar",
      "socmdr"
     ]
    }
   ]
  },
  {
   "id": "appsec",
   "name": "應用上線前驗證",
   "icon": "fa-code",
   "pain": "新系統趕上線，弱點留到正式環境才發現。",
   "goal": "開發中掃描、上線前實打、AI 應用專屬紅隊。",
   "steps": [
    {
     "title": "自動掃描",
     "products": [
      "invicti"
     ]
    },
    {
     "title": "專家實打",
     "products": [
      "pentest"
     ]
    },
    {
     "title": "AI 紅隊",
     "products": [
      "vulcan"
     ]
    },
    {
     "title": "持續追蹤",
     "products": [
      "raven"
     ]
    }
   ]
  }
 ]
};
