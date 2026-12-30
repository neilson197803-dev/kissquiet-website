try{const _sp=new URLSearchParams(window.location.search);const _ul=_sp.get("lang");if(_ul)localStorage.setItem("kq_lang",_ul);else if(_sp.get("from")==="shop")localStorage.setItem("kq_lang","zh");}catch(e){}
const I18N = {
  zh: {
    navHome: "首頁",
    navPsu: "電源供應器",
    navLed: "LED 照明",
    navProducts: "產品",
    navCompany: "公司簡介",
    navContact: "聯絡我們",
    navShop: "官方商城",
    navWhereToBuy: "全球銷售據點",
    navWarranty: "原廠保固",
    navSupport: "聯絡我們",
    megaCatTab: "產品分類",
    megaPersonaTab: "角色分類",
    heroCta: "探索更多",
    split1Title: "SILENT G3 金牌全模組",
    split1DescPre: "80 PLUS 金牌全模組供電，提供 ",
    split1DescHighlight: "7 年 / 10 年原廠保固",
    split2Title: "AIBARZA 鈦金牌",
    split2DescPre: "台灣製造雙鈦金，",
    split2DescHighlight: "全數位旗艦供電",
    split3Title: "SILENT GX3 金牌直出壓紋",
    split3DescPre: "雙金認證全日系電容，",
    split3DescHighlight: "黑白雙色直出壓紋線 ATX 3.1 電源供應器",
    exploreMore: "探索更多",
    viewMore: "探索更多",
    readMore: "閱讀更多",
    tabAll: "全部",
    tabPsu: "電源供應器",
    tabLed: "LED 照明",
    regTitle: "註冊您的 Kiss Quiet 產品",
    regBtn: "立即註冊",
    aboutBannerTitle: "Kiss Quiet 凱斯克\n公司簡介",
    aboutBannerBody:
      "Kiss Quiet 專注於高效能電源供應器與 LED 照明研發，產品涵蓋電競玩家與工業級應用，源自德國 ECO 節能理念並結合台灣精密散熱工藝，總部位於新北市樹林區佳園路三段550號。",
    ed1Eyebrow: "產品精選",
    ed1Title: "Silent G3 純白全模組電競套裝",
    ed2Eyebrow: "裝機工具",
    ed2Title: "PSU 瓦數試算與 ATX 3.1 選購指南",
    ed3Eyebrow: "節能照明",
    ed3Title: "全系列 LED 照明燈具",
  },
  en: {
    navHome: "Home",
    navPsu: "Power Supplies",
    navLed: "LED Lighting",
    navProducts: "Products",
    navCompany: "Company",
    navContact: "Contact",
    megaCatTab: "Products",
    megaPersonaTab: "By Persona",
    heroCta: "Explore More",
    split1Title: "SILENT G3 Oro Modular",
    split1DescPre: "80 PLUS Gold Full-Modular PSU with ",
    split1DescHighlight: "7 / 10-Year Warranty",
    split2Title: "AIBARZA Titanium",
    split2DescPre: "Made in Taiwan Dual Titanium ",
    split2DescHighlight: "Digital Flagship",
    split3Title: "SILENT GX3 Gold Embossed Cable",
    split3DescPre: "Dual Gold Japanese Capacitors · ",
    split3DescHighlight: "Black & White Embossed Cable ATX 3.1 PSU",
    exploreMore: "Explore More",
    viewMore: "Explore More",
    readMore: "Read More",
    tabAll: "All",
    tabPsu: "Power Supplies",
    tabLed: "LED Lighting",
    regTitle: "Register your Kiss Quiet product",
    regBtn: "Register Now",
    aboutBannerTitle: "About Kiss Quiet",
    aboutBannerBody:
      "Kiss Quiet specializes in high-efficiency PC power supplies and thermal-engineered LED lighting for esports gamers and industrial applications. Headquartered in Shulin District, New Taipei City.",
    ed1Eyebrow: "Featured",
    ed1Title: "Silent G3 Pure White Esports Setup",
    ed2Eyebrow: "PC Builder Utility",
    ed2Title: "PSU Wattage Calculator & ATX 3.1 Guide",
    ed3Eyebrow: "ECO Lighting",
    ed3Title: "Thermal-Engineered LED Luminaires",
    navShop: "Official Online Store",
    navWhereToBuy: "Where to Buy",
    navSupport: "Support",
  },
  ja: {
    navHome: "ホーム",
    navPsu: "電源ユニット",
    navLed: "LED照明",
    navProducts: "製品情報",
    navWarranty: "メーカー保証",
    navCompany: "会社概要",
    navContact: "お問い合わせ",
    navShop: "公式ストア",
    navWhereToBuy: "販売拠点",
    navSupport: "サポート",
    megaCatTab: "製品カテゴリー",
    megaPersonaTab: "用途別",
    heroCta: "詳しく見る",
    split1Title: "SILENT G3 Gold フルモジュラー",
    split1DescPre: "80 PLUS Gold フルモジュラー電源 · ",
    split1DescHighlight: "7年間メーカー保証",
    split2Title: "AIBARZA Titanium",
    split2DescPre: "台湾製デュアルチタン認証 · ",
    split2DescHighlight: "フルデジタルAIフラッグシップ",
    split3Title: "SILENT GX3 Gold エンボスケーブル",
    split3DescPre: "デュアルゴールド・日本製コンデンサ · ",
    split3DescHighlight: "ブラック＆ホワイト ATX 3.1 ゲーミング電源",
    exploreMore: "詳しく見る",
    viewMore: "詳細を見る",
    readMore: "続きを読む",
    tabAll: "すべて",
    tabPsu: "電源ユニット",
    tabLed: "LED 照明",
    regTitle: "Kiss Quiet 製品保証登録",
    regBtn: "今すぐ登録",
    aboutBannerTitle: "Kiss Quiet について",
    aboutBannerBody: "Kiss Quiet はドイツ発の ECO 省エネ理念と台湾の精密放熱技術を融合し、高効率 PC 電源ユニットと LED 照明を開発しています。",
    ed1Eyebrow: "注目製品",
    ed1Title: "Silent G3 ピュアホワイト・ゲーミング構成",
    ed2Eyebrow: "自作ツール",
    ed2Title: "電源容量計算＆ATX 3.1 選び方ガイド",
    ed3Eyebrow: "省エネ照明",
    ed3Title: "アルミフィン放熱 LED 照明シリーズ",
  },
  de: {
    navHome: "Startseite",
    navPsu: "Netzteile",
    navLed: "LED-Beleuchtung",
    navProducts: "Produkte",
    navCompany: "Unternehmen",
    navContact: "Kontakt",
    navShop: "Online-Shop",
    navWhereToBuy: "Vertrieb",
    navSupport: "Support",
    megaCatTab: "Kategorien",
    megaPersonaTab: "Anwendungen",
    heroCta: "Mehr entdecken",
    split1Title: "SILENT G3 Gold Vollmodular",
    split1DescPre: "Vollmodulares 80 PLUS Gold Netzteil mit ",
    split1DescHighlight: "7 Jahren Garantie",
    split2Title: "AIBARZA Titanium",
    split2DescPre: "Made in Taiwan Dual Titanium · ",
    split2DescHighlight: "Volldigitales AI-Flaggschiff",
    split3Title: "SILENT GX3 Gold Geprägte Kabel",
    split3DescPre: "Dual Gold · Japanische Kondensatoren · ",
    split3DescHighlight: "Schwarz & Weiß ATX 3.1 Gaming-Netzteil",
    exploreMore: "Mehr entdecken",
    viewMore: "Details ansehen",
    readMore: "Weiterlesen",
    tabAll: "Alle",
    tabPsu: "Netzteile",
    tabLed: "LED-Beleuchtung",
    regTitle: "Registrieren Sie Ihr Kiss Quiet Produkt",
    regBtn: "Jetzt registrieren",
    aboutBannerTitle: "Über Kiss Quiet",
    aboutBannerBody: "Kiss Quiet entwickelt hocheffiziente PC-Netzteile und LED-Beleuchtung nach deutschem ECO-Konzept und taiwanischer Präzision.",
    ed1Eyebrow: "Empfehlung",
    ed1Title: "Silent G3 Pure White Gaming-Setup",
    ed2Eyebrow: "Netzteil-Rechner",
    ed2Title: "PSU-Leistungsrechner & ATX 3.1 Ratgeber",
    ed3Eyebrow: "ECO-Beleuchtung",
    ed3Title: "LED-Leuchten mit Vollaluminium-Kühlung",
  },
  fr: {
    navHome: "Accueil",
    navPsu: "Alimentations",
    navLed: "Éclairage LED",
    navProducts: "Produits",
    navCompany: "Entreprise",
    navContact: "Contact",
    navShop: "Boutique",
    navWhereToBuy: "Points de vente",
    navSupport: "Support",
    megaCatTab: "Produits",
    megaPersonaTab: "Par Profil",
    heroCta: "En savoir plus",
    split1Title: "SILENT G3 Gold Modulaire",
    split1DescPre: "Alimentation modulaire 80 PLUS Gold avec ",
    split1DescHighlight: "Garantie 7 ans",
    split2Title: "AIBARZA Titanium",
    split2DescPre: "Fabriqué à Taïwan Double Titane · ",
    split2DescHighlight: "Fleuron Numérique AI",
    split3Title: "SILENT GX3 Gold Câbles Gaufrés",
    split3DescPre: "Double Or · Condensateurs Japonais · ",
    split3DescHighlight: "Noir & Blanc ATX 3.1 Gaming",
    exploreMore: "En savoir plus",
    viewMore: "Voir plus",
    readMore: "Lire la suite",
    tabAll: "Tout",
    tabPsu: "Alimentations",
    tabLed: "Éclairage LED",
    regTitle: "Enregistrez votre produit Kiss Quiet",
    regBtn: "S'enregistrer",
    aboutBannerTitle: "À propos de Kiss Quiet",
    aboutBannerBody: "Kiss Quiet conçoit des alimentations PC haute efficacité et des luminaires LED thermiques alliant philosophie ECO allemande et savoir-faire taïwanais.",
    ed1Eyebrow: "Sélection",
    ed1Title: "Configuration Gaming Silent G3 Blanc Pur",
    ed2Eyebrow: "Calculateur PSU",
    ed2Title: "Calculateur de Puissance & Guide ATX 3.1",
    ed3Eyebrow: "Éclairage ECO",
    ed3Title: "Luminaires LED à Dissipateur Aluminium",
  },
  es: {
    navHome: "Inicio",
    navPsu: "Fuentes de Poder",
    navLed: "Iluminación LED",
    navProducts: "Productos",
    navCompany: "Empresa",
    navContact: "Contacto",
    navShop: "Tienda Oficial",
    navWhereToBuy: "Dónde Comprar",
    navSupport: "Soporte",
    megaCatTab: "Categorías",
    megaPersonaTab: "Por Uso",
    heroCta: "Explorar más",
    split1Title: "SILENT G3 Oro Modular",
    split1DescPre: "Fuente modular 80 PLUS Gold con ",
    split1DescHighlight: "Garantía de 7 años",
    split2Title: "AIBARZA Titanium",
    split2DescPre: "Hecho en Taiwán Doble Titanio · ",
    split2DescHighlight: "Buque Insignia Digital AI",
    split3Title: "SILENT GX3 Gold Cables Gofrados",
    split3DescPre: "Doble Oro · Condensadores Japoneses · ",
    split3DescHighlight: "Negro y Blanco ATX 3.1 Gaming",
    exploreMore: "Explorar más",
    viewMore: "Explorar más",
    readMore: "Leer más",
    tabAll: "Todo",
    tabPsu: "Fuentes de Poder",
    tabLed: "Iluminación LED",
    regTitle: "Registre su producto Kiss Quiet",
    regBtn: "Registrar ahora",
    aboutBannerTitle: "Acerca de Kiss Quiet",
    aboutBannerBody: "Kiss Quiet desarrolla fuentes de alimentación PC de alta eficiencia e iluminación LED con filosofía ecológica alemana e ingeniería térmica taiwanesa.",
    ed1Eyebrow: "Destacado",
    ed1Title: "Edición Gaming Silent G3 Blanco Puro",
    ed2Eyebrow: "Calculadora PSU",
    ed2Title: "Calculadora de Potencia y Guía ATX 3.1",
    ed3Eyebrow: "Iluminación ECO",
    ed3Title: "Luminarias LED de Disipación en Aluminio",
  },
  it: {
    navHome: "Home",
    navPsu: "Alimentatori",
    navLed: "Illuminazione LED",
    navProducts: "Prodotti",
    navCompany: "Azienda",
    navContact: "Contatti",
    navShop: "Negozio Ufficiale",
    navWhereToBuy: "Dove Acquistare",
    navSupport: "Supporto",
    megaCatTab: "Categorie",
    megaPersonaTab: "Per Uso",
    heroCta: "Scopri di più",
    split1Title: "SILENT G3 Gold Modulare",
    split1DescPre: "Alimentatore modulare 80 PLUS Gold con ",
    split1DescHighlight: "Garanzia 7 anni",
    split2Title: "AIBARZA Titanium",
    split2DescPre: "Made in Taiwan Dual Titanium · ",
    split2DescHighlight: "Top di Gamma Digitale AI",
    split3Title: "SILENT GX3 Gold Cavi Goffrati",
    split3DescPre: "Dual Gold · Condensatori Giapponesi · ",
    split3DescHighlight: "Nero & Bianco ATX 3.1 Gaming",
    exploreMore: "Scopri di più",
    viewMore: "Vedi dettagli",
    readMore: "Leggi di più",
    tabAll: "Tutti",
    tabPsu: "Alimentatori",
    tabLed: "Illuminazione LED",
    regTitle: "Registra il tuo prodotto Kiss Quiet",
    regBtn: "Registra ora",
    aboutBannerTitle: "Chi è Kiss Quiet",
    aboutBannerBody: "Kiss Quiet progetta alimentatori PC ad alta efficienza e illuminazione LED termica unendo la filosofia ECO tedesca all'ingegneria di precisione taiwanese.",
    ed1Eyebrow: "In Evidenza",
    ed1Title: "Configurazione Gaming Silent G3 Pure White",
    ed2Eyebrow: "Calcolatore PSU",
    ed2Title: "Calcolatore Potenza & Guida ATX 3.1",
    ed3Eyebrow: "Illuminazione ECO",
    ed3Title: "Lampade LED con Dissipatore in Alluminio",
  },
};

const PRODUCTS = [
  {
    id: "aibarza-1616",
    category: "psu",
    rank: 1,
    subtitle: { zh: "AI 工作站與旗艦雙鈦金供電", en: "Ultimate AI & Dual Titanium PSU" },
    name: "AIBARZA 鈦金牌",
    imageDark: "assets/composites/aibarza-desk.jpg?v=33",
    imageWhite: "assets/composites/white/aibarza-desk.jpg?v=33",
    imageRog: "assets/composites/rog-aibarza.jpg?v=32",
    gallery: [
      "assets/composites/aibarza-desk.jpg?v=33",
      "assets/official/aibarza-dual-black-whitebg.jpg",
      "assets/official/pdp/aibarza/4.jpg",
      "assets/official/pdp/aibarza/7.jpg",
      "assets/official/pdp/aibarza/11.jpg",
    ],
    highlights: [
      "1616W 持續滿載輸出 · 雙組 2× 原生 12V-2x6 (PCIe 5.1 / 220% 動態峰值)",
      "80 PLUS & Cybenetics 雙鈦金效率認證（115V 近 96% 轉換效率）",
      "TI ARM 雙核 AI-TRE 與雙 GaN 氮化鎵數位交錯 PFC 架構",
      "台灣製造 MIT 微笑產品保障 · 10 年原廠保固",
    ],
    pdpBannersEn: [
      "assets/official/pdp/aibarza-en/00-hero.jpg",
      "assets/official/pdp/aibarza-en/01-power-of-king.jpg",
      "assets/official/pdp/aibarza-en/02-core-of-king.jpg",
      "assets/official/pdp/aibarza-en/03-atx31-modular.jpg?v=2",
      "assets/official/pdp/aibarza-en/04-fan-curve.jpg",
      "assets/official/pdp/aibarza-en/05-efficiency-titanium.jpg",
      "assets/official/pdp/aibarza-en/06-apcs-capacitors.jpg",
      "assets/official/pdp/aibarza-en/07-mit.jpg",
      "assets/official/pdp/aibarza-en/08-warranty-protection.jpg",
      "assets/official/pdp/aibarza-en/09-ti-digital.jpg",
      "assets/official/pdp/aibarza-en/10-specification.jpg",
    ],
    pdpBannersJa: [
      "assets/official/pdp/aibarza-ja/00-hero.jpg",
      "assets/official/pdp/aibarza-ja/01-power-of-king.jpg?v=2",
      "assets/official/pdp/aibarza-ja/02-core-of-king.jpg",
      "assets/official/pdp/aibarza-ja/03-atx31-modular.jpg",
      "assets/official/pdp/aibarza-ja/04-fan-curve.jpg",
      "assets/official/pdp/aibarza-ja/05-efficiency-titanium.jpg?v=2",
      "assets/official/pdp/aibarza-ja/06-apcs-capacitors.jpg",
      "assets/official/pdp/aibarza-ja/07-mit.jpg",
      "assets/official/pdp/aibarza-ja/08-warranty-protection.jpg",
      "assets/official/pdp/aibarza-ja/09-ti-digital.jpg",
      "assets/official/pdp/aibarza-ja/10-specification.jpg",
    ],
    pdpBannersDe: [
      "assets/official/pdp/aibarza-de/00-hero.jpg",
      "assets/official/pdp/aibarza-de/01-power-of-king.jpg",
      "assets/official/pdp/aibarza-de/02-core-of-king.jpg",
      "assets/official/pdp/aibarza-de/03-atx31-modular.jpg?v=2",
      "assets/official/pdp/aibarza-de/04-fan-curve.jpg",
      "assets/official/pdp/aibarza-de/05-efficiency-titanium.jpg",
      "assets/official/pdp/aibarza-de/06-apcs-capacitors.jpg",
      "assets/official/pdp/aibarza-de/07-mit.jpg",
      "assets/official/pdp/aibarza-de/08-warranty-protection.jpg",
      "assets/official/pdp/aibarza-de/09-ti-digital.jpg",
      "assets/official/pdp/aibarza-de/10-specification.jpg",
    ],
    pdpBannersFr: [
      "assets/official/pdp/aibarza-fr/00-hero.jpg",
      "assets/official/pdp/aibarza-fr/01-power-of-king.jpg",
      "assets/official/pdp/aibarza-fr/02-core-of-king.jpg",
      "assets/official/pdp/aibarza-fr/03-atx31-modular.jpg",
      "assets/official/pdp/aibarza-fr/04-fan-curve.jpg",
      "assets/official/pdp/aibarza-fr/05-efficiency-titanium.jpg",
      "assets/official/pdp/aibarza-fr/06-apcs-capacitors.jpg",
      "assets/official/pdp/aibarza-fr/07-mit.jpg",
      "assets/official/pdp/aibarza-fr/08-warranty-protection.jpg",
      "assets/official/pdp/aibarza-fr/09-ti-digital.jpg",
      "assets/official/pdp/aibarza-fr/10-specification.jpg",
    ],
    pdpBannersEs: [
      "assets/official/pdp/aibarza-es/00-hero.jpg",
      "assets/official/pdp/aibarza-es/01-power-of-king.jpg",
      "assets/official/pdp/aibarza-es/02-core-of-king.jpg",
      "assets/official/pdp/aibarza-es/03-atx31-modular.jpg",
      "assets/official/pdp/aibarza-es/04-fan-curve.jpg",
      "assets/official/pdp/aibarza-es/05-efficiency-titanium.jpg",
      "assets/official/pdp/aibarza-es/06-apcs-capacitors.jpg",
      "assets/official/pdp/aibarza-es/07-mit.jpg",
      "assets/official/pdp/aibarza-es/08-warranty-protection.jpg",
      "assets/official/pdp/aibarza-es/09-ti-digital.jpg",
      "assets/official/pdp/aibarza-es/10-specification.jpg",
    ],
    pdpBannersIt: [
      "assets/official/pdp/aibarza-it/00-hero.jpg",
      "assets/official/pdp/aibarza-it/01-power-of-king.jpg",
      "assets/official/pdp/aibarza-it/02-core-of-king.jpg",
      "assets/official/pdp/aibarza-it/03-atx31-modular.jpg",
      "assets/official/pdp/aibarza-it/04-fan-curve.jpg",
      "assets/official/pdp/aibarza-it/05-efficiency-titanium.jpg",
      "assets/official/pdp/aibarza-it/06-apcs-capacitors.jpg",
      "assets/official/pdp/aibarza-it/07-mit.jpg",
      "assets/official/pdp/aibarza-it/08-warranty-protection.jpg",
      "assets/official/pdp/aibarza-it/09-ti-digital.jpg",
      "assets/official/pdp/aibarza-it/10-specification.jpg",
    ],
    pdpBanners: [
      "assets/official/pdp/aibarza/00-hero.jpg?v=1",
      "assets/official/pdp/aibarza/2.jpg",
      "assets/official/pdp/aibarza/3.jpg",
      "assets/official/pdp/aibarza/4.jpg",
      "assets/official/pdp/aibarza/5.jpg",
      "assets/official/pdp/aibarza/6.jpg",
      "assets/official/pdp/aibarza/7.jpg",
      "assets/official/pdp/aibarza/8.jpg",
      "assets/official/pdp/aibarza/9.jpg",
      "assets/official/pdp/aibarza/10.jpg",
      "assets/official/pdp/aibarza/11.jpg",
      "assets/official/pdp/aibarza/12.jpg",
    ],
    specs: [
      { label: "型號 / BSMI Model No.", value: "ATX-PSU-T1616（BSMI 認證：KS-1650TM）" },
      { label: "ATX 版本", value: "Intel ATX 3.1 / ATX12V / EPS 12V · PCIe 5.1" },
      { label: "PFC 功率校正", value: "數位交錯 PFC · 輸入 100-240 Vac / 10-20A (50-60 Hz)" },
      { label: "額定功率與電力輸出", value: "1616W 持續輸出 (+12V1: 134.7A) · 3.3V/5V: 20A (120W) · -12V: 0.3A (3.6W) · 5VSB: 3A (15W) · 220% 瞬間動態峰值" },
      { label: "效率認證", value: "80 PLUS® Titanium & Cybenetics Titanium（115V 近 96% 轉換效率）" },
      { label: "核心架構", value: "TI ARM 雙核 UCD3138A 全數位 AI-TRE 與日本 Renesas 雙 GaN 氮化鎵元件" },
      { label: "散熱與靜音曲線", value: "幾何散熱通風孔 + 135mm 雙滾珠軸承風扇（55% 以下負載無風扇零噪音）" },
      { label: "全模組線材組", value: "M/B 20+4pin×1(600mm) · CPU 8pin×2(1000mm) · 12V-2x6×4(750mm) · PCIe 6+2pin×4(675mm) · SATA×3(400+120+120+120mm) · Molex×3(450+120mm)" },
      { label: "實體尺寸與保護", value: "165mm(L) × 150mm(W) × 86mm(H) · APCS ±1% · OPP/OVP/UVP/SCP/OCP/OTP" },
      { label: "產地與保固", value: "台灣製造（MIT 微笑產品）· 10 年原廠保固" },
    ],
  },
  {
    id: "platinum-1300",
    category: "psu",
    rank: 1.5,
    subtitle: {
      zh: "ARES 戰神白金牌 · 80 PLUS® Platinum · 1000W / 1200W / 1300W · ATX 3.1 & PCIe 5.1 全模組",
      en: "ARES 80 PLUS® Platinum · 1000W–1300W · ATX 3.1 & PCIe 5.1 Full Modular PSU",
      ja: "ARES 80 PLUS® Platinum 認証 · 1000W〜1300W · ATX 3.1 & PCIe 5.1 フルモジュラー電源",
    },
    name: "ARES 白金牌",
    imageDark: "assets/official/pdp/platinum-1300/1.jpg?v=1",
    imageWhite: "assets/official/pdp/platinum-1300/1.jpg?v=1",
    imageRog: "assets/composites/rog-platinum-1300.jpg?v=3",
    gallery: [
      "assets/official/pdp/platinum-1300/1.jpg?v=1",
      "assets/official/pdp/platinum-1300/5.jpg?v=1",
      "assets/official/pdp/platinum-1300/6.jpg?v=1",
      "assets/official/pdp/platinum-1300/7.jpg?v=1",
      "assets/official/pdp/platinum-1300/2.jpg?v=1",
      "assets/official/pdp/platinum-1300/3.jpg?v=2",
      "assets/official/pdp/platinum-1300/4.jpg?v=1",
      "assets/composites/rog-platinum-1300.jpg?v=3",
    ],
    highlights: [
      "80 PLUS® Platinum 白金牌高效認證 · 1000W / 1200W / 1300W 高階旗艦瓦數段",
      "支援 Intel ATX 3.1 & 原生 PCIe 5.1 (12V-2x6) 高功耗顯卡直供",
      "立體蜂巢雙面通風網孔機身 · 高風流精密散熱與靜音溫控架構",
      "全模組化插槽配置 · 全日系 105°C 高耐久電解電容 · 多重工業級電路保護",
    ],
    pdpBanners: [
      "assets/official/pdp/platinum-1300/1.jpg?v=1",
      "assets/official/pdp/platinum-1300/2.jpg?v=1",
      "assets/official/pdp/platinum-1300/3.jpg?v=2",
      "assets/official/pdp/platinum-1300/4.jpg?v=1",
    ],
    storySlides: [
      {
        img: "assets/official/pdp/platinum-1300/1.jpg?v=1",
        zh: { tag: "01 · ARES 80 PLUS® PLATINUM FLAGSHIP", title: "ARES 戰神白金牌 1000W–1300W", desc: "專為 RTX 50 系列旗艦電競與 AI 多卡工作站打造，超過 92% 頂級轉換效率，低發熱、極致穩壓。" },
        ja: { tag: "01 · ARES 80 PLUS® PLATINUM FLAGSHIP", title: "ARES プラチナ認証 1000W〜1300W", desc: "次世代ハイエンドGPU・AIワークステーション向けに設計。92%以上の超高変換効率と圧倒的な安定性を両立。" },
        en: { tag: "01 · ARES 80 PLUS® PLATINUM FLAGSHIP", title: "ARES Platinum · 1000W to 1300W", desc: "Engineered for next-gen flagship GPUs and AI workstations with 92%+ peak efficiency and rock-solid voltage regulation." },
      },
      {
        img: "assets/official/pdp/platinum-1300/2.jpg?v=1",
        zh: { tag: "02 · 3D HONEYCOMB AIRFLOW", title: "立體雙面蜂巢高風流散熱", desc: "大面積精密沖孔蜂巢頂蓋結合側向導流網孔，大幅降低風阻與噪音，高負載依然冷靜如常。" },
        ja: { tag: "02 · 3D HONEYCOMB AIRFLOW", title: "立体ハニカム高エアフロー放熱設計", desc: "精密パンチング加工の二面ハニカムメッシュが通気抵抗を極限まで低減。高負荷時でも静粛性と冷却性能を維持。" },
        en: { tag: "02 · 3D HONEYCOMB AIRFLOW", title: "Dual-Face 3D Honeycomb Thermal Flow", desc: "Precision-perforated top and side geometric ventilation maximizes laminar airflow while keeping acoustics whisper-quiet." },
      },
      {
        img: "assets/official/pdp/platinum-1300/3.jpg?v=2",
        zh: { tag: "03 · ATX 3.1 & NATIVE PCIe 5.1", title: "全模組化介面 · 全組壓紋扁線", desc: "完整支援 Intel ATX 3.1 與 PCIe 5.1 原生 12V-2x6，全系列標配高柔軟度霧黑壓紋扁線，理線更服貼俐落、安全承受瞬間峰值功耗。" },
        ja: { tag: "03 · ATX 3.1 & NATIVE PCIe 5.1", title: "フルモジュラー & エンボスフラットケーブル", desc: "Intel ATX 3.1 / PCIe 5.1 ネイティブ 12V-2x6 完全準拠。柔軟で配線しやすいエンボス加工フラットケーブルを全線標準装備。" },
        en: { tag: "03 · ATX 3.1 & NATIVE PCIe 5.1", title: "Full-Modular Embossed Flat Cables", desc: "Built for Intel ATX 3.1 & native PCIe 5.1 (12V-2x6) transient spikes with ultra-flexible matte-black embossed flat cables for clean routing." },
      },
      {
        img: "assets/official/pdp/platinum-1300/4.jpg?v=1",
        zh: { tag: "04 · 全日系 105°C 電容", title: "全日系 105°C 電容 · 精密內部工藝", desc: "嚴選 105°C 日系主電容、高效銅繞電感與陽極鋁鰭散熱片，內建八重工業級安全保護（過電壓、低電壓、過電流、過負載、短路、過溫度、突波、無負載保護）。" },
        ja: { tag: "04 · JAPANESE 105°C CAPACITORS", title: "日本製105℃コンデンサ＆精密内部構造", desc: "厳選された日本製105℃電解コンデンサ、高効率インダクタ、アルミヒートシンクを搭載し、8重工業級保護回路（OVP/UVP/LVP/OCP/OPP/SCP/OTP/SIP/NLO）でシステムを守ります。" },
        en: { tag: "04 · JAPANESE 105°C CAPACITORS", title: "100% Japanese 105°C Capacitors", desc: "Industrial-grade Japanese capacitors, copper toroidal inductors, anodized aluminum heatsinks, and full 8-way industrial protection (OVP/UVP/LVP/OCP/OPP/SCP/OTP/SIP/NLO)." },
      },
    ],
    specs: [
      { label: "效率認證", value: "80 PLUS® Platinum 白金牌認證（最高 92%+ 轉換效率）" },
      { label: "輸出瓦數系列", value: "1000W / 1200W / 1300W 旗艦全模組系列" },
      { label: "ATX / PCIe 規範", value: "Intel ATX 3.1 & 原生 PCIe 5.1 (12V-2x6)" },
      { label: "線材配置", value: "全模組化霧黑壓紋扁線（Embossed Flat Cables · 高柔軟度易理線）" },
      { label: "機身與散熱結構", value: "立體蜂巢全網孔高風流散熱外殼 · 靜音智慧溫控風扇" },
      { label: "電容與安全保護", value: "全日系 105°C 電解電容 · 八重工業級保護（過壓 / 低壓 / 過流 / 過載 / 短路 / 過溫 / 突波 / 無負載）" },
    ],
  },
  {
    id: "silent-g3",
    category: "psu",
    rank: 2,
    subtitle: { zh: "靜音金牌 全模組 · 黑白雙色可選", en: "Silent Modular Gold PSU" },
    name: "SILENT G3 金牌全模組",
    imageDark: "assets/composites/silent-g3-dual-desk.jpg?v=20",
    imageWhite: "assets/composites/white/silent-g3-dual-desk.jpg?v=18",
    imageRog: "assets/composites/rog-silent-g3-dual.jpg?v=27",
    gallery: [
      "assets/composites/silent-g3-dual-desk.jpg?v=20",
      "assets/composites/white/silent-g3-dual-desk.jpg?v=18",
      "assets/official/psu-silent-g3.jpg",
      "assets/official/pdp/silent-g3/1.jpg?v=4",
    ],
    highlights: [
      "支援 Intel ATX 3.1 / PCIe 5.1 原生 90° 彎角 12V-2x6 (H++ 600W)",
      "80 PLUS Gold & Cybenetics Gold 雙金牌認證",
      "半橋 LLC + DC-DC 架構 · 105°C 全日系電解電容",
      "140mm FDB 液壓軸承靜音風扇 · 一鍵 ECO 停轉開關",
      "650W–850W 7 年保固 · 1000W 10 年保固（全系列 2 年免費換新）",
    ],
    pdpBannersEn: [
      "assets/official/pdp/silent-g3-en/1.jpg?v=3",
      "assets/official/pdp/silent-g3-en/3.jpg?v=2",
      "assets/official/pdp/silent-g3-en/4.jpg?v=2",
      "assets/official/pdp/silent-g3-en/5.jpg?v=2",
      "assets/official/pdp/silent-g3-en/6.jpg?v=2",
      "assets/official/pdp/silent-g3-en/7.jpg?v=2",
      "assets/official/pdp/silent-g3-en/8.jpg?v=2",
      "assets/official/pdp/silent-g3-en/9.jpg?v=9",
    ],
    pdpBannersJa: [
      "assets/official/pdp/silent-g3-ja/1.jpg?v=3",
      "assets/official/pdp/silent-g3-ja/3.jpg",
      "assets/official/pdp/silent-g3-ja/4.jpg",
      "assets/official/pdp/silent-g3-ja/5.jpg",
      "assets/official/pdp/silent-g3-ja/6.jpg",
      "assets/official/pdp/silent-g3-ja/7.jpg",
      "assets/official/pdp/silent-g3-ja/8.jpg?v=2",
      "assets/official/pdp/silent-g3-ja/9.jpg?v=9",
    ],
    pdpBannersDe: [
      "assets/official/pdp/silent-g3-de/1.jpg?v=2",
      "assets/official/pdp/silent-g3-de/3.jpg",
      "assets/official/pdp/silent-g3-de/4.jpg",
      "assets/official/pdp/silent-g3-de/5.jpg",
      "assets/official/pdp/silent-g3-de/5b-fdb.jpg",
      "assets/official/pdp/silent-g3-de/6.jpg",
      "assets/official/pdp/silent-g3-de/7.jpg",
      "assets/official/pdp/silent-g3-de/8.jpg",
      "assets/official/pdp/silent-g3-de/9.jpg?v=9",
    ],
    pdpBannersFr: [
      "assets/official/pdp/silent-g3-fr/1.jpg?v=2",
      "assets/official/pdp/silent-g3-fr/3.jpg",
      "assets/official/pdp/silent-g3-fr/4.jpg",
      "assets/official/pdp/silent-g3-fr/5.jpg",
      "assets/official/pdp/silent-g3-fr/5b-fdb.jpg",
      "assets/official/pdp/silent-g3-fr/6.jpg",
      "assets/official/pdp/silent-g3-fr/7.jpg",
      "assets/official/pdp/silent-g3-fr/8.jpg",
      "assets/official/pdp/silent-g3-fr/9.jpg?v=9",
    ],
    pdpBannersEs: [
      "assets/official/pdp/silent-g3-es/1.jpg?v=2",
      "assets/official/pdp/silent-g3-es/3.jpg",
      "assets/official/pdp/silent-g3-es/4.jpg",
      "assets/official/pdp/silent-g3-es/5.jpg",
      "assets/official/pdp/silent-g3-es/5b-fdb.jpg",
      "assets/official/pdp/silent-g3-es/6.jpg",
      "assets/official/pdp/silent-g3-es/7.jpg",
      "assets/official/pdp/silent-g3-es/8.jpg",
      "assets/official/pdp/silent-g3-es/9.jpg?v=9",
    ],
    pdpBannersIt: [
      "assets/official/pdp/silent-g3-it/1.jpg?v=2",
      "assets/official/pdp/silent-g3-it/3.jpg",
      "assets/official/pdp/silent-g3-it/4.jpg",
      "assets/official/pdp/silent-g3-it/5.jpg",
      "assets/official/pdp/silent-g3-it/6.jpg",
      "assets/official/pdp/silent-g3-it/7.jpg",
      "assets/official/pdp/silent-g3-it/8.jpg?v=2",
      "assets/official/pdp/silent-g3-it/9.jpg?v=9",
    ],
    pdpBanners: [
      "assets/official/pdp/silent-g3/1.jpg?v=4",
      "assets/official/pdp/silent-g3/3.jpg",
      "assets/official/pdp/silent-g3/4.jpg",
      "assets/official/pdp/silent-g3/5.jpg",
      "assets/official/pdp/silent-g3/6.jpg",
      "assets/official/pdp/silent-g3/7.jpg",
      "assets/official/pdp/silent-g3/8.jpg?v=2",
      "assets/official/pdp/silent-g3/9.jpg?v=10",
    ],
    specs: [
      { label: "系列瓦數", value: "650W / 750W / 850W / 1000W" },
      { label: "ATX 版本", value: "ATX 3.1 / PCIe 5.1" },
      { label: "顏色版本", value: "Matt Black 霧黑 / Pure White 純白（附全白壓紋線）" },
      { label: "效率認證", value: "80 PLUS Gold & Cybenetics Gold" },
      { label: "12V-2x6 接頭", value: "原生 90° H++ 600W 12V-2x6 雙色安全防呆設計" },
      { label: "電容規格", value: "105°C 全日系主電容與固態電容" },
      { label: "散熱系統", value: "140mm FDB 靜音風扇 + 後方 ECO 停轉開關" },
      { label: "原廠保固", value: "650W–850W 7 年保固 / 1000W 10 年保固（全系列 2 年換新）" },
    ],
  },
  {
    id: "silent-gx3",
    category: "psu",
    rank: 3,
    subtitle: { zh: "雙金認證 · 日系電容 ATX 3.1/PCIe 5.1 全系列", en: "Dual Gold ATX 3.1 / PCIe 5.1 PSU" },
    name: "SILENT GX3 金牌直出壓紋",
    imageDark: "assets/composites/silent-gx3-desk.jpg?v=71",
    imageWhite: "assets/official/silent-gx3-dual-whitebg.jpg?v=1",
    imageRog: "assets/composites/rog-silent-gx3.jpg?v=71",
    gallery: [
      "assets/composites/silent-gx3-desk.jpg?v=71",
      "assets/official/silent-gx3-dual-whitebg.jpg?v=1",
      "assets/official/pdp/silent-gx3/3.jpg",
      "assets/official/pdp/silent-gx3/5.jpg",
      "assets/official/pdp/silent-gx3/7.jpg",
      "assets/official/pdp/silent-gx3/8.jpg",
    ],
    highlights: [
      "80 PLUS Gold & Cybenetics Gold 雙金牌認證 · 單組 +12V AI 高效輸出",
      "支援 ATX 3.1 / PCIe 5.1 原生 H++ 12V-2x6 高功率接頭",
      "< 30mV 精準紋波調校 · 嚴選日系高品質 450V 主電容",
      "120mm FDB 流體動壓軸承智慧溫控風扇 (< 28dB) · 5 年安心保固（1 年免費換新）",
    ],
    pdpBannersEn: [
      "assets/official/pdp/silent-gx3-en/3.jpg",
      "assets/official/pdp/silent-gx3-en/5.jpg",
      "assets/official/pdp/silent-gx3-en/4.jpg",
      "assets/official/pdp/silent-gx3-en/6.jpg",
      "assets/official/pdp/silent-gx3-en/7.jpg",
      "assets/official/pdp/silent-gx3-en/2.jpg",
      "assets/official/pdp/silent-gx3-en/1.jpg",
      "assets/official/pdp/silent-gx3-en/8.jpg?v=5",
      "assets/official/pdp/silent-gx3-en/9.jpg?v=5",
    ],
    pdpBannersJa: [
      "assets/official/pdp/silent-gx3-ja/3.jpg",
      "assets/official/pdp/silent-gx3-ja/5.jpg",
      "assets/official/pdp/silent-gx3-ja/4.jpg",
      "assets/official/pdp/silent-gx3-ja/6.jpg",
      "assets/official/pdp/silent-gx3-ja/7.jpg",
      "assets/official/pdp/silent-gx3-ja/2.jpg",
      "assets/official/pdp/silent-gx3-ja/1.jpg",
      "assets/official/pdp/silent-gx3-ja/8.jpg?v=5",
      "assets/official/pdp/silent-gx3-ja/9.jpg?v=5",
    ],
    pdpBannersDe: [
      "assets/official/pdp/silent-gx3-de/3.jpg",
      "assets/official/pdp/silent-gx3-de/5.jpg",
      "assets/official/pdp/silent-gx3-de/4.jpg",
      "assets/official/pdp/silent-gx3-de/6.jpg",
      "assets/official/pdp/silent-gx3-de/7.jpg",
      "assets/official/pdp/silent-gx3-de/2.jpg",
      "assets/official/pdp/silent-gx3-de/1.jpg",
      "assets/official/pdp/silent-gx3-de/8.jpg?v=5",
      "assets/official/pdp/silent-gx3-de/9.jpg?v=5",
    ],
    pdpBannersFr: [
      "assets/official/pdp/silent-gx3-fr/3.jpg",
      "assets/official/pdp/silent-gx3-fr/5.jpg",
      "assets/official/pdp/silent-gx3-fr/4.jpg",
      "assets/official/pdp/silent-gx3-fr/6.jpg",
      "assets/official/pdp/silent-gx3-fr/7.jpg",
      "assets/official/pdp/silent-gx3-fr/2.jpg",
      "assets/official/pdp/silent-gx3-fr/1.jpg",
      "assets/official/pdp/silent-gx3-fr/8.jpg?v=5",
      "assets/official/pdp/silent-gx3-fr/9.jpg?v=5",
    ],
    pdpBannersEs: [
      "assets/official/pdp/silent-gx3-es/3.jpg",
      "assets/official/pdp/silent-gx3-es/5.jpg",
      "assets/official/pdp/silent-gx3-es/4.jpg",
      "assets/official/pdp/silent-gx3-es/6.jpg",
      "assets/official/pdp/silent-gx3-es/7.jpg",
      "assets/official/pdp/silent-gx3-es/2.jpg",
      "assets/official/pdp/silent-gx3-es/1.jpg",
      "assets/official/pdp/silent-gx3-es/8.jpg?v=5",
      "assets/official/pdp/silent-gx3-es/9.jpg?v=5",
    ],
    pdpBannersIt: [
      "assets/official/pdp/silent-gx3-it/3.jpg",
      "assets/official/pdp/silent-gx3-it/5.jpg",
      "assets/official/pdp/silent-gx3-it/4.jpg",
      "assets/official/pdp/silent-gx3-it/6.jpg",
      "assets/official/pdp/silent-gx3-it/7.jpg",
      "assets/official/pdp/silent-gx3-it/2.jpg",
      "assets/official/pdp/silent-gx3-it/1.jpg",
      "assets/official/pdp/silent-gx3-it/8.jpg?v=5",
      "assets/official/pdp/silent-gx3-it/9.jpg?v=5",
    ],
    pdpBanners: [
      "assets/official/pdp/silent-gx3/3.jpg",
      "assets/official/pdp/silent-gx3/5.jpg",
      "assets/official/pdp/silent-gx3/4.jpg",
      "assets/official/pdp/silent-gx3/6.jpg",
      "assets/official/pdp/silent-gx3/7.jpg",
      "assets/official/pdp/silent-gx3/2.jpg",
      "assets/official/pdp/silent-gx3/1.jpg",
      "assets/official/pdp/silent-gx3/8.jpg?v=5",
      "assets/official/pdp/silent-gx3/9.jpg?v=5",
    ],
    specs: [
      { label: "系列瓦數", value: "650W / 750W / 850W" },
      { label: "線材架構", value: "直出壓紋線（黑白雙色對應）" },
      { label: "ATX 版本", value: "ATX 3.1 / PCIe 5.1（原生 H++ 12V-2x6 接頭）" },
      { label: "效率認證", value: "80 PLUS® Gold & Cybenetics Gold 雙金牌認證" },
      { label: "單組 +12V 輸出", value: "650W: 51.4A · 750W: 62.5A · 850W: 70.8A" },
      { label: "核心與電容", value: "精準電子控制系統 · 嚴選日系 450V 高品質大電容 · 紋波 < 30mV" },
      { label: "散熱與噪音", value: "120mm FDB 流體動壓軸承智慧溫控風扇（最高 < 28dB）" },
      { label: "八重安全保護", value: "OVP / OPP / SCP / UVP / OTP / OCP / SIP / NLO" },
      { label: "原廠保固", value: "5 年安心保固（1 年免費換新）" },
    ],
  },
  {
    id: "mega-b2",
    category: "psu",
    rank: 4,
    subtitle: (typeof window !== "undefined" && new URLSearchParams(window.location.search).get("from") === "shop")
      ? { zh: "全日系電容 · 經典純黑 80 PLUS 銅牌首選", en: "Bronze PSU · Classic Matte Black" }
      : { zh: "日系電容 · 經典黑 × 冰雪白雙色銅牌首選", en: "Bronze PSU · Classic Black × Snow White" },
    name: "MEGA-B II 銅牌",
    imageDark: (typeof window !== "undefined" && new URLSearchParams(window.location.search).get("from") === "shop") ? "assets/official/pdp/mega-b2/1.jpg?v=9" : "assets/composites/mega-b2-desk.jpg?v=3",
    imageWhite: (typeof window !== "undefined" && new URLSearchParams(window.location.search).get("from") === "shop") ? "assets/official/pdp/mega-b2/1.jpg?v=9" : "assets/composites/white/mega-b2-desk.jpg?v=6",
    imageRog: (typeof window !== "undefined" && new URLSearchParams(window.location.search).get("from") === "shop") ? "assets/official/pdp/mega-b2/1.jpg?v=9" : "assets/composites/rog-mega-b2.jpg?v=3",
    gallery: (typeof window !== "undefined" && new URLSearchParams(window.location.search).get("from") === "shop") ? [
      "assets/official/pdp/mega-b2/1.jpg?v=9",
      "assets/official/shop/psu-megab2-650-black.jpg?v=4",
      "assets/official/shop/psu-megab2-650-black-angle.jpg?v=3",
    ] : [
      "assets/composites/white/mega-b2-desk.jpg?v=6",
      "assets/official/pdp/mega-b2/1-dual.jpg?v=1",
      "assets/official/shop/psu-megab2-650-white.jpg?v=5",
      "assets/official/shop/psu-megab2-650-black.jpg?v=4",
      "assets/official/shop/psu-megab2-650-black-angle.jpg?v=3",
    ],
    highlights: [
      (typeof window !== "undefined" && new URLSearchParams(window.location.search).get("from") === "shop")
        ? "經典純黑霧面機身 · 80 PLUS® Bronze 銅牌認證 · ErP < 0.5W"
        : "經典黑 × 冰雪白 雙色新登場 · 80 PLUS® Bronze 銅牌認證 · ErP < 0.5W",
      "採用全日系高品質電解電容，低紋波高耐溫大幅提升壽命",
      "120mm FDB 液壓軸承智慧溫控靜音風扇",
      "OVP / OPP / SCP / OCP / UVP / OTP / NLP / SIP 八重安全保護 · 5 年原廠保固",
    ],
    pdpBannersEn: [
      "assets/official/pdp/mega-b2-en/1.jpg?v=9",
      "assets/official/pdp/mega-b2-en/2.jpg",
      "assets/official/pdp/mega-b2-en/3.jpg",
      "assets/official/pdp/mega-b2-en/4.jpg",
      "assets/official/pdp/mega-b2-en/5.jpg",
      "assets/official/pdp/mega-b2-en/6.jpg?v=6",
      "assets/official/pdp/mega-b2-en/7.jpg",
      "assets/official/pdp/mega-b2-en/8.jpg",
    ],
    pdpBannersJa: [
      "assets/official/pdp/mega-b2-ja/1.jpg?v=9",
      "assets/official/pdp/mega-b2-ja/2.jpg",
      "assets/official/pdp/mega-b2-ja/3.jpg",
      "assets/official/pdp/mega-b2-ja/4.jpg",
      "assets/official/pdp/mega-b2-ja/5.jpg",
      "assets/official/pdp/mega-b2-ja/6.jpg?v=6",
      "assets/official/pdp/mega-b2-ja/7.jpg",
      "assets/official/pdp/mega-b2-ja/8.jpg",
    ],
    pdpBannersDe: [
      "assets/official/pdp/mega-b2-de/1.jpg?v=9",
      "assets/official/pdp/mega-b2-de/2.jpg",
      "assets/official/pdp/mega-b2-de/3.jpg",
      "assets/official/pdp/mega-b2-de/4.jpg",
      "assets/official/pdp/mega-b2-de/5.jpg",
      "assets/official/pdp/mega-b2-de/6.jpg?v=6",
      "assets/official/pdp/mega-b2-de/7.jpg",
      "assets/official/pdp/mega-b2-de/8.jpg",
    ],
    pdpBannersFr: [
      "assets/official/pdp/mega-b2-fr/1.jpg?v=9",
      "assets/official/pdp/mega-b2-fr/2.jpg",
      "assets/official/pdp/mega-b2-fr/3.jpg",
      "assets/official/pdp/mega-b2-fr/4.jpg",
      "assets/official/pdp/mega-b2-fr/5.jpg",
      "assets/official/pdp/mega-b2-fr/6.jpg?v=6",
      "assets/official/pdp/mega-b2-fr/7.jpg",
      "assets/official/pdp/mega-b2-fr/8.jpg",
    ],
    pdpBannersEs: [
      "assets/official/pdp/mega-b2-es/1.jpg?v=9",
      "assets/official/pdp/mega-b2-es/2.jpg",
      "assets/official/pdp/mega-b2-es/3.jpg",
      "assets/official/pdp/mega-b2-es/4.jpg",
      "assets/official/pdp/mega-b2-es/5.jpg",
      "assets/official/pdp/mega-b2-es/6.jpg?v=6",
      "assets/official/pdp/mega-b2-es/7.jpg",
      "assets/official/pdp/mega-b2-es/8.jpg",
    ],
    pdpBannersIt: [
      "assets/official/pdp/mega-b2-it/1.jpg?v=9",
      "assets/official/pdp/mega-b2-it/2.jpg",
      "assets/official/pdp/mega-b2-it/3.jpg",
      "assets/official/pdp/mega-b2-it/4.jpg",
      "assets/official/pdp/mega-b2-it/5.jpg",
      "assets/official/pdp/mega-b2-it/6.jpg?v=6",
      "assets/official/pdp/mega-b2-it/7.jpg",
      "assets/official/pdp/mega-b2-it/8.jpg",
    ],
    pdpBanners: [
      (typeof window !== "undefined" && new URLSearchParams(window.location.search).get("from") === "shop" ? "assets/official/pdp/mega-b2/1.jpg?v=10" : "assets/official/pdp/mega-b2/1-dual.jpg?v=1"),
      "assets/official/pdp/mega-b2/2.jpg?v=9",
      "assets/official/pdp/mega-b2/3.jpg?v=9",
      "assets/official/pdp/mega-b2/4.jpg?v=9",
      "assets/official/pdp/mega-b2/5.jpg?v=9",
      "assets/official/pdp/mega-b2/6.jpg?v=10",
      "assets/official/pdp/mega-b2/7.jpg?v=9",
      "assets/official/pdp/mega-b2/8.jpg?v=9",
    ],
    specs: [
      { label: "系列瓦數", value: "550W / 650W / 750W" },
      { label: "認證標準", value: "80 PLUS® Bronze 銅牌 · CE / FCC / RoHS / BSMI R38256 · ErP Lot 6" },
      { label: "電容用料", value: "100% 全日系電解電容" },
      { label: "風扇散熱", value: "120mm FDB 流體動壓軸承智慧溫控靜音風扇" },
      { label: "八重安全保護", value: "OVP / OPP / SCP / OCP / UVP / OTP / NLP / SIP" },
      { label: "原廠保固", value: "5 年原廠保固" },
    ],
  },
  {
    id: "elite-series",
    category: "psu",
    rank: 5,
    subtitle: { zh: "500W / 600W 獨家採用日系電容 · 6 大保護 · 3 年保固（1 年換新）", en: "ELITE II 500W / 600W · Japanese Capacitors · 3-Yr Warranty (1-Yr Replacement)" },
    name: "ELITE II 電源供應器",
    imageDark: "assets/official/psu-elite.jpg",
    imageWhite: "assets/official/psu-elite.jpg",
    imageRog: "assets/official/psu-elite.jpg",
    gallery: [
      "assets/official/psu-elite.jpg",
      "assets/official/pdp/elite-series/1.jpg?v=2",
      "assets/official/pdp/elite-series/2.jpg?v=2",
    ],
    highlights: [
      "500W / 600W 主流裝機首選 · 獨家採用高品質日系電解電容",
      "120mm 智慧溫控靜音液壓軸承 (FDB) 風扇 · 符合歐盟 ErP Lot 6 2013 (<0.5W)",
      "6 大安全保護機制 (OVP / OPP / OCP / UVP / OTP / SCP) · 3 年原廠保固（1 年免費換新）",
    ],
    pdpBanners: [
      "assets/official/pdp/elite-series/1.jpg?v=2",
      "assets/official/pdp/elite-series/2.jpg?v=2",
      "assets/official/pdp/elite-series/3.jpg?v=2",
      "assets/official/pdp/elite-series/4.jpg?v=2",
      "assets/official/pdp/elite-series/5.jpg?v=2",
      "assets/official/pdp/elite-series/6.jpg?v=10",
    ],
    pdpBannersEn: [
      "assets/official/pdp/elite-series-en/1.jpg?v=4",
      "assets/official/pdp/elite-series-en/2.jpg",
      "assets/official/pdp/elite-series-en/3.jpg",
      "assets/official/pdp/elite-series-en/4.jpg",
      "assets/official/pdp/elite-series-en/5.jpg",
      "assets/official/pdp/elite-series-en/6.jpg?v=10",
    ],
    pdpBannersJa: [
      "assets/official/pdp/elite-series-ja/1.jpg",
      "assets/official/pdp/elite-series-ja/2.jpg",
      "assets/official/pdp/elite-series-ja/3.jpg",
      "assets/official/pdp/elite-series-ja/4.jpg",
      "assets/official/pdp/elite-series-ja/5.jpg",
      "assets/official/pdp/elite-series-ja/6.jpg?v=10",
    ],
    pdpBannersDe: [
      "assets/official/pdp/elite-series-de/1.jpg",
      "assets/official/pdp/elite-series-de/2.jpg",
      "assets/official/pdp/elite-series-de/3.jpg",
      "assets/official/pdp/elite-series-de/4.jpg",
      "assets/official/pdp/elite-series-de/5.jpg",
      "assets/official/pdp/elite-series-de/6.jpg?v=10",
    ],
    pdpBannersFr: [
      "assets/official/pdp/elite-series-fr/1.jpg?v=2",
      "assets/official/pdp/elite-series-fr/2.jpg?v=2",
      "assets/official/pdp/elite-series-fr/3.jpg?v=2",
      "assets/official/pdp/elite-series-fr/4.jpg?v=2",
      "assets/official/pdp/elite-series-fr/5.jpg?v=2",
      "assets/official/pdp/elite-series-fr/6.jpg?v=10",
    ],
    pdpBannersEs: [
      "assets/official/pdp/elite-series-es/1.jpg?v=3",
      "assets/official/pdp/elite-series-es/2.jpg?v=2",
      "assets/official/pdp/elite-series-es/3.jpg?v=2",
      "assets/official/pdp/elite-series-es/4.jpg?v=2",
      "assets/official/pdp/elite-series-es/5.jpg?v=2",
      "assets/official/pdp/elite-series-es/6.jpg?v=10",
    ],
    pdpBannersIt: [
      "assets/official/pdp/elite-series-it/1.jpg?v=3",
      "assets/official/pdp/elite-series-it/2.jpg?v=2",
      "assets/official/pdp/elite-series-it/3.jpg?v=2",
      "assets/official/pdp/elite-series-it/4.jpg?v=2",
      "assets/official/pdp/elite-series-it/5.jpg?v=2",
      "assets/official/pdp/elite-series-it/6.jpg?v=10",
    ],
    specs: [
      { label: "系列瓦數", value: "ELITE II 500W / 600W" },
      { label: "電容用料", value: "獨家採用日系電解電容" },
      { label: "風扇散熱", value: "120mm 智慧溫控靜音液壓軸承 (FDB) 風扇（800–1800rpm）" },
      { label: "六大保護機制", value: "OVP / OPP / OCP / UVP / OTP / SCP" },
      { label: "安規與節能", value: "CE / FCC / RoHS / BSMI R38256 · ErP Lot 6 2013 待機 <0.5W" },
      { label: "原廠保固", value: "3 年原廠保固（1 年免費換新）" },
    ],
  },
  {
    id: "led-industrial",
    category: "led",
    rank: 7.05,
    subtitle: { zh: "50W 5500lm 美國普瑞燈珠 · IP66 防水微波感應 LED 投光燈", en: "50W IP66 Microwave Sensor LED Floodlight" },
    name: "50W IP66 微波感應 LED 投光燈",
    imageDark: "assets/composites/white/led-flood-desk.jpg?v=21",
    imageWhite: "assets/composites/white/led-flood-desk.jpg?v=21",
    imageRog: "assets/composites/white/led-flood-desk.jpg?v=21",
    gallery: [
      "assets/composites/white/led-flood-desk.jpg?v=21",
      "assets/official/pdp/led-flood-sensor-50w/01.jpg?v=2",
      "assets/composites/led-flood-desk.jpg?v=19",
    ],
    highlights: [
      "50W 真實足瓦 5500lm · 美國普瑞金線銅支架高亮燈珠（每瓦達 110lm）",
      "IP66 工業級高效防水防塵 · 超高效散熱結構長壽命達 2 萬小時",
      "台灣 BSMI 安全認證 · 適用 110V~240V（咖啡／藍線不分正負好接線）",
      "微波感應偵測（140°–180° 廣角 · SENS 2–12m / TIME 8秒–5分鐘 / LUX 日夜可調）",
    ],
    pdpBanners: [
      "assets/official/pdp/led-flood-sensor-50w/01.jpg?v=2",
      "assets/official/pdp/led-flood-sensor-50w/02.jpg?v=2",
      "assets/official/pdp/led-flood-sensor-50w/03.jpg?v=2",
      "assets/official/pdp/led-flood-sensor-50w/04.jpg?v=2",
      "assets/official/pdp/led-flood-sensor-50w/05.jpg?v=2",
      "assets/official/pdp/led-flood-sensor-50w/06.jpg?v=2",
      "assets/official/pdp/led-flood-sensor-50w/07.jpg?v=2",
      "assets/official/pdp/led-flood-sensor-50w/08.jpg?v=2",
      "assets/official/pdp/led-flood-sensor-50w/09.jpg?v=2",
      "assets/official/pdp/led-flood-sensor-50w/10.jpg?v=2",
    ],
    pdpBannersEn: [
      "assets/official/pdp/led-flood-sensor-50w-en/01.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-50w-en/02.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-50w-en/03.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-50w-en/04.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-50w-en/05.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-50w-en/06.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-50w-en/07.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-50w-en/08.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-50w-en/09.jpg?v=1",
    ],
    pdpBannersJa: [
      "assets/official/pdp/led-flood-sensor-50w-ja/01.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-50w-ja/02.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-50w-ja/03.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-50w-ja/04.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-50w-ja/05.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-50w-ja/06.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-50w-ja/07.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-50w-ja/08.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-50w-ja/09.jpg?v=1",
    ],
    pdpBannersDe: [
      "assets/official/pdp/led-flood-sensor-50w-de/01.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-50w-de/02.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-50w-de/03.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-50w-de/04.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-50w-de/05.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-50w-de/06.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-50w-de/07.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-50w-de/08.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-50w-de/09.jpg?v=1",
    ],
    pdpBannersFr: [
      "assets/official/pdp/led-flood-sensor-50w-fr/01.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-50w-fr/02.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-50w-fr/03.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-50w-fr/04.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-50w-fr/05.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-50w-fr/06.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-50w-fr/07.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-50w-fr/08.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-50w-fr/09.jpg?v=1",
    ],
    pdpBannersEs: [
      "assets/official/pdp/led-flood-sensor-50w-es/01.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-50w-es/02.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-50w-es/03.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-50w-es/04.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-50w-es/05.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-50w-es/06.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-50w-es/07.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-50w-es/08.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-50w-es/09.jpg?v=1",
    ],
    pdpBannersIt: [
      "assets/official/pdp/led-flood-sensor-50w-it/01.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-50w-it/02.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-50w-it/03.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-50w-it/04.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-50w-it/05.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-50w-it/06.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-50w-it/07.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-50w-it/08.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-50w-it/09.jpg?v=1",
    ],
    specs: [
      { label: "額定功率 / 光通量", value: "50W · 5500 lm 流明（每瓦達 110 lm）" },
      { label: "適用電壓 / 接線", value: "AC 110V~240V 全電壓（黃線接地、咖啡／藍線不分正負）" },
      { label: "產品尺寸 / 發光角", value: "L204mm × W204mm × H30mm · 發光角度 120°" },
      { label: "可選色溫", value: "白光 6000K / 黃光 3000K" },
      { label: "LED 晶片 / 壽命", value: "美國普瑞 Bridgelux 金線銅支架高亮燈珠 · 壽命 20,000 小時" },
      { label: "微波感應器", value: "SENS 2–12m · TIME 8秒–5分鐘 · LUX 白天/晚上調整 · 建議安裝高度 1.8–2.5m" },
      { label: "防護與認證", value: "IP66 戶外防水防塵 · 符合台灣 BSMI 安全認證" },
    ],
  },
  {
    id: "led-sensor-10w",
    category: "led",
    rank: 7.01,
    subtitle: { zh: "10W 1100lm 美國普瑞燈珠 · IP66 防水微波感應 LED 投光燈", en: "10W IP66 Microwave Sensor LED Floodlight" },
    name: "10W IP66 微波感應 LED 投光燈",
    imageDark: "assets/official/led-flood-sensor-10w-white.jpg?v=11",
    imageWhite: "assets/official/led-flood-sensor-10w-white.jpg?v=11",
    imageRog: "assets/official/led-flood-sensor-10w-white.jpg?v=11",
    gallery: ["assets/official/led-flood-sensor-10w-white.jpg?v=11", "assets/official/pdp/led-flood-sensor-10w/01.jpg?v=2"],
    highlights: [
      "10W 真實足瓦 1100lm · 美國普瑞金線銅支架燈珠",
      "IP66 工業級防水防塵 · AC 110V~240V 全電壓",
      "SENS / TIME / LUX 三段微波感應可調 · 符合台灣 BSMI 認證",
    ],
    pdpBannersEn: [
      "assets/official/pdp/led-flood-sensor-10w-en/01.jpg?v=2",
      "assets/official/pdp/led-flood-sensor-10w-en/02.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-10w-en/03.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-10w-en/04.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-10w-en/05.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-10w-en/06.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-10w-en/07.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-10w-en/08.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-10w-en/09.jpg?v=1",
    ],
    pdpBannersJa: [
      "assets/official/pdp/led-flood-sensor-10w-ja/01.jpg?v=2",
      "assets/official/pdp/led-flood-sensor-10w-ja/02.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-10w-ja/03.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-10w-ja/04.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-10w-ja/05.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-10w-ja/06.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-10w-ja/07.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-10w-ja/08.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-10w-ja/09.jpg?v=1",
    ],
    pdpBannersDe: [
      "assets/official/pdp/led-flood-sensor-10w-de/01.jpg?v=2",
      "assets/official/pdp/led-flood-sensor-10w-de/02.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-10w-de/03.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-10w-de/04.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-10w-de/05.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-10w-de/06.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-10w-de/07.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-10w-de/08.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-10w-de/09.jpg?v=1",
    ],
    pdpBannersFr: [
      "assets/official/pdp/led-flood-sensor-10w-fr/01.jpg?v=2",
      "assets/official/pdp/led-flood-sensor-10w-fr/02.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-10w-fr/03.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-10w-fr/04.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-10w-fr/05.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-10w-fr/06.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-10w-fr/07.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-10w-fr/08.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-10w-fr/09.jpg?v=1",
    ],
    pdpBannersEs: [
      "assets/official/pdp/led-flood-sensor-10w-es/01.jpg?v=2",
      "assets/official/pdp/led-flood-sensor-10w-es/02.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-10w-es/03.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-10w-es/04.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-10w-es/05.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-10w-es/06.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-10w-es/07.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-10w-es/08.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-10w-es/09.jpg?v=1",
    ],
    pdpBannersIt: [
      "assets/official/pdp/led-flood-sensor-10w-it/01.jpg?v=2",
      "assets/official/pdp/led-flood-sensor-10w-it/02.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-10w-it/03.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-10w-it/04.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-10w-it/05.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-10w-it/06.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-10w-it/07.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-10w-it/08.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-10w-it/09.jpg?v=1",
    ],
    pdpBanners: [
      "assets/official/pdp/led-flood-sensor-10w/01.jpg?v=2",
      "assets/official/pdp/led-flood-sensor-10w/02.jpg?v=2",
      "assets/official/pdp/led-flood-sensor-10w/03.jpg?v=2",
      "assets/official/pdp/led-flood-sensor-10w/04.jpg?v=2",
      "assets/official/pdp/led-flood-sensor-10w/05.jpg?v=2",
      "assets/official/pdp/led-flood-sensor-10w/06.jpg?v=2",
      "assets/official/pdp/led-flood-sensor-10w/07.jpg?v=2",
      "assets/official/pdp/led-flood-sensor-10w/08.jpg?v=3",
    ],
    specs: [
      { label: "額定功率 / 光通量", value: "10W · 1100 lm" },
      { label: "適用電壓 / 色溫", value: "AC 110V~240V · 白光 6000K / 黃光 3000K" },
      { label: "產品尺寸 / 發光角", value: "L140mm × W100mm × H30mm · 發光角度 120°" },
      { label: "微波感應器", value: "SENS 2–12m · TIME 8秒–5分鐘 · LUX 日夜可調 · 建議高度 1.8–2.5m" },
      { label: "防護與認證", value: "IP66 戶外防水防塵 · 符合台灣 BSMI 安全認證" },
    ],
  },
  {
    id: "led-sensor-30w",
    category: "led",
    rank: 7.03,
    subtitle: { zh: "30W 3300lm 美國普瑞燈珠 · IP66 防水微波感應 LED 投光燈", en: "30W IP66 Microwave Sensor LED Floodlight" },
    name: "30W IP66 微波感應 LED 投光燈",
    imageDark: "assets/official/led-flood-sensor-30w-white.jpg?v=12",
    imageWhite: "assets/official/led-flood-sensor-30w-white.jpg?v=12",
    imageRog: "assets/official/led-flood-sensor-30w-white.jpg?v=12",
    gallery: ["assets/official/led-flood-sensor-30w-white.jpg?v=12", "assets/official/led-flood-sensor-30w.jpg?v=3"],
    highlights: [
      "30W 真實足瓦 3300lm · 美國普瑞金線銅支架燈珠",
      "IP66 工業級防水防塵 · AC 110V~240V 全電壓",
      "SENS / TIME / LUX 三段微波感應可調 · 符合台灣 BSMI 認證",
    ],
    pdpBannersEn: [
      "assets/official/pdp/led-flood-sensor-30w-en/01.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-30w-en/02.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-30w-en/03.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-30w-en/04.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-30w-en/05.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-30w-en/06.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-30w-en/07.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-30w-en/08.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-30w-en/09.jpg?v=1",
    ],
    pdpBannersJa: [
      "assets/official/pdp/led-flood-sensor-30w-ja/01.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-30w-ja/02.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-30w-ja/03.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-30w-ja/04.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-30w-ja/05.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-30w-ja/06.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-30w-ja/07.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-30w-ja/08.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-30w-ja/09.jpg?v=1",
    ],
    pdpBannersDe: [
      "assets/official/pdp/led-flood-sensor-30w-de/01.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-30w-de/02.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-30w-de/03.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-30w-de/04.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-30w-de/05.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-30w-de/06.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-30w-de/07.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-30w-de/08.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-30w-de/09.jpg?v=1",
    ],
    pdpBannersFr: [
      "assets/official/pdp/led-flood-sensor-30w-fr/01.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-30w-fr/02.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-30w-fr/03.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-30w-fr/04.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-30w-fr/05.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-30w-fr/06.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-30w-fr/07.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-30w-fr/08.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-30w-fr/09.jpg?v=1",
    ],
    pdpBannersEs: [
      "assets/official/pdp/led-flood-sensor-30w-es/01.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-30w-es/02.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-30w-es/03.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-30w-es/04.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-30w-es/05.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-30w-es/06.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-30w-es/07.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-30w-es/08.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-30w-es/09.jpg?v=1",
    ],
    pdpBannersIt: [
      "assets/official/pdp/led-flood-sensor-30w-it/01.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-30w-it/02.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-30w-it/03.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-30w-it/04.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-30w-it/05.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-30w-it/06.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-30w-it/07.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-30w-it/08.jpg?v=1",
      "assets/official/pdp/led-flood-sensor-30w-it/09.jpg?v=1",
    ],
    pdpBanners: [
      "assets/official/pdp/led-flood-sensor-30w/01.jpg?v=3",
      "assets/official/pdp/led-flood-sensor-30w/02.jpg?v=3",
      "assets/official/pdp/led-flood-sensor-30w/03.jpg?v=3",
      "assets/official/pdp/led-flood-sensor-30w/04.jpg?v=3",
      "assets/official/pdp/led-flood-sensor-30w/05.jpg?v=3",
      "assets/official/pdp/led-flood-sensor-30w/06.jpg?v=3",
      "assets/official/pdp/led-flood-sensor-30w/07.jpg?v=3",
      "assets/official/pdp/led-flood-sensor-30w/08.jpg?v=3",
      "assets/official/pdp/led-flood-sensor-30w/09.jpg?v=3",
      "assets/official/pdp/led-flood-sensor-30w/10.jpg?v=3",
    ],
    specs: [
      { label: "額定功率 / 光通量", value: "30W · 3300 lm" },
      { label: "適用電壓 / 色溫", value: "AC 110V~240V · 白光 6000K / 黃光 3000K" },
      { label: "產品尺寸 / 發光角", value: "L155mm × W113mm × H30mm · 發光角度 120°" },
      { label: "微波感應器", value: "SENS 2–12m · TIME 8秒–5分鐘 · LUX 日夜可調 · 建議高度 1.8–2.5m" },
      { label: "防護與認證", value: "IP66 戶外防水防塵 · 符合台灣 BSMI 安全認證" },
    ],
  },
  {
    id: "led-flood-std",
    category: "led",
    rank: 7.5,
    subtitle: { zh: "10W 1100lm · 美國普瑞燈珠 IP66 戶外防水投光燈", en: "10W IP66 Waterproof LED Floodlight" },
    name: "10W 質感黑 IP66 LED 防水投光燈",
    imageDark: "assets/official/led-flood-std-10w-white.jpg?v=10",
    imageWhite: "assets/official/led-flood-std-10w-white.jpg?v=10",
    imageRog: "assets/official/led-flood-std-10w-white.jpg?v=10",
    gallery: [
      "assets/official/led-flood-std-10w-white.jpg?v=10",
      "assets/official/pdp/led-flood-std-10w/01.jpg?v=2",
    ],
    highlights: [
      "10W 真實足瓦 1100lm · 美國普瑞 Bridgelux 高亮燈珠（每瓦達 110lm）",
      "超薄高導熱壓鑄鋁殼 · IP66 戶外防水防塵 · 壽命達 2 萬小時",
      "AC 110V~240V 全電壓通用 · 適用戶外看板、庭院、廠房與工地照明",
      "提供白光 6000K / 黃光 3000K 雙色可選 · 通過台灣 BSMI 安規認證",
    ],
    pdpBanners: [
      "assets/official/pdp/led-flood-std-10w/01.jpg?v=2",
      "assets/official/pdp/led-flood-std-10w/02.jpg?v=2",
      "assets/official/pdp/led-flood-std-10w/03.jpg?v=2",
      "assets/official/pdp/led-flood-std-10w/04.jpg?v=2",
      "assets/official/pdp/led-flood-std-10w/05.jpg?v=2",
      "assets/official/pdp/led-flood-std-10w/06.jpg?v=2",
      "assets/official/pdp/led-flood-std-10w/07.jpg?v=2",
      "assets/official/pdp/led-flood-std-10w/08.jpg?v=2",
    ],
    pdpBannersEn: [
      "assets/official/pdp/led-flood-10w-en/1.jpg?v=1",
      "assets/official/pdp/led-flood-10w-en/2.jpg?v=1",
      "assets/official/pdp/led-flood-10w-en/3.jpg?v=1",
      "assets/official/pdp/led-flood-10w-en/4.jpg?v=1",
      "assets/official/pdp/led-flood-10w-en/5.jpg?v=1",
      "assets/official/pdp/led-flood-10w-en/6.jpg?v=1",
      "assets/official/pdp/led-flood-10w-en/7.jpg?v=2",
    ],
    pdpBannersJa: [
      "assets/official/pdp/led-flood-10w-ja/1.jpg?v=1",
      "assets/official/pdp/led-flood-10w-ja/2.jpg?v=1",
      "assets/official/pdp/led-flood-10w-ja/3.jpg?v=1",
      "assets/official/pdp/led-flood-10w-ja/4.jpg?v=1",
      "assets/official/pdp/led-flood-10w-ja/5.jpg?v=1",
      "assets/official/pdp/led-flood-10w-ja/6.jpg?v=1",
      "assets/official/pdp/led-flood-10w-ja/7.jpg?v=2",
    ],
    pdpBannersDe: [
      "assets/official/pdp/led-flood-10w-de/1.jpg?v=1",
      "assets/official/pdp/led-flood-10w-de/2.jpg?v=1",
      "assets/official/pdp/led-flood-10w-de/3.jpg?v=1",
      "assets/official/pdp/led-flood-10w-de/4.jpg?v=1",
      "assets/official/pdp/led-flood-10w-de/5.jpg?v=1",
      "assets/official/pdp/led-flood-10w-de/6.jpg?v=1",
      "assets/official/pdp/led-flood-10w-de/7.jpg?v=2",
    ],
    pdpBannersFr: [
      "assets/official/pdp/led-flood-10w-fr/1.jpg?v=1",
      "assets/official/pdp/led-flood-10w-fr/2.jpg?v=1",
      "assets/official/pdp/led-flood-10w-fr/3.jpg?v=1",
      "assets/official/pdp/led-flood-10w-fr/4.jpg?v=1",
      "assets/official/pdp/led-flood-10w-fr/5.jpg?v=1",
      "assets/official/pdp/led-flood-10w-fr/6.jpg?v=1",
      "assets/official/pdp/led-flood-10w-fr/7.jpg?v=1",
    ],
    pdpBannersEs: [
      "assets/official/pdp/led-flood-10w-es/1.jpg?v=1",
      "assets/official/pdp/led-flood-10w-es/2.jpg?v=1",
      "assets/official/pdp/led-flood-10w-es/3.jpg?v=1",
      "assets/official/pdp/led-flood-10w-es/4.jpg?v=1",
      "assets/official/pdp/led-flood-10w-es/5.jpg?v=1",
      "assets/official/pdp/led-flood-10w-es/6.jpg?v=1",
      "assets/official/pdp/led-flood-10w-es/7.jpg?v=1",
    ],
    pdpBannersIt: [
      "assets/official/pdp/led-flood-10w-it/1.jpg?v=1",
      "assets/official/pdp/led-flood-10w-it/2.jpg?v=1",
      "assets/official/pdp/led-flood-10w-it/3.jpg?v=1",
      "assets/official/pdp/led-flood-10w-it/4.jpg?v=1",
      "assets/official/pdp/led-flood-10w-it/5.jpg?v=1",
      "assets/official/pdp/led-flood-10w-it/6.jpg?v=1",
      "assets/official/pdp/led-flood-10w-it/7.jpg?v=1",
    ],
    specs: [
      { label: "額定功率 / 光通量", value: "10W · 1100 lm" },
      { label: "適用電壓 / 色溫", value: "AC 110V~240V · 白光 6000K / 黃光 3000K" },
      { label: "產品尺寸 / 發光角", value: "L105mm × W85mm × H25mm · 發光角度 120°" },
      { label: "LED 晶片", value: "美國普瑞 Bridgelux 高亮燈珠 · 壽命 20,000 小時" },
      { label: "防護等級", value: "IP66 戶外防水防塵 · 全鋁散熱質感黑機身" },
    ],
  },
  {
    id: "led-flood-20w",
    category: "led",
    rank: 7.51,
    subtitle: { zh: "20W 2200lm · 美國普瑞燈珠 IP66 戶外防水投光燈", en: "20W IP66 Waterproof LED Floodlight" },
    name: "20W 質感黑 IP66 LED 防水投光燈",
    imageDark: "assets/official/led-flood-std-20w-white.jpg?v=11",
    imageWhite: "assets/official/led-flood-std-20w-white.jpg?v=11",
    imageRog: "assets/official/led-flood-std-20w-white.jpg?v=11",
    gallery: ["assets/official/led-flood-std-20w-white.jpg?v=11", "assets/official/pdp/led-flood-std-20w/01.jpg?v=2"],
    highlights: ["20W 真實足瓦 2200lm · 美國普瑞 Bridgelux 燈珠", "IP66 專用一體式防水接頭 · AC 110V~240V 全電壓"],
    pdpBanners: [
      "assets/official/pdp/led-flood-std-20w/01.jpg?v=2",
      "assets/official/pdp/led-flood-std-20w/02.jpg?v=2",
      "assets/official/pdp/led-flood-std-20w/03.jpg?v=2",
      "assets/official/pdp/led-flood-std-20w/04.jpg?v=2",
      "assets/official/pdp/led-flood-std-20w/05.jpg?v=2",
      "assets/official/pdp/led-flood-std-20w/06.jpg?v=2",
      "assets/official/pdp/led-flood-std-20w/07.jpg?v=2",
      "assets/official/pdp/led-flood-std-20w/08.jpg?v=2",
    ],
    pdpBannersEn: [
      "assets/official/pdp/led-flood-20w-en/1.jpg?v=1",
      "assets/official/pdp/led-flood-20w-en/2.jpg?v=1",
      "assets/official/pdp/led-flood-20w-en/3.jpg?v=1",
      "assets/official/pdp/led-flood-20w-en/4.jpg?v=1",
      "assets/official/pdp/led-flood-20w-en/5.jpg?v=1",
      "assets/official/pdp/led-flood-20w-en/6.jpg?v=1",
      "assets/official/pdp/led-flood-20w-en/7.jpg?v=1",
    ],
    pdpBannersJa: [
      "assets/official/pdp/led-flood-20w-ja/1.jpg?v=1",
      "assets/official/pdp/led-flood-20w-ja/2.jpg?v=1",
      "assets/official/pdp/led-flood-20w-ja/3.jpg?v=1",
      "assets/official/pdp/led-flood-20w-ja/4.jpg?v=1",
      "assets/official/pdp/led-flood-20w-ja/5.jpg?v=1",
      "assets/official/pdp/led-flood-20w-ja/6.jpg?v=1",
      "assets/official/pdp/led-flood-20w-ja/7.jpg?v=1",
    ],
    pdpBannersDe: [
      "assets/official/pdp/led-flood-20w-de/1.jpg?v=1",
      "assets/official/pdp/led-flood-20w-de/2.jpg?v=1",
      "assets/official/pdp/led-flood-20w-de/3.jpg?v=1",
      "assets/official/pdp/led-flood-20w-de/4.jpg?v=1",
      "assets/official/pdp/led-flood-20w-de/5.jpg?v=1",
      "assets/official/pdp/led-flood-20w-de/6.jpg?v=1",
      "assets/official/pdp/led-flood-20w-de/7.jpg?v=1",
    ],
    pdpBannersFr: [
      "assets/official/pdp/led-flood-20w-fr/1.jpg?v=1",
      "assets/official/pdp/led-flood-20w-fr/2.jpg?v=1",
      "assets/official/pdp/led-flood-20w-fr/3.jpg?v=1",
      "assets/official/pdp/led-flood-20w-fr/4.jpg?v=1",
      "assets/official/pdp/led-flood-20w-fr/5.jpg?v=1",
      "assets/official/pdp/led-flood-20w-fr/6.jpg?v=1",
      "assets/official/pdp/led-flood-20w-fr/7.jpg?v=1",
    ],
    pdpBannersEs: [
      "assets/official/pdp/led-flood-20w-es/1.jpg?v=1",
      "assets/official/pdp/led-flood-20w-es/2.jpg?v=1",
      "assets/official/pdp/led-flood-20w-es/3.jpg?v=1",
      "assets/official/pdp/led-flood-20w-es/4.jpg?v=1",
      "assets/official/pdp/led-flood-20w-es/5.jpg?v=1",
      "assets/official/pdp/led-flood-20w-es/6.jpg?v=1",
      "assets/official/pdp/led-flood-20w-es/7.jpg?v=1",
    ],
    pdpBannersIt: [
      "assets/official/pdp/led-flood-20w-it/1.jpg?v=1",
      "assets/official/pdp/led-flood-20w-it/2.jpg?v=1",
      "assets/official/pdp/led-flood-20w-it/3.jpg?v=1",
      "assets/official/pdp/led-flood-20w-it/4.jpg?v=1",
      "assets/official/pdp/led-flood-20w-it/5.jpg?v=1",
      "assets/official/pdp/led-flood-20w-it/6.jpg?v=1",
      "assets/official/pdp/led-flood-20w-it/7.jpg?v=1",
    ],
    specs: [
      { label: "額定功率 / 光通量", value: "20W · 2200 lm" },
      { label: "適用電壓 / 色溫", value: "AC 110V~240V · 白光 6000K / 黃光 3000K" },
      { label: "產品尺寸 / 發光角", value: "L110mm × W90mm × H30mm · 發光角度 120°" },
      { label: "防護等級", value: "IP66 戶外防水防塵 · 美國普瑞高亮燈珠" },
    ],
  },
  {
    id: "led-flood-30w",
    category: "led",
    rank: 7.52,
    subtitle: { zh: "30W 3300lm · 美國普瑞燈珠 IP66 戶外防水投光燈", en: "30W IP66 Waterproof LED Floodlight" },
    name: "30W 質感黑 IP66 LED 防水投光燈",
    imageDark: "assets/official/led-flood-std-30w-white.jpg?v=10",
    imageWhite: "assets/official/led-flood-std-30w-white.jpg?v=10",
    imageRog: "assets/official/led-flood-std-30w-white.jpg?v=10",
    gallery: ["assets/official/led-flood-std-30w-white.jpg?v=10", "assets/official/pdp/led-flood-std-30w/01.jpg?v=2"],
    highlights: ["30W 真實足瓦 3300lm · 美國普瑞 Bridgelux 燈珠", "IP66 專用一體式防水接頭 · AC 110V~240V 全電壓"],
    pdpBanners: [
      "assets/official/pdp/led-flood-std-30w/01.jpg?v=2",
      "assets/official/pdp/led-flood-std-30w/02.jpg?v=2",
      "assets/official/pdp/led-flood-std-30w/03.jpg?v=2",
      "assets/official/pdp/led-flood-std-30w/04.jpg?v=2",
      "assets/official/pdp/led-flood-std-30w/05.jpg?v=2",
      "assets/official/pdp/led-flood-std-30w/06.jpg?v=2",
      "assets/official/pdp/led-flood-std-30w/07.jpg?v=2",
    ],
    specs: [
      { label: "額定功率 / 光通量", value: "30W · 3300 lm" },
      { label: "適用電壓 / 色溫", value: "AC 110V~240V · 白光 6000K / 黃光 3000K" },
      { label: "產品尺寸 / 發光角", value: "L155mm × W114mm × H30mm · 發光角度 120°" },
      { label: "防護等級", value: "IP66 戶外防水防塵 · 美國普瑞高亮燈珠" },
    ],
  },
  {
    id: "led-flood-50w",
    category: "led",
    rank: 7.53,
    subtitle: { zh: "50W 5500lm · 美國普瑞燈珠 IP66 戶外防水投光燈", en: "50W IP66 Waterproof LED Floodlight" },
    name: "50W 質感黑 IP66 LED 防水投光燈",
    imageDark: "assets/official/led-flood-std-50w-white.jpg?v=10",
    imageWhite: "assets/official/led-flood-std-50w-white.jpg?v=10",
    imageRog: "assets/official/led-flood-std-50w-white.jpg?v=10",
    gallery: ["assets/official/led-flood-std-50w-white.jpg?v=10", "assets/official/pdp/led-flood-std-50w/01.jpg?v=2"],
    highlights: ["50W 真實足瓦 5500lm · 美國普瑞 Bridgelux 燈珠", "IP66 專用一體式防水接頭 · AC 110V~240V 全電壓"],
    pdpBanners: [
      "assets/official/pdp/led-flood-std-50w/01.jpg?v=2",
      "assets/official/pdp/led-flood-std-50w/02.jpg?v=2",
      "assets/official/pdp/led-flood-std-50w/03.jpg?v=2",
      "assets/official/pdp/led-flood-std-50w/04.jpg?v=2",
      "assets/official/pdp/led-flood-std-50w/05.jpg?v=2",
      "assets/official/pdp/led-flood-std-50w/06.jpg?v=2",
      "assets/official/pdp/led-flood-std-50w/07.jpg?v=2",
      "assets/official/pdp/led-flood-std-50w/08.jpg?v=2",
      "assets/official/pdp/led-flood-std-50w/09.jpg?v=2",
    ],
    pdpBannersEn: [
      "assets/official/pdp/led-flood-50w-en/1.jpg?v=1",
      "assets/official/pdp/led-flood-50w-en/2.jpg?v=1",
      "assets/official/pdp/led-flood-50w-en/3.jpg?v=1",
      "assets/official/pdp/led-flood-50w-en/4.jpg?v=1",
      "assets/official/pdp/led-flood-50w-en/5.jpg?v=1",
      "assets/official/pdp/led-flood-50w-en/6.jpg?v=1",
      "assets/official/pdp/led-flood-50w-en/7.jpg?v=1",
      "assets/official/pdp/led-flood-50w-en/8.jpg?v=1",
    ],
    pdpBannersJa: [
      "assets/official/pdp/led-flood-50w-ja/1.jpg?v=1",
      "assets/official/pdp/led-flood-50w-ja/2.jpg?v=1",
      "assets/official/pdp/led-flood-50w-ja/3.jpg?v=1",
      "assets/official/pdp/led-flood-50w-ja/4.jpg?v=1",
      "assets/official/pdp/led-flood-50w-ja/5.jpg?v=1",
      "assets/official/pdp/led-flood-50w-ja/6.jpg?v=1",
      "assets/official/pdp/led-flood-50w-ja/7.jpg?v=1",
      "assets/official/pdp/led-flood-50w-ja/8.jpg?v=1",
    ],
    pdpBannersDe: [
      "assets/official/pdp/led-flood-50w-de/1.jpg?v=1",
      "assets/official/pdp/led-flood-50w-de/2.jpg?v=1",
      "assets/official/pdp/led-flood-50w-de/3.jpg?v=1",
      "assets/official/pdp/led-flood-50w-de/4.jpg?v=1",
      "assets/official/pdp/led-flood-50w-de/5.jpg?v=1",
      "assets/official/pdp/led-flood-50w-de/6.jpg?v=1",
      "assets/official/pdp/led-flood-50w-de/7.jpg?v=1",
      "assets/official/pdp/led-flood-50w-de/8.jpg?v=1",
    ],
    pdpBannersFr: [
      "assets/official/pdp/led-flood-50w-fr/1.jpg?v=1",
      "assets/official/pdp/led-flood-50w-fr/2.jpg?v=1",
      "assets/official/pdp/led-flood-50w-fr/3.jpg?v=1",
      "assets/official/pdp/led-flood-50w-fr/4.jpg?v=1",
      "assets/official/pdp/led-flood-50w-fr/5.jpg?v=1",
      "assets/official/pdp/led-flood-50w-fr/6.jpg?v=1",
      "assets/official/pdp/led-flood-50w-fr/7.jpg?v=1",
      "assets/official/pdp/led-flood-50w-fr/8.jpg?v=1",
    ],
    pdpBannersEs: [
      "assets/official/pdp/led-flood-50w-es/1.jpg?v=1",
      "assets/official/pdp/led-flood-50w-es/2.jpg?v=1",
      "assets/official/pdp/led-flood-50w-es/3.jpg?v=1",
      "assets/official/pdp/led-flood-50w-es/4.jpg?v=1",
      "assets/official/pdp/led-flood-50w-es/5.jpg?v=1",
      "assets/official/pdp/led-flood-50w-es/6.jpg?v=1",
      "assets/official/pdp/led-flood-50w-es/7.jpg?v=1",
      "assets/official/pdp/led-flood-50w-es/8.jpg?v=1",
    ],
    pdpBannersIt: [
      "assets/official/pdp/led-flood-50w-it/1.jpg?v=1",
      "assets/official/pdp/led-flood-50w-it/2.jpg?v=1",
      "assets/official/pdp/led-flood-50w-it/3.jpg?v=1",
      "assets/official/pdp/led-flood-50w-it/4.jpg?v=1",
      "assets/official/pdp/led-flood-50w-it/5.jpg?v=1",
      "assets/official/pdp/led-flood-50w-it/6.jpg?v=1",
      "assets/official/pdp/led-flood-50w-it/7.jpg?v=1",
      "assets/official/pdp/led-flood-50w-it/8.jpg?v=1",
    ],
    specs: [
      { label: "額定功率 / 光通量", value: "50W · 5500 lm" },
      { label: "適用電壓 / 色溫", value: "AC 110V~240V · 白光 6000K / 黃光 3000K" },
      { label: "產品尺寸 / 發光角", value: "L200mm × W158mm × H30mm · 發光角度 120°" },
      { label: "防護等級", value: "IP66 戶外防水防塵 · 美國普瑞高亮燈珠" },
    ],
  },
  {
    id: "led-flood-100w",
    category: "led",
    rank: 7.54,
    subtitle: { zh: "100W 11000lm · 美國普瑞燈珠 IP66 戶外防水投光燈", en: "100W IP66 Waterproof LED Floodlight" },
    name: "100W 質感黑 IP66 LED 防水投光燈",
    imageDark: "assets/official/led-flood-std-100w-white.jpg?v=3",
    imageWhite: "assets/official/led-flood-std-100w-white.jpg?v=3",
    imageRog: "assets/official/led-flood-std-100w-white.jpg?v=3",
    gallery: ["assets/official/led-flood-std-100w-white.jpg?v=3", "assets/official/pdp/led-flood-std-100w/01.jpg?v=6"],
    highlights: ["100W 真實足瓦 11000lm · 雙晶高功率 + 獨家凸面反光罩", "IP66 專用公母防水接頭 · 鰭片高效散熱 · AC 110V~240V 全電壓"],
    pdpBanners: [
      "assets/official/pdp/led-flood-std-100w/01.jpg?v=6",
      "assets/official/pdp/led-flood-std-100w/02.jpg?v=5",
      "assets/official/pdp/led-flood-std-100w/03.jpg?v=5",
      "assets/official/pdp/led-flood-std-100w/04.jpg?v=5",
      "assets/official/pdp/led-flood-std-100w/05.jpg?v=5",
      "assets/official/pdp/led-flood-std-100w/06.jpg?v=5",
      "assets/official/pdp/led-flood-std-100w/07.jpg?v=5",
      "assets/official/pdp/led-flood-std-100w/08.jpg?v=5",
    ],
    pdpBannersEn: [
      "assets/official/pdp/led-flood-std-100w-en/01.jpg?v=2",
      "assets/official/pdp/led-flood-std-100w-en/02.jpg?v=1",
      "assets/official/pdp/led-flood-std-100w-en/03.jpg?v=1",
      "assets/official/pdp/led-flood-std-100w-en/04.jpg?v=1",
      "assets/official/pdp/led-flood-std-100w-en/05.jpg?v=1",
      "assets/official/pdp/led-flood-std-100w-en/06.jpg?v=1",
      "assets/official/pdp/led-flood-std-100w-en/07.jpg?v=1",
      "assets/official/pdp/led-flood-std-100w-en/08.jpg?v=1",
    ],
    pdpBannersJa: [
      "assets/official/pdp/led-flood-std-100w-ja/01.jpg?v=2",
      "assets/official/pdp/led-flood-std-100w-ja/02.jpg?v=1",
      "assets/official/pdp/led-flood-std-100w-ja/03.jpg?v=1",
      "assets/official/pdp/led-flood-std-100w-ja/04.jpg?v=1",
      "assets/official/pdp/led-flood-std-100w-ja/05.jpg?v=1",
      "assets/official/pdp/led-flood-std-100w-ja/06.jpg?v=1",
      "assets/official/pdp/led-flood-std-100w-ja/07.jpg?v=1",
      "assets/official/pdp/led-flood-std-100w-ja/08.jpg?v=1",
    ],
    pdpBannersDe: [
      "assets/official/pdp/led-flood-std-100w-de/01.jpg?v=2",
      "assets/official/pdp/led-flood-std-100w-de/02.jpg?v=1",
      "assets/official/pdp/led-flood-std-100w-de/03.jpg?v=1",
      "assets/official/pdp/led-flood-std-100w-de/04.jpg?v=1",
      "assets/official/pdp/led-flood-std-100w-de/05.jpg?v=1",
      "assets/official/pdp/led-flood-std-100w-de/06.jpg?v=1",
      "assets/official/pdp/led-flood-std-100w-de/07.jpg?v=1",
      "assets/official/pdp/led-flood-std-100w-en/08.jpg?v=2",
    ],
    pdpBannersFr: [
      "assets/official/pdp/led-flood-std-100w-fr/01.jpg?v=2",
      "assets/official/pdp/led-flood-std-100w-fr/02.jpg?v=1",
      "assets/official/pdp/led-flood-std-100w-fr/03.jpg?v=1",
      "assets/official/pdp/led-flood-std-100w-fr/04.jpg?v=1",
      "assets/official/pdp/led-flood-std-100w-fr/05.jpg?v=1",
      "assets/official/pdp/led-flood-std-100w-fr/06.jpg?v=1",
      "assets/official/pdp/led-flood-std-100w-fr/07.jpg?v=1",
      "assets/official/pdp/led-flood-std-100w-en/08.jpg?v=2",
    ],
    pdpBannersEs: [
      "assets/official/pdp/led-flood-std-100w-es/01.jpg?v=2",
      "assets/official/pdp/led-flood-std-100w-es/02.jpg?v=1",
      "assets/official/pdp/led-flood-std-100w-es/03.jpg?v=1",
      "assets/official/pdp/led-flood-std-100w-es/04.jpg?v=1",
      "assets/official/pdp/led-flood-std-100w-es/05.jpg?v=1",
      "assets/official/pdp/led-flood-std-100w-es/06.jpg?v=1",
      "assets/official/pdp/led-flood-std-100w-es/07.jpg?v=1",
      "assets/official/pdp/led-flood-std-100w-en/08.jpg?v=2",
    ],
    pdpBannersIt: [
      "assets/official/pdp/led-flood-std-100w-it/01.jpg?v=2",
      "assets/official/pdp/led-flood-std-100w-it/02.jpg?v=1",
      "assets/official/pdp/led-flood-std-100w-it/03.jpg?v=1",
      "assets/official/pdp/led-flood-std-100w-it/04.jpg?v=1",
      "assets/official/pdp/led-flood-std-100w-it/05.jpg?v=1",
      "assets/official/pdp/led-flood-std-100w-it/06.jpg?v=1",
      "assets/official/pdp/led-flood-std-100w-it/07.jpg?v=1",
      "assets/official/pdp/led-flood-std-100w-en/08.jpg?v=2",
    ],
    specs: [
      { label: "額定功率 / 光通量", value: "100W · 11000 lm" },
      { label: "適用電壓 / 色溫", value: "AC 110V~240V · 白光 6000K / 黃光 3000K" },
      { label: "產品尺寸 / 發光角", value: "L290mm × W260mm × H75mm · 發光角度 120°" },
      { label: "結構工藝", value: "獨家凸面反光罩 + IP66 公母接頭 + 防鏽螺絲固定夾 + 鰭片散熱" },
    ],
  },
  {
    id: "led-flood-150w",
    category: "led",
    rank: 7.55,
    subtitle: { zh: "150W 16500lm · 美國普瑞燈珠 IP66 戶外防水投光燈", en: "150W IP66 Waterproof LED Floodlight" },
    name: "150W 質感黑 IP66 LED 防水投光燈",
    imageDark: "assets/official/led-flood-std-150w-white.jpg?v=10",
    imageWhite: "assets/official/led-flood-std-150w-white.jpg?v=10",
    imageRog: "assets/official/led-flood-std-150w-white.jpg?v=10",
    gallery: [
      "assets/official/led-flood-std-150w-white.jpg?v=10",
      "assets/official/pdp/led-flood-std-150w/01.jpg?v=3",
      "assets/official/pdp/led-flood-std-150w/03.jpg?v=3",
      "assets/official/pdp/led-flood-std-150w/07.jpg?v=3",
    ],
    highlights: ["150W 真實足瓦 16500lm · 三晶大面積場域投射照明", "獨家凸面反光罩 + IP66 公母防水接頭 · AC 110V~240V 全電壓"],
    pdpBanners: [
      "assets/official/pdp/led-flood-std-150w/01.jpg?v=4",
      "assets/official/pdp/led-flood-std-150w/02.jpg?v=4",
      "assets/official/pdp/led-flood-std-150w/03.jpg?v=4",
      "assets/official/pdp/led-flood-std-150w/04.jpg?v=4",
      "assets/official/pdp/led-flood-std-150w/05.jpg?v=4",
      "assets/official/pdp/led-flood-std-150w/06.jpg?v=4",
      "assets/official/pdp/led-flood-std-150w/07.jpg?v=4",
      "assets/official/pdp/led-flood-std-150w/08.jpg?v=4",
    ],
    pdpBannersEn: [
      "assets/official/pdp/led-flood-std-150w-en/01.jpg?v=1",
      "assets/official/pdp/led-flood-std-150w-en/02.jpg?v=1",
      "assets/official/pdp/led-flood-std-150w-en/03.jpg?v=1",
      "assets/official/pdp/led-flood-std-150w-en/04.jpg?v=1",
      "assets/official/pdp/led-flood-std-150w-en/05.jpg?v=1",
      "assets/official/pdp/led-flood-std-150w-en/06.jpg?v=1",
      "assets/official/pdp/led-flood-std-150w-en/07.jpg?v=1",
      "assets/official/pdp/led-flood-std-150w-en/08.jpg?v=1",
    ],
    pdpBannersJa: [
      "assets/official/pdp/led-flood-std-150w-ja/01.jpg?v=1",
      "assets/official/pdp/led-flood-std-150w-ja/02.jpg?v=1",
      "assets/official/pdp/led-flood-std-150w-ja/03.jpg?v=1",
      "assets/official/pdp/led-flood-std-150w-ja/04.jpg?v=1",
      "assets/official/pdp/led-flood-std-150w-ja/05.jpg?v=1",
      "assets/official/pdp/led-flood-std-150w-ja/06.jpg?v=1",
      "assets/official/pdp/led-flood-std-150w-ja/07.jpg?v=1",
      "assets/official/pdp/led-flood-std-150w-ja/08.jpg?v=1",
    ],
    pdpBannersDe: [
      "assets/official/pdp/led-flood-std-150w-de/01.jpg?v=1",
      "assets/official/pdp/led-flood-std-150w-de/02.jpg?v=1",
      "assets/official/pdp/led-flood-std-150w-de/03.jpg?v=1",
      "assets/official/pdp/led-flood-std-150w-de/04.jpg?v=1",
      "assets/official/pdp/led-flood-std-150w-de/05.jpg?v=1",
      "assets/official/pdp/led-flood-std-150w-de/06.jpg?v=1",
      "assets/official/pdp/led-flood-std-150w-de/07.jpg?v=1",
      "assets/official/pdp/led-flood-std-100w-en/08.jpg?v=2",
    ],
    pdpBannersFr: [
      "assets/official/pdp/led-flood-std-150w-fr/01.jpg?v=1",
      "assets/official/pdp/led-flood-std-150w-fr/02.jpg?v=1",
      "assets/official/pdp/led-flood-std-150w-fr/03.jpg?v=1",
      "assets/official/pdp/led-flood-std-150w-fr/04.jpg?v=1",
      "assets/official/pdp/led-flood-std-150w-fr/05.jpg?v=1",
      "assets/official/pdp/led-flood-std-150w-fr/06.jpg?v=1",
      "assets/official/pdp/led-flood-std-150w-fr/07.jpg?v=1",
      "assets/official/pdp/led-flood-std-100w-en/08.jpg?v=2",
    ],
    pdpBannersEs: [
      "assets/official/pdp/led-flood-std-150w-es/01.jpg?v=1",
      "assets/official/pdp/led-flood-std-150w-es/02.jpg?v=1",
      "assets/official/pdp/led-flood-std-150w-es/03.jpg?v=1",
      "assets/official/pdp/led-flood-std-150w-es/04.jpg?v=1",
      "assets/official/pdp/led-flood-std-150w-es/05.jpg?v=1",
      "assets/official/pdp/led-flood-std-150w-es/06.jpg?v=1",
      "assets/official/pdp/led-flood-std-150w-es/07.jpg?v=1",
      "assets/official/pdp/led-flood-std-100w-en/08.jpg?v=2",
    ],
    pdpBannersIt: [
      "assets/official/pdp/led-flood-std-150w-it/01.jpg?v=1",
      "assets/official/pdp/led-flood-std-150w-it/02.jpg?v=1",
      "assets/official/pdp/led-flood-std-150w-it/03.jpg?v=1",
      "assets/official/pdp/led-flood-std-150w-it/04.jpg?v=1",
      "assets/official/pdp/led-flood-std-150w-it/05.jpg?v=1",
      "assets/official/pdp/led-flood-std-150w-it/06.jpg?v=1",
      "assets/official/pdp/led-flood-std-150w-it/07.jpg?v=1",
      "assets/official/pdp/led-flood-std-100w-en/08.jpg?v=2",
    ],
    specs: [
      { label: "額定功率 / 光通量", value: "150W · 16500 lm" },
      { label: "適用電壓 / 色溫", value: "AC 110V~240V · 白光 6000K / 黃光 3000K" },
      { label: "結構工藝", value: "獨家凸面反光罩 + IP66 公母接頭 + 防鏽螺絲固定夾 + 鰭片散熱" },
    ],
  },
  {
    id: "led-flood-200w",
    category: "led",
    rank: 7.56,
    subtitle: { zh: "200W 22000lm · 美國普瑞燈珠 IP66 戶外防水投光燈", en: "200W IP66 Waterproof LED Floodlight" },
    name: "200W 質感黑 IP66 LED 防水投光燈（旗艦白光）",
    imageDark: "assets/official/led-flood-std-200w-white.jpg?v=10",
    imageWhite: "assets/official/led-flood-std-200w-white.jpg?v=10",
    imageRog: "assets/official/led-flood-std-200w-white.jpg?v=10",
    gallery: ["assets/official/led-flood-std-200w-white.jpg?v=10", "assets/official/pdp/led-flood-std-200w/01.jpg?v=3"],
    highlights: ["200W 四晶頂級 22000lm · 球場／廣場／大型工程首選", "獨家凸面反光罩 + IP66 公母防水接頭 · AC 110V~240V 全電壓"],
    pdpBanners: [
      "assets/official/pdp/led-flood-std-200w/01.jpg?v=3",
      "assets/official/pdp/led-flood-std-200w/02.jpg?v=3",
      "assets/official/pdp/led-flood-std-200w/03.jpg?v=3",
      "assets/official/pdp/led-flood-std-200w/04.jpg?v=3",
      "assets/official/pdp/led-flood-std-200w/05.jpg?v=3",
      "assets/official/pdp/led-flood-std-200w/06.jpg?v=3",
      "assets/official/pdp/led-flood-std-200w/07.jpg?v=3",
      "assets/official/pdp/led-flood-std-200w/08.jpg?v=3",
    ],
    specs: [
      { label: "額定功率 / 光通量", value: "200W · 22000 lm" },
      { label: "適用電壓 / 色溫", value: "AC 110V~240V · 白光 6000K（旗艦白光限定）" },
      { label: "結構工藝", value: "獨家凸面反光罩 + IP66 公母接頭 + 防鏽螺絲固定夾 + 鰭片散熱" },
    ],
  },
  {
    id: "led-commercial",
    category: "led",
    rank: 8,
    subtitle: { zh: "18W 原色光系列 · 全鋁鰭 COOLTECH® 散熱 · BSMI R51384", en: "18W All-Aluminum Fin Thermal LED Bulb" },
    name: "全鋁鰭散熱 LED 燈泡（18W）",
    imageDark: "assets/composites/led-bulb-desk.jpg?v=67",
    imageWhite: "assets/official/led-bulb-18w-white.jpg?v=2",
    imageRog: "assets/composites/rog-led-bulb.jpg?v=67",
    gallery: [
      "assets/composites/led-bulb-desk.jpg?v=67",
      "assets/official/led-bulb-18w-white.jpg?v=2",
      "assets/official/pdp/led-bulb/1.jpg?v=35",
      "assets/official/pdp/led-bulb/3.jpg?v=35",
      "assets/official/pdp/led-bulb/11.jpg?v=35",
    ],
    highlights: [
      "18W 發揮相當於 21W LED 燈泡亮度 · 110 lm/W 高光效（白光 1980lm / 自然光 1900lm / 黃光 1880lm）",
      "領先業界全鋁製本體搭配獨有 COOLTECH® 散熱鰭片 · 告別高溫光衰、壽命達 15,000 小時（1875 天）",
      "原色光系列 CRI > 80Ra 高演色性 · 300° 廣角發光 · 白光 6000K / 自然光 4000K / 黃光 3000K 三色可選",
      "適用 110V~240V 全電壓 · IP50 防護 · 台灣 BSMI 安全認證 R51384",
    ],
    pdpBanners: [
      "assets/official/pdp/led-bulb-momo/1.jpg?v=1",
      "assets/official/pdp/led-bulb-momo/2.jpg?v=1",
      "assets/official/pdp/led-bulb-momo/3.jpg?v=1",
      "assets/official/pdp/led-bulb-momo/4.jpg?v=1",
      "assets/official/pdp/led-bulb-momo/5.jpg?v=1",
      "assets/official/pdp/led-bulb-momo/6.jpg?v=1",
      "assets/official/pdp/led-bulb-momo/7.jpg?v=1",
      "assets/official/pdp/led-bulb-momo/8.jpg?v=1",
      "assets/official/pdp/led-bulb-momo/9.jpg?v=1",
      "assets/official/pdp/led-bulb-momo/10.jpg?v=1",
      "assets/official/pdp/led-bulb-momo/11.jpg?v=1",
      "assets/official/pdp/led-bulb-momo/12.jpg?v=1",
      "assets/official/pdp/led-bulb-momo/13.jpg?v=3",
    ],
    pdpBannersEn: [
      "assets/official/pdp/led-bulb-18w-en/hero.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-en/cooltech.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-en/aluminum.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-en/saving.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-en/ambience.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-en/color.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-en/cri.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-en/lifespan.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-en/calc.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-en/warranty.jpg?v=1",
    ],
    pdpBannersJa: [
      "assets/official/pdp/led-bulb-18w-ja/hero.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-ja/cooltech.jpg?v=2",
      "assets/official/pdp/led-bulb-18w-ja/aluminum.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-ja/saving.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-ja/ambience.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-ja/color.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-ja/cri.jpg?v=2",
      "assets/official/pdp/led-bulb-18w-ja/lifespan.jpg?v=2",
      "assets/official/pdp/led-bulb-18w-ja/saving_bill.jpg?v=2",
      "assets/official/pdp/led-bulb-18w-ja/calc.jpg?v=2",
      "assets/official/pdp/led-bulb-18w-ja/spec.jpg?v=2",
      "assets/official/pdp/led-bulb-18w-ja/warranty.jpg?v=1",
    ],
    pdpBannersDe: [
      "assets/official/pdp/led-bulb-18w-de/hero.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-de/cooltech.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-de/aluminum.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-de/saving.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-de/ambience.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-de/color.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-de/cri.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-de/lifespan.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-de/saving_bill.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-de/calc.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-de/spec.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-de/warranty.jpg?v=1",
    ],
    pdpBannersFr: [
      "assets/official/pdp/led-bulb-18w-fr/hero.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-fr/cooltech.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-fr/aluminum.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-fr/saving.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-fr/ambience.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-fr/color.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-fr/cri.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-fr/lifespan.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-fr/saving_bill.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-fr/calc.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-fr/spec.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-en/warranty.jpg?v=1",
    ],
    pdpBannersEs: [
      "assets/official/pdp/led-bulb-18w-es/hero.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-es/cooltech.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-es/aluminum.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-es/saving.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-es/ambience.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-es/color.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-es/cri.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-es/lifespan.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-es/saving_bill.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-es/calc.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-es/spec.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-es/warranty.jpg?v=1",
    ],
    pdpBannersIt: [
      "assets/official/pdp/led-bulb-18w-it/hero.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-it/cooltech.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-it/aluminum.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-it/saving.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-it/ambience.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-it/color.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-it/cri.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-it/lifespan.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-it/saving_bill.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-it/calc.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-it/spec.jpg?v=1",
      "assets/official/pdp/led-bulb-18w-en/warranty.jpg?v=1",
    ],
    specs: [
      { label: "額定功率", value: "18W（獨特電子技術發揮相當於 21W LED 燈泡亮度）" },
      { label: "適用電壓", value: "AC 110V ~ 240V 全電壓" },
      { label: "產品尺寸", value: "H120mm × Ø80mm" },
      { label: "防水等級 / 發光角", value: "IP50 · 300° 超廣角發光" },
      { label: "光通量（流明）", value: "白光 1980lm / 自然光 1900lm / 黃光 1880lm（110 lm/W）" },
      { label: "色溫 / 演色性", value: "白光 6000K / 自然光 4000K / 黃光 3000K · CRI > 80Ra" },
      { label: "散熱與壽命", value: "一體式全鋁鰭散熱本體（COOLTECH®）· 壽命 15,000 小時（1875 天）" },
      { label: "安全認證", value: "台灣 BSMI 安全認證 R51384 · CE / RoHS" },
    ],
  },
  {
    id: "led-bulb-5w",
    category: "led",
    rank: 8.05,
    subtitle: { zh: "5W 超廣角全電壓 E27 LED 燈泡 · 白光 6000K / 黃光 3000K", en: "5W Wide-Angle E27 LED Bulb" },
    name: "5W 超廣角全電壓 E27 LED 燈泡",
    imageDark: "assets/official/led-bulb-5w-white.jpg?v=2",
    imageWhite: "assets/official/led-bulb-5w-white.jpg?v=2",
    imageRog: "assets/official/led-bulb-5w-white.jpg?v=2",
    gallery: [
      "assets/official/led-bulb-5w-white.jpg?v=2",
      "assets/official/led-bulb-5w.jpg?v=3",
      "assets/official/pdp/led-bulb-5w/2.jpg?v=1",
      "assets/official/pdp/led-bulb-5w/3.jpg?v=1",
      "assets/official/pdp/led-bulb-5w/4.jpg?v=1",
    ],
    highlights: [
      "5W 高光效超廣角均勻發光 · 白光 6000K / 黃光 3000K 雙色可選",
      "AC 100V–240V 全電壓 E27 標準燈頭 · 節能省電長壽命",
      "支援 2入 / 4入 / 6入 / 12入超值組合 · 台灣原廠保固",
    ],
    pdpBanners: [
      "assets/official/pdp/led-bulb-5w/1.jpg?v=1",
      "assets/official/pdp/led-bulb-5w/2.jpg?v=1",
      "assets/official/pdp/led-bulb-5w/3.jpg?v=1",
      "assets/official/pdp/led-bulb-5w/4.jpg?v=1",
      "assets/official/pdp/led-bulb-5w/5.jpg?v=1",
      "assets/official/pdp/led-bulb-5w/6.jpg?v=1",
      "assets/official/pdp/led-bulb-5w/7.jpg?v=1",
      "assets/official/pdp/led-bulb-5w/8.jpg?v=1",
    ],
    specs: [
      { label: "額定功率 / 燈頭", value: "5W · E27 標準螺口" },
      { label: "可選色溫", value: "白光 6000K / 黃光 3000K" },
      { label: "適用電壓", value: "AC 100–240V 全電壓通用" },
    ],
  },
  {
    id: "led-bulb-10w",
    category: "led",
    rank: 8.1,
    subtitle: { zh: "10W 270° 超廣角全電壓 E27 LED 球泡燈 · 白光 / 黃光 / 自然光", en: "10W 270° Wide-Angle E27 LED Bulb" },
    name: "10W 270° 超廣角全電壓 LED 球泡燈",
    imageDark: "assets/official/led-bulb-10w13w-white.jpg?v=5",
    imageWhite: "assets/official/led-bulb-10w13w-white.jpg?v=5",
    imageRog: "assets/official/led-bulb-10w13w-white.jpg?v=5",
    gallery: [
      "assets/official/led-bulb-10w13w-white.jpg?v=5",
      "assets/official/led-bulb-10w.jpg?v=4",
      "assets/official/pdp/led-bulb-10w/2.jpg?v=1",
      "assets/official/pdp/led-bulb-10w/3.jpg?v=1",
      "assets/official/pdp/led-bulb-10w/4.jpg?v=1",
    ],
    highlights: [
      "10W 高光效 270° 超廣角均勻發光 · 白光 6000K / 黃光 3000K / 自然光 4000K 三色可選",
      "AC 100V–240V 全電壓 E27 標準燈頭 · 無可視頻閃護眼節能",
      "通過台灣 BSMI 安全認證 R51384 · 居家與商空大批換裝首選",
    ],
    pdpBanners: [
      "assets/official/pdp/led-bulb-10w/1.jpg?v=2",
      "assets/official/pdp/led-bulb-10w/2.jpg?v=1",
      "assets/official/pdp/led-bulb-10w/3.jpg?v=1",
      "assets/official/pdp/led-bulb-10w/4.jpg?v=1",
      "assets/official/pdp/led-bulb-10w/5.jpg?v=1",
      "assets/official/pdp/led-bulb-10w/6.jpg?v=1",
      "assets/official/pdp/led-bulb-10w/7.jpg?v=1",
      "assets/official/pdp/led-bulb-10w/8.jpg?v=1",
      "assets/official/pdp/led-bulb-10w/9.jpg?v=1",
      "assets/official/pdp/led-bulb-10w/10.jpg?v=1",
      "assets/official/pdp/led-bulb-10w/11.jpg?v=1",
      "assets/official/pdp/led-bulb-10w/12.jpg?v=1",
    ],
    specs: [
      { label: "額定功率 / 燈頭", value: "10W · E27 標準螺口" },
      { label: "發光角度 / 電壓", value: "270° 超廣角 · AC 100–240V 全電壓" },
      { label: "可選色溫 / 認證", value: "白光 6000K / 黃光 3000K / 自然光 4000K · BSMI R51384" },
    ],
  },
  {
    id: "led-bulb-13w",
    category: "led",
    rank: 8.2,
    subtitle: { zh: "13W 270° 超廣角全電壓 E27 LED 球泡燈 · 白光 / 黃光 / 自然光", en: "13W 270° Wide-Angle E27 LED Bulb" },
    name: "13W 270° 超廣角全電壓 LED 球泡燈",
    imageDark: "assets/official/led-bulb-10w13w-white.jpg?v=5",
    imageWhite: "assets/official/led-bulb-10w13w-white.jpg?v=5",
    imageRog: "assets/official/led-bulb-10w13w-white.jpg?v=5",
    gallery: [
      "assets/official/led-bulb-10w13w-white.jpg?v=5",
      "assets/official/led-bulb-13w.jpg?v=3",
      "assets/official/pdp/led-bulb-13w/2.jpg?v=1",
      "assets/official/pdp/led-bulb-13w/3.jpg?v=1",
      "assets/official/pdp/led-bulb-13w/4.jpg?v=1",
    ],
    highlights: [
      "13W 高亮主力暢銷款 · 270° 超廣角均勻發光 · 白光 / 黃光 / 自然光三色齊全",
      "AC 100V–240V 全電壓 E27 標準燈頭 · 無可視頻閃護眼節能",
      "通過台灣 BSMI 安全認證 R51384 · 支援 6入 / 10入 / 12入 / 20入優惠箱裝",
    ],
    pdpBanners: [
      "assets/official/pdp/led-bulb-13w/1.jpg?v=2",
      "assets/official/pdp/led-bulb-13w/2.jpg?v=1",
      "assets/official/pdp/led-bulb-13w/3.jpg?v=1",
      "assets/official/pdp/led-bulb-13w/4.jpg?v=1",
      "assets/official/pdp/led-bulb-13w/5.jpg?v=1",
      "assets/official/pdp/led-bulb-13w/6.jpg?v=1",
      "assets/official/pdp/led-bulb-13w/7.jpg?v=1",
      "assets/official/pdp/led-bulb-13w/8.jpg?v=1",
      "assets/official/pdp/led-bulb-13w/9.jpg?v=1",
      "assets/official/pdp/led-bulb-13w/10.jpg?v=1",
      "assets/official/pdp/led-bulb-13w/11.jpg?v=1",
      "assets/official/pdp/led-bulb-13w/12.jpg?v=1",
    ],
    specs: [
      { label: "額定功率 / 燈頭", value: "13W · E27 標準螺口" },
      { label: "發光角度 / 電壓", value: "270° 超廣角 · AC 100–240V 全電壓" },
      { label: "可選色溫 / 認證", value: "白光 6000K / 黃光 3000K / 自然光 4000K · BSMI R51384" },
    ],
  },
  {
    id: "led-track",
    category: "led",
    rank: 9.015,
    subtitle: { zh: "9W 質感黑原色光 LED 軌道燈 · 適合 1–2 米商空重點照明", en: "9W Commercial LED Track Spotlight" },
    name: "9W 質感黑原色光 LED 軌道燈",
    imageDark: "assets/official/led-track-9w-white.jpg?v=5",
    imageWhite: "assets/official/led-track-9w-white.jpg?v=5",
    imageRog: "assets/official/led-track-9w-white.jpg?v=5",
    gallery: [
      "assets/official/led-track-9w-white.jpg?v=5",
      "assets/official/led-track-9w-cool.jpg?v=1",
      "assets/official/led-track-9w-warm.jpg?v=1",
      "assets/official/led-track-9w.jpg?v=1",
    ],
    highlights: ["9W 光鋐 38mm 全鋁高效散熱 · 1–2 米商空主力照明", "原色光無頻閃護眼 · 180° 可調射角精準打光", "提供白光 6000K / 黃光 3000K 雙色選擇"],
    pdpBanners: [
      "assets/official/led-track-9w.jpg?v=1",
      "assets/official/pdp/led-track/2.jpg?v=1",
      "assets/official/pdp/led-track/3.jpg?v=1",
      "assets/official/pdp/led-track/4.jpg?v=1",
      "assets/official/pdp/led-track/5.jpg?v=1",
      "assets/official/pdp/led-track/6.jpg?v=1",
      "assets/official/pdp/led-track/7.jpg?v=1",
      "assets/official/pdp/led-track/9.jpg?v=1",
      "assets/official/pdp/led-track/10.jpg?v=3",
    ],
    pdpBannersEn: [
      "assets/official/pdp/led-track-9w-en/01.jpg?v=1",
      "assets/official/pdp/led-track-5w-en/07.jpg?v=1",
      "assets/official/pdp/led-track-5w-en/06.jpg?v=1",
      "assets/official/pdp/led-track-5w-en/02.jpg?v=1",
      "assets/official/pdp/led-track-5w-en/04.jpg?v=1",
      "assets/official/pdp/led-track-5w-en/05.jpg?v=1",
      "assets/official/pdp/led-track-5w-en/03.jpg?v=1",
      "assets/official/pdp/led-track-9w-en/08.jpg?v=1",
      "assets/official/pdp/led-track-5w-en/09.jpg?v=1",
    ],
    pdpBannersJa: [
      "assets/official/pdp/led-track-9w-ja/01.jpg?v=1",
      "assets/official/pdp/led-track-5w-ja/07.jpg?v=1",
      "assets/official/pdp/led-track-5w-ja/06.jpg?v=1",
      "assets/official/pdp/led-track-5w-ja/02.jpg?v=1",
      "assets/official/pdp/led-track-5w-ja/04.jpg?v=1",
      "assets/official/pdp/led-track-5w-ja/05.jpg?v=1",
      "assets/official/pdp/led-track-5w-ja/03.jpg?v=1",
      "assets/official/pdp/led-track-9w-ja/08.jpg?v=1",
      "assets/official/pdp/led-track-5w-ja/09.jpg?v=1",
    ],
    pdpBannersDe: [
      "assets/official/pdp/led-track-9w-de/01.jpg?v=1",
      "assets/official/pdp/led-track-5w-de/07.jpg?v=1",
      "assets/official/pdp/led-track-5w-de/06.jpg?v=1",
      "assets/official/pdp/led-track-5w-de/02.jpg?v=1",
      "assets/official/pdp/led-track-5w-de/04.jpg?v=1",
      "assets/official/pdp/led-track-5w-de/05.jpg?v=1",
      "assets/official/pdp/led-track-5w-de/03.jpg?v=1",
      "assets/official/pdp/led-track-9w-de/08.jpg?v=1",
      "assets/official/pdp/led-track-5w-de/09.jpg?v=1",
    ],
    pdpBannersFr: [
      "assets/official/pdp/led-track-9w-fr/01.jpg?v=1",
      "assets/official/pdp/led-track-5w-fr/07.jpg?v=1",
      "assets/official/pdp/led-track-5w-fr/06.jpg?v=1",
      "assets/official/pdp/led-track-5w-fr/02.jpg?v=1",
      "assets/official/pdp/led-track-5w-fr/04.jpg?v=1",
      "assets/official/pdp/led-track-5w-fr/05.jpg?v=1",
      "assets/official/pdp/led-track-5w-fr/03.jpg?v=1",
      "assets/official/pdp/led-track-9w-fr/08.jpg?v=1",
      "assets/official/pdp/led-track-5w-fr/09.jpg?v=1",
    ],
    pdpBannersEs: [
      "assets/official/pdp/led-track-9w-es/01.jpg?v=1",
      "assets/official/pdp/led-track-5w-es/07.jpg?v=1",
      "assets/official/pdp/led-track-5w-es/06.jpg?v=1",
      "assets/official/pdp/led-track-5w-es/02.jpg?v=1",
      "assets/official/pdp/led-track-5w-es/04.jpg?v=1",
      "assets/official/pdp/led-track-5w-es/05.jpg?v=1",
      "assets/official/pdp/led-track-5w-es/03.jpg?v=1",
      "assets/official/pdp/led-track-9w-es/08.jpg?v=1",
      "assets/official/pdp/led-track-5w-es/09.jpg?v=1",
    ],
    pdpBannersIt: [
      "assets/official/pdp/led-track-9w-it/01.jpg?v=1",
      "assets/official/pdp/led-track-5w-it/07.jpg?v=1",
      "assets/official/pdp/led-track-5w-it/06.jpg?v=1",
      "assets/official/pdp/led-track-5w-it/02.jpg?v=1",
      "assets/official/pdp/led-track-5w-it/04.jpg?v=1",
      "assets/official/pdp/led-track-5w-it/05.jpg?v=1",
      "assets/official/pdp/led-track-5w-it/03.jpg?v=1",
      "assets/official/pdp/led-track-9w-it/08.jpg?v=1",
      "assets/official/pdp/led-track-5w-it/09.jpg?v=1",
    ],
    specs: [
      { label: "額定功率", value: "9W（建議投射距離 1–2 米）" },
      { label: "可選色溫", value: "白光 6000K / 黃光 3000K" },
      { label: "散熱與射角", value: "全鋁散熱燈杯 · 180° 可調射角 · 原色光無頻閃" },
    ],
  },
  {
    id: "led-track-5w",
    category: "led",
    rank: 9.01,
    subtitle: { zh: "5W 質感黑原色光 LED 軌道燈 · 適合 0.5–1 米近距重點打光", en: "5W Commercial LED Track Spotlight" },
    name: "5W 質感黑原色光 LED 軌道燈",
    imageDark: "assets/official/led-track-5w-white.jpg?v=6",
    imageWhite: "assets/official/led-track-5w-white.jpg?v=6",
    imageRog: "assets/official/led-track-5w-white.jpg?v=6",
    gallery: ["assets/official/led-track-5w-white.jpg?v=6", "assets/official/led-track-5w.jpg?v=4"],
    highlights: ["5W 光鋐 38mm 精巧燈體 · 0.5–1 米櫥窗／展示櫃重點照明", "180° 可調射角 · 白光 6000K / 黃光 3000K"],
    pdpBanners: [
      "assets/official/led-track-5w.jpg?v=4",
      "assets/official/pdp/led-track/2.jpg?v=1",
      "assets/official/pdp/led-track/3.jpg?v=1",
      "assets/official/pdp/led-track/4.jpg?v=1",
      "assets/official/pdp/led-track/5.jpg?v=1",
      "assets/official/pdp/led-track/6.jpg?v=1",
      "assets/official/pdp/led-track/7.jpg?v=1",
      "assets/official/pdp/led-track/9.jpg?v=1",
      "assets/official/pdp/led-track/10.jpg?v=3",
    ],
    pdpBannersEn: [
      "assets/official/pdp/led-track-5w-en/01.jpg",
      "assets/official/pdp/led-track-5w-en/07.jpg",
      "assets/official/pdp/led-track-5w-en/06.jpg",
      "assets/official/pdp/led-track-5w-en/02.jpg",
      "assets/official/pdp/led-track-5w-en/04.jpg",
      "assets/official/pdp/led-track-5w-en/05.jpg",
      "assets/official/pdp/led-track-5w-en/03.jpg",
      "assets/official/pdp/led-track-5w-en/08.jpg",
      "assets/official/pdp/led-track-5w-en/09.jpg",
    ],
    pdpBannersJa: [
      "assets/official/pdp/led-track-5w-ja/01.jpg",
      "assets/official/pdp/led-track-5w-ja/07.jpg",
      "assets/official/pdp/led-track-5w-ja/06.jpg",
      "assets/official/pdp/led-track-5w-ja/02.jpg",
      "assets/official/pdp/led-track-5w-ja/04.jpg",
      "assets/official/pdp/led-track-5w-ja/05.jpg",
      "assets/official/pdp/led-track-5w-ja/03.jpg",
      "assets/official/pdp/led-track-5w-ja/08.jpg",
      "assets/official/pdp/led-track-5w-ja/09.jpg",
    ],
    pdpBannersDe: [
      "assets/official/pdp/led-track-5w-de/01.jpg",
      "assets/official/pdp/led-track-5w-de/07.jpg",
      "assets/official/pdp/led-track-5w-de/06.jpg",
      "assets/official/pdp/led-track-5w-de/02.jpg",
      "assets/official/pdp/led-track-5w-de/04.jpg",
      "assets/official/pdp/led-track-5w-de/05.jpg",
      "assets/official/pdp/led-track-5w-de/03.jpg",
      "assets/official/pdp/led-track-5w-de/08.jpg",
      "assets/official/pdp/led-track-5w-de/09.jpg",
    ],
    pdpBannersFr: [
      "assets/official/pdp/led-track-5w-fr/01.jpg",
      "assets/official/pdp/led-track-5w-fr/07.jpg",
      "assets/official/pdp/led-track-5w-fr/06.jpg",
      "assets/official/pdp/led-track-5w-fr/02.jpg",
      "assets/official/pdp/led-track-5w-fr/04.jpg",
      "assets/official/pdp/led-track-5w-fr/05.jpg",
      "assets/official/pdp/led-track-5w-fr/03.jpg",
      "assets/official/pdp/led-track-5w-fr/08.jpg",
      "assets/official/pdp/led-track-5w-fr/09.jpg",
    ],
    pdpBannersEs: [
      "assets/official/pdp/led-track-5w-es/01.jpg",
      "assets/official/pdp/led-track-5w-es/07.jpg",
      "assets/official/pdp/led-track-5w-es/06.jpg",
      "assets/official/pdp/led-track-5w-es/02.jpg",
      "assets/official/pdp/led-track-5w-es/04.jpg",
      "assets/official/pdp/led-track-5w-es/05.jpg",
      "assets/official/pdp/led-track-5w-es/03.jpg",
      "assets/official/pdp/led-track-5w-es/08.jpg",
      "assets/official/pdp/led-track-5w-es/09.jpg",
    ],
    pdpBannersIt: [
      "assets/official/pdp/led-track-5w-it/01.jpg",
      "assets/official/pdp/led-track-5w-it/07.jpg",
      "assets/official/pdp/led-track-5w-it/06.jpg",
      "assets/official/pdp/led-track-5w-it/02.jpg",
      "assets/official/pdp/led-track-5w-it/04.jpg",
      "assets/official/pdp/led-track-5w-it/05.jpg",
      "assets/official/pdp/led-track-5w-it/03.jpg",
      "assets/official/pdp/led-track-5w-it/08.jpg",
      "assets/official/pdp/led-track-5w-it/09.jpg",
    ],
    specs: [{ label: "額定功率", value: "5W（建議投射距離 0.5–1 米）" }, { label: "可選色溫", value: "白光 6000K / 黃光 3000K" }],
  },
  {
    id: "led-track-11w",
    category: "led",
    rank: 9.02,
    subtitle: { zh: "11W 9晶碗型全鋁散熱 LED 軌道燈 · 適合 2–3 米商空照明", en: "11W Commercial LED Track Spotlight" },
    name: "11W 9晶質感黑原色光 LED 軌道燈",
    imageDark: "assets/official/led-track-11w-white.jpg?v=6",
    imageWhite: "assets/official/led-track-11w-white.jpg?v=6",
    imageRog: "assets/official/led-track-11w-white.jpg?v=6",
    gallery: ["assets/official/led-track-11w-white.jpg?v=6", "assets/official/led-track-11w.jpg?v=1"],
    highlights: ["11W 9 晶碗型全鋁高效散熱 · 2–3 米商空首選", "180° 可調射角 · 白光 6000K / 黃光 3000K"],
    pdpBanners: [
      "assets/official/led-track-11w.jpg?v=1",
      "assets/official/pdp/led-track/2.jpg?v=1",
      "assets/official/pdp/led-track/3.jpg?v=1",
      "assets/official/pdp/led-track/4.jpg?v=1",
      "assets/official/pdp/led-track/5.jpg?v=1",
      "assets/official/pdp/led-track/6.jpg?v=1",
      "assets/official/pdp/led-track/7.jpg?v=1",
      "assets/official/pdp/led-track/9.jpg?v=1",
      "assets/official/pdp/led-track/10.jpg?v=3",
    ],
    pdpBannersEn: [
      "assets/official/pdp/led-track-11w-en/01.jpg?v=1",
      "assets/official/pdp/led-track-5w-en/07.jpg?v=1",
      "assets/official/pdp/led-track-5w-en/06.jpg?v=1",
      "assets/official/pdp/led-track-5w-en/02.jpg?v=1",
      "assets/official/pdp/led-track-5w-en/04.jpg?v=1",
      "assets/official/pdp/led-track-5w-en/05.jpg?v=1",
      "assets/official/pdp/led-track-5w-en/03.jpg?v=1",
      "assets/official/pdp/led-track-11w-en/08.jpg?v=1",
      "assets/official/pdp/led-track-5w-en/09.jpg?v=1",
    ],
    pdpBannersJa: [
      "assets/official/pdp/led-track-11w-ja/01.jpg?v=1",
      "assets/official/pdp/led-track-5w-ja/07.jpg?v=1",
      "assets/official/pdp/led-track-5w-ja/06.jpg?v=1",
      "assets/official/pdp/led-track-5w-ja/02.jpg?v=1",
      "assets/official/pdp/led-track-5w-ja/04.jpg?v=1",
      "assets/official/pdp/led-track-5w-ja/05.jpg?v=1",
      "assets/official/pdp/led-track-5w-ja/03.jpg?v=1",
      "assets/official/pdp/led-track-11w-ja/08.jpg?v=1",
      "assets/official/pdp/led-track-5w-ja/09.jpg?v=1",
    ],
    pdpBannersDe: [
      "assets/official/pdp/led-track-11w-de/01.jpg?v=1",
      "assets/official/pdp/led-track-5w-de/07.jpg?v=1",
      "assets/official/pdp/led-track-5w-de/06.jpg?v=1",
      "assets/official/pdp/led-track-5w-de/02.jpg?v=1",
      "assets/official/pdp/led-track-5w-de/04.jpg?v=1",
      "assets/official/pdp/led-track-5w-de/05.jpg?v=1",
      "assets/official/pdp/led-track-5w-de/03.jpg?v=1",
      "assets/official/pdp/led-track-11w-de/08.jpg?v=1",
      "assets/official/pdp/led-track-5w-de/09.jpg?v=1",
    ],
    pdpBannersFr: [
      "assets/official/pdp/led-track-11w-fr/01.jpg?v=1",
      "assets/official/pdp/led-track-5w-fr/07.jpg?v=1",
      "assets/official/pdp/led-track-5w-fr/06.jpg?v=1",
      "assets/official/pdp/led-track-5w-fr/02.jpg?v=1",
      "assets/official/pdp/led-track-5w-fr/04.jpg?v=1",
      "assets/official/pdp/led-track-5w-fr/05.jpg?v=1",
      "assets/official/pdp/led-track-5w-fr/03.jpg?v=1",
      "assets/official/pdp/led-track-11w-fr/08.jpg?v=1",
      "assets/official/pdp/led-track-5w-fr/09.jpg?v=1",
    ],
    pdpBannersEs: [
      "assets/official/pdp/led-track-11w-es/01.jpg?v=1",
      "assets/official/pdp/led-track-5w-es/07.jpg?v=1",
      "assets/official/pdp/led-track-5w-es/06.jpg?v=1",
      "assets/official/pdp/led-track-5w-es/02.jpg?v=1",
      "assets/official/pdp/led-track-5w-es/04.jpg?v=1",
      "assets/official/pdp/led-track-5w-es/05.jpg?v=1",
      "assets/official/pdp/led-track-5w-es/03.jpg?v=1",
      "assets/official/pdp/led-track-11w-es/08.jpg?v=1",
      "assets/official/pdp/led-track-5w-es/09.jpg?v=1",
    ],
    pdpBannersIt: [
      "assets/official/pdp/led-track-11w-it/01.jpg?v=1",
      "assets/official/pdp/led-track-5w-it/07.jpg?v=1",
      "assets/official/pdp/led-track-5w-it/06.jpg?v=1",
      "assets/official/pdp/led-track-5w-it/02.jpg?v=1",
      "assets/official/pdp/led-track-5w-it/04.jpg?v=1",
      "assets/official/pdp/led-track-5w-it/05.jpg?v=1",
      "assets/official/pdp/led-track-5w-it/03.jpg?v=1",
      "assets/official/pdp/led-track-11w-it/08.jpg?v=1",
      "assets/official/pdp/led-track-5w-it/09.jpg?v=1",
    ],
    specs: [{ label: "額定功率", value: "11W 9晶（建議投射距離 2–3 米）" }, { label: "可選色溫", value: "白光 6000K / 黃光 3000K" }],
  },
  {
    id: "led-track-13w",
    category: "led",
    rank: 9.03,
    subtitle: { zh: "13W 12晶碗型全鋁散熱 LED 軌道燈 · 適合 3–4 米挑高商空", en: "13W Commercial LED Track Spotlight" },
    name: "13W 12晶質感黑原色光 LED 軌道燈",
    imageDark: "assets/official/led-track-13w-white.jpg?v=6",
    imageWhite: "assets/official/led-track-13w-white.jpg?v=6",
    imageRog: "assets/official/led-track-13w-white.jpg?v=6",
    gallery: ["assets/official/led-track-13w-white.jpg?v=6", "assets/official/led-track.jpg?v=2"],
    highlights: ["13W 12 晶高亮度碗型全鋁散熱 · 3–4 米挑高空間首選", "180° 可調射角 · 白光 6000K / 黃光 3000K"],
    pdpBanners: [
      "assets/official/led-track.jpg?v=2",
      "assets/official/pdp/led-track/2.jpg?v=1",
      "assets/official/pdp/led-track/3.jpg?v=1",
      "assets/official/pdp/led-track/4.jpg?v=1",
      "assets/official/pdp/led-track/5.jpg?v=1",
      "assets/official/pdp/led-track/6.jpg?v=1",
      "assets/official/pdp/led-track/7.jpg?v=1",
      "assets/official/pdp/led-track/8.jpg?v=1",
      "assets/official/pdp/led-track/9.jpg?v=1",
      "assets/official/pdp/led-track/10.jpg?v=3",
    ],
    pdpBannersEn: [
      "assets/official/pdp/led-track-13w-en/01.jpg?v=1",
      "assets/official/pdp/led-track-5w-en/07.jpg?v=1",
      "assets/official/pdp/led-track-5w-en/06.jpg?v=1",
      "assets/official/pdp/led-track-5w-en/02.jpg?v=1",
      "assets/official/pdp/led-track-5w-en/04.jpg?v=1",
      "assets/official/pdp/led-track-5w-en/05.jpg?v=1",
      "assets/official/pdp/led-track-5w-en/03.jpg?v=1",
      "assets/official/pdp/led-track-13w-en/08.jpg?v=1",
      "assets/official/pdp/led-track-5w-en/09.jpg?v=1",
    ],
    pdpBannersJa: [
      "assets/official/pdp/led-track-13w-ja/01.jpg?v=1",
      "assets/official/pdp/led-track-5w-ja/07.jpg?v=1",
      "assets/official/pdp/led-track-5w-ja/06.jpg?v=1",
      "assets/official/pdp/led-track-5w-ja/02.jpg?v=1",
      "assets/official/pdp/led-track-5w-ja/04.jpg?v=1",
      "assets/official/pdp/led-track-5w-ja/05.jpg?v=1",
      "assets/official/pdp/led-track-5w-ja/03.jpg?v=1",
      "assets/official/pdp/led-track-13w-ja/08.jpg?v=1",
      "assets/official/pdp/led-track-5w-ja/09.jpg?v=1",
    ],
    pdpBannersDe: [
      "assets/official/pdp/led-track-13w-de/01.jpg?v=1",
      "assets/official/pdp/led-track-5w-de/07.jpg?v=1",
      "assets/official/pdp/led-track-5w-de/06.jpg?v=1",
      "assets/official/pdp/led-track-5w-de/02.jpg?v=1",
      "assets/official/pdp/led-track-5w-de/04.jpg?v=1",
      "assets/official/pdp/led-track-5w-de/05.jpg?v=1",
      "assets/official/pdp/led-track-5w-de/03.jpg?v=1",
      "assets/official/pdp/led-track-13w-de/08.jpg?v=1",
      "assets/official/pdp/led-track-5w-de/09.jpg?v=1",
    ],
    pdpBannersFr: [
      "assets/official/pdp/led-track-13w-fr/01.jpg?v=1",
      "assets/official/pdp/led-track-5w-fr/07.jpg?v=1",
      "assets/official/pdp/led-track-5w-fr/06.jpg?v=1",
      "assets/official/pdp/led-track-5w-fr/02.jpg?v=1",
      "assets/official/pdp/led-track-5w-fr/04.jpg?v=1",
      "assets/official/pdp/led-track-5w-fr/05.jpg?v=1",
      "assets/official/pdp/led-track-5w-fr/03.jpg?v=1",
      "assets/official/pdp/led-track-13w-fr/08.jpg?v=1",
      "assets/official/pdp/led-track-5w-fr/09.jpg?v=1",
    ],
    pdpBannersEs: [
      "assets/official/pdp/led-track-13w-es/01.jpg?v=1",
      "assets/official/pdp/led-track-5w-es/07.jpg?v=1",
      "assets/official/pdp/led-track-5w-es/06.jpg?v=1",
      "assets/official/pdp/led-track-5w-es/02.jpg?v=1",
      "assets/official/pdp/led-track-5w-es/04.jpg?v=1",
      "assets/official/pdp/led-track-5w-es/05.jpg?v=1",
      "assets/official/pdp/led-track-5w-es/03.jpg?v=1",
      "assets/official/pdp/led-track-13w-es/08.jpg?v=1",
      "assets/official/pdp/led-track-5w-es/09.jpg?v=1",
    ],
    pdpBannersIt: [
      "assets/official/pdp/led-track-13w-it/01.jpg?v=1",
      "assets/official/pdp/led-track-5w-it/07.jpg?v=1",
      "assets/official/pdp/led-track-5w-it/06.jpg?v=1",
      "assets/official/pdp/led-track-5w-it/02.jpg?v=1",
      "assets/official/pdp/led-track-5w-it/04.jpg?v=1",
      "assets/official/pdp/led-track-5w-it/05.jpg?v=1",
      "assets/official/pdp/led-track-5w-it/03.jpg?v=1",
      "assets/official/pdp/led-track-13w-it/08.jpg?v=1",
      "assets/official/pdp/led-track-5w-it/09.jpg?v=1",
    ],
    specs: [{ label: "額定功率", value: "13W 12晶（建議投射距離 3–4 米）" }, { label: "可選色溫", value: "白光 6000K / 黃光 3000K" }],
  },
  {
    id: "led-panel",
    category: "led",
    rank: 10,
    subtitle: { zh: "42W 直下式 4800lm · 極薄 3cm · BSMI R51384", en: "42W Backlit 3cm LED Panel Light" },
    name: "42W 直下式 LED 平板燈（極薄 3cm）",
    imageDark: "assets/composites/led-panel-desk.jpg?v=18",
    imageWhite: "assets/composites/white/led-panel-desk.jpg?v=17",
    imageRog: "assets/composites/rog-led-panel.jpg?v=18",
    gallery: [
      "assets/composites/white/led-panel-desk.jpg?v=17",
      "assets/composites/led-panel-desk.jpg?v=18",
      "assets/official/pdp/led-panel/1.jpg",
      "assets/official/pdp/led-panel/3.jpg",
      "assets/official/pdp/led-panel/9.jpg",
    ],
    highlights: [
      "42W 直下式高透光微晶擴散板 · 4800lm（110lm/W 不含罩）· 白光限定 6000K",
      "極薄 3cm（600×600×30mm）一體式輕鋼架設計 · 散光 160° 均勻柔和不刺眼",
      "專屬外部隔離式驅動電源（R51384）· 散熱優良不回傳 · 無可視頻閃護眼",
      "全光譜顯色 Ra > 85 / CRI > 85 · 台灣 BSMI 安全認證 R51384 · AC 85–265V",
    ],
    pdpBanners: [
      "assets/official/led-panel.jpg?v=2",
      "assets/official/pdp/led-panel/momo-2.jpg?v=1",
      "assets/official/pdp/led-panel/momo-3.jpg?v=1",
      "assets/official/pdp/led-panel/momo-4.jpg?v=1",
      "assets/official/pdp/led-panel/momo-5.jpg?v=1",
      "assets/official/pdp/led-panel/momo-6.jpg?v=1",
      "assets/official/pdp/led-panel/momo-7.jpg?v=1",
      "assets/official/pdp/led-panel/momo-8.jpg?v=1",
      "assets/official/pdp/led-panel/momo-9.jpg?v=1",
      "assets/official/pdp/led-panel/momo-10.jpg?v=1",
      "assets/official/pdp/led-panel/momo-11.jpg?v=3",
    ],
    specs: [
      { label: "產品型號 / 功率", value: "42W 直下式 LED 平板燈（極薄 3cm 設計）" },
      { label: "產品尺寸 / 厚度", value: "600mm × 600mm × 30mm（極薄 3cm 輕鋼架標準）" },
      { label: "光通量 / 效能", value: "4800 lm 流明 · 110 lm/W（不含罩）" },
      { label: "色溫 / 顯色性", value: "白光限定 6000K · Ra > 85（CRI > 85）全光譜高顯色" },
      { label: "發光角度 / 擴散", value: "散光 160° · 高透光微晶擴散板 + 3030 高亮燈珠" },
      { label: "適用電壓 / 驅動", value: "AC 85~265V · 專屬外部隔離驅動電源 R51384（無可視頻閃）" },
      { label: "安全認證 / 場域", value: "台灣 BSMI R51384 · 辦公健康 / 會議照明 / 醫療 / 居家與無塵室" },
    ],
  },
  {
    id: "led-candle",
    category: "led",
    rank: 12,
    subtitle: { zh: "5W E14 廣角型拉尾 LED 蠟燭燈（黃光限定 3000K · 全電壓 >300°）", en: "5W E14 Wide-Angle LED Candle Bulb (3000K Warm)" },
    name: "5W E14 廣角型拉尾 LED 蠟燭燈",
    imageDark: "assets/official/led-candle-5w-white.jpg?v=3",
    imageWhite: "assets/official/led-candle-5w-white.jpg?v=3",
    imageRog: "assets/official/led-candle-5w-white.jpg?v=3",
    gallery: [
      "assets/official/led-candle-5w-white.jpg?v=3",
      "assets/official/pdp/led-candle/1.jpg?v=1",
    ],
    highlights: [
      "採用 2835 高亮度台灣燈珠，>300° 超廣角均勻出光",
      "E14 通用小螺口 · 黃光限定 3000K 溫馨氛圍",
      "AC 110V–240V 全電壓設計 · 金鋁精密散熱基座",
      "適用水晶吊燈、壁燈、飯店商空與居家氣氛照明 · 原廠 1 年保固",
    ],
    pdpBanners: [
      "assets/official/pdp/led-candle/1.jpg?v=1",
      "assets/official/pdp/led-candle/2.jpg?v=1",
      "assets/official/pdp/led-candle/3.jpg?v=1",
      "assets/official/pdp/led-candle/4.jpg?v=1",
      "assets/official/pdp/led-candle/5.jpg?v=1",
      "assets/official/pdp/led-candle/6.jpg?v=1",
      "assets/official/pdp/led-candle/7.jpg?v=1",
      "assets/official/pdp/led-candle/8.jpg?v=1",
      "assets/official/pdp/led-onestop-hd.jpg?v=3",
    ],
    pdpBannersEn: [
      "assets/official/pdp/led-candle-en/1.jpg?v=1",
      "assets/official/pdp/led-candle-en/2.jpg?v=1",
      "assets/official/pdp/led-candle-en/3.jpg?v=1",
      "assets/official/pdp/led-candle-en/4.jpg?v=1",
      "assets/official/pdp/led-candle-en/5.jpg?v=1",
      "assets/official/pdp/led-candle-en/6.jpg?v=1",
      "assets/official/pdp/led-candle-en/7.jpg?v=2",
    ],
    pdpBannersJa: [
      "assets/official/pdp/led-candle-ja/1.jpg?v=1",
      "assets/official/pdp/led-candle-ja/2.jpg?v=1",
      "assets/official/pdp/led-candle-ja/3.jpg?v=1",
      "assets/official/pdp/led-candle-ja/4.jpg?v=1",
      "assets/official/pdp/led-candle-ja/5.jpg?v=1",
      "assets/official/pdp/led-candle-ja/6.jpg?v=1",
      "assets/official/pdp/led-candle-ja/7.jpg?v=2",
    ],
    pdpBannersDe: [
      "assets/official/pdp/led-candle-de/1.jpg?v=1",
      "assets/official/pdp/led-candle-de/2.jpg?v=1",
      "assets/official/pdp/led-candle-de/3.jpg?v=1",
      "assets/official/pdp/led-candle-de/4.jpg?v=1",
      "assets/official/pdp/led-candle-de/5.jpg?v=1",
      "assets/official/pdp/led-candle-de/6.jpg?v=1",
      "assets/official/pdp/led-candle-de/7.jpg?v=2",
    ],
    pdpBannersFr: [
      "assets/official/pdp/led-candle-fr/1.jpg?v=1",
      "assets/official/pdp/led-candle-fr/2.jpg?v=1",
      "assets/official/pdp/led-candle-fr/3.jpg?v=1",
      "assets/official/pdp/led-candle-fr/4.jpg?v=1",
      "assets/official/pdp/led-candle-fr/5.jpg?v=1",
      "assets/official/pdp/led-candle-fr/6.jpg?v=1",
      "assets/official/pdp/led-candle-fr/7.jpg?v=2",
    ],
    pdpBannersEs: [
      "assets/official/pdp/led-candle-es/1.jpg?v=1",
      "assets/official/pdp/led-candle-es/2.jpg?v=1",
      "assets/official/pdp/led-candle-es/3.jpg?v=1",
      "assets/official/pdp/led-candle-es/4.jpg?v=1",
      "assets/official/pdp/led-candle-es/5.jpg?v=1",
      "assets/official/pdp/led-candle-es/6.jpg?v=1",
      "assets/official/pdp/led-candle-es/7.jpg?v=2",
    ],
    pdpBannersIt: [
      "assets/official/pdp/led-candle-it/1.jpg?v=1",
      "assets/official/pdp/led-candle-it/2.jpg?v=1",
      "assets/official/pdp/led-candle-it/3.jpg?v=1",
      "assets/official/pdp/led-candle-it/4.jpg?v=1",
      "assets/official/pdp/led-candle-it/5.jpg?v=1",
      "assets/official/pdp/led-candle-it/6.jpg?v=1",
      "assets/official/pdp/led-candle-it/7.jpg?v=2",
    ],
    specs: [
      { label: "額定功率 / 燈座", value: "5W / E14 拉尾蠟燭燈" },
      { label: "適用電壓", value: "AC 110V–240V 全電壓" },
      { label: "色溫 / 光通量", value: "黃光限定 3000K · 280lm" },
      { label: "發光角度 / 顯色", value: ">300° 超廣角 · 75Ra" },
      { label: "產品尺寸", value: "Ø33mm × 高 133mm" },
      { label: "原廠保固", value: "1 年貼心保固" },
    ],
  },
  {
    id: "led-downlight",
    category: "led",
    rank: 13,
    subtitle: { zh: "開孔 15cm · 15W 白邊無銀邊純鋁 LED 崁燈（1650流明 · 白/自然/黃光）", en: "15W 15cm White-Bezel Full-Aluminum LED Downlight" },
    name: "15W 純鋁無銀邊白框 LED 崁燈（開孔 15cm）",
    imageDark: "assets/official/led-downlight-15-white.jpg?v=1",
    imageWhite: "assets/official/led-downlight-15w-whitebg.jpg?v=9",
    imageRog: "assets/official/led-downlight-15-white.jpg?v=1",
    gallery: [
      "assets/official/led-downlight-15w-whitebg.jpg?v=9",
      "assets/official/led-downlight-15-white.jpg?v=1",
      "assets/official/pdp/led-downlight/2.jpg?v=1",
      "assets/official/pdp/led-downlight/3.jpg?v=1",
    ],
    highlights: ["15cm 開孔 15W 功耗展現 18W 亮度（1650lm 高光效）· 簡約白邊無銀邊純鋁散熱", "白光 6000K / 自然光 4000K / 黃光 3000K 三色可選", "一體壓鑄純鋁散熱體，長壽低光衰 · 無可視頻閃護眼驅動", "台灣 BSMI 安全認證 R51384 · AC 100–240V 全電壓"],
    pdpBanners: [
      "assets/official/pdp/led-downlight/1.jpg?v=1",
      "assets/official/pdp/led-downlight/2.jpg?v=1",
      "assets/official/pdp/led-downlight/3.jpg?v=1",
      "assets/official/pdp/led-downlight/4.jpg?v=1",
      "assets/official/pdp/led-downlight/5.jpg?v=1",
      "assets/official/pdp/led-downlight/6.jpg?v=1",
      "assets/official/pdp/led-downlight/7.jpg?v=1",
      "assets/official/pdp/led-downlight/8.jpg?v=1",
    ],
    specs: [
      { label: "開孔與功率", value: "15cm 開孔 · 15W（18W 亮度 · 1650lm · 白邊無銀邊）" },
      { label: "電壓與色溫", value: "AC 100–240V 全電壓 · 白光 6000K / 自然光 4000K / 黃光 3000K" },
      { label: "顯色性 / 認證", value: "CRI > 80Ra · 台灣 BSMI 安全認證 R51384" },
    ],
  },
  {
    id: "led-downlight-silver",
    category: "led",
    rank: 13.1,
    subtitle: { zh: "開孔 12cm (12W) / 15cm (15W) · 銀邊高質感全鋁 LED 崁燈（白/自然/黃光）", en: "Silver-Bezel Full-Aluminum LED Downlight (12cm 12W / 15cm 15W)" },
    name: "銀邊高質感全鋁 LED 崁燈（12cm 12W / 15cm 15W）",
    imageDark: "assets/official/led-downlight-15.jpg?v=3",
    imageWhite: "assets/official/led-downlight-silver-whitebg.jpg?v=9",
    imageRog: "assets/official/led-downlight-15.jpg?v=3",
    gallery: [
      "assets/official/led-downlight-silver-whitebg.jpg?v=9",
      "assets/official/led-downlight-15.jpg?v=3",
      "assets/official/pdp/led-downlight-silver/2.jpg?v=1",
      "assets/official/pdp/led-downlight-silver/3.jpg?v=1",
    ],
    highlights: [
      "精工拉絲銀邊全鋁散熱本體 · 提供開孔 12cm (12W) 與開孔 15cm (15W 1650lm) 兩種尺寸",
      "白光 6000K / 自然光 4000K / 黃光 3000K 三色可選 · 無可視頻閃護眼",
      "台灣 BSMI 安全認證 R51384 · AC 100–240V 全電壓通用",
    ],
    pdpBanners: [
      "assets/official/led-downlight-15.jpg?v=3",
      "assets/official/pdp/led-downlight-silver/2.jpg?v=1",
      "assets/official/pdp/led-downlight-silver/3.jpg?v=1",
      "assets/official/pdp/led-downlight-silver/4.jpg?v=1",
      "assets/official/pdp/led-downlight-silver/5.jpg?v=1",
      "assets/official/pdp/led-downlight-silver/6.jpg?v=1",
      "assets/official/pdp/led-downlight-silver/7.jpg?v=1",
      "assets/official/pdp/led-downlight-silver/8.jpg?v=1",
      "assets/official/pdp/led-downlight-silver/9.jpg?v=1",
      "assets/official/pdp/led-downlight-silver/11.jpg?v=1",
    ],
    specs: [
      { label: "開孔與功率", value: "15cm 開孔 · 15W（1650lm · 銀邊高質感全鋁）" },
      { label: "電壓與色溫", value: "AC 100–240V 全電壓 · 白光 6000K / 自然光 4000K / 黃光 3000K" },
      { label: "顯色性 / 認證", value: "CRI > 80Ra · 台灣 BSMI 安全認證 R51384" },
    ],
  },
  {
    id: "led-downlight-3color",
    category: "led",
    rank: 13.2,
    subtitle: { zh: "開孔 15cm · 15W 壁切三色切換純鋁 LED 崁燈（白→黃→自然）", en: "15W 15cm Tri-Color Switchable LED Downlight" },
    name: "15W 壁切三色 LED 崁燈（開孔 15cm · 銀邊純鋁）",
    imageDark: "assets/official/led-downlight-3color-white.jpg?v=4",
    imageWhite: "assets/official/led-downlight-3color-white.jpg?v=4",
    imageRog: "assets/official/led-downlight-3color-white.jpg?v=4",
    gallery: [
      "assets/official/led-downlight-3color-white.jpg?v=4",
      "assets/official/pdp/led-downlight-3color/01.jpg?v=2",
    ],
    highlights: ["一般牆壁開關一鍵切換：白光 6000K → 黃光 3000K → 自然光 4000K", "15cm 標準開孔 · 15W 1650lm 高顯指 CRI > 85 純鋁銀邊質感設計", "台灣 BSMI 安全認證 R51384 · AC 100–240V 全電壓 · 1 年原廠保固"],
    pdpBanners: [
      "assets/official/pdp/led-downlight-3color/01.jpg?v=2",
      "assets/official/pdp/led-downlight-3color/02.jpg?v=1",
      "assets/official/pdp/led-downlight-3color/03.jpg?v=1",
      "assets/official/pdp/led-downlight-3color/04.jpg?v=2",
      "assets/official/pdp/led-downlight-3color/05.jpg?v=1",
      "assets/official/pdp/led-downlight-3color/06.jpg?v=1",
      "assets/official/pdp/led-downlight-3color/07.jpg?v=1",
      "assets/official/pdp/led-downlight-3color/08.jpg?v=1",
      "assets/official/pdp/led-downlight-3color/09.jpg?v=1",
      "assets/official/pdp/led-downlight-3color/10.jpg?v=1",
      "assets/official/pdp/led-downlight-3color/11.jpg?v=2",
      "assets/official/pdp/led-downlight-3color/12.jpg?v=1",
    ],
    pdpBannersEn: [
      "assets/official/pdp/led-downlight-3color-en/01.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-en/02.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-en/03.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-en/04.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-en/05.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-en/06.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-en/07.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-en/08.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-en/09.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-en/10.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-en/11.jpg?v=1",
    ],
    pdpBannersJa: [
      "assets/official/pdp/led-downlight-3color-ja/01.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-ja/02.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-ja/03.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-ja/04.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-ja/05.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-ja/06.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-ja/07.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-ja/08.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-ja/09.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-ja/10.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-ja/11.jpg?v=1",
    ],
    pdpBannersDe: [
      "assets/official/pdp/led-downlight-3color-de/01.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-de/02.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-de/03.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-de/04.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-de/05.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-de/06.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-de/07.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-de/08.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-de/09.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-de/10.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-de/11.jpg?v=1",
    ],
    pdpBannersFr: [
      "assets/official/pdp/led-downlight-3color-fr/01.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-fr/02.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-fr/03.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-fr/04.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-fr/05.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-fr/06.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-fr/07.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-fr/08.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-fr/09.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-fr/10.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-fr/11.jpg?v=1",
    ],
    pdpBannersEs: [
      "assets/official/pdp/led-downlight-3color-es/01.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-es/02.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-es/03.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-es/04.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-es/05.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-es/06.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-es/07.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-es/08.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-es/09.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-es/10.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-es/11.jpg?v=1",
    ],
    pdpBannersIt: [
      "assets/official/pdp/led-downlight-3color-it/01.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-it/02.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-it/03.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-it/04.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-it/05.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-it/06.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-it/07.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-it/08.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-it/09.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-it/10.jpg?v=1",
      "assets/official/pdp/led-downlight-3color-it/11.jpg?v=1",
    ],
    specs: [
      { label: "開孔與功率", value: "15cm 開孔 · 15W（1650lm · 高顯指 CRI > 85 · 銀邊純鋁）" },
      { label: "三色切換", value: "壁切開關依序切換：白光 6000K → 黃光 3000K → 自然光 4000K" },
      { label: "認證與電壓", value: "AC 100–240V 全電壓 · 台灣 BSMI R51384 · 1 年原廠保固" },
    ],
  },
  {
    id: "led-downlight-95",
    category: "led",
    rank: 13.5,
    subtitle: { zh: "開孔 9.5cm · 8W 質感純鋁 LED 崁燈（白光 6000K / 黃光 3000K）", en: "8W 9.5cm Full-Aluminum Recessed LED Downlight" },
    name: "8W 質感純鋁 LED 崁燈（開孔 9.5cm）",
    imageDark: "assets/official/led-downlight-8w-white.jpg?v=5",
    imageWhite: "assets/official/led-downlight-8w-white.jpg?v=5",
    imageRog: "assets/official/led-downlight-8w-white.jpg?v=5",
    gallery: [
      "assets/official/led-downlight-8w-white.jpg?v=5",
      "assets/official/led-downlight.jpg?v=3",
      "assets/official/pdp/led-downlight-8w/2.jpg?v=1",
      "assets/official/pdp/led-downlight-8w/3.jpg?v=1",
    ],
    highlights: [
      "9.5cm 標準開孔 8W 純鋁散熱崁燈 · 取代傳統鹵素嵌燈省電耐用",
      "白光 6000K / 黃光 3000K 雙色可選 · 柔光防眩高演色",
      "台灣 BSMI 安全認證 R51384 · AC 100–240V 全電壓通用",
    ],
    pdpBanners: [
      "assets/official/pdp/led-downlight-8w/1.jpg?v=1",
      "assets/official/pdp/led-downlight-8w/2.jpg?v=1",
      "assets/official/pdp/led-downlight-8w/3.jpg?v=1",
      "assets/official/pdp/led-downlight-8w/4.jpg?v=1",
      "assets/official/pdp/led-downlight-8w/5.jpg?v=1",
      "assets/official/pdp/led-downlight-8w/6.jpg?v=1",
      "assets/official/pdp/led-downlight-8w/7.jpg?v=1",
      "assets/official/pdp/led-downlight-8w/8.jpg?v=1",
      "assets/official/pdp/led-downlight-8w/9.jpg?v=1",
      "assets/official/pdp/led-downlight-8w/10.jpg?v=1",
    ],
    specs: [
      { label: "額定功率 / 開孔", value: "8W · 崁孔 9.5cm" },
      { label: "可選色溫", value: "白光 6000K / 黃光 3000K" },
      { label: "材質與認證", value: "質感純鋁散熱本體 · 台灣 BSMI R51384" },
    ],
  },
  {
    id: "led-ceiling",
    category: "led",
    rank: 14,
    subtitle: { zh: "50W 雪之光（三防）6–8坪 LED 遙控調光調色吸頂燈", en: "50W Snowlight Tri-Proof Remote Dimming LED Ceiling Light" },
    name: "50W 雪之光（三防）LED 遙控調光調色吸頂燈",
    imageDark: "assets/official/led-ceiling-50w-white.jpg?v=12",
    imageWhite: "assets/official/led-ceiling-50w-white.jpg?v=12",
    imageRog: "assets/official/led-ceiling-50w-white.jpg?v=12",
    gallery: [
      "assets/official/led-ceiling-50w-white.jpg?v=12",
      "assets/official/pdp/led-ceiling/2.jpg?v=1",
      "assets/official/pdp/led-ceiling/3.jpg?v=1",
      "assets/official/pdp/led-ceiling/4.jpg?v=1",
    ],
    highlights: ["50W 雪之光三防（防塵、防蚊、防潮）· 附遙控器 2700K–6500K 無段調光調色 · 適用 6–8 坪", "18W IP55 三防防水吸頂燈（20W 亮度 · 白光限定）· 適用 2–3 坪陽台、浴室、玄關", "護眼無藍光危害 · 台灣 2 年原廠保固"],
    pdpBanners: [
      "assets/official/pdp/led-ceiling/1.jpg?v=1",
      "assets/official/pdp/led-ceiling/2.jpg?v=1",
      "assets/official/pdp/led-ceiling/3.jpg?v=1",
      "assets/official/pdp/led-ceiling/4.jpg?v=1",
      "assets/official/pdp/led-ceiling/5.jpg?v=1",
      "assets/official/pdp/led-ceiling/6.jpg?v=1",
      "assets/official/pdp/led-ceiling/7.jpg?v=1",
      "assets/official/pdp/led-ceiling/8.jpg?v=1",
      "assets/official/pdp/led-ceiling/9.jpg?v=1",
      "assets/official/pdp/led-ceiling/10.jpg?v=1",
      "assets/official/pdp/led-ceiling/remote-manual.jpg?v=1",
    ],
    shopExtraBanner: "assets/official/pdp/led-ceiling/11.jpg?v=3",
    pdpBannersEn: [
      "assets/official/pdp/led-ceiling-en/1.jpg?v=3",
      "assets/official/pdp/led-ceiling-en/2.jpg?v=3",
      "assets/official/pdp/led-ceiling-en/3.jpg?v=3",
      "assets/official/pdp/led-ceiling-en/4.jpg?v=1",
      "assets/official/pdp/led-ceiling-en/5.jpg?v=1",
      "assets/official/pdp/led-ceiling-en/6.jpg?v=3",
      "assets/official/pdp/led-ceiling-en/7.jpg?v=3",
      "assets/official/pdp/led-ceiling-en/8.jpg?v=3",
    ],
    pdpBannersJa: [
      "assets/official/pdp/led-ceiling-ja/1.jpg?v=3",
      "assets/official/pdp/led-ceiling-ja/2.jpg?v=3",
      "assets/official/pdp/led-ceiling-ja/3.jpg?v=3",
      "assets/official/pdp/led-ceiling-ja/4.jpg?v=1",
      "assets/official/pdp/led-ceiling-ja/5.jpg?v=1",
      "assets/official/pdp/led-ceiling-ja/6.jpg?v=3",
      "assets/official/pdp/led-ceiling-ja/7.jpg?v=1",
      "assets/official/pdp/led-ceiling-ja/8.jpg?v=1",
      "assets/official/pdp/led-ceiling-ja/9.jpg?v=1",
      "assets/official/pdp/led-ceiling-ja/10.jpg?v=1",
    ],
    pdpBannersDe: [
      "assets/official/pdp/led-ceiling-de/1.jpg?v=3",
      "assets/official/pdp/led-ceiling-de/2.jpg?v=3",
      "assets/official/pdp/led-ceiling-de/3.jpg?v=3",
      "assets/official/pdp/led-ceiling-de/4.jpg?v=1",
      "assets/official/pdp/led-ceiling-de/5.jpg?v=1",
      "assets/official/pdp/led-ceiling-de/6.jpg?v=3",
      "assets/official/pdp/led-ceiling-de/7.jpg?v=3",
      "assets/official/pdp/led-ceiling-de/8.jpg?v=3",
    ],
    pdpBannersFr: [
      "assets/official/pdp/led-ceiling-fr/1.jpg?v=3",
      "assets/official/pdp/led-ceiling-fr/2.jpg?v=3",
      "assets/official/pdp/led-ceiling-fr/3.jpg?v=3",
      "assets/official/pdp/led-ceiling-fr/4.jpg?v=1",
      "assets/official/pdp/led-ceiling-fr/5.jpg?v=1",
      "assets/official/pdp/led-ceiling-fr/6.jpg?v=3",
      "assets/official/pdp/led-ceiling-fr/7.jpg?v=1",
      "assets/official/pdp/led-ceiling-fr/8.jpg?v=1",
      "assets/official/pdp/led-ceiling-fr/9.jpg?v=1",
      "assets/official/pdp/led-ceiling-fr/10.jpg?v=2",
    ],
    pdpBannersEs: [
      "assets/official/pdp/led-ceiling-es/1.jpg?v=3",
      "assets/official/pdp/led-ceiling-es/2.jpg?v=3",
      "assets/official/pdp/led-ceiling-es/3.jpg?v=3",
      "assets/official/pdp/led-ceiling-es/4.jpg?v=1",
      "assets/official/pdp/led-ceiling-es/5.jpg?v=1",
      "assets/official/pdp/led-ceiling-es/6.jpg?v=3",
      "assets/official/pdp/led-ceiling-es/7.jpg?v=1",
      "assets/official/pdp/led-ceiling-es/8.jpg?v=1",
      "assets/official/pdp/led-ceiling-es/9.jpg?v=1",
      "assets/official/pdp/led-ceiling-es/10.jpg?v=2",
    ],
    pdpBannersIt: [
      "assets/official/pdp/led-ceiling-it/1.jpg?v=3",
      "assets/official/pdp/led-ceiling-it/2.jpg?v=3",
      "assets/official/pdp/led-ceiling-it/3.jpg?v=3",
      "assets/official/pdp/led-ceiling-it/4.jpg?v=1",
      "assets/official/pdp/led-ceiling-it/5.jpg?v=1",
      "assets/official/pdp/led-ceiling-it/6.jpg?v=3",
      "assets/official/pdp/led-ceiling-it/7.jpg?v=1",
      "assets/official/pdp/led-ceiling-it/8.jpg?v=1",
      "assets/official/pdp/led-ceiling-it/9.jpg?v=1",
      "assets/official/pdp/led-ceiling-it/10.jpg?v=2",
    ],
    specs: [
      { label: "產品款式", value: "50W 雪之光遙控調光調色 (6–8坪) / 18W IP55 防水白光 (2–3坪) / T8 山形吸頂燈" },
      { label: "三防結構", value: "防塵、防蚊蟲、防潮濕密封設計 · 護眼無藍光危害" },
      { label: "輸入電壓 / 保固", value: "AC 100–240V 全電壓 · 台灣原廠 2 年保固" },
    ],
  },
  {
    id: "led-ceiling-18w",
    category: "led",
    rank: 14.5,
    subtitle: { zh: "18W IP55 三防防水 LED 吸頂燈（20W 亮度 · 白光限定 · 適用 2–3 坪）", en: "18W IP55 Waterproof Tri-Proof LED Ceiling Light" },
    name: "18W 三防 IP55 防水 LED 吸頂燈（適用 2–3 坪）",
    imageDark: "assets/official/led-ceiling-18w.jpg?v=2",
    imageWhite: "assets/official/led-ceiling-18w-white.jpg?v=9",
    imageRog: "assets/official/led-ceiling-18w.jpg?v=2",
    gallery: [
      "assets/official/led-ceiling-18w-white.jpg?v=9",
      "assets/official/led-ceiling-18w.jpg?v=2",
      "assets/official/pdp/led-ceiling-18w/2.jpg?v=1",
      "assets/official/pdp/led-ceiling-18w/3.jpg?v=1",
      "assets/official/pdp/led-ceiling-18w/4.jpg?v=1",
    ],
    highlights: [
      "IP55 防潮、防塵、防蟲三防結構 · 適用 2–3 坪陽台、浴室、玄關、樓梯與廁所",
      "18W 功耗展現 20W 高亮光效 · 白光限定 6000K · 柔光抗藍光護眼技術",
      "簡易快裝設計 · 台灣原廠 2 年保固 · AC 100–240V 全電壓通用",
    ],
    pdpBanners: [
      "assets/official/pdp/led-ceiling-18w/1.jpg?v=1",
      "assets/official/pdp/led-ceiling-18w/2.jpg?v=1",
      "assets/official/pdp/led-ceiling-18w/3.jpg?v=1",
      "assets/official/pdp/led-ceiling-18w/4.jpg?v=1",
      "assets/official/pdp/led-ceiling-18w/5.jpg?v=1",
      "assets/official/pdp/led-ceiling-18w/6.jpg?v=1",
      "assets/official/pdp/led-ceiling-18w/7.jpg?v=1",
      "assets/official/pdp/led-ceiling-18w/8.jpg?v=1",
      "assets/official/pdp/led-ceiling-18w/9.jpg?v=1",
      "assets/official/pdp/led-ceiling-18w/10.jpg?v=1",
    ],
    shopExtraBanner: "assets/official/pdp/led-ceiling-18w/11.jpg?v=3",
    pdpBannersEn: [
      "assets/official/pdp/led-ceiling-18w-en/1.jpg?v=3",
      "assets/official/pdp/led-ceiling-18w-en/2.jpg?v=3",
      "assets/official/pdp/led-ceiling-18w-en/3.jpg?v=3",
      "assets/official/pdp/led-ceiling-18w-en/4.jpg?v=1",
      "assets/official/pdp/led-ceiling-18w-en/5.jpg?v=1",
      "assets/official/pdp/led-ceiling-18w-en/6.jpg?v=3",
      "assets/official/pdp/led-ceiling-18w-en/7.jpg?v=1",
      "assets/official/pdp/led-ceiling-18w-en/8.jpg?v=1",
      "assets/official/pdp/led-ceiling-18w-en/9.jpg?v=1",
      "assets/official/pdp/led-ceiling-18w-en/10.jpg?v=2",
    ],
    pdpBannersJa: [
      "assets/official/pdp/led-ceiling-18w-ja/1.jpg?v=3",
      "assets/official/pdp/led-ceiling-18w-ja/2.jpg?v=3",
      "assets/official/pdp/led-ceiling-18w-ja/3.jpg?v=3",
      "assets/official/pdp/led-ceiling-18w-ja/4.jpg?v=1",
      "assets/official/pdp/led-ceiling-18w-ja/5.jpg?v=1",
      "assets/official/pdp/led-ceiling-18w-ja/6.jpg?v=3",
      "assets/official/pdp/led-ceiling-18w-ja/7.jpg?v=1",
      "assets/official/pdp/led-ceiling-18w-ja/8.jpg?v=1",
      "assets/official/pdp/led-ceiling-18w-ja/9.jpg?v=1",
      "assets/official/pdp/led-ceiling-18w-ja/10.jpg?v=2",
    ],
    pdpBannersDe: [
      "assets/official/pdp/led-ceiling-18w-de/1.jpg?v=3",
      "assets/official/pdp/led-ceiling-18w-de/2.jpg?v=3",
      "assets/official/pdp/led-ceiling-18w-de/3.jpg?v=3",
      "assets/official/pdp/led-ceiling-18w-de/4.jpg?v=1",
      "assets/official/pdp/led-ceiling-18w-de/5.jpg?v=1",
      "assets/official/pdp/led-ceiling-18w-de/6.jpg?v=3",
      "assets/official/pdp/led-ceiling-18w-de/7.jpg?v=1",
      "assets/official/pdp/led-ceiling-18w-de/8.jpg?v=1",
      "assets/official/pdp/led-ceiling-18w-de/9.jpg?v=1",
      "assets/official/pdp/led-ceiling-18w-de/10.jpg?v=2",
    ],
    pdpBannersFr: [
      "assets/official/pdp/led-ceiling-18w-fr/1.jpg?v=3",
      "assets/official/pdp/led-ceiling-18w-fr/2.jpg?v=3",
      "assets/official/pdp/led-ceiling-18w-fr/3.jpg?v=3",
      "assets/official/pdp/led-ceiling-18w-fr/4.jpg?v=1",
      "assets/official/pdp/led-ceiling-18w-fr/5.jpg?v=1",
      "assets/official/pdp/led-ceiling-18w-fr/6.jpg?v=3",
      "assets/official/pdp/led-ceiling-18w-fr/7.jpg?v=1",
      "assets/official/pdp/led-ceiling-18w-fr/8.jpg?v=1",
      "assets/official/pdp/led-ceiling-18w-fr/9.jpg?v=1",
      "assets/official/pdp/led-ceiling-18w-fr/10.jpg?v=2",
    ],
    pdpBannersEs: [
      "assets/official/pdp/led-ceiling-18w-es/1.jpg?v=3",
      "assets/official/pdp/led-ceiling-18w-es/2.jpg?v=3",
      "assets/official/pdp/led-ceiling-18w-es/3.jpg?v=3",
      "assets/official/pdp/led-ceiling-18w-es/4.jpg?v=1",
      "assets/official/pdp/led-ceiling-18w-es/5.jpg?v=1",
      "assets/official/pdp/led-ceiling-18w-es/6.jpg?v=3",
      "assets/official/pdp/led-ceiling-18w-es/7.jpg?v=1",
      "assets/official/pdp/led-ceiling-18w-es/8.jpg?v=1",
      "assets/official/pdp/led-ceiling-18w-es/9.jpg?v=1",
      "assets/official/pdp/led-ceiling-18w-es/10.jpg?v=2",
    ],
    pdpBannersIt: [
      "assets/official/pdp/led-ceiling-18w-it/1.jpg?v=3",
      "assets/official/pdp/led-ceiling-18w-it/2.jpg?v=3",
      "assets/official/pdp/led-ceiling-18w-it/3.jpg?v=3",
      "assets/official/pdp/led-ceiling-18w-it/4.jpg?v=1",
      "assets/official/pdp/led-ceiling-18w-it/5.jpg?v=1",
      "assets/official/pdp/led-ceiling-18w-it/6.jpg?v=3",
      "assets/official/pdp/led-ceiling-18w-it/7.jpg?v=1",
      "assets/official/pdp/led-ceiling-18w-it/8.jpg?v=1",
      "assets/official/pdp/led-ceiling-18w-it/9.jpg?v=1",
      "assets/official/pdp/led-ceiling-18w-it/10.jpg?v=2",
    ],
    specs: [
      { label: "額定功率 / 適用坪數", value: "18W（20W 等效亮度）· 適用 2–3 坪空間" },
      { label: "色溫 / 防護", value: "白光限定 6000K · IP55 防潮防塵防蟲三防" },
      { label: "輸入電壓 / 保固", value: "AC 100–240V 全電壓 · 台灣原廠 2 年保固" },
    ],
  },
  {
    id: "led-ceiling-t8",
    category: "led",
    rank: 14.8,
    subtitle: { zh: "T8 單管山形 LED 吸頂燈（2尺 / 4尺 · 內含高效 LED 燈管）", en: "T8 Single-Tube V-Shape LED Ceiling Fixture (2ft / 4ft)" },
    name: "T8 單管山形 LED 吸頂燈（2尺 / 4尺 含燈管）",
    imageDark: "assets/official/led-ceiling-t8-single-white.jpg?v=11",
    imageWhite: "assets/official/led-ceiling-t8-single-white.jpg?v=11",
    imageRog: "assets/official/led-ceiling-t8-single-white.jpg?v=11",
    gallery: [
      "assets/official/led-ceiling-t8-single-white.jpg?v=11",
      "assets/official/led-ceiling-t8-4ft-1.jpg?v=3",
      "assets/official/led-ceiling-t8-2ft-1.jpg?v=2",
    ],
    highlights: [
      "單管山形烤漆鐵座 · 內含高效節能 T8 LED 燈管，安裝即亮",
      "提供 2尺單管 / 4尺單管規格 · 白光 / 自然光 / 黃光三色可選",
      "台灣 BSMI 安全認證 R51384 · AC 100–240V 全電壓",
    ],
    pdpBanners: [
      "assets/official/led-ceiling-t8-4ft-1.jpg?v=3",
      "assets/official/pdp/led-ceiling-t8/2-spec.jpg?v=1",
      "assets/official/pdp/led-ceiling-t8/3-install.jpg?v=1",
      "assets/official/pdp/led-ceiling-t8/4-cct-guide.jpg?v=1",
      "assets/official/pdp/led-ceiling-t8/5-cct-scene.jpg?v=1",
      "assets/official/pdp/led-ceiling-t8/6-cri.jpg?v=1",
      "assets/official/led-ceiling-t8-2ft-1.jpg?v=2",
    ],
    specs: [
      { label: "可選規格", value: "T8 單管山形（2尺 / 4尺，內含 LED 燈管）" },
      { label: "可選色溫", value: "白光 6000K / 自然光 4000K / 黃光 3000K" },
      { label: "安全認證", value: "台灣 BSMI 安全認證 R51384 · AC 100–240V 全電壓" },
    ],
  },
  {
    id: "led-ceiling-t8-dual",
    category: "led",
    rank: 14.85,
    subtitle: { zh: "T8 雙管山形 LED 吸頂燈（2尺 / 4尺 · 內含雙支 LED 燈管）", en: "T8 Dual-Tube V-Shape LED Ceiling Fixture (2ft / 4ft)" },
    name: "T8 雙管山形 LED 吸頂燈（2尺 / 4尺 含燈管）",
    imageDark: "assets/official/led-ceiling-t8-dual-white.jpg?v=2",
    imageWhite: "assets/official/led-ceiling-t8-dual-white.jpg?v=2",
    imageRog: "assets/official/led-ceiling-t8-dual-white.jpg?v=2",
    gallery: [
      "assets/official/led-ceiling-t8-dual-white.jpg?v=2",
      "assets/official/led-ceiling-t8-dual-neutral.jpg?v=1",
      "assets/official/led-ceiling-t8-dual-warm.jpg?v=1",
      "assets/official/led-ceiling-t8.jpg?v=2",
      "assets/official/led-ceiling-t8-2ft-2.jpg?v=2",
    ],
    highlights: [
      "雙管山形高亮度烤漆鐵座 · 內含雙支高效 T8 LED 燈管",
      "提供 2尺雙管 / 4尺雙管規格 · 辦公室、教室與廠房主力照明",
      "台灣 BSMI 安全認證 R51384 · AC 100–240V 全電壓",
    ],
    pdpBanners: [
      "assets/official/led-ceiling-t8.jpg?v=2",
      "assets/official/led-ceiling-t8-2ft-2.jpg?v=2",
      "assets/official/pdp/led-tube-t8/2.jpg?v=1",
      "assets/official/pdp/led-tube-t8/3.jpg?v=1",
    ],
    specs: [
      { label: "可選規格", value: "T8 雙管山形（2尺 / 4尺，內含雙支 LED 燈管）" },
      { label: "可選色溫", value: "白光 6000K / 自然光 4000K / 黃光 3000K" },
      { label: "安全認證", value: "台灣 BSMI 安全認證 R51384 · AC 100–240V 全電壓" },
    ],
  },
  {
    id: "led-tube",
    category: "led",
    rank: 15,
    subtitle: { zh: "獨家鋁極散熱 T8 LED 燈管（1呎 / 2呎 / 3呎 / 4呎 · 全電壓）", en: "T8 Aluminum-Cooled LED Tube (1ft / 2ft / 3ft / 4ft)" },
    name: "T8 獨家鋁散熱 LED 燈管（1呎–4呎 全電壓）",
    imageDark: "assets/official/led-t8-white-master.jpg?v=1",
    imageWhite: "assets/official/led-t8-white-master.jpg?v=1",
    imageRog: "assets/official/led-t8-white-master.jpg?v=1",
    gallery: [
      "assets/official/led-t8-white-master.jpg?v=1",
      "assets/official/led-t8-4ft.jpg?v=2",
      "assets/official/led-t8-3ft.jpg?v=2",
      "assets/official/led-t8-2ft.jpg?v=2",
      "assets/official/led-t8-1ft.jpg?v=2",
    ],
    highlights: ["獨家鋁の極散熱背條 · 全電壓 100–260V · 無藍光危害高效節能", "完整提供 1呎 5W / 2呎 10W / 3呎 16W / 4呎 21W 四種長度規格", "取代傳統日光燈管省電 55% 以上 · 瞬開不閃爍 · 符合台灣安規"],
    pdpBanners: [
      "assets/official/pdp/led-tube-t8/1.jpg?v=1",
      "assets/official/pdp/led-tube-t8/2.jpg?v=1",
      "assets/official/pdp/led-tube-t8/3.jpg?v=1",
      "assets/official/pdp/led-tube-t8/4.jpg?v=1",
      "assets/official/pdp/led-tube-t8/5.jpg?v=1",
      "assets/official/pdp/led-tube-t8/6.jpg?v=1",
      "assets/official/pdp/led-tube-t8/7.jpg?v=1",
      "assets/official/pdp/led-tube-t8/8.jpg?v=1",
      "assets/official/pdp/led-tube-t8/9.jpg?v=3",
    ],
    specs: [
      { label: "長度與功率", value: "T8 1呎 5W / 2呎 10W / 3呎 16W / 4呎 21W" },
      { label: "散熱與護眼", value: "獨家鋁散熱結構 · 無藍光危害 · 高效節能" },
      { label: "適用電壓", value: "AC 100–260V 全電壓通用" },
    ],
  },
  {
    id: "led-tube-golden",
    category: "led",
    rank: 15.2,
    subtitle: { zh: "黃金戰士 T8 4尺 5000K 護眼白 高顯指 LED 燈管（PF > 0.99 · CRI > 85）", en: "Golden Warrior T8 4ft 5000K Eye-Care High-CRI LED Tube (PF > 0.99 · CRI > 85)" },
    name: "黃金戰士 T8 4尺 5000K 護眼白 高顯指 LED 燈管",
    imageDark: "assets/official/led-t8-golden-white.jpg?v=1",
    imageWhite: "assets/official/led-t8-golden-white.jpg?v=1",
    imageRog: "assets/official/led-t8-golden-white.jpg?v=1",
    gallery: [
      "assets/official/led-t8-golden-white.jpg?v=1",
      "assets/official/shop/t8-golden-4ft.jpg?v=5",
    ],
    highlights: ["PF > 0.99 高級感技術工藝 · 高顯指 CRI > 85 燈珠還原真實色彩", "5000K 護眼白光 · 無藍光危害 · 獨家鋁散熱結構低光衰", "T8 4尺（120cm）全電壓 AC 100–260V 通用 · 台灣原廠 2 年保固"],
    pdpBanners: [
      "assets/official/shop/t8-golden-4ft.jpg?v=5",
      "assets/official/pdp/led-tube-golden/2.jpg?v=1",
      "assets/official/pdp/led-tube-golden/1.jpg?v=1",
      "assets/official/pdp/led-tube-golden/3.jpg?v=1",
      "assets/official/pdp/led-tube-golden/4.jpg?v=1",
      "assets/official/pdp/led-tube-t5-hicri/5.jpg?v=3",
      "assets/official/pdp/led-tube-golden/6.jpg?v=1",
      "assets/official/pdp/led-tube-golden/7.jpg?v=2",
    ],
    specs: [
      { label: "長度與功率", value: "T8 4尺（120cm）· 21W · PF > 0.99" },
      { label: "顯指與色溫", value: "高顯指 CRI > 85 · 5000K 護眼白（無藍光）" },
      { label: "適用電壓", value: "AC 100–260V 全電壓通用 · 台灣原廠保固" },
    ],
  },
  {
    id: "led-tube-t5",
    category: "led",
    rank: 15.5,
    subtitle: { zh: "T5 一體式串接不斷光 LED 層板燈管（1呎 / 2呎 / 3呎 / 4呎）", en: "T5 Integrated Seamless-Link LED Batten Tube (1ft–4ft)" },
    name: "T5 一體式 LED 層板燈管（1呎–4呎 串接不斷光）",
    imageDark: "assets/official/led-t5-std-white.jpg?v=1",
    imageWhite: "assets/official/led-t5-std-white.jpg?v=1",
    imageRog: "assets/official/led-t5-std-white.jpg?v=1",
    gallery: [
      "assets/official/led-t5-std-white.jpg?v=1",
      "assets/official/led-t5-hicri-white.jpg?v=2",
      "assets/official/led-t5-4ft.jpg?v=2",
      "assets/official/led-t5-3ft.jpg?v=3",
      "assets/official/led-t5-2ft.jpg?v=2",
      "assets/official/led-t5-1ft.jpg?v=2",
    ],
    highlights: ["免安定器直裝 · 支援多支串接不斷光設計 · 層板與天花板間接照明首選", "獨家鋁の極散熱 · 完整提供 1呎 5W / 2呎 10W / 3呎 15W / 4呎 21W", "AC 100–260V 全電壓 · 無藍光危害 · 白光 / 黃光 / 自然光可選"],
    pdpBanners: [
      "assets/official/pdp/led-tube-t5-shop/1.jpg?v=1",
      "assets/official/pdp/led-tube-t5-shop/2.jpg?v=1",
      "assets/official/pdp/led-tube-t5-shop/3.jpg?v=1",
      "assets/official/pdp/led-tube-t5-shop/4.jpg?v=1",
      "assets/official/pdp/led-tube-t5-shop/5.jpg?v=1",
      "assets/official/pdp/led-tube-t5-shop/6.jpg?v=3",
    ],
    specs: [
      { label: "長度與功率", value: "T5 1呎 5W / 2呎 10W / 3呎 15W / 4呎 21W" },
      { label: "串接與散熱", value: "串接不斷光一體式設計 · 獨家鋁散熱本體" },
      { label: "適用電壓", value: "AC 100–260V 全電壓通用" },
    ],
  },
  {
    id: "led-tube-t5-hicri",
    category: "led",
    rank: 15.6,
    subtitle: { zh: "高顯指 85Ra · CNS 國家認證 T5 二代一體式層板燈管（1呎 / 2呎 / 3呎 / 4呎 · 支援 OEM）", en: "High-CRI 85Ra CNS Certified 2nd-Gen T5 Integrated LED Batten Tube (1ft / 2ft / 3ft / 4ft · OEM Ready)" },
    name: "高顯指 85Ra CNS 認證 T5 二代一體式 LED 層板燈管（1呎–4呎）",
    imageDark: "assets/official/led-t5-hicri-white.jpg?v=2",
    imageWhite: "assets/official/led-t5-hicri-white.jpg?v=2",
    imageRog: "assets/official/led-t5-hicri-white.jpg?v=2",
    gallery: [
      "assets/official/led-t5-hicri-white.jpg?v=2",
      "assets/official/shop/t5-hicri-4ft.jpg?v=6",
      "assets/official/shop/t5-hicri-2ft.jpg?v=6",
    ],
    highlights: ["高光效台系 2835 貼片最高達 120 lm/W · Ra≥85 高演色還原真實色彩", "全系列提供 1呎 5W / 2呎 10W / 3呎 15W / 4呎 21W · 支援 OEM/ODM 代工客製", "通過台灣 CNS 國家安全認證 · 純鋁散熱本體 · 雙端無縫串接不斷光 · 2 年原廠保固"],
    pdpBanners: [
      "assets/official/pdp/led-tube-t5-hicri/01.jpg?v=1",
      "assets/official/pdp/led-tube-t5-hicri/02.jpg?v=1",
      "assets/official/pdp/led-tube-t5-hicri/03.jpg?v=1",
      "assets/official/pdp/led-tube-t5-hicri/04.jpg?v=1",
      "assets/official/pdp/led-tube-t5-hicri/05.jpg?v=1",
      "assets/official/pdp/led-tube-t5-hicri/06.jpg?v=1",
      "assets/official/pdp/led-tube-t5-hicri/07.jpg?v=1",
    ],
    pdpBannersEn: [
      "assets/official/pdp/led-tube-t5-hicri-en/01.jpg?v=1",
      "assets/official/pdp/led-tube-t5-hicri-en/02.jpg?v=1",
      "assets/official/pdp/led-tube-t5-hicri-en/03.jpg?v=1",
      "assets/official/pdp/led-tube-t5-hicri-en/04.jpg?v=1",
      "assets/official/pdp/led-tube-t5-hicri-en/05.jpg?v=1",
      "assets/official/pdp/led-tube-t5-hicri-en/06.jpg?v=1",
      "assets/official/pdp/led-tube-t5-hicri-en/07.jpg?v=1",
    ],
    pdpBannersDe: [
      "assets/official/pdp/led-tube-t5-hicri-de/01.jpg?v=1",
      "assets/official/pdp/led-tube-t5-hicri-de/02.jpg?v=1",
      "assets/official/pdp/led-tube-t5-hicri-de/03.jpg?v=1",
      "assets/official/pdp/led-tube-t5-hicri-de/04.jpg?v=1",
      "assets/official/pdp/led-tube-t5-hicri-de/05.jpg?v=1",
      "assets/official/pdp/led-tube-t5-hicri-de/06.jpg?v=1",
      "assets/official/pdp/led-tube-t5-hicri-de/07.jpg?v=1",
    ],
    pdpBannersFr: [
      "assets/official/pdp/led-tube-t5-hicri-fr/01.jpg?v=1",
      "assets/official/pdp/led-tube-t5-hicri-fr/02.jpg?v=1",
      "assets/official/pdp/led-tube-t5-hicri-fr/03.jpg?v=1",
      "assets/official/pdp/led-tube-t5-hicri-fr/04.jpg?v=1",
      "assets/official/pdp/led-tube-t5-hicri-fr/05.jpg?v=1",
      "assets/official/pdp/led-tube-t5-hicri-fr/06.jpg?v=1",
      "assets/official/pdp/led-tube-t5-hicri-fr/07.jpg?v=1",
    ],
    pdpBannersEs: [
      "assets/official/pdp/led-tube-t5-hicri-es/01.jpg?v=1",
      "assets/official/pdp/led-tube-t5-hicri-es/02.jpg?v=1",
      "assets/official/pdp/led-tube-t5-hicri-es/03.jpg?v=1",
      "assets/official/pdp/led-tube-t5-hicri-es/04.jpg?v=1",
      "assets/official/pdp/led-tube-t5-hicri-es/05.jpg?v=1",
      "assets/official/pdp/led-tube-t5-hicri-es/06.jpg?v=1",
      "assets/official/pdp/led-tube-t5-hicri-es/07.jpg?v=1",
    ],
    pdpBannersJa: [
      "assets/official/pdp/led-tube-t5-hicri-ja/01.jpg?v=1",
      "assets/official/pdp/led-tube-t5-hicri-ja/02.jpg?v=1",
      "assets/official/pdp/led-tube-t5-hicri-ja/03.jpg?v=1",
      "assets/official/pdp/led-tube-t5-hicri-ja/04.jpg?v=1",
      "assets/official/pdp/led-tube-t5-hicri-ja/05.jpg?v=1",
      "assets/official/pdp/led-tube-t5-hicri-ja/06.jpg?v=1",
      "assets/official/pdp/led-tube-t5-hicri-ja/07.jpg?v=1",
    ],
    pdpBannersIt: [
      "assets/official/pdp/led-tube-t5-hicri-it/01.jpg?v=1",
      "assets/official/pdp/led-tube-t5-hicri-it/02.jpg?v=1",
      "assets/official/pdp/led-tube-t5-hicri-it/03.jpg?v=1",
      "assets/official/pdp/led-tube-t5-hicri-it/04.jpg?v=1",
      "assets/official/pdp/led-tube-t5-hicri-it/05.jpg?v=1",
      "assets/official/pdp/led-tube-t5-hicri-it/06.jpg?v=1",
      "assets/official/pdp/led-tube-t5-hicri-it/07.jpg?v=1",
    ],
    specs: [
      { label: "型號系列 (Model Series)", value: "KQ-T5-HICRI-1FT / 2FT / 3FT / 4FT（1呎–4呎全規格）" },
      { label: "額定功率 (Rated Power)", value: "1呎 5W ｜ 2呎 10W ｜ 3呎 15W ｜ 4呎 21W" },
      { label: "產品尺寸 (Dimensions)", value: "1呎 300mm ｜ 2呎 600mm ｜ 3呎 900mm ｜ 4呎 1200mm（管體寬約 22mm × 高 34mm）" },
      { label: "光通量 (Luminous Flux)", value: "1呎 550 lm ｜ 2呎 1,100 lm ｜ 3呎 1,650 lm ｜ 4呎 2,050–2,400 lm" },
      { label: "發光效率 (Efficacy)", value: "110 – 120 lm/W 高光效節能輸出" },
      { label: "光源晶片 (LED Chip)", value: "台灣高光效 SMD 2835 貼片燈珠" },
      { label: "顯色指數 (CRI)", value: "Ra ≥ 85 高演色性（OEM / ODM 專案支援 Ra ≥ 90 客製）" },
      { label: "色溫選項 (CCT)", value: "6000K 白光 / 4000K 自然光 / 3000K 黃光（OEM 可客製 2700K–6500K）" },
      { label: "額定輸入電壓 (Input Voltage)", value: "AC 100V – 260V 全電壓通用（50 / 60Hz）" },
      { label: "驅動與功率因數 (Driver / PF)", value: "內建 CNS 認證定電流驅動 · PF ≥ 0.90 · 無頻閃 / 無藍光危害" },
      { label: "發光角度 (Beam Angle)", value: "120° – 160° 廣角均勻柔光（層板／天花板無暗區）" },
      { label: "散熱與燈罩材質 (Materials)", value: "純鋁擠型高導熱散熱管 + 高透光耐高溫抗黃變光學 PC 罩" },
      { label: "串接規格與配件 (Linkable)", value: "雙端任意插無縫串接不斷光（單迴路建議串接 5–8 支）· 附ㄇ字鐵固定夾、螺絲、短串接頭" },
      { label: "工作溫度與壽命 (Temp / L70)", value: "-20°C ~ +45°C · 額定壽命 ≥ 25,000 – 30,000 小時" },
      { label: "安規認證 (Certifications)", value: "台灣 CNS 國家安全認證 · BSMI · OEM 專案可配合 CE / RoHS 認證" },
      { label: "原廠保固與 OEM 服務", value: "2 年台灣原廠保固 · 支援 OEM / ODM 雷雕 LOGO、彩盒與客製瓦數代工" },
    ],
  },
  {
    id: "led-strip",
    category: "led",
    rank: 15.8,
    subtitle: { zh: "IP67 矽膠全管防水 雙排 2835 LED 軟燈條（白光 6000K · 110V 專用）", en: "IP67 Waterproof Double-Row 2835 LED Strip (6000K Cool White, 110V)" },
    name: "LED IP67 防水雙排軟燈條（白光 6000K · 含 110V 插頭）",
    imageDark: "assets/official/shop/strip-white.jpg?v=6",
    imageWhite: "assets/official/shop/strip-white.jpg?v=6",
    imageRog: "assets/official/shop/strip-white.jpg?v=6",
    gallery: [
      "assets/official/shop/strip-white.jpg?v=6",
      "assets/official/shop/strip-adapter-110v.jpg?v=2",
    ],
    highlights: [
      "雙排 180 珠/米 爆亮 2835 燈珠（1300 lm/m · PF > 0.99），亮度倍增不暗沉",
      "矽膠全管包覆 IP67 防水等級，適用吊頂間接照明、精品展示櫃、廚房櫥櫃與戶外招牌",
      "AC 110V 專用設計，含台灣標準 2 孔整流轉接線插頭，隨插即亮（提供 1米 / 5米 / 10米）"
    ],
    pdpBanners: [
      "assets/official/shop/strip-white-promo.jpg?v=1",
      "assets/official/shop/strip-feature-2835.jpg?v=1",
      "assets/official/shop/strip-feature-scenes.jpg?v=1",
      "assets/official/shop/strip-adapter-110v.jpg?v=3",
    ],
    specs: [
      { label: "燈珠與規格", value: "爆亮雙排 2835（180珠/米 · 1300 lm/m · PF > 0.99）" },
      { label: "光色與長度", value: "白光 6000K（1米 / 5米 / 10米含 110V 轉接線插頭）" },
      { label: "電壓與防護", value: "AC 110V 限定 · IP67 全管防水 · 台灣原廠保固（半年換新）" },
    ],
  },
  {
    id: "led-strip-warm",
    category: "led",
    rank: 15.81,
    subtitle: { zh: "IP67 矽膠全管防水 雙排 2835 LED 軟燈條（暖黃光 3000K · 110V 專用）", en: "IP67 Waterproof Double-Row 2835 LED Strip (3000K Warm White, 110V)" },
    name: "LED IP67 防水雙排軟燈條（暖黃光 3000K · 含 110V 插頭）",
    imageDark: "assets/official/shop/strip-warm.jpg?v=6",
    imageWhite: "assets/official/shop/strip-warm.jpg?v=6",
    imageRog: "assets/official/shop/strip-warm.jpg?v=6",
    gallery: [
      "assets/official/shop/strip-warm.jpg?v=6",
      "assets/official/shop/strip-adapter-110v.jpg?v=2",
    ],
    highlights: [
      "溫馨 3000K 暖黃光 · 雙排 180 珠/米 爆亮 2835 燈珠（PF > 0.99）",
      "矽膠全管包覆 IP67 防水等級，營造飯店級間接照明、玄關層板與居家溫潤氛圍",
      "AC 110V 專用設計，含台灣標準 2 孔整流轉接線插頭，隨插即亮（提供 1米 / 5米 / 10米）"
    ],
    pdpBanners: [
      "assets/official/shop/strip-warm.jpg?v=6",
      "assets/official/shop/strip-feature-2835.jpg?v=1",
      "assets/official/shop/strip-feature-scenes.jpg?v=1",
      "assets/official/shop/strip-adapter-110v.jpg?v=3",
    ],
    specs: [
      { label: "燈珠與規格", value: "爆亮雙排 2835（180珠/米 · PF > 0.99）" },
      { label: "光色與長度", value: "暖黃光 3000K（1米 / 5米 / 10米含 110V 轉接線插頭）" },
      { label: "電壓與防護", value: "AC 110V 限定 · IP67 全管防水 · 台灣原廠保固（半年換新）" },
    ],
  },
  {
    id: "led-strip-blue",
    category: "led",
    rank: 15.82,
    subtitle: { zh: "IP67 矽膠全管防水 雙排 2835 LED 軟燈條（冰藍光 · 110V 專用）", en: "IP67 Waterproof Double-Row 2835 LED Strip (Ice Blue, 110V)" },
    name: "LED IP67 防水雙排軟燈條（冰藍光 · 含 110V 插頭）",
    imageDark: "assets/official/shop/strip-blue.jpg?v=6",
    imageWhite: "assets/official/shop/strip-blue.jpg?v=6",
    imageRog: "assets/official/shop/strip-blue.jpg?v=6",
    gallery: [
      "assets/official/shop/strip-blue.jpg?v=6",
      "assets/official/shop/strip-adapter-110v.jpg?v=2",
    ],
    highlights: [
      "醒目氛圍冰藍光 · 雙排 180 珠/米 爆亮 2835 燈珠，招牌、車庫、電競空間首選",
      "矽膠全管包覆 IP67 防水等級，戶外雨淋日曬依然穩定發光",
      "AC 110V 專用設計，含台灣標準 2 孔整流轉接線插頭，隨插即亮（提供 1米 / 5米 / 10米）"
    ],
    pdpBanners: [
      "assets/official/shop/strip-blue-promo.jpg?v=1",
      "assets/official/shop/strip-feature-2835.jpg?v=1",
      "assets/official/shop/strip-feature-scenes.jpg?v=1",
      "assets/official/shop/strip-blue-chart.jpg?v=1",
      "assets/official/shop/strip-adapter-110v.jpg?v=3",
    ],
    pdpBannersEn: ["assets/official/shop/strip-blue-promo-en.jpg?v=1", "assets/official/shop/strip-blue.jpg?v=6", "assets/official/shop/strip-adapter-110v.jpg?v=2"],
    pdpBannersJa: ["assets/official/shop/strip-blue-promo-ja.jpg?v=1", "assets/official/shop/strip-blue.jpg?v=6", "assets/official/shop/strip-adapter-110v.jpg?v=2"],
    pdpBannersDe: ["assets/official/shop/strip-blue-promo-de.jpg?v=1", "assets/official/shop/strip-blue.jpg?v=6", "assets/official/shop/strip-adapter-110v.jpg?v=2"],
    pdpBannersFr: ["assets/official/shop/strip-blue-promo-fr.jpg?v=1", "assets/official/shop/strip-blue.jpg?v=6", "assets/official/shop/strip-adapter-110v.jpg?v=2"],
    pdpBannersEs: ["assets/official/shop/strip-blue-promo-es.jpg?v=1", "assets/official/shop/strip-blue.jpg?v=6", "assets/official/shop/strip-adapter-110v.jpg?v=2"],
    pdpBannersIt: ["assets/official/shop/strip-blue-promo-it.jpg?v=1", "assets/official/shop/strip-blue.jpg?v=6", "assets/official/shop/strip-adapter-110v.jpg?v=2"],
    specs: [
      { label: "燈珠與規格", value: "爆亮雙排 2835（180珠/米 · PF > 0.99）" },
      { label: "光色與長度", value: "冰藍光（1米 / 5米 / 10米含 110V 轉接線插頭）" },
      { label: "電壓與防護", value: "AC 110V 限定 · IP67 全管防水 · 台灣原廠保固（半年換新）" },
    ],
  },
  {
    id: "led-strip-rgb",
    category: "led",
    rank: 15.83,
    subtitle: { zh: "IP67 防水 綠紅藍 RGB 三色變光 3芯 5050 LED 軟燈條（110V 專用）", en: "IP67 Waterproof RGB 3-Color 5050 LED Strip with 8-Mode Controller (110V)" },
    name: "RGB 三色變光 LED 防水軟燈條（3芯 5050 · 含 8 段控制線插頭）",
    imageDark: "assets/official/shop/strip-rgb.jpg?v=6",
    imageWhite: "assets/official/shop/strip-rgb.jpg?v=6",
    imageRog: "assets/official/shop/strip-rgb.jpg?v=6",
    gallery: [
      "assets/official/shop/strip-rgb.jpg?v=6",
      "assets/official/shop/strip-controller-8mode.jpg?v=2",
    ],
    highlights: [
      "綠紅藍 3 色變光 3 芯 5050 高亮 RGB 燈珠，色彩飽滿鮮豔",
      "標配 8 段變化控制轉接線：常亮、慢閃、波浪、亮滅、閃爍、連續、組合、快閃一鍵切換",
      "矽膠全管包覆 IP67 戶外防水等級，AC 110V 即插即用（提供 1米 / 5米 / 10米）"
    ],
    pdpBanners: [
      "assets/official/shop/strip-rgb-promo.jpg?v=1",
      "assets/official/shop/strip-rgb.jpg?v=6",
      "assets/official/shop/strip-controller-8mode.jpg?v=2",
    ],
    specs: [
      { label: "燈珠與規格", value: "RGB 3芯 5050 高亮燈珠（綠／紅／藍三色變光）" },
      { label: "控制與長度", value: "內含 8 段變化控制轉接線插頭（1米 / 5米 / 10米）" },
      { label: "電壓與防護", value: "AC 110V 限定 · IP67 全管防水 · 台灣原廠保固（半年換新）" },
    ],
  },
  {
    id: "led-strip-controller",
    shopOnly: true,
    category: "led",
    rank: 15.85,
    subtitle: { zh: "RGB 三色變光 LED 軟燈條專用 · 8 種炫彩模式一鍵切換（AC 110V）", en: "8-Mode Controller Adapter Cable for RGB 3-Color LED Strip (110V)" },
    name: "8 段變化 控制轉接線（RGB 三色 LED 軟燈條專用）",
    imageDark: "assets/official/shop/strip-controller-8mode.jpg?v=2",
    imageWhite: "assets/official/shop/strip-controller-8mode.jpg?v=2",
    imageRog: "assets/official/shop/strip-controller-8mode.jpg?v=2",
    gallery: [
      "assets/official/shop/strip-controller-8mode.jpg?v=2",
    ],
    highlights: [
      "專為 Kiss Quiet RGB 三色變光 LED 防水軟燈條設計，即插即用",
      "一鍵輕鬆切換 8 種光效模式：常亮、慢閃、波浪、亮滅、閃爍、連續、組合、快閃",
      "台灣標準 2 孔插頭 · 專用對接防水插頭 · 安全絕緣外殼耐用可靠"
    ],
    pdpBanners: [
      "assets/official/shop/strip-controller-8mode.jpg?v=2",
      "assets/official/shop/strip-rgb.jpg?v=5",
    ],
    specs: [
      { label: "適用產品", value: "RGB 三色變光 LED 防水軟燈條專用（單獨加購價 NT$160）" },
      { label: "8 段變化模式", value: "常亮 / 慢閃 / 波浪 / 亮滅 / 閃爍 / 連續 / 組合 / 快閃" },
      { label: "電源與結構", value: "AC 110V 標準 2 孔插頭 · 專用對接插頭 · 安全絕緣外殼" },
    ],
  },
  {
    id: "led-strip-adapter",
    shopOnly: true,
    category: "led",
    rank: 15.86,
    subtitle: { zh: "單色 LED 防水軟燈條專用 110V 整流轉接線（白光 / 黃光 / 藍光通用）", en: "110V Power Adapter Cable for Single-Color LED Strip (White / Warm / Blue)" },
    name: "LED 燈條轉接線 110V（單色軟燈條專用）",
    imageDark: "assets/official/shop/strip-adapter-110v.jpg?v=2",
    imageWhite: "assets/official/shop/strip-adapter-110v.jpg?v=2",
    imageRog: "assets/official/shop/strip-adapter-110v.jpg?v=2",
    gallery: [
      "assets/official/shop/strip-adapter-110v.jpg?v=2",
    ],
    highlights: [
      "專為 Kiss Quiet 單色（白光 / 黃光 / 藍光）2835 雙排 LED 防水軟燈條設計",
      "內建安全整流轉換盒 · 優質加粗安全線身 · 阻燃防護穩定供電",
      "台灣標準 2 孔插頭＋專用快速對接插頭，隨插即用（單購價 NT$60）"
    ],
    pdpBanners: [
      "assets/official/shop/strip-adapter-110v.jpg?v=2",
    ],
    specs: [
      { label: "適用產品", value: "白光 / 黃光 / 藍光 單色 LED 軟燈條專用（單獨加購價 NT$60）" },
      { label: "電源規格", value: "AC 110V 標準 2 孔插頭 · 內建安全整流轉換盒" },
      { label: "結構特色", value: "優質加粗安全線身 · 專用快速對接插頭 · 隨插即用" },
    ],
  },
  {
    id: "led-tube-radar-2ft",
    category: "led",
    rank: 15.6,
    subtitle: { zh: "T8 2尺 微波雷達感應 LED 燈管（全亮 9W / 微亮 3W · 白光 6000K 限定）", en: "T8 2ft Microwave Radar Sensor LED Tube (9W/3W · 6000K White)" },
    name: "T8 2尺 微波雷達感應 LED 燈管（全亮 9W / 微亮 3W · 白光限定）",
    imageDark: "assets/official/led-radar-white.jpg?v=1",
    imageWhite: "assets/official/led-radar-white.jpg?v=1",
    imageRog: "assets/official/led-radar-white.jpg?v=1",
    gallery: [
      "assets/official/led-radar-white.jpg?v=1",
      "assets/official/pdp/led-radar/2ft-cover.jpg?v=1",
      "assets/official/pdp/led-radar/1.jpg?v=1",
      "assets/official/pdp/led-radar/3.jpg?v=1",
    ],
    highlights: [
      "2尺（H600mm）非全滅型微波雷達感應 · 人車經過全亮 9W，無人時維持微亮 3W 待機省電",
      "5–10 米高靈敏度微波感應 · 感應角度 > 120° · 感應後延時 18–25 秒自動切換",
      "光色限定：白光 6000K（單色限定）· AC 85–265V 全電壓 · 地下停車場／樓梯間／走廊首選",
    ],
    pdpBanners: [
      "assets/official/pdp/led-radar/2ft-cover.jpg?v=1",
      "assets/official/pdp/led-radar/1.jpg?v=1",
      "assets/official/pdp/led-radar/2.jpg?v=1",
      "assets/official/pdp/led-radar/3.jpg?v=1",
      "assets/official/pdp/led-radar/4.jpg?v=1",
      "assets/official/pdp/led-radar/5.jpg?v=1",
      "assets/official/pdp/led-radar/6.jpg?v=1",
    ],
    specs: [
      { label: "尺寸與功率", value: "T8 2尺（H600mm × Ø30mm）· 全亮 9W / 微亮待機 3W（非全滅型）" },
      { label: "光色與電壓", value: "白光 6000K（單色限定）· AC 85–265V 全電壓 · 功率因數 > 0.95" },
      { label: "感應距離 / 壽命", value: "5–10 米（人／車感應 · 角度 > 120°）· 壽命 100,000 小時" },
    ],
  },
  {
    id: "led-tube-radar",
    category: "led",
    rank: 15.65,
    subtitle: { zh: "T8 4尺 微波雷達感應 LED 燈管（全亮 18W / 微亮 6W · 白光 6000K 限定）", en: "T8 4ft Microwave Radar Sensor LED Tube (18W/6W · 6000K White)" },
    name: "T8 4尺 微波雷達感應 LED 燈管（全亮 18W / 微亮 6W · 白光限定）",
    imageDark: "assets/official/led-radar-white.jpg?v=1",
    imageWhite: "assets/official/led-radar-white.jpg?v=1",
    imageRog: "assets/official/led-radar-white.jpg?v=1",
    gallery: [
      "assets/official/led-radar-white.jpg?v=1",
      "assets/official/pdp/led-radar/4ft-cover.jpg?v=1",
      "assets/official/pdp/led-radar/1.jpg?v=1",
      "assets/official/pdp/led-radar/3.jpg?v=1",
    ],
    highlights: [
      "4尺（H1200mm）非全滅型微波雷達感應 · 人車經過全亮 18W（1800lm），無人時維持微亮 6W 待機省電",
      "5–10 米高靈敏度微波感應 · 地下車庫專用設計（適應 15–20km/h 車速）· 延時 18–25 秒",
      "光色限定：白光 6000K（單色限定）· AC 85–265V 全電壓 · 壽命高達 100,000 小時",
    ],
    pdpBanners: [
      "assets/official/pdp/led-radar/4ft-cover.jpg?v=1",
      "assets/official/pdp/led-radar/1.jpg?v=1",
      "assets/official/pdp/led-radar/2.jpg?v=1",
      "assets/official/pdp/led-radar/3.jpg?v=1",
      "assets/official/pdp/led-radar/4.jpg?v=1",
      "assets/official/pdp/led-radar/5.jpg?v=1",
      "assets/official/pdp/led-radar/6.jpg?v=1",
    ],
    specs: [
      { label: "尺寸與功率", value: "T8 4尺（H1200mm × Ø30mm）· 全亮 18W（1800lm）/ 微亮待機 6W（非全滅型）" },
      { label: "光色與電壓", value: "白光 6000K（單色限定）· AC 85–265V 全電壓 · 功率因數 > 0.95" },
      { label: "感應距離 / 壽命", value: "5–10 米（人／車感應 · 角度 > 120°）· 壽命 100,000 小時" },
    ],
  },
  {
    id: "led-spot-4w",
    category: "led",
    rank: 15.8,
    subtitle: { zh: "4W COB 短版 42mm MR16 LED 杯燈（12V · 320流明 · 限黃光）", en: "4W Short COB MR16 12V LED Spotlight" },
    name: "4W COB 短版 MR16 LED 杯燈（12V）",
    imageDark: "assets/official/led-spot-4w.jpg?v=8",
    imageWhite: "assets/official/led-spot-4w.jpg?v=8",
    imageRog: "assets/official/led-spot-4w.jpg?v=8",
    gallery: [
      "assets/official/led-spot-4w.jpg?v=8",
      "assets/official/pdp/led-spot-4w/2.jpg?v=1",
      "assets/official/pdp/led-spot-4w/3.jpg?v=1",
    ],
    highlights: ["台製品質短版 42mm COB 燈珠 · 320流明高光效低光衰", "AC/DC 12V 專用 · 溫潤黃光 3000K · 台灣 BSMI R51384 安全認證"],
    pdpBanners: [
      "assets/official/pdp/led-spot-4w/1.jpg?v=1",
      "assets/official/pdp/led-spot-4w/2.jpg?v=1",
      "assets/official/pdp/led-spot-4w/3.jpg?v=1",
      "assets/official/pdp/led-spot-4w/4.jpg?v=1",
      "assets/official/pdp/led-spot-4w/5.jpg?v=1",
      "assets/official/pdp/led-spot-4w/6.jpg?v=1",
      "assets/official/pdp/led-spot-4w/7.jpg?v=1",
      "assets/official/pdp/led-spot-4w/8.jpg?v=1",
      "assets/official/pdp/led-spot-4w/9.jpg?v=1",
      "assets/official/pdp/led-spot-4w/10.jpg?v=1",
    ],
    specs: [
      { label: "額定功率 / 高度", value: "4W COB 短版 · 42mm · 320 流明" },
      { label: "輸入電壓 / 色溫", value: "AC/DC 12V · 黃光 3000K · BSMI R51384" },
    ],
  },
  {
    id: "led-spot",
    category: "led",
    rank: 16,
    subtitle: { zh: "5W 4燈 400流明 MR16 LED 杯燈（12V · 45mm · 白光 / 黃光）", en: "5W 4-LED 400lm MR16 12V Spotlight" },
    name: "5W 4燈 MR16 LED 杯燈（400流明 · 12V）",
    imageDark: "assets/official/led-spot.jpg?v=5",
    imageWhite: "assets/official/led-spot.jpg?v=5",
    imageRog: "assets/official/led-spot.jpg?v=5",
    gallery: [
      "assets/official/led-spot.jpg?v=5",
      "assets/official/pdp/led-spot/2.jpg?v=1",
      "assets/official/pdp/led-spot/3.jpg?v=1",
    ],
    highlights: ["5W 4燈 400流明全鋁散熱燈杯 · 45mm 標準規格高光效低光衰", "AC/DC 12V 專用 · 白光 6000K / 黃光 3000K 雙色可選", "台灣 BSMI 安全認證 R51384 · 櫥窗、展櫃與軌道投射首選"],
    pdpBanners: [
      "assets/official/pdp/led-spot/1.jpg?v=1",
      "assets/official/pdp/led-spot/2.jpg?v=1",
      "assets/official/pdp/led-spot/3.jpg?v=1",
      "assets/official/pdp/led-spot/4.jpg?v=1",
      "assets/official/pdp/led-spot/5.jpg?v=1",
      "assets/official/pdp/led-spot/6.jpg?v=1",
      "assets/official/pdp/led-spot/7.jpg?v=1",
      "assets/official/pdp/led-spot/8.jpg?v=1",
      "assets/official/pdp/led-spot/10.jpg?v=1",
    ],
    specs: [
      { label: "額定功率 / 高度", value: "5W 4燈 · 45mm · 400 流明" },
      { label: "輸入電壓 / 色溫", value: "AC/DC 12V · 白光 6000K / 黃光 3000K · BSMI R51384" },
    ],
  },
  {
    id: "led-spot-6w",
    category: "led",
    rank: 16.2,
    subtitle: { zh: "6W 聚光型 30° MR16 LED 杯燈（全鋁散熱 · 4cm · 2年保固）", en: "6W 30° Focused Beam MR16 12V LED Spotlight" },
    name: "6W 聚光型 30° MR16 LED 杯燈（2年保固）",
    imageDark: "assets/official/led-spot-6w.jpg?v=7",
    imageWhite: "assets/official/led-spot-6w.jpg?v=7",
    imageRog: "assets/official/led-spot-6w.jpg?v=7",
    gallery: [
      "assets/official/led-spot-6w.jpg?v=7",
      "assets/official/pdp/led-spot-6w/2.jpg?v=2",
      "assets/official/pdp/led-spot-6w/3.jpg?v=2",
      "assets/official/pdp/led-spot-6w/4.jpg?v=2",
    ],
    highlights: ["全鋁壓鑄鰭片散熱搭配 30° 進口聚光罩 · 中心照度實測 1480 LUX · 4cm 短身設計", "600lm 高亮度 · 原色光 Ra>85 · AC/DC 12V 專用 · 台灣原廠 2 年保固"],
    pdpBanners: [
      "assets/official/pdp/led-spot-6w/1.jpg?v=2",
      "assets/official/pdp/led-spot-6w/2.jpg?v=2",
      "assets/official/pdp/led-spot-6w/3.jpg?v=2",
      "assets/official/pdp/led-spot-6w/4.jpg?v=2",
      "assets/official/pdp/led-spot-6w/5.jpg?v=2",
      "assets/official/pdp/led-spot-6w/6.jpg?v=2",
      "assets/official/pdp/led-spot-6w/7.jpg?v=2",
    ],
    specs: [
      { label: "額定功率 / 光通量", value: "6W · 600lm · 中心照度實測 1480 LUX" },
      { label: "發光角度 / 尺寸", value: "聚光 30° · Ø49.5mm × 高 40mm（全鋁散熱）" },
      { label: "適用電壓 / 色溫", value: "AC/DC 12V · 白光 6000K / 黃光 3000K · 顯色指數 Ra>80" },
      { label: "原廠保固", value: "台灣原廠 2 年保固" },
    ],
  },
];

let currentLang = "zh";
let currentSlide = 0;
let currentCategory = "all";
let currentSort = "latest";
let searchQuery = "";
let slideTimer = null;

function getCardImage(p) {
  const grid = document.getElementById("productGrid");
  const isHomeFeatured = !!(grid && grid.hasAttribute("data-featured-ids"));
  if (isHomeFeatured && p.id === "led-commercial") return p.imageDark;
  if (p.category === "led") return p.imageWhite || p.imageDark;
  const tone = document.body.getAttribute("data-stage-tone") || "white";
  return tone === "white" ? p.imageWhite : p.imageDark;
}

function getDetailHref(id) {
  const isRog = document.body.classList.contains("rog-edition");
  return isRog ? `kissquiet-product.html?id=${id}` : `product.html?id=${id}`;
}

function applyLanguage() {
  const dict = I18N[currentLang] || I18N.en;
  const HERO_I18N = {
    zh: {
      hero1Cta: "探索 AIBARZA 1616W →",
      hero2Title: "SILENT G3<br/>金牌全模組 650W – 1000W",
      hero2Desc: "黑白雙色全模組 · ATX 3.1 & PCIe 5.1 · 7 年 / 10 年原廠保固",
      hero2Cta: "探索 SILENT G3 →",
      hero3Title: "MEGA-B II<br/>銅牌直出壓紋線 450W – 750W",
      hero3Desc: "全日系電解電容 · 壓紋線設計 · 5 年原廠保固",
      hero3Cta: "探索 MEGA-B II →",
      hero4Title: "SILENT GX3<br/>金牌直出壓紋線 650W – 850W",
      hero4Desc: "直出壓紋線 · 黑白雙色機身 · 雙金認證 ATX 3.1 & PCIe 5.1 · 5 年原廠保固",
      hero4Cta: "探索 SILENT GX3 →",
      hero5Title: "ARES 白金牌旗艦<br/>1000W – 1300W",
      hero5Desc: "立體雙面蜂巢高風流網孔 · 全模組壓紋扁線 · 全日系 105°C 電容",
      hero5Cta: "探索 ARES 白金牌 →",
      heroLedTitle: "LED 節能照明全系列<br/>燈泡 · 崁燈 · IP66 投光燈",
      heroLedDesc: "全鋁散熱燈泡 · 高顯指 Ra≥85 崁燈 · 軌道燈 · T8/T5 燈管 · Bridgelux IP66 防水投光燈",
      heroLedCta: "探索 LED 照明全系列 →",
    },
    en: {
      hero1Cta: "Explore AIBARZA 1616W →",
      hero2Title: "SILENT G3 Gold Modular<br/>650W – 1000W",
      hero2Desc: "Black & White Full-Modular · ATX 3.1 & PCIe 5.1 · 7 / 10-Year Warranty",
      hero2Cta: "Explore SILENT G3 →",
      hero3Title: "MEGA-B II Bronze Embossed Cable<br/>450W – 750W",
      hero3Desc: "Full Japanese Capacitors · Embossed Cable · 5-Year Warranty",
      hero3Cta: "Explore MEGA-B II →",
      hero4Title: "SILENT GX3 Gold<br/>Embossed Cable 650W – 850W",
      hero4Desc: "Embossed Cable · Black & White · ATX 3.1 & PCIe 5.1 · 5-Year Warranty",
      hero4Cta: "Explore SILENT GX3 →",
      hero5Title: "ARES Platinum Flagship<br/>1000W – 1300W",
      hero5Desc: "3D Dual-Sided Honeycomb Airflow · Full-Modular Embossed · 105°C Japanese Caps",
      hero5Cta: "Explore ARES Platinum →",
      heroLedTitle: "Full LED Lighting Lineup<br/>LED Bulb · Downlight · IP66 Floodlight",
      heroLedDesc: "Aluminum-Fin LED Bulbs · High-CRI Recessed Downlights · Track Lights · T8/T5 Tubes · Bridgelux IP66",
      heroLedCta: "Explore All LED Lighting →",
    },
    ja: {
      hero1Cta: "AIBARZA 1616W を見る →",
      hero2Title: "SILENT G3 Gold フルモジュラー<br/>650W – 1000W",
      hero2Desc: "ブラック＆ホワイト・ATX 3.1 & PCIe 5.1・7年 / 10年保証",
      hero2Cta: "SILENT G3 を見る →",
      hero3Title: "MEGA-B II ブロンズ<br/>エンボスケーブル 450W – 750W",
      hero3Desc: "日本製コンデンサ100%採用・エンボス加工ケーブル・5年保証",
      hero3Cta: "MEGA-B II を見る →",
      hero4Title: "SILENT GX3 ゴールド<br/>エンボスケーブル 650W – 850W",
      hero4Desc: "エンボス加工ケーブル・白黒2色・ATX 3.1 & PCIe 5.1・5年保証",
      hero4Cta: "SILENT GX3 を見る →",
      hero5Title: "ARES Platinum フラッグシップ<br/>1000W – 1300W",
      hero5Desc: "立体ハニカム通気メッシュ・フルモジュラー・日本製105°Cコンデンサ",
      hero5Cta: "ARES Platinum を見る →",
      heroLedTitle: "LED 照明フルラインナップ<br/>電球・ダウンライト・IP66 投光器",
      heroLedDesc: "アルミ放熱LED電球・高演色Ra≥85ダウンライト・ダクトレール・T8/T5直管・IP66防水投光器",
      heroLedCta: "すべての LED 照明を見る →",
    },
    de: {
      hero1Cta: "AIBARZA 1616W entdecken →",
      hero2Title: "SILENT G3 Gold Vollmodular<br/>650W – 1000W",
      hero2Desc: "Schwarz & Weiß Vollmodular · ATX 3.1 & PCIe 5.1 · 7 / 10 Jahre Garantie",
      hero2Cta: "SILENT G3 entdecken →",
      hero3Title: "MEGA-B II Bronze<br/>Geprägte Kabel 450W – 750W",
      hero3Desc: "100% Japanische Kondensatoren · Geprägte Kabel · 5 Jahre Garantie",
      hero3Cta: "MEGA-B II entdecken →",
      hero4Title: "SILENT GX3 Gold<br/>Geprägte Kabel 650W – 850W",
      hero4Desc: "Geprägte Kabel · Schwarz & Weiß · ATX 3.1 & PCIe 5.1 · 5 Jahre Garantie",
      hero4Cta: "SILENT GX3 entdecken →",
      hero5Title: "ARES Platinum Flaggschiff<br/>1000W – 1300W",
      hero5Desc: "3D-Waben-Luftstrom · Vollmodular · 105°C Japan-Kondensatoren",
      hero5Cta: "ARES Platinum entdecken →",
      heroLedTitle: "Komplette LED-Beleuchtungsserie<br/>LED-Birne · Downlight · IP66 Strahler",
      heroLedDesc: "Alu-Kühlkörper LED-Birnen · High-CRI Einbau-Downlights · Stromschienenstrahler · T8/T5 · IP66",
      heroLedCta: "Alle LED-Produkte entdecken →",
    },
    fr: {
      hero1Cta: "Découvrir AIBARZA 1616W →",
      hero2Title: "SILENT G3 Gold Modulaire<br/>650W – 1000W",
      hero2Desc: "Noir & Blanc Full-Modulaire · ATX 3.1 & PCIe 5.1 · Garantie 7 / 10 ans",
      hero2Cta: "Découvrir SILENT G3 →",
      hero3Title: "MEGA-B II Bronze<br/>Câbles Gaufrés 450W – 750W",
      hero3Desc: "Condensateurs 100% Japonais · Câbles Gaufrés · Garantie 5 ans",
      hero3Cta: "Découvrir MEGA-B II →",
      hero4Title: "SILENT GX3 Gold<br/>Câbles Gaufrés 650W – 850W",
      hero4Desc: "Câbles Gaufrés · Noir & Blanc · ATX 3.1 & PCIe 5.1 · Garantie 5 ans",
      hero4Cta: "Découvrir SILENT GX3 →",
      hero5Title: "ARES Platinum Fleuron<br/>1000W – 1300W",
      hero5Desc: "Grille Nid d'Abeille 3D · Full-Modulaire · Condensateurs 105°C",
      hero5Cta: "Découvrir ARES Platinum →",
      heroLedTitle: "Gamme Complète d'Éclairage LED<br/>Ampoule · Spot Encastré · Projecteur IP66",
      heroLedDesc: "Ampoules LED alu · Downlights High-CRI · Spots sur rail · Tubes T8/T5 · Projecteurs Bridgelux IP66",
      heroLedCta: "Découvrir toute la gamme LED →",
    },
    es: {
      hero1Cta: "Explorar AIBARZA 1616W →",
      hero2Title: "SILENT G3 Gold Modular<br/>650W – 1000W",
      hero2Desc: "Blanco y Negro Modular · ATX 3.1 & PCIe 5.1 · Garantía 7 / 10 años",
      hero2Cta: "Explorar SILENT G3 →",
      hero3Title: "MEGA-B II Bronze<br/>Cables Gofrados 450W – 750W",
      hero3Desc: "Condensadores 100% Japoneses · Cables Gofrados · Garantía 5 años",
      hero3Cta: "Explorar MEGA-B II →",
      hero4Title: "SILENT GX3 Gold<br/>Cables Gofrados 650W – 850W",
      hero4Desc: "Cables Gofrados · Blanco y Negro · ATX 3.1 & PCIe 5.1 · Garantía 5 años",
      hero4Cta: "Explorar SILENT GX3 →",
      hero5Title: "ARES Platinum Buque Insignia<br/>1000W – 1300W",
      hero5Desc: "Flujo Panal 3D · Modular · Condensadores Japoneses 105°C",
      hero5Cta: "Explorar ARES Platinum →",
      heroLedTitle: "Línea Completa de Iluminación LED<br/>Bombilla · Downlight · Foco IP66",
      heroLedDesc: "Bombillas LED aluminio · Downlights High-CRI · Focos de carril · Tubos T8/T5 · Proyectores IP66",
      heroLedCta: "Explorar toda la línea LED →",
    },
    it: {
      hero1Cta: "Scopri AIBARZA 1616W →",
      hero2Title: "SILENT G3 Gold Modulare<br/>650W – 1000W",
      hero2Desc: "Nero & Bianco Full-Modulare · ATX 3.1 & PCIe 5.1 · Garanzia 7 / 10 anni",
      hero2Cta: "Scopri SILENT G3 →",
      hero3Title: "MEGA-B II Bronze<br/>Cavi Goffrati 450W – 750W",
      hero3Desc: "Condensatori 100% Giapponesi · Cavi Goffrati · Garanzia 5 anni",
      hero3Cta: "Scopri MEGA-B II →",
      hero4Title: "SILENT GX3 Gold<br/>Cavi Goffrati 650W – 850W",
      hero4Desc: "Cavi Goffrati · Nero & Bianco · ATX 3.1 & PCIe 5.1 · Garanzia 5 anni",
      hero4Cta: "Scopri SILENT GX3 →",
      hero5Title: "ARES Platinum Top di Gamma<br/>1000W – 1300W",
      hero5Desc: "Flusso Nido d'Ape 3D · Modulare · Condensatori 105°C Giapponesi",
      hero5Cta: "Scopri ARES Platinum →",
      heroLedTitle: "Gamma Completa Illuminazione LED<br/>Lampadina · Downlight · Faro IP66",
      heroLedDesc: "Lampadine LED alluminio · Downlight High-CRI · Faretti binario · Tubi T8/T5 · Proiettori IP66",
      heroLedCta: "Scopri tutta la gamma LED →",
    },
  };
  const hDict = HERO_I18N[currentLang] || HERO_I18N.en;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (hDict[key]) el.textContent = hDict[key];
    else if (dict[key]) el.textContent = dict[key];
  });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (hDict[key]) el.innerHTML = hDict[key];
  });
  const langBtn = document.getElementById("langToggle");
  if (langBtn) langBtn.textContent = currentLang === "zh" ? "CH" : currentLang.toUpperCase();
  const langSel = document.getElementById("langSelect");
  if (langSel) langSel.value = currentLang;
  const FOOTER_I18N = {
    zh: { "關於我們": "關於我們", "支援與服務": "支援與服務", "產品系列": "產品系列", "資源中心": "資源中心", "全球銷售據點": "全球銷售據點", "品牌歷程": "品牌歷程", "ECO 節能理念": "ECO 節能理念", "聯絡我們": "聯絡我們", "PSU 瓦數計算機": "PSU 瓦數計算機", "產品保固註冊": "產品保固註冊", "原廠保固政策": "原廠保固政策", "RMA 技術支援": "RMA 技術支援", "官方商城": "官方商城", "電源供應器": "電源供應器", "LED 節能照明": "LED 節能照明", "LED 照明": "LED 照明", "經銷詢價": "經銷詢價", "關於 KISS QUIET": "關於 KISS QUIET", "首頁": "首頁", "原廠保固": "原廠保固", "經典版": "經典版", "電競旗艦版": "電競旗艦版", "曜黑 (AI 光影台)": "曜黑 (AI 光影台)", "冷灰": "冷灰", "純白": "純白", "亞洲 Asia": "亞洲 Asia", "歐洲 Europe": "歐洲 Europe", "美洲 Americas": "美洲 Americas", "非洲 Africa": "非洲 Africa", "大洋洲 Oceania": "大洋洲 Oceania", "最新新聞與技術知識中心": "最新新聞與技術知識中心", "常見問題 FAQ": "常見問題 FAQ", "官方 LINE 客服": "官方 LINE 客服", "使用條款 · 隱私權政策": "使用條款 · 隱私權政策" },
    en: { "關於我們": "About Us", "支援與服務": "Support & Service", "產品系列": "Products", "資源中心": "Resources", "全球銷售據點": "Where to Buy", "品牌歷程": "Brand Story", "ECO 節能理念": "ECO Philosophy", "聯絡我們": "Contact Us", "PSU 瓦數計算機": "PSU Calculator", "產品保固註冊": "Warranty Registration", "原廠保固政策": "Warranty Policy", "RMA 技術支援": "RMA Support", "官方商城": "Official Online Store", "電源供應器": "Power Supplies", "LED 節能照明": "LED Lighting", "LED 照明": "LED Lighting", "經銷詢價": "Distributor Inquiry", "關於 KISS QUIET": "About KISS QUIET", "首頁": "Home", "原廠保固": "Warranty", "經典版": "Classic Edition", "電競旗艦版": "Gaming Edition", "曜黑 (AI 光影台)": "Obsidian Black", "冷灰": "Cool Gray", "純白": "Pure White", "亞洲 Asia": "Asia", "歐洲 Europe": "Europe", "美洲 Americas": "Americas", "非洲 Africa": "Africa", "大洋洲 Oceania": "Oceania", "最新新聞與技術知識中心": "News & Tech Center", "常見問題 FAQ": "FAQ", "官方 LINE 客服": "Official LINE Support", "使用條款 · 隱私權政策": "Terms of Use · Privacy Policy" },
    ja: { "關於我們": "企業情報", "支援與服務": "サポート＆保証", "產品系列": "製品ラインナップ", "資源中心": "リソース", "全球銷售據點": "販売拠点", "品牌歷程": "ブランドヒストリー", "ECO 節能理念": "ECO 省エネ理念", "聯絡我們": "お問い合わせ", "PSU 瓦數計算機": "PSU 容量計算", "產品保固註冊": "製品保証登録", "原廠保固政策": "メーカー保証規定", "RMA 技術支援": "RMA 修理サポート", "官方商城": "公式ストア", "電源供應器": "電源ユニット", "LED 節能照明": "LED 照明", "LED 照明": "LED 照明", "經銷詢價": "法人・代理店窓口", "關於 KISS QUIET": "KISS QUIET について", "首頁": "ホーム", "原廠保固": "製品保証", "經典版": "クラシック版", "電競旗艦版": "ゲーミング版", "曜黑 (AI 光影台)": "ブラック", "冷灰": "クールグレー", "純白": "ピュアホワイト", "亞洲 Asia": "アジア", "歐洲 Europe": "ヨーロッパ", "美洲 Americas": "アメリカ", "非洲 Africa": "アフリカ", "大洋洲 Oceania": "オセアニア", "最新新聞與技術知識中心": "最新ニュース＆技術センター", "常見問題 FAQ": "よくある質問 FAQ", "官方 LINE 客服": "公式 LINE サポート", "使用條款 · 隱私權政策": "利用規約・プライバシーポリシー" },
    de: { "關於我們": "Über uns", "支援與服務": "Support & Service", "產品系列": "Produkte", "資源中心": "Ressourcen", "全球銷售據點": "Vertriebsstandorte", "品牌歷程": "Markengeschichte", "ECO 節能理念": "ECO-Philosophie", "聯絡我們": "Kontakt", "PSU 瓦數計算機": "PSU-Rechner", "產品保固註冊": "Garantieregistrierung", "原廠保固政策": "Garantiebedingungen", "RMA 技術支援": "RMA-Support", "官方商城": "Offizieller Shop", "電源供應器": "Netzteile", "LED 節能照明": "LED-Beleuchtung", "LED 照明": "LED-Beleuchtung", "經銷詢價": "Händleranfrage", "關於 KISS QUIET": "Über KISS QUIET", "首頁": "Startseite", "原廠保固": "Garantie", "經典版": "Classic-Edition", "電競旗艦版": "Gaming-Edition", "曜黑 (AI 光影台)": "Obsidianschwarz", "冷灰": "Kühlgrau", "純白": "Reinweiß", "亞洲 Asia": "Asien", "歐洲 Europe": "Europa", "美洲 Americas": "Amerika", "非洲 Africa": "Afrika", "大洋洲 Oceania": "Ozeanien", "最新新聞與技術知識中心": "News & Technik-Center", "常見問題 FAQ": "Häufige Fragen (FAQ)", "官方 LINE 客服": "Offizieller LINE-Support", "使用條款 · 隱私權政策": "Nutzungsbedingungen · Datenschutz" },
    fr: { "關於我們": "À propos", "支援與服務": "Support & Garantie", "產品系列": "Produits", "資源中心": "Ressources", "全球銷售據點": "Points de vente", "品牌歷程": "Histoire", "ECO 節能理念": "Philosophie ECO", "聯絡我們": "Contact", "PSU 瓦數計算機": "Calculateur PSU", "產品保固註冊": "Enregistrement Garantie", "原廠保固政策": "Politique de garantie", "RMA 技術支援": "Support RMA", "官方商城": "Boutique Officielle", "電源供應器": "Alimentations", "LED 節能照明": "Éclairage LED", "LED 照明": "Éclairage LED", "經銷詢價": "Demande Distributeur", "關於 KISS QUIET": "À propos de KISS QUIET", "首頁": "Accueil", "原廠保固": "Garantie", "經典版": "Édition Classique", "電競旗艦版": "Édition Gaming", "曜黑 (AI 光影台)": "Noir Obsidienne", "冷灰": "Gris Froid", "純白": "Blanc Pur", "亞洲 Asia": "Asie", "歐洲 Europe": "Europe", "美洲 Americas": "Amériques", "非洲 Africa": "Afrique", "大洋洲 Oceania": "Océanie", "最新新聞與技術知識中心": "Actualités & Centre Tech", "常見問題 FAQ": "Foire aux questions (FAQ)", "官方 LINE 客服": "Support officiel LINE", "使用條款 · 隱私權政策": "Conditions d'utilisation · Confidentialité" },
    es: { "關於我們": "Nosotros", "支援與服務": "Soporte y Garantía", "產品系列": "Productos", "資源中心": "Recursos", "全球銷售據點": "Dónde Comprar", "品牌歷程": "Historia", "ECO 節能理念": "Filosofía ECO", "聯絡我們": "Contacto", "PSU 瓦數計算機": "Calculadora PSU", "產品保固註冊": "Registro de Garantía", "原廠保固政策": "Política de garantía", "RMA 技術支援": "Soporte RMA", "官方商城": "Tienda Oficial", "電源供應器": "Fuentes de Poder", "LED 節能照明": "Iluminación LED", "LED 照明": "Iluminación LED", "經銷詢價": "Consulta Distribuidor", "關於 KISS QUIET": "Acerca de KISS QUIET", "首頁": "Inicio", "原廠保固": "Garantía", "經典版": "Edición Clásica", "電競旗艦版": "Edición Gaming", "曜黑 (AI 光影台)": "Negro Obsidiana", "冷灰": "Gris Frío", "純白": "Blanco Puro", "亞洲 Asia": "Asia", "歐洲 Europe": "Europa", "美洲 Americas": "América", "非洲 Africa": "África", "大洋洲 Oceania": "Oceanía", "最新新聞與技術知識中心": "Noticias y Centro Técnico", "常見問題 FAQ": "Preguntas Frecuentes (FAQ)", "官方 LINE 客服": "Soporte oficial LINE", "使用條款 · 隱私權政策": "Términos de uso · Privacidad" },
    it: { "關於我們": "Chi siamo", "支援與服務": "Supporto e Garanzia", "產品系列": "Prodotti", "資源中心": "Risorse", "全球銷售據點": "Dove Acquistare", "品牌歷程": "Storia del Brand", "ECO 節能理念": "Filosofia ECO", "聯絡我們": "Contatti", "PSU 瓦數計算機": "Calcolatore PSU", "產品保固註冊": "Registrazione Garanzia", "原廠保固政策": "Politica di garanzia", "RMA 技術支援": "Supporto RMA", "官方商城": "Negozio Ufficiale", "電源供應器": "Alimentatori", "LED 節能照明": "Illuminazione LED", "LED 照明": "Illuminazione LED", "經銷詢價": "Richiesta Distributore", "關於 KISS QUIET": "Info su KISS QUIET", "首頁": "Home", "原廠保固": "Garanzia", "經典版": "Edizione Classica", "電競旗艦版": "Edizione Gaming", "曜黑 (AI 光影台)": "Nero Ossidiana", "冷灰": "Grigio Freddo", "純白": "Bianco Puro", "亞洲 Asia": "Asia", "歐洲 Europe": "Europa", "美洲 Americas": "Americhe", "非洲 Africa": "Africa", "大洋洲 Oceania": "Oceania", "最新新聞與技術知識中心": "Notizie e Centro Tecnico", "常見問題 FAQ": "Domande Frequenti (FAQ)", "官方 LINE 客服": "Supporto ufficiale LINE", "使用條款 · 隱私權政策": "Termini d'uso · Privacy" },
  };
  if (typeof window.kqSyncShowroomI18n === "function") window.kqSyncShowroomI18n();
  const heroLedImg = document.getElementById("heroLedImg");
  if (heroLedImg) {
    if (!heroLedImg.src.includes("banner-led-scene-clean.jpg?v=2")) {
      heroLedImg.src = "assets/composites/banner-led-scene-clean.jpg?v=2";
    }
    if (typeof window.kqSyncLedVectorHero === "function") window.kqSyncLedVectorHero();
  }
  const fDict = FOOTER_I18N[currentLang] || FOOTER_I18N.en;
  document.querySelectorAll("footer h4, footer a, .footer-legal span, header a, .ed-pill, [data-i18n='navWarranty']").forEach((el) => {
    if (!el.dataset.origZh) el.dataset.origZh = el.textContent.trim();
    const mapped = fDict[el.dataset.origZh];
    if (mapped) el.textContent = mapped;
  });
  document.querySelectorAll(".tone-btn").forEach((btn) => {
    const sw = btn.querySelector(".tone-swatch");
    const txt = btn.textContent.trim();
    if (!btn.dataset.origZh) btn.dataset.origZh = txt;
    const mapped = fDict[btn.dataset.origZh];
    if (mapped && sw) {
      btn.innerHTML = "";
      btn.appendChild(sw);
      btn.appendChild(document.createTextNode(mapped));
    }
  });

  // Full ROG Homepage Multi-Language Auto-Translation (eliminates ALL leftover Chinese in EN/JA/DE/FR/ES/IT)
  if (document.body.classList.contains("rog-edition")) {
    const ROG_TXT = {
      en: {
        "探索我們的產品": "EXPLORE OUR PRODUCTS",
        "KISS QUIET 焦點產品": "KISS QUIET HIGHLIGHTS",
        "探索更多 ›": "EXPLORE MORE ›",
        "查看全部產品總覽 ›": "VIEW ALL PRODUCTS ›",
        "查看全部電源供應器 ›": "VIEW ALL POWER SUPPLIES ›",
        "查看全部 LED 照明 ›": "VIEW ALL LED LIGHTING ›",
        "註冊": "SIGN UP",
        "AIBARZA 鈦金牌": "AIBARZA Titanium",
        "ATX 3.1 & PCIe 5.1 · MIT 雙鈦金 AI 旗艦": "ATX 3.1 & PCIe 5.1 · MIT Dual Titanium AI Flagship",
        "ARES 白金牌": "ARES Platinum",
        "ATX 3.1 & PCIe 5.1 · 白金牌全模組壓紋扁線 · 10 年保固": "ATX 3.1 & PCIe 5.1 · Platinum Full-Modular Embossed · 10-Yr Warranty",
        "SILENT G3 金牌全模組": "SILENT G3 Gold Full-Modular",
        "ATX 3.1 & PCIe 5.1 全模組 · 650W–1000W · 7 年 / 10 年保固": "ATX 3.1 & PCIe 5.1 Full-Modular · 7 / 10-Yr Warranty",
        "SILENT GX3 金牌直出壓紋": "SILENT GX3 Gold Embossed Cable",
        "80 PLUS 金牌直出壓紋線 · 黑白雙色 · 5 年保固": "80 PLUS Gold Embossed Cable · Black & White · 5-Yr Warranty",
        "MEGA-B II 銅牌": "MEGA-B II Bronze",
        "80 PLUS 銅牌 · 全日系電解電容 · 5 年保固": "80 PLUS Bronze · 100% Japanese Capacitors · 5-Yr Warranty",
        "ELITE II 電源供應器": "ELITE II Power Supply",
        "獨家日系電容 · 6 大保護 · 3 年保固（1 年換新）": "Japanese Capacitors · 6-Way Protection · 3-Yr Warranty",
        "LED 感應投光燈": "LED Microwave Sensor Floodlight",
        "10W / 30W / 50W · 全鋁鰭高效散熱 · 智慧微波感應": "10W / 30W / 50W · Full-Aluminum Thermal Fins · Smart Microwave Sensor",
        "50W 調光調色 LED 吸頂燈": "50W Dimmable & Tunable LED Ceiling Light",
        "雪之光遙控款 · 無段調光調色 · 防塵防蚊防潮三防密封": "Snowlight Remote Edition · Stepless Dimming & CCT · Triple-Proof Sealed",
        "6W 聚光型 MR16 杯燈": "6W Focused MR16 LED Spotlight",
        "30° 精準聚焦 · 全鋁壓鑄散熱 · 1480 LUX 高亮度": "30° Precision Beam · Die-Cast Aluminum Cooling · 1480 LUX High Brightness",
        "全系列 LED 照明燈具": "Full-Series LED Lighting",
        "吸頂燈 · 平板燈 · 投光燈 · 軌道燈 · 燈泡 · 燈管": "Ceiling · Panel · Floodlight · Track · Bulb · Tube",
        "全面融合電競光影、頂部打光與鏡面反射，全系列產品": "Engineered for next-gen esports rigs and industrial precision — explore the complete lineup",
        "裝機瓦數試算": "PSU Wattage Calculator",
        "焦點產品": "HIGHLIGHTS",
      },
      ja: {
        "探索我們的產品": "製品ラインナップを見る",
        "裝機瓦數試算": "電源容量シミュレーター",
        "KISS QUIET 焦點產品": "KISS QUIET 注目製品",
        "探索更多 ›": "詳しく見る ›",
        "查看全部產品總覽 ›": "すべての製品を見る ›",
        "查看全部電源供應器 ›": "すべての電源ユニットを見る ›",
        "查看全部 LED 照明 ›": "すべての LED 照明を見る ›",
        "註冊": "登録",
        "AIBARZA 鈦金牌": "AIBARZA Titanium",
        "ATX 3.1 & PCIe 5.1 · MIT 雙鈦金 AI 旗艦": "ATX 3.1 & PCIe 5.1 · 台湾製デュアルTitanium AIフラッグシップ",
        "ARES 白金牌": "ARES Platinum",
        "ATX 3.1 & PCIe 5.1 · 白金牌全模組壓紋扁線 · 10 年保固": "ATX 3.1 & PCIe 5.1 · Platinumフルモジュラーエンボスケーブル · 10年保証",
        "SILENT G3 金牌全模組": "SILENT G3 Gold フルモジュラー",
        "ATX 3.1 & PCIe 5.1 全模組 · 650W–1000W · 7 年 / 10 年保固": "ATX 3.1 & PCIe 5.1 フルモジュラー · 650W–1000W · 7年 / 10年保証",
        "SILENT GX3 金牌直出壓紋": "SILENT GX3 Gold エンボスケーブル",
        "80 PLUS 金牌直出壓紋線 · 黑白雙色 · 5 年保固": "80 PLUS Gold エンボスケーブル · 黒・白2色 · 5年保証",
        "MEGA-B II 銅牌": "MEGA-B II Bronze",
        "80 PLUS 銅牌 · 全日系電解電容 · 5 年保固": "80 PLUS Bronze · 100%日本製コンデンサ · 5年保証",
        "ELITE II 電源供應器": "ELITE II 電源ユニット",
        "獨家日系電容 · 6 大保護 · 3 年保固（1 年換新）": "日本製コンデンサ · 6重保護回路 · 3年保証（1年交換）",
        "LED 感應投光燈": "LED マイクロ波センサー投光器",
        "10W / 30W / 50W · 全鋁鰭高效散熱 · 智慧微波感應": "10W / 30W / 50W · フルアルミ放熱フィン · マイクロ波センサー",
        "50W 調光調色 LED 吸頂燈": "50W 調光・調色 LED シーリングライト",
        "雪之光遙控款 · 無段調光調色 · 防塵防蚊防潮三防密封": "リモコン無段階調光・調色 · 防塵・防虫・防湿トリプル密閉",
        "6W 聚光型 MR16 杯燈": "6W 集光型 MR16 LED スポット電球",
        "30° 精準聚焦 · 全鋁壓鑄散熱 · 1480 LUX 高亮度": "30° 精密集光 · アルミダイカスト放熱 · 1480 LUX 高輝度",
        "全系列 LED 照明燈具": "LED 節能照明 全シリーズ",
        "吸頂燈 · 平板燈 · 投光燈 · 軌道燈 · 燈泡 · 燈管": "シーリング · パネル · 投光器 · ダクトレール · 電球 · 直管",
        "全面融合電競光影、頂部打光與鏡面反射，全系列產品": "次世代ゲーミングPCから産業用高精度照明まで、全ラインナップをご覧ください",
        "焦點產品": "注目製品",
      },
      de: {
        "探索我們的產品": "UNSERE PRODUKTE ENTDECKEN",
        "裝機瓦數試算": "Netzteil-Rechner",
        "KISS QUIET 焦點產品": "KISS QUIET HIGHLIGHTS",
        "探索更多 ›": "MEHR ERFAHREN ›",
        "查看全部產品總覽 ›": "ALLE PRODUKTE ANSEHEN ›",
        "查看全部電源供應器 ›": "ALLE NETZTEILE ANSEHEN ›",
        "查看全部 LED 照明 ›": "ALLE LED-LEUCHTEN ANSEHEN ›",
        "註冊": "ANMELDEN",
        "AIBARZA 鈦金牌": "AIBARZA Titanium",
        "ATX 3.1 & PCIe 5.1 · MIT 雙鈦金 AI 旗艦": "ATX 3.1 & PCIe 5.1 · MIT Dual-Titanium AI-Flaggschiff",
        "ARES 白金牌": "ARES Platinum",
        "ATX 3.1 & PCIe 5.1 · 白金牌全模組壓紋扁線 · 10 年保固": "ATX 3.1 & PCIe 5.1 · Platinum Vollmodular Geprägte Kabel · 10 Jahre Garantie",
        "SILENT G3 金牌全模組": "SILENT G3 Gold Vollmodular",
        "ATX 3.1 & PCIe 5.1 全模組 · 650W–1000W · 7 年 / 10 年保固": "ATX 3.1 & PCIe 5.1 Vollmodular · 650W–1000W · 7 / 10 Jahre Garantie",
        "SILENT GX3 金牌直出壓紋": "SILENT GX3 Gold Geprägte Kabel",
        "80 PLUS 金牌直出壓紋線 · 黑白雙色 · 5 年保固": "80 PLUS Gold Geprägte Kabel · Schwarz & Weiß · 5 Jahre Garantie",
        "MEGA-B II 銅牌": "MEGA-B II Bronze",
        "80 PLUS 銅牌 · 全日系電解電容 · 5 年保固": "80 PLUS Bronze · 100% Japanische Kondensatoren · 5 Jahre Garantie",
        "ELITE II 電源供應器": "ELITE II Netzteil",
        "獨家日系電容 · 6 大保護 · 3 年保固（1 年換新）": "Japanische Kondensatoren · 6-fach Schutz · 3 Jahre Garantie",
        "LED 感應投光燈": "LED-Mikrowellensensor-Fluter",
        "10W / 30W / 50W · 全鋁鰭高效散熱 · 智慧微波感應": "10W / 30W / 50W · Vollaluminium-Kühlrippen · Mikrowellensensor",
        "50W 調光調色 LED 吸頂燈": "50W Dimmbare & CCT LED-Deckenleuchte",
        "雪之光遙控款 · 無段調光調色 · 防塵防蚊防潮三防密封": "Fernbedienung · Stufenloses Dimmen & CCT · Dreifach-Schutz",
        "6W 聚光型 MR16 杯燈": "6W Fokus-MR16 LED-Strahler",
        "30° 精準聚焦 · 全鋁壓鑄散熱 · 1480 LUX 高亮度": "30° Präzisionsstrahl · Druckguss-Alukühlung · 1480 LUX",
        "全系列 LED 照明燈具": "Komplette LED-Beleuchtungsserie",
        "吸頂燈 · 平板燈 · 投光燈 · 軌道燈 · 燈泡 · 燈管": "Decke · Panel · Fluter · Schiene · Birne · Röhre",
        "全面融合電競光影、頂部打光與鏡面反射，全系列產品": "Entwickelt für Next-Gen Gaming-Systeme und industrielle Präzision – das komplette Sortiment",
        "焦點產品": "HIGHLIGHTS",
      },
      fr: {
        "探索我們的產品": "DÉCOUVRIR NOS PRODUITS",
        "裝機瓦數試算": "Calculateur PSU",
        "KISS QUIET 焦點產品": "PRODUITS PHARES KISS QUIET",
        "探索更多 ›": "EN SAVOIR PLUS ›",
        "查看全部產品總覽 ›": "VOIR TOUS LES PRODUITS ›",
        "查看全部電源供應器 ›": "VOIR TOUTES LES ALIMENTATIONS ›",
        "查看全部 LED 照明 ›": "VOIR TOUT L'ÉCLAIRAGE LED ›",
        "註冊": "S'INSCRIRE",
        "AIBARZA 鈦金牌": "AIBARZA Titanium",
        "ATX 3.1 & PCIe 5.1 · MIT 雙鈦金 AI 旗艦": "ATX 3.1 & PCIe 5.1 · Fleuron IA Double Titanium MIT",
        "ARES 白金牌": "ARES Platinum",
        "ATX 3.1 & PCIe 5.1 · 白金牌全模組壓紋扁線 · 10 年保固": "ATX 3.1 & PCIe 5.1 · Platinum Modulaire Câbles Gaufrés · Garantie 10 ans",
        "SILENT G3 金牌全模組": "SILENT G3 Gold Modulaire",
        "ATX 3.1 & PCIe 5.1 全模組 · 650W–1000W · 7 年 / 10 年保固": "ATX 3.1 & PCIe 5.1 Modulaire · 650W–1000W · Garantie 7 / 10 ans",
        "SILENT GX3 金牌直出壓紋": "SILENT GX3 Gold Câbles Gaufrés",
        "80 PLUS 金牌直出壓紋線 · 黑白雙色 · 5 年保固": "80 PLUS Gold Câbles Gaufrés · Noir & Blanc · Garantie 5 ans",
        "MEGA-B II 銅牌": "MEGA-B II Bronze",
        "80 PLUS 銅牌 · 全日系電解電容 · 5 年保固": "80 PLUS Bronze · 100% Condensateurs Japonais · Garantie 5 ans",
        "ELITE II 電源供應器": "ELITE II Alimentation",
        "獨家日系電容 · 6 大保護 · 3 年保固（1 年換新）": "Condensateurs Japonais · 6 Protections · Garantie 3 ans",
        "LED 感應投光燈": "Projecteur LED à Détecteur Micro-ondes",
        "10W / 30W / 50W · 全鋁鰭高效散熱 · 智慧微波感應": "10W / 30W / 50W · Ailettes Tout Aluminium · Détecteur Micro-ondes",
        "50W 調光調色 LED 吸頂燈": "Plafonnier LED 50W Dimmable & CCT",
        "雪之光遙控款 · 無段調光調色 · 防塵防蚊防潮三防密封": "Télécommande · Variation Continue & CCT · Triple Étanchéité",
        "6W 聚光型 MR16 杯燈": "Spot LED MR16 Focalisé 6W",
        "30° 精準聚焦 · 全鋁壓鑄散熱 · 1480 LUX 高亮度": "Faisceau 30° · Fonte d'Aluminium · Haute Luminosité 1480 LUX",
        "全系列 LED 照明燈具": "Gamme Complète d'Éclairage LED",
        "吸頂燈 · 平板燈 · 投光燈 · 軌道燈 · 燈泡 · 燈管": "Plafonnier · Dalle · Projecteur · Rail · Ampoule · Tube",
        "全面融合電競光影、頂部打光與鏡面反射，全系列產品": "Conçu pour les configurations gaming nouvelle génération et la précision industrielle",
        "焦點產品": "PRODUITS PHARES",
      },
      es: {
        "探索我們的產品": "EXPLORA NUESTROS PRODUCTOS",
        "裝機瓦數試算": "Calculadora PSU",
        "KISS QUIET 焦點產品": "DESTACADOS KISS QUIET",
        "探索更多 ›": "EXPLORAR MÁS ›",
        "查看全部產品總覽 ›": "VER TODOS LOS PRODUCTOS ›",
        "查看全部電源供應器 ›": "VER TODAS LAS FUENTES ›",
        "查看全部 LED 照明 ›": "VER TODA LA ILUMINACIÓN LED ›",
        "註冊": "SUSCRIBIRSE",
        "AIBARZA 鈦金牌": "AIBARZA Titanium",
        "ATX 3.1 & PCIe 5.1 · MIT 雙鈦金 AI 旗艦": "ATX 3.1 y PCIe 5.1 · Insignia IA Doble Titanium MIT",
        "ARES 白金牌": "ARES Platinum",
        "ATX 3.1 & PCIe 5.1 · 白金牌全模組壓紋扁線 · 10 年保固": "ATX 3.1 y PCIe 5.1 · Platinum Modular Cables Gofrados · 10 Años Garantía",
        "SILENT G3 金牌全模組": "SILENT G3 Gold Modular",
        "ATX 3.1 & PCIe 5.1 全模組 · 650W–1000W · 7 年 / 10 年保固": "ATX 3.1 y PCIe 5.1 Modular · 650W–1000W · Garantía 7 / 10 Años",
        "SILENT GX3 金牌直出壓紋": "SILENT GX3 Gold Cables Gofrados",
        "80 PLUS 金牌直出壓紋線 · 黑白雙色 · 5 年保固": "80 PLUS Gold Cables Gofrados · Negro y Blanco · Garantía 5 Años",
        "MEGA-B II 銅牌": "MEGA-B II Bronze",
        "80 PLUS 銅牌 · 全日系電解電容 · 5 年保固": "80 PLUS Bronze · 100% Condensadores Japoneses · Garantía 5 Años",
        "ELITE II 電源供應器": "ELITE II Fuente de Poder",
        "獨家日系電容 · 6 大保護 · 3 年保固（1 年換新）": "Condensadores Japoneses · 6 Protecciones · Garantía 3 Años",
        "LED 感應投光燈": "Foco LED con Sensor de Microondas",
        "10W / 30W / 50W · 全鋁鰭高效散熱 · 智慧微波感應": "10W / 30W / 50W · Aletas de Aluminio · Sensor de Microondas",
        "50W 調光調色 LED 吸頂燈": "Plafón LED 50W Regulable y CCT",
        "雪之光遙控款 · 無段調光調色 · 防塵防蚊防潮三防密封": "Control Remoto · Atenuación Continua y CCT · Triple Protección",
        "6W 聚光型 MR16 杯燈": "Foco LED MR16 Concentrado 6W",
        "30° 精準聚焦 · 全鋁壓鑄散熱 · 1480 LUX 高亮度": "Haz de 30° · Aluminio Fundido · Alta Luminosidad 1480 LUX",
        "全系列 LED 照明燈具": "Línea Completa de Iluminación LED",
        "吸頂燈 · 平板燈 · 投光燈 · 軌道燈 · 燈泡 · 燈管": "Plafón · Panel · Foco · Carril · Bombilla · Tubo",
        "全面融合電競光影、頂部打光與鏡面反射，全系列產品": "Diseñado para equipos gaming de nueva generación y precisión industrial",
        "焦點產品": "DESTACADOS",
      },
      it: {
        "探索我們的產品": "ESPLORA I NOSTRI PRODOTTI",
        "裝機瓦數試算": "Calcolatore PSU",
        "KISS QUIET 焦點產品": "IN EVIDENZA KISS QUIET",
        "探索更多 ›": "SCOPRI DI PIÙ ›",
        "查看全部產品總覽 ›": "VEDI TUTTI I PRODOTTI ›",
        "查看全部電源供應器 ›": "VEDI TUTTI GLI ALIMENTATORI ›",
        "查看全部 LED 照明 ›": "VEDI TUTTA L'ILLUMINAZIONE LED ›",
        "註冊": "ISCRIVITI",
        "AIBARZA 鈦金牌": "AIBARZA Titanium",
        "ATX 3.1 & PCIe 5.1 · MIT 雙鈦金 AI 旗艦": "ATX 3.1 e PCIe 5.1 · Flagship IA Doppio Titanium MIT",
        "ARES 白金牌": "ARES Platinum",
        "ATX 3.1 & PCIe 5.1 · 白金牌全模組壓紋扁線 · 10 年保固": "ATX 3.1 e PCIe 5.1 · Platinum Modulare Cavi Goffrati · Garanzia 10 Anni",
        "SILENT G3 金牌全模組": "SILENT G3 Gold Modulare",
        "ATX 3.1 & PCIe 5.1 全模組 · 650W–1000W · 7 年 / 10 年保固": "ATX 3.1 e PCIe 5.1 Modulare · 650W–1000W · Garanzia 7 / 10 Anni",
        "SILENT GX3 金牌直出壓紋": "SILENT GX3 Gold Cavi Goffrati",
        "80 PLUS 金牌直出壓紋線 · 黑白雙色 · 5 年保固": "80 PLUS Gold Cavi Goffrati · Nero e Bianco · Garanzia 5 Anni",
        "MEGA-B II 銅牌": "MEGA-B II Bronze",
        "80 PLUS 銅牌 · 全日系電解電容 · 5 年保固": "80 PLUS Bronze · 100% Condensatori Giapponesi · Garanzia 5 Anni",
        "ELITE II 電源供應器": "ELITE II Alimentatore",
        "獨家日系電容 · 6 大保護 · 3 年保固（1 年換新）": "Condensatori Giapponesi · 6 Protezioni · Garanzia 3 Anni",
        "LED 感應投光燈": "Faro LED con Sensore a Microonde",
        "10W / 30W / 50W · 全鋁鰭高效散熱 · 智慧微波感應": "10W / 30W / 50W · Alette in Alluminio · Sensore a Microonde",
        "50W 調光調色 LED 吸頂燈": "Plafoniera LED 50W Dimmerabile e CCT",
        "雪之光遙控款 · 無段調光調色 · 防塵防蚊防潮三防密封": "Telecomando · Dimmerazione Continua e CCT · Tripla Protezione",
        "6W 聚光型 MR16 杯燈": "Faretto LED MR16 Focalizzato 6W",
        "30° 精準聚焦 · 全鋁壓鑄散熱 · 1480 LUX 高亮度": "Fascio 30° · Alluminio Pressofuso · Alta Luminosità 1480 LUX",
        "全系列 LED 照明燈具": "Gamma Completa Illuminazione LED",
        "吸頂燈 · 平板燈 · 投光燈 · 軌道燈 · 燈泡 · 燈管": "Plafoniera · Pannello · Faro · Binario · Lampadina · Tubo",
        "全面融合電競光影、頂部打光與鏡面反射，全系列產品": "Progettato per PC gaming di nuova generazione e precisione industriale",
        "焦點產品": "IN EVIDENZA",
      },
    };
    const rMap = ROG_TXT[currentLang] || (currentLang === "zh" ? null : ROG_TXT.en);
    document.querySelectorAll(".rog-section-title, .rog-explore-white h2, .rog-explore-white > .container > p, .rog-explore-white .btn-rog-grad, .rog-highlights-title span, .rog-series-body h3, .rog-series-body span, .rog-article-body .rog-cat-slash, .rog-article-body h3, .rog-view-all a, .rog-newsletter button").forEach((el) => {
      if (!el.dataset.origZh) el.dataset.origZh = el.dataset.kqOrigZh || el.textContent.trim();
      if (currentLang === "zh") {
        el.textContent = el.dataset.kqOrigZh || el.dataset.origZh;
      } else {
        const mapped = (rMap && rMap[el.dataset.origZh]) || ROG_TXT.en[el.dataset.origZh];
        if (mapped) el.textContent = mapped;
      }
    });
    const storyP = document.querySelector(".rog-story-right p");
    if (storyP) {
      if (!storyP.dataset.origZh) storyP.dataset.origZh = storyP.textContent.trim();
      storyP.textContent = currentLang === "zh" ? storyP.dataset.origZh : (dict.aboutBannerBody || I18N.en.aboutBannerBody);
    }
    const newsInput = document.querySelector(".rog-newsletter input[type='email']");
    if (newsInput) {
      const phMap = { zh: "輸入電子郵件地址", en: "Enter your email address", ja: "メールアドレスを入力", de: "E-Mail-Adresse eingeben", fr: "Entrez votre e-mail", es: "Ingrese su correo electrónico", it: "Inserisci la tua email" };
      newsInput.placeholder = phMap[currentLang] || phMap.en;
    }
    const hqDiv = document.querySelector(".rog-footer .container > div[style*='padding:4px 0']");
    if (hqDiv) {
      if (!hqDiv.dataset.origZh) hqDiv.dataset.origZh = hqDiv.textContent.trim();
      hqDiv.textContent = currentLang === "zh" ? hqDiv.dataset.origZh : "Kiss Quiet · No. 550, Sec. 3, Jiayuan Rd., Shulin Dist., New Taipei City 23854, Taiwan · Tel: +886-2-8970-1320";
    }
    const footBotSpans = document.querySelectorAll(".rog-footer-bottom span");
    if (footBotSpans.length >= 2) {
      const langLabelMap = { zh: "Taiwan / 繁體中文", en: "Global / English", ja: "Japan / 日本語", de: "Deutschland / Deutsch", fr: "France / Français", es: "España / Español", it: "Italia / Italiano" };
      const legalMap = {
        zh: "使用條款 · 隱私權保護政策 · Copyright 2026 © Kiss Quiet All Rights Reserved",
        en: "Terms of Use · Privacy Policy · Copyright 2026 © Kiss Quiet All Rights Reserved",
        ja: "利用規約 · プライバシーポリシー · Copyright 2026 © Kiss Quiet All Rights Reserved",
        de: "Nutzungsbedingungen · Datenschutz · Copyright 2026 © Kiss Quiet All Rights Reserved",
        fr: "Conditions d'utilisation · Confidentialité · Copyright 2026 © Kiss Quiet All Rights Reserved",
        es: "Términos de uso · Política de privacidad · Copyright 2026 © Kiss Quiet All Rights Reserved",
        it: "Termini d'uso · Privacy · Copyright 2026 © Kiss Quiet All Rights Reserved",
      };
      footBotSpans[0].textContent = langLabelMap[currentLang] || langLabelMap.en;
      footBotSpans[1].textContent = legalMap[currentLang] || legalMap.en;
    }
  }

  // Translate Product Detail Page section headings & buttons across all 7 languages
  const PDP_I18N = {
    zh: { "技術規格": "技術規格", "產品特色": "產品特色", "產品介紹": "產品介紹", "立即詢價": "立即詢價", "← 返回產品列表": "← 返回產品列表", "查看原廠保固條款": "查看原廠保固條款" },
    en: { "技術規格": "Technical Specifications", "產品特色": "Key Features", "產品介紹": "Product Overview", "立即詢價": "Inquire Now", "← 返回產品列表": "← Back to Products", "查看原廠保固條款": "Warranty Policy" },
    ja: { "技術規格": "製品仕様", "產品特色": "主な特長", "產品介紹": "製品概要", "立即詢價": "お問い合わせ", "← 返回產品列表": "← 製品一覧へ戻る", "查看原廠保固條款": "メーカー保証規定" },
    de: { "技術規格": "Technische Daten", "產品特色": "Hauptmerkmale", "產品介紹": "Produktübersicht", "立即詢價": "Jetzt anfragen", "← 返回產品列表": "← Zurück zur Übersicht", "查看原廠保固條款": "Garantiebedingungen" },
    fr: { "技術規格": "Spécifications Techniques", "產品特色": "Caractéristiques", "產品介紹": "Présentation", "立即詢價": "Nous contacter", "← 返回產品列表": "← Retour aux produits", "查看原廠保固條款": "Politique de garantie" },
    es: { "技術規格": "Especificaciones Técnicas", "產品特色": "Características", "產品介紹": "Descripción", "立即詢價": "Consultar ahora", "← 返回產品列表": "← Volver a productos", "查看原廠保固條款": "Política de garantía" },
    it: { "技術規格": "Specifiche Tecniche", "產品特色": "Caratteristiche", "產品介紹": "Panoramica", "立即詢價": "Richiedi info", "← 返回產品列表": "← Torna ai prodotti", "查看原廠保固條款": "Politica di garanzia" },
  };
  const pDict = PDP_I18N[currentLang] || PDP_I18N.en;
  document.querySelectorAll("main h2, main h3, .cm-pdp-spec-title, .pdp-actions a, #kqPdpQuickNav a").forEach((el) => {
    if (!el.dataset.origZh) el.dataset.origZh = el.textContent.trim();
    const mapped = pDict[el.dataset.origZh];
    if (mapped) el.textContent = mapped;
  });

  renderCatalog();
  calculatePSU();
  if (window.kqLocalizeDom) window.kqLocalizeDom(currentLang);
  if (window.kqLocalizeLedUi) window.kqLocalizeLedUi(currentLang);
}

function goToSlide(idx) {
  const slides = document.querySelectorAll(".hero-slide");
  if (!slides.length) return;
  const dots = document.querySelectorAll(".dot-btn");
  currentSlide = (idx + slides.length) % slides.length;
  slides.forEach((s, i) => s.classList.toggle("active", i === currentSlide));
  dots.forEach((d, i) => d.classList.toggle("active", i === currentSlide));
  const counterEl = document.getElementById("rogSlideCounter");
  if (counterEl) counterEl.textContent = `0${currentSlide + 1}`;
}

function startCarousel() {
  const slides = document.querySelectorAll(".hero-slide");
  if (slides.length <= 1) return;
  if (slideTimer) clearInterval(slideTimer);
  slideTimer = setInterval(() => goToSlide(currentSlide + 1), 6000);
}

let currentLedSubcat = "all";

let currentPsuSubcat = "all";

function getPsuSubcat(id) {
  const s = (id || "").toLowerCase();
  if (s.includes("aibarza")) return "titanium";
  if (s.includes("ares") || s.includes("platinum")) return "platinum";
  if (s.includes("silent-g3") || s.includes("silent-gx3")) return "gold";
  if (s.includes("mega-b")) return "bronze";
  if (s.includes("elite")) return "entry";
  return "bronze";
}

function matchesPsuSpecFilters(p) {
  const bar = document.getElementById("psuSpecFilterBar");
  if (!bar) return true;
  const checked = Array.from(bar.querySelectorAll("input[data-psu-filter]:checked"));
  if (!checked.length) return true;
  const groups = { watt: [], feat: [] };
  checked.forEach((cb) => {
    const g = cb.getAttribute("data-psu-filter");
    if (groups[g]) groups[g].push(cb.value);
  });
  const blob = `${p.id} ${p.name} ${(p.subtitle && p.subtitle.zh) || ""} ${(p.subtitle && p.subtitle.en) || ""} ${(p.highlights || []).join(" ")} ${(p.specs || []).map((s) => `${s.label} ${s.value}`).join(" ")}`.toLowerCase();
  if (groups.watt.length) {
    const nums = Array.from(blob.matchAll(/(\d{3,4})\s*w\b/g)).map((m) => Number(m[1]));
    const okW = groups.watt.some((b) => {
      if (b === "w400") return nums.some((w) => w >= 350 && w <= 650);
      if (b === "w750") return nums.some((w) => w >= 700 && w <= 850);
      if (b === "w1000") return nums.some((w) => w >= 950 && w <= 1350);
      if (b === "w1600") return nums.some((w) => w >= 1500);
      return false;
    });
    if (!okW) return false;
  }
  if (groups.feat.length) {
    const okF = groups.feat.some((v) => {
      if (v === "atx31") return blob.includes("atx 3.1") || blob.includes("pcie 5.1") || blob.includes("12v-2x6");
      if (v === "modular") return blob.includes("全模組") || blob.includes("full modular") || blob.includes("modular");
      if (v === "nonmod") return !(blob.includes("全模組") || blob.includes("full modular") || blob.includes("modular"));
      return false;
    });
    if (!okF) return false;
  }
  return true;
}

function matchesLedSpecFilters(p) {
  const bar = document.getElementById("ledSpecFilterBar");
  if (!bar) return true;
  const checked = Array.from(bar.querySelectorAll("input[data-led-filter]:checked"));
  if (!checked.length) return true;
  const groups = { watt: [], ip: [], feat: [] };
  checked.forEach((cb) => {
    const g = cb.getAttribute("data-led-filter");
    if (groups[g]) groups[g].push(cb.value);
  });
  const blob = `${p.id} ${p.name} ${(p.subtitle && p.subtitle.zh) || ""} ${(p.subtitle && p.subtitle.en) || ""} ${(p.highlights || []).join(" ")} ${(p.specs || []).map((s) => `${s.label} ${s.value}`).join(" ")}`.toLowerCase();
  if (groups.watt.length) {
    const nums = Array.from(blob.matchAll(/(\d+)\s*w\b/g)).map((m) => Number(m[1]));
    const okW = groups.watt.some((bucket) => {
      if (bucket === "low") return nums.some((w) => w <= 10);
      if (bucket === "mid") return nums.some((w) => w >= 11 && w <= 25);
      if (bucket === "high") return nums.some((w) => w >= 26 && w <= 65);
      if (bucket === "ultra") return nums.some((w) => w >= 70);
      return false;
    });
    if (!okW) return false;
  }
  if (groups.ip.length) {
    const okIp = groups.ip.some((v) => {
      if (v === "ip66") return blob.includes("ip66") || blob.includes("ip65");
      if (v === "ip55") return blob.includes("ip55") || blob.includes("三防");
      if (v === "indoor") return !blob.includes("ip66") && !blob.includes("ip65") && !blob.includes("ip55");
      return false;
    });
    if (!okIp) return false;
  }
  if (groups.feat.length) {
    const okF = groups.feat.some((v) => {
      if (v === "sensor") return blob.includes("感應") || blob.includes("雷達") || blob.includes("sensor") || blob.includes("radar");
      if (v === "dim") return blob.includes("三色") || blob.includes("調光") || blob.includes("遙控") || blob.includes("dim");
      if (v === "cri") return blob.includes("ra>") || blob.includes("高顯指") || blob.includes("cri") || blob.includes("ra90");
      if (v === "bsmi") return blob.includes("bsmi") || blob.includes("cns");
      return false;
    });
    if (!okF) return false;
  }
  return true;
}

function getLedSubcat(id) {
  if (id === "led-industrial" || id.startsWith("led-sensor-")) return "sensor";
  if (id === "led-flood-std" || id.startsWith("led-flood-")) return "flood";
  if (id.startsWith("led-downlight")) return "downlight";
  if (id.startsWith("led-ceiling")) return "ceiling";
  if (id === "led-panel") return "panel";
  if (id === "led-commercial" || id.startsWith("led-bulb-")) return "bulb";
  if (id === "led-candle") return "candle";
  if (id === "led-tube" || id.startsWith("led-tube-radar") || id === "led-tube-golden") return "t8";
  if (id === "led-tube-t5" || id.startsWith("led-tube-t5-")) return "t5";
  if (id === "led-track" || id.startsWith("led-track-")) return "track";
  if (id === "led-spot" || id.startsWith("led-spot-")) return "mr16";
  if (id.startsWith("led-strip")) return "strip";
  return "project";
}

function renderCatalog() {
  const rogPsuGrid = document.getElementById("rogPsuGrid");
  if (rogPsuGrid) {
    let psuList = PRODUCTS.filter((p) => p.category === "psu" && !p.shopOnly).sort((a, b) => a.rank - b.rank);
    if (currentPsuSubcat !== "all") {
      psuList = psuList.filter((p) => getPsuSubcat(p.id) === currentPsuSubcat);
    }
    psuList = psuList.filter((p) => matchesPsuSpecFilters(p));
    const tr = (s) => (window.kqTranslateText ? window.kqTranslateText(s, currentLang) : s);
    const viewSpecLabel = (I18N[currentLang] && I18N[currentLang].viewMore) || "View Specs";
    const cntEl = document.getElementById("psuCatCountText");
    if (cntEl) {
      cntEl.textContent = currentLang === "zh" ? `共 ${psuList.length} 款電源供應器` : `${psuList.length} Power Supplies`;
    }
    if (!psuList.length) {
      rogPsuGrid.innerHTML = `<p style="grid-column:1/-1;color:#94a3b8;text-align:center;padding:36px 0;">${
        currentLang === "zh" ? "找不到符合條件的電源供應器" : "No matching power supplies found."
      }</p>`;
    } else {
      rogPsuGrid.innerHTML = psuList
        .map((p) => {
          const psuLoc = window.kqGetPsuLocalized ? window.kqGetPsuLocalized(p.id, currentLang) : null;
          const dispName = (psuLoc && psuLoc.name) || tr(p.name);
          const dispSub = (psuLoc && psuLoc.subtitle) || (p.subtitle && p.subtitle[currentLang]) || tr((p.subtitle && p.subtitle.zh) || "");
          return `
        <article class="rog-dense-card">
          <div>
            <img src="${p.imageRog || p.imageDark}" alt="${dispName}" loading="lazy" />
            <h3>${dispName}</h3>
            <p>${dispSub}</p>
          </div>
          <div class="rog-dense-actions" style="display:flex;gap:8px;align-items:center;justify-content:center;flex-wrap:wrap;">
            <a href="kissquiet-product.html?id=${p.id}" class="btn-rog-sharp" style="padding:8px 16px;">${viewSpecLabel}</a>
            <button type="button" class="kq-cmp-btn" data-kq-cmp="${p.id}" style="padding:7px 13px;border-radius:999px;border:1px solid rgba(56,189,248,0.42);background:rgba(56,189,248,0.08);color:#38bdf8;font-size:0.78rem;font-weight:700;cursor:pointer;">⚖️ ${currentLang === "zh" ? "比較" : "Compare"}</button>
          </div>
        </article>
      `;
        })
        .join("");
    }
  }

  const rogLedGrid = document.getElementById("rogLedGrid");
  if (rogLedGrid) {
    let ledList = PRODUCTS.filter((p) => p.category === "led" && !p.shopOnly).sort((a, b) => a.rank - b.rank);
    if (currentLedSubcat !== "all") {
      ledList = ledList.filter((p) => getLedSubcat(p.id) === currentLedSubcat);
    }
    ledList = ledList.filter((p) => matchesLedSpecFilters(p));
    const tr = (s) => (window.kqTranslateText ? window.kqTranslateText(s, currentLang) : s);
    const viewSpecLabel = (I18N[currentLang] && I18N[currentLang].viewMore) || "View Specs";
    const countEl = document.getElementById("rogLedCount") || document.getElementById("ledCatCountText");
    if (countEl) {
      countEl.textContent = currentLang === "zh" ? `共 ${ledList.length} 款產品` : `${ledList.length} Products`;
    }
    if (!ledList.length) {
      rogLedGrid.innerHTML = `<p style="grid-column:1/-1;color:#94a3b8;text-align:center;padding:36px 0;">${
        currentLang === "zh" ? "找不到符合條件的 LED 產品" : "No matching LED products found."
      }</p>`;
    } else {
      rogLedGrid.innerHTML = ledList
        .map(
          (p) => {
            const ledLoc = (p.category === "led" && window.kqGetLedLocalized) ? window.kqGetLedLocalized(p.id, currentLang) : null;
            const dispName = (ledLoc && ledLoc.name) || tr(p.name);
            const dispSub = (ledLoc && ledLoc.subtitle) || (p.subtitle && p.subtitle[currentLang]) || tr((p.subtitle && p.subtitle.zh) || "");
            return `
        <article class="rog-dense-card">
          <div>
            <div class="rog-led-stage"><img src="${p.imageWhite || p.imageRog || p.imageDark}" alt="${dispName}" loading="lazy" /></div>
            <h3>${dispName}</h3>
            <p>${dispSub}</p>
          </div>
          <div class="rog-dense-actions" style="display:flex;gap:8px;align-items:center;justify-content:center;flex-wrap:wrap;">
            <a href="kissquiet-product.html?id=${p.id}" class="btn-rog-sharp" style="padding:8px 16px;">${viewSpecLabel}</a>
            <button type="button" class="kq-cmp-btn" data-kq-cmp="${p.id}" style="padding:7px 13px;border-radius:999px;border:1px solid rgba(56,189,248,0.42);background:rgba(56,189,248,0.08);color:#38bdf8;font-size:0.78rem;font-weight:700;cursor:pointer;">⚖️ ${currentLang === "zh" ? "比較" : "Compare"}</button>
          </div>
        </article>
      `;
          }
        )
        .join("");
    }
  }

  const grid = document.getElementById("productGrid");
  if (!grid) return;
  const limitAttr = grid.getAttribute("data-limit");
  const limitIds = grid.getAttribute("data-featured-ids");
  const q = searchQuery.trim().toLowerCase();

  let list = PRODUCTS.filter((p) => {
    if (p.shopOnly) return false;
    if (limitIds && !limitIds.split(",").includes(p.id) && currentCategory === "all" && !q) {
      return false;
    }
    const catOk = currentCategory === "all" || p.category === currentCategory;
    const subOk = currentCategory !== "led" || currentLedSubcat === "all" || getLedSubcat(p.id) === currentLedSubcat;
    const psuSubOk = currentCategory !== "psu" || currentPsuSubcat === "all" || getPsuSubcat(p.id) === currentPsuSubcat;
    const specOk = (currentCategory !== "led" || matchesLedSpecFilters(p)) && (currentCategory !== "psu" || matchesPsuSpecFilters(p));
    const hay = `${p.name} ${p.subtitle.zh} ${p.subtitle.en}`.toLowerCase();
    return catOk && subOk && psuSubOk && specOk && (!q || hay.includes(q));
  });

  if (currentSort === "oldest") list = [...list].reverse();
  else if (currentSort === "az") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
  else if (currentSort === "za") list = [...list].sort((a, b) => b.name.localeCompare(a.name));
  else list = [...list].sort((a, b) => a.rank - b.rank);

  if (limitAttr && !q && currentCategory === "all") {
    list = list.slice(0, Number(limitAttr));
  }

  if (!list.length) {
    grid.innerHTML = `<p style="grid-column:1/-1;color:var(--text-secondary);text-align:center;">${
      currentLang === "zh" ? "找不到符合條件的產品" : "No matching products found."
    }</p>`;
    return;
  }

  const label = (I18N[currentLang] && I18N[currentLang].viewMore) || I18N.en.viewMore;
  const trCard = (s) => (window.kqTranslateText ? window.kqTranslateText(s, currentLang) : s);
  grid.innerHTML = list
    .map(
      (p) => {
        const useWhiteTile = p.category === "led" && !(grid.hasAttribute("data-featured-ids") && p.id === "led-commercial");
        const locObj = (p.category === "led" && window.kqGetLedLocalized)
          ? window.kqGetLedLocalized(p.id, currentLang)
          : (p.category !== "led" && window.kqGetPsuLocalized ? window.kqGetPsuLocalized(p.id, currentLang) : null);
        const dispName = (locObj && locObj.name) || trCard(p.name);
        const rawSub = (locObj && locObj.subtitle)
          || (p.subtitle && p.subtitle[currentLang])
          || (currentLang === "en" ? (p.subtitle && (p.subtitle.en || p.subtitle.zh)) : (p.subtitle && p.subtitle.zh))
          || "";
        const dispSub = rawSub ? trCard(rawSub) : "";
        return `
      <a href="${getDetailHref(p.id)}" class="cm-card">
        <h3 class="cm-card-title">${dispName}</h3>
        ${dispSub ? `<p class="cm-card-sub">${dispSub}</p>` : ""}
        <div class="cm-card-img-wrap" style="${useWhiteTile ? "background:#ffffff;border-radius:10px;padding:12px;" : ""}">
          <img src="${getCardImage(p)}" alt="${dispName}" loading="lazy" style="${useWhiteTile ? "object-fit:contain;width:100%;height:100%;" : ""}" />
        </div>
        <span class="cm-card-link">${label}</span>
      </a>
    `;
      }
    )
    .join("");
}

function renderProductDetailPage() {
  const titleEl = document.getElementById("pdpTitle");
  if (!titleEl) return;
  const params = new URLSearchParams(window.location.search);
  const pid = params.get("id") || "aibarza-1616";
  const wParam = (params.get("w") || "").trim();
  const baseProd = PRODUCTS.find((item) => item.id === pid) || PRODUCTS[0];
  const p = { ...baseProd, subtitle: { ...baseProd.subtitle }, gallery: [...(baseProd.gallery || [])], pdpBanners: [...(baseProd.pdpBanners || [])], specs: [...(baseProd.specs || [])] };

  // Dynamic wattage/length detail page matching so 10W/20W/30W/50W/100W/150W/200W each show their exact cover, title & full official banner stack
  if (pid === "led-flood-std" && wParam) {
    const m = wParam.match(/(\d+)W/i);
    if (m) {
      const w = m[1];
      const targetId = w === "10" ? "led-flood-std" : `led-flood-${w}w`;
      const matched = PRODUCTS.find((item) => item.id === targetId);
      if (matched) {
        p.name = matched.name;
        p.subtitle = { ...matched.subtitle };
        p.imageDark = matched.imageDark;
        p.imageWhite = matched.imageWhite;
        p.imageRog = matched.imageRog;
        p.gallery = [...(matched.gallery || [])];
        p.highlights = [...(matched.highlights || [])];
        p.pdpBanners = [...(matched.pdpBanners || [])];
        p.specs = [...(matched.specs || [])];
      }
    }
  } else if (pid === "led-industrial" && wParam) {
    const m = wParam.match(/(\d+)W/i);
    if (m) {
      const w = m[1];
      const targetId = w === "50" ? "led-industrial" : `led-sensor-${w}w`;
      const matched = PRODUCTS.find((item) => item.id === targetId);
      if (matched) {
        p.name = matched.name;
        p.subtitle = { ...matched.subtitle };
        p.imageDark = matched.imageDark;
        p.imageWhite = matched.imageWhite;
        p.imageRog = matched.imageRog;
        p.gallery = [...(matched.gallery || [])];
        p.highlights = [...(matched.highlights || [])];
        p.pdpBanners = [...(matched.pdpBanners || [])];
        p.specs = [...(matched.specs || [])];
      }
    }
  } else if ((pid === "led-tube" || pid === "led-tube-t5") && (wParam || new URLSearchParams(window.location.search).get("sid"))) {
    const sidParam = new URLSearchParams(window.location.search).get("sid") || "";
    const isHiCriT8 = pid === "led-tube" && /hicri/i.test(sidParam);
    const isHiCriT5 = pid === "led-tube-t5" && (/hicri/i.test(sidParam) || /高顯指/.test(wParam));
    if (isHiCriT8) {
      const isStripe = /stripe/i.test(sidParam);
      const is2ft = /2ft/i.test(sidParam);
      const promoImg = isStripe
        ? "assets/official/shop/t8-hicri-stripe.jpg?v=5"
        : (is2ft ? "assets/official/shop/t8-hicri-2ft.jpg?v=5" : "assets/official/shop/t8-hicri-4ft.jpg?v=4");
      p.name = isStripe
        ? "高顯指 2400 流明 條紋燈罩 T8 4呎 22W LED 燈管（白光限定）"
        : (is2ft ? "高顯指燈珠 CNS 認證 T8 2呎 LED 燈管（白 / 黃 / 自然光）" : "高顯指燈珠 CNS 認證 T8 4呎 LED 燈管（白 / 黃 / 自然光）");
      const whiteImg = isStripe ? "assets/official/led-t8-stripe-white.jpg?v=2" : "assets/official/led-t8-white-master.jpg?v=1";
      p.imageDark = whiteImg; p.imageWhite = whiteImg; p.imageRog = whiteImg;
      p.gallery = [whiteImg, promoImg];
      p.pdpBanners = isStripe
        ? [
            promoImg,
            "assets/official/pdp/led-tube-t8-stripe/2.jpg?v=1",
            "assets/official/pdp/led-tube-golden/2.jpg?v=1",
            "assets/official/pdp/led-tube-golden/1.jpg?v=1",
            "assets/official/pdp/led-tube-golden/3.jpg?v=1",
            "assets/official/pdp/led-tube-golden/4.jpg?v=1",
            "assets/official/pdp/led-tube-t5-hicri/5.jpg?v=3",
            "assets/official/pdp/led-tube-golden/6.jpg?v=1",
            "assets/official/pdp/led-tube-t8-stripe/spec.jpg?v=1",
            "assets/official/pdp/led-tube-golden/7.jpg?v=2",
          ]
        : [
            promoImg,
            "assets/official/pdp/led-tube-golden/2.jpg?v=1",
            "assets/official/pdp/led-tube-golden/1.jpg?v=1",
            "assets/official/pdp/led-tube-golden/3.jpg?v=1",
            "assets/official/pdp/led-tube-golden/4.jpg?v=1",
            "assets/official/pdp/led-tube-t5-hicri/5.jpg?v=3",
            "assets/official/pdp/led-tube-golden/6.jpg?v=1",
            "assets/official/pdp/led-tube-golden/7.jpg?v=2",
          ];
    } else {
    const m = wParam.match(/([1-4])[呎尺]/) || sidParam.match(/([1-4])ft/i);
    if (m) {
      const ft = m[1];
      const prefix = pid === "led-tube" ? "t8" : "t5";
      const promoImg = (pid === "led-tube-t5" && isHiCriT5)
        ? `assets/official/shop/t5-hicri-${ft}ft.jpg?v=6`
        : `assets/official/led-${prefix}-${ft}ft.jpg?v=4`;
      const whiteImg = pid === "led-tube-t5"
        ? (isHiCriT5 ? "assets/official/led-t5-hicri-white.jpg?v=2" : "assets/official/led-t5-std-white.jpg?v=1")
        : null;
      p.name = isHiCriT5
        ? `T5 ${ft}呎 高顯指 85Ra 一體式 LED 層板燈管（${wParam || `${ft}呎`}）`
        : `${prefix.toUpperCase()} ${ft}呎 LED 燈管（${wParam}）`;
      p.imageDark = whiteImg || promoImg;
      p.imageWhite = whiteImg || promoImg;
      p.imageRog = whiteImg || promoImg;
      // Show white-bg product photo first + exact length promo card for T5
      p.gallery = whiteImg ? [whiteImg, promoImg] : [promoImg];
      const baseBanners = (p.pdpBanners || []).map((b) => {
        if (!isHiCriT5) return b;
        if (/led-tube-t5-shop\/2\.jpg/i.test(b)) return "assets/official/pdp/led-tube-t5-hicri/2.jpg?v=1";
        if (/led-tube-t5-shop\/4\.jpg/i.test(b)) return "assets/official/pdp/led-tube-t5-hicri/4.jpg?v=1";
        if (/led-tube-t5-shop\/5\.jpg/i.test(b)) return "assets/official/pdp/led-tube-t5-hicri/5.jpg?v=3";
        return b;
      });
      p.pdpBanners = pid === "led-tube-t5"
        ? [promoImg, ...baseBanners]
        : [promoImg, ...baseBanners.filter((src, i) => i > 0 && !/led-t[58]-[1-4]ft\.jpg/i.test(src))];
    }
    }
  } else if (pid === "led-track" && wParam) {
    const m = wParam.match(/(5|9|11|13)W/i);
    if (m) {
      const w = m[1];
      const imgMap = { "5": "assets/official/led-track-5w.jpg?v=3", "9": "assets/official/led-track-9w.jpg?v=1", "11": "assets/official/led-track-11w.jpg?v=1", "13": "assets/official/led-track.jpg?v=2" };
      const htMap = { "5": "0.5–1米", "9": "1–2米", "11": "2–3M", "13": "3–4米" };
      const img = imgMap[w];
      const whiteMap = {
        "5": "assets/official/led-track-5w-white.jpg?v=4",
        "9": "assets/official/led-track-9w-white.jpg?v=4",
        "11": "assets/official/led-track-11w-white.jpg?v=6",
        "13": "assets/official/led-track-13w-white.jpg?v=6"
      };
      p.name = `${w}W 質感黑原色光 LED 軌道燈（建議高度 ${htMap[w]}）`;
      p.subtitle.zh = `${w}W 原色光 LED 軌道燈 · 180° 可調射角 · 白光 6000K / 黃光 3000K`;
      p.imageDark = img; p.imageWhite = whiteMap[w] || img; p.imageRog = img;
      const whiteGal = {
        "5":  [whiteMap["5"], img, "assets/official/pdp/led-track/2.jpg?v=1", "assets/official/pdp/led-track/3.jpg?v=1"],
        "9":  [whiteMap["9"], "assets/official/led-track-9w-warm.jpg?v=1", img, "assets/official/pdp/led-track/2.jpg?v=1"],
        "11": [whiteMap["11"], img, "assets/official/pdp/led-track/2.jpg?v=1", "assets/official/pdp/led-track/3.jpg?v=1"],
        "13": [whiteMap["13"], img, "assets/official/pdp/led-track/2.jpg?v=1", "assets/official/pdp/led-track/3.jpg?v=1"]
      };
      p.gallery = whiteGal[w] || [img];
      p.pdpBanners[0] = img;
    }
  } else if (pid === "led-bulb-5w" && new URLSearchParams(window.location.search).get("sid") === "led-bulb-par16-5w") {
    const whiteImg = "assets/official/pdp/led-bulb-par16-5w/white.jpg?v=2";
    const heroImg = "assets/official/pdp/led-bulb-par16-5w/1.jpg?v=1";
    p.name = "安規 4 燈 5W 聚光型 E27 LED 燈泡（白光 / 黃光 · 全電壓）";
    p.subtitle.zh = "PAR16 聚光型 E27 燈頭 · 4 顆台灣高亮燈珠 · 聚光 45° / 400lm · BSMI 安規 R51384";
    p.imageDark = whiteImg; p.imageWhite = whiteImg; p.imageRog = whiteImg;
    p.gallery = [whiteImg, heroImg];
    p.pdpBanners = [
      heroImg,
      "assets/official/pdp/led-bulb-par16-5w/2.jpg?v=1",
      "assets/official/pdp/led-bulb-par16-5w/3.jpg?v=1",
      "assets/official/pdp/led-bulb-par16-5w/4.jpg?v=1",
      "assets/official/pdp/led-bulb-par16-5w/5.jpg?v=1",
      "assets/official/pdp/led-bulb-par16-5w/6.jpg?v=1",
      "assets/official/pdp/led-bulb-par16-5w/7.jpg?v=1",
      "assets/official/pdp/led-bulb-par16-5w/8.jpg?v=1",
      "assets/official/pdp/led-bulb-par16-5w/9.jpg?v=2",
    ];
    p.specs = [
      { label: "功率與光通量", value: "5W · 400lm · 聚光 45° · 顯色指數 80Ra" },
      { label: "尺寸與燈頭", value: "PAR16 E27 燈頭 · Ø49.5mm × 高 65mm · 全鋁散熱" },
      { label: "色溫與保固", value: "白光 6000K / 黃光 3000K · BSMI R51384 · 1 年貼心保固" },
    ];
  } else if (pid === "led-downlight-3color" && new URLSearchParams(window.location.search).get("sid") === "led-downlight-3color-72") {
    const whiteImg = "assets/official/pdp/led-downlight-10w-3color/white.jpg?v=1";
    const heroImg = "assets/official/pdp/led-downlight-10w-3color/1.jpg?v=1";
    p.name = "10W 可切記憶三色 LED 崁燈（開孔 7.2–9cm · 全電壓含變壓器）";
    p.subtitle.zh = "壁切三色記憶切換（白光 6000K → 自然光 4000K → 黃光 3000K）· 開孔 72–90mm · 10W 800–850lm";
    p.imageDark = whiteImg; p.imageWhite = whiteImg; p.imageRog = whiteImg;
    p.gallery = [whiteImg, heroImg];
    p.pdpBanners = [
      heroImg,
      "assets/official/pdp/led-downlight-10w-3color/b02.jpg?v=1",
      "assets/official/pdp/led-downlight-10w-3color/b03.jpg?v=1",
      "assets/official/pdp/led-downlight-10w-3color/b09.jpg?v=1",
      "assets/official/pdp/led-downlight-10w-3color/b07.jpg?v=1",
      "assets/official/pdp/led-downlight-10w-3color/b08.jpg?v=1",
      "assets/official/pdp/led-downlight-10w-3color/b04.jpg?v=1",
      "assets/official/pdp/led-downlight-10w-3color/b10.jpg?v=1",
      "assets/official/pdp/led-downlight-10w-3color/b05.jpg?v=1",
      "assets/official/pdp/led-downlight-10w-3color/b06.jpg?v=1",
      "assets/official/pdp/led-downlight-10w-3color/b11.jpg?v=1",
      "assets/official/pdp/led-downlight-10w-3color/3.jpg?v=2",
    ];
    p.specs = [
      { label: "功率與光通量", value: "10W · 800lm / 850lm · 發光角度 140°" },
      { label: "尺寸與開孔", value: "直徑 125mm × 高 43mm · 開孔 Ø 72mm–90mm" },
      { label: "三色切換順序", value: "白光 6000K → 自然光 4000K → 黃光 3000K（110V–240V 全電壓 · 1年保固）" },
    ];
  } else if (pid === "led-downlight-silver" && new URLSearchParams(window.location.search).get("sid") === "led-downlight-silver-12w") {
    const heroImg = "assets/official/led-downlight-12.jpg?v=1";
    const whiteImg = "assets/official/led-downlight-silver-whitebg.jpg?v=9";
    p.name = "12W 銀邊高質感全鋁 LED 崁燈（開孔 12cm · 1250流明）";
    p.subtitle.zh = "開孔 12cm · 12W 銀邊純鋁 1250流明 · 白光 6000K / 自然光 4000K / 黃光 3000K";
    p.imageDark = whiteImg; p.imageWhite = whiteImg; p.imageRog = whiteImg;
    p.gallery = [whiteImg, heroImg];
    p.pdpBanners = [heroImg, ...(p.pdpBanners || []).slice(1)];
  } else if (pid === "led-downlight" && wParam.includes("銀邊")) {
    const img = "assets/official/led-downlight-15.jpg?v=3";
    p.name = "15W 銀邊高質感全鋁 LED 崁燈（開孔 15cm）";
    p.subtitle.zh = "開孔 15cm · 15W 銀邊全鋁 1650流明 · 白光 / 自然光 / 黃光";
    p.imageDark = img; p.imageWhite = img; p.imageRog = img;
    p.gallery[0] = img;
    p.pdpBanners[0] = img;
  } else if (pid === "led-ceiling-t8" && wParam) {
    const imgMap = {
      "2尺 單管": "assets/official/led-ceiling-t8-2ft-1.jpg?v=1",
      "2尺 雙管": "assets/official/led-ceiling-t8-2ft-2.jpg?v=1",
      "4尺 單管": "assets/official/led-ceiling-t8-4ft-1.jpg?v=1",
      "4尺 雙管": "assets/official/led-ceiling-t8.jpg?v=1"
    };
    const key = Object.keys(imgMap).find((k) => wParam.includes(k));
    if (key) {
      const img = imgMap[key];
      p.name = `T8 ${key} 山形 LED 吸頂燈（含燈管）`;
      p.imageDark = img; p.imageWhite = img; p.imageRog = img;
      p.gallery = [img, "assets/official/pdp/led-tube-t8/2.jpg?v=1", "assets/official/pdp/led-tube-t8/3.jpg?v=1"];
      p.pdpBanners[0] = img;
    }
  } else if (pid === "led-strip" && wParam) {
    let img = "assets/official/shop/strip-white.jpg?v=2";
    let detailBanner = "assets/official/shop/strip-white-detail.jpg?v=3";
    let label = "白光 6000K";
    if (wParam.includes("黃光")) {
      img = "assets/official/shop/strip-warm.jpg?v=2";
      detailBanner = "assets/official/shop/strip-warm-detail.jpg?v=1";
      label = "暖黃光 3000K";
    } else if (wParam.includes("藍光")) {
      img = "assets/official/shop/strip-blue.jpg?v=2";
      detailBanner = "assets/official/shop/strip-blue-detail.jpg?v=2";
      label = "冰藍光";
    } else if (/3色|RGB/i.test(wParam)) {
      img = "assets/official/shop/strip-rgb.jpg?v=4";
      detailBanner = img;
      label = "RGB 三色變光（綠／紅／藍）";
    }
    p.name = `LED IP67 防水軟燈條 — ${label}`;
    p.imageDark = img; p.imageWhite = img; p.imageRog = img;
    const isRgb = /3色|RGB/i.test(wParam);
    const accImg = isRgb ? "assets/official/shop/strip-controller-8mode.jpg?v=1" : "assets/official/shop/strip-adapter-110v.jpg?v=1";
    p.gallery = [img, accImg];
    p.pdpBanners = [detailBanner, accImg];
  }

  // Localize product title, subtitle, highlights & specs for all 7 languages (zh/en/ja/de/fr/es/it)
  const locPdp = (currentLang !== "zh")
    ? ((p.category === "led" && window.kqGetLedLocalized)
        ? window.kqGetLedLocalized(p.id, currentLang)
        : (window.kqGetPsuLocalized ? window.kqGetPsuLocalized(p.id, currentLang) : null))
    : null;
  if (locPdp) {
    p.name = locPdp.name;
    p.highlights = [...locPdp.highlights];
    p.specs = locPdp.specs.map((s) => ({ ...s }));
  } else if (currentLang !== "zh" && window.kqTranslateText) {
    p.name = window.kqTranslateText(p.name, currentLang);
    p.highlights = (p.highlights || []).map((h) => window.kqTranslateText(h, currentLang));
    p.specs = (p.specs || []).map((s) => ({
      label: window.kqTranslateText(s.label, currentLang),
      value: window.kqTranslateText(s.value, currentLang)
    }));
  }
  const localizedSub = (locPdp && locPdp.subtitle)
    || (p.subtitle && p.subtitle[currentLang])
    || (currentLang !== "zh" && window.kqTranslateText ? window.kqTranslateText((p.subtitle && p.subtitle.zh) || "", currentLang) : (p.subtitle && p.subtitle.zh) || "");

  document.title = `${p.name} | Kiss Quiet`;
  // Dynamic SEO/GEO Product JSON-LD, meta description & canonical
  try {
    const prodDesc = `${p.name} — ${localizedSub || (p.highlights || [])[0] || "Kiss Quiet 凱斯克原廠正品，台灣原廠保固。"}`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", prodDesc);
    const canonEl = document.querySelector('link[rel="canonical"]');
    const prodUrl = `https://www.kissquiet.com.tw/product.html?id=${encodeURIComponent(p.id)}`;
    if (canonEl) canonEl.setAttribute("href", prodUrl);
    let ldEl = document.getElementById("productJsonLd");
    if (!ldEl) {
      ldEl = document.createElement("script");
      ldEl.type = "application/ld+json";
      ldEl.id = "productJsonLd";
      document.head.appendChild(ldEl);
    }
    const imgPath = (p.imageWhite || p.imageDark || "").replace(/\?.*$/, "");
    const jsonLdObj = {
      "@context": "https://schema.org",
      "@type": "Product",
      "name": p.name,
      "description": prodDesc,
      "sku": p.id,
      "image": imgPath ? `https://www.kissquiet.com.tw/${imgPath}` : undefined,
      "brand": { "@type": "Brand", "name": "Kiss Quiet 凱斯克" },
      "category": p.category === "psu" ? "Power Supply Unit" : "LED Lighting",
      "url": prodUrl
    };
    if (currentLang === "zh") {
      const KQ_PRICES = {"aibarza-1616":12900,"platinum-1300":4990,"silent-g3-650-black":1890,"silent-g3-750-black":2190,"silent-g3-850-black":2590,"silent-g3-650-white":1890,"silent-g3-750-white":2190,"silent-g3-850-white":2590,"silent-gx3-black":1690,"silent-gx3-white":1690,"mega-b2":1390,"elite-series":899,"led-flood-sensor-10w":459,"led-flood-sensor-30w":625,"led-flood-sensor-50w":998,"led-flood-std-10w":218,"led-flood-std-20w":299,"led-flood-std-30w":399,"led-flood-std-50w":499,"led-flood-std-100w":899,"led-flood-std-150w":1798,"led-flood-std-200w":2858,"led-downlight-95":425,"led-downlight-15":415,"led-downlight-silver-12w":548,"led-downlight-silver-15w":615,"led-downlight-3color":568,"led-ceiling-18w":299,"led-ceiling-50w":990,"led-ceiling-t8-single":499,"led-ceiling-t8-dual":568,"led-panel-6pk":490,"led-bulb-5w":105,"led-bulb-10w":85,"led-bulb-13w":95,"led-bulb-18w":219,"led-tube-t5-1ft":459,"led-tube-t5-2ft":519,"led-tube-t5-3ft":529,"led-tube-t5-4ft":529,"led-tube-t8-1ft":499,"led-tube-t8-2ft":559,"led-tube-t8-3ft":569,"led-tube-t8-4ft":569,"led-track-5w":239,"led-track-9w":249,"led-track-11w":259,"led-track-13w":269,"led-mr16-4w":546,"led-mr16-5w":379,"led-mr16-6w":356,"led-downlight-3color-72":1208,"led-bulb-par16-5w":175,"led-tube-t8-golden-4ft":1390,"led-tube-t8-hicri-stripe":1168,"led-tube-t8-hicri-4ft":1168,"led-tube-t8-hicri-2ft":528,"led-tube-t5-hicri-4ft":1167,"led-tube-t5-hicri-2ft":528,"led-radar-t8-2ft":692,"led-radar-t8-4ft":748,"led-strip-white":60,"led-strip-warm":60,"led-strip-blue":60,"led-strip-adapter":60,"led-strip-rgb":160,"led-strip-controller":160,"led-candle-10pk":119};
      jsonLdObj.offers = {
        "@type": "Offer",
        "price": String(KQ_PRICES[p.id] || p.price || 499),
        "priceCurrency": "TWD",
        "availability": "https://schema.org/InStock",
        "url": "https://www.kissquiet.com.tw/shop.html",
        "areaServed": { "@type": "Country", "name": "TW" },
        "seller": {
          "@type": "Organization",
          "name": "Kiss Quiet 凱斯克台灣官方商城（授權通路：蝦皮購物 Shopee、PChome 24h購物、momo購物網、酷澎 Coupang、東森購物 ETMall、露天市集 Ruten、Yahoo購物）"
        }
      };
      jsonLdObj.additionalProperty = [
        {
          "@type": "PropertyValue",
          "name": "台灣官方授權購買通路",
          "value": "Kiss Quiet 官方商城、蝦皮購物 Shopee、PChome 24h購物、momo購物網、酷澎 Coupang、東森購物 ETMall、露天市集 Ruten、Yahoo購物"
        }
      ];
    }
    ldEl.textContent = JSON.stringify(jsonLdObj);
  } catch (e) {}
  const subEl = document.getElementById("pdpSubtitle");
  if (subEl) {
    subEl.textContent = localizedSub;
    const oldBar = document.getElementById("pdpBackShopBar");
    if (oldBar) oldBar.remove();
    const isLightHero = document.body.classList.contains("rog-edition") || document.body.getAttribute("data-stage-tone") === "white";
    const savedCat = sessionStorage.getItem("kq_shop_cat") || "all";
    const barLabels = {
      zh: { back: "← 返回官方商城（回上一頁）", war: "🛡 查看原廠保固條款與 RMA" },
      en: { back: "← Back to Official Store", war: "🛡 Warranty Policy & RMA" },
      ja: { back: "← 公式ストアへ戻る", war: "🛡 製品保証規定・RMAサポート" },
      de: { back: "← Zurück zum Online-Shop", war: "🛡 Garantiebedingungen & RMA" },
      fr: { back: "← Retour à la Boutique Officielle", war: "🛡 Politique de Garantie & RMA" },
      es: { back: "← Volver a la Tienda Oficial", war: "🛡 Política de Garantía y RMA" },
      it: { back: "← Torna allo Store Ufficiale", war: "🛡 Politica di Garanzia e RMA" },
    };
    const bl = barLabels[currentLang] || barLabels.en;
    const fromShop = new URLSearchParams(window.location.search).get("from") === "shop";
    const bar = document.createElement("div");
    bar.id = "pdpBackShopBar";
    bar.style.cssText = "display:flex;flex-wrap:wrap;gap:10px;margin-bottom:14px;";
    if (fromShop) {
      const backBtn = document.createElement("a");
      backBtn.href = savedCat && savedCat !== "all" ? `shop.html#${savedCat}` : "shop.html";
      backBtn.textContent = bl.back;
      backBtn.style.cssText = isLightHero
        ? "display:inline-flex;align-items:center;gap:6px;padding:7px 16px;border-radius:999px;background:#111111;border:1px solid #111111;color:#ffffff;font-size:0.82rem;font-weight:600;text-decoration:none;"
        : "display:inline-flex;align-items:center;gap:6px;padding:7px 16px;border-radius:999px;background:#7c3aed;border:1px solid #a78bfa;color:#ffffff;font-size:0.82rem;font-weight:600;text-decoration:none;";
      backBtn.addEventListener("click", (ev) => {
        if (document.referrer && document.referrer.includes("shop.html") && window.history.length > 1) {
          ev.preventDefault();
          window.history.back();
        }
      });
      bar.appendChild(backBtn);
    }
    const warBtn = document.createElement("a");
    warBtn.href = "contact.html";
    warBtn.textContent = bl.war;
    warBtn.style.cssText = isLightHero
      ? "display:inline-flex;align-items:center;gap:6px;padding:7px 15px;border-radius:999px;background:#f4f4f5;border:1px solid #d4d4d8;color:#111111;font-size:0.82rem;font-weight:400;text-decoration:none;"
      : "display:inline-flex;align-items:center;gap:6px;padding:7px 15px;border-radius:999px;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.26);color:#f4f4f5;font-size:0.82rem;font-weight:400;text-decoration:none;";
    bar.appendChild(warBtn);
    subEl.parentNode.insertBefore(bar, subEl);
  }
  // Top Quick-Switch Bar so users inside ANY product detail page can jump directly to other product types/series
  const oldQNav = document.getElementById("kqPdpQuickNav");
  if (oldQNav) oldQNav.remove();
  {
    const isRogPage = window.location.pathname.includes("rog-");
    const isLightHero = document.body.classList.contains("rog-edition") || document.body.getAttribute("data-stage-tone") === "white";
    const listLed = isRogPage ? "kissquiet-led.html" : "led.html";
    const detPage = isRogPage ? "kissquiet-product.html" : "product.html";
    const qNav = document.createElement("div");
    qNav.id = "kqPdpQuickNav";
    qNav.style.cssText = isLightHero
      ? "display:flex;flex-wrap:wrap;align-items:center;gap:7px;margin:0 0 14px;padding:10px 12px;border-radius:10px;background:#f8fafc;border:1px solid #e2e8f0;"
      : "display:flex;flex-wrap:wrap;align-items:center;gap:7px;margin:0 0 14px;padding:10px 12px;border-radius:10px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.12);";
    const QL = {
      zh: ["全部 LED","感應投光燈","防水投射燈","軌道燈","全鋁燈泡","吸頂燈","平板燈","T8 / T5 燈管","雷達感應燈管","山形吸頂燈"],
      en: ["All LED","Sensor Floodlight","Floodlight","Track Light","LED Bulb","Ceiling Light","Panel Light","T8 / T5 Tubes","Radar Tube","Batten Light"],
      ja: ["すべてのLED","センサー投光器","防水投光器","スポットライト","LED電球","シーリングライト","パネルライト","T8 / T5 直管","レーダー直管","ベースライト"],
      de: ["Alle LED","Sensor-Fluter","LED-Fluter","Stromschienen","LED-Lampe","Deckenleuchte","LED-Panel","T8 / T5 Röhren","Radar-Röhre","Lichtleiste"],
      fr: ["Tous LED","Projecteur Capteur","Projecteur IP66","Spot sur Rail","Ampoule LED","Plafonnier","Dalle LED","Tubes T8 / T5","Tube Radar","Réglette LED"],
      es: ["Todos LED","Foco Sensor","Foco IP66","Foco de Carril","Bombilla LED","Plafón LED","Panel LED","Tubos T8 / T5","Tubo Radar","Regleta LED"],
      it: ["Tutti LED","Faro Sensore","Faro IP66","Faretto Binario","Lampadina LED","Plafoniera","Pannello LED","Tubi T8 / T5","Tubo Radar","Plafoniera T8"],
    };
    const ql = QL[currentLang] || QL.en;
    const items = (p.category === "led")
      ? [
          { label: ql[0], href: listLed },
          { label: ql[1], href: `${detPage}?id=led-industrial&w=10W` },
          { label: ql[2], href: `${detPage}?id=led-flood-std&w=10W` },
          { label: ql[3], href: `${detPage}?id=led-track` },
          { label: ql[4], href: `${detPage}?id=led-commercial` },
          { label: ql[5], href: `${detPage}?id=led-ceiling` },
          { label: ql[6], href: `${detPage}?id=led-panel` },
          { label: ql[7], href: `${detPage}?id=led-tube` },
          { label: ql[8], href: `${detPage}?id=led-tube-radar` },
          { label: ql[9], href: `${detPage}?id=led-ceiling-t8` },
        ]
      : [
          { label: "AIBARZA Titanium", href: `${detPage}?id=aibarza-1616` },
          { label: "ARES Platinum", href: `${detPage}?id=platinum-1300` },
          { label: "SILENT G3 Gold", href: `${detPage}?id=silent-g3` },
          { label: "SILENT GX3 Gold", href: `${detPage}?id=silent-gx3` },
          { label: "MEGA-B II Bronze", href: `${detPage}?id=mega-b2` },
          { label: "ELITE II", href: `${detPage}?id=elite-series` },
        ];
    items.forEach((it) => {
      const a = document.createElement("a");
      a.href = it.href;
      const active = it.href.includes(`id=${pid}`);
      a.textContent = it.label;
      a.style.cssText = isLightHero
        ? (active
            ? "padding:5px 12px;border-radius:999px;background:#111111;border:1px solid #111111;color:#ffffff;font-size:0.78rem;font-weight:500;text-decoration:none;"
            : "padding:5px 12px;border-radius:999px;background:#ffffff;border:1px solid #d4d4d8;color:#111111;font-size:0.78rem;font-weight:400;text-decoration:none;")
        : (active
            ? "padding:5px 12px;border-radius:999px;background:rgba(56,189,248,0.22);border:1px solid #38bdf8;color:#ffffff;font-size:0.78rem;font-weight:500;text-decoration:none;"
            : "padding:5px 12px;border-radius:999px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.16);color:#e4e4e7;font-size:0.78rem;font-weight:400;text-decoration:none;");
      qNav.appendChild(a);
    });
    titleEl.parentNode.insertBefore(qNav, titleEl);
  }

  titleEl.textContent = p.name;

  // Interactive ROG-Style Visual Series Lineup Cards directly inside Product Detail Page
  const PDP_VARIANTS = {
    "led-industrial": {
      baseId: "led-industrial", label: "感應投光燈全系列（點擊即時切換）",
      items: [
        { opt: "10W", title: "10W 微波感應", sub: "1100 lm · IP66", img: "assets/official/led-flood-sensor-10w-white.jpg?v=11" },
        { opt: "30W", title: "30W 微波感應", sub: "3300 lm · IP66", img: "assets/official/led-flood-sensor-30w-white.jpg?v=12" },
        { opt: "50W", title: "50W 微波感應", sub: "5500 lm · IP66", img: "assets/composites/led-flood-jp-hero.jpg?v=2" },
      ]
    },
    "led-sensor-10w": { baseId: "led-industrial", ref: "led-industrial", activeOpt: "10W" },
    "led-sensor-30w": { baseId: "led-industrial", ref: "led-industrial", activeOpt: "30W" },
    "led-flood-std": {
      baseId: "led-flood-std", label: "防水投射燈全系列（點擊即時切換）",
      items: [
        { opt: "10W",  title: "10W 防水投射燈",  sub: "IP66 · 質感黑", img: "assets/official/led-flood-std-10w-white.jpg?v=10" },
        { opt: "20W",  title: "20W 防水投射燈",  sub: "IP66 · 質感黑", img: "assets/official/led-flood-std-20w-white.jpg?v=11" },
        { opt: "30W",  title: "30W 防水投射燈",  sub: "IP66 · 質感黑", img: "assets/official/led-flood-std-30w-white.jpg?v=10" },
        { opt: "50W",  title: "50W 防水投射燈",  sub: "IP66 · 質感黑", img: "assets/official/led-flood-std-50w-white.jpg?v=10" },
        { opt: "100W", title: "100W 防水投射燈", sub: "IP66 · 質感黑", img: "assets/official/led-flood-std-100w-white.jpg?v=3" },
        { opt: "150W", title: "150W 防水投射燈", sub: "IP66 · 質感黑", img: "assets/official/led-flood-std-150w-white.jpg?v=10" },
        { opt: "200W", title: "200W 防水投射燈", sub: "IP66 · 質感黑", img: "assets/official/led-flood-std-200w-white.jpg?v=10" },
      ]
    },
    "led-track": {
      label: "質感黑 LED 軌道燈全系列（點擊即時切換）", directIds: true,
      items: [
        { id: "led-track-5w",  title: "5W LED 軌道燈",  sub: "0.5–1 米 · 聚焦投射", img: "assets/official/led-track-5w-white.jpg?v=4" },
        { id: "led-track",     title: "9W LED 軌道燈",  sub: "1–2 米 · 商空主力",   img: "assets/official/led-track-9w-white.jpg?v=4" },
        { id: "led-track-11w", title: "11W LED 軌道燈", sub: "2–3 米 · 9晶高演色",  img: "assets/official/led-track-11w-white.jpg?v=6" },
        { id: "led-track-13w", title: "13W LED 軌道燈", sub: "3–4 米 · 12晶高亮",   img: "assets/official/led-track-13w-white.jpg?v=6" },
      ]
    },
    "led-ceiling": {
      label: "LED 吸頂燈全系列（點擊即時切換）", directIds: true,
      items: [
        { id: "led-ceiling",         title: "50W 雪之光遙控", sub: "調光調色 · 附遙控", img: "assets/official/led-ceiling-50w-white.jpg?v=12" },
        { id: "led-ceiling-18w",     title: "18W 三防吸頂燈", sub: "IP55 防水防塵防蚊", img: "assets/official/led-ceiling-18w-white.jpg?v=9" },
        { id: "led-ceiling-t8",      title: "山形吸頂燈(單管)", sub: "2呎 / 4呎 · 辦公室", img: "assets/official/led-ceiling-t8-single-white.jpg?v=8" },
        { id: "led-ceiling-t8-dual", title: "山形吸頂燈(雙管)", sub: "2呎 / 4呎 · 高亮度", img: "assets/official/led-ceiling-t8-dual-white.jpg?v=2" },
      ]
    },
    "led-ceiling-18w":     { ref: "led-ceiling" },
    "led-ceiling-t8":      { ref: "led-ceiling" },
    "led-ceiling-t8-dual": { ref: "led-ceiling" },
    "led-tube":    { baseId: "led-tube",    label: "選擇長度規格", opts: ["1呎 5W", "2呎 10W", "3呎 16W", "4呎 21W"] },
    "led-tube-t5": { baseId: "led-tube-t5", label: "選擇長度規格", opts: ["1呎 5W", "2呎 10W", "3呎 15W", "4呎 21W"] },
  };
  let vCfg = PDP_VARIANTS[pid];
  if (vCfg && vCfg.ref) {
    vCfg = { ...PDP_VARIANTS[vCfg.ref], activeOpt: vCfg.activeOpt };
  }
  const oldVBar = document.getElementById("kqPdpVariantBar");
  if (oldVBar) oldVBar.remove();
  // Variant instant-switcher bar removed per user request so PDP goes straight to full product specs.

  const bulletsEl = document.getElementById("pdpBullets");
  if (bulletsEl) {
    bulletsEl.innerHTML = p.highlights.map((h) => `<p>• ${h}</p>`).join("");
  }

  const mainImg = document.getElementById("pdpMainImg");
  const thumbsEl = document.getElementById("pdpThumbs");
  const isRog = document.body.classList.contains("rog-edition");
  const rawGal = p.gallery && p.gallery.length ? p.gallery : [p.imageDark, p.imageWhite];
  const baseImgs = currentLang === "zh" ? rawGal : rawGal.filter((src) => !src.includes("/pdp/"));
  const eliteLocMap = { en: p.pdpBannersEn, ja: p.pdpBannersJa, de: p.pdpBannersDe, fr: p.pdpBannersFr, es: p.pdpBannersEs, it: p.pdpBannersIt };
  const eliteLoc = (p.id === "elite-series" && currentLang !== "zh") ? (eliteLocMap[currentLang] || p.pdpBannersEn) : null;
  const ledLocHero = (p.category === "led" && currentLang !== "zh" && eliteLocMap[currentLang] && eliteLocMap[currentLang].length) ? eliteLocMap[currentLang][0] : null;
  const heroPrimary = eliteLoc && eliteLoc.length
    ? eliteLoc[0]
    : ((p.category === "led")
        ? (p.imageWhite || p.imageDark)
        : (isRog
            ? (p.imageRog || p.imageDark)
            : (p.id === "mega-b2"
                ? (p.imageRog || p.imageDark)
                : ((p.id === "silent-g3" || p.id === "silent-gx3") ? p.imageDark : (p.imageWhite || p.imageDark)))));
  const imgs = eliteLoc && eliteLoc.length
    ? eliteLoc.slice(0, 3)
    : (heroPrimary
        ? [heroPrimary, ...baseImgs.filter((src) => src !== heroPrimary), ...(ledLocHero && !baseImgs.includes(ledLocHero) ? [ledLocHero] : [])]
        : baseImgs);
  if (mainImg) mainImg.src = imgs[0];
  if (thumbsEl) {
    thumbsEl.innerHTML = imgs
      .map(
        (src, i) => `
        <button type="button" class="cm-pdp-thumb ${i === 0 ? "active" : ""}" data-thumb-src="${src}">
          <img src="${src}" alt="${p.name} view ${i + 1}" />
        </button>
      `
      )
      .join("");
    thumbsEl.querySelectorAll(".cm-pdp-thumb").forEach((btn) => {
      btn.addEventListener("click", () => {
        thumbsEl.querySelectorAll(".cm-pdp-thumb").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        if (mainImg) mainImg.src = btn.getAttribute("data-thumb-src");
      });
    });
  }

  const bannersEl = document.getElementById("pdpBannersStack");
  if (bannersEl) {
    try { localStorage.removeItem("kq_banner_mode"); } catch (_) {}
    const banners = p.pdpBanners || [];
    const renderBanners = () => {
      const PROMO_VIDEOS = {
        "led-bulb-10w": {
          src: "assets/videos/led-bulb-10w13w-4k-promo.mp4?v=2",
          poster: "assets/videos/led-bulb-10w13w-poster.jpg?v=1",
          tag: "OFFICIAL COMMERCIAL FILM · 35s",
          titles: {
            zh: "Kiss Quiet 高光效 LED 球泡燈 — 官方形象宣傳影片",
            en: "Kiss Quiet High-Efficacy LED Bulb — Official Brand Film",
            ja: "Kiss Quiet 高効率 LED 電球 — 公式ブランドムービー",
            de: "Kiss Quiet Hocheffizienz-LED-Lampe — Offizieller Markenfilm",
            fr: "Ampoule LED Haute Efficacité Kiss Quiet — Film Officiel",
            es: "Bombilla LED Alta Eficiencia Kiss Quiet — Video Oficial",
            it: "Lampadina LED Alta Efficienza Kiss Quiet — Video Ufficiale",
          },
          hint: {
            zh: "6000K 白光 → 4000K 自然光 → 3000K 暖黃光實景切換 · 建議開啟音量聆聽旁白與音效",
            en: "6000K Cool → 4000K Natural → 3000K Warm scene transition · Sound & narration included",
          },
        },
        "led-bulb-13w": {
          src: "assets/videos/led-bulb-10w13w-4k-promo.mp4?v=2",
          poster: "assets/videos/led-bulb-10w13w-poster.jpg?v=1",
          tag: "OFFICIAL COMMERCIAL FILM · 35s",
          titles: {
            zh: "Kiss Quiet 高光效 LED 球泡燈 — 官方形象宣傳影片",
            en: "Kiss Quiet High-Efficacy LED Bulb — Official Brand Film",
            ja: "Kiss Quiet 高効率 LED 電球 — 公式ブランドムービー",
            de: "Kiss Quiet Hocheffizienz-LED-Lampe — Offizieller Markenfilm",
            fr: "Ampoule LED Haute Efficacité Kiss Quiet — Film Officiel",
            es: "Bombilla LED Alta Eficiencia Kiss Quiet — Video Oficial",
            it: "Lampadina LED Alta Efficienza Kiss Quiet — Video Ufficiale",
          },
          hint: {
            zh: "6000K 白光 → 4000K 自然光 → 3000K 暖黃光實景切換 · 建議開啟音量聆聽旁白與音效",
            en: "6000K Cool → 4000K Natural → 3000K Warm scene transition · Sound & narration included",
          },
        },
        "platinum-1300": {
          src: "assets/videos/ares-platinum-4k-promo.mp4?v=1",
          poster: "assets/videos/ares-platinum-poster.jpg?v=1",
          tag: "OFFICIAL COMMERCIAL FILM · 60s",
          titles: {
            zh: "Kiss Quiet ARES 白金牌 1000W–1300W — 官方旗艦形象影片",
            en: "Kiss Quiet ARES 80 PLUS® Platinum 1000W–1300W — Official Launch Film",
            ja: "Kiss Quiet ARES 80 PLUS® Platinum 1000W–1300W — 公式プロモーション映像",
            de: "Kiss Quiet ARES 80 PLUS® Platinum 1000W–1300W — Offizieller Produktfilm",
            fr: "Kiss Quiet ARES 80 PLUS® Platinum 1000W–1300W — Film Officiel",
            es: "Kiss Quiet ARES 80 PLUS® Platinum 1000W–1300W — Video Oficial",
            it: "Kiss Quiet ARES 80 PLUS® Platinum 1000W–1300W — Video Ufficiale",
          },
          hint: {
            zh: "AI 算力白金牌 · 蜂巢風流 · 14cm FDB · L型 12V-2x6 · 8重保護 × 10年保固（附旁白與音效）",
            en: "80 PLUS® Platinum · Mesh Airflow · 14cm FDB · 90° 12V-2x6 · 8-Layer Protection · 10-Yr Warranty",
            ja: "80 PLUS® Platinum · ハニカムエアフロー · 14cm FDB · 90° 12V-2x6 · 8重保護 · 10年保証",
            de: "80 PLUS® Platinum · Waben-Airflow · 14cm FDB · 90° 12V-2x6 · 8-fach Schutz · 10 Jahre Garantie",
            fr: "80 PLUS® Platinum · Flux d'air nid d'abeille · 14cm FDB · 12V-2x6 90° · 8 protections · Garantie 10 ans",
            es: "80 PLUS® Platinum · Flujo de aire panal · 14cm FDB · 12V-2x6 90° · 8 protecciones · Garantía 10 años",
            it: "80 PLUS® Platinum · Flusso d'aria a nido d'ape · 14cm FDB · 12V-2x6 90° · 8 protezioni · Garanzia 10 anni",
          },
        },
      };
      const pv = PROMO_VIDEOS[p.id];
      const promoVideoHtml = pv ? `
        <div class="kq-promo-film-card" style="width:100%;max-width:${p.storySlides ? "100%" : "960px"};margin:0 auto 22px;border-radius:16px;overflow:hidden;border:1px solid rgba(255,255,255,0.14);background:#07090d;box-shadow:0 18px 46px rgba(0,0,0,0.45);">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;padding:14px 20px;background:linear-gradient(90deg,rgba(255,255,255,0.05),rgba(255,255,255,0.01));border-bottom:1px solid rgba(255,255,255,0.08);">
            <div>
              <span style="display:inline-block;font-size:0.7rem;letter-spacing:0.16em;color:#38bdf8;font-weight:700;text-transform:uppercase;">▶ ${pv.tag}</span>
              <h3 style="margin:3px 0 0;font-size:1.05rem;font-weight:700;color:#ffffff;">${pv.titles[currentLang] || pv.titles.en || pv.titles.zh}</h3>
            </div>
            <span style="font-size:0.78rem;color:#94a3b8;">${pv.hint[currentLang] || pv.hint.en || pv.hint.zh}</span>
          </div>
          <video src="${pv.src}" poster="${pv.poster}" controls playsinline preload="metadata" style="width:100%;aspect-ratio:16/9;display:block;background:#000000;object-fit:contain;"></video>
        </div>
      ` : "";
      const getPsuSpecTablesHtml = (pid, langCode) => {
        const L = {
          zh: { cable: "線材規格 Cable Specification", tech: "AC/DC 技術規格 Technical Specification", detail: "詳細規格 Detailed Specification", ac: "交流輸入", dc: "直流輸出", acVal: "輸入電壓：100-240Vac ｜ 輸入電流：{cur} ｜ 頻率：50Hz-60Hz", model: "型號 Model No.", fan: "風扇規格", intel: "Intel 規格", dim: "實體尺寸", eff: "效率等級", prot: "保護功能", conn: "接頭規格 Connector Spec", total: "總額定功率", yr3: "3 年原廠保固" },
          en: { cable: "Cable Specification", tech: "AC/DC Technical Specification", detail: "Detailed Specification", ac: "AC Input", dc: "DC Output", acVal: "Input Voltage: 100-240Vac | Input Current: {cur} | Frequency: 50Hz-60Hz", model: "Model No.", fan: "Fan Specification", intel: "Intel Specification", dim: "Dimensions", eff: "Efficiency Level", prot: "Protection", conn: "Connector Specifications", total: "Max Output Wattage", yr3: "3-Year Warranty" },
          ja: { cable: "ケーブル仕様 Cable Specification", tech: "AC/DC 技術仕様 Technical Specification", detail: "詳細仕様 Detailed Specification", ac: "AC 入力", dc: "DC 出力", acVal: "入力電圧：100-240Vac ｜ 入力電流：{cur} ｜ 周波数：50Hz-60Hz", model: "型番 Model No.", fan: "ファン仕様", intel: "Intel 規格", dim: "本体サイズ", eff: "効率認証", prot: "保護機能", conn: "コネクタ仕様", total: "最大総出力", yr3: "3年保証" },
          de: { cable: "Kabelspezifikation", tech: "AC/DC Technische Spezifikation", detail: "Detaillierte Spezifikation", ac: "AC-Eingang", dc: "DC-Ausgang", acVal: "Eingangsspannung: 100-240Vac | Eingangsstrom: {cur} | Frequenz: 50Hz-60Hz", model: "Modell-Nr.", fan: "Lüfter", intel: "Intel-Standard", dim: "Abmessungen", eff: "Effizienz", prot: "Schutzschaltungen", conn: "Anschlüsse", total: "Gesamtleistung", yr3: "3 Jahre Garantie" },
          fr: { cable: "Spécifications des câbles", tech: "Spécifications techniques AC/DC", detail: "Spécifications détaillées", ac: "Entrée CA", dc: "Sortie CC", acVal: "Tension : 100-240Vac | Courant : {cur} | Fréquence : 50Hz-60Hz", model: "Modèle", fan: "Ventilateur", intel: "Norme Intel", dim: "Dimensions", eff: "Rendement", prot: "Protections", conn: "Connecteurs", total: "Puissance totale", yr3: "Garantie 3 ans" },
          es: { cable: "Especificación de cables", tech: "Especificación técnica AC/DC", detail: "Especificación detallada", ac: "Entrada CA", dc: "Salida CC", acVal: "Voltaje: 100-240Vac | Corriente: {cur} | Frecuencia: 50Hz-60Hz", model: "Modelo", fan: "Ventilador", intel: "Estándar Intel", dim: "Dimensiones", eff: "Eficiencia", prot: "Protección", conn: "Conectores", total: "Potencia total", yr3: "Garantía 3 años" },
          it: { cable: "Specifiche dei cavi", tech: "Specifiche tecniche AC/DC", detail: "Specifiche dettagliate", ac: "Ingresso CA", dc: "Uscita CC", acVal: "Tensione: 100-240Vac | Corrente: {cur} | Frequenza: 50Hz-60Hz", model: "Modello", fan: "Ventola", intel: "Standard Intel", dim: "Dimensioni", eff: "Efficienza", prot: "Protezioni", conn: "Connettori", total: "Potenza totale", yr3: "Garanzia 3 anni" },
        }[langCode] || { cable: "Cable Specification", tech: "AC/DC Technical Specification", detail: "Detailed Specification", ac: "AC Input", dc: "DC Output", acVal: "Input Voltage: 100-240Vac | Input Current: {cur} | Frequency: 50Hz-60Hz", model: "Model No.", fan: "Fan Specification", intel: "Intel Specification", dim: "Dimensions", eff: "Efficiency Level", prot: "Protection", conn: "Connector Specifications", total: "Max Output Wattage", yr3: "3-Year Warranty" };

        if (pid === "aibarza-1616") {
          const rows = [
            [L.model, "ATX-PSU-T1616 (BSMI: KS-1650TM)"],
            [L.fan, "135mm Two-Ball Bearing Fan"],
            [L.intel, "Intel ATX 3.1 / ATX12V / EPS 12V · PCIe 5.1"],
            [L.dim, "165mm (L) × 150mm (W) × 86mm (H)"],
            [L.eff, "80 PLUS® Titanium & Cybenetics Titanium"],
            [L.prot, "OPP / OVP / UVP / SCP / OCP / OTP"],
            [L.ac, "100 - 240 Vac, 10 - 20A, 50 - 60 Hz"],
          ];
          const conns = [
            ["M/B 20+4pin", "1 (600mm)"],
            ["CPU 8pin", "2 (1000mm)"],
            ["PCIe 6+2pin", "4 (675mm)"],
            ["12V-2x6pin", "4 (750mm)"],
            ["Molex", "3 (450+120mm)"],
            ["SATA", "3 (400+120+120+120mm)"],
          ];
          return `
            <div class="kq-crisp-spec-wrap" style="width:100%;max-width:960px;margin:20px auto 8px;padding:clamp(18px,3vw,34px);background:#080a0f;border:1px solid rgba(255,255,255,0.14);border-radius:16px;color:#f8fafc;box-sizing:border-box;">
              <div style="border-left:4px solid #38bdf8;padding:10px 16px;background:rgba(255,255,255,0.05);font-size:clamp(1rem,2vw,1.28rem);font-weight:800;letter-spacing:0.03em;margin-bottom:18px;border-radius:4px;">${L.detail}</div>
              <div style="overflow-x:auto;-webkit-overflow-scrolling:touch;">
                <table style="width:100%;min-width:560px;border-collapse:collapse;border:1px solid rgba(203,213,225,0.45);text-align:center;font-size:0.9rem;background:#04060b;">
                  ${rows.map((r) => `<tr><th style="width:210px;padding:11px 12px;background:#141923;color:#f8fafc;border:1px solid rgba(148,163,184,0.3);font-weight:700;">${r[0]}</th><td colspan="5" style="padding:11px 14px;color:#e2e8f0;border:1px solid rgba(148,163,184,0.28);">${r[1]}</td></tr>`).join("")}
                  <tr>
                    <th rowspan="3" style="padding:11px 12px;background:#141923;color:#f8fafc;border:1px solid rgba(148,163,184,0.3);">${L.dc}</th>
                    <th style="padding:9px 6px;background:#0a0f1a;color:#fff;border:1px solid rgba(148,163,184,0.28);">+3.3V</th>
                    <th style="padding:9px 6px;background:#0a0f1a;color:#fff;border:1px solid rgba(148,163,184,0.28);">+5V</th>
                    <th style="padding:9px 6px;background:#0a0f1a;color:#38bdf8;border:1px solid rgba(148,163,184,0.28);">+12V1</th>
                    <th style="padding:9px 6px;background:#0a0f1a;color:#fff;border:1px solid rgba(148,163,184,0.28);">-12V</th>
                    <th style="padding:9px 6px;background:#0a0f1a;color:#fff;border:1px solid rgba(148,163,184,0.28);">+5VSB</th>
                  </tr>
                  <tr>
                    <td style="padding:9px 6px;border:1px solid rgba(148,163,184,0.25);">20A</td>
                    <td style="padding:9px 6px;border:1px solid rgba(148,163,184,0.25);">20A</td>
                    <td style="padding:9px 6px;font-weight:800;color:#38bdf8;border:1px solid rgba(148,163,184,0.25);">134.7A</td>
                    <td style="padding:9px 6px;border:1px solid rgba(148,163,184,0.25);">0.3A</td>
                    <td style="padding:9px 6px;border:1px solid rgba(148,163,184,0.25);">3A</td>
                  </tr>
                  <tr>
                    <td colspan="2" style="padding:9px 6px;border:1px solid rgba(148,163,184,0.25);">120W</td>
                    <td style="padding:9px 6px;font-weight:800;color:#38bdf8;border:1px solid rgba(148,163,184,0.25);">1616W</td>
                    <td style="padding:9px 6px;border:1px solid rgba(148,163,184,0.25);">3.6W</td>
                    <td style="padding:9px 6px;border:1px solid rgba(148,163,184,0.25);">15W</td>
                  </tr>
                  <tr><th style="padding:11px 12px;background:#141923;color:#f8fafc;border:1px solid rgba(148,163,184,0.3);">${L.total}</th><td colspan="5" style="padding:11px 12px;font-weight:900;font-size:1.08rem;color:#ffffff;background:#070a12;border:1px solid rgba(148,163,184,0.3);">1616W</td></tr>
                  <tr><th colspan="6" style="padding:11px 12px;background:#111827;color:#38bdf8;border:1px solid rgba(148,163,184,0.3);">${L.conn}</th></tr>
                  ${conns.map((c) => `<tr><th style="padding:10px 12px;background:#141923;color:#f8fafc;border:1px solid rgba(148,163,184,0.28);">${c[0]}</th><td colspan="5" style="padding:10px 14px;color:#e2e8f0;border:1px solid rgba(148,163,184,0.28);">${c[1]}</td></tr>`).join("")}
                </table>
              </div>
            </div>
          `;
        }

        if (pid === "mega-b2") {
          const models = [
            { w: "YL8881-550W", ac: "100V-240V, 3.3A-7A, 50-60Hz", a12: "47A", w12: "564W", tot: "550W" },
            { w: "YL8881-650W", ac: "100V-240V, 3.5A-7A, 50-60Hz", a12: "55A", w12: "660W", tot: "650W" },
            { w: "YL8881-750W", ac: "100V-240V, 4A-8A, 50-60Hz", a12: "62.5A", w12: "750W", tot: "750W" },
          ];
          return `
            <div class="kq-crisp-spec-wrap" style="width:100%;max-width:960px;margin:20px auto 8px;padding:clamp(18px,3vw,34px);background:#080a0f;border:1px solid rgba(255,255,255,0.14);border-radius:16px;color:#f8fafc;box-sizing:border-box;">
              <div style="border-left:4px solid #38bdf8;padding:10px 16px;background:rgba(255,255,255,0.05);font-size:clamp(1rem,2vw,1.28rem);font-weight:800;letter-spacing:0.03em;margin-bottom:18px;border-radius:4px;">MEGA-B II · ${L.tech}</div>
              <div style="display:flex;flex-direction:column;gap:18px;">
                ${models.map((m) => `
                  <div style="overflow-x:auto;-webkit-overflow-scrolling:touch;">
                    <div style="font-size:1.05rem;font-weight:800;color:#38bdf8;margin-bottom:8px;">${m.w}</div>
                    <table style="width:100%;min-width:520px;border-collapse:collapse;border:1px solid rgba(203,213,225,0.45);text-align:center;font-size:0.88rem;background:#04060b;">
                      <tr>
                        <th style="width:130px;padding:10px 8px;background:#141923;color:#f8fafc;border:1px solid rgba(148,163,184,0.3);">${L.ac}</th>
                        <td colspan="5" style="padding:10px 12px;color:#cbd5e1;background:#0b101b;border:1px solid rgba(148,163,184,0.3);">${m.ac}</td>
                      </tr>
                      <tr>
                        <th rowspan="4" style="padding:10px 8px;background:#141923;color:#f8fafc;border:1px solid rgba(148,163,184,0.3);">${L.dc}</th>
                        <th style="padding:9px 6px;background:#0a0f1a;color:#fff;border:1px solid rgba(148,163,184,0.28);">+3.3V</th>
                        <th style="padding:9px 6px;background:#0a0f1a;color:#fff;border:1px solid rgba(148,163,184,0.28);">+5V</th>
                        <th style="padding:9px 6px;background:#0a0f1a;color:#fbbf24;border:1px solid rgba(148,163,184,0.28);">+12V</th>
                        <th style="padding:9px 6px;background:#0a0f1a;color:#fff;border:1px solid rgba(148,163,184,0.28);">-12V</th>
                        <th style="padding:9px 6px;background:#0a0f1a;color:#fff;border:1px solid rgba(148,163,184,0.28);">+5VSB</th>
                      </tr>
                      <tr>
                        <td style="padding:9px 6px;border:1px solid rgba(148,163,184,0.25);">20A</td>
                        <td style="padding:9px 6px;border:1px solid rgba(148,163,184,0.25);">20A</td>
                        <td style="padding:9px 6px;font-weight:800;color:#fbbf24;border:1px solid rgba(148,163,184,0.25);">${m.a12}</td>
                        <td style="padding:9px 6px;border:1px solid rgba(148,163,184,0.25);">0.3A</td>
                        <td style="padding:9px 6px;border:1px solid rgba(148,163,184,0.25);">2.5A</td>
                      </tr>
                      <tr>
                        <td colspan="2" style="padding:9px 6px;border:1px solid rgba(148,163,184,0.25);">100W</td>
                        <td style="padding:9px 6px;font-weight:800;color:#fbbf24;border:1px solid rgba(148,163,184,0.25);">${m.w12}</td>
                        <td style="padding:9px 6px;border:1px solid rgba(148,163,184,0.25);">3.6W</td>
                        <td style="padding:9px 6px;border:1px solid rgba(148,163,184,0.25);">12.5W</td>
                      </tr>
                      <tr>
                        <td colspan="5" style="padding:10px 8px;font-weight:900;font-size:1rem;color:#ffffff;background:#070a12;border:1px solid rgba(148,163,184,0.3);">${L.total}: ${m.tot}</td>
                      </tr>
                    </table>
                  </div>
                `).join("")}
              </div>
            </div>
          `;
        }

        if (pid === "elite-series") {
          return `
            <div class="kq-crisp-spec-wrap" style="width:100%;max-width:960px;margin:20px auto 8px;padding:clamp(18px,3vw,34px);background:#080a0f;border:1px solid rgba(255,255,255,0.14);border-radius:16px;color:#f8fafc;box-sizing:border-box;">
              <div style="border-left:4px solid #a855f7;padding:10px 16px;background:rgba(255,255,255,0.05);font-size:clamp(1rem,2vw,1.28rem);font-weight:800;letter-spacing:0.03em;margin-bottom:18px;border-radius:4px;">ELITE II · ${L.cable} &amp; ${L.dc}</div>
              <div style="overflow-x:auto;-webkit-overflow-scrolling:touch;">
                <table style="width:100%;min-width:580px;border-collapse:collapse;border:1px solid rgba(203,213,225,0.45);text-align:center;font-size:0.88rem;background:#04060b;">
                  <thead>
                    <tr>
                      <th style="padding:10px;background:#141923;border:1px solid rgba(148,163,184,0.3);">ELITE II</th>
                      <th style="padding:10px;background:#141923;border:1px solid rgba(148,163,184,0.3);">${L.dc} (Max Current)</th>
                      <th style="padding:10px;background:#141923;border:1px solid rgba(148,163,184,0.3);">MB 20+4pin</th>
                      <th style="padding:10px;background:#141923;border:1px solid rgba(148,163,184,0.3);">CPU 4+4pin</th>
                      <th style="padding:10px;background:#141923;border:1px solid rgba(148,163,184,0.3);">PCIe 6+2pin</th>
                      <th style="padding:10px;background:#141923;border:1px solid rgba(148,163,184,0.3);">PATA</th>
                      <th style="padding:10px;background:#141923;border:1px solid rgba(148,163,184,0.3);">SATA</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style="padding:12px 10px;font-weight:900;color:#38bdf8;border:1px solid rgba(148,163,184,0.28);">500W</td>
                      <td style="padding:12px 10px;color:#cbd5e1;border:1px solid rgba(148,163,184,0.28);">+3.3V: 18A / +5V: 22A / +12V: 18A / -12V: 0.5A / +5VSB: 2A</td>
                      <td style="padding:12px;font-weight:700;border:1px solid rgba(148,163,184,0.28);">1</td>
                      <td style="padding:12px;font-weight:700;border:1px solid rgba(148,163,184,0.28);">1</td>
                      <td style="padding:12px;font-weight:700;border:1px solid rgba(148,163,184,0.28);">1</td>
                      <td style="padding:12px;font-weight:700;border:1px solid rgba(148,163,184,0.28);">2</td>
                      <td style="padding:12px;font-weight:700;border:1px solid rgba(148,163,184,0.28);">4</td>
                    </tr>
                    <tr>
                      <td style="padding:12px 10px;font-weight:900;color:#38bdf8;border:1px solid rgba(148,163,184,0.28);">600W</td>
                      <td style="padding:12px 10px;color:#cbd5e1;border:1px solid rgba(148,163,184,0.28);">+3.3V: 18A / +5V: 22A / +12V1/V2: 18A/18A / -12V: 0.5A / +5VSB: 2A</td>
                      <td style="padding:12px;font-weight:700;border:1px solid rgba(148,163,184,0.28);">1</td>
                      <td style="padding:12px;font-weight:700;border:1px solid rgba(148,163,184,0.28);">1</td>
                      <td style="padding:12px;font-weight:700;border:1px solid rgba(148,163,184,0.28);">2</td>
                      <td style="padding:12px;font-weight:700;border:1px solid rgba(148,163,184,0.28);">3</td>
                      <td style="padding:12px;font-weight:700;border:1px solid rgba(148,163,184,0.28);">5</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          `;
        }

        if (pid !== "silent-g3" && pid !== "silent-gx3") return "";

        const isG3 = pid === "silent-g3";
        const conns = [
          { img: "assets/official/pdp/connectors/c1.png", label: "MB 20+4PIN" },
          { img: "assets/official/pdp/connectors/c2.png", label: "CPU 4+4PIN" },
          { img: "assets/official/pdp/connectors/c3.png", label: "PCIe 6+2PIN" },
          { img: "assets/official/pdp/connectors/c4.png", label: "SATA" },
          { img: "assets/official/pdp/connectors/c5.png", label: "MOLEX (PERIPHERAL)" },
          { img: "assets/official/pdp/connectors/c6.png", label: isG3 ? "90° H++ 12V-2X6" : "H++ 12V-2X6", accent: isG3 },
        ];
        const cableRows = isG3
          ? [
              ["650W", 1, 2, 2, 6, 6, 1],
              ["750W", 1, 2, 4, 8, 6, 1],
              ["850W", 1, 2, 4, 8, 6, 1],
              ["1000W", 1, 2, 6, 10, 8, 1],
            ]
          : [
              ["650W", 1, 2, 2, 4, 2, 1],
              ["750W", 1, 2, 2, 6, 3, 1],
              ["850W", 1, 2, 4, 6, 3, 1],
            ];
        const wattSpecs = isG3
          ? [
              { w: "650W", cur: "10A Max.", a12: "51.4A", w12: "649.2W" },
              { w: "750W", cur: "10A Max.", a12: "62.5A", w12: "750W" },
              { w: "850W", cur: "10A Max.", a12: "70.8A", w12: "850W" },
              { w: "1000W", cur: "16A Max.", a12: "83.3A", w12: "1000W" },
            ]
          : [
              { w: "650W", cur: "10A Max.", a12: "51.4A", w12: "649.2W" },
              { w: "750W", cur: "10A Max.", a12: "62.5A", w12: "750W" },
              { w: "850W", cur: "10A Max.", a12: "70.8A", w12: "850W" },
            ];

        return `
          <div class="kq-crisp-spec-wrap" style="width:100%;max-width:960px;margin:20px auto 8px;padding:clamp(18px,3vw,34px);background:#080a0f;border:1px solid rgba(255,255,255,0.14);border-radius:16px;color:#f8fafc;box-sizing:border-box;">
            <div style="border-left:4px solid #f59e0b;padding:10px 16px;background:rgba(255,255,255,0.05);font-size:clamp(1rem,2vw,1.28rem);font-weight:800;letter-spacing:0.03em;margin-bottom:18px;border-radius:4px;">${L.cable}</div>
            <div style="overflow-x:auto;-webkit-overflow-scrolling:touch;margin-bottom:28px;">
              <table style="width:100%;min-width:620px;border-collapse:collapse;text-align:center;font-size:0.92rem;">
                <thead>
                  <tr>
                    <th style="width:92px;padding:8px;"></th>
                    ${conns.map((c) => `<th style="padding:8px 6px 12px;vertical-align:bottom;border-bottom:2px solid rgba(255,255,255,0.22);"><div style="background:#000;border:1px solid ${c.accent ? "#f59e0b" : "rgba(255,255,255,0.2)"};border-radius:8px;padding:4px;margin-bottom:8px;height:68px;display:flex;align-items:center;justify-content:center;"><img src="${c.img}" alt="${c.label}" style="max-width:100%;max-height:60px;object-fit:contain;" /></div><span style="display:block;font-size:0.75rem;font-weight:700;color:${c.accent ? "#fbbf24" : "#e2e8f0"};line-height:1.25;">${c.label}</span></th>`).join("")}
                  </tr>
                </thead>
                <tbody>
                  ${cableRows.map((r) => `<tr><td style="text-align:left;padding:12px 10px;font-weight:800;color:#ffffff;border-bottom:1px solid rgba(255,255,255,0.12);">${r[0]}</td>${r.slice(1).map((v, idx) => `<td style="padding:12px 8px;font-weight:700;font-size:1rem;color:${idx === 5 && isG3 ? "#fbbf24" : "#f8fafc"};border-bottom:1px solid rgba(255,255,255,0.12);">${v}</td>`).join("")}</tr>`).join("")}
                </tbody>
              </table>
            </div>

            <div style="border-left:4px solid #f59e0b;padding:10px 16px;background:rgba(255,255,255,0.05);font-size:clamp(1rem,2vw,1.28rem);font-weight:800;letter-spacing:0.03em;margin-bottom:18px;border-radius:4px;">${L.tech}</div>
            <div style="display:flex;flex-direction:column;gap:18px;">
              ${wattSpecs.map((s) => `
                <div style="display:flex;flex-wrap:wrap;align-items:center;gap:14px;padding-bottom:16px;border-bottom:1px solid rgba(255,255,255,0.08);">
                  <div style="min-width:88px;font-size:1.35rem;font-weight:900;color:#ffffff;">${s.w}</div>
                  <div style="flex:1;min-width:280px;overflow-x:auto;-webkit-overflow-scrolling:touch;">
                    <table style="width:100%;min-width:520px;border-collapse:collapse;border:1px solid rgba(203,213,225,0.45);border-radius:10px;overflow:hidden;text-align:center;font-size:0.86rem;background:#04060b;">
                      <tr>
                        <td style="width:110px;padding:10px 8px;background:#141923;font-weight:700;color:#f8fafc;border-right:1px solid rgba(148,163,184,0.35);border-bottom:1px solid rgba(148,163,184,0.35);">${L.ac}</td>
                        <td colspan="5" style="padding:10px 12px;color:#cbd5e1;background:#0b101b;border-bottom:1px solid rgba(148,163,184,0.35);">${L.acVal.replace("{cur}", s.cur)}</td>
                      </tr>
                      <tr>
                        <td rowspan="4" style="padding:10px 8px;background:#141923;font-weight:700;color:#f8fafc;border-right:1px solid rgba(148,163,184,0.35);">${L.dc}</td>
                        <th style="padding:9px 6px;color:#ffffff;background:#0a0f1a;border-right:1px solid rgba(148,163,184,0.28);border-bottom:1px solid rgba(148,163,184,0.28);">+3.3V</th>
                        <th style="padding:9px 6px;color:#ffffff;background:#0a0f1a;border-right:1px solid rgba(148,163,184,0.28);border-bottom:1px solid rgba(148,163,184,0.28);">+5V</th>
                        <th style="padding:9px 6px;color:#fbbf24;background:#0a0f1a;border-right:1px solid rgba(148,163,184,0.28);border-bottom:1px solid rgba(148,163,184,0.28);">+12V</th>
                        <th style="padding:9px 6px;color:#ffffff;background:#0a0f1a;border-right:1px solid rgba(148,163,184,0.28);border-bottom:1px solid rgba(148,163,184,0.28);">-12V</th>
                        <th style="padding:9px 6px;color:#ffffff;background:#0a0f1a;border-bottom:1px solid rgba(148,163,184,0.28);">+5VSB</th>
                      </tr>
                      <tr>
                        <td style="padding:9px 6px;border-right:1px solid rgba(148,163,184,0.25);border-bottom:1px solid rgba(148,163,184,0.25);">20A</td>
                        <td style="padding:9px 6px;border-right:1px solid rgba(148,163,184,0.25);border-bottom:1px solid rgba(148,163,184,0.25);">20A</td>
                        <td style="padding:9px 6px;font-weight:800;color:#fbbf24;border-right:1px solid rgba(148,163,184,0.25);border-bottom:1px solid rgba(148,163,184,0.25);">${s.a12}</td>
                        <td style="padding:9px 6px;border-right:1px solid rgba(148,163,184,0.25);border-bottom:1px solid rgba(148,163,184,0.25);">0.3A</td>
                        <td style="padding:9px 6px;border-bottom:1px solid rgba(148,163,184,0.25);">3A</td>
                      </tr>
                      <tr>
                        <td colspan="2" style="padding:9px 6px;border-right:1px solid rgba(148,163,184,0.25);border-bottom:1px solid rgba(148,163,184,0.25);">100W</td>
                        <td style="padding:9px 6px;font-weight:800;color:#fbbf24;border-right:1px solid rgba(148,163,184,0.25);border-bottom:1px solid rgba(148,163,184,0.25);">${s.w12}</td>
                        <td style="padding:9px 6px;border-right:1px solid rgba(148,163,184,0.25);border-bottom:1px solid rgba(148,163,184,0.25);">3.6W</td>
                        <td style="padding:9px 6px;border-bottom:1px solid rgba(148,163,184,0.25);">15W</td>
                      </tr>
                      <tr>
                        <td colspan="5" style="padding:10px 8px;font-weight:900;font-size:1rem;color:#ffffff;background:#070a12;">${s.w}</td>
                      </tr>
                    </table>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>
        `;
      };
      const filterPsuSpecImg = (list) => list;
      const langBannerMap = { en: p.pdpBannersEn, ja: p.pdpBannersJa, de: p.pdpBannersDe, fr: p.pdpBannersFr, es: p.pdpBannersEs, it: p.pdpBannersIt };
      const locBanners = langBannerMap[currentLang] || (currentLang !== "zh" ? p.pdpBannersEn : null);
      if (locBanners && locBanners.length) {
        bannersEl.classList.add("raw-mode");
        let locManualEmbed = "";
        if (p.id === "led-ceiling") {
          const MB = {
            en: "Open Full-Screen / Print PDF (English)",
            ja: "全画面表示 / PDF印刷（日本語）",
            de: "Vollbild / PDF drucken (Deutsch)",
            fr: "Plein écran / Imprimer PDF (Français)",
            es: "Pantalla completa / Imprimir PDF (Español)",
            it: "Schermo intero / Stampa PDF (Italiano)",
          };
          const mHref = `manual-13key-remote.html?lang=${encodeURIComponent(currentLang)}`;
          locManualEmbed = `
            <div style="width:100%;max-width:960px;margin:16px auto 0;background:#ffffff;border-radius:14px;overflow:hidden;border:1px solid #e4e4e7;">
              <iframe src="${mHref}&embed=1" title="13-Key Remote Manual" style="width:100%;height:960px;border:none;display:block;" loading="lazy"></iframe>
              <div style="padding:14px 20px;background:#f8fafc;border-top:1px solid #e4e4e7;text-align:center;">
                <a href="${mHref}" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;gap:8px;padding:9px 22px;border-radius:999px;background:#111111;color:#ffffff;font-size:0.86rem;font-weight:500;text-decoration:none;">📄 ${MB[currentLang] || MB.en} →</a>
              </div>
            </div>
          `;
        }
        bannersEl.innerHTML = promoVideoHtml + filterPsuSpecImg(locBanners)
          .map((src, i) => { const u = src.includes("?") ? `${src}&nc=10` : `${src}?nc=10`; return `<img src="${u}" alt="${p.name} Official Feature ${i + 1}" loading="lazy" style="width:100%;max-width:960px;height:auto;display:block;margin:0 auto;" />`; })
          .join("") + locManualEmbed;
        return;
      }
      const psuSlides = (currentLang !== "zh" && window.kqGetPsuStorySlides) ? window.kqGetPsuStorySlides(p.id, currentLang) : null;
      if (psuSlides && psuSlides.length) {
        bannersEl.classList.remove("raw-mode");
        const slidesHtml = psuSlides.map((sc) => `
            <div style="position:relative;border-radius:16px;overflow:hidden;border:1px solid rgba(255,255,255,0.12);margin-bottom:20px;background:#0a0b0e;">
              <img src="${sc.img}" alt="${sc.title}" style="width:100%;height:auto;display:block;object-fit:cover;" loading="lazy" />
              <div style="position:absolute;inset:0;background:linear-gradient(90deg,rgba(7,8,12,0.92) 0%,rgba(7,8,12,0.58) 44%,rgba(7,8,12,0.04) 76%);display:flex;align-items:center;padding:clamp(20px,4.5vw,56px);">
                <div style="max-width:460px;">
                  <span style="display:inline-block;font-size:0.75rem;letter-spacing:0.16em;text-transform:uppercase;color:#38bdf8;font-weight:700;margin-bottom:10px;">${sc.tag}</span>
                  <h3 style="font-size:clamp(1.35rem,2.7vw,2.2rem);line-height:1.22;color:#ffffff;font-weight:800;margin:0 0 12px;">${sc.title}</h3>
                  <p style="font-size:clamp(0.84rem,1.15vw,0.98rem);line-height:1.72;color:#d4d4d8;margin:0;">${sc.desc}</p>
                </div>
              </div>
            </div>
        `).join("");
        bannersEl.innerHTML = `<div class="kq-lux-story">${promoVideoHtml}${slidesHtml}</div>`;
        return;
      }
      if (p.storySlides && p.storySlides.length) {
        bannersEl.classList.remove("raw-mode");
        const slidesHtml = p.storySlides.map((sl) => {
          const sc = sl[currentLang] || (currentLang === "zh" ? sl.zh : sl.en) || sl.en || sl.zh;
          return `
            <div style="position:relative;border-radius:16px;overflow:hidden;border:1px solid rgba(255,255,255,0.12);margin-bottom:20px;background:#0a0b0e;">
              <img src="${sl.img}" alt="${sc.title}" style="width:100%;height:auto;display:block;object-fit:cover;" loading="lazy" />
              <div style="position:absolute;inset:0;background:linear-gradient(90deg,rgba(7,8,12,0.92) 0%,rgba(7,8,12,0.58) 42%,rgba(7,8,12,0.04) 72%);display:flex;align-items:center;padding:clamp(20px,4.5vw,56px);">
                <div style="max-width:440px;">
                  <span style="display:inline-block;font-size:0.75rem;letter-spacing:0.16em;text-transform:uppercase;color:#cbd5e1;font-weight:700;margin-bottom:10px;">${sc.tag}</span>
                  <h3 style="font-size:clamp(1.35rem,2.7vw,2.2rem);line-height:1.22;color:#ffffff;font-weight:800;margin:0 0 12px;">${sc.title}</h3>
                  <p style="font-size:clamp(0.84rem,1.15vw,0.98rem);line-height:1.72;color:#d4d4d8;margin:0;">${sc.desc}</p>
                </div>
              </div>
            </div>
          `;
        }).join("");
        const p13 = (locPdp && locPdp.p1300Extra) || {
          k: "05 · 80 PLUS® 白金牌轉換效率與安全防護",
          h: "92%+ 白金牌超高轉換效率 · 八重工業級安全保護",
          m1: "50% 負載峰值轉換效率", m2: "原生 PCIe 5.1 12V-2x6", m3: "全日系高耐久主電容",
          m4t: "八重保護", m4: "過壓・低壓・過流・過載・短路・過溫・突波・無負載",
          t1: "高階電競 / 單卡旗艦", t2: "創作者主機 / AI 工作站", t3: "AI 運算 / 極限超頻旗艦",
        };
        const extraEngineering = p.id === "platinum-1300" ? `
          <div style="border-radius:16px;overflow:hidden;border:1px solid rgba(255,255,255,0.12);margin-bottom:20px;background:radial-gradient(circle at 80% 20%,rgba(148,163,184,0.14),#090a0f 65%);padding:clamp(24px,4vw,44px);box-sizing:border-box;">
            <span style="display:inline-block;font-size:0.75rem;letter-spacing:0.16em;color:#94a3b8;font-weight:700;margin-bottom:8px;">${p13.k || "05 · 80 PLUS® PLATINUM EFFICIENCY &amp; PROTECTION"}</span>
            <h3 style="font-size:clamp(1.3rem,2.5vw,1.95rem);color:#ffffff;font-weight:800;margin:0 0 20px;line-height:1.3;">${p13.h}</h3>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:12px;margin-bottom:20px;">
              <div style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.1);border-radius:12px;padding:16px 14px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;box-sizing:border-box;min-height:98px;"><strong style="color:#ffffff;font-size:1.4rem;line-height:1.2;margin-bottom:6px;display:block;">92%+</strong><span style="color:#cbd5e1;font-size:0.78rem;line-height:1.45;word-break:break-word;">${p13.m1}</span></div>
              <div style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.1);border-radius:12px;padding:16px 14px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;box-sizing:border-box;min-height:98px;"><strong style="color:#ffffff;font-size:1.4rem;line-height:1.2;margin-bottom:6px;display:block;">ATX 3.1</strong><span style="color:#cbd5e1;font-size:0.78rem;line-height:1.45;word-break:break-word;">${p13.m2}</span></div>
              <div style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.1);border-radius:12px;padding:16px 14px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;box-sizing:border-box;min-height:98px;"><strong style="color:#ffffff;font-size:1.4rem;line-height:1.2;margin-bottom:6px;display:block;">105°C</strong><span style="color:#cbd5e1;font-size:0.78rem;line-height:1.45;word-break:break-word;">${p13.m3}</span></div>
              <div style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.1);border-radius:12px;padding:16px 14px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;box-sizing:border-box;min-height:98px;"><strong style="color:#ffffff;font-size:1.4rem;line-height:1.2;margin-bottom:6px;display:block;">${p13.m4t || "8-WAY"}</strong><span style="color:#cbd5e1;font-size:0.76rem;line-height:1.45;word-break:break-word;overflow-wrap:anywhere;">${p13.m4}</span></div>
            </div>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:12px;">
              <div style="background:rgba(255,255,255,0.03);border:1px solid rgba(226,232,240,0.18);border-radius:12px;padding:16px;text-align:center;box-sizing:border-box;"><em style="color:#cbd5e1;font-style:normal;font-size:0.75rem;letter-spacing:0.12em;">ARES 1000P</em><strong style="display:block;color:#ffffff;font-size:1.3rem;margin:4px 0;">1000W</strong><span style="color:#cbd5e1;font-size:0.78rem;line-height:1.4;">${p13.t1}</span></div>
              <div style="background:rgba(255,255,255,0.05);border:1px solid rgba(226,232,240,0.3);border-radius:12px;padding:16px;text-align:center;box-sizing:border-box;"><em style="color:#cbd5e1;font-style:normal;font-size:0.75rem;letter-spacing:0.12em;">ARES 1200P</em><strong style="display:block;color:#ffffff;font-size:1.3rem;margin:4px 0;">1200W</strong><span style="color:#cbd5e1;font-size:0.78rem;line-height:1.4;">${p13.t2}</span></div>
              <div style="background:rgba(255,255,255,0.07);border:1px solid rgba(226,232,240,0.42);border-radius:12px;padding:16px;text-align:center;box-sizing:border-box;"><em style="color:#cbd5e1;font-style:normal;font-size:0.75rem;letter-spacing:0.12em;">ARES 1300P</em><strong style="display:block;color:#ffffff;font-size:1.3rem;margin:4px 0;">1300W</strong><span style="color:#cbd5e1;font-size:0.78rem;line-height:1.4;">${p13.t3}</span></div>
            </div>
          </div>
        ` : "";
        bannersEl.innerHTML = `<div class="kq-lux-story">${promoVideoHtml}${slidesHtml}${extraEngineering}</div>`;
        return;
      }
      bannersEl.classList.add("raw-mode");
      const fromShop = new URLSearchParams(window.location.search).get("from") === "shop";
      const stripLangBannerMap = { en: p.pdpBannersEn, ja: p.pdpBannersJa, de: p.pdpBannersDe, fr: p.pdpBannersFr, es: p.pdpBannersEs, it: p.pdpBannersIt };
      const locOverride = (currentLang !== "zh" && stripLangBannerMap[currentLang] && stripLangBannerMap[currentLang].length) ? stripLangBannerMap[currentLang] : null;
      let filteredBanners = locOverride
        ? [...locOverride]
        : ((currentLang !== "zh" && p.category === "led")
            ? banners.filter((src) => !/\/pdp\/|-promo\.jpg|-detail\.jpg|remote-manual\.jpg/i.test(src))
            : [...banners]);
      if (fromShop && currentLang === "zh" && p.shopExtraBanner) {
        filteredBanners.push(p.shopExtraBanner);
      }
      if (p.category === "led" && currentLang === "zh") {
        const oldMultiRe = /led-tube-t5-shop\/6\.jpg|led-onestop-banner\.jpg|led-bulb-10w\/11\.jpg|led-bulb-13w\/11\.jpg|led-bulb-5w\/7\.jpg|led-bulb-momo\/11\.jpg|led-bulb-momo\/13\.jpg|led-downlight\/7\.jpg|led-downlight-8w\/9\.jpg|led-downlight-silver\/11\.jpg|led-flood-sensor-30w\/09\.jpg|led-flood-sensor-50w\/09\.jpg|led-flood-std-10w\/08\.jpg|led-flood-std-20w\/07\.jpg|led-flood-std-100w\/12\.jpg|led-flood-std-150w\/12\.jpg|led-flood-std-200w\/12\.jpg|led-spot-4w\/9\.jpg/i;
        filteredBanners = filteredBanners.filter((src) => !oldMultiRe.test(src));
        filteredBanners.push("assets/official/led-onestop-banner.jpg?v=1");
      }
      let extraManualBanner = "";
      if (currentLang !== "zh" && p.id === "led-ceiling") {
        const MB = {
          en: { h: "13-Key Remote Control User Manual", s: "Full key diagram, pairing & reset guide — Printable / Save as PDF", b: "Open English Manual →" },
          ja: { h: "13キーリモコン 取扱説明書", s: "全13キー機能図・ペアリング＆解除手順（印刷／PDF保存対応）", b: "日本語説明書を開く →" },
          de: { h: "Bedienungsanleitung 13-Tasten-Fernbedienung", s: "Vollständige Tastenübersicht, Kopplung & Reset (Druckbar / PDF)", b: "Deutsche Anleitung öffnen →" },
          fr: { h: "Manuel de la Télécommande 13 Touches", s: "Schéma des touches, appairage et réinitialisation (Imprimable / PDF)", b: "Ouvrir le manuel (FR) →" },
          es: { h: "Manual del Control Remoto de 13 Teclas", s: "Diagrama de teclas, vinculación y reinicio (Imprimible / PDF)", b: "Abrir manual (ES) →" },
          it: { h: "Manuale Telecomando a 13 Tasti", s: "Schema tasti, associazione e reset (Stampabile / PDF)", b: "Apri manuale (IT) →" },
        };
        const mb = MB[currentLang] || MB.en;
        extraManualBanner = `
          <div style="width:100%;max-width:960px;margin:18px auto 0;padding:28px 24px;border-radius:14px;background:#ffffff;border:1px solid #e4e4e7;text-align:center;color:#111111;">
            <h3 style="font-size:1.25rem;font-weight:700;margin:0 0 8px;color:#09090b;">📄 ${mb.h}</h3>
            <p style="font-size:0.88rem;font-weight:400;color:#3f3f46;margin:0 0 18px;">${mb.s}</p>
            <a href="manual-13key-remote.html?lang=${encodeURIComponent(currentLang)}" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;gap:8px;padding:10px 24px;border-radius:999px;background:#111111;color:#ffffff;font-size:0.88rem;font-weight:500;text-decoration:none;">${mb.b}</a>
          </div>
        `;
      }
      bannersEl.innerHTML = promoVideoHtml + filterPsuSpecImg(filteredBanners)
        .map((src, i) => { const u = src.includes("?") ? `${src}&nc=12` : `${src}?nc=12`; return `<img src="${u}" alt="${p.name} Banner ${i + 1}" loading="lazy" />`; })
        .join("") + extraManualBanner;
    };
    renderBanners();
  }

  // Industrial Datasheet Enricher (7-Language Localized, Flat Clean Layout)
  function buildIndustrialSpecs(prod, lang) {
    const L = (lang || "zh").toLowerCase();
    const isZh = L === "zh";
    const base = Array.isArray(prod.specs) ? prod.specs.slice() : [];
    const joined = base.map((s) => `${s.label} ${s.value}`).join(" ");
    const has = (re) => re.test(joined);

    const DICT = {
      model: { zh: "產品型號系列", en: "Model Series", ja: "型番シリーズ", de: "Modellserie", fr: "Série de Modèles", es: "Serie de Modelos", it: "Serie Modelli" },
      dim: { zh: "產品尺寸 (L×W×H)", en: "Dimensions (L×W×H)", ja: "外形寸法 (L×W×H)", de: "Abmessungen (L×B×H)", fr: "Dimensions (L×l×H)", es: "Dimensiones (L×A×H)", it: "Dimensioni (L×P×A)" },
      acIn: { zh: "輸入電壓與頻率", en: "Input Voltage & Frequency", ja: "入力電圧・周波数", de: "Eingangsspannung & Frequenz", fr: "Tension & Fréquence d'Entrée", es: "Voltaje y Frecuencia de Entrada", it: "Tensione e Frequenza di Ingresso" },
      acCurr: { zh: "額定輸入電流", en: "Input Current", ja: "定格入力電流", de: "Eingangsstrom", fr: "Courant d'Entrée", es: "Corriente de Entrada", it: "Corrente di Ingresso" },
      dcOut: { zh: "直流輸出規格", en: "DC Output Rails", ja: "DC 出力仕様", de: "DC-Ausgangsleistung", fr: "Sorties DC", es: "Salidas DC", it: "Uscite DC" },
      pfc: { zh: "功率因數與節能", en: "PFC / ErP Compliance", ja: "力率改善 (PFC) / ErP", de: "PFC / ErP-Konformität", fr: "PFC / Conformité ErP", es: "PFC / Cumplimiento ErP", it: "PFC / Conformità ErP" },
      holdup: { zh: "保持時間與開機訊號", en: "Hold-up Time / Power Good", ja: "保持時間 / Power Good", de: "Stützzeit / Power Good", fr: "Temps de Maintien / Power Good", es: "Tiempo de Retención / Power Good", it: "Tempo di Mantenimento / Power Good" },
      atx24: { zh: "ATX 24-Pin 接頭", en: "ATX 24-Pin Connector", ja: "ATX 24ピンコネクタ", de: "ATX 24-Pin Anschluss", fr: "Connecteur ATX 24 Broches", es: "Conector ATX 24 Pines", it: "Connettore ATX 24 Pin" },
      eps: { zh: "EPS CPU 供電接頭", en: "EPS CPU Connectors", ja: "EPS CPU コネクタ", de: "EPS CPU-Anschlüsse", fr: "Connecteurs CPU EPS", es: "Conectores CPU EPS", it: "Connettori CPU EPS" },
      pcie5: { zh: "PCIe 5.1 12V-2x6 接頭", en: "PCIe 5.1 12V-2x6 Connector", ja: "PCIe 5.1 12V-2x6 コネクタ", de: "PCIe 5.1 12V-2x6 Anschluss", fr: "Connecteur PCIe 5.1 12V-2x6", es: "Conector PCIe 5.1 12V-2x6", it: "Connettore PCIe 5.1 12V-2x6" },
      pcie62: { zh: "PCI-e 6+2 Pin 接頭", en: "PCI-e 6+2 Pin Connectors", ja: "PCI-e 6+2ピンコネクタ", de: "PCI-e 6+2 Pin Anschlüsse", fr: "Connecteurs PCI-e 6+2 Broches", es: "Conectores PCI-e 6+2 Pines", it: "Connettori PCI-e 6+2 Pin" },
      sata: { zh: "SATA 與周邊大 4-Pin", en: "SATA & Peripheral 4-Pin", ja: "SATA・ペリフェラル 4ピン", de: "SATA & 4-Pin Peripherie", fr: "SATA & Périphériques 4 Broches", es: "SATA y Periféricos 4 Pines", it: "SATA e Periferiche 4 Pin" },
      prot: { zh: "多重工業級保護", en: "Industrial Protections", ja: "保護回路", de: "Schutzschaltungen", fr: "Protections Industrielles", es: "Protecciones Industriales", it: "Protezioni Industriali" },
      mtbf: { zh: "MTBF 與工作溫度", en: "MTBF & Operating Temp", ja: "MTBF・動作温度", de: "MTBF & Betriebstemperatur", fr: "MTBF & Température", es: "MTBF y Temperatura Operativa", it: "MTBF e Temperatura Operativa" },
      cert: { zh: "安規與環保認證", en: "Safety Certifications", ja: "安全規格・認証", de: "Sicherheitszertifizierungen", fr: "Certifications de Sécurité", es: "Certificaciones de Seguridad", it: "Certificazioni di Sicurezza" },
      oem: { zh: "OEM / ODM 代工服務", en: "OEM / ODM Service", ja: "OEM / ODM 対応", de: "OEM / ODM Service", fr: "Service OEM / ODM", es: "Servicio OEM / ODM", it: "Servizio OEM / ODM" },
      pf: { zh: "功率因數與驅動", en: "Power Factor & Driver", ja: "力率 (PF)・ドライバ", de: "Leistungsfaktor & Treiber", fr: "Facteur de Puissance & Driver", es: "Factor de Potencia y Driver", it: "Fattore di Potenza e Driver" },
      cri: { zh: "演色性 (CRI)", en: "Color Rendering Index (CRI)", ja: "演色性 (CRI)", de: "Farbwiedergabeindex (CRI)", fr: "Indice de Rendu des Couleurs (IRC)", es: "Índice de Reproducción Cromática (CRI)", it: "Indice di Resa Cromatica (CRI)" },
      beam: { zh: "發光角度", en: "Beam Angle", ja: "照射角度", de: "Abstrahlwinkel", fr: "Angle de Faisceau", es: "Ángulo de Haz", it: "Angolo del Fascio" },
      rg0: { zh: "光生物安全與色容差", en: "Photobiological Safety / SDCM", ja: "光生物学的安全性 / SDCM", de: "Photobiologische Sicherheit / SDCM", fr: "Sécurité Photobiologique / SDCM", es: "Seguridad Fotobiológica / SDCM", it: "Sicurezza Fotobiologica / SDCM" },
      surge: { zh: "防雷擊突波防護", en: "Surge Protection", ja: "サージ保護", de: "Überspannungsschutz", fr: "Protection contre les Surtensions", es: "Protección contra Sobretensiones", it: "Protezione Sovratensioni" },
      radarFreq: { zh: "微波感應頻率", en: "Microwave Sensor Frequency", ja: "マイクロ波センサー周波数", de: "Mikrowellensensor-Frequenz", fr: "Fréquence Capteur Micro-ondes", es: "Frecuencia Sensor Microondas", it: "Frequenza Sensore Microonde" },
      radarSens: { zh: "偵測距離 (SENS)", en: "Detection Range (SENS)", ja: "検知距離 (SENS)", de: "Erfassungsbereich (SENS)", fr: "Portée de Détection (SENS)", es: "Rango de Detección (SENS)", it: "Raggio di Rilevamento (SENS)" },
      radarTime: { zh: "延遲熄燈時間 (TIME)", en: "Hold Time (TIME)", ja: "点灯保持時間 (TIME)", de: "Nachlaufzeit (TIME)", fr: "Durée d'Allumage (TIME)", es: "Tiempo de Retención (TIME)", it: "Tempo di Mantenimento (TIME)" },
      radarLux: { zh: "光敏照度設定 (LUX)", en: "Ambient Light Control (LUX)", ja: "照度センサー設定 (LUX)", de: "Dämmerungssensor (LUX)", fr: "Capteur de Luminosité (LUX)", es: "Control de Luz Ambiental (LUX)", it: "Sensore Crepuscolare (LUX)" },
      ip: { zh: "防護等級 (IP)", en: "Ingress Protection (IP)", ja: "保護等級 (IP)", de: "Schutzart (IP)", fr: "Indice de Protection (IP)", es: "Grado de Protección (IP)", it: "Grado di Protezione (IP)" },
      mat: { zh: "散熱結構與材質", en: "Housing & Material", ja: "放熱構造・材質", de: "Gehäuse & Material", fr: "Boîtier & Matériaux", es: "Carcasa y Materiales", it: "Corpo e Materiali" },
      life: { zh: "額定壽命、開關次數與溫濕度", en: "Lifespan, Switching & Temp", ja: "定格寿命・開閉回数・動作温度", de: "Lebensdauer, Schaltzyklen & Temp.", fr: "Durée de Vie, Cycles & Temp.", es: "Vida Útil, Ciclos y Temp.", it: "Durata, Cicli e Temperatura" },
    };
    const T = (key) => (DICT[key] && (DICT[key][L] || DICT[key].en)) || key;
    const locVal = (zhVal, enVal) => (isZh ? zhVal : enVal);
    const hasCjk = (s) => /[\u4e00-\u9fff]/.test(String(s || ""));
    const cleanBaseSpec = (s) => {
      if (isZh) return s;
      const tr = (str) => (window.kqTranslateText ? window.kqTranslateText(str, L) : str);
      const lbl = tr(s.label);
      const val = tr(s.value);
      if (hasCjk(lbl) || hasCjk(val)) return null;
      return { label: lbl, value: val };
    };

    const out = [];
    const add = (label, value, checkRe) => {
      if (!isZh || !checkRe || !has(checkRe)) out.push({ label, value });
    };

    if (prod.category === "psu") {
      const id = prod.id || "";
      const is1616 = id === "aibarza-1616";
      const isAres = id === "platinum-1300";
      const isG3 = id === "silent-g3";
      const isGx3 = id === "silent-gx3";
      const isMega = id === "mega-b2";
      const modelCode = is1616 ? "KQ-AIBARZA-1616T" : isAres ? "KQ-ARES-1000P / 1200P / 1300P" : isG3 ? "KQ-SG3-650G / 750G / 850G / 1000G" : isGx3 ? "KQ-SGX3-650G / 750G / 850G" : isMega ? "KQ-MB2-450B / 550B / 650B / 750B" : "KQ-ELITE2-500 / 600";
      const inputCurr = is1616 ? locVal("15A – 8A（115V~ / 230V~ 自動偵測）", "15A – 8A (115V~ / 230V~ Auto-Range)") : isAres ? locVal("15A – 7.5A（AC 100V–240V 全電壓）", "15A – 7.5A (AC 100V–240V Full Range)") : (isG3 || isGx3) ? locVal("10A – 5A（AC 100V–240V 全電壓）", "10A – 5A (AC 100V–240V Full Range)") : locVal("8A – 4A（AC 100V–240V 全電壓）", "8A – 4A (AC 100V–240V Full Range)");
      const rail12v = is1616 ? "+12V 134.6A (1616W) · +3.3V 20A · +5V 20A · +5Vsb 3.0A" : isAres ? "+12V 83.3A–108.3A (1000W–1300W) · +3.3V 20A · +5V 20A · +5Vsb 3.0A" : (isG3 || isGx3) ? "+12V 54.1A–83.3A (650W–1000W) · +3.3V 20A · +5V 20A · +5Vsb 3.0A" : "+12V Single Rail · +3.3V 18A · +5V 18A · +5Vsb 2.5A";
      const psuDim = is1616 ? "165 × 150 × 86 mm (ATX)" : isAres ? "160 × 150 × 86 mm (ATX)" : isG3 ? "160 × 150 × 86 mm (ATX)" : "140 × 150 × 86 mm (Compact ATX)";
      const conn12v2x6 = is1616 ? "2 × Native PCIe 5.1 12V-2x6 (H++ 600W)" : isAres ? "1–2 × Native PCIe 5.1 90° 12V-2x6 (H++ 600W)" : isG3 ? "1 × Native PCIe 5.1 90° 12V-2x6 (H++ 600W)" : isGx3 ? "1 × Native PCIe 5.1 12V-2x6 (H++ 600W)" : "N/A (PCI-e 6+2 Pin)";
      const connEps = (is1616 || isAres) ? "2 × EPS 8-Pin / 4+4-Pin" : (isG3 || isGx3) ? "2 × EPS 4+4-Pin" : "1 × EPS 4+4-Pin";
      const connPcie = is1616 ? "6 × PCI-e 6+2 Pin" : isAres ? "4–6 × PCI-e 6+2 Pin" : isG3 ? "3–4 × PCI-e 6+2 Pin" : isGx3 ? "2–4 × PCI-e 6+2 Pin" : "2 × PCI-e 6+2 Pin";
      const connSata = (is1616 || isAres) ? "8–12 × SATA · 4 × Peripheral 4-Pin" : (isG3 || isGx3) ? "6–8 × SATA · 3 × Peripheral 4-Pin" : "4–6 × SATA · 2–3 × Peripheral 4-Pin";

      add(T("model"), modelCode, /Model|型號系列/i);
      add(T("dim"), psuDim, /機身尺寸|Dimensions/i);
      base.forEach((s) => { const cs = cleanBaseSpec(s); if (cs) out.push(cs); });
      add(T("acIn"), "AC 100V – 240V · 50Hz – 60Hz", /輸入電壓|AC Input/i);
      add(T("acCurr"), inputCurr, /輸入電流|Input Current/i);
      add(T("dcOut"), rail12v, /直流輸出|DC Output|\+5Vsb/i);
      add(T("pfc"), "Active PFC (PF > 0.99) · ErP 2014 Lot 3 / Lot 6 (< 0.5W Standby)", /Active PFC|功率因數/i);
      add(T("holdup"), "Hold-up Time ≥ 16ms @ 80% Load · Power Good 100 – 150ms", /Hold-up|保持時間/i);
      add(T("atx24"), "1 × ATX 24-Pin (20+4 Pin)", /24-Pin|24 Pin/i);
      add(T("eps"), connEps, /EPS/i);
      add(T("pcie5"), conn12v2x6, /12V-2x6 顯卡接頭/i);
      add(T("pcie62"), connPcie, /PCI-e 6\+2/i);
      add(T("sata"), connSata, /Peripheral/i);
      add(T("prot"), "OVP / UVP / OCP / OPP / SCP / OTP / SIP / NLP", /Protections|八重|多重.*保護/i);
      add(T("mtbf"), "MTBF > 100,000 hrs @ 25°C · Operating Temp 0°C – 40°C / 50°C", /MTBF|平均無故障/i);
      add(T("cert"), "BSMI · CE · FCC · CB · cTUVus · RoHS · WEEE", /BSMI|RoHS|Regulatory/i);
      add(T("oem"), locVal("支援客製瓦數、線材長度、雷雕商標與企業專案供貨", "Custom wattage, cable harness, laser logo & B2B OEM/ODM available"), /OEM|ODM/i);
      return out;
    }

    // LED Lighting Industrial Datasheet (Flat Clean 7-Language Layout)
    const id = prod.id || "";
    const textAll = `${prod.name || ""} ${(prod.subtitle && prod.subtitle.zh) || ""} ${joined}`;
    const wattMatch = textAll.match(/(\d+(?:\.\d+)?)\s*W/i);
    const watt = wattMatch ? parseFloat(wattMatch[1]) : 0;
    const isSensor = id === "led-industrial" || id.startsWith("led-sensor-") || id.includes("radar");
    const isFlood = id.startsWith("led-flood-") || id === "led-industrial" || id.startsWith("led-sensor-");
    const isStrip = id === "led-strip";
    const isMr16 = id.startsWith("led-spot");
    const isT5 = id.startsWith("led-tube-t5");
    const isT8 = id === "led-tube" || id.startsWith("led-tube-radar") || id === "led-tube-golden";

    const calcCurr = (w) => {
      if (!w) return "AC 110V / 220V Constant-Current Driver";
      if (isMr16) return `AC/DC 12V ≈ ${(w / 12).toFixed(2)}A`;
      if (isStrip) return `AC 110V ≈ ${(w / 110).toFixed(2)}A / m`;
      const i110 = (w / (110 * 0.9)).toFixed(2);
      const i220 = (w / (220 * 0.9)).toFixed(2);
      return `AC 110V ≈ ${i110}A (${Math.round(parseFloat(i110) * 1000)}mA) | AC 220V ≈ ${i220}A (${Math.round(parseFloat(i220) * 1000)}mA)`;
    };

    add(T("model"), `KQ-${id.toUpperCase()}`, /Model|型號|型番|Modell|Modèle|Modelo|Modello/i);
    base.forEach((s) => { const cs = cleanBaseSpec(s); if (cs) out.push(cs); });
    add(T("acIn"), isMr16 ? "AC / DC 12V" : isStrip ? "AC 110V (60Hz)" : "AC 100V – 240V (50 / 60Hz)", /輸入電壓|適用電壓|入力電圧|Input Voltage|Spannung|Tension|Tensión|Tensione/i);
    add(T("acCurr"), calcCurr(watt), /輸入電流|Input Current|入力電流|Eingangsstrom|Courant|Corriente|Corrente/i);
    add(T("pf"), locVal("PF ≥ 0.90 · 定電流高效驅動 · 無頻閃", "PF ≥ 0.90 · Constant-Current Driver · Flicker-Free"), /功率因數|Driver|PF|力率|Leistungsfaktor|Facteur|Factor|Fattore/i);
    add(T("cri"), /85Ra|Ra\s*[≥>]\s*85/i.test(textAll) ? "Ra ≥ 85 (OEM: Ra ≥ 90)" : "Ra ≥ 80 (OEM: Ra ≥ 85 / 90)", /顯色|顯指|演色|CRI|IRC|Farbwiedergabe/i);
    add(T("beam"), isMr16 ? "30° – 60°" : isFlood ? "120°" : "120° – 160°", /發光角|配光角|Beam Angle|Abstrahlwinkel|Winkel|Angle|Ángulo|Angolo/i);
    add(T("rg0"), "IEC 62471 RG0 (Blue-Light Safe) · SDCM ≤ 5", /RG0|SDCM|光生物/i);
    if (isFlood) {
      add(T("surge"), locVal("內建防雷擊抗突波保護電路（適用戶外多雷雨環境）", "Integrated Outdoor Lightning & Surge Protection Circuit"), /突波|Surge/i);
    }
    if (isSensor) {
      add(T("radarFreq"), "5.8GHz ISM Doppler Microwave Radar", /5\.8GHz|感應頻率/i);
      add(T("radarSens"), id.includes("radar") ? "5 – 8 m Radius" : "2 – 12 m Adjustable (SENS)", /SENS|偵測距離/i);
      add(T("radarTime"), id.includes("radar") ? "20 – 30s Auto Dim-Standby" : "8s – 5 min Adjustable (TIME)", /TIME|延遲/i);
      add(T("radarLux"), id.includes("radar") ? "24H Smart Motion Sensing" : "5 – 2000 Lux Adjustable (LUX)", /LUX|光敏/i);
    }
    add(T("ip"), isFlood ? "IP66" : isStrip ? "IP67" : (id === "led-ceiling-18w" || /IP55/i.test(textAll)) ? "IP55" : (/IP50/i.test(textAll) || id === "led-commercial" || id.startsWith("led-bulb-") || id.startsWith("led-candle")) ? "IP50" : "IP20", /防護等級|防水等級|保護等級|IP Rating|Schutzart|Indice IP|Grado IP/i);
    add(T("mat"), isFlood ? locVal("高導熱壓鑄鋁合金 + 鰭片散熱 + 強化玻璃", "Die-Cast Aluminum + Fin Heatsink + Tempered Glass") : (isT5 || isT8) ? locVal("純鋁擠型散熱管 + 抗黃變光學 PC 罩", "Pure Extruded Aluminum + Anti-Yellowing Optical PC") : locVal("高導熱鋁合金散熱本體 + 阻燃防火 PC", "High-Conductivity Aluminum + Flame-Retardant PC"), /散熱.*材質|Materials|散熱結構/i);
    add(T("life"), "L70 ≥ 20,000 – 30,000 hrs · ≥ 50,000 Cycles · -20°C ~ +45°C", /壽命|寿命|工作溫度|L70|Lebensdauer|Durée|Vida útil|Durata/i);
    add(T("cert"), "BSMI R51384 · CE · CNS · RoHS · Hotline: +886-2-89701310/20", /Certifications|安規|安全認證|安全規格|Zertifiz|Certific/i);
    add(T("oem"), locVal("支援 1–4呎客製尺寸、客製色溫 (2700K–6500K)、雷雕 LOGO 與 CE/RoHS 專案", "Custom lengths (1ft–4ft), CCT (2700K–6500K), Laser Logo & CE/RoHS OEM/ODM"), /OEM|ODM/i);
    return out;
  }

  const finalSpecs = buildIndustrialSpecs(p, currentLang);

  // Cooler Master Flat 2-Column Repeater OR ROG Table Rows (Clean, Zero Extra Sub-Headers)
  const specListEl = document.getElementById("pdpSpecsList");
  if (specListEl) {
    specListEl.innerHTML = finalSpecs
      .map(
        (s) => `<li class="cm-repeater-item"><span class="repeater-item__label">${s.label}</span><span class="repeater-item__value">${s.value}</span></li>`
      )
      .join("");
  }

  const rogTableEl = document.getElementById("rogSpecRows");
  if (rogTableEl) {
    rogTableEl.innerHTML = finalSpecs
      .map(
        (s) => `<tr class="rog-spec-row"><th>${s.label}</th><td>${s.value}</td></tr>`
      )
      .join("");
  }

  // Inject 7-Language 13-Key Remote Control Manual Download on 50W Ceiling Light (both CM & ROG)
  const oldMan = document.getElementById("kqRemoteManualRow");
  if (oldMan) oldMan.remove();
  if (p.id === "led-ceiling") {
    const ML = {
      zh: { title: "13鍵遙控器使用說明書（含配對／刪除配對步驟與官方 LINE）", open: "線上檢視 / 列印 PDF (7國語系)", dl: "下載說明書原圖 (JPG)" },
      en: { title: "13-Key Remote Control User Manual (Pairing & Reset Guide)", open: "View / Print PDF (English)", dl: "Download Diagram (JPG)" },
      ja: { title: "13キーリモコン 取扱説明書（ペアリング・解除手順）", open: "閲覧 / PDF印刷（日本語）", dl: "説明書画像をダウンロード" },
      de: { title: "Bedienungsanleitung 13-Tasten-Fernbedienung (Kopplung & Reset)", open: "Ansehen / PDF drucken (Deutsch)", dl: "Grafik herunterladen" },
      fr: { title: "Manuel de la Télécommande 13 Touches (Appairage & Réinitialisation)", open: "Voir / Imprimer PDF (Français)", dl: "Télécharger (JPG)" },
      es: { title: "Manual del Control Remoto de 13 Teclas (Vinculación y Reinicio)", open: "Ver / Imprimir PDF (Español)", dl: "Descargar (JPG)" },
      it: { title: "Manuale Telecomando a 13 Tasti (Associazione e Reset)", open: "Visualizza / Stampa PDF (Italiano)", dl: "Scarica (JPG)" },
    };
    const ml = ML[currentLang] || ML.en;
    const manualHref = `manual-13key-remote.html?lang=${encodeURIComponent(currentLang)}`;
    const cmDl = document.querySelector(".cm-downloads-section .container");
    const rogSpecs = document.getElementById("specs") && document.querySelector("#specs .container");
    const host = cmDl || rogSpecs;
    if (host) {
      const row = document.createElement("div");
      row.id = "kqRemoteManualRow";
      row.className = cmDl ? "cm-download-row" : "";
      if (!cmDl) {
        row.style.cssText = "margin-top:28px;padding:20px 24px;border:1px solid #e4e4e7;border-radius:12px;background:#f8fafc;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;";
      } else {
        row.style.marginBottom = "12px";
      }
      row.innerHTML = `
        <span style="font-weight:500;color:${cmDl ? "inherit" : "#111111"};">📄 ${ml.title}</span>
        <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;">
          <a href="${manualHref}" target="_blank" rel="noopener" class="${cmDl ? "cm-download-link" : ""}" style="${cmDl ? "" : "padding:8px 16px;border-radius:999px;background:#111111;color:#ffffff;font-size:0.84rem;text-decoration:none;font-weight:500;"}">${ml.open}</a>
          ${currentLang === "zh" ? `<a href="assets/official/pdp/led-ceiling/remote-manual.jpg?v=1" download="KissQuiet-13Key-Remote-Manual.jpg" class="${cmDl ? "cm-download-link" : ""}" style="${cmDl ? "" : "padding:8px 16px;border-radius:999px;background:#ffffff;border:1px solid #d4d4d8;color:#111111;font-size:0.84rem;text-decoration:none;font-weight:400;"}">${ml.dl}</a>` : ""}
        </div>
      `;
      if (cmDl) {
        const firstRow = cmDl.querySelector(".cm-download-row");
        cmDl.insertBefore(row, firstRow);
      } else {
        host.appendChild(row);
      }
    }
  }

  const stickyTitle = document.getElementById("rogStickyTitle");
  if (stickyTitle) stickyTitle.textContent = p.name;

  // Cross-edition switcher link keeps current product ID!
  const crossBtn = document.getElementById("crossEditionLink");
  if (crossBtn) {
    const isRog = document.body.classList.contains("rog-edition");
    crossBtn.href = isRog ? `product.html?id=${p.id}` : `kissquiet-product.html?id=${p.id}`;
  }
  if (window.kqLocalizeDom) window.kqLocalizeDom(currentLang);
  if (window.kqLocalizeLedUi) window.kqLocalizeLedUi(currentLang);
}

function calculatePSU() {
  const cpuEl = document.getElementById("calcCpu");
  if (!cpuEl) return;
  const cpuW = Number(cpuEl.value);
  const gpuW = Number(document.getElementById("calcGpu").value);
  const extrasW = Number(document.getElementById("calcExtras").value);
  const headroom = Number(document.getElementById("calcHeadroom").value);
  const rawLoad = cpuW + gpuW + extrasW;
  const recommended = Math.ceil((rawLoad * headroom) / 50) * 50;

  let model = "SILENT GX3 金牌 650W";
  let modelId = "silent-gx3";
  if (recommended <= 550) { model = "MEGA-B II 550W"; modelId = "mega-b2"; }
  else if (recommended <= 750) { model = "Silent G3 金牌 750W"; modelId = "silent-g3"; }
  else if (recommended <= 850) { model = "Silent G3 金牌 850W"; modelId = "silent-g3"; }
  else if (recommended <= 1000) { model = "Silent G3 金牌 1000W"; modelId = "silent-g3"; }
  else { model = "AIBARZA 鈦金牌 1616W"; modelId = "aibarza-1616"; }

  const loadFmt = {
    zh: `預估負載 ${rawLoad}W · 建議 ≥ ${recommended}W`,
    en: `Est. Load ${rawLoad}W · Recommended ≥ ${recommended}W`,
    ja: `推定消費電力 ${rawLoad}W · 推奨容量 ≥ ${recommended}W`,
    de: `Geschätzte Last ${rawLoad}W · Empfohlen ≥ ${recommended}W`,
    fr: `Charge estimée ${rawLoad}W · Recommandé ≥ ${recommended}W`,
    es: `Carga estimada ${rawLoad}W · Recomendado ≥ ${recommended}W`,
    it: `Carico stimato ${rawLoad}W · Consigliato ≥ ${recommended}W`,
  };
  document.getElementById("calcLoadText").textContent = loadFmt[currentLang] || loadFmt.en;
  document.getElementById("calcModelName").textContent = window.kqTranslateText ? window.kqTranslateText(model, currentLang) : model;
  const specLink = document.getElementById("calcSpecBtn");
  if (specLink) specLink.href = getDetailHref(modelId);
}

document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");
  if (header) {
    window.addEventListener("scroll", () => header.classList.toggle("scrolled", window.scrollY > 24));
  }

  const defaultCat = document.body.getAttribute("data-default-cat");
  if (defaultCat) currentCategory = defaultCat;

  const prevBtn = document.getElementById("prevSlideBtn");
  const nextBtn = document.getElementById("nextSlideBtn");
  if (prevBtn) prevBtn.addEventListener("click", () => { goToSlide(currentSlide - 1); startCarousel(); });
  if (nextBtn) nextBtn.addEventListener("click", () => { goToSlide(currentSlide + 1); startCarousel(); });
  document.querySelectorAll(".dot-btn").forEach((dot, idx) => {
    dot.addEventListener("click", () => { goToSlide(idx); startCarousel(); });
  });
  startCarousel();
  const heroCarouselEl = document.querySelector(".rog-hero-carousel");
  if (heroCarouselEl) {
    let touchStartX = 0;
    heroCarouselEl.addEventListener("touchstart", (e) => {
      if (e.touches && e.touches[0]) touchStartX = e.touches[0].clientX;
    }, { passive: true });
    heroCarouselEl.addEventListener("touchend", (e) => {
      if (!e.changedTouches || !e.changedTouches[0]) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 42) {
        goToSlide(dx < 0 ? currentSlide + 1 : currentSlide - 1);
        startCarousel();
      }
    }, { passive: true });
  }

  // Unified International Flagship Top-Navbar Mega Menu (Cooler Master + ROG)
  (function initUnifiedMegaMenu() {
    const isRog = document.body.classList.contains("rog-edition");
    const prodPage = isRog ? "kissquiet-product.html" : "product.html";
    const ledPage = isRog ? "kissquiet-led.html" : "led.html";
    const psuPage = isRog ? "kissquiet-psu.html" : "psu.html";
    const accent = isRog ? "#e11d48" : "#9333ea";
    const borderCol = isRog ? "rgba(225,29,72,0.42)" : "rgba(147,51,234,0.4)";

    let mega = document.getElementById("megaMenu");
    if (!mega) {
      mega = document.createElement("div");
      mega.id = "megaMenu";
      mega.className = "mega-menu";
      document.body.appendChild(mega);
    }

    if (!document.getElementById("kqUnifiedMegaStyle")) {
      const st = document.createElement("style");
      st.id = "kqUnifiedMegaStyle";
      st.textContent = `
        #megaMenu.kq-unified-mega {
          position: fixed;
          top: ${isRog ? "52px" : "64px"};
          left: 0;
          right: 0;
          z-index: 998;
          background: rgba(11, 12, 16, 0.97);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid ${borderCol};
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.7);
          padding: 24px 0 30px;
          display: none;
        }
        #megaMenu.kq-unified-mega.open { display: block; }
        .kq-mega-tabs {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 18px;
          padding-bottom: 12px;
          border-bottom: 1px solid rgba(255,255,255,0.1);
          flex-wrap: wrap;
        }
        .kq-mega-tab-group { display: flex; gap: 10px; flex-wrap: wrap; }
        .kq-mega-tab {
          background: rgba(255,255,255,0.06);
          color: #cbd5e1;
          border: 1px solid rgba(255,255,255,0.14);
          border-radius: 999px;
          padding: 7px 18px;
          font-size: 0.86rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .kq-mega-tab.active, .kq-mega-tab:hover {
          background: ${accent};
          border-color: ${accent};
          color: #ffffff;
        }
        .kq-mega-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 14px;
        }
        @media (max-width: 900px) { .kq-mega-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
        @media (max-width: 600px) { .kq-mega-grid { grid-template-columns: 1fr; } }
        .kq-mega-card {
          display: flex;
          flex-direction: row;
          align-items: center;
          gap: 14px;
          padding: 12px 14px;
          border-radius: 12px;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.1);
          text-decoration: none;
          transition: transform 0.18s ease, border-color 0.18s ease, background 0.18s ease;
        }
        .kq-mega-card:hover {
          transform: translateY(-2px);
          border-color: ${accent};
          background: rgba(255,255,255,0.09);
        }
        .kq-mega-thumb {
          width: 72px;
          height: 72px;
          border-radius: 8px;
          object-fit: cover;
          flex-shrink: 0;
          background: #14151b;
          border: 1px solid rgba(255,255,255,0.12);
        }
        .kq-mega-thumb.is-white {
          background: #ffffff;
          object-fit: contain;
          padding: 4px;
        }
        .kq-mega-info {
          display: flex;
          flex-direction: column;
          gap: 3px;
          min-width: 0;
        }
        .kq-mega-card strong { color: #ffffff; font-size: 0.94rem; font-weight: 700; }
        .kq-mega-card span { color: #94a3b8; font-size: 0.78rem; line-height: 1.4; }
        .kq-mega-card em { color: ${accent}; font-style: normal; font-size: 0.7rem; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; }
      `;
      document.head.appendChild(st);
    }

    mega.classList.add("kq-unified-mega");
    mega.innerHTML = `
      <div class="container">
        <div class="kq-mega-tabs">
          <div class="kq-mega-tab-group">
            <button type="button" class="kq-mega-tab active" data-kq-mega="psu">電源供應器 PSU 全系列</button>
            <button type="button" class="kq-mega-tab" data-kq-mega="led">LED 節能照明全系列</button>
          </div>
          <a href="${psuPage}" id="kqMegaViewAllLink" style="color:${accent};font-size:0.84rem;font-weight:700;text-decoration:none;">瀏覽全部電源供應器 →</a>
        </div>
        <div class="kq-mega-grid" id="kqMegaPsuGrid">
          <a href="${prodPage}?id=aibarza-1616" class="kq-mega-card">
            <img src="assets/composites/rog-aibarza.jpg?v=32" alt="AIBARZA 1616W" class="kq-mega-thumb" />
            <div class="kq-mega-info"><em>FLAGSHIP TITANIUM</em><strong>AIBARZA 鈦金牌 1616W</strong><span>MIT 台灣製造雙鈦金 · 全數位 AI 工作站旗艦</span></div>
          </a>
          <a href="${prodPage}?id=silent-g3" class="kq-mega-card">
            <img src="assets/composites/rog-silent-g3-dual.jpg?v=27" alt="SILENT G3" class="kq-mega-thumb" />
            <div class="kq-mega-info"><em>ATX 3.1 GOLD</em><strong>SILENT G3 金牌全模組</strong><span>650W–1000W 黑白雙色 · 原生 90° H++ · 7 年 / 10 年保固</span></div>
          </a>
          <a href="${prodPage}?id=silent-gx3" class="kq-mega-card">
            <img src="assets/composites/rog-silent-gx3.jpg?v=71" alt="SILENT GX3" class="kq-mega-thumb" />
            <div class="kq-mega-info"><em>80 PLUS GOLD</em><strong>SILENT GX3 金牌直出壓紋線</strong><span>650W–850W 雙金認證 · 黑白雙色直出壓紋線 · 5 年保固</span></div>
          </a>
          <a href="${prodPage}?id=mega-b2" class="kq-mega-card">
            <img src="assets/composites/rog-mega-b2.jpg?v=1" alt="MEGA-B II" class="kq-mega-thumb" />
            <div class="kq-mega-info"><em>80 PLUS BRONZE</em><strong>MEGA-B II 銅牌電源</strong><span>全日系電解電容主流電競首選 · 5 年原廠保固</span></div>
          </a>
          <a href="${prodPage}?id=elite-series" class="kq-mega-card">
            <img src="assets/official/psu-elite.jpg?v=69" alt="ELITE II" class="kq-mega-thumb" />
            <div class="kq-mega-info"><em>JAPANESE CAPS</em><strong>ELITE II 500W / 600W</strong><span>日本電容高穩定裝機電源 · 全電壓靜音溫控</span></div>
          </a>
          <a href="${psuPage}" class="kq-mega-card">
            <img src="assets/composites/banner-silent-g3-hero.jpg?v=1" alt="全部 PSU 總覽" class="kq-mega-thumb" />
            <div class="kq-mega-info"><em>ALL POWER SUPPLIES</em><strong>檢視全部電源與瓦數試算</strong><span>全系列 PSU 規格比較 · 裝機瓦數試算工具</span></div>
          </a>
        </div>
        <div class="kq-mega-grid" id="kqMegaLedGrid" style="display:none;">
          <a href="${ledPage}#sub=flood" class="kq-mega-card">
            <img src="assets/composites/white/led-flood-desk.jpg?v=21" alt="投射燈" class="kq-mega-thumb is-white" />
            <div class="kq-mega-info"><em>OUTDOOR · IP66</em><strong>投射燈 / 感應燈</strong><span>IP66 感應投光燈 · 10W–200W 質感黑防水投射燈</span></div>
          </a>
          <a href="${ledPage}#sub=indoor" class="kq-mega-card">
            <img src="assets/official/led-ceiling-50w-white.jpg?v=12" alt="吸頂與崁燈" class="kq-mega-thumb is-white" />
            <div class="kq-mega-info"><em>ARCHITECTURAL</em><strong>崁燈 / 吸頂 / 平板燈</strong><span>50W 雪之光 · 18W 三防 · 42W 平板燈 · 全系列崁燈</span></div>
          </a>
          <a href="${ledPage}#sub=bulb" class="kq-mega-card">
            <img src="assets/composites/white/led-bulb-desk.jpg?v=67" alt="LED 燈泡" class="kq-mega-thumb is-white" />
            <div class="kq-mega-info"><em>COOLTECH® E27</em><strong>LED 燈泡 / 蠟燭燈</strong><span>5W / 10W / 13W / 18W 全鋁散熱超廣角 · E14 蠟燭燈</span></div>
          </a>
          <a href="${ledPage}#sub=tube" class="kq-mega-card">
            <img src="assets/official/led-t8-4ft.jpg?v=2" alt="T8 T5 燈管" class="kq-mega-thumb is-white" />
            <div class="kq-mega-info"><em>LINEAR TUBE</em><strong>T8 / T5 燈管</strong><span>T8 獨家鋁散熱 1–4 呎 · T5 一體式串接不斷光</span></div>
          </a>
          <a href="${ledPage}#sub=track" class="kq-mega-card">
            <img src="assets/official/led-track.jpg?v=2" alt="軌道燈 MR16" class="kq-mega-thumb is-white" />
            <div class="kq-mega-info"><em>COMMERCIAL SPOT</em><strong>軌道燈 / MR16 杯燈</strong><span>5W–13W 質感黑軌道燈 · 4W / 5W / 6W MR16 杯燈</span></div>
          </a>
          <a href="${ledPage}#sub=project" class="kq-mega-card">
            <img src="assets/official/led-flood-std-50w-white.jpg?v=10" alt="工業專案" class="kq-mega-thumb is-white" />
            <div class="kq-mega-info"><em>INDUSTRIAL B2B</em><strong>工業 / 工程專案燈具</strong><span>IP66 投射燈 · 微波感應投光燈 · 商空平板燈</span></div>
          </a>
        </div>
      </div>
    `;

    // Top navbar keeps direct links (電源供應器 / LED 照明) without injecting a separate 產品分類 button
    const megaTrigger = document.getElementById("megaTriggerBtn");

    const switchMegaTab = (tab) => {
      mega.querySelectorAll(".kq-mega-tab").forEach((b) => b.classList.toggle("active", b.getAttribute("data-kq-mega") === tab));
      const lg = document.getElementById("kqMegaLedGrid");
      const pg = document.getElementById("kqMegaPsuGrid");
      if (lg) lg.style.display = tab === "led" ? "grid" : "none";
      if (pg) pg.style.display = tab === "psu" ? "grid" : "none";
      const allLink = document.getElementById("kqMegaViewAllLink");
      if (allLink) {
        allLink.href = tab === "psu" ? psuPage : ledPage;
        allLink.textContent = tab === "psu" ? "瀏覽全部電源供應器 →" : "瀏覽全部 LED 照明 →";
      }
    };

    let openedByHoverAt = 0;
    const openMega = (tab, fromHover) => {
      if (tab) switchMegaTab(tab);
      if (!mega.classList.contains("open") && fromHover) openedByHoverAt = Date.now();
      mega.classList.add("open");
      const so = document.getElementById("searchOverlay");
      if (so) so.classList.remove("open");
    };

    let closeTimer = null;
    const scheduleClose = () => {
      clearTimeout(closeTimer);
      closeTimer = setTimeout(() => mega.classList.remove("open"), 280);
    };
    const cancelClose = () => clearTimeout(closeTimer);

    mega.querySelectorAll(".kq-mega-tab").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        switchMegaTab(btn.getAttribute("data-kq-mega"));
      });
    });

    mega.addEventListener("mouseenter", cancelClose);
    mega.addEventListener("mouseleave", scheduleClose);

    if (megaTrigger) {
      megaTrigger.addEventListener("click", (e) => {
        e.stopPropagation();
        cancelClose();
        if (mega.classList.contains("open") && Date.now() - openedByHoverAt > 450) {
          mega.classList.remove("open");
        } else {
          openMega("led", false);
        }
      });
      megaTrigger.addEventListener("mouseenter", () => {
        cancelClose();
        openMega("led", true);
      });
      megaTrigger.addEventListener("mouseleave", scheduleClose);
    }

    // Clicking top-bar 電源供應器 or LED 照明 goes directly to full product series pages without hover popup obstruction

    // Close mega menu when clicking a category link on the same page
    mega.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => mega.classList.remove("open"));
    });

    document.addEventListener("click", (e) => {
      if (!mega.contains(e.target) && (!megaTrigger || !megaTrigger.contains(e.target))) {
        mega.classList.remove("open");
      }
    });
  })();

  const searchOverlay = document.getElementById("searchOverlay");
  const searchOpenBtn = document.getElementById("searchOpenBtn");
  if (searchOverlay && searchOpenBtn) {
    searchOpenBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      searchOverlay.classList.toggle("open");
      const mm = document.getElementById("megaMenu");
      if (mm) mm.classList.remove("open");
      if (searchOverlay.classList.contains("open")) document.getElementById("globalSearchInput").focus();
    });
  }

  const globalSearchInput = document.getElementById("globalSearchInput");
  if (globalSearchInput) {
    globalSearchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderCatalog();
    });
  }

  const mobileBtn = document.getElementById("mobileMenuBtn");
  if (mobileBtn) {
    mobileBtn.addEventListener("click", () => document.getElementById("navLinks").classList.toggle("open"));
  }

  document.querySelectorAll(".tone-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tone-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      document.body.setAttribute("data-stage-tone", btn.getAttribute("data-tone"));
      renderCatalog();
    });
  });

  document.querySelectorAll("[data-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-cat]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentCategory = btn.getAttribute("data-cat");
      renderCatalog();
    });
  });

  const sortSel = document.getElementById("sortOrderSelect");
  if (sortSel) {
    sortSel.addEventListener("change", (e) => {
      currentSort = e.target.value;
      renderCatalog();
    });
  }

  ["calcCpu", "calcGpu", "calcExtras", "calcHeadroom"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("change", calculatePSU);
  });

  const savedLang = localStorage.getItem("kq_lang");
  if (savedLang && I18N[savedLang]) currentLang = savedLang;

  const langSel = document.getElementById("langSelect");
  if (langSel) {
    langSel.value = currentLang;
    langSel.addEventListener("change", (e) => {
      currentLang = e.target.value;
      localStorage.setItem("kq_lang", currentLang);
      if (currentLang === "zh" && new URLSearchParams(window.location.search).has("lang")) {
        const u = new URL(window.location.href);
        u.searchParams.delete("lang");
        history.replaceState({}, "", u.toString());
      }
      applyLanguage();
      // Kiss Quiet Signature Glassmorphic Global Search + Side-by-Side Product Compare
  (function initKissQuietSearchAndCompare() {
    const tr = (s) => (window.kqTranslateText ? window.kqTranslateText(s, currentLang) : s);
    const getProdHref = (id) => `kissquiet-product.html?id=${encodeURIComponent(id)}`;
    const navRight = document.querySelector(".rog-nav-right");
    if (navRight && !document.getElementById("kqGlobalSearchBtn")) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.id = "kqGlobalSearchBtn";
      btn.setAttribute("aria-label", "Search Kiss Quiet");
      btn.innerHTML = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>`;
      btn.style.cssText = "display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;border-radius:999px;border:1px solid rgba(56,189,248,0.38);background:rgba(15,23,42,0.75);color:#38bdf8;cursor:pointer;margin-right:8px;transition:transform 0.15s,background 0.15s;";
      navRight.insertBefore(btn, navRight.firstChild);

      const modal = document.createElement("div");
      modal.id = "kqGlobalSearchModal";
      modal.style.cssText = "position:fixed;inset:0;z-index:9998;display:none;align-items:flex-start;justify-content:center;padding:86px 16px 24px;background:rgba(4,7,14,0.78);backdrop-filter:blur(14px);";
      modal.innerHTML = `
        <div style="width:min(680px,100%);background:rgba(12,16,26,0.96);border:1px solid rgba(56,189,248,0.32);border-radius:20px;box-shadow:0 24px 70px rgba(0,0,0,0.7);overflow:hidden;">
          <div style="display:flex;align-items:center;gap:10px;padding:14px 18px;border-bottom:1px solid rgba(255,255,255,0.08);">
            <span style="color:#38bdf8;font-size:1.05rem;">🔍</span>
            <input id="kqGlobalSearchInput" type="search" placeholder="搜尋 Kiss Quiet 型號、瓦數、LED 流明或規格（如 850W、12V-2x6、IP66、18W）..." style="flex:1;background:transparent;border:none;outline:none;color:#ffffff;font-size:0.98rem;" />
            <button type="button" id="kqGlobalSearchClose" style="border:none;background:rgba(255,255,255,0.08);color:#cbd5e1;width:30px;height:30px;border-radius:999px;cursor:pointer;font-weight:700;">✕</button>
          </div>
          <div id="kqGlobalSearchResults" style="max-height:58vh;overflow-y:auto;padding:12px 16px;display:flex;flex-direction:column;gap:8px;"></div>
        </div>
      `;
      document.body.appendChild(modal);

      const input = document.getElementById("kqGlobalSearchInput");
      const resEl = document.getElementById("kqGlobalSearchResults");
      const renderResults = (q) => {
        const term = (q || "").trim().toLowerCase();
        const pool = PRODUCTS.filter((p) => !p.shopOnly);
        const hits = term
          ? pool.filter((p) => {
              const hay = [p.id, p.name, p.subtitle?.zh, p.subtitle?.en, ...(p.highlights || []), ...((p.specs || []).map((s) => `${s.label} ${s.value}`))].join(" ").toLowerCase();
              return hay.includes(term);
            })
          : pool.slice(0, 8);
        if (!hits.length) {
          resEl.innerHTML = `<div style="padding:26px;text-align:center;color:#94a3b8;font-size:0.9rem;">${currentLang === "zh" ? "找不到相符產品，試試輸入 850W、1616W、IP66 或 18W" : "No matching products found."}</div>`;
          return;
        }
        resEl.innerHTML = hits.slice(0, 14).map((p) => {
          const dispName = tr(p.name);
          const dispSub = (p.subtitle && p.subtitle[currentLang]) || tr((p.subtitle && p.subtitle.zh) || "");
          const thumb = p.imageWhite || p.imageRog || p.imageDark;
          return `
            <a href="${getProdHref(p.id)}" style="display:flex;align-items:center;gap:12px;padding:10px 12px;border-radius:14px;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.07);text-decoration:none;color:#f8fafc;transition:border-color 0.15s;">
              <img src="${thumb}" alt="${dispName}" style="width:48px;height:48px;border-radius:10px;object-fit:cover;background:#000;flex-shrink:0;" />
              <div style="min-width:0;flex:1;">
                <div style="font-size:0.92rem;font-weight:700;color:#ffffff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${dispName}</div>
                <div style="font-size:0.78rem;color:#94a3b8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${dispSub}</div>
              </div>
              <span style="font-size:0.74rem;padding:4px 10px;border-radius:999px;background:rgba(56,189,248,0.14);color:#38bdf8;font-weight:700;flex-shrink:0;">${p.category.toUpperCase()}</span>
            </a>
          `;
        }).join("");
      };
      btn.addEventListener("click", () => {
        modal.style.display = "flex";
        renderResults(input.value);
        setTimeout(() => input.focus(), 40);
      });
      document.getElementById("kqGlobalSearchClose")?.addEventListener("click", () => { modal.style.display = "none"; });
      modal.addEventListener("click", (e) => { if (e.target === modal) modal.style.display = "none"; });
      input.addEventListener("input", () => renderResults(input.value));
    }

    // Side-by-Side Product Compare Drawer + Modal
    window._kqCompareIds = window._kqCompareIds || [];
    const bar = document.createElement("div");
    bar.id = "kqCompareBar";
    bar.style.cssText = "position:fixed;bottom:16px;left:50%;transform:translateX(-50%);z-index:9990;display:none;align-items:center;gap:12px;padding:10px 18px;border-radius:999px;background:rgba(10,16,28,0.94);backdrop-filter:blur(16px);border:1px solid rgba(56,189,248,0.45);box-shadow:0 14px 36px rgba(0,0,0,0.65);color:#f8fafc;max-width:94vw;flex-wrap:wrap;justify-content:center;";
    document.body.appendChild(bar);

    const cmpModal = document.createElement("div");
    cmpModal.id = "kqCompareModal";
    cmpModal.style.cssText = "position:fixed;inset:0;z-index:9999;display:none;align-items:center;justify-content:center;padding:20px;background:rgba(4,7,14,0.82);backdrop-filter:blur(14px);";
    cmpModal.innerHTML = `<div id="kqCompareBox" style="width:min(980px,100%);max-height:86vh;overflow-y:auto;background:#0b101b;border:1px solid rgba(56,189,248,0.35);border-radius:20px;padding:22px;color:#f8fafc;"></div>`;
    document.body.appendChild(cmpModal);
    cmpModal.addEventListener("click", (e) => { if (e.target === cmpModal) cmpModal.style.display = "none"; });

    const syncCompareUI = () => {
      const ids = window._kqCompareIds;
      document.querySelectorAll(".kq-cmp-btn").forEach((b) => {
        const on = ids.includes(b.getAttribute("data-kq-cmp"));
        b.style.background = on ? "linear-gradient(90deg,#0ea5e9,#10b981)" : "rgba(56,189,248,0.08)";
        b.style.color = on ? "#041019" : "#38bdf8";
      });
      if (!ids.length) { bar.style.display = "none"; return; }
      bar.style.display = "flex";
      const items = ids.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean);
      bar.innerHTML = `
        <span style="font-size:0.82rem;font-weight:700;color:#38bdf8;">⚖️ ${items.map((p) => tr(p.name)).join(" vs ")} (${items.length}/3)</span>
        <button type="button" id="kqOpenCompareBtn" style="padding:7px 16px;border-radius:999px;border:none;background:linear-gradient(90deg,#0ea5e9,#10b981);color:#041019;font-size:0.82rem;font-weight:800;cursor:pointer;">${currentLang === "zh" ? "開始並排比較" : "Compare Now"}</button>
        <button type="button" id="kqClearCompareBtn" style="padding:6px 12px;border-radius:999px;border:1px solid rgba(255,255,255,0.22);background:transparent;color:#cbd5e1;font-size:0.78rem;cursor:pointer;">✕</button>
      `;
      document.getElementById("kqClearCompareBtn")?.addEventListener("click", () => { window._kqCompareIds = []; syncCompareUI(); });
      document.getElementById("kqOpenCompareBtn")?.addEventListener("click", () => {
        const box = document.getElementById("kqCompareBox");
        const labels = [...new Set(items.flatMap((p) => (p.specs || []).map((s) => s.label)))];
        box.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
            <h3 style="margin:0;font-size:1.2rem;color:#38bdf8;">⚖️ Kiss Quiet ${currentLang === "zh" ? "產品規格並排比較" : "Product Comparison"}</h3>
            <button type="button" id="kqCloseCompareModal" style="border:none;background:rgba(255,255,255,0.1);color:#fff;width:32px;height:32px;border-radius:999px;cursor:pointer;font-weight:700;">✕</button>
          </div>
          <div style="overflow-x:auto;">
            <table style="width:100%;min-width:560px;border-collapse:collapse;font-size:0.86rem;">
              <tr>
                <th style="width:140px;padding:10px;text-align:left;border-bottom:1px solid rgba(255,255,255,0.12);color:#94a3b8;">${currentLang === "zh" ? "型號" : "Model"}</th>
                ${items.map((p) => `<td style="padding:12px;border-bottom:1px solid rgba(255,255,255,0.12);text-align:center;"><img src="${p.imageWhite || p.imageRog || p.imageDark}" style="width:88px;height:88px;object-fit:contain;border-radius:10px;background:#05070b;margin-bottom:8px;" /><div style="font-weight:800;color:#fff;">${tr(p.name)}</div><a href="${getProdHref(p.id)}" style="display:inline-block;margin-top:6px;font-size:0.76rem;color:#38bdf8;">${currentLang === "zh" ? "查看詳情 →" : "View →"}</a></td>`).join("")}
              </tr>
              ${labels.map((lbl) => `<tr><th style="padding:10px;text-align:left;border-bottom:1px solid rgba(255,255,255,0.08);color:#cbd5e1;">${tr(lbl)}</th>${items.map((p) => { const found = (p.specs || []).find((s) => s.label === lbl); return `<td style="padding:10px;border-bottom:1px solid rgba(255,255,255,0.08);color:#e2e8f0;text-align:center;">${found ? tr(found.value) : "—"}</td>`; }).join("")}</tr>`).join("")}
            </table>
          </div>
        `;
        document.getElementById("kqCloseCompareModal")?.addEventListener("click", () => { cmpModal.style.display = "none"; });
        cmpModal.style.display = "flex";
      });
    };

    document.addEventListener("click", (e) => {
      const btn = e.target && e.target.closest ? e.target.closest(".kq-cmp-btn") : null;
      if (!btn) return;
      const id = btn.getAttribute("data-kq-cmp");
      if (!id) return;
      const idx = window._kqCompareIds.indexOf(id);
      if (idx >= 0) window._kqCompareIds.splice(idx, 1);
      else {
        if (window._kqCompareIds.length >= 3) window._kqCompareIds.shift();
        window._kqCompareIds.push(id);
      }
      syncCompareUI();
    });
  })();

  renderProductDetailPage();
      if (typeof window.kqSyncShowroomI18n === "function") {
        window.kqSyncShowroomI18n();
        setTimeout(() => window.kqSyncShowroomI18n(), 80);
      }
    });
  }

  const langBtn = document.getElementById("langToggle");
  if (langBtn) {
    langBtn.addEventListener("click", () => {
      const order = ["zh", "en", "ja", "de", "fr", "es"];
      currentLang = order[(order.indexOf(currentLang) + 1) % order.length];
      localStorage.setItem("kq_lang", currentLang);
      applyLanguage();
      // Kiss Quiet Signature Glassmorphic Global Search + Side-by-Side Product Compare
  (function initKissQuietSearchAndCompare() {
    const tr = (s) => (window.kqTranslateText ? window.kqTranslateText(s, currentLang) : s);
    const getProdHref = (id) => `kissquiet-product.html?id=${encodeURIComponent(id)}`;
    const navRight = document.querySelector(".rog-nav-right");
    if (navRight && !document.getElementById("kqGlobalSearchBtn")) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.id = "kqGlobalSearchBtn";
      btn.setAttribute("aria-label", "Search Kiss Quiet");
      btn.innerHTML = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>`;
      btn.style.cssText = "display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;border-radius:999px;border:1px solid rgba(56,189,248,0.38);background:rgba(15,23,42,0.75);color:#38bdf8;cursor:pointer;margin-right:8px;transition:transform 0.15s,background 0.15s;";
      navRight.insertBefore(btn, navRight.firstChild);

      const modal = document.createElement("div");
      modal.id = "kqGlobalSearchModal";
      modal.style.cssText = "position:fixed;inset:0;z-index:9998;display:none;align-items:flex-start;justify-content:center;padding:86px 16px 24px;background:rgba(4,7,14,0.78);backdrop-filter:blur(14px);";
      modal.innerHTML = `
        <div style="width:min(680px,100%);background:rgba(12,16,26,0.96);border:1px solid rgba(56,189,248,0.32);border-radius:20px;box-shadow:0 24px 70px rgba(0,0,0,0.7);overflow:hidden;">
          <div style="display:flex;align-items:center;gap:10px;padding:14px 18px;border-bottom:1px solid rgba(255,255,255,0.08);">
            <span style="color:#38bdf8;font-size:1.05rem;">🔍</span>
            <input id="kqGlobalSearchInput" type="search" placeholder="搜尋 Kiss Quiet 型號、瓦數、LED 流明或規格（如 850W、12V-2x6、IP66、18W）..." style="flex:1;background:transparent;border:none;outline:none;color:#ffffff;font-size:0.98rem;" />
            <button type="button" id="kqGlobalSearchClose" style="border:none;background:rgba(255,255,255,0.08);color:#cbd5e1;width:30px;height:30px;border-radius:999px;cursor:pointer;font-weight:700;">✕</button>
          </div>
          <div id="kqGlobalSearchResults" style="max-height:58vh;overflow-y:auto;padding:12px 16px;display:flex;flex-direction:column;gap:8px;"></div>
        </div>
      `;
      document.body.appendChild(modal);

      const input = document.getElementById("kqGlobalSearchInput");
      const resEl = document.getElementById("kqGlobalSearchResults");
      const renderResults = (q) => {
        const term = (q || "").trim().toLowerCase();
        const pool = PRODUCTS.filter((p) => !p.shopOnly);
        const hits = term
          ? pool.filter((p) => {
              const hay = [p.id, p.name, p.subtitle?.zh, p.subtitle?.en, ...(p.highlights || []), ...((p.specs || []).map((s) => `${s.label} ${s.value}`))].join(" ").toLowerCase();
              return hay.includes(term);
            })
          : pool.slice(0, 8);
        if (!hits.length) {
          resEl.innerHTML = `<div style="padding:26px;text-align:center;color:#94a3b8;font-size:0.9rem;">${currentLang === "zh" ? "找不到相符產品，試試輸入 850W、1616W、IP66 或 18W" : "No matching products found."}</div>`;
          return;
        }
        resEl.innerHTML = hits.slice(0, 14).map((p) => {
          const dispName = tr(p.name);
          const dispSub = (p.subtitle && p.subtitle[currentLang]) || tr((p.subtitle && p.subtitle.zh) || "");
          const thumb = p.imageWhite || p.imageRog || p.imageDark;
          return `
            <a href="${getProdHref(p.id)}" style="display:flex;align-items:center;gap:12px;padding:10px 12px;border-radius:14px;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.07);text-decoration:none;color:#f8fafc;transition:border-color 0.15s;">
              <img src="${thumb}" alt="${dispName}" style="width:48px;height:48px;border-radius:10px;object-fit:cover;background:#000;flex-shrink:0;" />
              <div style="min-width:0;flex:1;">
                <div style="font-size:0.92rem;font-weight:700;color:#ffffff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${dispName}</div>
                <div style="font-size:0.78rem;color:#94a3b8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${dispSub}</div>
              </div>
              <span style="font-size:0.74rem;padding:4px 10px;border-radius:999px;background:rgba(56,189,248,0.14);color:#38bdf8;font-weight:700;flex-shrink:0;">${p.category.toUpperCase()}</span>
            </a>
          `;
        }).join("");
      };
      btn.addEventListener("click", () => {
        modal.style.display = "flex";
        renderResults(input.value);
        setTimeout(() => input.focus(), 40);
      });
      document.getElementById("kqGlobalSearchClose")?.addEventListener("click", () => { modal.style.display = "none"; });
      modal.addEventListener("click", (e) => { if (e.target === modal) modal.style.display = "none"; });
      input.addEventListener("input", () => renderResults(input.value));
    }

    // Side-by-Side Product Compare Drawer + Modal
    window._kqCompareIds = window._kqCompareIds || [];
    const bar = document.createElement("div");
    bar.id = "kqCompareBar";
    bar.style.cssText = "position:fixed;bottom:16px;left:50%;transform:translateX(-50%);z-index:9990;display:none;align-items:center;gap:12px;padding:10px 18px;border-radius:999px;background:rgba(10,16,28,0.94);backdrop-filter:blur(16px);border:1px solid rgba(56,189,248,0.45);box-shadow:0 14px 36px rgba(0,0,0,0.65);color:#f8fafc;max-width:94vw;flex-wrap:wrap;justify-content:center;";
    document.body.appendChild(bar);

    const cmpModal = document.createElement("div");
    cmpModal.id = "kqCompareModal";
    cmpModal.style.cssText = "position:fixed;inset:0;z-index:9999;display:none;align-items:center;justify-content:center;padding:20px;background:rgba(4,7,14,0.82);backdrop-filter:blur(14px);";
    cmpModal.innerHTML = `<div id="kqCompareBox" style="width:min(980px,100%);max-height:86vh;overflow-y:auto;background:#0b101b;border:1px solid rgba(56,189,248,0.35);border-radius:20px;padding:22px;color:#f8fafc;"></div>`;
    document.body.appendChild(cmpModal);
    cmpModal.addEventListener("click", (e) => { if (e.target === cmpModal) cmpModal.style.display = "none"; });

    const syncCompareUI = () => {
      const ids = window._kqCompareIds;
      document.querySelectorAll(".kq-cmp-btn").forEach((b) => {
        const on = ids.includes(b.getAttribute("data-kq-cmp"));
        b.style.background = on ? "linear-gradient(90deg,#0ea5e9,#10b981)" : "rgba(56,189,248,0.08)";
        b.style.color = on ? "#041019" : "#38bdf8";
      });
      if (!ids.length) { bar.style.display = "none"; return; }
      bar.style.display = "flex";
      const items = ids.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean);
      bar.innerHTML = `
        <span style="font-size:0.82rem;font-weight:700;color:#38bdf8;">⚖️ ${items.map((p) => tr(p.name)).join(" vs ")} (${items.length}/3)</span>
        <button type="button" id="kqOpenCompareBtn" style="padding:7px 16px;border-radius:999px;border:none;background:linear-gradient(90deg,#0ea5e9,#10b981);color:#041019;font-size:0.82rem;font-weight:800;cursor:pointer;">${currentLang === "zh" ? "開始並排比較" : "Compare Now"}</button>
        <button type="button" id="kqClearCompareBtn" style="padding:6px 12px;border-radius:999px;border:1px solid rgba(255,255,255,0.22);background:transparent;color:#cbd5e1;font-size:0.78rem;cursor:pointer;">✕</button>
      `;
      document.getElementById("kqClearCompareBtn")?.addEventListener("click", () => { window._kqCompareIds = []; syncCompareUI(); });
      document.getElementById("kqOpenCompareBtn")?.addEventListener("click", () => {
        const box = document.getElementById("kqCompareBox");
        const labels = [...new Set(items.flatMap((p) => (p.specs || []).map((s) => s.label)))];
        box.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
            <h3 style="margin:0;font-size:1.2rem;color:#38bdf8;">⚖️ Kiss Quiet ${currentLang === "zh" ? "產品規格並排比較" : "Product Comparison"}</h3>
            <button type="button" id="kqCloseCompareModal" style="border:none;background:rgba(255,255,255,0.1);color:#fff;width:32px;height:32px;border-radius:999px;cursor:pointer;font-weight:700;">✕</button>
          </div>
          <div style="overflow-x:auto;">
            <table style="width:100%;min-width:560px;border-collapse:collapse;font-size:0.86rem;">
              <tr>
                <th style="width:140px;padding:10px;text-align:left;border-bottom:1px solid rgba(255,255,255,0.12);color:#94a3b8;">${currentLang === "zh" ? "型號" : "Model"}</th>
                ${items.map((p) => `<td style="padding:12px;border-bottom:1px solid rgba(255,255,255,0.12);text-align:center;"><img src="${p.imageWhite || p.imageRog || p.imageDark}" style="width:88px;height:88px;object-fit:contain;border-radius:10px;background:#05070b;margin-bottom:8px;" /><div style="font-weight:800;color:#fff;">${tr(p.name)}</div><a href="${getProdHref(p.id)}" style="display:inline-block;margin-top:6px;font-size:0.76rem;color:#38bdf8;">${currentLang === "zh" ? "查看詳情 →" : "View →"}</a></td>`).join("")}
              </tr>
              ${labels.map((lbl) => `<tr><th style="padding:10px;text-align:left;border-bottom:1px solid rgba(255,255,255,0.08);color:#cbd5e1;">${tr(lbl)}</th>${items.map((p) => { const found = (p.specs || []).find((s) => s.label === lbl); return `<td style="padding:10px;border-bottom:1px solid rgba(255,255,255,0.08);color:#e2e8f0;text-align:center;">${found ? tr(found.value) : "—"}</td>`; }).join("")}</tr>`).join("")}
            </table>
          </div>
        `;
        document.getElementById("kqCloseCompareModal")?.addEventListener("click", () => { cmpModal.style.display = "none"; });
        cmpModal.style.display = "flex";
      });
    };

    document.addEventListener("click", (e) => {
      const btn = e.target && e.target.closest ? e.target.closest(".kq-cmp-btn") : null;
      if (!btn) return;
      const id = btn.getAttribute("data-kq-cmp");
      if (!id) return;
      const idx = window._kqCompareIds.indexOf(id);
      if (idx >= 0) window._kqCompareIds.splice(idx, 1);
      else {
        if (window._kqCompareIds.length >= 3) window._kqCompareIds.shift();
        window._kqCompareIds.push(id);
      }
      syncCompareUI();
    });
  })();

  renderProductDetailPage();
    });
  }

  const inqForm = document.getElementById("inquiryForm");
  if (inqForm) {
    inqForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const fb = document.getElementById("formFeedback");
      if (fb) {
        fb.style.display = "block";
        fb.textContent = currentLang === "zh" ? "感謝您的提交，我們已準備好為您聯繫服務。" : "Inquiry prepared.";
      }
    });
  }

  const LED_SUBCAT_BANNERS = {
    sensor: {
      img: "assets/composites/news-outdoor-flood.jpg",
      eyebrow: "MICROWAVE SENSOR FLOODLIGHT",
      zh: { title: "IP66 微波感應 LED 投光燈系列", sub: "人來即亮、人走緩熄 · SENS / TIME / LUX 三段精準微調，守護庭院、車庫與商空安全。", tags: ["10W / 30W / 50W", "IP66 防水防塵", "美國普瑞燈珠", "BSMI 認證"] },
      en: { title: "IP66 Microwave Sensor LED Floodlights", sub: "Smart motion-activated outdoor security lighting with adjustable SENS / TIME / LUX dials.", tags: ["10W / 30W / 50W", "IP66 Waterproof", "US Bridgelux LED", "110-240V"] },
      ja: { title: "IP66 マイクロ波センサー LED 投光器シリーズ", sub: "人感自動点灯・SENS / TIME / LUX 3段階調整で庭・ガレージ・商業施設の防犯に最適。", tags: ["10W / 30W / 50W", "IP66 防水防塵", "米国Bridgelux製LED", "110-240V"] },
      de: { title: "IP66 Mikrowellen-Sensor LED-Fluter", sub: "Intelligente Bewegungssteuerung mit einstellbaren SENS / TIME / LUX Reglern für Hof & Gewerbe.", tags: ["10W / 30W / 50W", "IP66 Wasserdicht", "US Bridgelux LED", "110-240V"] },
      fr: { title: "Projecteurs LED à Détecteur Micro-ondes IP66", sub: "Éclairage extérieur à détection de mouvement avec réglages SENS / TIME / LUX précis.", tags: ["10W / 30W / 50W", "IP66 Étanche", "LED Bridgelux US", "110-240V"] },
      es: { title: "Focos LED con Sensor de Microondas IP66", sub: "Iluminación exterior con sensor de movimiento inteligente y ajustes SENS / TIME / LUX.", tags: ["10W / 30W / 50W", "IP66 Impermeable", "LED Bridgelux EE.UU.", "110-240V"] },
      it: { title: "Fari LED con Sensore a Microonde IP66", sub: "Illuminazione esterna con sensore di movimento e regolazioni SENS / TIME / LUX.", tags: ["10W / 30W / 50W", "IP66 Impermeabile", "LED Bridgelux USA", "110-240V"] },
    },
    flood: {
      img: "assets/composites/led-flood-jp-hero.jpg",
      eyebrow: "IP66 WATERPROOF FLOODLIGHT",
      zh: { title: "IP66 工業級防水 LED 投射燈系列", sub: "10W 至 200W 全瓦數齊全 · 高效壓鑄鋁散熱鰭片，專為建築立面、招牌與大型工程打造。", tags: ["10W – 200W", "IP66 戶外防雨", "AC 110V–240V", "長效散熱"] },
      en: { title: "IP66 Waterproof LED Floodlights", sub: "10W to 200W die-cast aluminum floodlights engineered for architectural facades, signage, and outdoor projects.", tags: ["10W – 200W", "IP66 Outdoor", "Full Voltage", "High Lumen"] },
      ja: { title: "IP66 工業用防水 LED 投光器シリーズ", sub: "10W〜200W 全ラインナップ・ダイカストアルミ放熱フィン採用で建築・看板照明に最適。", tags: ["10W – 200W", "IP66 屋外防水", "AC 110-240V", "高効率放熱"] },
      de: { title: "IP66 Wasserdichte LED-Strahler", sub: "10W bis 200W Druckguss-Aluminium-Fluter für Fassaden, Werbeschilder und Außenanlagen.", tags: ["10W – 200W", "IP66 Außenbereich", "Weitbereichsspannung", "Hohe Lumen"] },
      fr: { title: "Projecteurs LED Étanches IP66", sub: "Projecteurs en fonte d'aluminium de 10W à 200W pour façades, enseignes et chantiers extérieurs.", tags: ["10W – 200W", "IP66 Extérieur", "Tension Universelle", "Haute Luminosité"] },
      es: { title: "Focos LED Impermeables IP66", sub: "Proyectores de aluminio fundido de 10W a 200W para fachadas, rótulos y proyectos exteriores.", tags: ["10W – 200W", "IP66 Exterior", "Voltaje Universal", "Alto Flujo"] },
      it: { title: "Proiettori LED Impermeabili IP66", sub: "Fari in alluminio pressofuso da 10W a 200W per facciate, insegne e progetti esterni.", tags: ["10W – 200W", "IP66 Esterno", "Tensione Universale", "Alta Luminosità"] },
    },
    downlight: {
      img: "assets/composites/led-guide-cct-interiors.jpg",
      eyebrow: "ARCHITECTURAL RECESSED DOWNLIGHT",
      zh: { title: "LED 崁燈系列", sub: "極簡無邊框柔光擴散 · 支援三色壁切調色與高顯指 Ra>80，輕鬆營造居家與商空層次光感。", tags: ["8W / 12W / 15W", "三色切換款", "無藍光危害", "BSMI 認證"] },
      en: { title: "Architectural LED Downlights", sub: "Slim recessed lighting with uniform glare-free diffusion, 3-CCT wall-switch options, and high CRI Ra>80.", tags: ["8W / 12W / 15W", "3-CCT Options", "Anti-Glare", "BSMI Certified"] },
      ja: { title: "建築用埋め込み LED ダウンライト", sub: "薄型フレームレス設計・壁スイッチ3色切替・高演色 Ra>80 で住宅や店舗を美しく演出。", tags: ["8W / 12W / 15W", "3色切替対応", "グレア低減", "BSMI 認証"] },
      de: { title: "Architektur-LED-Einbaudownlights", sub: "Flache Einbauleuchten mit blendfreier Lichtverteilung, 3-CCT-Wandschalter und hohem CRI Ra>80.", tags: ["8W / 12W / 15W", "3-CCT Wählbar", "Blendfrei", "BSMI Zertifiziert"] },
      fr: { title: "Downlights LED Encastrés Architecturaux", sub: "Spots encastrés fins à diffusion uniforme, 3 températures CCT par interrupteur et IRC Ra>80.", tags: ["8W / 12W / 15W", "Options 3-CCT", "Anti-Éblouissement", "Certifié BSMI"] },
      es: { title: "Downlights LED Empotrables Arquitectónicos", sub: "Iluminación empotrada delgada sin deslumbramiento, 3 temperaturas CCT y alto CRI Ra>80.", tags: ["8W / 12W / 15W", "Opciones 3-CCT", "Antideslumbrante", "Certificado BSMI"] },
      it: { title: "Downlight LED da Incasso Architettonici", sub: "Faretti da incasso sottili con diffusione uniforme, 3 CCT selezionabili e alto CRI Ra>80.", tags: ["8W / 12W / 15W", "Opzioni 3-CCT", "Anti-Abbagliamento", "Certificato BSMI"] },
    },
    ceiling: {
      img: "assets/composites/led-ceiling-50w-jp-hero.jpg",
      eyebrow: "MODERN LED CEILING LIGHTING",
      zh: { title: "LED 吸頂燈系列", sub: "涵蓋 50W 雪之光遙控調光調色、18W IP55 三防防水款與辦公山形吸頂燈，一燈滿足全室需求。", tags: ["50W 遙控調光", "IP55 防蚊防水", "高均勻發光", "快速安裝"] },
      en: { title: "Modern LED Ceiling Lights", sub: "From 50W remote dimming Snowlight to IP55 tri-proof bathroom lights and linear office fixtures.", tags: ["50W Remote Dimming", "IP55 Tri-Proof", "Uniform Glow", "Easy Mount"] },
      ja: { title: "モダン LED シーリングライトシリーズ", sub: "50Wリモコン調光・IP55防湿防水タイプ・オフィス用ベースライトまで幅広く対応。", tags: ["50W リモコン調光", "IP55 防湿防水", "均一発光", "簡単取付"] },
      de: { title: "Moderne LED-Deckenleuchten", sub: "Von 50W Fernbedienungs-Deckenleuchten bis zu IP55 Feuchtraumleuchten und Büroleuchten.", tags: ["50W Dimmen", "IP55 Feuchtraum", "Gleichmäßiges Licht", "Schnellmontage"] },
      fr: { title: "Plafonniers LED Modernes", sub: "Du plafonnier 50W à télécommande aux modèles IP55 étanches et luminaires linéaires de bureau.", tags: ["50W Télécommande", "IP55 Étanche", "Éclairage Uniforme", "Montage Facile"] },
      es: { title: "Plafones LED Modernos", sub: "Desde plafón 50W con control remoto hasta modelos IP55 resistentes a humedad y luminarias de oficina.", tags: ["50W Control Remoto", "IP55 Impermeable", "Luz Uniforme", "Fácil Instalación"] },
      it: { title: "Plafoniere LED Moderne", sub: "Dalla plafoniera 50W con telecomando ai modelli IP55 per bagno e lampade lineari da ufficio.", tags: ["50W Telecomando", "IP55 Impermeabile", "Luce Uniforme", "Montaggio Facile"] },
    },
    panel: {
      img: "assets/composites/news-classroom-panel.jpg",
      eyebrow: "OFFICE & COMMERCIAL LED PANEL",
      zh: { title: "LED 輕鋼架平板燈系列", sub: "40W 高效直下／側發光光學導光 · 低眩光無頻閃，專為辦公室、教室與醫療商空設計。", tags: ["40W 輕鋼架", "無頻閃護眼", "高光效節能", "商空工程首選"] },
      en: { title: "Commercial LED Panel Lights", sub: "40W flicker-free uniform illumination tailored for modern offices, classrooms, and commercial ceilings.", tags: ["40W Standard Grid", "Flicker-Free", "High Efficacy", "Commercial Grade"] },
      ja: { title: "業務用 LED パネルライトシリーズ", sub: "40W フリッカーフリー均一配光。オフィス・教室・医療施設向けの省エネ照明。", tags: ["40W システム天井", "フリッカーフリー", "高効率省エネ", "業務用設計"] },
      de: { title: "Gewerbliche LED-Panelleuchten", sub: "40W flimmerfreie, gleichmäßige Ausleuchtung für Büros, Klassenzimmer und Gewerbedecken.", tags: ["40W Rasterdecke", "Flimmerfrei", "Hohe Effizienz", "Gewerbequalität"] },
      fr: { title: "Panneaux LED Commerciaux", sub: "Éclairage uniforme 40W sans scintillement pour bureaux, salles de classe et plafonds modulaires.", tags: ["40W Dalle Standard", "Sans Scintillement", "Haute Efficacité", "Qualité Pro"] },
      es: { title: "Paneles LED Comerciales", sub: "Iluminación uniforme de 40W sin parpadeo diseñada para oficinas, aulas y techos comerciales.", tags: ["40W Techo Modular", "Sin Parpadeo", "Alta Eficiencia", "Grado Comercial"] },
      it: { title: "Pannelli LED Commerciali", sub: "Illuminazione uniforme da 40W senza sfarfallio per uffici, aule scolastiche e spazi commerciali.", tags: ["40W Controsoffitto", "Senza Sfarfallio", "Alta Efficienza", "Uso Professionale"] },
    },
    bulb: {
      img: "assets/composites/led-bulb-jp-hero.jpg",
      eyebrow: "E27 HIGH-CRI LED BULBS",
      zh: { title: "LED 球泡燈系列", sub: "5W 至 18W 全瓦數與三色壁切調光款 · 廣角均勻發光、通過 CNS 與 BSMI 國家安全認證。", tags: ["5W – 18W E27", "三色切換款", "無頻閃護眼", "全電壓 110–240V"] },
      en: { title: "E27 High-CRI LED Bulbs", sub: "5W to 18W omnidirectional LED bulbs and 3-color switchable bulbs built for everyday home comfort.", tags: ["5W – 18W E27", "3-CCT Option", "Eye-Care", "110-240V"] },
      ja: { title: "E27 高演色 LED 電球シリーズ", sub: "5W〜18W 全ワット数・広配光・フリッカーフリーで家庭用から業務用まで快適照明。", tags: ["5W – 18W E27", "3色切替対応", "目に優しい", "110-240V"] },
      de: { title: "E27 High-CRI LED-Birnen", sub: "5W bis 18W Rundstrahl-LED-Birnen und 3-Farb-Umschaltbirnen für angenehmes Wohnlicht.", tags: ["5W – 18W E27", "3-CCT Option", "Augenschonend", "110-240V"] },
      fr: { title: "Ampoules LED E27 High-CRI", sub: "Ampoules LED omnidirectionnelles de 5W à 18W et modèles 3 températures pour le confort quotidien.", tags: ["5W – 18W E27", "Option 3-CCT", "Confort Visuel", "110-240V"] },
      es: { title: "Bombillas LED E27 High-CRI", sub: "Bombillas LED omnidireccionales de 5W a 18W y modelos de 3 tonos para el confort del hogar.", tags: ["5W – 18W E27", "Opción 3-CCT", "Cuidado Visual", "110-240V"] },
      it: { title: "Lampadine LED E27 High-CRI", sub: "Lampadine LED omnidirezionali da 5W a 18W e modelli 3-CCT per il comfort quotidiano.", tags: ["5W – 18W E27", "Opzione 3-CCT", "Protezione Vista", "110-240V"] },
    },
    candle: {
      img: "assets/composites/led-banner-candle-crystal.jpg?v=2",
      hideOverlay: true,
      eyebrow: "DECORATIVE E14 CANDLE BULB",
      zh: { title: "LED 蠟燭燈系列", sub: "5W E14 拉尾水晶吊燈專用 · 3000K 溫潤暖光與 6000K 淨白光，完美襯托餐桌與玄關氛圍。", tags: ["5W E14 燈頭", "水晶吊燈專用", "白光 / 黃光", "長效節能"] },
      en: { title: "Decorative E14 LED Candle Bulbs", sub: "5W E14 flame-tip candle bulbs designed for chandeliers, wall sconces, and warm dining atmospheres.", tags: ["5W E14 Base", "Chandelier Ready", "3000K / 6000K", "Energy Saving"] },
      ja: { title: "装飾用 E14 LED シャンデリア電球", sub: "5W E14口金・シャンデリアやブラケットライト向けの3000K電球色／6000K昼光色。", tags: ["5W E14口金", "シャンデリア向け", "3000K / 6000K", "長寿命省エネ"] },
      de: { title: "Dekorative E14 LED-Kerzenlampen", sub: "5W E14 Windstoß-Kerzenlampen für Kronleuchter, Wandleuchten und warme Raumakzente.", tags: ["5W E14 Sockel", "Für Kronleuchter", "3000K / 6000K", "Energiesparend"] },
      fr: { title: "Ampoules Flamme LED E14 Décoratives", sub: "Ampoules flamme 5W E14 pour lustres, appliques murales et ambiances chaleureuses.", tags: ["Culot 5W E14", "Pour Lustres", "3000K / 6000K", "Économie d'énergie"] },
      es: { title: "Bombillas Vela LED E14 Decorativas", sub: "Bombillas vela 5W E14 tipo flama ideales para lámparas de araña, apliques y comedores.", tags: ["Base 5W E14", "Para Lámparas", "3000K / 6000K", "Ahorro Energético"] },
      it: { title: "Lampadine LED a Candela E14 Decorative", sub: "Lampadine a fiamma 5W E14 per lampadari, applique da parete e atmosfere accoglienti.", tags: ["Attacco 5W E14", "Per Lampadari", "3000K / 6000K", "Risparmio Energetico"] },
    },
    t8: {
      img: "assets/composites/led-banner-t8-tubes.jpg?v=1",
      eyebrow: "CNS HIGH-CRI T8 LED TUBES",
      zh: { title: "T8 LED 燈管系列", sub: "1尺至 4尺全尺寸齊備 · 包含高顯指玻璃管、雙排高亮條紋管與微波雷達感應燈管。", tags: ["1尺 / 2尺 / 3尺 / 4尺", "雷達感應款", "全電壓直驅", "BSMI 認證"] },
      en: { title: "T8 LED Tube Series", sub: "Full 1ft to 4ft lineup including high-CRI glass tubes, dual-row high-lumen tubes, and radar sensor tubes.", tags: ["1ft – 4ft", "Radar Sensor", "110-240V", "High CRI"] },
      ja: { title: "T8 LED 直管ランプシリーズ", sub: "1ft〜4ft 全サイズ対応。高演色ガラス管・高輝度タイプ・レーダーセンサー管をラインナップ。", tags: ["1ft – 4ft", "レーダーセンサー", "110-240V", "高演色"] },
      de: { title: "T8 LED-Röhren Serie", sub: "Komplettes 1ft–4ft Sortiment inklusive High-CRI-Glasröhren, High-Lumen- und Radarsensor-Röhren.", tags: ["1ft – 4ft", "Radarsensor", "110-240V", "Hoher CRI"] },
      fr: { title: "Gamme Tubes LED T8", sub: "Gamme complète de 1 à 4 pieds incluant tubes verre High-CRI, haute luminosité et capteur radar.", tags: ["1ft – 4ft", "Capteur Radar", "110-240V", "IRC Élevé"] },
      es: { title: "Serie de Tubos LED T8", sub: "Línea completa de 1 a 4 pies con tubos de vidrio High-CRI, alto brillo y sensor de radar.", tags: ["1ft – 4ft", "Sensor Radar", "110-240V", "Alto CRI"] },
      it: { title: "Serie Tubi LED T8", sub: "Gamma completa da 1 a 4 piedi con tubi in vetro High-CRI, alta luminosità e sensore radar.", tags: ["1ft – 4ft", "Sensore Radar", "110-240V", "Alto CRI"] },
    },
    t5: {
      img: "assets/composites/led-banner-t5-cove.jpg?v=1",
      eyebrow: "SEAMLESS LINEAR T5 LIGHTING",
      zh: { title: "T5 一體式層板燈管系列", sub: "1尺至 4尺無縫串接設計 · 提供標準款與 Ra>90 博物館級高顯指款，打造純淨間接層板光帶。", tags: ["1尺 – 4尺串接", "Ra>90 高顯指", "無暗區接縫", "層板間接照明"] },
      en: { title: "Seamless Linear T5 LED Tubes", sub: "1ft to 4ft linkable batten tubes with standard and Ra>90 high-CRI editions for clean indirect cove lighting.", tags: ["1ft – 4ft Linkable", "Ra>90 High-CRI", "Shadow-Free", "Cove Lighting"] },
      ja: { title: "T5 一体型シームレス間接照明", sub: "1ft〜4ft 連結対応・継ぎ目のない均一光と Ra>90 高演色モデルで間接照明に最適。", tags: ["1ft – 4ft 連結", "Ra>90 高演色", "影なし連結", "間接照明"] },
      de: { title: "Nahtlose Lineare T5 LED-Lichtleisten", sub: "1ft–4ft koppelbare Lichtleisten in Standard- und Ra>90 High-CRI-Ausführung für indirekte Beleuchtung.", tags: ["1ft – 4ft Koppelbar", "Ra>90 High-CRI", "Schattenfrei", "Voutenbeleuchtung"] },
      fr: { title: "Réglettes Linéaires LED T5 Sans Raccord", sub: "Tubes raccordables de 1 à 4 pieds en version standard et Ra>90 pour un éclairage indirect homogène.", tags: ["1ft – 4ft Raccordable", "Ra>90 High-CRI", "Sans Ombre", "Éclairage Indirect"] },
      es: { title: "Tubos Lineales LED T5 Sin Uniones", sub: "Regletas enlazables de 1 a 4 pies en versión estándar y Ra>90 para iluminación indirecta limpia.", tags: ["1ft – 4ft Enlazable", "Ra>90 High-CRI", "Sin Sombras", "Luz Indirecta"] },
      it: { title: "Tubi Lineari LED T5 Senza Giunzioni", sub: "Barre collegabili da 1 a 4 piedi in versione standard e Ra>90 per illuminazione indiretta uniforme.", tags: ["1ft – 4ft Collegabile", "Ra>90 High-CRI", "Senza Ombre", "Luce Indiretta"] },
    },
    track: {
      img: "assets/composites/news-track-living.jpg",
      eyebrow: "GALLERY & RETAIL TRACK LIGHTING",
      zh: { title: "LED 軌道燈系列", sub: "5W 至 13W 精準聚光光束 · 黑白極簡外殼與圓筒造型，完美聚焦畫作、櫥窗與商空陳列。", tags: ["5W / 9W / 11W / 13W", "高顯色聚焦", "極簡黑 / 純白", "商空展示首選"] },
      en: { title: "Gallery & Retail LED Track Lights", sub: "5W to 13W precision accent spotlights in matte black and pure white for galleries, boutiques, and living spaces.", tags: ["5W – 13W", "Precision Beam", "Black / White", "High CRI"] },
      ja: { title: "ギャラリー・店舗用 LED スポットライト", sub: "5W〜13W ダクトレール対応・マットブラック／ホワイトのシンプルデザインで展示物を鮮やかに照射。", tags: ["5W – 13W", "高精度配光", "黒 / 白", "高演色"] },
      de: { title: "Galerie- & Shop-LED-Stromschienenstrahler", sub: "5W bis 13W Akzentstrahler in Mattschwarz und Reinweiß für Galerien, Boutiquen und Wohnräume.", tags: ["5W – 13W", "Präzisionsstrahl", "Schwarz / Weiß", "Hoher CRI"] },
      fr: { title: "Spots sur Rail LED Galerie & Commerce", sub: "Spots d'accentuation 5W à 13W en noir mat ou blanc pur pour galeries, boutiques et intérieurs.", tags: ["5W – 13W", "Faisceau Précis", "Noir / Blanc", "IRC Élevé"] },
      es: { title: "Focos de Carril LED para Galerías y Tiendas", sub: "Focos de acento de 5W a 13W en negro mate y blanco puro para galerías, boutiques y hogares.", tags: ["5W – 13W", "Haz Preciso", "Negro / Blanco", "Alto CRI"] },
      it: { title: "Faretti a Binario LED per Gallerie e Negozi", sub: "Faretti d'accento da 5W a 13W in nero opaco e bianco puro per gallerie, boutique e abitazioni.", tags: ["5W – 13W", "Fascio Preciso", "Nero / Bianco", "Alto CRI"] },
    },
    mr16: {
      img: "assets/composites/led-banner-mr16-spot.jpg?v=1",
      eyebrow: "PRECISION ACCENT SPOTLIGHT",
      zh: { title: "MR16 / PAR16 杯燈系列", sub: "精準光束角與優異散熱結構 · 專為櫥櫃展示、飯店廊道與精緻居家重點照明而生。", tags: ["4W / 5W / 6W", "高演色聚焦", "精緻重點照明", "長效穩定"] },
      en: { title: "MR16 / PAR16 Accent Spotlights", sub: "Focused beam optics and durable thermal design for display cabinets, hospitality corridors, and accent lighting.", tags: ["4W / 5W / 6W", "Focused Optics", "Accent Lighting", "Long Life"] },
      ja: { title: "MR16 / PAR16 LED スポット電球", sub: "精密な配光角と優れた放熱設計。ショーケース、ホテル廊下、アクセント照明に最適。", tags: ["4W / 5W / 6W", "集光レンズ", "アクセント照明", "長寿命"] },
      de: { title: "MR16 / PAR16 Akzentstrahler", sub: "Fokussierte Lichtoptik und langlebige Kühlung für Vitrinen, Hotelflure und Akzentbeleuchtung.", tags: ["4W / 5W / 6W", "Präzise Optik", "Akzentlicht", "Langlebig"] },
      fr: { title: "Spots LED MR16 / PAR16 d'Accentuation", sub: "Optique à faisceau concentré et dissipation durable pour vitrines, couloirs d'hôtels et mises en valeur.", tags: ["4W / 5W / 6W", "Optique Précise", "Éclairage d'Accent", "Longue Durée"] },
      es: { title: "Focos LED MR16 / PAR16 de Acento", sub: "Óptica de haz concentrado y disipación duradera para vitrinas, pasillos de hotel e iluminación de acento.", tags: ["4W / 5W / 6W", "Óptica Precisa", "Luz de Acento", "Larga Vida"] },
      it: { title: "Faretti LED MR16 / PAR16 d'Accento", sub: "Ottica a fascio concentrato e dissipazione durevole per vetrine, corridoi d'hotel e luce d'accento.", tags: ["4W / 5W / 6W", "Ottica Precisa", "Luce d'Accento", "Lunga Durata"] },
    },
    project: {
      img: "assets/composites/led-street-desk.jpg",
      eyebrow: "INDUSTRIAL & INFRASTRUCTURE LIGHTING",
      zh: { title: "工業 / 工程專案照明系列", sub: "涵蓋天井燈、路燈與防水軟燈條 · 針對廠房、倉儲與戶外公共工程提供高效率長壽命方案。", tags: ["天井燈 / 路燈", "防水軟燈條", "高光效工業級", "企業專案報價"] },
      en: { title: "Industrial & Project Lighting", sub: "High-bay lights, street luminaires, and waterproof LED strips engineered for warehouses and infrastructure.", tags: ["High-Bay / Street", "Waterproof Strips", "Industrial Grade", "B2B Projects"] },
      ja: { title: "産業・施設向けプロジェクト照明", sub: "高天井灯・街路灯・防水LEDテープライト。工場・倉庫・公共インフラ向け高効率ソリューション。", tags: ["高天井灯 / 街路灯", "防水LEDテープ", "産業グレード", "法人案件対応"] },
      de: { title: "Industrie- & Projektbeleuchtung", sub: "Hallenstrahler, Straßenleuchten und wasserdichte LED-Streifen für Lagerhallen und Infrastruktur.", tags: ["Hallen / Straßen", "Wasserdichte Strips", "Industriequalität", "B2B-Projekte"] },
      fr: { title: "Éclairage Industriel & Grands Projets", sub: "Luminaires grande hauteur, éclairage public et rubans LED étanches pour entrepôts et infrastructures.", tags: ["Grande Hauteur / Voirie", "Rubans Étanches", "Qualité Industrielle", "Projets B2B"] },
      es: { title: "Iluminación Industrial y de Proyectos", sub: "Campanas industriales, luminarias viales y tiras LED impermeables para almacenes e infraestructura.", tags: ["Industrial / Vial", "Tiras Impermeables", "Grado Industrial", "Proyectos B2B"] },
      it: { title: "Illuminazione Industriale e Progetti", sub: "Proiettori high-bay, lampioni stradali e strisce LED impermeabili per magazzini e infrastrutture.", tags: ["High-Bay / Stradale", "Strisce Impermeabili", "Grado Industriale", "Progetti B2B"] },
    },
  };

  const LED_SHOWROOM_I18N = {
    zh: {
      sideEyebrow: "CATEGORY", sideTitle: "LED 節能照明", guideLink: "LED 照明選購指南 →",
      bcHome: "首頁", bcLed: "LED 節能照明", allLabel: "全部 LED 照明",
      cats: { all: "全部 LED 照明", sensor: "LED 感應投光燈", flood: "LED 防水投射燈", downlight: "LED 崁燈", ceiling: "LED 吸頂燈", panel: "LED 平板燈", bulb: "LED 燈泡", candle: "LED 蠟燭燈", t8: "LED T8 燈管", t5: "LED T5 燈管", track: "LED 軌道燈", mr16: "LED MR16 杯燈", project: "LED 工業 / 工程專案" },
      fWatt: "瓦數範圍", fIp: "IP 防護等級", fFeat: "功能特色", reset: "清除篩選 ✕",
      opts: { low: "≤ 10W", mid: "11W – 20W", high: "30W – 50W", ultra: "100W – 200W", ip66: "IP66 戶外防水", ip55: "IP55 三防防水", indoor: "室內照明", sensor: "微波 / 雷達感應", dim: "三色切換 / 遙控調光", cri: "高顯指 Ra>80 / 90", bsmi: "台灣 BSMI 認證" },
      sort: { latest: "預設推薦排序", oldest: "經典款優先", az: "名稱排序 (A-Z)", za: "名稱排序 (Z-A)" },
      count: (n) => `共 <strong>${n}</strong> 款照明產品`,
    },
    en: {
      sideEyebrow: "CATEGORY", sideTitle: "LED Lighting", guideLink: "LED Buying Guide →",
      bcHome: "Home", bcLed: "LED Lighting", allLabel: "All LED Lighting",
      cats: { all: "All LED Lighting", sensor: "LED Sensor Floodlights", flood: "LED IP66 Floodlights", downlight: "LED Downlights", ceiling: "LED Ceiling Lights", panel: "LED Panel Lights", bulb: "LED Bulbs", candle: "LED Candle Bulbs", t8: "LED T8 Tubes", t5: "LED T5 Tubes", track: "LED Track Lights", mr16: "LED MR16 Spotlights", project: "LED Industrial / Projects" },
      fWatt: "Wattage", fIp: "IP Rating", fFeat: "Features", reset: "Clear Filters ✕",
      opts: { low: "≤ 10W", mid: "11W – 20W", high: "30W – 50W", ultra: "100W – 200W", ip66: "IP66 Waterproof", ip55: "IP55 Tri-Proof", indoor: "Indoor Lighting", sensor: "Motion / Radar Sensor", dim: "3-CCT / Remote Dimming", cri: "High CRI Ra>80 / 90", bsmi: "BSMI Certified" },
      sort: { latest: "Featured", oldest: "Classic First", az: "Name (A-Z)", za: "Name (Z-A)" },
      count: (n) => `<strong>${n}</strong> Lighting Products`,
    },
    ja: {
      sideEyebrow: "CATEGORY", sideTitle: "LED 省エネ照明", guideLink: "LED 照明選び方ガイド →",
      bcHome: "ホーム", bcLed: "LED 省エネ照明", allLabel: "すべての LED 照明",
      cats: { all: "すべての LED 照明", sensor: "LED センサー投光器", flood: "LED 防水投光器", downlight: "LED ダウンライト", ceiling: "LED シーリングライト", panel: "LED パネルライト", bulb: "LED 電球", candle: "LED シャンデリア電球", t8: "LED T8 直管", t5: "LED T5 シームレス管", track: "LED 軌道灯・スポット", mr16: "LED MR16 スポット", project: "LED 産業・プロジェクト" },
      fWatt: "消費電力", fIp: "防水等級", fFeat: "機能・特長", reset: "条件をクリア ✕",
      opts: { low: "≤ 10W", mid: "11W – 20W", high: "30W – 50W", ultra: "100W – 200W", ip66: "IP66 屋外防水", ip55: "IP55 防湿・防虫", indoor: "屋内用照明", sensor: "人感・レーダーセンサー", dim: "3色切替・リモコン調光", cri: "高演色 Ra>80 / 90", bsmi: "BSMI 安全認証" },
      sort: { latest: "おすすめ順", oldest: "定番モデル順", az: "名前順 (A-Z)", za: "名前順 (Z-A)" },
      count: (n) => `全 <strong>${n}</strong> 点の照明製品`,
    },
    de: {
      sideEyebrow: "KATEGORIE", sideTitle: "LED-Beleuchtung", guideLink: "LED-Kaufberatung →",
      bcHome: "Startseite", bcLed: "LED-Beleuchtung", allLabel: "Alle LED-Leuchten",
      cats: { all: "Alle LED-Leuchten", sensor: "LED Sensor-Flutlichter", flood: "LED IP66 Flutlichter", downlight: "LED Einbaustrahler", ceiling: "LED Deckenleuchten", panel: "LED Panels", bulb: "LED Lampen", candle: "LED Kerzenlampen", t8: "LED T8 Röhren", t5: "LED T5 Lichtleisten", track: "LED Schienenstrahler", mr16: "LED MR16 Strahler", project: "LED Industrie / Projekte" },
      fWatt: "Leistung", fIp: "Schutzart", fFeat: "Funktionen", reset: "Filter zurücksetzen ✕",
      opts: { low: "≤ 10W", mid: "11W – 20W", high: "30W – 50W", ultra: "100W – 200W", ip66: "IP66 Wasserdicht", ip55: "IP55 Feuchtraum", indoor: "Innenbeleuchtung", sensor: "Bewegungs- / Radarsensor", dim: "3-CCT / Fernbedienung", cri: "Hoher CRI Ra>80 / 90", bsmi: "BSMI-zertifiziert" },
      sort: { latest: "Empfohlen", oldest: "Klassiker zuerst", az: "Name (A-Z)", za: "Name (Z-A)" },
      count: (n) => `<strong>${n}</strong> Beleuchtungsprodukte`,
    },
    fr: {
      sideEyebrow: "CATÉGORIE", sideTitle: "Éclairage LED", guideLink: "Guide d'achat LED →",
      bcHome: "Accueil", bcLed: "Éclairage LED", allLabel: "Tous les éclairages LED",
      cats: { all: "Tous les éclairages LED", sensor: "LED Projecteurs Détecteur", flood: "LED Projecteurs IP66", downlight: "LED Spots Encastrés", ceiling: "LED Plafonniers", panel: "LED Panneaux", bulb: "LED Ampoules", candle: "LED Ampoules Flamme", t8: "LED Tubes T8", t5: "LED Réglettes T5", track: "LED Spots sur Rail", mr16: "LED Spots MR16", project: "LED Industrie / Projets" },
      fWatt: "Puissance", fIp: "Indice IP", fFeat: "Fonctions", reset: "Réinitialiser ✕",
      opts: { low: "≤ 10W", mid: "11W – 20W", high: "30W – 50W", ultra: "100W – 200W", ip66: "IP66 Extérieur", ip55: "IP55 Tri-Protection", indoor: "Éclairage intérieur", sensor: "Détecteur / Radar", dim: "3-CCT / Télécommande", cri: "IRC élevé Ra>80 / 90", bsmi: "Certifié BSMI" },
      sort: { latest: "Recommandé", oldest: "Classiques d'abord", az: "Nom (A-Z)", za: "Nom (Z-A)" },
      count: (n) => `<strong>${n}</strong> produits d'éclairage`,
    },
    es: {
      sideEyebrow: "CATEGORÍA", sideTitle: "Iluminación LED", guideLink: "Guía de compra LED →",
      bcHome: "Inicio", bcLed: "Iluminación LED", allLabel: "Toda la iluminación LED",
      cats: { all: "Toda la iluminación LED", sensor: "LED Focos con Sensor", flood: "LED Focos IP66", downlight: "LED Downlights", ceiling: "LED Plafones", panel: "LED Paneles", bulb: "LED Bombillas", candle: "LED Bombillas Vela", t8: "LED Tubos T8", t5: "LED Regletas T5", track: "LED Focos de Riel", mr16: "LED Focos MR16", project: "LED Industria / Proyectos" },
      fWatt: "Potencia", fIp: "Protección IP", fFeat: "Características", reset: "Limpiar filtros ✕",
      opts: { low: "≤ 10W", mid: "11W – 20W", high: "30W – 50W", ultra: "100W – 200W", ip66: "IP66 Impermeable", ip55: "IP55 Tri-Protección", indoor: "Iluminación interior", sensor: "Sensor / Radar", dim: "3-CCT / Control remoto", cri: "Alto CRI Ra>80 / 90", bsmi: "Certificado BSMI" },
      sort: { latest: "Destacados", oldest: "Clásicos primero", az: "Nombre (A-Z)", za: "Nombre (Z-A)" },
      count: (n) => `<strong>${n}</strong> productos de iluminación`,
    },
    it: {
      sideEyebrow: "CATEGORIA", sideTitle: "Illuminazione LED", guideLink: "Guida all'acquisto LED →",
      bcHome: "Home", bcLed: "Illuminazione LED", allLabel: "Tutta l'illuminazione LED",
      cats: { all: "Tutta l'illuminazione LED", sensor: "LED Fari con Sensore", flood: "LED Fari IP66", downlight: "LED Faretti Incasso", ceiling: "LED Plafoniere", panel: "LED Pannelli", bulb: "LED Lampadine", candle: "LED Lampadine Candela", t8: "LED Tubi T8", t5: "LED Barre T5", track: "LED Faretti Binario", mr16: "LED Faretti MR16", project: "LED Industria / Progetti" },
      fWatt: "Potenza", fIp: "Grado IP", fFeat: "Caratteristiche", reset: "Azzera filtri ✕",
      opts: { low: "≤ 10W", mid: "11W – 20W", high: "30W – 50W", ultra: "100W – 200W", ip66: "IP66 Impermeabile", ip55: "IP55 Tri-Protezione", indoor: "Interni", sensor: "Sensore / Radar", dim: "3-CCT / Telecomando", cri: "Alto CRI Ra>80 / 90", bsmi: "Certificato BSMI" },
      sort: { latest: "Consigliati", oldest: "Classici prima", az: "Nome (A-Z)", za: "Nome (Z-A)" },
      count: (n) => `<strong>${n}</strong> prodotti di illuminazione`,
    },
  };

  const updateLedCategoryBanner = (sub) => {
    const card = document.getElementById("ledDynamicCatHero") || document.getElementById("ledEcoHeroBanner");
    const img = document.getElementById("ledCatHeroImg");
    const overlay = document.getElementById("ledCatHeroOverlay");
    if (!card || !img || !overlay) return;
    const lang = currentLang || "zh";
    const t = LED_SHOWROOM_I18N[lang] || LED_SHOWROOM_I18N.en;

    // Localize Left Sidebar, Breadcrumb, Spec Filter Matrix & Sort Select into all 7 languages
    const sideEb = document.querySelector(".led-sidebar-eyebrow");
    const sideTi = document.querySelector(".led-sidebar-title");
    const sideGl = document.querySelector(".led-sidebar-guide-link");
    if (sideEb) sideEb.textContent = t.sideEyebrow;
    if (sideTi) sideTi.textContent = t.sideTitle;
    if (sideGl) sideGl.textContent = t.guideLink;
    const allLed = PRODUCTS.filter((p) => p.category === "led" && !p.shopOnly);
    document.querySelectorAll("#ledSubcatTabs .led-side-item").forEach((btn) => {
      const k = btn.getAttribute("data-led-sub");
      const label = t.cats[k] || btn.textContent.trim();
      const cnt = k === "all" ? allLed.length : allLed.filter((p) => getLedSubcat(p.id) === k).length;
      btn.innerHTML = `<span class="led-side-dot"></span><span class="led-side-label">${label}</span><span class="led-side-count" data-sub-count="${k}">(${cnt})</span>`;
    });
    const bcLinks = document.querySelectorAll(".led-breadcrumb a");
    if (bcLinks[0]) bcLinks[0].textContent = t.bcHome;
    if (bcLinks[1]) bcLinks[1].textContent = t.bcLed;
    const specLabels = document.querySelectorAll("#ledSpecFilterBar .led-spec-label");
    if (specLabels[0]) specLabels[0].textContent = t.fWatt;
    if (specLabels[1]) specLabels[1].textContent = t.fIp;
    if (specLabels[2]) specLabels[2].textContent = t.fFeat;
    document.querySelectorAll("#ledSpecFilterBar input[data-led-filter]").forEach((cb) => {
      const span = cb.nextElementSibling;
      if (span && t.opts[cb.value]) span.textContent = t.opts[cb.value];
    });
    const sortSel = document.getElementById("sortOrderSelect");
    if (sortSel && document.body.classList.contains("led-gallery-page")) {
      Array.from(sortSel.options).forEach((opt) => {
        if (t.sort[opt.value]) opt.textContent = t.sort[opt.value];
      });
    }

    const bc = document.getElementById("ledBreadcrumbCurrent");
    if (!sub || sub === "all" || !LED_SUBCAT_BANNERS[sub]) {
      const valid = ["zh", "en", "ja", "de", "fr", "es", "it"];
      const code = valid.includes(lang) ? lang : "en";
      card.setAttribute("data-mode", "all");
      overlay.style.display = "none";
      const innerCopyMap = {
        zh: { h1: "LED 節能照明全系列", sub: "每一道光，都是最佳亮度。", cats: "燈泡・崁燈・吸頂燈・LED 燈管・軌道燈・IP66 投光燈" },
        en: { h1: "Complete Energy-Saving LED Lineup", sub: "Every light, crafted for ideal brilliance.", cats: "Bulbs · Downlights · Ceiling Lights · LED Tubes · Track Lighting · IP66 Floodlights" },
        ja: { h1: "LED省エネ照明フルラインナップ", sub: "すべての光を、最適な輝きに。", cats: "電球・ダウンライト・シーリングライト・直管LED・ダクトレール照明・IP66 投光器" },
        de: { h1: "Komplettes Energiespar-LED-Sortiment", sub: "Jedes Licht in perfekter Brillanz.", cats: "Lampen · Downlights · Deckenleuchten · LED-Röhren · Schienenleuchten · IP66-Fluter" },
        fr: { h1: "Gamme Complète d'Éclairage LED", sub: "Chaque lumière à son éclat optimal.", cats: "Ampoules · Spots encastrés · Plafonniers · Tubes LED · Éclairage sur rail · Projecteurs IP66" },
        es: { h1: "Gama Completa de Iluminación LED", sub: "Cada luz, en su brillo óptimo.", cats: "Bombillas · Downlights · Plafones · Tubos LED · Focos de Carril · Proyectores IP66" },
        it: { h1: "Gamma Completa di Illuminazione LED", sub: "Ogni luce alla sua brillantezza ideale.", cats: "Lampadine · Faretti · Plafoniere · Tubi LED · Illuminazione a binario · Proiettori IP66" }
      };
      const ic = innerCopyMap[code] || innerCopyMap.en;
      const innerCopyWrap = document.getElementById("ledInnerHeroCopy");
      if (innerCopyWrap) {
        innerCopyWrap.style.display = "flex";
        const tEl = document.getElementById("ledInnerTitle");
        const sEl = document.getElementById("ledInnerSub");
        const cEl = document.getElementById("ledInnerCats");
        if (tEl) tEl.textContent = ic.h1;
        if (sEl) sEl.textContent = ic.sub;
        if (cEl) cEl.textContent = ic.cats;
      }
      img.src = "assets/composites/banner-led-scene-clean.jpg?v=2";
      img.alt = t.allLabel;
      if (bc) bc.textContent = t.allLabel;
    } else {
      const innerCopyWrap = document.getElementById("ledInnerHeroCopy");
      if (innerCopyWrap) innerCopyWrap.style.display = "none";
      const cfg = LED_SUBCAT_BANNERS[sub];
      const copy = cfg[lang] || (lang === "zh" ? cfg.zh : cfg.en);
      const localizedTitle = lang === "zh" ? cfg.zh.title : (t.cats[sub] || cfg.en.title);
      if (cfg.hideOverlay) {
        card.setAttribute("data-mode", "all");
        img.src = cfg.img;
        img.alt = localizedTitle;
        overlay.style.display = "none";
      } else {
        card.setAttribute("data-mode", "sub");
        img.src = cfg.img;
        img.alt = localizedTitle;
        const eb = document.getElementById("ledCatHeroEyebrow");
        const ti = document.getElementById("ledCatHeroTitle");
        const su = document.getElementById("ledCatHeroSub");
        const tg = document.getElementById("ledCatHeroTags");
        if (eb) eb.textContent = cfg.eyebrow;
        if (ti) ti.textContent = localizedTitle;
        if (su) su.textContent = copy.sub;
        if (tg) tg.innerHTML = copy.tags.map((tag) => `<span class="led-cat-hero-tag">${tag}</span>`).join("");
        overlay.style.display = "flex";
      }
      if (bc) bc.textContent = localizedTitle;
    }
    // Counts already rendered inside #ledSubcatTabs .led-side-item above
    const countEl = document.getElementById("ledCatCountText");
    if (countEl) {
      const grid = document.getElementById("productGrid") || document.getElementById("rogPsuGrid");
      const n = grid ? grid.querySelectorAll(".cm-card, .rog-dense-card").length : 0;
      countEl.innerHTML = t.count(n);
    }
    const resetBtn = document.getElementById("ledFilterResetBtn");
    const bar = document.getElementById("ledSpecFilterBar");
    if (resetBtn && bar) {
      resetBtn.textContent = t.reset;
      const anyChecked = bar.querySelectorAll("input[data-led-filter]:checked").length > 0;
      resetBtn.style.display = anyChecked ? "inline-flex" : "none";
    }
  };

  const specFilterBar = document.getElementById("ledSpecFilterBar");
  if (specFilterBar) {
    specFilterBar.addEventListener("change", () => {
      renderCatalog();
      updateLedCategoryBanner(currentLedSubcat);
    });
    const resetBtn = document.getElementById("ledFilterResetBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        specFilterBar.querySelectorAll("input[data-led-filter]").forEach((cb) => { cb.checked = false; });
        renderCatalog();
        updateLedCategoryBanner(currentLedSubcat);
      });
    }
  }

  const applyLedSubcat = (sub, shouldScroll) => {
    currentLedSubcat = sub || "all";
    document.querySelectorAll("#ledSubcatTabs [data-led-sub]").forEach((b) => {
      const isAct = (b.getAttribute("data-led-sub") || "all") === currentLedSubcat;
      b.classList.toggle("active", isAct);
      if (b.classList.contains("btn-rog-sharp")) {
        b.style.background = isAct ? "#e11d48" : "#18181b";
        b.style.borderColor = isAct ? "#e11d48" : "#3f3f46";
        b.style.color = isAct ? "#fff" : "#e4e4e7";
      }
    });
    renderCatalog();
    updateLedCategoryBanner(currentLedSubcat);
    if (shouldScroll) {
      const target = document.getElementById("ledDynamicCatHero") || document.getElementById("ledEcoHeroBanner") || document.getElementById("catalog") || document.getElementById("all-led");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  document.querySelectorAll("#ledSubcatTabs [data-led-sub]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const sub = btn.getAttribute("data-led-sub") || "all";
      if (history.replaceState) history.replaceState(null, "", sub === "all" ? window.location.pathname : `#sub=${sub}`);
      applyLedSubcat(sub, false);
    });
  });

  const syncLedHash = (shouldScroll) => {
    const m = (window.location.hash || "").match(/sub=([a-z]+)/i);
    if (m && document.getElementById("ledSubcatTabs")) {
      applyLedSubcat(m[1].toLowerCase(), shouldScroll);
    }
  };
  syncLedHash(true);
  window.addEventListener("hashchange", () => syncLedHash(true));

  const PSU_SHOWROOM_I18N = {
    zh: {
      eyebrow: "CATEGORY", title: "電源供應器", calc: "PSU 瓦數計算機 ↓", guide: "電源選購指南 →",
      bcHome: "首頁", bcPsu: "電源供應器",
      cats: { all: "全部電源系列", titanium: "鈦金牌 · AIBARZA", platinum: "白金牌 · ARES", gold: "金牌 · SILENT G3 / GX3", bronze: "銅牌 · MEGA-B II", entry: "基礎文書 · ELITE II" },
      fWatt: "輸出瓦數", fFeat: "模組化設計", reset: "清除篩選 ✕",
      opts: { w400: "400W – 650W", w750: "750W – 850W", w1000: "1000W – 1300W", w1600: "1600W+", atx31: "ATX 3.1 / PCIe 5.1", modular: "全模組 (Full Modular)", nonmod: "非模組直出 (Direct)" },
      sort: { latest: "預設推薦排序", oldest: "經典款優先", az: "名稱排序 (A-Z)", za: "名稱排序 (Z-A)" },
      count: (n) => `共 <strong>${n}</strong> 款電源供應器`,
    },
    en: {
      eyebrow: "CATEGORY", title: "Power Supplies", calc: "PSU Wattage Calculator ↓", guide: "PSU Buying Guide →",
      bcHome: "Home", bcPsu: "Power Supplies",
      cats: { all: "All Power Supplies", titanium: "Titanium · AIBARZA", platinum: "Platinum · ARES", gold: "Gold · SILENT G3 / GX3", bronze: "Bronze · MEGA-B II", entry: "Essential · ELITE II" },
      fWatt: "Wattage", fFeat: "Modularity", reset: "Clear Filters ✕",
      opts: { w400: "400W – 650W", w750: "750W – 850W", w1000: "1000W – 1300W", w1600: "1600W+", atx31: "ATX 3.1 / PCIe 5.1", modular: "Full Modular", nonmod: "Non-Modular (Direct)" },
      sort: { latest: "Featured", oldest: "Classic First", az: "Name (A-Z)", za: "Name (Z-A)" },
      count: (n) => `<strong>${n}</strong> Power Supplies`,
    },
    ja: {
      eyebrow: "CATEGORY", title: "PC電源ユニット", calc: "電源容量計算機 ↓", guide: "電源選び方ガイド →",
      bcHome: "ホーム", bcPsu: "PC電源ユニット",
      cats: { all: "すべての電源ユニット", titanium: "Titanium · AIBARZA", platinum: "Platinum · ARES", gold: "Gold · SILENT G3 / GX3", bronze: "Bronze · MEGA-B II", entry: "スタンダード · ELITE II" },
      fWatt: "出力容量", fFeat: "モジュラー", reset: "クリア ✕",
      opts: { w400: "400W – 650W", w750: "750W – 850W", w1000: "1000W – 1300W", w1600: "1600W+", atx31: "ATX 3.1 / PCIe 5.1", modular: "フルモジュラー", nonmod: "直出しケーブル" },
      sort: { latest: "おすすめ順", oldest: "定番順", az: "名前順 (A-Z)", za: "名前順 (Z-A)" },
      count: (n) => `全 <strong>${n}</strong> モデルの電源ユニット`,
    },
    de: {
      eyebrow: "KATEGORIE", title: "Netzteile", calc: "Netzteil-Rechner ↓", guide: "PSU-Kaufberatung →",
      bcHome: "Startseite", bcPsu: "Netzteile",
      cats: { all: "Alle Netzteile", titanium: "Titanium · AIBARZA", platinum: "Platinum · ARES", gold: "Gold · SILENT G3 / GX3", bronze: "Bronze · MEGA-B II", entry: "Basis · ELITE II" },
      fWatt: "Leistung", fFeat: "Modularität", reset: "Zurücksetzen ✕",
      opts: { w400: "400W – 650W", w750: "750W – 850W", w1000: "1000W – 1300W", w1600: "1600W+", atx31: "ATX 3.1 / PCIe 5.1", modular: "Vollmodular", nonmod: "Nicht-Modular (Direkt)" },
      sort: { latest: "Empfohlen", oldest: "Klassiker zuerst", az: "Name (A-Z)", za: "Name (Z-A)" },
      count: (n) => `<strong>${n}</strong> Netzteile`,
    },
    fr: {
      eyebrow: "CATÉGORIE", title: "Alimentations PC", calc: "Calculateur PSU ↓", guide: "Guide d'achat PSU →",
      bcHome: "Accueil", bcPsu: "Alimentations PC",
      cats: { all: "Toutes les alimentations", titanium: "Titanium · AIBARZA", platinum: "Platinum · ARES", gold: "Gold · SILENT G3 / GX3", bronze: "Bronze · MEGA-B II", entry: "Essentiel · ELITE II" },
      fWatt: "Puissance", fFeat: "Modularité", reset: "Réinitialiser ✕",
      opts: { w400: "400W – 650W", w750: "750W – 850W", w1000: "1000W – 1300W", w1600: "1600W+", atx31: "ATX 3.1 / PCIe 5.1", modular: "Entièrement modulaire", nonmod: "Non modulaire (Direct)" },
      sort: { latest: "Recommandé", oldest: "Classiques", az: "Nom (A-Z)", za: "Nom (Z-A)" },
      count: (n) => `<strong>${n}</strong> alimentations`,
    },
    es: {
      eyebrow: "CATEGORÍA", title: "Fuentes de Poder", calc: "Calculadora PSU ↓", guide: "Guía de compra PSU →",
      bcHome: "Inicio", bcPsu: "Fuentes de Poder",
      cats: { all: "Todas las fuentes", titanium: "Titanium · AIBARZA", platinum: "Platinum · ARES", gold: "Gold · SILENT G3 / GX3", bronze: "Bronze · MEGA-B II", entry: "Esencial · ELITE II" },
      fWatt: "Potencia", fFeat: "Modularidad", reset: "Limpiar ✕",
      opts: { w400: "400W – 650W", w750: "750W – 850W", w1000: "1000W – 1300W", w1600: "1600W+", atx31: "ATX 3.1 / PCIe 5.1", modular: "Full Modular", nonmod: "No Modular (Directa)" },
      sort: { latest: "Destacados", oldest: "Clásicos", az: "Nombre (A-Z)", za: "Nombre (Z-A)" },
      count: (n) => `<strong>${n}</strong> fuentes de poder`,
    },
    it: {
      eyebrow: "CATEGORIA", title: "Alimentatori PC", calc: "Calcolatore PSU ↓", guide: "Guida PSU →",
      bcHome: "Home", bcPsu: "Alimentatori PC",
      cats: { all: "Tutti gli alimentatori", titanium: "Titanium · AIBARZA", platinum: "Platinum · ARES", gold: "Gold · SILENT G3 / GX3", bronze: "Bronze · MEGA-B II", entry: "Base · ELITE II" },
      fWatt: "Potenza", fFeat: "Modularità", reset: "Azzera ✕",
      opts: { w400: "400W – 650W", w750: "750W – 850W", w1000: "1000W – 1300W", w1600: "1600W+", atx31: "ATX 3.1 / PCIe 5.1", modular: "Full Modular", nonmod: "Non Modulare (Diretto)" },
      sort: { latest: "Consigliati", oldest: "Classici", az: "Nome (A-Z)", za: "Nome (Z-A)" },
      count: (n) => `<strong>${n}</strong> alimentatori`,
    },
  };

  const PSU_SUBCAT_BANNERS = {
    all: { img: "assets/composites/banner-psu-lineup-global.jpg?v=4", eyebrow: "ATX 3.1 / PCIE 5.1 POWER SUPPLIES", zh: { title: "Kiss Quiet 電源供應器全系列", sub: "台灣研發 × 日系電容 × 台灣 BSMI 安全認證 — 從文書基礎裝機到 1616W 雙鈦金 AI 工作站。", tags: ["ATX 3.1 / PCIe 5.1", "80 PLUS 鈦金至銅牌", "台灣 BSMI 認證", "最長 10 年保固"] }, en: { title: "Kiss Quiet Power Supply Lineup", sub: "Taiwan R&D · Japanese Capacitors · Safety Certified — from essential builds to 1616W Dual-Titanium AI workstations.", tags: ["ATX 3.1 / PCIe 5.1", "80 PLUS Titanium to Bronze", "Japanese Capacitors", "Up to 10-Yr Warranty"] }, ja: { title: "Kiss Quiet 電源ユニット全ラインナップ", sub: "台湾自社設計 × 日本製コンデンサ × 国際安全認証取得 — オフィス向けから 1616W デュアルチタン AI ワークステーションまで。", tags: ["ATX 3.1 / PCIe 5.1", "80 PLUS Titanium〜Bronze", "日本製コンデンサ", "最長10年保証"] }, de: { title: "Kiss Quiet Netzteil-Serie", sub: "Taiwan R&D · Japanische Kondensatoren · Sicherheitszertifiziert — vom Office-PC bis zur 1616W Dual-Titanium AI-Workstation.", tags: ["ATX 3.1 / PCIe 5.1", "80 PLUS Titanium bis Bronze", "Japanische Kondensatoren", "Bis zu 10 Jahre Garantie"] }, fr: { title: "Gamme d'alimentations Kiss Quiet", sub: "R&D Taïwan · Condensateurs japonais · Certifié Sécurité — des PC bureautiques aux stations IA 1616W Dual-Titanium.", tags: ["ATX 3.1 / PCIe 5.1", "80 PLUS Titanium à Bronze", "Condensateurs japonais", "Garantie jusqu'à 10 ans"] }, es: { title: "Línea de Fuentes Kiss Quiet", sub: "I+D Taiwán · Condensadores japoneses · Certificado de Seguridad — desde equipos esenciales hasta estaciones IA 1616W Dual-Titanium.", tags: ["ATX 3.1 / PCIe 5.1", "80 PLUS Titanium a Bronze", "Condensadores japoneses", "Hasta 10 años de garantía"] }, it: { title: "Gamma Alimentatori Kiss Quiet", sub: "R&S Taiwan · Condensatori giapponesi · Certificato Sicurezza — dai PC essenziali alle workstation IA 1616W Dual-Titanium.", tags: ["ATX 3.1 / PCIe 5.1", "80 PLUS Titanium a Bronze", "Condensatori giapponesi", "Fino a 10 anni di garanzia"] } },
    titanium: { img: "assets/composites/banner-aibarza-ares.jpg", eyebrow: "80 PLUS & CYBENETICS DUAL TITANIUM",
      zh: { title: "AIBARZA 1616W 雙鈦金旗艦系列", sub: "TI ARM 雙核數位控制 × 日本 Renesas 雙 GaN 交錯供電 × 2× 原生 12V-2x6 直驅雙旗艦顯卡。", tags: ["1616W 雙鈦金", "2× 原生 12V-2x6", "雙 GaN 數位架構", "10 年原廠保固"] },
      en: { title: "AIBARZA 1616W Dual Titanium Flagship", sub: "Dual-core TI ARM digital control · Renesas Dual-GaN interleaved PFC · 2× Native 12V-2x6 for AI workstations.", tags: ["1616W Titanium", "2× Native 12V-2x6", "Dual-GaN Digital", "10-Yr Warranty"] },
      ja: { title: "AIBARZA 1616W デュアルチタン", sub: "TI ARM デュアルコア制御・Renesas Dual-GaN PFC・2× ネイティブ 12V-2x6 搭載 AI ワークステーション向け。", tags: ["1616W チタン認証", "2× ネイティブ 12V-2x6", "Dual-GaN デジタル", "10年保証"] },
      de: { title: "AIBARZA 1616W Dual-Titanium", sub: "Dual-Core TI ARM Digitalsteuerung · Renesas Dual-GaN PFC · 2× Native 12V-2x6 für AI-Workstations.", tags: ["1616W Titanium", "2× Native 12V-2x6", "Dual-GaN Digital", "10 Jahre Garantie"] },
      fr: { title: "AIBARZA 1616W Dual-Titanium", sub: "Contrôle numérique TI ARM · Renesas Dual-GaN PFC · 2× 12V-2x6 natifs pour stations IA.", tags: ["1616W Titanium", "2× 12V-2x6 natifs", "Dual-GaN Numérique", "Garantie 10 ans"] },
      es: { title: "AIBARZA 1616W Dual-Titanium", sub: "Control digital TI ARM · Renesas Dual-GaN PFC · 2× 12V-2x6 nativos para estaciones IA.", tags: ["1616W Titanium", "2× 12V-2x6 nativos", "Dual-GaN Digital", "Garantía 10 años"] },
      it: { title: "AIBARZA 1616W Dual-Titanium", sub: "Controllo digitale TI ARM · Renesas Dual-GaN PFC · 2× 12V-2x6 nativi per workstation IA.", tags: ["1616W Titanium", "2× 12V-2x6 nativi", "Dual-GaN Digitale", "Garanzia 10 anni"] } },
    platinum: { img: "assets/composites/banner-platinum-1300-hero.jpg", eyebrow: "80 PLUS PLATINUM FULL MODULAR",
      zh: { title: "ARES 白金牌全模組系列", sub: "1000W / 1200W / 1300W 極致轉換效率 · 105°C 全日系電容 × LLC + DC-DC 低紋波穩定輸出。", tags: ["1000W – 1300W", "80 PLUS 白金牌", "原生 ATX 3.1", "10 年原廠保固"] },
      en: { title: "ARES 80 PLUS Platinum Full Modular", sub: "1000W / 1200W / 1300W ultra-high efficiency with 105°C Japanese capacitors and LLC + DC-DC regulation.", tags: ["1000W – 1300W", "80 PLUS Platinum", "Native ATX 3.1", "10-Yr Warranty"] },
      ja: { title: "ARES 80 PLUS Platinum フルモジュラー", sub: "1000W / 1200W / 1300W 高変換効率・105°C 日本製コンデンサ × LLC + DC-DC 低リップル安定出力。", tags: ["1000W – 1300W", "80 PLUS Platinum", "ATX 3.1 対応", "10年保証"] },
      de: { title: "ARES 80 PLUS Platinum Vollmodular", sub: "1000W / 1200W / 1300W Höchsteffizienz mit 105°C Japan-Kondensatoren und LLC + DC-DC.", tags: ["1000W – 1300W", "80 PLUS Platinum", "Native ATX 3.1", "10 Jahre Garantie"] },
      fr: { title: "ARES 80 PLUS Platinum Modulaire", sub: "1000W / 1200W / 1300W très haut rendement avec condensateurs japonais 105°C et LLC + DC-DC.", tags: ["1000W – 1300W", "80 PLUS Platinum", "ATX 3.1 Natif", "Garantie 10 ans"] },
      es: { title: "ARES 80 PLUS Platinum Modular", sub: "1000W / 1200W / 1300W máxima eficiencia con condensadores japoneses 105°C y LLC + DC-DC.", tags: ["1000W – 1300W", "80 PLUS Platinum", "ATX 3.1 Nativo", "Garantía 10 años"] },
      it: { title: "ARES 80 PLUS Platinum Modulare", sub: "1000W / 1200W / 1300W altissima efficienza con condensatori giapponesi 105°C e LLC + DC-DC.", tags: ["1000W – 1300W", "80 PLUS Platinum", "ATX 3.1 Nativo", "Garanzia 10 anni"] } },
    gold: { img: "assets/composites/banner-silent-g3-hero.jpg", eyebrow: "80 PLUS GOLD SERIES · ATX 3.1 / PCIE 5.1",
      zh: { title: "金牌電源供應器系列 · SILENT G3 / GX3", sub: "650W – 1000W · 包含全模組旗艦 SILENT G3 與直出壓紋線 SILENT GX3，黑／白雙色同價，日系電容靜音首選。", tags: ["650W – 1000W", "SILENT G3 全模組", "SILENT GX3 直出壓紋", "黑 / 白雙色同價"] },
      en: { title: "80 PLUS Gold Series · SILENT G3 / GX3", sub: "650W – 1000W featuring Full-Modular SILENT G3 and Embossed Direct-Cable SILENT GX3 in Black & White editions.", tags: ["650W – 1000W", "SILENT G3 Modular", "SILENT GX3 Direct", "Black / White"] },
      ja: { title: "80 PLUS Gold シリーズ · SILENT G3 / GX3", sub: "650W – 1000W・フルモジュラー SILENT G3 とエンボス直出し SILENT GX3 の白黒2色ラインナップ。", tags: ["650W – 1000W", "SILENT G3 モジュラー", "SILENT GX3 直出し", "白黒2色展開"] },
      de: { title: "80 PLUS Gold Serie · SILENT G3 / GX3", sub: "650W – 1000W: Vollmodulares SILENT G3 und Direktkabel-SILENT GX3 in Schwarz & Weiß.", tags: ["650W – 1000W", "SILENT G3 Modular", "SILENT GX3 Direkt", "Schwarz / Weiß"] },
      fr: { title: "Série 80 PLUS Gold · SILENT G3 / GX3", sub: "650W – 1000W : SILENT G3 modulaire et SILENT GX3 câbles embossés en Noir et Blanc.", tags: ["650W – 1000W", "SILENT G3 Modulaire", "SILENT GX3 Direct", "Noir / Blanc"] },
      es: { title: "Serie 80 PLUS Gold · SILENT G3 / GX3", sub: "650W – 1000W: SILENT G3 modular y SILENT GX3 cables texturizados en Negro y Blanco.", tags: ["650W – 1000W", "SILENT G3 Modular", "SILENT GX3 Directa", "Negro / Blanco"] },
      it: { title: "Serie 80 PLUS Gold · SILENT G3 / GX3", sub: "650W – 1000W: SILENT G3 modulare e SILENT GX3 cavi goffrati in Nero e Bianco.", tags: ["650W – 1000W", "SILENT G3 Modulare", "SILENT GX3 Diretto", "Nero / Bianco"] } },
    bronze: { img: "assets/composites/banner-megab-ares.jpg?v=3", eyebrow: "80 PLUS BRONZE · HIGH VALUE",
      zh: { title: "MEGA-B II 銅牌高性價比系列", sub: "550W / 650W / 750W · 堅持導入高品質日系主電容與 12 公分 FDB 靜音風扇，主流裝機首選。", tags: ["550W / 650W / 750W", "80 PLUS 銅牌", "日系主電容", "5 年原廠保固"] },
      en: { title: "MEGA-B II 80 PLUS Bronze Series", sub: "550W / 650W / 750W with Japanese primary capacitor and 12cm FDB silent fan for mainstream value builds.", tags: ["550W – 750W", "80 PLUS Bronze", "Japanese Primary Cap", "5-Yr Warranty"] },
      ja: { title: "MEGA-B II 80 PLUS Bronze シリーズ", sub: "550W / 650W / 750W・日本製メインコンデンサ＆12cm FDB 静音ファン搭載のメインストリーム定番。", tags: ["550W – 750W", "80 PLUS Bronze", "日本製コンデンサ", "5年保証"] },
      de: { title: "MEGA-B II 80 PLUS Bronze Serie", sub: "550W / 650W / 750W mit japanischem Primärkondensator und 12-cm-FDB-Lüfter.", tags: ["550W – 750W", "80 PLUS Bronze", "Japan-Kondensator", "5 Jahre Garantie"] },
      fr: { title: "Série MEGA-B II 80 PLUS Bronze", sub: "550W / 650W / 750W avec condensateur primaire japonais et ventilateur FDB 12 cm.", tags: ["550W – 750W", "80 PLUS Bronze", "Condensateur Japonais", "Garantie 5 ans"] },
      es: { title: "Serie MEGA-B II 80 PLUS Bronze", sub: "550W / 650W / 750W con condensador primario japonés y ventilador FDB silencioso de 12 cm.", tags: ["550W – 750W", "80 PLUS Bronze", "Condensador Japonés", "Garantía 5 años"] },
      it: { title: "Serie MEGA-B II 80 PLUS Bronze", sub: "550W / 650W / 750W con condensatore primario giapponese e ventola FDB silenziosa da 12 cm.", tags: ["550W – 750W", "80 PLUS Bronze", "Condensatore Giapponese", "Garanzia 5 anni"] } },
    entry: { img: "assets/composites/banner-psu-lineup-global.jpg?v=4", eyebrow: "ESSENTIAL & OFFICE POWER",
      zh: { title: "ELITE II 基礎文書足瓦系列", sub: "400W / 500W · 擺脫虛標機殼牌，提供真實足瓦、FDB 靜音風扇、多重安全保護與台灣 BSMI 認證。", tags: ["400W / 500W", "真實足瓦不虛標", "BSMI 安全認證", "3 年原廠保固"] },
      en: { title: "ELITE II Essential Power Series", sub: "400W / 500W true-rated power with silent FDB fan, multi-layer safety protections, and Safety Certification.", tags: ["400W / 500W", "True-Rated Power", "Safety Certified", "3-Yr Warranty"] },
      ja: { title: "ELITE II エッセンシャルシリーズ", sub: "400W / 500W 実出力保証・静音 FDB ファン・多重安全保護・国際安全認証取得。", tags: ["400W / 500W", "実出力保証", "安全認証取得", "3年保証"] },
      de: { title: "ELITE II Essential Netzteilserie", sub: "400W / 500W echte Nennleistung mit leisem FDB-Lüfter und Sicherheitszertifizierung.", tags: ["400W / 500W", "Echte Nennleistung", "Sicherheitszertifiziert", "3 Jahre Garantie"] },
      fr: { title: "Série ELITE II Essential", sub: "400W / 500W puissance réelle garantie avec ventilateur FDB silencieux et certification sécurité.", tags: ["400W / 500W", "Puissance Réelle", "Certifié Sécurité", "Garantie 3 ans"] },
      es: { title: "Serie ELITE II Essential", sub: "400W / 500W potencia real garantizada con ventilador FDB silencioso y certificación de seguridad.", tags: ["400W / 500W", "Potencia Real", "Certificado Seguridad", "Garantía 3 años"] },
      it: { title: "Serie ELITE II Essential", sub: "400W / 500W potenza reale garantita con ventola FDB silenziosa e certificazione di sicurezza.", tags: ["400W / 500W", "Potenza Reale", "Certificato Sicurezza", "Garanzia 3 anni"] } },
  };

  const updatePsuCategoryBanner = (sub) => {
    const hero = document.getElementById("psuDynamicCatHero");
    const img = document.getElementById("psuCatHeroImg");
    if (!hero || !img) return;
    const lang = currentLang || "zh";
    const t = PSU_SHOWROOM_I18N[lang] || PSU_SHOWROOM_I18N.en;
    const key = PSU_SUBCAT_BANNERS[sub] ? sub : "all";
    const cfg = PSU_SUBCAT_BANNERS[key];
    const copy = cfg[lang] || (lang === "zh" ? cfg.zh : cfg.en);
    const localizedTitle = lang === "zh" ? cfg.zh.title : (key === "all" ? cfg.en.title : (t.cats[key] || cfg.en.title));

    const sideEb = document.querySelector(".psu-sidebar-eyebrow");
    const sideTi = document.querySelector(".psu-sidebar-title");
    const calcL = document.getElementById("psuSideCalcLink");
    const guideL = document.getElementById("psuSideGuideLink");
    if (sideEb) sideEb.textContent = t.eyebrow;
    if (sideTi) sideTi.textContent = t.title;
    if (calcL) calcL.textContent = t.calc;
    if (guideL) guideL.textContent = t.guide;
    const allPsu = PRODUCTS.filter((p) => p.category === "psu" && !p.shopOnly);
    document.querySelectorAll("#psuSubcatTabs .psu-side-item").forEach((btn) => {
      const k = btn.getAttribute("data-psu-sub");
      const label = t.cats[k] || btn.textContent.trim();
      const cnt = k === "all" ? allPsu.length : allPsu.filter((p) => getPsuSubcat(p.id) === k).length;
      btn.innerHTML = `<span class="psu-side-dot"></span><span class="psu-side-label">${label}</span><span class="psu-side-count" data-psu-count="${k}">(${cnt})</span>`;
    });
    const bcLinks = document.querySelectorAll(".psu-breadcrumb a");
    if (bcLinks[0]) bcLinks[0].textContent = t.bcHome;
    if (bcLinks[1]) bcLinks[1].textContent = t.bcPsu;
    const bcCur = document.getElementById("psuBreadcrumbCurrent");
    if (bcCur) bcCur.textContent = t.cats[key] || localizedTitle;

    const specLabels = document.querySelectorAll("#psuSpecFilterBar .psu-spec-label");
    if (specLabels[0]) specLabels[0].textContent = t.fWatt;
    if (specLabels[1]) specLabels[1].textContent = t.fFeat;
    document.querySelectorAll("#psuSpecFilterBar input[data-psu-filter]").forEach((cb) => {
      const span = cb.nextElementSibling;
      if (span && t.opts[cb.value]) span.textContent = t.opts[cb.value];
    });
    const sortSel = document.getElementById("sortOrderSelect");
    if (sortSel && document.body.classList.contains("psu-gallery-page")) {
      Array.from(sortSel.options).forEach((opt) => {
        if (t.sort[opt.value]) opt.textContent = t.sort[opt.value];
      });
    }

    img.src = cfg.img;
    img.alt = localizedTitle;
    const eb = document.getElementById("psuCatHeroEyebrow");
    const ti = document.getElementById("psuCatHeroTitle");
    const su = document.getElementById("psuCatHeroSub");
    const tg = document.getElementById("psuCatHeroTags");
    if (eb) eb.textContent = cfg.eyebrow;
    if (ti) ti.textContent = localizedTitle;
    if (su) su.textContent = copy.sub;
    if (tg) tg.innerHTML = copy.tags.map((tag) => `<span class="psu-cat-hero-tag">${tag}</span>`).join("");

    // Counts already rendered inside #psuSubcatTabs .psu-side-item above
    const countEl = document.getElementById("psuCatCountText");
    if (countEl) {
      const grid = document.getElementById("productGrid") || document.getElementById("rogPsuGrid");
      const n = grid ? grid.querySelectorAll(".cm-card, .rog-dense-card").length : 0;
      countEl.innerHTML = t.count(n);
    }
    const resetBtn = document.getElementById("psuFilterResetBtn");
    const bar = document.getElementById("psuSpecFilterBar");
    if (resetBtn && bar) {
      resetBtn.textContent = t.reset;
      resetBtn.style.display = bar.querySelectorAll("input[data-psu-filter]:checked").length > 0 ? "inline-flex" : "none";
    }
  };

  document.querySelectorAll("#psuSubcatTabs [data-psu-sub]").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentPsuSubcat = btn.getAttribute("data-psu-sub") || "all";
      document.querySelectorAll("#psuSubcatTabs [data-psu-sub]").forEach((b) => {
        b.classList.toggle("active", (b.getAttribute("data-psu-sub") || "all") === currentPsuSubcat);
      });
      renderCatalog();
      updatePsuCategoryBanner(currentPsuSubcat);
    });
  });

  const psuFilterBar = document.getElementById("psuSpecFilterBar");
  if (psuFilterBar) {
    psuFilterBar.addEventListener("change", () => {
      renderCatalog();
      updatePsuCategoryBanner(currentPsuSubcat);
    });
    const pReset = document.getElementById("psuFilterResetBtn");
    if (pReset) {
      pReset.addEventListener("click", () => {
        psuFilterBar.querySelectorAll("input[data-psu-filter]").forEach((cb) => { cb.checked = false; });
        renderCatalog();
        updatePsuCategoryBanner(currentPsuSubcat);
      });
    }
  }

  window.kqSyncShowroomI18n = () => {
    if (document.getElementById("ledDynamicCatHero") && document.getElementById("ledCatHeroImg")) updateLedCategoryBanner(currentLedSubcat);
    if (document.getElementById("psuDynamicCatHero")) updatePsuCategoryBanner(currentPsuSubcat);
  };

  // Kiss Quiet Signature Glassmorphic Global Search + Side-by-Side Product Compare
  (function initKissQuietSearchAndCompare() {
    const tr = (s) => (window.kqTranslateText ? window.kqTranslateText(s, currentLang) : s);
    const getProdHref = (id) => `kissquiet-product.html?id=${encodeURIComponent(id)}`;
    const navRight = document.querySelector(".rog-nav-right");
    if (navRight && !document.getElementById("kqGlobalSearchBtn")) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.id = "kqGlobalSearchBtn";
      btn.setAttribute("aria-label", "Search Kiss Quiet");
      btn.innerHTML = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>`;
      btn.style.cssText = "display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;border-radius:999px;border:1px solid rgba(56,189,248,0.38);background:rgba(15,23,42,0.75);color:#38bdf8;cursor:pointer;margin-right:8px;transition:transform 0.15s,background 0.15s;";
      navRight.insertBefore(btn, navRight.firstChild);

      const modal = document.createElement("div");
      modal.id = "kqGlobalSearchModal";
      modal.style.cssText = "position:fixed;inset:0;z-index:9998;display:none;align-items:flex-start;justify-content:center;padding:86px 16px 24px;background:rgba(4,7,14,0.78);backdrop-filter:blur(14px);";
      modal.innerHTML = `
        <div style="width:min(680px,100%);background:rgba(12,16,26,0.96);border:1px solid rgba(56,189,248,0.32);border-radius:20px;box-shadow:0 24px 70px rgba(0,0,0,0.7);overflow:hidden;">
          <div style="display:flex;align-items:center;gap:10px;padding:14px 18px;border-bottom:1px solid rgba(255,255,255,0.08);">
            <span style="color:#38bdf8;font-size:1.05rem;">🔍</span>
            <input id="kqGlobalSearchInput" type="search" placeholder="搜尋 Kiss Quiet 型號、瓦數、LED 流明或規格（如 850W、12V-2x6、IP66、18W）..." style="flex:1;background:transparent;border:none;outline:none;color:#ffffff;font-size:0.98rem;" />
            <button type="button" id="kqGlobalSearchClose" style="border:none;background:rgba(255,255,255,0.08);color:#cbd5e1;width:30px;height:30px;border-radius:999px;cursor:pointer;font-weight:700;">✕</button>
          </div>
          <div id="kqGlobalSearchResults" style="max-height:58vh;overflow-y:auto;padding:12px 16px;display:flex;flex-direction:column;gap:8px;"></div>
        </div>
      `;
      document.body.appendChild(modal);

      const input = document.getElementById("kqGlobalSearchInput");
      const resEl = document.getElementById("kqGlobalSearchResults");
      const renderResults = (q) => {
        const term = (q || "").trim().toLowerCase();
        const pool = PRODUCTS.filter((p) => !p.shopOnly);
        const hits = term
          ? pool.filter((p) => {
              const hay = [p.id, p.name, p.subtitle?.zh, p.subtitle?.en, ...(p.highlights || []), ...((p.specs || []).map((s) => `${s.label} ${s.value}`))].join(" ").toLowerCase();
              return hay.includes(term);
            })
          : pool.slice(0, 8);
        if (!hits.length) {
          resEl.innerHTML = `<div style="padding:26px;text-align:center;color:#94a3b8;font-size:0.9rem;">${currentLang === "zh" ? "找不到相符產品，試試輸入 850W、1616W、IP66 或 18W" : "No matching products found."}</div>`;
          return;
        }
        resEl.innerHTML = hits.slice(0, 14).map((p) => {
          const dispName = tr(p.name);
          const dispSub = (p.subtitle && p.subtitle[currentLang]) || tr((p.subtitle && p.subtitle.zh) || "");
          const thumb = p.imageWhite || p.imageRog || p.imageDark;
          return `
            <a href="${getProdHref(p.id)}" style="display:flex;align-items:center;gap:12px;padding:10px 12px;border-radius:14px;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.07);text-decoration:none;color:#f8fafc;transition:border-color 0.15s;">
              <img src="${thumb}" alt="${dispName}" style="width:48px;height:48px;border-radius:10px;object-fit:cover;background:#000;flex-shrink:0;" />
              <div style="min-width:0;flex:1;">
                <div style="font-size:0.92rem;font-weight:700;color:#ffffff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${dispName}</div>
                <div style="font-size:0.78rem;color:#94a3b8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${dispSub}</div>
              </div>
              <span style="font-size:0.74rem;padding:4px 10px;border-radius:999px;background:rgba(56,189,248,0.14);color:#38bdf8;font-weight:700;flex-shrink:0;">${p.category.toUpperCase()}</span>
            </a>
          `;
        }).join("");
      };
      btn.addEventListener("click", () => {
        modal.style.display = "flex";
        renderResults(input.value);
        setTimeout(() => input.focus(), 40);
      });
      document.getElementById("kqGlobalSearchClose")?.addEventListener("click", () => { modal.style.display = "none"; });
      modal.addEventListener("click", (e) => { if (e.target === modal) modal.style.display = "none"; });
      input.addEventListener("input", () => renderResults(input.value));
    }

    // Side-by-Side Product Compare Drawer + Modal
    window._kqCompareIds = window._kqCompareIds || [];
    const bar = document.createElement("div");
    bar.id = "kqCompareBar";
    bar.style.cssText = "position:fixed;bottom:16px;left:50%;transform:translateX(-50%);z-index:9990;display:none;align-items:center;gap:12px;padding:10px 18px;border-radius:999px;background:rgba(10,16,28,0.94);backdrop-filter:blur(16px);border:1px solid rgba(56,189,248,0.45);box-shadow:0 14px 36px rgba(0,0,0,0.65);color:#f8fafc;max-width:94vw;flex-wrap:wrap;justify-content:center;";
    document.body.appendChild(bar);

    const cmpModal = document.createElement("div");
    cmpModal.id = "kqCompareModal";
    cmpModal.style.cssText = "position:fixed;inset:0;z-index:9999;display:none;align-items:center;justify-content:center;padding:20px;background:rgba(4,7,14,0.82);backdrop-filter:blur(14px);";
    cmpModal.innerHTML = `<div id="kqCompareBox" style="width:min(980px,100%);max-height:86vh;overflow-y:auto;background:#0b101b;border:1px solid rgba(56,189,248,0.35);border-radius:20px;padding:22px;color:#f8fafc;"></div>`;
    document.body.appendChild(cmpModal);
    cmpModal.addEventListener("click", (e) => { if (e.target === cmpModal) cmpModal.style.display = "none"; });

    const syncCompareUI = () => {
      const ids = window._kqCompareIds;
      document.querySelectorAll(".kq-cmp-btn").forEach((b) => {
        const on = ids.includes(b.getAttribute("data-kq-cmp"));
        b.style.background = on ? "linear-gradient(90deg,#0ea5e9,#10b981)" : "rgba(56,189,248,0.08)";
        b.style.color = on ? "#041019" : "#38bdf8";
      });
      if (!ids.length) { bar.style.display = "none"; return; }
      bar.style.display = "flex";
      const items = ids.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean);
      bar.innerHTML = `
        <span style="font-size:0.82rem;font-weight:700;color:#38bdf8;">⚖️ ${items.map((p) => tr(p.name)).join(" vs ")} (${items.length}/3)</span>
        <button type="button" id="kqOpenCompareBtn" style="padding:7px 16px;border-radius:999px;border:none;background:linear-gradient(90deg,#0ea5e9,#10b981);color:#041019;font-size:0.82rem;font-weight:800;cursor:pointer;">${currentLang === "zh" ? "開始並排比較" : "Compare Now"}</button>
        <button type="button" id="kqClearCompareBtn" style="padding:6px 12px;border-radius:999px;border:1px solid rgba(255,255,255,0.22);background:transparent;color:#cbd5e1;font-size:0.78rem;cursor:pointer;">✕</button>
      `;
      document.getElementById("kqClearCompareBtn")?.addEventListener("click", () => { window._kqCompareIds = []; syncCompareUI(); });
      document.getElementById("kqOpenCompareBtn")?.addEventListener("click", () => {
        const box = document.getElementById("kqCompareBox");
        const labels = [...new Set(items.flatMap((p) => (p.specs || []).map((s) => s.label)))];
        box.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
            <h3 style="margin:0;font-size:1.2rem;color:#38bdf8;">⚖️ Kiss Quiet ${currentLang === "zh" ? "產品規格並排比較" : "Product Comparison"}</h3>
            <button type="button" id="kqCloseCompareModal" style="border:none;background:rgba(255,255,255,0.1);color:#fff;width:32px;height:32px;border-radius:999px;cursor:pointer;font-weight:700;">✕</button>
          </div>
          <div style="overflow-x:auto;">
            <table style="width:100%;min-width:560px;border-collapse:collapse;font-size:0.86rem;">
              <tr>
                <th style="width:140px;padding:10px;text-align:left;border-bottom:1px solid rgba(255,255,255,0.12);color:#94a3b8;">${currentLang === "zh" ? "型號" : "Model"}</th>
                ${items.map((p) => `<td style="padding:12px;border-bottom:1px solid rgba(255,255,255,0.12);text-align:center;"><img src="${p.imageWhite || p.imageRog || p.imageDark}" style="width:88px;height:88px;object-fit:contain;border-radius:10px;background:#05070b;margin-bottom:8px;" /><div style="font-weight:800;color:#fff;">${tr(p.name)}</div><a href="${getProdHref(p.id)}" style="display:inline-block;margin-top:6px;font-size:0.76rem;color:#38bdf8;">${currentLang === "zh" ? "查看詳情 →" : "View →"}</a></td>`).join("")}
              </tr>
              ${labels.map((lbl) => `<tr><th style="padding:10px;text-align:left;border-bottom:1px solid rgba(255,255,255,0.08);color:#cbd5e1;">${tr(lbl)}</th>${items.map((p) => { const found = (p.specs || []).find((s) => s.label === lbl); return `<td style="padding:10px;border-bottom:1px solid rgba(255,255,255,0.08);color:#e2e8f0;text-align:center;">${found ? tr(found.value) : "—"}</td>`; }).join("")}</tr>`).join("")}
            </table>
          </div>
        `;
        document.getElementById("kqCloseCompareModal")?.addEventListener("click", () => { cmpModal.style.display = "none"; });
        cmpModal.style.display = "flex";
      });
    };

    document.addEventListener("click", (e) => {
      const btn = e.target && e.target.closest ? e.target.closest(".kq-cmp-btn") : null;
      if (!btn) return;
      const id = btn.getAttribute("data-kq-cmp");
      if (!id) return;
      const idx = window._kqCompareIds.indexOf(id);
      if (idx >= 0) window._kqCompareIds.splice(idx, 1);
      else {
        if (window._kqCompareIds.length >= 3) window._kqCompareIds.shift();
        window._kqCompareIds.push(id);
      }
      syncCompareUI();
    });
  })();

  renderProductDetailPage();
  applyLanguage();
  window.kqSyncShowroomI18n();
  setTimeout(() => window.kqSyncShowroomI18n(), 120);
});
