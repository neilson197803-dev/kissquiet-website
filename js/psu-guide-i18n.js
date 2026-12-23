/* Kiss Quiet PSU Buying Guide — Full-Page 7-Language Localization & Regional Price Decoupling */
(function () {
  const INQUIRY_LABEL = {
    en: "Regional Inquiry →",
    ja: "正規代理店へ問合 →",
    de: "Regionale Anfrage →",
    fr: "Demande Régionale →",
    es: "Consultar Distribuidor →",
    it: "Richiedi Quotazione →",
  };

  const EN_TABLE1_ROWS = [
    ["Essential Office", '<a href="product.html?id=elite-series" style="color:#38bdf8;">ELITE II 500W / 600W</a>', "High Efficiency (ErP <0.5W)", "Standard PCIe GPU", "Direct · 120mm FDB", "3 Years", "__INQ__"],
    ["Mainstream Value", '<a href="product.html?id=mega-b2" style="color:#38bdf8;">MEGA-B II 550W / 650W / 750W (Black/White)</a>', "80 PLUS Bronze", "Standard ATX · 8 Protections", "Embossed Direct · 120mm FDB", "5 Years", "__INQ__"],
    ["Value Gold ATX 3.1", '<a href="product.html?id=silent-gx3" style="color:#38bdf8;">SILENT GX3 650W (Black/White)</a>', "80 PLUS & Cybenetics Dual-Gold", "ATX 3.1 · Native H++ 12V-2x6", "Embossed Direct · 120mm FDB (<28dB)", "5 Years", "__INQ__"],
    ["Modular Gold Core", '<a href="product.html?id=silent-g3" style="color:#38bdf8;">SILENT G3 650W (Black/White)</a>', "80 PLUS & Cybenetics Dual-Gold", "ATX 3.1 · Native 12V-2x6", "Full Modular · 140mm FDB + ECO", "7 Years", "__INQ__"],
    ["High-Power Gold", '<a href="product.html?id=silent-g3" style="color:#38bdf8;">SILENT G3 750W / 850W / 1000W (Black/White)</a>', "80 PLUS & Cybenetics Dual-Gold", "ATX 3.1 · Native 12V-2x6", "Full Modular · 140mm FDB + ECO", "7 Yrs (10 Yrs 1000W)", "__INQ__"],
    ["Flagship Gaming", '<a href="product.html?id=platinum-1300" style="color:#38bdf8;">ARES 1000W / 1200W / 1300W</a>', "80 PLUS Platinum", "ATX 3.1 · L-Type 12V-2x6", "Full Modular · 140mm FDB Mesh", "10 Years", "__INQ__"],
    ["AI Workstation", '<a href="product.html?id=aibarza-1616" style="color:#38bdf8;">AIBARZA 1616W (Made in Taiwan)</a>', "80 PLUS & Cybenetics Dual-Titanium", "Dual 2× Native 12V-2x6 (600W)", "Full Modular · Dual-GaN Digital PFC", "10 Years", "__INQ__"],
  ];

  const EN_DEEP_CARDS = [
    {
      tag: "Essential Office & Everyday PCs · 500W / 600W",
      h3: "Why Choose ELITE II for Office & Essential Builds?",
      lead: "True-rated power with Japanese capacitors — built for long-term stability:",
      bullets: [
        "<strong>True-Rated Output + Japanese Electrolytic Capacitors</strong>: Eliminates inflated wattage claims of generic chassis PSUs, safeguarding motherboards and storage.",
        "<strong>120mm FDB Hydraulic Silent Thermal Fan</strong>: Smart thermal speed curve keeps office, study, and commercial PCs whisper-quiet during continuous operation.",
        "<strong>BSMI R38256 + 6 Protections + ErP <0.5W Standby</strong>: Compact 140mm chassis fits virtually any case, backed by a <strong>3-Year Warranty</strong>."
      ],
      note: "<strong>Ideal For:</strong> Corporate office fleets, student PCs, home media desktops, and POS/commercial terminals."
    },
    {
      tag: "Mainstream Durable Bronze · 550W / 650W / 750W (Black / White)",
      h3: "MEGA-B II Bronze: Reliable Backbone for Mid-Range GPUs",
      lead: "Core engineering & durability advantages:",
      bullets: [
        "<strong>80 PLUS Bronze + Double-Forward Topology</strong>: High conversion efficiency with continuously refined internal thermal airflow for stable gaming and creative loads.",
        "<strong>100% Japanese Capacitors + 8 Full Protections</strong>: OVP / OPP / SCP / OCP / UVP / OTP / NLP / SIP industrial safety suite.",
        "<strong>140mm Compact Chassis + Soft Embossed Cables + 5-Year Warranty</strong>: Effortless cable routing in M-ATX cases, available in Classic Black and Pure White."
      ],
      note: "<strong>Ideal For:</strong> Mid-range gaming rigs, 2D/3D creative workstations, and multi-tasking business systems."
    },
    {
      tag: "High-Value Direct Gold ATX 3.1 · 650W (Black / White)",
      h3: "SILENT GX3 Dual-Gold: 120mm FDB Silent Fan × Native ATX 3.1",
      lead: "Core performance & value highlights:",
      bullets: [
        "<strong>80 PLUS & Cybenetics Dual-Gold + Native 12V-2x6</strong>: Full ATX 3.1 / PCIe 5.1 (H++ 600W) compliance ready for RTX 5050 / RTX 5060 mainstream GPUs.",
        "<strong>120mm FDB Silent Fan (<28dB) + 140mm Short Chassis</strong>: Whisper-quiet acoustics and easy fit in compact M-ATX enclosures with flexible embossed direct cables.",
        "<strong>Japanese 450V Main Cap + <30mV Low Ripple + 5-Year Warranty</strong>: Available in both Matte Black and Pure White editions."
      ],
      note: "<strong>Ideal For:</strong> High-value ATX 3.1 gaming builds, all-white showcase PCs, and creator desktops."
    },
    {
      tag: "Core Full-Modular Dual-Gold · 650W / 750W / 850W / 1000W",
      h3: "SILENT G3 Dual-Gold Full Modular: 140mm FDB Fan × One-Touch ECO",
      lead: "Flagship-grade acoustic & electrical engineering:",
      bullets: [
        "<strong>140mm FDB Hydraulic Fan + One-Touch ECO Zero-RPM</strong>: High airflow at low RPM, automatically stopping at low load for true 0dB silent operation.",
        "<strong>Native H++ 12V-2x6 + Full-Modular Embossed Cables</strong>: Soft, flexible routing prevents side-panel pressure on panoramic glass cases; Black & White editions available.",
        "<strong>105°C 100% Japanese Caps + Half-Bridge LLC / DC-DC</strong>: <strong>7-Year Warranty</strong> on 650W–850W and <strong>10-Year Warranty</strong> on 1000W."
      ],
      note: "<strong>Ideal For:</strong> RTX 5060–5090 2K/4K gaming PCs, panoramic white builds, and ultra-quiet studio rigs."
    },
    {
      tag: "Flagship Gaming & Pro Creator · 1000W / 1200W / 1300W",
      h3: "ARES Platinum Series: Built for Flagship GPUs & Extreme OC",
      lead: "Engineered for demanding single-GPU & creator workloads:",
      bullets: [
        "<strong>RTX 5080 / RTX 5090 4K Flagship Gaming</strong>: Full ATX 3.1 200% dynamic power excursion handling eliminates heavy-load shutdowns.",
        "<strong>4K / 8K Video Editing & 3D Rendering</strong>: Sustains low ripple and cool temperatures under continuous DaVinci Resolve, Premiere Pro, and Blender loads.",
        "<strong>Water-Cooled OC & Streaming Systems</strong>: 3D honeycomb airflow chassis + 140mm FDB fan + L-type native 12V-2x6 connector."
      ],
      note: "<strong>Key Specs:</strong> 80 PLUS Platinum efficiency, 160mm chassis, full-modular embossed cables, 100% Japanese 105°C capacitors, and 10-Year Warranty."
    },
    {
      tag: "Multi-GPU AI & Server-Class Workstation · 1616W Made in Taiwan",
      h3: "AIBARZA 1616W Dual-Titanium: Next-Gen AI & Multi-GPU Flagship",
      lead: "Designed for mission-critical compute & 24/7 workloads:",
      bullets: [
        "<strong>Local LLM Fine-Tuning & AI Inference Workstations</strong>: Equipped with <strong>Dual (2×) Native 12V-2x6 (H++ 600W)</strong> connectors to drive multi-GPU rigs with zero adapters.",
        "<strong>Multi-GPU 3D Render Nodes & Scientific Compute</strong>: 80 PLUS & Cybenetics Dual-Titanium efficiency minimizes heat waste and 24/7 electricity cost.",
        "<strong>TI ARM Dual-Core Digital Control × Renesas Dual-GaN Interleaved PFC</strong>: Industry-leading voltage precision and efficiency."
      ],
      note: "<strong>Key Specs:</strong> Made in Taiwan, 165mm precision chassis, Dual-Titanium, full-modular embossed cables, 10-Year Warranty, B2B/OEM project support."
    }
  ];

  const EN_TABLE2_ROWS = [
    ["<strong>Cable Design</strong>", "Direct Embossed Cables (Best Value)", "Full-Modular Soft Embossed Cables (Cleanest Routing)"],
    ["<strong>Silent Fan Spec</strong>", "120mm FDB Thermal Silent Fan (<28dB)", "140mm FDB Hydraulic Fan + One-Touch ECO Zero-RPM"],
    ["<strong>ATX 3.1 / 12V-2x6</strong>", "Native H++ 12V-2x6 (600W)", "Native H++ 12V-2x6 (600W Continuous)"],
    ["<strong>Chassis Dimensions</strong>", "140 × 150 × 86 mm (Compact Fit)", "160 × 150 × 86 mm (High-Airflow Standard)"],
    ["<strong>Efficiency & Caps</strong>", "80 PLUS & Cybenetics Dual-Gold", "80 PLUS & Cybenetics Dual-Gold + 105°C Japanese Caps"],
    ["<strong>Color Options</strong>", "Matte Black / Pure White", "Matte Black / Pure White"],
    ["<strong>Warranty</strong>", "5-Year Factory Warranty", "7-Year (650W–850W) / <strong>10-Year (1000W)</strong>"]
  ];

  const EN_TABLE3_ROWS = [
    ["Integrated GPU / Office / Media PC", "No dGPU / Low-Power GPU", "500W – 600W", "ELITE II 500W / 600W", "Entry Tier"],
    ["RTX 5050 / RTX 5060 / RX 9060 XT Entry Gaming", "130W – 160W", "550W – 650W", "MEGA-B II 550W/650W, SILENT GX3 650W, or SILENT G3 650W", "Mainstream Value"],
    ["RTX 5060 Ti / RTX 5070 / RX 9070 2K Gaming", "180W – 275W", "650W – 750W", "SILENT G3 650W / 750W (Full Modular Gold) or MEGA-B II 750W", "Mid-Range Gold"],
    ["RTX 5070 Ti / RX 9070 XT Advanced 2K/4K Gaming", "300W – 350W", "750W – 850W", "SILENT G3 750W / 850W (Full Modular Gold · Native 12V-2x6)", "Performance Gold"],
    ["RTX 5080 / RX 9080 XT High-End 4K Gaming", "360W – 450W", "850W – 1000W", "SILENT G3 850W / <strong>SILENT G3 1000W</strong> or ARES 1000W Platinum", "Enthusiast Tier"],
    ["RTX 5090 Single-GPU Flagship / 4K-8K Workstation", "575W", "1000W – 1300W", "<strong>SILENT G3 1000W (10-Yr)</strong> or ARES Platinum 1000W / 1200W / 1300W", "Flagship Tier"],
    ["Dual RTX 5090 / Multi-GPU AI Training Workstation", "1000W+ (Multi-GPU)", "1600W+", "AIBARZA 1616W Dual-Titanium (2× Native 12V-2x6 · 10-Yr)", "AI Workstation"]
  ];

  const EN_FAQS = [
    ["Q1: What is the best high-value ATX 3.1 Gold PSU for mainstream builds?", "We recommend the Kiss Quiet SILENT G3 650W Full-Modular Gold (Dual 80 PLUS & Cybenetics Gold, native 12V-2x6, 105°C Japanese caps, 7-Year Warranty) or the SILENT GX3 650W direct embossed-cable edition (5-Year Warranty) for RTX 5050 / 5060 builds."],
    ["Q2: Which Gold PSU is recommended for RTX 5070 Ti or RTX 5080?", "Choose SILENT G3 750W or 850W (full modular, native H++ 12V-2x6 600W, 140mm FDB fan + one-touch ECO Zero-RPM, 7-Year Warranty). For heavy overclocking or future upgrades, step up to SILENT G3 1000W (10-Year Warranty)."],
    ["Q3: What PSU should I pick for office, school, or everyday media PCs?", "ELITE II 500W / 600W offers true-rated output, Japanese electrolytic capacitors, a 120mm FDB silent fan, 6 protections, and a 3-Year Warranty. If adding a mid-range GPU later, step up to MEGA-B II 550W/650W Bronze (5-Year Warranty)."],
    ["Q4: What wattage & efficiency tier do RTX 5090 or multi-GPU AI workstations require?", "Single RTX 5090 builds pair best with 1000W–1300W Platinum (ARES 1000W / 1200W / 1300W, 10-Year Warranty). Multi-GPU AI training and 3D render nodes should use the Made-in-Taiwan AIBARZA 1616W Dual-Titanium with dual 2× native 12V-2x6 connectors."],
    ["Q5: Does buying a higher-wattage PSU consume more electricity?", "No. A PSU only draws the power your PC components actually demand. Because efficiency peaks and fans run quietest around 40%–60% load, leaving 100W–200W of headroom improves efficiency, acoustics, and longevity."],
    ["Q6: What is 12V-2x6 (H++ 600W) and how does it differ from PCIe 8-pin and older 12VHPWR?", "A single native 12V-2x6 cable delivers up to 600W with 200% ATX 3.1 transient excursion tolerance (replacing 2–4 legacy 8-pin cables). Compared to older 12VHPWR, 12V-2x6 lengthens power pins (+0.25mm) and shortens sense pins (-1.5mm) to prevent overheating if not fully seated."],
    ["Q7: Direct-cable vs. Full-Modular — and can I mix modular cables from other brands?", "Full-modular PSUs (SILENT G3 / ARES / AIBARZA) keep glass builds cleanest; direct embossed PSUs (SILENT GX3 / MEGA-B II) maximize value. Never mix modular cables across different brands or PSU series—pinouts differ and can damage hardware immediately."],
    ["Q8: Why do 100% Japanese capacitors, LLC + DC-DC, and 80 PLUS / Cybenetics dual certifications matter?", "105°C Japanese capacitors maximize thermal lifespan; LLC + DC-DC keeps ripple under 30mV for clean GPU power. 80 PLUS verifies efficiency, while Cybenetics additionally tests full-range efficiency and acoustic noise (dBA)."],
    ["Q9: How do 140mm, 160mm, and 165mm PSU lengths affect case compatibility?", "All Kiss Quiet ATX PSUs share standard 150×86mm cross-sections. ELITE II / MEGA-B II / SILENT GX3 use compact 140mm lengths for M-ATX cases; SILENT G3 / ARES are 160mm; AIBARZA 1616W is 165mm. Allow 2–3cm extra clearance for cable routing."],
    ["Q10: Should the PSU fan face down or up? Should I enable ECO Zero-RPM mode?", "Face the fan down whenever your case has a bottom intake vent and dust filter so the PSU draws cool outside air independently. Face up only on sealed case floors or thick carpets. SILENT G3's ECO mode keeps the fan at 0dB during light loads and ramps smoothly under gaming."],
    ["Q11: What do the 8 safety protections (OCP/OVP/UVP/OPP/SCP/OTP/NLP/SIP) do?", "During surges, shorts, overloads, or overheating, protection circuits cut output within milliseconds to protect your CPU and GPU. If triggered, switch off the PSU, unplug AC power for 1–2 minutes to discharge, verify cabling, and power back on."],
    ["Q12: How do regional pricing, availability, and warranty work outside Taiwan?", "Pricing varies by region due to local VAT, import tariffs, and distributor channels. Please contact Kiss Quiet Global HQ (+886-2-89701310/20, sales@kissquiet.com.tw) or your authorized regional distributor for local MSRP and warranty support."],
    ["Q13: How can PC shops, distributors, or system integrators become Kiss Quiet partners?", "Submit a partner inquiry via our Contact & OEM/ODM Inquiry page, email sales@kissquiet.com.tw, or call +886-2-89701310/20 with your company details for wholesale catalogs and regional distribution terms."],
    ["Q14: Do you support enterprise, university AI lab, and bulk system-integrator procurement?", "Yes. We provide formal quotations, project volume pricing, and scheduled deliveries for AI workstations (AIBARZA 1616W), commercial fleets (ELITE II / MEGA-B II), and gaming SI builds."],
    ["Q15: Can Kiss Quiet provide BSMI, CE, 80 PLUS, and Cybenetics certification documentation?", "Yes. Full datasheets and safety/efficiency certification records are available upon request for commercial tenders, institutional bids, and regional compliance."],
    ["Q16: Does Kiss Quiet offer OEM / ODM custom power supplies and custom cable harnesses?", "Yes. Our in-house Taiwan R&D team supports custom wattages, modular cable lengths/pinouts, chassis branding, and regional certifications for OEM / ODM partners."],
    ["Q17: What is a Single +12V Rail and why do flagship PSUs (ARES / AIBARZA) use it?", "Modern CPUs and GPUs draw almost all power from +12V. A single high-current +12V rail flexibly feeds high-transient GPUs (RTX 5080 / 5090 / multi-GPU AI) without nuisance multi-rail tripping, backed by strict OCP/SCP protection."],
    ["Q18: What is the key difference between ATX 3.1 and older ATX 3.0?", "ATX 3.1 upgrades the GPU connector from 12VHPWR to the safer 12V-2x6 (H++) standard with improved pin engagement safety while maintaining 200% dynamic power excursion support. SILENT GX3, SILENT G3, ARES, and AIBARZA are all ATX 3.1 compliant."],
    ["Q19: Is faint coil whine under ultra-high FPS a hardware defect?", "High-frequency coil whine at 500+ FPS menus is typically benign inductor resonance. Capping max FPS to your monitor refresh rate or using a dedicated wall outlet usually minimizes it; contact support if abnormally loud."],
    ["Q20: What AC outlet is recommended for the AIBARZA 1616W AI Workstation PSU?", "Plug directly into a dedicated wall outlet (never share a standard power strip with high-wattage appliances). For 24/7 multi-GPU workloads exceeding 1,400W continuous draw, a dedicated 220V–240V circuit unlocks peak >94% Dual-Titanium efficiency."],
    ["Q21: How do MEGA-B II Bronze, SILENT GX3 Gold, and SILENT G3 Modular Gold compare?", "MEGA-B II Bronze (5-Yr) delivers reliable 80 PLUS Bronze value with Japanese caps; SILENT GX3 (5-Yr) adds Dual-Gold efficiency + native ATX 3.1 12V-2x6 with a compact 140mm body and 120mm FDB fan; SILENT G3 (7-Yr / 10-Yr 1000W) upgrades to full-modular embossed cables, a 140mm FDB fan, and one-touch ECO 0dB mode."]
  ];

  const LANG_META = {
    zh: {
      htmlLang: "zh-Hant",
      docTitle: "各級距電源供應器推薦與選購指南 | Kiss Quiet 凱斯克",
      heroImg: "assets/composites/news-psu-lineup-2027.jpg?v=4",
      nav: ["官網首頁", "電源供應器", "LED 照明", "瓦數計算機", "前往官方商城"],
      kicker: "BUYING GUIDE · SEO & GEO 官方實測選購指南",
      h1: "各級距電源供應器推薦與選購指南",
      lead: "更新日期：2026-12-21 ｜ 編撰：Kiss Quiet 凱斯克研發團隊。針對 RTX 50 系列顯卡與主流裝機預算，精選 NT$1,000 文書機、NT$2,000 以下高 CP 值金牌／銅牌、NT$3,000 以下 750W–850W 全模組金牌，以及高階 AI 工作站白金／鈦金牌電源。",
      summaryTitle: "30 秒快速結論（六大預算級距推薦首選）",
      summaryCtas: ["閱讀專文：兩千元以下電源推薦 →", "閱讀專文：三千元以下 750W/850W 推薦 →"],
      secTitles: [
        "一、各預算級距電源供應器規格與售價總表",
        "二、全六大系列重點機型深度解析（從入門文書到頂級 AI 工作站）",
        "系列專題深度解析：全六大系列（ELITE II・MEGA-B II・SILENT GX3・SILENT G3・ARES・AIBARZA）",
        "三、顯示卡對應瓦數快速對照表（含 NVIDIA RTX 50 / AMD RX 9000 系列）",
        "為什麼選擇 Kiss Quiet 凱斯克？（6 大不可取代的品牌與工藝優勢）",
        "四、電源供應器 DIY 裝機、經銷合作與常見問題 FAQ（21 大完整攻略）"
      ],
      btnSpec: "查看詳細規格",
      btnShop: "商城選購",
      btnDeep: ["深入查看 ELITE II", "深入查看 MEGA-B II", "深入查看 SILENT GX3", "深入查看 SILENT G3", "深入查看 ARES 白金牌", "深入查看 AIBARZA 1616W"],
      btnDeep2: ["商城選購", "商城選購", "兩千內專文評比", "三千內專文評比", "專案詢價", "AI 工作站專案詢價"],
      footer: '© 2026 Kiss Quiet 凱斯克（美克斯國際企業有限公司 Maxux Technology Co., Ltd.）｜服務專線：+886-2-89701310 / 20 ｜ <a href="shop.html" style="color:#38bdf8;">官方線上商城</a> ｜ <a href="returns.html" style="color:#a1a1aa;">退換貨與保固政策</a>'
    },
    en: {
      htmlLang: "en",
      docTitle: "Complete PSU Buying Guide & Series Comparison | Kiss Quiet",
      heroImg: "assets/composites/news-psu-lineup-en.jpg?v=1",
      nav: ["Home", "Power Supplies", "LED Lighting", "Wattage Calculator", "Official Store"],
      kicker: "BUYING GUIDE · OFFICIAL ATX 3.1 PSU SELECTION",
      h1: "Complete Power Supply Buying Guide Across Every Tier",
      lead: "Updated: 2026-12-21 · By Kiss Quiet R&D Team. From essential office builds and high-value 80 PLUS Bronze/Gold ATX 3.1 PSUs to 1000W–1300W Platinum gaming rigs and the MIT 1616W Dual-Titanium AI workstation flagship. (Regional pricing varies by market — contact your local distributor for quotes.)",
      summaryTitle: "30-Second Quick Picks (6 Performance Tiers)",
      summaryBullets: [
        "<strong>Essential Office Tier</strong>: <strong>ELITE II 500W / 600W</strong> — True-rated power, Japanese capacitors, 120mm FDB silent fan, 6 protections, 3-Year Warranty.",
        "<strong>Mainstream Value Bronze</strong>: <strong>MEGA-B II 550W–750W (Black/White)</strong> — 80 PLUS Bronze, Double-Forward topology, 100% Japanese capacitors, 8 protections, 5-Year Warranty.",
        "<strong>Best-Value Gold Direct ATX 3.1</strong>: <strong>SILENT GX3 650W (Black/White)</strong> — Dual 80 PLUS & Cybenetics Gold, native H++ 12V-2x6 embossed cables, 120mm FDB fan (<28dB), 5-Year Warranty.",
        "<strong>Mainstream Full-Modular Gold</strong>: <strong>SILENT G3 650W / 750W / 850W / 1000W</strong> — Black & White editions, native 12V-2x6, 140mm FDB fan + one-touch ECO zero-RPM, 7-Yr (10-Yr for 1000W) Warranty.",
        "<strong>Flagship Gaming Platinum (1000W–1300W)</strong>: <strong>ARES Platinum 1000W–1300W</strong> — Engineered for RTX 5080 / 5090 overclocked rigs, full-modular embossed cables, 10-Year Warranty.",
        "<strong>AI Workstation Dual-Titanium Flagship (1616W, Made in Taiwan)</strong>: <strong>AIBARZA 1616W</strong> — Dual 80 PLUS & Cybenetics Titanium, TI ARM Dual-Core × Renesas Dual-GaN PFC, 2× Native 12V-2x6, 10-Year Warranty."
      ],
      summaryCtas: ["Read Guide: Mainstream ATX 3.1 Value PSUs →", "Read Guide: 750W / 850W Modular Gold PSUs →"],
      secTitles: [
        "1. Complete PSU Lineup Specification & Regional Inquiry Table",
        "2. Six Series Lineup Overview (Office Builds to AI Workstations)",
        "Deep Dive: All 6 Kiss Quiet PSU Series (ELITE II · MEGA-B II · SILENT GX3 · SILENT G3 · ARES · AIBARZA)",
        "3. GPU-to-PSU Wattage Reference Table (NVIDIA RTX 50 & AMD RX 9000 Series)",
        "Why Choose Kiss Quiet? (6 Engineering & Craftsmanship Pillars)",
        "4. PSU DIY Building, B2B Distribution & FAQ (21 Complete Answers)"
      ],
      table1Head: ["Performance Tier", "Recommended Model", "Efficiency", "ATX 3.1 / 12V-2x6", "Cables & Fan", "Warranty", "Regional Quote"],
      table2Head: ["Comparison Item", "SILENT GX3 (650W)", "SILENT G3 (650W / 750W / 850W / 1000W)"],
      table3Head: ["Build Tier / GPU Class", "Est. GPU TDP", "Recommended PSU", "Kiss Quiet Recommendation", "Positioning"],
      subCompare: "Quick Comparison: SILENT GX3 vs. SILENT G3 Dual-Gold Series",
      calcNote: '※ Recommended wattages include CPU full-load and upgrade headroom. Not sure what wattage you need? Try the <a href="psu.html#calculator" style="color:#38bdf8;font-weight:700;">Kiss Quiet Online PSU Wattage Calculator</a>.',
      btnSpec: "View Specs",
      btnShop: "Regional Inquiry",
      btnDeep: ["Explore ELITE II", "Explore MEGA-B II", "Explore SILENT GX3", "Explore SILENT G3", "Explore ARES Platinum", "Explore AIBARZA 1616W"],
      btnDeep2: ["Regional Inquiry", "Regional Inquiry", "Value Guide", "750W/850W Guide", "Project Inquiry", "AI Project Inquiry"],
      overviewCards: [
        { tag: "Essential Office Build Pick", h3: "ELITE II 500W / 600W", p: "Built for office, education, and daily media PCs with Japanese capacitors, 120mm FDB silent thermal fan, ErP <0.5W standby, 6 protections, and 3-year warranty." },
        { tag: "Durable Bronze Mainstream (Black / White)", h3: "MEGA-B II 550W / 650W / 750W", p: "80 PLUS Bronze efficiency, double-forward topology, 100% Japanese capacitors, 8 comprehensive protections (OVP/OPP/SCP/OCP/UVP/OTP/NLP/SIP), and 5-year warranty." },
        { tag: "Best-Value Dual-Gold Direct ATX 3.1", h3: "SILENT GX3 650W Dual-Gold", p: "80 PLUS & Cybenetics Dual-Gold certified with ATX 3.1 native H++ 12V-2x6, <30mV low ripple, Japanese 450V main capacitor, and Black/White editions for RTX 5050/5060." },
        { tag: "Full-Modular Dual-Gold Core Lineup", h3: "SILENT G3 650W / 750W / 850W / 1000W", p: "Half-bridge LLC + DC-DC with 105°C Japanese capacitors, native H++ 12V-2x6, 140mm FDB fan with one-touch ECO zero-RPM, 7-Yr (10-Yr on 1000W) warranty." },
        { tag: "Flagship Gaming Platinum (1000W–1300W)", h3: "ARES 1000W / 1200W / 1300W", p: "Designed for RTX 5080 / RTX 5090 single-GPU flagships and extreme overclocking. 80 PLUS Platinum, L-type native 12V-2x6, 140mm FDB airflow mesh, 10-year warranty." },
        { tag: "Flagship AI Workstation King (1616W)", h3: "AIBARZA 1616W Dual-Titanium (MIT)", p: "80 PLUS & Cybenetics Dual-Titanium, Made in Taiwan. TI ARM Dual-Core digital control × Renesas Dual-GaN interleaved PFC, dual 2× native 12V-2x6 (600W), 10-year warranty." }
      ],
      pillars: [
        { tag: "01 · In-House R&D × Optimized Airflow", h3: "Taiwan R&D & MIT Flagship Durability", p: "Kiss Quiet's Taiwan engineering team continuously optimizes thermal airflow across every lineup; flagship AIBARZA 1616W is proudly Made in Taiwan with TI ARM + Renesas Dual-GaN." },
        { tag: "02 · 80 PLUS × Cybenetics × BSMI", h3: "Triple Efficiency & Safety Certification", p: "BSMI R38256 certified across the entire lineup, covering 80 PLUS Bronze through Dual-Titanium with Cybenetics efficiency and acoustics verification." },
        { tag: "03 · Japanese Capacitors Across All Tiers", h3: "Zero Shortcuts From Entry to Titanium", p: "Every tier pairs matched topologies with Japanese capacitors — from Double-Forward Bronze to LLC + DC-DC Gold/Platinum and Dual-GaN Digital Titanium." },
        { tag: "04 · Native ATX 3.1 × Black & White", h3: "Native 12V-2x6 & Pure-White Aesthetics", p: "All Gold, Platinum, and Titanium models feature native ATX 3.1 / PCIe 5.1 12V-2x6 (H++ 600W) embossed cables; SILENT G3 & GX3 offer both Matte Black and Pure White." },
        { tag: "05 · Smart Thermal Acoustic Control", h3: "FDB Hydraulic Fans × One-Touch ECO", p: "Precision thermal fan curves with 120mm/140mm FDB silent bearings; SILENT G3 adds one-touch ECO Zero-RPM for 0dB silent idle operation." },
        { tag: "06 · Direct Factory Warranty Support", h3: "3–10 Year Warranty & Global Support", p: "Direct Taiwan factory engineering support and regional RMA service via hotline +886-2-89701310/20 and sales@kissquiet.com.tw." }
      ],
      faqCats: [
        "1. Performance Tiers, Wattage Headroom & GPU Matching",
        "2. ATX 3.1 Connectors, Modular Cables & Certifications",
        "3. Installation Best Practices, Protections & Regional Warranty",
        "4. Distributors, System Integrators & OEM / ODM Projects",
        "5. Advanced Hardware & High-Wattage Practical Tips"
      ],
      footer: '© 2026 Kiss Quiet (Maxux Technology Co., Ltd.) ｜ Hotline: +886-2-89701310 / 20 ｜ <a href="contact.html" style="color:#38bdf8;">Global &amp; OEM Inquiry</a> ｜ <a href="returns.html" style="color:#a1a1aa;">Warranty Policy</a>'
    },
    ja: {
      htmlLang: "ja",
      docTitle: "電源ユニット（PSU）選び方・全シリーズ比較ガイド | Kiss Quiet",
      heroImg: "assets/composites/news-psu-lineup-ja.jpg?v=1",
      nav: ["ホーム", "電源ユニット", "LED 照明", "容量計算機", "お問い合わせ"],
      kicker: "BUYING GUIDE · 公式 ATX 3.1 電源選定ガイド",
      h1: "クラス別 PC電源ユニット（PSU）おすすめ比較＆選び方ガイド",
      lead: "更新日：2026-12-21 ｜ 監修：Kiss Quiet 開発チーム。オフィス向け入門機から 80 PLUS Bronze/Gold ATX 3.1、RTX 5090向け Platinum、台湾製 1616W デュアル Titanium AI ワークステーション電源まで徹底解説。（各地域の販売価格は正規代理店へお問い合わせください。）",
      summaryTitle: "30秒でわかる結論（6クラス別おすすめモデル）",
      summaryBullets: [
        "<strong>オフィス・入門クラス</strong>：<strong>ELITE II 500W / 600W</strong> — 定格出力保証、日本製コンデンサ、120mm FDB 静音ファン、6重保護、3年保証。",
        "<strong>高耐久ブロンズ主力</strong>：<strong>MEGA-B II 550W–750W（黒／白）</strong> — 80 PLUS Bronze、日本製コンデンサ100%、8重保護、5年保証。",
        "<strong>高コスパ直出しゴールド ATX 3.1</strong>：<strong>SILENT GX3 650W（黒／白）</strong> — 80 PLUS & Cybenetics デュアル Gold、ネイティブ 12V-2x6 エンボスケーブル、5年保証。",
        "<strong>フルモジュラー静音ゴールド主力</strong>：<strong>SILENT G3 650W / 750W / 850W / 1000W</strong> — 黒・白ラインナップ、140mm FDB＋ECO ゼロRPM、7年保証（1000Wは10年保証）。",
        "<strong>フラッグシップ Platinum（1000W–1300W）</strong>：<strong>ARES 1000W–1300W</strong> — RTX 5080 / 5090・OC向け、L字ネイティブ 12V-2x6、10年保証。",
        "<strong>AI ワークステーション王者（1616W・台湾製）</strong>：<strong>AIBARZA 1616W</strong> — デュアル Titanium、TI ARM × Renesas デュアル GaN、ネイティブ 12V-2x6 × 2系統、10年保証。"
      ],
      summaryCtas: ["特集：コスパ最強 ATX 3.1 電源比較 →", "特集：750W/850W ゴールド電源比較 →"],
      secTitles: [
        "1. クラス別 電源ユニット仕様・お問い合わせ一覧表",
        "2. 全6シリーズ主力モデル徹底解説（入門機から AI ワークステーションまで）",
        "シリーズ別ディープダイブ（ELITE II・MEGA-B II・SILENT GX3・SILENT G3・ARES・AIBARZA）",
        "3. グラフィックボード別 推奨電源容量早見表（RTX 50 / RX 9000 対応）",
        "Kiss Quiet が選ばれる 6 つの理由（設計・品質の強み）",
        "4. PC自作・法人調達・よくある質問 FAQ（全21問）"
      ],
      table1Head: ["クラス", "おすすめモデル", "効率認証", "ATX 3.1 / 12V-2x6", "ケーブル＆ファン", "メーカー保証", "地域別お見積り"],
      table2Head: ["比較項目", "SILENT GX3 (650W)", "SILENT G3 (650W / 750W / 850W / 1000W)"],
      table3Head: ["用途 / GPU クラス", "GPU 消費電力目安", "推奨容量", "Kiss Quiet 推奨モデル", "ポジショニング"],
      subCompare: "早見比較：SILENT GX3 と SILENT G3 デュアルゴールドの違い",
      btnSpec: "詳細スペック",
      btnShop: "地域代理店へ問合",
      btnDeep: ["ELITE II 詳細", "MEGA-B II 詳細", "SILENT GX3 詳細", "SILENT G3 詳細", "ARES Platinum 詳細", "AIBARZA 1616W 詳細"],
      btnDeep2: ["お問い合わせ", "お問い合わせ", "コスパ特集", "750W/850W 特集", "法人・案件相談", "AI ワークステーション相談"],
      footer: '© 2026 Kiss Quiet (Maxux Technology Co., Ltd.) ｜ TEL: +886-2-89701310 / 20 ｜ <a href="contact.html" style="color:#38bdf8;">法人・OEM お問い合わせ</a> ｜ <a href="returns.html" style="color:#a1a1aa;">保証ポリシー</a>'
    },
    de: {
      htmlLang: "de",
      docTitle: "Netzteil-Kaufberatung & Serienvergleich | Kiss Quiet",
      heroImg: "assets/composites/news-psu-lineup-de.jpg?v=1",
      nav: ["Startseite", "Netzteile", "LED-Beleuchtung", "Watt-Rechner", "Anfrage"],
      kicker: "KAUFBERATUNG · OFFIZIELLER ATX 3.1 PSU-GUIDE",
      h1: "Komplette Netzteil-Kaufberatung für jede Leistungsklasse",
      lead: "Aktualisiert: 2026-12-21 · Kiss Quiet F&E-Team. Von leisen Office-PCs und 80 PLUS Bronze/Gold ATX 3.1 Netzteilen bis zu 1000W–1300W Platinum Gaming-Systemen und dem 1616W Dual-Titanium AI-Flaggschiff Made in Taiwan. (EU-Preise variieren je nach Markt — bitte regionalen Distributor anfragen.)",
      summaryTitle: "30-Sekunden-Überblick (6 Leistungsklassen)",
      summaryCtas: ["Ratgeber: Preis-Leistungs-Netzteile →", "Ratgeber: 750W/850W Gold-Netzteile →"],
      secTitles: [
        "1. Spezifikationsübersicht & Regionale Preisanfrage",
        "2. Alle 6 Serien im Überblick (Office bis AI-Workstation)",
        "Serien-Detailanalyse (ELITE II · MEGA-B II · SILENT GX3 · SILENT G3 · ARES · AIBARZA)",
        "3. GPU-zu-Netzteil Watt-Referenztabelle (RTX 50 & RX 9000)",
        "Warum Kiss Quiet? (6 Ingenieurs- & Qualitätsvorteile)",
        "4. PC-Bau, B2B-Vertrieb & Häufige Fragen FAQ (21 Antworten)"
      ],
      table1Head: ["Leistungsklasse", "Empfohlenes Modell", "Effizienz", "ATX 3.1 / 12V-2x6", "Kabel & Lüfter", "Garantie", "Regionale Anfrage"],
      table2Head: ["Vergleichspunkt", "SILENT GX3 (650W)", "SILENT G3 (650W / 750W / 850W / 1000W)"],
      table3Head: ["System / GPU-Klasse", "GPU TDP", "Empfohlene Leistung", "Kiss Quiet Empfehlung", "Segment"],
      subCompare: "Schnellvergleich: SILENT GX3 vs. SILENT G3 Dual-Gold",
      btnSpec: "Details ansehen",
      btnShop: "Preisanfrage",
      btnDeep: ["ELITE II ansehen", "MEGA-B II ansehen", "SILENT GX3 ansehen", "SILENT G3 ansehen", "ARES Platinum ansehen", "AIBARZA 1616W ansehen"],
      btnDeep2: ["Preisanfrage", "Preisanfrage", "Einsteiger-Guide", "750W/850W Guide", "Projektanfrage", "AI-Projektanfrage"],
      footer: '© 2026 Kiss Quiet (Maxux Technology Co., Ltd.) ｜ Hotline: +886-2-89701310 / 20 ｜ <a href="contact.html" style="color:#38bdf8;">EU / B2B Anfrage</a> ｜ <a href="returns.html" style="color:#a1a1aa;">Garantiebedingungen</a>'
    },
    fr: {
      htmlLang: "fr",
      docTitle: "Guide d'Achat Alimentations PC & Comparatif | Kiss Quiet",
      heroImg: "assets/composites/news-psu-lineup-fr.jpg?v=1",
      nav: ["Accueil", "Alimentations", "Éclairage LED", "Calculateur", "Contact B2B"],
      kicker: "GUIDE D'ACHAT · ALIMENTATIONS ATX 3.1",
      h1: "Guide Complet d'Achat d'Alimentations PC Toutes Gammes",
      lead: "Mis à jour : 2026-12-21 · Équipe R&D Kiss Quiet. Des PC bureautiques aux configurations RTX 50 Gold/Platinum jusqu'au fleuron AI 1616W Dual-Titanium fabriqué à Taïwan. (Tarifs UE/internationaux sur demande auprès de votre distributeur local.)",
      summaryTitle: "Sélection Rapide en 30 Secondes (6 Gammes)",
      summaryCtas: ["Guide : Meilleures PSU Économiques →", "Guide : Meilleures 750W/850W Gold →"],
      secTitles: [
        "1. Tableau Comparatif des Spécifications et Devis Régional",
        "2. Aperçu des 6 Gammes (Bureautique à Station IA)",
        "Analyse Approfondie des 6 Séries (ELITE II · MEGA-B II · SILENT GX3 · SILENT G3 · ARES · AIBARZA)",
        "3. Tableau de Puissance par Carte Graphique (RTX 50 & RX 9000)",
        "Pourquoi Choisir Kiss Quiet ? (6 Piliers d'Ingénierie)",
        "4. Montage PC, Partenaires B2B & FAQ (21 Questions)"
      ],
      table1Head: ["Gamme", "Modèle Recommandé", "Efficacité", "ATX 3.1 / 12V-2x6", "Câbles & Ventilateur", "Garantie", "Devis Régional"],
      table2Head: ["Critère", "SILENT GX3 (650W)", "SILENT G3 (650W / 750W / 850W / 1000W)"],
      table3Head: ["Configuration / GPU", "TDP GPU", "Puissance Conseillée", "Recommandation Kiss Quiet", "Segment"],
      subCompare: "Comparatif Rapide : SILENT GX3 vs. SILENT G3 Dual-Gold",
      btnSpec: "Voir les specs",
      btnShop: "Devis Régional",
      btnDeep: ["Découvrir ELITE II", "Découvrir MEGA-B II", "Découvrir SILENT GX3", "Découvrir SILENT G3", "Découvrir ARES Platinum", "Découvrir AIBARZA 1616W"],
      btnDeep2: ["Devis Régional", "Devis Régional", "Guide Éco", "Guide 750W/850W", "Demande Projet", "Projet Station IA"],
      footer: '© 2026 Kiss Quiet (Maxux Technology Co., Ltd.) ｜ Tél : +886-2-89701310 / 20 ｜ <a href="contact.html" style="color:#38bdf8;">Contact UE &amp; OEM</a> ｜ <a href="returns.html" style="color:#a1a1aa;">Garantie</a>'
    },
    es: {
      htmlLang: "es",
      docTitle: "Guía de Compra de Fuentes de Poder PSU | Kiss Quiet",
      heroImg: "assets/composites/news-psu-lineup-es.jpg?v=1",
      nav: ["Inicio", "Fuentes PSU", "Iluminación LED", "Calculadora", "Contacto B2B"],
      kicker: "GUÍA DE COMPRA · FUENTES ATX 3.1 OFICIALES",
      h1: "Guía Completa de Compra de Fuentes de Poder por Gama",
      lead: "Actualizado: 2026-12-21 · Equipo I+D Kiss Quiet. Desde PCs de oficina y fuentes 80 PLUS Bronze/Gold ATX 3.1 hasta Platinum 1300W y la insignia 1616W Dual-Titanium para estaciones IA. (Precios regionales según mercado y distribuidor local.)",
      summaryTitle: "Resumen Rápido en 30 Segundos (6 Gamas)",
      summaryCtas: ["Guía: Fuentes Calidad-Precio →", "Guía: Fuentes 750W/850W Gold →"],
      secTitles: [
        "1. Tabla Comparativa de Especificaciones y Cotización Regional",
        "2. Resumen de las 6 Series (Oficina a Estación IA)",
        "Análisis Profundo: 6 Series (ELITE II · MEGA-B II · SILENT GX3 · SILENT G3 · ARES · AIBARZA)",
        "3. Tabla de Potencia por Tarjeta Gráfica (RTX 50 y RX 9000)",
        "¿Por Qué Elegir Kiss Quiet? (6 Ventajas de Ingeniería)",
        "4. Montaje PC, Distribuidores B2B y Preguntas Frecuentes (21 FAQ)"
      ],
      table1Head: ["Gama", "Modelo Recomendado", "Eficiencia", "ATX 3.1 / 12V-2x6", "Cables y Ventilador", "Garantía", "Cotización Regional"],
      table2Head: ["Comparación", "SILENT GX3 (650W)", "SILENT G3 (650W / 750W / 850W / 1000W)"],
      table3Head: ["Equipo / GPU", "TDP GPU", "Potencia Sugerida", "Recomendación Kiss Quiet", "Segmento"],
      subCompare: "Comparación Rápida: SILENT GX3 vs. SILENT G3 Dual-Gold",
      btnSpec: "Ver especificaciones",
      btnShop: "Cotizar",
      btnDeep: ["Ver ELITE II", "Ver MEGA-B II", "Ver SILENT GX3", "Ver SILENT G3", "Ver ARES Platinum", "Ver AIBARZA 1616W"],
      btnDeep2: ["Cotizar", "Cotizar", "Guía Económica", "Guía 750W/850W", "Cotizar Proyecto", "Cotizar Estación IA"],
      footer: '© 2026 Kiss Quiet (Maxux Technology Co., Ltd.) ｜ Tel: +886-2-89701310 / 20 ｜ <a href="contact.html" style="color:#38bdf8;">Contacto Global y OEM</a> ｜ <a href="returns.html" style="color:#a1a1aa;">Garantía</a>'
    },
    it: {
      htmlLang: "it",
      docTitle: "Guida all'Acquisto Alimentatori PC (PSU) | Kiss Quiet",
      heroImg: "assets/composites/news-psu-lineup-it.jpg?v=1",
      nav: ["Home", "Alimentatori", "Illuminazione LED", "Calcolatore", "Contatti B2B"],
      kicker: "GUIDA ALL'ACQUISTO · ALIMENTATORI ATX 3.1",
      h1: "Guida Completa agli Alimentatori PC per Ogni Fascia",
      lead: "Aggiornato: 2026-12-21 · Team R&S Kiss Quiet. Dai PC da ufficio agli alimentatori 80 PLUS Bronze/Gold ATX 3.1 fino ai Platinum 1300W e all'ammiraglia 1616W Dual-Titanium per workstation AI. (Prezzi UE/regionali su richiesta presso i distributori locali.)",
      summaryTitle: "Scelte Rapide in 30 Secondi (6 Fasce)",
      summaryCtas: ["Guida: Migliori PSU Economiche →", "Guida: Migliori 750W/850W Gold →"],
      secTitles: [
        "1. Tabella Specifiche e Quotazione Regionale",
        "2. Panoramica delle 6 Serie (Ufficio a Workstation AI)",
        "Approfondimento 6 Serie (ELITE II · MEGA-B II · SILENT GX3 · SILENT G3 · ARES · AIBARZA)",
        "3. Tabella Potenza Consigliata per Scheda Video (RTX 50 & RX 9000)",
        "Perché Scegliere Kiss Quiet? (6 Pilastri Tecnologici)",
        "4. Assemblaggio PC, Partner B2B e FAQ (21 Risposte)"
      ],
      table1Head: ["Fascia", "Modello Consigliato", "Efficienza", "ATX 3.1 / 12V-2x6", "Cavi e Ventola", "Garanzia", "Quotazione"],
      table2Head: ["Confronto", "SILENT GX3 (650W)", "SILENT G3 (650W / 750W / 850W / 1000W)"],
      table3Head: ["Sistema / GPU", "TDP GPU", "Potenza Consigliata", "Consiglio Kiss Quiet", "Segmento"],
      subCompare: "Confronto Rapido: SILENT GX3 vs. SILENT G3 Dual-Gold",
      btnSpec: "Vedi specifiche",
      btnShop: "Richiedi Quotazione",
      btnDeep: ["Scopri ELITE II", "Scopri MEGA-B II", "Scopri SILENT GX3", "Scopri SILENT G3", "Scopri ARES Platinum", "Scopri AIBARZA 1616W"],
      btnDeep2: ["Richiedi Quotazione", "Richiedi Quotazione", "Guida Entry", "Guida 750W/850W", "Richiedi Preventivo", "Preventivo AI"],
      footer: '© 2026 Kiss Quiet (Maxux Technology Co., Ltd.) ｜ Tel: +886-2-89701310 / 20 ｜ <a href="contact.html" style="color:#38bdf8;">Contatti UE &amp; OEM</a> ｜ <a href="returns.html" style="color:#a1a1aa;">Garanzia</a>'
    }
  };

  const origCache = {};
  function saveOrig() {
    if (origCache.saved) return;
    origCache.saved = true;
    const summaryUl = document.querySelector(".guide-summary ul");
    origCache.summaryUl = summaryUl ? summaryUl.innerHTML : "";
    origCache.tablesHead = Array.from(document.querySelectorAll("table.guide-table thead tr")).map((tr) => tr.innerHTML);
    origCache.tablesBody = Array.from(document.querySelectorAll("table.guide-table tbody")).map((tb) => tb.innerHTML);
    const grids = document.querySelectorAll(".tier-grid");
    origCache.overviewCards = grids[0] ? Array.from(grids[0].querySelectorAll(".tier-card > div:first-child")).map((d) => d.innerHTML) : [];
    origCache.deepCards = grids[1] ? Array.from(grids[1].querySelectorAll(".tier-card > div:first-child")).map((d) => d.innerHTML) : [];
    origCache.pillars = grids[2] ? Array.from(grids[2].querySelectorAll(".tier-card > div:first-child")).map((d) => d.innerHTML) : [];
    const subH3 = document.querySelector("section.guide-sec:nth-of-type(4) > h3");
    origCache.subCompare = subH3 ? subH3.textContent : "";
    const calcNote = document.querySelector("section.guide-sec:nth-of-type(5) > p");
    origCache.calcNote = calcNote ? calcNote.innerHTML : "";
    origCache.faqCats = Array.from(document.querySelectorAll("section.guide-sec:last-of-type > h3")).map((h) => h.textContent);
    origCache.faqItems = Array.from(document.querySelectorAll(".faq-item")).map((el) => el.innerHTML);
  }

  function applyGuideLang(lang) {
    saveOrig();
    const code = LANG_META[lang] ? lang : "zh";
    const extra = (window.KQ_PSU_GUIDE_EXTRA && window.KQ_PSU_GUIDE_EXTRA[code]) || null;
    const d = extra ? Object.assign({}, LANG_META[code], extra) : LANG_META[code];
    const en = LANG_META.en;
    const isZh = code === "zh";
    document.documentElement.lang = d.htmlLang;
    document.title = d.docTitle;

    const heroImg = document.querySelector(".guide-wrap figure img");
    if (heroImg && d.heroImg) heroImg.src = d.heroImg;

    const navLinks = document.querySelectorAll(".guide-nav-links > a");
    navLinks.forEach((a, i) => {
      if (d.nav[i]) a.textContent = d.nav[i];
      if (i === 4) a.href = isZh ? "shop.html" : "contact.html";
    });

    const kicker = document.querySelector(".guide-kicker");
    if (kicker) kicker.textContent = d.kicker;
    const h1 = document.querySelector(".guide-h1");
    if (h1) h1.textContent = d.h1;
    const lead = document.querySelector(".guide-lead");
    if (lead) lead.textContent = d.lead;

    const sumH2 = document.querySelector(".guide-summary h2");
    if (sumH2) sumH2.textContent = d.summaryTitle;
    const sumUl = document.querySelector(".guide-summary ul");
    if (sumUl) {
      sumUl.innerHTML = isZh ? origCache.summaryUl : (d.summaryBullets || en.summaryBullets).map((b) => `<li>${b}</li>`).join("");
    }
    const sumCtas = document.querySelectorAll(".guide-summary .tier-actions a");
    sumCtas.forEach((a, i) => {
      if (d.summaryCtas && d.summaryCtas[i]) a.textContent = d.summaryCtas[i];
      if (i === 0) a.href = isZh ? "2027-psu-under-2000.html" : "2027-psu-under-2000-en.html";
      if (i === 1) a.href = isZh ? "2027-psu-under-3000.html" : "2027-psu-under-3000-en.html";
    });

    const secH2s = document.querySelectorAll("section.guide-sec > h2");
    secH2s.forEach((h2, i) => {
      if (d.secTitles && d.secTitles[i]) h2.textContent = d.secTitles[i];
    });

    const theadRows = document.querySelectorAll("table.guide-table thead tr");
    const tbodies = document.querySelectorAll("table.guide-table tbody");
    if (isZh) {
      theadRows.forEach((tr, i) => { if (origCache.tablesHead[i]) tr.innerHTML = origCache.tablesHead[i]; });
      tbodies.forEach((tb, i) => { if (origCache.tablesBody[i]) tb.innerHTML = origCache.tablesBody[i]; });
    } else {
      const thSets = [d.table1Head || en.table1Head, d.table2Head || en.table2Head, d.table3Head || en.table3Head];
      theadRows.forEach((tr, i) => { if (thSets[i]) tr.innerHTML = thSets[i].map((t) => `<th>${t}</th>`).join(""); });
      const inqText = INQUIRY_LABEL[code] || INQUIRY_LABEL.en;
      const inqLink = `<a href="contact.html" class="price-badge" style="color:#38bdf8;text-decoration:none;">${inqText}</a>`;
      const t1Rows = (d.table1Rows || EN_TABLE1_ROWS);
      const t2Rows = (d.table2Rows || EN_TABLE2_ROWS);
      const t3Rows = (d.table3Rows || EN_TABLE3_ROWS);
      if (tbodies[0]) {
        tbodies[0].innerHTML = t1Rows.map((r) => `<tr>${r.map((c) => `<td>${c === "__INQ__" ? inqLink : c}</td>`).join("")}</tr>`).join("");
      }
      if (tbodies[1]) {
        tbodies[1].innerHTML = t2Rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("");
      }
      if (tbodies[2]) {
        tbodies[2].innerHTML = t3Rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("");
      }
    }

    const subH3 = document.querySelector("section.guide-sec:nth-of-type(4) > h3");
    if (subH3) subH3.textContent = isZh ? origCache.subCompare : (d.subCompare || en.subCompare);
    const calcNote = document.querySelector("section.guide-sec:nth-of-type(5) > p");
    if (calcNote) calcNote.innerHTML = isZh ? origCache.calcNote : (d.calcNote || en.calcNote);

    const grids = document.querySelectorAll(".tier-grid");
    if (grids[0]) {
      grids[0].querySelectorAll(".tier-card").forEach((card, i) => {
        const body = card.querySelector("div:first-child");
        if (body) {
          if (isZh && origCache.overviewCards[i]) {
            body.innerHTML = origCache.overviewCards[i];
          } else {
            const ov = (d.overviewCards || en.overviewCards)[i];
            if (ov) {
              const tagEl = body.querySelector(".tag");
              const h3El = body.querySelector("h3");
              const pEl = body.querySelector("p");
              if (tagEl) tagEl.textContent = ov.tag;
              if (h3El) h3El.textContent = ov.h3;
              if (pEl) pEl.textContent = ov.p;
            }
          }
        }
        const btns = card.querySelectorAll(".tier-actions a");
        if (btns[0]) btns[0].textContent = d.btnSpec;
        if (btns[1]) {
          btns[1].textContent = d.btnShop;
          btns[1].href = isZh ? "shop.html" : "contact.html";
        }
      });
    }

    if (grids[1]) {
      grids[1].querySelectorAll(".tier-card").forEach((card, i) => {
        const body = card.querySelector("div:first-child");
        if (body) {
          if (isZh && origCache.deepCards[i]) {
            body.innerHTML = origCache.deepCards[i];
          } else {
            const dc = (d.deepCards || EN_DEEP_CARDS)[i];
            if (dc) {
              const tagEl = body.querySelector(".tag");
              const h3El = body.querySelector("h3");
              const leadP = body.querySelector("p");
              const ul = body.querySelector("ul");
              const noteP = body.querySelector(".tier-note");
              if (tagEl) tagEl.textContent = dc.tag;
              if (h3El) h3El.textContent = dc.h3;
              if (leadP) leadP.innerHTML = `<strong>${dc.lead}</strong>`;
              if (ul) ul.innerHTML = dc.bullets.map((b) => `<li>${b}</li>`).join("");
              if (noteP) noteP.innerHTML = dc.note;
            }
          }
        }
        const btns = card.querySelectorAll(".tier-actions a");
        if (btns[0] && d.btnDeep && d.btnDeep[i]) btns[0].textContent = d.btnDeep[i];
        if (btns[1] && d.btnDeep2 && d.btnDeep2[i]) {
          btns[1].textContent = d.btnDeep2[i];
          if (i === 0 || i === 1) btns[1].href = isZh ? "shop.html" : "contact.html";
          if (i === 2) btns[1].href = isZh ? "2027-psu-under-2000.html" : "2027-psu-under-2000-en.html";
          if (i === 3) btns[1].href = isZh ? "2027-psu-under-3000.html" : "2027-psu-under-3000-en.html";
        }
      });
    }

    if (grids[2]) {
      grids[2].querySelectorAll(".tier-card").forEach((card, i) => {
        const body = card.querySelector("div:first-child");
        if (!body) return;
        if (isZh && origCache.pillars[i]) {
          body.innerHTML = origCache.pillars[i];
        } else {
          const pl = (d.pillars || en.pillars)[i];
          if (pl) {
            const tagEl = body.querySelector(".tag");
            const h3El = body.querySelector("h3");
            const pEl = body.querySelector("p");
            if (tagEl) tagEl.textContent = pl.tag;
            if (h3El) h3El.textContent = pl.h3;
            if (pEl) pEl.textContent = pl.p;
          }
        }
      });
    }

    const faqH3s = document.querySelectorAll("section.guide-sec:last-of-type > h3");
    faqH3s.forEach((h3, i) => {
      if (isZh && origCache.faqCats[i]) {
        h3.textContent = origCache.faqCats[i];
      } else {
        const cats = d.faqCats || en.faqCats;
        if (cats[i]) h3.textContent = cats[i];
      }
    });

    const faqItems = document.querySelectorAll(".faq-item");
    const faqList = (d.faqs || EN_FAQS);
    faqItems.forEach((item, i) => {
      if (isZh && origCache.faqItems[i]) {
        item.innerHTML = origCache.faqItems[i];
      } else if (faqList[i]) {
        item.innerHTML = `<h3>${faqList[i][0]}</h3><p>${faqList[i][1]}</p>`;
      }
    });

    const footer = document.querySelector(".guide-footer");
    if (footer && d.footer) footer.innerHTML = d.footer;

    const sel = document.getElementById("guideLangSelect");
    if (sel && sel.value !== code) sel.value = code;
  }

  document.addEventListener("DOMContentLoaded", function () {
    const sel = document.getElementById("guideLangSelect");
    const saved = localStorage.getItem("kq_lang") || "zh";
    const initLang = LANG_META[saved] ? saved : "zh";
    if (sel) {
      sel.value = initLang;
      sel.addEventListener("change", function () {
        const next = sel.value || "zh";
        localStorage.setItem("kq_lang", next);
        applyGuideLang(next);
      });
    }
    if (initLang !== "zh") {
      applyGuideLang(initLang);
    }
  });
})();
