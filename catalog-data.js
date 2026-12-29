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
   "name": "代理品牌"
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
   "line": "帳號登入、特權管理與無密碼驗證",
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
   "line": "釣魚郵件、BEC 與員工意識",
   "icon": "fa-envelope"
  },
  {
   "key": "app",
   "name": "應用與曝險",
   "line": "弱點、組態與攻擊面",
   "icon": "fa-bug"
  },
  {
   "key": "ot",
   "name": "工控與檔案交換",
   "line": "工控設備、USB 與檔案淨化",
   "icon": "fa-industry"
  },
  {
   "key": "pqc",
   "name": "密碼與後量子",
   "line": "PKI、金鑰與後量子遷移",
   "icon": "fa-key"
  },
  {
   "key": "ai",
   "name": "AI 安全",
   "line": "生成式 AI 與 Agent 治理",
   "icon": "fa-robot"
  },
  {
   "key": "soc",
   "name": "偵測與維運",
   "line": "SOC、情資、自動化與日誌跡證",
   "icon": "fa-tower-broadcast"
  }
 ],
 "products": [
  {
   "id": "cellopoint",
   "name": "Cellopoint",
   "sub": "SEG 郵件安全閘道器／COP 雲端郵件防護",
   "cat": "agency",
   "dom": [
    "mail"
   ],
   "logo": "assets/agents/cellopoint.png",
   "tag": "惡意郵件在進信箱前就被攔下",
   "desc": "釣魚信、惡意附件和冒名詐騙（BEC）都會先經過多層掃描與 AI 判斷，地端、VM 或公有雲都能部署，也能補強 Microsoft 365 和 Google Workspace 的郵件防護",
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
   "tag": "產線上每台設備都看得到",
   "desc": "專為 OT 與工控環境設計，從設備盤點、流量監控到異常偵測一次到位，工廠與關鍵基礎設施的網路風險終於管得動",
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
   "tag": "高權限帳號集中保管",
   "desc": "管理者帳號的密碼統一收進保管庫並自動輪替，搭配即時授權（JIT）與操作錄影，連 AI Agent 用到的憑證也能一起管",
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
   "tag": "文件簽核全程數位化",
   "desc": "桌面、伺服器和網頁都能簽署，透過 API 或 SDK 接進既有系統後，誰在什麼時候簽了哪份文件都留有紀錄",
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
   ],
   "logoDark": "assets/catalog/logos-dark/elock.png"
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
   "tag": "從金鑰到憑證的信任基礎",
   "desc": "結合 PKI、憑證生命週期管理和 nShield 硬體安全模組，用在身分驗證、裝置信任與加密通訊，Cryptographic Security Platform 更把加密資產治理和 PQC 轉型放進同一個平台",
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
   "tag": "駭客進得來也走不動",
   "desc": "微分段把主機之間的連線一條條管起來，再搭配即時流量地圖，就算一台中毒，勒索軟體也擴散不出去",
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
   "tag": "先找出真的打得進去的弱點",
   "desc": "自動掃描網站和 API 並實際驗證 SQL Injection、XSS 這類漏洞是否成立，開發團隊上線前就知道該先修哪裡",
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
   "id": "opswat",
   "name": "OPSWAT",
   "sub": "MetaDefender CDR 與可攜媒體防護",
   "cat": "agency",
   "dom": [
    "ot",
    "app"
   ],
   "logo": "assets/agents/opswat.svg",
   "tag": "檔案進門前先淨化",
   "desc": "USB 和檔案交換帶進來的威脅，在 Deep CDR 拆解重建與多引擎掃描之後就進不了內網，第三方套件風險也能用 SBOM 管理",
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
   "tag": "曝險從端點到雲端一次看清",
   "desc": "弱點、攻擊面、雲端安全和偵測回應整合在同一個平台，再依資產重要性與可利用程度排出修補順序",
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
     "group": "cyber",
     "id": "insightappsec"
    },
    {
     "name": "InsightCloudSec",
     "sub": "雲端資安解決方案",
     "tag": "雲端安全",
     "group": "cloud",
     "id": "insightcloudsec"
    },
    {
     "name": "InsightIDR",
     "sub": "XDR + SIEM 解決方案",
     "tag": "Cybersecurity 資安",
     "group": "cyber",
     "id": "insightidr"
    },
    {
     "name": "Threat Command",
     "sub": "外部威脅情資解決方案",
     "tag": "Cybersecurity 資安",
     "group": "cyber",
     "id": "threat-command"
    },
    {
     "name": "Metasploit Pro",
     "sub": "滲透測試工具",
     "tag": "滲透測試",
     "group": "vuln",
     "id": "metasploit-pro"
    },
    {
     "name": "Nexpose",
     "sub": "弱點掃描管理系統",
     "tag": "弱點管理",
     "group": "vuln",
     "id": "nexpose"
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
   "tag": "比別人早一步知道威脅",
   "desc": "整理全球的惡意 IP、網域、勒索組織和暗網動態並給出風險分數，告警進來時能更快判斷要不要處理",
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
   "tag": "多品牌防火牆一個畫面管",
   "desc": "不同品牌的防火牆規則集中管理，哪條沒在用、哪條有風險都看得到，變更流程和稽核報表也能自動化",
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
   ],
   "logoDark": "assets/catalog/logos-dark/tufin.png"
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
   "tag": "內網裝置一接上就看得到",
   "desc": "網路存取控制（NAC）、IP 與資產管理、弱點修補、GCB 檢測到行動裝置管理都包含在內，模組可以依需求自由組合",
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
   ],
   "logoDark": "assets/catalog/logos-dark/upas.png"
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
   "tag": "綁定設備確認是本人登入",
   "desc": "依裝置特徵、地理位置和多種驗證因子判斷登入者身分，專利的雙通道架構擋得住中間人與釣魚攻擊，也有完整 API 方便串接",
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
   ],
   "logoDark": "assets/catalog/logos-dark/keypasco.png"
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
   "tag": "GCB 和 FCB 合規集中處理",
   "desc": "政府組態基準（GCB）、金融業組態基準（FCB）檢測、VANS 弱點通報到軟體派送，RapixEngine 用一個平台全部處理",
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
   ],
   "logoDark": "assets/catalog/logos-dark/rapixus.png"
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
   "tag": "連網路、連應用、連 AI 都走零信任",
   "desc": "ZIA 管上網與 SaaS 流量，ZPA 讓員工用零信任方式連內部應用，AI Security 則讓企業看見誰在用生成式 AI 並防止機敏資料外流",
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
   "tag": "AI 上線前先攻擊一輪",
   "desc": "Attack 用自動化紅隊找出提示注入與越獄風險，Protect 監控 AI 的輸入輸出，Harness 依身分與權限控管 AI Agent 的行動，高風險操作會交給人工確認",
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
   "tag": "漏洞修補前先把攻擊擋住",
   "desc": "線上即時檢查網路流量，結合 ZDI 弱點情資和 Digital Vaccine 規則阻擋漏洞利用，系統來不及更新時也能靠虛擬修補撐住",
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
   ],
   "logoDark": "assets/catalog/logos-dark/tippingpoint.png"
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
   "tag": "先把密碼資產找出來",
   "desc": "PQScan 從 IP、網域、封包、VPN 到原始碼掃描密碼資產，分析金鑰交換與加密演算法後給出後量子準備度分數和改善建議",
   "caps": [
    "多種掃描方式",
    "KEX／PKI 分析",
    "準備度評分",
    "優先改善建議"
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
   "hidden": true,
   "name": "Janus 一安智能",
   "sub": "零信任網路存取與微分段",
   "cat": "invest",
   "dom": [
    "net"
   ],
   "logo": "assets/catalog/logos/janus.png",
   "tag": "只放行該走的連線",
   "desc": "辨識每台裝置的通訊行為再設定存取政策，擋掉未授權連線與內網橫向移動，特別適合工控和關鍵基礎設施",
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
   ],
   "logoDark": "assets/catalog/logos-dark/janus.png"
  },
  {
   "id": "qatlas",
   "name": "Q-Atlas",
   "sub": "",
   "href": "q-atlas.html",
   "cat": "own",
   "dom": [
    "pqc"
   ],
   "logo": "assets/products/Q-Atlas.svg",
   "tag": "",
   "desc": "",
   "caps": [
    "密碼資產一目了然",
    "遷移決策有所依據",
    "治理成果清楚呈現",
    "治理持續跟上變化"
   ],
   "links": [
    {
     "type": "media",
     "label": "智慧資安 × 池安 合作報導",
     "url": "https://www.ctee.com.tw/news/20260429701998-430502"
    }
   ],
   "shot": "assets/products/qatlas/dashboard.webp",
   "logoDark": "assets/products/Q-Atlas-white.svg"
  },
  {
   "id": "heis",
   "name": "HEIS",
   "sub": "",
   "cat": "own",
   "dom": [
    "mail"
   ],
   "logo": "assets/products/HEIS.svg",
   "tag": "",
   "desc": "",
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
   "id": "lucas",
   "name": "LUCAS",
   "sub": "",
   "cat": "own",
   "dom": [
    "soc"
   ],
   "logo": "assets/products/LUCAS.svg",
   "tag": "",
   "desc": "",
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
   "logoDark": "assets/products/LUCAS-white.svg",
   "href": "lucas.html"
  },
  {
   "id": "raven",
   "name": "RAVEN",
   "sub": "",
   "cat": "own",
   "dom": [
    "app",
    "soc"
   ],
   "logo": "assets/products/RAVEN.svg",
   "tag": "",
   "desc": "",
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
   "sub": "",
   "cat": "own",
   "dom": [
    "soc"
   ],
   "logo": "assets/products/SRMAS.svg",
   "tag": "",
   "desc": "",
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
   "logoDark": "assets/products/SRMAS-white.svg",
   "href": "srmas.html"
  },
  {
   "id": "uberagent",
   "hidden": true,
   "name": "uberAgent",
   "sub": "Citrix 端點可觀測性（UXM／ESA）",
   "cat": "third",
   "dom": [
    "soc"
   ],
   "logo": "assets/catalog/logos/uberagent.png",
   "tag": "一個代理同時看體驗與安全",
   "desc": "蒐集裝置效能、使用者體驗與端點活動資料，內建端點安全分析（ESA）引擎，IT 排查問題和資安調查都用得上，也能和現有 EDR 互補",
   "caps": [
    "使用者體驗監控",
    "端點安全分析",
    "多元儀表板",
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
   ],
   "logoDark": "assets/catalog/logos-dark/uberagent.png"
  },
  {
   "id": "cortex",
   "hidden": true,
   "name": "Cortex XDR／XSIAM",
   "sub": "Palo Alto Networks AI 驅動 SOC 平台",
   "cat": "third",
   "dom": [
    "soc"
   ],
   "logo": "assets/catalog/logos/paloalto.png",
   "tag": "端點、網路、雲端的告警一次關聯",
   "desc": "Cortex XDR 整合多來源資料偵測威脅，XSIAM 進一步把 EDR、SIEM 和 SOAR 合成 AI 驅動的 SOC 平台，並和智慧資安的 SOC／MDR 服務一起運作",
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
   "shot": "assets/catalog/shots/xsiam.gif",
   "logoDark": "assets/catalog/logos-dark/paloalto.png"
  },
  {
   "id": "xsoar",
   "hidden": true,
   "name": "Cortex XSOAR",
   "sub": "SOAR 資安協作與自動化",
   "cat": "third",
   "dom": [
    "soc"
   ],
   "logo": "assets/catalog/logos/paloalto.png",
   "tag": "調查與應變交給 Playbook",
   "desc": "串接告警、情資和各種資安工具後，Playbook 會自動跑完調查與應變流程，工作流程則由智慧資安團隊依客戶需求客製",
   "caps": [
    "Playbook 自動化",
    "大量整合套件",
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
   ],
   "logoDark": "assets/catalog/logos-dark/paloalto.png"
  },
  {
   "id": "xdrmdr",
   "name": "XDR + MDR",
   "sub": "",
   "href": "xdr-mdr.html",
   "cat": "service",
   "dom": [
    "soc"
   ],
   "logo": "ds/unixecure-logo-black-trim.png",
   "tag": "",
   "desc": "",
   "caps": [
    "行為序列偵測",
    "攻擊時間軸還原",
    "勒索軟體阻斷",
    "專家威脅狩獵"
   ],
   "links": []
  },
  {
   "id": "socmdr",
   "name": "SOC／MSSP 服務",
   "sub": "",
   "href": "soc-mssp.html",
   "cat": "service",
   "dom": [
    "soc"
   ],
   "logo": "ds/unixecure-logo-black-trim.png",
   "tag": "",
   "desc": "",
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
   "logoDark": "ds/unixecure-logo-white-trim.png"
  },
  {
   "id": "assessment",
   "name": "資安檢測服務",
   "sub": "",
   "cat": "service",
   "dom": [
    "app"
   ],
   "logo": "ds/unixecure-logo-black-trim.png",
   "tag": "",
   "desc": "",
   "caps": [
    "資安健診",
    "弱點掃描",
    "滲透測試",
    "源碼檢測",
    "原始碼檢測",
    "第三方元件檢測",
    "AI Agent 滲透測試"
   ],
   "links": [],
   "logoDark": "ds/unixecure-logo-white-trim.png",
   "href": "security-assessment.html"
  }
 ],
 "scenarios": [
  {
   "id": "ransom",
   "name": "勒索軟體擴散",
   "icon": "fa-shield-virus",
   "pain": "一台中毒，整個內網就跟著停擺",
   "goal": "把攻擊關在小範圍裡，關鍵系統照常運作",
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
      "delinea"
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
   "pain": "一封假冒老闆的信就能騙走一筆貨款",
   "goal": "可疑信件進不了信箱，就算帳密被偷也登不進來",
   "steps": [
    {
     "title": "過濾郵件",
     "products": [
      "cellopoint"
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
   "pain": "主管機關要求盤點，密碼卻散落在每一層系統",
   "goal": "盤點、排序和時程一次到位並追蹤到遷移完成",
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
   "pain": "員工天天用 AI，Agent 還會自己呼叫工具",
   "goal": "AI 上線前先測過，上線後持續守住 Agent 的權限",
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
   "pain": "產線設備老舊無法安裝代理程式，USB 又常進進出出",
   "goal": "每台設備看得見，每個檔案都淨化，每條產線各自隔開",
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
   "pain": "稽核前要一台台截圖，防火牆規則多到沒人敢動",
   "goal": "組態、弱點和防火牆規則一次盤清，報表一鍵產出",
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
      "assessment"
     ]
    }
   ]
  },
  {
   "id": "soc",
   "name": "SOC 現代化",
   "icon": "fa-satellite-dish",
   "pain": "告警太多人手太少，情資和工具又各做各的",
   "goal": "告警自動關聯、應變自動執行、證據完整保存",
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
   "pain": "四個低風險告警分開看都像雜訊",
   "goal": "跨來源關聯還原攻擊全貌，幾分鐘內自動處置",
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
   "pain": "新系統趕著上線，弱點到了正式環境才被發現",
   "goal": "開發時就掃描，上線前實際攻擊測試，AI 應用另外做紅隊演練",
   "steps": [
    {
     "title": "自動掃描",
     "products": [
      "invicti"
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

/* 代理產品的畫面與架構圖（2026-12-28 PM 提供），鍵＝產品代號轉成的網址代號。
   第一張放在產品頁最上方，其餘放在核心功能旁；wide 是架構圖，單獨放大呈現 */
window.UX_SHOTS = {
  'illumio-zero-trust-segmentation': [
    { src: 'illumio-3', alt: 'Illumio 應用程式通訊地圖' }, { src: 'illumio-2', alt: '工作負載之間的連線明細' }, { src: 'illumio', alt: '混合環境中的入侵擴散路徑', wide: true }],
  'rapid7-exposure-command': [{ src: 'exposure-command', alt: 'Exposure Command 高階風險檢視' }],
  'rapid7-insightappsec': [{ src: 'insightappsec', alt: 'InsightAppSec 弱點詳細資料' }, { src: 'insightappsec-2', alt: '應用程式安全環境總覽' }],
  'rapid7-insightcloudsec': [{ src: 'insightcloudsec-2', alt: 'InsightCloudSec 雲端風險摘要' }, { src: 'insightcloudsec', alt: '多雲資源盤點' }],
  'rapid7-insightidr-xdr-siem': [{ src: 'insightidr-overview', alt: 'InsightIDR 偵測與回應總覽' }, { src: 'insightidr-architecture', alt: 'InsightIDR 系統架構', wide: true }],
  'rapid7-insightvm': [{ src: 'insightvm', alt: 'Remediation Hub 修補中心' }],
  'rapid7-metasploit-pro': [{ src: 'metasploit', alt: 'Metasploit Pro 專案儀表板' }, { src: 'metasploit-2', alt: '弱點驗證結果' }, { src: 'metasploit-3', alt: '測試網路拓撲' }],
  'securityscorecard': [{ src: 'securityscorecard', alt: 'SecurityScorecard 評分項目' }],
  'tippingpoint': [{ src: 'tippingpoint-tps', alt: 'TippingPoint 設備' }],
  'zscaler': [{ src: 'zscaler', alt: 'Zscaler Zero Trust Exchange 平台' }, { src: 'zscaler-3', alt: 'Security for AI' }, { src: 'zscaler-2', alt: 'Zero Trust Exchange 連線架構', wide: true }],
  'tufin': [{ src: 'tufin-ai', alt: 'Tufin 管理儀表板', at: [3, 4] }, { src: 'tufin-compliance', alt: '政策合規狀況', at: [0, 2] }, { src: 'tufin-cleanup', alt: '規則清理趨勢', at: [1] }, { src: 'tufin-architecture', alt: 'Tufin 系統架構', wide: true }]
};
