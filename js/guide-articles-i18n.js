/* Kiss Quiet News / Guide Articles — Unified 7-Language Instant Localization (zh/en/ja/de/fr/es/it) */
(function () {
  const NAV = {
    zh: { home: "官網首頁", psu: "電源供應器", led: "LED 專業照明", u2k: "2,000 元以下推薦", u3k: "3,000 元以下推薦", allGuide: "電源選購指南", shop: "官方商城" },
    en: { home: "Home", psu: "Power Supplies", led: "LED Lighting", u2k: "650W Value Guide", u3k: "750W/850W Guide", allGuide: "Full PSU Guide", shop: "Regional Inquiry" },
    ja: { home: "ホーム", psu: "電源ユニット", led: "LED 照明", u2k: "650W コスパ特集", u3k: "750W/850W 特集", allGuide: "電源選び方総覧", shop: "お問い合わせ" },
    de: { home: "Startseite", psu: "Netzteile", led: "LED-Beleuchtung", u2k: "650W Preis-Tipp", u3k: "750W/850W Guide", allGuide: "PSU-Gesamtguide", shop: "EU-Anfrage" },
    fr: { home: "Accueil", psu: "Alimentations", led: "Éclairage LED", u2k: "Guide 650W", u3k: "Guide 750W/850W", allGuide: "Guide Complet", shop: "Contact UE" },
    es: { home: "Inicio", psu: "Fuentes PSU", led: "Iluminación LED", u2k: "Guía 650W", u3k: "Guía 750W/850W", allGuide: "Guía Completa", shop: "Contacto B2B" },
    it: { home: "Home", psu: "Alimentatori", led: "Illuminazione LED", u2k: "Guida 650W", u3k: "Guida 750W/850W", allGuide: "Guida Completa", shop: "Contatti UE" }
  };

  const INQ = {
    en: "Contact Local Distributor / Regional MSRP",
    ja: "正規代理店へお見積り（地域別価格）",
    de: "EU-Preis (EUR) auf Anfrage beim Distributor",
    fr: "Tarif UE (EUR) sur demande distributeur",
    es: "Precio UE (EUR) según distribuidor local",
    it: "Prezzo UE (EUR) su richiesta distributore"
  };

  const FOOTER = {
    en: '© 2026 Kiss Quiet (Maxux Technology Co., Ltd.) ｜ Hotline: +886-2-89701310 / 20 ｜ <a href="contact.html">Global &amp; OEM Inquiry</a> ｜ <a href="where-to-buy.html">Where to Buy</a> ｜ <a href="returns.html">Warranty Policy</a>',
    ja: '© 2026 Kiss Quiet (Maxux Technology Co., Ltd.) ｜ TEL: +886-2-89701310 / 20 ｜ <a href="contact.html">法人・OEM お問い合わせ</a> ｜ <a href="where-to-buy.html">販売拠点</a> ｜ <a href="returns.html">保証ポリシー</a>',
    de: '© 2026 Kiss Quiet (Maxux Technology Co., Ltd.) ｜ Hotline: +886-2-89701310 / 20 ｜ <a href="contact.html">EU &amp; OEM Anfrage</a> ｜ <a href="where-to-buy.html">Bezugsquellen</a> ｜ <a href="returns.html">Garantie</a>',
    fr: '© 2026 Kiss Quiet (Maxux Technology Co., Ltd.) ｜ Tél : +886-2-89701310 / 20 ｜ <a href="contact.html">Contact UE &amp; OEM</a> ｜ <a href="where-to-buy.html">Où acheter</a> ｜ <a href="returns.html">Garantie</a>',
    es: '© 2026 Kiss Quiet (Maxux Technology Co., Ltd.) ｜ Tel: +886-2-89701310 / 20 ｜ <a href="contact.html">Contacto Global y OEM</a> ｜ <a href="where-to-buy.html">Dónde comprar</a> ｜ <a href="returns.html">Garantía</a>',
    it: '© 2026 Kiss Quiet (Maxux Technology Co., Ltd.) ｜ Tel: +886-2-89701310 / 20 ｜ <a href="contact.html">Contatti UE &amp; OEM</a> ｜ <a href="where-to-buy.html">Dove acquistare</a> ｜ <a href="returns.html">Garanzia</a>'
  };

  const PAGE_DATA = {
    u2000: {
      en: {
        title: "Best-Value 650W ATX 3.1 Gold PSU Guide | Kiss Quiet",
        crumb: '<a href="index.html">Home</a> / <a href="psu-guide-2027.html">PSU Buying Guide</a> / 650W Value Gold Picks',
        kicker: "PSU GUIDE · 650W ATX 3.1 VALUE GOLD TIER",
        h1: "Best-Value 650W ATX 3.1 80 PLUS Gold PSU Buying Guide",
        p1: "Building a mainstream gaming PC no longer requires settling for legacy Bronze or non-ATX 3.1 units. By focusing on four essentials — 80 PLUS Gold efficiency, native ATX 3.1 / PCIe 5.1 support, DC-DC voltage regulation, and a quiet FDB fan — you can achieve flagship stability at high value.",
        p2: 'Kiss Quiet’s <a href="product.html?id=silent-gx3">Silent GX3 650W</a> and <a href="product.html?id=silent-g3">Silent G3 650W Full Modular</a> both come in Matte Black and Pure White editions, effortlessly powering NVIDIA RTX 5050 / RTX 5060 mainstream builds. (Regional pricing varies by market — contact your local distributor for quotes.)',
        h2s: ["3 Must-Have Specs in a High-Value 650W Gold PSU", "Silent GX3 650W vs. Silent G3 650W Specification Comparison", "Which 650W Model Should You Choose?", "Frequently Asked Questions (FAQ)"],
        bullets1: [
          "<strong>Native ATX 3.1 & 12V-2x6 Connector</strong>: Native 16-pin GPU power avoids adapter risks and handles transient GPU power spikes cleanly.",
          "<strong>80 PLUS Gold + DC-DC Regulation</strong>: Higher efficiency means less heat and quieter fan speeds, protecting your motherboard and SSDs.",
          "<strong>Soft Embossed Cables & FDB Hydraulic Fan</strong>: Flexible embossed cables simplify routing in compact cases while FDB bearings deliver long-term silence."
        ],
        th: ["Specification", "Kiss Quiet Silent GX3 650W", "Kiss Quiet Silent G3 650W"],
        rows: [
          ["Regional Pricing", "__INQ__", "__INQ__"],
          ["Color Editions", "Matte Black / Pure White", "Matte Black / Pure White"],
          ["Standard", "ATX 3.1 & PCIe 5.1", "ATX 3.1 & PCIe 5.1 (L-Type 12V-2x6)"],
          ["Efficiency", "80 PLUS & Cybenetics Dual-Gold", "80 PLUS & Cybenetics Dual-Gold"],
          ["Cable Design", "Direct Soft Embossed Cables", "Full-Modular Soft Embossed Cables"],
          ["Cooling Fan", "120mm FDB Silent Fan", "140mm FDB Hydraulic Silent Fan"],
          ["Silent Mode", "Smart Thermal Curve", "Rear ECO Switch (0dB Below 40% Load)"],
          ["Capacitors & Circuit", "Japanese Caps, DC-DC (<30mV Ripple)", "100% Japanese 105°C Caps + Solid Caps, LLC + DC-DC (<20mV)"],
          ["Dimensions", "140 × 150 × 86 mm (Compact)", "160 × 150 × 86 mm"],
          ["Factory Warranty", "5-Year Warranty", "7-Year Warranty"]
        ],
        bullets2: [
          '<strong>Maximum Value & Compact 140mm Fit</strong>: Choose <a href="product.html?id=silent-gx3">Silent GX3 650W</a> — compact 140mm depth fits tight M-ATX cases with flexible direct embossed cables.',
          '<strong>Full-Modular Cleanliness & 0dB ECO Silence</strong>: Choose <a href="product.html?id=silent-g3">Silent G3 650W</a> — upgrades to full-modular embossed cables, 140mm FDB fan, one-touch ECO Zero-RPM, and 7-Year Warranty.'
        ],
        cross: '※ Need 750W or 850W for RTX 5070 Ti / 5080? Read next: <strong><a href="2027-psu-under-3000.html">750W / 850W Silent Full-Modular Gold PSU Guide →</a></strong>',
        ctas: ["Silent GX3 650W Specs", "Silent G3 650W Specs", "Regional / B2B Inquiry"],
        figcaps: [
          "Kiss Quiet Silent GX3 650W Pure White — White embossed cables in panoramic glass build",
          "Kiss Quiet Silent GX3 650W Matte Black — Clean dark ATX 3.1 PC build"
        ],
        faqs: [
          ["Q1: Can a value-tier 650W PSU offer both Full-Modular cables and ATX 3.1 Gold?", "A: Yes. Kiss Quiet Silent G3 650W combines ATX 3.1, Dual 80 PLUS & Cybenetics Gold, full-modular embossed cables, 100% Japanese capacitors, and a 7-Year Warranty."],
          ["Q2: Is 650W enough for mainstream RTX 5050 / RTX 5060 gaming rigs?", "A: Yes. Both Silent GX3 650W and Silent G3 650W stably drive RTX 5050 / 5060 builds. If you plan to upgrade to RTX 5070 Ti or 5080, step up to Silent G3 750W / 850W / 1000W."],
          ["Q3: How do I check regional pricing and authorized distributors?", 'A: Pricing varies by region (EU/JP/US/TW). Please visit our <a href="contact.html">Global &amp; OEM Inquiry</a> or <a href="where-to-buy.html">Where to Buy</a> page to connect with your local distributor.']
        ]
      },
      ja: {
        title: "高コスパ 650W ATX 3.1 ゴールド電源選び方ガイド | Kiss Quiet",
        crumb: '<a href="index.html">ホーム</a> / <a href="psu-guide-2027.html">電源選び方総覧</a> / 650W コスパ特集',
        kicker: "PSU GUIDE · 650W ATX 3.1 高コスパ Gold クラス",
        h1: "高コスパ 650W ATX 3.1 80 PLUS Gold 電源ユニット選び方ガイド",
        p1: "メインストリーム自作PCでも旧規格の電源で妥協する必要はありません。「80 PLUS Gold 効率・ATX 3.1 / PCIe 5.1 準拠・DC-DC 安定回路・FDB 静音ファン」の4点を押さえれば、高コスパで静音かつ堅牢な構成が実現できます。",
        p2: 'Kiss Quiet の <a href="product.html?id=silent-gx3">Silent GX3 650W</a> と <a href="product.html?id=silent-g3">Silent G3 650W フルモジュラー</a> はブラック／ホワイト両色を展開し、RTX 5050 / RTX 5060 搭載PCを安定駆動します。（地域別価格は正規代理店へお問い合わせください。）',
        h2s: ["高コスパ 650W 電源で妥協してはいけない 3 つの仕様", "Silent GX3 650W と Silent G3 650W の仕様比較", "どちらの 650W を選ぶべき？", "よくある質問（FAQ）"],
        bullets1: [
          "<strong>ATX 3.1 & ネイティブ 12V-2x6 対応</strong>：変換ケーブルによる接触不良や発熱リスクを避け、瞬間ピーク電力にも余裕で対応。",
          "<strong>80 PLUS Gold＋DC-DC 安定化回路</strong>：高効率で発熱を抑え、マザーボードとSSDをクリーンな電圧で保護。",
          "<strong>柔軟エンボスケーブル＆FDB 流体軸受ファン</strong>：配線しやすく静音性と長寿命を両立。"
        ],
        th: ["比較項目", "Kiss Quiet Silent GX3 650W", "Kiss Quiet Silent G3 650W"],
        rows: [
          ["地域別お見積り", "__INQ__", "__INQ__"],
          ["カラー展開", "マットブラック / ピュアホワイト", "マットブラック / ピュアホワイト"],
          ["電源規格", "ATX 3.1 & PCIe 5.1", "ATX 3.1 & PCIe 5.1（L字 12V-2x6）"],
          ["変換効率", "80 PLUS & Cybenetics デュアル Gold", "80 PLUS & Cybenetics デュアル Gold"],
          ["ケーブル設計", "直出し柔軟エンボスケーブル", "フルモジュラー柔軟エンボスケーブル"],
          ["冷却ファン", "120mm FDB 静音ファン", "140mm FDB 大口径静音ファン"],
          ["静音モード", "温度制御スマートファン", "背面 ECO スイッチ（40%負荷以下停止）"],
          ["コンデンサ＆回路", "日本製コンデンサ、DC-DC", "105°C 日本製コンデンサ100%、LLC + DC-DC（リップル20mV未満）"],
          ["本体サイズ", "140 × 150 × 86 mm（短尺）", "160 × 150 × 86 mm"],
          ["メーカー保証", "5年メーカー保証", "7年メーカー保証"]
        ],
        bullets2: [
          '<strong>コンパクト140mm・最大コスパ重視</strong>：<a href="product.html?id=silent-gx3">Silent GX3 650W</a>。M-ATX ケースにも収まりやすい140mm短尺ボディ。',
          '<strong>フルモジュラー・0dB ECO 静音・7年保証</strong>：<a href="product.html?id=silent-g3">Silent G3 650W</a>。純白ピラーレスケースにも最適なフルモジュラー仕様。'
        ],
        cross: '※ 750W / 850W が必要な方はこちら：<strong><a href="2027-psu-under-3000.html">750W／850W 静音フルモジュラー Gold 電源ガイド →</a></strong>',
        ctas: ["Silent GX3 650W 詳細", "Silent G3 650W 詳細", "法人・代理店お問い合わせ"],
        figcaps: [
          "Kiss Quiet Silent GX3 650W ピュアホワイト — 白色エンボスケーブル搭載ピラーレス構成",
          "Kiss Quiet Silent GX3 650W マットブラック — 洗練されたATX 3.1ビルド実例"
        ],
        faqs: [
          ["Q1：650W でもフルモジュラー＋ATX 3.1 Gold 仕様は選べますか？", "A：はい。Silent G3 650W は ATX 3.1、デュアル Gold、フルモジュラーエンボスケーブル、日本製コンデンサ100%、7年保証を備えています。"],
          ["Q2：650W で RTX 5050 / RTX 5060 は十分動きますか？", "A：十分安定動作します。将来 RTX 5070 Ti / 5080 へ強化予定の方は Silent G3 750W / 850W / 1000W をおすすめします。"],
          ["Q3：日本・海外での購入方法と価格は？", 'A：各地域の正規代理店・法人窓口へ <a href="contact.html">お問い合わせページ</a> よりご連絡ください。']
        ]
      }
    },
    u3000: {
      en: {
        title: "750W / 850W Silent Full-Modular Gold PSU Guide | Kiss Quiet",
        crumb: '<a href="index.html">Home</a> / <a href="psu-guide-2027.html">PSU Buying Guide</a> / 750W & 850W Modular Gold',
        kicker: "PSU GUIDE · 750W / 850W SILENT FULL-MODULAR GOLD",
        h1: "750W / 850W ATX 3.1 Silent Full-Modular Gold PSU Buying Guide",
        p1: "For mid-to-high-end gaming PCs and creator workstations, 750W and 850W are the sweet spot. Focusing on real component quality, acoustic design, and native ATX 3.1 readiness delivers flagship reliability without paying an inflated brand tax.",
        p2: 'The <a href="psu.html">Kiss Quiet Silent G3 Full-Modular Gold Series</a> (<strong>750W & 850W</strong>, Black & White editions) features 100% Japanese 105°C capacitors, a 140mm FDB silent fan, one-touch ECO Zero-RPM below 40% load, and a 7-Year Warranty. (Regional EU/JP/US pricing available via local distributors.)',
        h2s: ["4 Key Factors When Choosing a 750W / 850W Gold PSU", "Silent G3 750W vs. Silent G3 850W Specification Comparison", "Should You Choose 750W or 850W?", "Frequently Asked Questions (FAQ)"],
        bullets1: [
          "<strong>L-Type Native 12V-2x6 (H++) Cable</strong>: Protects tempered-glass side panels from excessive cable bending on wide modern GPUs.",
          "<strong>Dedicated ECO Zero-RPM Switch</strong>: Completely stops the 140mm fan below 40% load for 0dB silence during browsing and office work.",
          "<strong>100% Japanese 105°C Caps + <20mV Low Ripple</strong>: LLC + DC-DC regulation keeps heavy 4K gaming and rendering rock-solid.",
          "<strong>Matte Black & Pure White Embossed Full-Modular Cables</strong>: Color-matched flexible cables ready for panoramic glass builds."
        ],
        th: ["Specification", "Kiss Quiet Silent G3 750W", "Kiss Quiet Silent G3 850W"],
        rows: [
          ["Regional Pricing", "__INQ__", "__INQ__"],
          ["Color Editions", "Matte Black / Pure White", "Matte Black / Pure White"],
          ["Standard", "ATX 3.1 & PCIe 5.1", "ATX 3.1 & PCIe 5.1"],
          ["GPU Connector", "Native H++ 12V-2x6 (L-Type)", "Native H++ 12V-2x6 (L-Type)"],
          ["Efficiency", "80 PLUS & Cybenetics Dual-Gold", "80 PLUS & Cybenetics Dual-Gold"],
          ["Cable Design", "Full-Modular Embossed Cables", "Full-Modular Embossed Cables"],
          ["Cooling Fan", "140mm FDB Hydraulic Silent Fan", "140mm FDB Hydraulic Silent Fan"],
          ["Silent Control", "Rear ECO Switch (0dB Below 40% Load)", "Rear ECO Switch (0dB Below 40% Load)"],
          ["Capacitors & Topology", "100% Japanese 105°C Caps + Solid Caps, LLC + DC-DC (<20mV)", "100% Japanese 105°C Caps + Solid Caps, LLC + DC-DC (<20mV)"],
          ["Protections", "OVP / OPP / OTP / SCP / OCP / UVP", "OVP / OPP / OTP / SCP / OCP / UVP"],
          ["Factory Warranty", "7-Year Warranty", "7-Year Warranty"]
        ],
        bullets2: [
          '<strong>Choose <a href="product.html?id=silent-g3">Silent G3 750W</a></strong>: Ideal for 2K gaming builds with RTX 4070 Super / RTX 5070 class GPUs.',
          '<strong>Choose <a href="product.html?id=silent-g3">Silent G3 850W</a></strong>: Ideal for RTX 5070 Ti / RTX 5080 gaming and video editing — keeps daily loads lower so the fan stays longer in 0dB ECO mode.'
        ],
        cross: '※ Only need 650W for an RTX 5050 / 5060 build? Read next: <strong><a href="2027-psu-under-2000.html">650W Value ATX 3.1 Gold PSU Guide →</a></strong>',
        ctas: ["Silent G3 Full Specs", "Free PSU Wattage Calculator", "Regional / B2B Inquiry"],
        faqs: [
          ["Q1: Does Silent G3 850W compromise on internal components?", "A: Not at all. It uses 100% Japanese 105°C capacitors, solid polymer caps, LLC + DC-DC topology (<20mV ripple, <2% voltage regulation), and a 7-Year Warranty."],
          ["Q2: Are the modular cables on the Pure White edition also white?", "A: Yes — every full-modular embossed cable and connector on the white edition is color-matched white."],
          ["Q3: How do I obtain EU / international pricing and distribution info?", 'A: Regional pricing varies by VAT and market. Contact us via <a href="contact.html">Global &amp; OEM Inquiry</a> for local distributor details.']
        ]
      },
      ja: {
        title: "750W／850W 静音フルモジュラー Gold 電源選び方ガイド | Kiss Quiet",
        crumb: '<a href="index.html">ホーム</a> / <a href="psu-guide-2027.html">電源選び方総覧</a> / 750W・850W 特集',
        kicker: "PSU GUIDE · 750W / 850W 静音フルモジュラー Gold",
        h1: "750W／850W ATX 3.1 静音フルモジュラー Gold 電源の選び方ガイド",
        p1: "中〜上位ゲーミングPCやクリエイター向けPCでは 750W・850W が現在の主流です。内部パーツ品質・静音性・ATX 3.1 ネイティブ対応を重視することで、長く安心して使えるシステムを構築できます。",
        p2: '<a href="psu.html">Kiss Quiet Silent G3 フルモジュラー Gold シリーズ</a>（<strong>750W / 850W</strong>・黒白展開）は105°C日本製コンデンサ100%、140mm FDB 静音ファン、40%負荷以下 0dB ECO 停止、7年保証を備えます。（各地域の価格は正規代理店へお問い合わせください。）',
        h2s: ["750W／850W 電源を選ぶ際の 4 大ポイント", "Silent G3 750W と 850W の仕様比較", "750W と 850W はどちらを選ぶべき？", "よくある質問（FAQ）"],
        bullets1: [
          "<strong>L字ネイティブ 12V-2x6（H++）ケーブル</strong>：大型GPUでもガラスサイドパネルへの圧迫や無理な折れ曲げを防止。",
          "<strong>独立 ECO ゼロRPM スイッチ</strong>：40%負荷以下でファンを完全停止し、普段使いで 0dB の極致静音を実現。",
          "<strong>105°C 日本製コンデンサ100%＋20mV未満低リップル</strong>：長時間4Kゲームやレンダリングでも極めて安定。",
          "<strong>黒／白2色展開＆フルモジュラー柔軟エンボスケーブル</strong>：純白ピラーレス構成でも追加延長ケーブル不要。"
        ],
        th: ["比較項目", "Kiss Quiet Silent G3 750W", "Kiss Quiet Silent G3 850W"],
        rows: [
          ["地域別お見積り", "__INQ__", "__INQ__"],
          ["カラー展開", "マットブラック / ピュアホワイト", "マットブラック / ピュアホワイト"],
          ["電源規格", "ATX 3.1 & PCIe 5.1", "ATX 3.1 & PCIe 5.1"],
          ["GPU 補助電源", "ネイティブ H++ 12V-2x6（L字コネクタ）", "ネイティブ H++ 12V-2x6（L字コネクタ）"],
          ["変換効率", "80 PLUS & Cybenetics デュアル Gold", "80 PLUS & Cybenetics デュアル Gold"],
          ["ケーブル設計", "フルモジュラー柔軟エンボスケーブル", "フルモジュラー柔軟エンボスケーブル"],
          ["冷却ファン", "140mm FDB 流体軸受静音ファン", "140mm FDB 流体軸受静音ファン"],
          ["静音制御", "背面 ECO スイッチ（40%負荷以下停止）", "背面 ECO スイッチ（40%負荷以下停止）"],
          ["コンデンサ＆回路", "105°C 日本製コンデンサ100%、LLC + DC-DC（リップル20mV未満）", "105°C 日本製コンデンサ100%、LLC + DC-DC（リップル20mV未満）"],
          ["保護回路", "OVP / OPP / OTP / SCP / OCP / UVP", "OVP / OPP / OTP / SCP / OCP / UVP"],
          ["メーカー保証", "7年メーカー保証", "7年メーカー保証"]
        ],
        bullets2: [
          '<strong><a href="product.html?id=silent-g3">Silent G3 750W</a> がおすすめ</strong>：RTX 4070 Super / RTX 5070 クラスの2Kゲーミング構成に最適。',
          '<strong><a href="product.html?id=silent-g3">Silent G3 850W</a> がおすすめ</strong>：RTX 5070 Ti / RTX 5080 や動画編集・AI生成用途に。日常負荷率が下がり、0dB ECO 停止領域をより長く維持できます。'
        ],
        cross: '※ 650W クラスをお探しの方はこちら：<strong><a href="2027-psu-under-2000.html">650W 高コスパ ATX 3.1 Gold 電源ガイド →</a></strong>',
        ctas: ["Silent G3 詳細スペック", "無料 PSU 容量計算機", "法人・代理店お問い合わせ"],
        faqs: [
          ["Q1：Silent G3 850W の内部品質・安定性は十分ですか？", "A：はい。105°C日本製コンデンサ100%、固体コンデンサ、LLC + DC-DC 回路（リップル20mV未満）、7年保証を採用しています。"],
          ["Q2：ホワイトモデルのケーブルも白色ですか？", "A：はい、フルモジュラーのエンボスケーブルまで白色で統一されています。"],
          ["Q3：日本・海外での購入・代理店問い合わせ先は？", 'A：<a href="contact.html">お問い合わせページ</a> より地域別見積り・代理店情報をご案内いたします。']
        ]
      }
    },
    led: {
      en: {
        title: "Professional LED Lighting Planning & Selection Guide | Kiss Quiet",
        crumb: '<a href="index.html">Home</a> / <a href="led.html">LED Lighting</a> / LED Engineering Guide',
        kicker: "LED LIGHTING ENGINEERING · TECHNICAL SELECTION GUIDE",
        h1: "Professional LED Lighting Guide: Classroom Lux, Lumen Calculation, CCT & IP Ratings",
        p1: "Choosing professional LED lighting goes beyond wattage (W) — it requires matching Lux, Lumens (lm), Color Temperature (K), Color Rendering Index (CRI), and IP Protection Ratings to each space. Compiled by the Kiss Quiet Lighting Engineering Team.",
        h2s: [
          "1. Space-by-Space Lighting Blueprint (Classroom, Office, Home & Outdoor)",
          "2. Color Temperature Guide: 3000K Warm vs. 4000K Neutral vs. 6000K Daylight",
          "3. Room Area × Lumen Calculation Formula",
          "4. High CRI (Ra≥85), Flicker-Free & IEC 62471 RG0 Eye-Care Standards",
          "5. IP Ingress Protection Ratings Explained (IP20 / IP50 / IP55 / IP66 / IP67)",
          "6. Why Pure-Aluminum Thermal Management & BSMI R51384 / CE Matter",
          "7. Why Choose Kiss Quiet LED Professional Lighting?",
          "Frequently Asked Questions (16 Complete LED Engineering Answers)"
        ],
        ctas: ["Browse All LED Products", "Regional / Project Inquiry", "OEM / Engineering Quote"]
      },
      ja: {
        title: "LED 専門照明計画・選び方完全ガイド | Kiss Quiet",
        crumb: '<a href="index.html">ホーム</a> / <a href="led.html">LED 照明</a> / LED 照明技術ガイド',
        kicker: "LED LIGHTING ENGINEERING · 専門照明技術コラム",
        h1: "LED 専門照明計画・選び方ガイド：教室照度・ルーメン計算・色温度・IP保護等級",
        p1: "LED 照明選びはワット数（W）だけでなく、空間用途に応じた照度（Lux）・全光束（lm）・色温度（K）・演色性（CRI Ra≥85）・IP 防水防塵等級の最適設計が重要です。Kiss Quiet 照明開発チームがわかりやすく解説します。",
        h2s: [
          "1. 教室・オフィス・住宅・屋外の空間別照明プラン",
          "2. 色温度の選び方：3000K 電球色・4000K 温白色・6000K 昼光色",
          "3. 面積 × ルーメン（lm）必要灯数の計算式",
          "4. 高演色 CRI（Ra≥85）・フリッカーフリー・IEC 62471 RG0 アイケア基準",
          "5. IP 防塵防水等級の早見解説（IP20 / IP50 / IP55 / IP66 / IP67）",
          "6. アルミ放熱構造と BSMI R51384 / CE 安全認証が重要な理由",
          "7. Kiss Quiet LED 専門照明が選ばれる理由",
          "よくある質問 FAQ（選定・設置・保証・法人調達 16問）"
        ],
        ctas: ["LED 全シリーズを見る", "法人・代理店お問い合わせ", "OEM・案件お見積り"]
      },
      de: {
        title: "Professioneller LED-Beleuchtungsratgeber (Lux, Lumen, CCT & IP) | Kiss Quiet",
        crumb: '<a href="index.html">Startseite</a> / <a href="led.html">LED-Beleuchtung</a> / LED-Technikguide',
        kicker: "LED LIGHTING ENGINEERING · TECHNISCHER LEITFADEN",
        h1: "Professioneller LED-Leitfaden: Klassenraum-Lux, Lumen, Farbtemperatur & IP-Schutz",
        p1: "Bei professioneller LED-Beleuchtung zählen Lux, Lumen (lm), Farbtemperatur (K), Farbwiedergabe (CRI Ra≥85) und IP-Schutzart statt nur Watt. Zusammengestellt vom Kiss Quiet Beleuchtungs-Engineering-Team.",
        h2s: [
          "1. Raum-für-Raum Lichtplanung (Schule, Büro, Wohnen & Außenbereich)",
          "2. Farbtemperatur wählen: 3000K Warmweiß, 4000K Neutralweiß, 6000K Tageslicht",
          "3. Flächen- × Lumen-Berechnungsformel",
          "4. Hoher CRI (Ra≥85), Flimmerfreiheit & IEC 62471 RG0 Augenschutz",
          "5. IP-Schutzarten im Überblick (IP20 / IP50 / IP55 / IP66 / IP67)",
          "6. Warum Aluminium-Kühlkörper & BSMI R51384 / CE entscheidend sind",
          "7. Warum Kiss Quiet LED-Beleuchtung wählen?",
          "Häufige Fragen FAQ (16 Antworten zu Planung, Montage & B2B)"
        ],
        ctas: ["Alle LED-Produkte ansehen", "EU- / Projektanfrage", "OEM-Angebot anfordern"]
      },
      fr: {
        title: "Guide d'Ingénierie Éclairage LED (Lux, Lumens, CCT & IP) | Kiss Quiet",
        crumb: '<a href="index.html">Accueil</a> / <a href="led.html">Éclairage LED</a> / Guide Technique LED',
        kicker: "LED LIGHTING ENGINEERING · GUIDE TECHNIQUE",
        h1: "Guide Professionnel d'Éclairage LED : Lux, Lumens, Température de Couleur & Indice IP",
        p1: "Choisir un luminaire LED professionnel nécessite d’adapter éclairement (Lux), flux lumineux (lm), température de couleur (K), IRC (Ra≥85) et indice IP à chaque espace.",
        h2s: [
          "1. Plan d’éclairage par espace (Classe, Bureau, Résidentiel & Extérieur)",
          "2. Choisir la température : 3000K Chaud, 4000K Neutre, 6000K Jour",
          "3. Formule Surface × Lumens (lm)",
          "4. Haut IRC (Ra≥85), Sans Scintillement & Norme IEC 62471 RG0",
          "5. Comprendre les indices IP (IP20 / IP50 / IP55 / IP66 / IP67)",
          "6. Dissipation aluminium et certifications BSMI R51384 / CE",
          "7. Pourquoi choisir l'éclairage LED Kiss Quiet ?",
          "FAQ Technique & Projets B2B (16 Réponses)"
        ],
        ctas: ["Voir tous les produits LED", "Contact Projet / UE", "Devis OEM / Ingénierie"]
      },
      es: {
        title: "Guía Profesional de Iluminación LED (Lux, Lúmenes, CCT e IP) | Kiss Quiet",
        crumb: '<a href="index.html">Inicio</a> / <a href="led.html">Iluminación LED</a> / Guía Técnica LED',
        kicker: "LED LIGHTING ENGINEERING · GUÍA TÉCNICA",
        h1: "Guía Profesional de Iluminación LED: Lux, Lúmenes, Temperatura de Color y Protección IP",
        p1: "Elegir iluminación LED profesional requiere equilibrar Lux, Lúmenes (lm), Temperatura de Color (K), CRI (Ra≥85) y grado de protección IP según cada espacio.",
        h2s: [
          "1. Planificación por espacio (Aulas, Oficinas, Hogar y Exterior)",
          "2. Temperatura de color: 3000K Cálida, 4000K Neutra, 6000K Fría",
          "3. Fórmula de Área × Lúmenes (lm)",
          "4. Alto CRI (Ra≥85), Sin Parpadeo y Estándar IEC 62471 RG0",
          "5. Grados de protección IP explicados (IP20 / IP50 / IP55 / IP66 / IP67)",
          "6. Disipación de aluminio y certificaciones BSMI R51384 / CE",
          "7. ¿Por qué elegir Kiss Quiet LED?",
          "Preguntas Frecuentes FAQ (16 Respuestas Técnicas y B2B)"
        ],
        ctas: ["Ver todos los LED", "Consultar Proyecto", "Cotización OEM"]
      },
      it: {
        title: "Guida Professionale Illuminazione LED (Lux, Lumen, CCT e IP) | Kiss Quiet",
        crumb: '<a href="index.html">Home</a> / <a href="led.html">Illuminazione LED</a> / Guida Tecnica LED',
        kicker: "LED LIGHTING ENGINEERING · GUIDA TECNICA",
        h1: "Guida Professionale LED: Lux, Lumen, Temperatura Colore e Protezione IP",
        p1: "Scegliere l’illuminazione LED professionale richiede il giusto equilibrio tra Lux, Lumen (lm), Temperatura Colore (K), CRI (Ra≥85) e grado IP per ogni ambiente.",
        h2s: [
          "1. Progettazione per ambiente (Aule, Uffici, Casa ed Esterni)",
          "2. Temperatura colore: 3000K Calda, 4000K Neutra, 6000K Fredda",
          "3. Formula Superficie × Lumen (lm)",
          "4. Alto CRI (Ra≥85), Anti-Sfarfallio e Standard IEC 62471 RG0",
          "5. Gradi di protezione IP (IP20 / IP50 / IP55 / IP66 / IP67)",
          "6. Dissipazione in alluminio e certificazioni BSMI R51384 / CE",
          "7. Perché scegliere l'illuminazione LED Kiss Quiet?",
          "Domande Frequenti FAQ (16 Risposte Tecniche e B2B)"
        ],
        ctas: ["Esplora tutti i LED", "Richiedi Preventivo UE", "Preventivo OEM"]
      }
    }
  };

  function detectPage() {
    const p = location.pathname.toLowerCase();
    if (p.includes("under-2000")) return "u2000";
    if (p.includes("under-3000")) return "u3000";
    if (p.includes("led-guide")) return "led";
    return null;
  }

  let origMain = null;
  let origFooter = null;
  let origTitle = null;

  function applyArticleLang(lang) {
    const page = detectPage();
    if (!page) return;
    const code = NAV[lang] ? lang : "zh";
    const isZh = code === "zh";
    const main = document.querySelector("main.guide-wrap");
    const footer = document.querySelector("footer.guide-footer");
    if (!origMain && main) origMain = main.innerHTML;
    if (!origFooter && footer) origFooter = footer.innerHTML;
    if (!origTitle) origTitle = document.title;

    // Update top nav
    const n = NAV[code];
    const navLinks = document.querySelectorAll(".guide-nav-links > a");
    if (page === "led") {
      if (navLinks[0]) navLinks[0].textContent = n.home;
      if (navLinks[1]) navLinks[1].textContent = n.led;
      if (navLinks[2]) navLinks[2].textContent = n.allGuide;
      if (navLinks[3]) {
        navLinks[3].textContent = n.shop;
        navLinks[3].href = isZh ? "shop.html" : "contact.html";
      }
    } else {
      if (navLinks[0]) navLinks[0].textContent = n.home;
      if (navLinks[1]) navLinks[1].textContent = n.psu;
      if (navLinks[2]) navLinks[2].textContent = n.u2k;
      if (navLinks[3]) navLinks[3].textContent = n.u3k;
      if (navLinks[4]) navLinks[4].textContent = n.allGuide;
      if (navLinks[5]) {
        navLinks[5].textContent = n.shop;
        navLinks[5].href = isZh ? "shop.html" : "contact.html";
      }
    }

    document.documentElement.lang = isZh ? "zh-Hant" : code;
    if (isZh) {
      document.title = origTitle;
      if (main && origMain) main.innerHTML = origMain;
      if (footer && origFooter) footer.innerHTML = origFooter;
      return;
    }

    const pack = PAGE_DATA[page][code] || PAGE_DATA[page].en;
    document.title = pack.title;
    if (footer && FOOTER[code]) footer.innerHTML = FOOTER[code];
    if (!main) return;

    const crumb = main.querySelector(".crumb");
    if (crumb && pack.crumb) crumb.innerHTML = pack.crumb;
    const kicker = main.querySelector(".guide-kicker");
    if (kicker && pack.kicker) kicker.textContent = pack.kicker;
    const h1 = main.querySelector("h1");
    if (h1 && pack.h1) h1.textContent = pack.h1;

    const topPs = Array.from(main.children).filter((el) => el.tagName === "P");
    if (topPs[0] && pack.p1) topPs[0].innerHTML = pack.p1;
    if (topPs[1] && pack.p2) topPs[1].innerHTML = pack.p2;

    const h2s = main.querySelectorAll("h2");
    if (pack.h2s) h2s.forEach((el, i) => { if (pack.h2s[i]) el.textContent = pack.h2s[i]; });

    if (page === "u2000" || page === "u3000") {
      const uls = Array.from(main.children).filter((el) => el.tagName === "UL");
      if (uls[0] && pack.bullets1) uls[0].innerHTML = pack.bullets1.map((b) => `<li>${b}</li>`).join("");
      if (uls[1] && pack.bullets2) uls[1].innerHTML = pack.bullets2.map((b) => `<li>${b}</li>`).join("");

      const theadTr = main.querySelector("table thead tr");
      const tbody = main.querySelector("table tbody");
      const inqText = INQ[code] || INQ.en;
      const inqHtml = `<a href="contact.html" style="color:#38bdf8;font-weight:700;text-decoration:none;">${inqText}</a>`;
      if (theadTr && pack.th) theadTr.innerHTML = pack.th.map((t) => `<th>${t}</th>`).join("");
      if (tbody && pack.rows) {
        tbody.innerHTML = pack.rows.map((r) => `<tr>${r.map((c) => `<td>${c === "__INQ__" ? inqHtml : c}</td>`).join("")}</tr>`).join("");
      }

      const cross = main.querySelector(".cross-box");
      if (cross && pack.cross) cross.innerHTML = pack.cross;

      const figs = main.querySelectorAll("figcaption");
      if (figs.length && pack.figcaps) {
        figs.forEach((fg, i) => { if (pack.figcaps[i]) fg.textContent = pack.figcaps[i]; });
      } else if (figs.length && code !== "zh") {
        const fallbackFigs = {
          de: ["Kiss Quiet Silent GX3 650W Pure White — Geprägte Kabel im Showcase-Gehäuse", "Kiss Quiet Silent GX3 650W Matte Black — Sauberes ATX 3.1 Setup"],
          fr: ["Kiss Quiet Silent GX3 650W Pure White — Câbles gaufrés blancs", "Kiss Quiet Silent GX3 650W Matte Black — Montage ATX 3.1 épuré"],
          es: ["Kiss Quiet Silent GX3 650W Pure White — Cables gofrados blancos", "Kiss Quiet Silent GX3 650W Matte Black — Montaje ATX 3.1"],
          it: ["Kiss Quiet Silent GX3 650W Pure White — Cavi goffrati bianchi", "Kiss Quiet Silent GX3 650W Matte Black — Build ATX 3.1"]
        };
        const arr = fallbackFigs[code] || PAGE_DATA.u2000.en.figcaps;
        figs.forEach((fg, i) => { if (arr[i]) fg.textContent = arr[i]; });
      }

      const ctas = main.querySelectorAll(".cta-row a");
      if (pack.ctas) {
        ctas.forEach((a, i) => {
          if (pack.ctas[i]) a.textContent = pack.ctas[i];
          if (i === 2) a.href = "contact.html";
        });
      }

      const faqs = main.querySelectorAll(".faq-item");
      if (pack.faqs) {
        faqs.forEach((el, i) => {
          if (pack.faqs[i]) el.innerHTML = `<h3>${pack.faqs[i][0]}</h3><p>${pack.faqs[i][1]}</p>`;
        });
      }
    } else if (page === "led") {
      const ctas = main.querySelectorAll(".cta-row a");
      if (pack.ctas) {
        ctas.forEach((a, i) => {
          if (pack.ctas[i]) a.textContent = pack.ctas[i];
          if (i === 1) a.href = "contact.html";
        });
      }
      if (window.kqApplyLedGuideDetails) window.kqApplyLedGuideDetails(code, main);
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    const sel = document.getElementById("guideLangSelect");
    const saved = (localStorage.getItem("kq_lang") || "zh").toLowerCase().slice(0, 2);
    const init = NAV[saved] ? saved : "zh";
    if (sel) {
      sel.value = init;
      sel.addEventListener("change", function () {
        const next = sel.value || "zh";
        localStorage.setItem("kq_lang", next);
        applyArticleLang(next);
      });
    }
    if (init !== "zh") applyArticleLang(init);
  });
})();
