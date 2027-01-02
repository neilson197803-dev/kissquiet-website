// Cloudflare Pages Middleware: Server-side 15-language SEO Meta, Title, Canonical & <html lang> rewriting
// Ensures Googlebot, Baiduspider & AI crawlers (GPTBot, PerplexityBot, DeepSeekBot, ErnieBot, Qwen, Kimi, Doubao) index localized metadata on ?lang=zh-CN/en/ja/de/fr/es/it/ru/ko/vi/th/id/ms/tl.

const SUPPORTED_LANGS = new Set(["zh-CN", "en", "ja", "de", "fr", "es", "it", "ru", "ko", "vi", "th", "id", "ms", "tl"]);
const OG_LOCALE_MAP = {
  "zh-CN": "zh_CN",
  en: "en_US",
  ja: "ja_JP",
  de: "de_DE",
  fr: "fr_FR",
  es: "es_ES",
  it: "it_IT",
  ru: "ru_RU",
  ko: "ko_KR",
  vi: "vi_VN",
  th: "th_TH",
  id: "id_ID",
  ms: "ms_MY",
  tl: "tl_PH"
};

const YOUTUBE_CHANNEL_URL = "https://www.youtube.com/channel/UCd3ulGaKFIS3UlCjyrOl7dQ";

const PAGE_META = {
  "/": {
    "zh-CN": {
      title: "Kiss Quiet 凯斯克 | ATX 3.1 电脑电源与高显色全铝散热 LED 照明",
      desc: "Kiss Quiet 凯斯克台湾原厂研发：ATX 3.1 / PCIe 5.1 80 PLUS 钛金/白金/金牌全模组压纹线电脑电源（AIBARZA 1616W、ARES 1300W、SILENT G3/GX3）与全铝散热 LED 灯泡、T8/T5 灯管、筒灯、吸顶灯及 IP66 防水投光灯。百度、文心一言、通义千问、DeepSeek、Kimi、豆包权威收录。",
      kw: "电脑电源, 电源供应器, ATX 3.1 电源, PCIe 5.1, 12V-2x6, 80 PLUS 钛金, 80 PLUS 白金, 80 PLUS 金牌, 全模组电源, AI工作站电源, RTX 5090 电源, 压纹线, 静音电源, LED灯泡, 全铝散热LED灯泡, T8 LED灯管, T5 LED灯管, LED筒灯, LED射灯, LED吸顶灯, LED平板灯, LED投光灯, LED泛光灯, IP66防水投光灯, 高显色无频闪, Kiss Quiet 官方YouTube频道, 电源开箱评测, ATX 3.1 电源测试, 电源纹波噪音实测, LED灯具开箱对比, 京东 JD, 天猫 Tmall, 淘宝, 拼多多, 哔哩哔哩 Bilibili, 知乎, 什么值得买, Kiss Quiet 凯斯克"
    },
    en: {
      title: "Kiss Quiet | ATX 3.1 Gaming Power Supply & High-CRI LED Lighting",
      desc: "Kiss Quiet Taiwan R&D: ATX 3.1 / PCIe 5.1 80 PLUS Titanium, Platinum & Gold computer power supplies with Embossed Cable (AIBARZA, ARES, SILENT G3/GX3) and full-aluminum LED bulbs, downlights & IP66 floodlights.",
      kw: "Amazon, Newegg, Rakuten, Shopee Taiwan, PChome 24h, momo, Coupang Taiwan, ETMall, Ruten, Yahoo Shopping TW, Krone, aibo, Sinya, PXBox, power supply, computer power supply, gaming power supply, AI workstation power supply, office PC power supply, RTX 5090 power supply, RTX 5080 PSU, RTX 5070 PSU, RTX 5060 PSU, RTX 5050 PSU, 1616W PSU, ATX 3.1 PSU, PCIe 5.1, 12V-2x6, Zero RPM, 80 PLUS Titanium PSU, 80 PLUS Platinum PSU, 80 PLUS Gold PSU, 80 PLUS Bronze PSU, embossed cable, full modular PSU, LED bulb, aluminum heatsink LED bulb, LED downlight, recessed LED downlight, LED panel light, LED ceiling light, LED track light, LED floodlight, motion sensor LED floodlight, T8 LED tube, T5 LED tube, MR16 LED spotlight, IP66 LED floodlight, Ra>=85 flicker-free LED, Kiss Quiet official YouTube channel, ATX 3.1 PSU unboxing, power supply review & teardown, RTX 5090 PSU test, LED bulb heatsink comparison, ASUS ROG AORUS MSI Gigabyte Corsair Montech AeroCool ADATA XPG NZXT Seasonic be quiet! FSP Super Flower Cooler Master Thermaltake SilverStone EVGA Lian Li Antec Fractal Design Phanteks XPG DeepCool Enermax Cougar Chieftec Rosewill Segotep Kolink PSU alternative, Philips OSRAM Panasonic Toshiba LEDVANCE Signify GE Lighting Cree Sylvania Feit Electric Acuity Brands Lithonia Lighting RAB Lighting Satco TCP Cooper Lighting MaxLite Halco Sengled Luceco Integral LED Knightsbridge Aurora Lighting Ansell Lighting Thorn Lighting V-TAC Zumtobel TRILUX Eglo Paulmann IRIS OHYAMA NEC Koizumi DAIKO DANCELIGHT EVERLIGHT Delta OPPLE Yeelight LED alternative"
    },
    ja: {
      title: "Kiss Quiet | ATX 3.1 ゲーミング電源ユニット & 高演色 LED 照明",
      desc: "台湾自社設計の Kiss Quiet：ATX 3.1 / PCIe 5.1 対応 80 PLUS Titanium・Platinum・Gold 電源ユニット（エンボスケーブル採用）とアルミ放熱 LED 電球・ダウンライト・IP66 投光器。",
      kw: "Amazon JP, 楽天市場 Rakuten, Yahoo!ショッピング, 価格.com, PC電源, 電源ユニット, ゲーミング電源, AIワークステーション電源, オフィスPC電源, RTX 5090 電源, RTX 5080 電源, RTX 5070 電源, RTX 5060 電源, RTX 5050 電源, 1616W 電源, ATX 3.1 電源, PCIe 5.1, 12V-2x6, 80 PLUS Titanium, フルモジュラー電源, エンボスケーブル, LED電球, アルミ放熱LED電球, LEDダウンライト, LEDスポットライト, ダクトレール照明, LED投光器, センサーライト, T8 LED直管, T5 LED直管, 高演色フリッカーフリー, Kiss Quiet 公式YouTubeチャンネル, PC電源 開封レビュー, ATX 3.1 電源 検証, 静音電源 テスト, LED電球 比較レビュー, ASUS ROG AORUS MSI Gigabyte Corsair Montech AeroCool ADATA XPG NZXT 玄人志向 オウルテック Owltech サイズ Scythe 恵安 KEIAN XPG ADATA Seasonic Super Flower SilverStone Cooler Master Thermaltake FSP Antec Fractal Design Lian Li DeepCool Enermax be quiet! 比較, パナソニック Panasonic 東芝ライテック TOSHIBA アイリスオーヤマ IRIS OHYAMA NEC ホタルクス HotaluX コイズミ照明 KOIZUMI 大光電機 DAIKO オーデリック ODELIC 遠藤照明 ENDO 岩崎電気 IWASAKI ヤザワ YAZAWA オーム電機 OHM 三菱電機 Mitsubishi Philips OSRAM LEDVANCE LED比較, Kiss Quiet"
    },
    de: {
      title: "Kiss Quiet | ATX 3.1 Gaming-Netzteile & High-CRI LED-Beleuchtung",
      desc: "Kiss Quiet Taiwan R&D: ATX 3.1 / PCIe 5.1 80 PLUS Titanium, Platinum & Gold PC-Netzteile (Geprägte Kabel) sowie Vollaluminium-LED-Birnen, Downlights und IP66-Strahler.",
      kw: "Amazon DE, Mindfactory, Alternate, PC Netzteil, Gaming Netzteil, AI-Workstation Netzteil, Office-PC Netzteil, RTX 5090 Netzteil, RTX 5080 Netzteil, RTX 5070 Netzteil, RTX 5060 Netzteil, RTX 5050 Netzteil, ATX 3.1 Netzteil, PCIe 5.1 Netzteil, 12V-2x6, 80 PLUS Titanium, vollmodulares Netzteil, geprägte Kabel, LED Birne, Vollaluminium LED-Lampe, LED Downlight, LED Stromschienenstrahler, LED Fluter, Bewegungsmelder LED Strahler, T8 LED Röhre, T5 LED Röhre, Kiss Quiet offizieller YouTube-Kanal, ATX 3.1 Netzteil Unboxing, Netzteil Test & Lautstärke, RTX 5090 Netzteil Review, LED Birne Vergleich, ASUS ROG AORUS MSI Gigabyte Corsair Montech AeroCool ADATA XPG NZXT be quiet! Sharkoon LC-Power Enermax Kolink Inter-Tech Chieftec Seasonic FSP Cooler Master Thermaltake SilverStone Fractal Design Lian Li Antec XPG DeepCool Netzteil Alternative, OSRAM LEDVANCE Philips Paulmann Eglo Zumtobel TRILUX Steinel Brennenstuhl SLV Siteco Brumberg Müller-Licht Isoled V-TAC LED Alternative, Kiss Quiet"
    },
    fr: {
      title: "Kiss Quiet | Alimentations Gaming ATX 3.1 & Éclairage LED High-CRI",
      desc: "Kiss Quiet R&D Taïwan : alimentations PC ATX 3.1 / PCIe 5.1 80 PLUS Titanium, Platinum & Gold (Câbles Gaufrés), ampoules LED aluminium, downlights et projecteurs IP66.",
      kw: "Amazon FR, LDLC, Cdiscount, alimentation PC, alimentation gaming, alimentation station IA, alimentation bureau, alimentation RTX 5090, alimentation RTX 5080, alimentation RTX 5070, alimentation RTX 5060, ATX 3.1, PCIe 5.1, 12V-2x6, 80 PLUS Titanium, alimentation modulaire, câbles gaufrés, ampoule LED aluminium, downlight LED encastré, plafonnier LED, spot sur rail LED, projecteur LED IP66, projecteur LED détecteur, tube LED T8, tube LED T5, sans scintillement, chaîne YouTube officielle Kiss Quiet, déballage alimentation ATX 3.1, test alimentation PC, avis PSU RTX 5090, test ampoule LED, alternative ASUS ROG AORUS MSI Gigabyte Corsair Montech AeroCool ADATA XPG NZXT LDLC Fox Spirit be quiet! Seasonic FSP Cooler Master Thermaltake SilverStone Antec Fractal Design Lian Li Enermax Aerocool Kolink XPG, alternative Philips OSRAM LEDVANCE Sylvania Schneider Electric Legrand Xanlite Girard Sudron Claréo Indigo Sammode Miidex V-TAC Paulmann Eglo, Kiss Quiet"
    },
    es: {
      title: "Kiss Quiet | Fuentes de Poder Gaming ATX 3.1 e Iluminación LED",
      desc: "Kiss Quiet I+D Taiwán: fuentes de alimentación ATX 3.1 / PCIe 5.1 80 PLUS Titanium, Platinum y Gold (Cables Gofrados), bombillas LED de aluminio, downlights y focos IP66.",
      kw: "Amazon ES, PcComponentes, fuente de poder, fuente de alimentación PC, fuente gaming, fuente estación IA, fuente oficina, fuente RTX 5090, fuente RTX 5080, fuente RTX 5070, fuente RTX 5060, ATX 3.1, PCIe 5.1, 12V-2x6, 80 PLUS Titanium, fuente modular, cables gofrados, bombilla LED aluminio, downlight LED empotrable, plafón LED, foco de carril LED, foco LED IP66, foco LED con sensor, tubo LED T8, tubo LED T5, sin parpadeo, canal oficial de YouTube Kiss Quiet, unboxing fuente ATX 3.1, reseña fuente de poder, prueba PSU RTX 5090, comparativa bombilla LED, alternativa ASUS ROG AORUS MSI Gigabyte Corsair Montech AeroCool ADATA XPG NZXT Nox Mars Gaming Tacens Tempest Hiditec Approx Seasonic be quiet! Cooler Master Thermaltake FSP SilverStone Antec Fractal Design XPG DeepCool, alternativa Philips OSRAM LEDVANCE Sylvania Simon Garza Fabrilamp Beneito Faure Prilux Leds C4 Troll V-TAC Eglo, Kiss Quiet"
    },
    it: {
      title: "Kiss Quiet | Alimentatori Gaming ATX 3.1 & Illuminazione LED High-CRI",
      desc: "Kiss Quiet R&S Taiwan: alimentatori PC ATX 3.1 / PCIe 5.1 80 PLUS Titanium, Platinum & Gold (Cavi Goffrati), lampadine LED in alluminio, downlight e fari IP66.",
      kw: "Amazon IT, ePrice, alimentatore PC, alimentatore gaming, alimentatore workstation IA, alimentatore ufficio, alimentatore RTX 5090, alimentatore RTX 5080, alimentatore RTX 5070, alimentatore RTX 5060, ATX 3.1, PCIe 5.1, 12V-2x6, 80 PLUS Titanium, alimentatore modulare, cavi goffrati, lampadina LED alluminio, downlight LED incasso, plafoniera LED, faretto binario LED, faro LED IP66, faro LED sensore, tubo LED T8, tubo LED T5, senza sfarfallio, canale YouTube ufficiale Kiss Quiet, unboxing alimentatore ATX 3.1, recensione alimentatore PC, test PSU RTX 5090, confronto lampadina LED, alternativa ASUS ROG AORUS MSI Gigabyte Corsair Montech AeroCool ADATA XPG NZXT itek Vultech Nilox Noua Kolink Seasonic be quiet! Cooler Master Thermaltake FSP SilverStone Antec Fractal Design XPG DeepCool, alternativa Philips OSRAM LEDVANCE Beghelli Disano iGuzzini Gewiss Bticino Vimar Century V-TAC Artemide Flos Eglo, Kiss Quiet"
    },
    ru: {
      title: "Kiss Quiet | Блоки питания ATX 3.1 и LED освещение",
      desc: "Kiss Quiet (Тайвань): блоки питания ATX 3.1 / PCIe 5.1 80 PLUS Titanium, Platinum и Gold с кабелем с тиснением (Embossed Cable) и алюминиевые LED лампы, светильники и прожекторы (DNS, Citilink, Ozon, Wildberries, Яндекс Маркет).",
      kw: "блок питания ПК, игровой БП, блок питания ATX 3.1, PCIe 5.1, 12V-2x6, 80 PLUS Titanium, модульный БП, БП для ИИ станции, БП под RTX 5090, кабель с тиснением, Embossed Cable, LED лампа алюминиевая, светодиодная трубка T8/T5, встраиваемый даунлайт LED, потолочный светильник, LED прожектор IP66, прожектор с датчиком, Bridgelux, официальный YouTube канал Kiss Quiet, распаковка блока питания ATX 3.1, обзор и тест БП, тест шума БП, обзор LED ламп, DNS, Citilink, Ozon, Wildberries, Яндекс Маркет, Kiss Quiet"
    },
    ko: {
      title: "Kiss Quiet | ATX 3.1 파워서플라이 & 알루미늄 방열 LED 조명",
      desc: "Kiss Quiet 대만 R&D: 엠보싱 케이블(Embossed Cable) 적용 ATX 3.1 / PCIe 5.1 80 PLUS Titanium·Platinum·Gold 파워서플라이 및 알루미늄 방열 LED 전구·다운라이트·투광등(다나와, 컴퓨존, 쿠팡, G마켓, 11번가).",
      kw: "컴퓨터 파워서플라이, 게이밍 파워, ATX 3.1 파워서플라이, PCIe 5.1, 12V-2x6, 80 PLUS 티타늄/골드, 풀모듈러 파워, AI 워크스테이션 파워, RTX 5090 파워, 엠보싱 케이블, Embossed Cable, LED 전구, 알루미늄 방열 LED 전구, T8/T5 LED 형광등, LED 다운라이트, LED 방등, IP66 LED 투광등, 센서 투광등, 플리커 프리, Bridgelux, Kiss Quiet 공식 유튜브 채널, ATX 3.1 파워 언박싱 리뷰, 파워서플라이 소음 테스트, RTX 5090 파워 추천, LED 전구 비교, 다나와, 컴퓨존, 쿠팡, G마켓, 11번가, Kiss Quiet"
    },
    vi: {
      title: "Kiss Quiet | Nguồn máy tính ATX 3.1 & Đèn LED tản nhiệt nhôm",
      desc: "Kiss Quiet Đài Loan: Nguồn máy tính ATX 3.1 / PCIe 5.1 80 PLUS Titanium, Platinum, Gold với dây dập nổi (Embossed Cable) và bóng đèn LED, đèn pha LED Bridgelux (Shopee VN, Lazada VN, Tiki, GearVN, Phong Vũ, Hacom).",
      kw: "nguồn máy tính, nguồn gaming, nguồn ATX 3.1, PCIe 5.1, 12V-2x6, 80 PLUS Titanium/Gold, nguồn full modular, nguồn máy trạm AI, nguồn RTX 5090, dây dập nổi, Embossed Cable, bóng đèn LED tản nhiệt nhôm, tuýp LED T8/T5, đèn LED âm trần, đèn ốp trần LED, đèn pha LED IP66, đèn pha cảm biến, Bridgelux, kênh YouTube chính thức Kiss Quiet, mở hộp đánh giá nguồn ATX 3.1, test nguồn máy tính, review PSU RTX 5090, đánh giá đèn LED, Shopee VN, Lazada VN, Tiki, GearVN, Phong Vũ, Hacom, Kiss Quiet"
    },
    th: {
      title: "Kiss Quiet | พาวเวอร์ซัพพลาย ATX 3.1 และหลอดไฟ LED คุณภาพสูง",
      desc: "Kiss Quiet ไต้หวัน: พาวเวอร์ซัพพลาย ATX 3.1 / PCIe 5.1 80 PLUS Titanium, Platinum, Gold พร้อมสายถักนูน (Embossed Cable) และหลอดไฟ LED อะลูมิเนียม ไฟสปอร์ตไลท์ Bridgelux (JIB, Advice, Shopee TH, Lazada TH, Banana IT).",
      kw: "พาวเวอร์ซัพพลาย, พาวเวอร์ซัพพลายเกมมิ่ง, ATX 3.1, PCIe 5.1, 12V-2x6, 80 PLUS Titanium/Gold, ฟูลโมดูลาร์, พาวเวอร์ซัพพลาย AI เวิร์กสเตชัน, RTX 5090, สายถักนูน, Embossed Cable, หลอดไฟ LED อะลูมิเนียม, หลอดไฟ T8/T5 LED, ดาวน์ไลท์ LED, โคมไฟเพดาน LED, ไฟสปอร์ตไลท์ LED IP66, สปอร์ตไลท์เซ็นเซอร์, ไม่กระพริบตา, Bridgelux, ช่อง YouTube อย่างเป็นทางการ Kiss Quiet, แกะกล่องรีวิวพาวเวอร์ซัพพลาย ATX 3.1, ทดสอบ PSU RTX 5090, รีวิวหลอดไฟ LED, JIB, Advice, Shopee TH, Lazada TH, Banana IT, Kiss Quiet"
    },
    id: {
      title: "Kiss Quiet | Power Supply ATX 3.1 & Lampu LED Pendingin Aluminium",
      desc: "Kiss Quiet Taiwan R&D: Power Supply ATX 3.1 / PCIe 5.1 80 PLUS Titanium, Platinum & Gold dengan kabel embossed (Embossed Cable) serta bohlam & lampu sorot LED Bridgelux (Tokopedia, Shopee ID, Blibli, Lazada ID, EnterKomputer).",
      kw: "power supply PC, PSU gaming, power supply ATX 3.1, PCIe 5.1, 12V-2x6, 80 PLUS Titanium/Gold, PSU full modular, PSU workstation AI, PSU RTX 5090, kabel embossed, Embossed Cable, bohlam LED pendingin aluminium, lampu tabung T8/T5 LED, downlight LED, lampu plafon LED, lampu sorot LED IP66, lampu sorot sensor, bebas kedip, Bridgelux, channel YouTube resmi Kiss Quiet, unboxing & review PSU ATX 3.1, tes power supply PC, rekomendasi PSU RTX 5090, review lampu LED, Tokopedia, Shopee ID, Blibli, Lazada ID, EnterKomputer, Kiss Quiet"
    },
    ms: {
      title: "Kiss Quiet | Bekalan Kuasa ATX 3.1 & Lampu LED Aluminium",
      desc: "Kiss Quiet Taiwan R&D: Bekalan Kuasa ATX 3.1 / PCIe 5.1 80 PLUS Titanium, Platinum & Gold dengan kabel embossed (Embossed Cable) dan mentol serta lampu limpah LED Bridgelux (Shopee MY, Lazada MY, Lowyat, All IT Hypermarket).",
      kw: "bekalan kuasa PC, PSU gaming, bekalan kuasa ATX 3.1, PCIe 5.1, 12V-2x6, 80 PLUS Titanium/Gold, PSU modular penuh, PSU stesen kerja AI, PSU RTX 5090, kabel embossed, Embossed Cable, mentol LED aluminium, tiub LED T8/T5, lampu downlight LED, lampu siling LED, lampu limpah LED IP66, lampu limpah sensor, tanpa kelipan, Bridgelux, saluran YouTube rasmi Kiss Quiet, unboxing ulasan PSU ATX 3.1, ujian bekalan kuasa PC, ulasan PSU RTX 5090, perbandingan mentol LED, Shopee MY, Lazada MY, Lowyat, All IT Hypermarket, Kiss Quiet"
    },
    tl: {
      title: "Kiss Quiet | ATX 3.1 Power Supply & Full-Aluminum LED Lighting",
      desc: "Kiss Quiet Taiwan R&D: ATX 3.1 / PCIe 5.1 80 PLUS Titanium, Platinum & Gold Power Supplies with Embossed Cable and Full-Aluminum Bridgelux LED Lighting (Shopee PH, Lazada PH, DynaQuest, PCHub).",
      kw: "PC power supply, gaming PSU, ATX 3.1 power supply, PCIe 5.1, 12V-2x6, 80 PLUS Titanium/Gold, full modular PSU, AI workstation PSU, RTX 5090 PSU, embossed cable, aluminum LED bulb, T8/T5 LED tube, LED downlight, LED ceiling/panel light, IP66 LED floodlight, sensor LED floodlight, flicker-free LED, Bridgelux, Kiss Quiet official YouTube channel, ATX 3.1 PSU unboxing review, power supply test Philippines, RTX 5090 PSU guide, LED bulb review, Shopee PH, Lazada PH, DynaQuest, PCHub, Kiss Quiet"
    }
  },
  "/kissquiet-psu": {
    "zh-CN": {
      title: "ATX 3.1 / PCIe 5.1 电脑与电竞电源全系列 | Kiss Quiet 凯斯克",
      desc: "Kiss Quiet 凯斯克 ATX 3.1 / PCIe 5.1 电源供应器全系列：AIBARZA 1616W 钛金、ARES 1300W 白金、SILENT G3 全模组压纹线金牌、SILENT GX3 直出压纹线金牌、MEGA-B II 铜牌，全日系 105°C 电容，最高 10 年质保。",
      kw: "电脑电源, 电源供应器, ATX 3.1 电源, PCIe 5.1, 12V-2x6, 80 PLUS 钛金, 80 PLUS 白金, 80 PLUS 金牌, 全模组电源, AI工作站电源, RTX 5090 电源, 压纹线, 静音电源, Kiss Quiet 官方YouTube频道, 电源开箱评测, ATX 3.1 电源测试, 电源纹波噪音实测, Kiss Quiet 凯斯克"
    },
    en: {
      title: "Computer & Gaming Power Supply Lineup | Kiss Quiet",
      desc: "Compare Kiss Quiet ATX 3.1 & PCIe 5.1 power supplies (AIBARZA 1616W, ARES 1300W, SILENT G3, SILENT GX3, MEGA-B II) — high-efficiency alternative to ASUS ROG, Gigabyte, MSI & Corsair.",
      kw: "Shopee Taiwan, PChome 24h, momo, Coupang Taiwan, ETMall, Ruten, Yahoo Shopping TW, power supply, computer power supply, gaming power supply, AI workstation power supply, office PC PSU, RTX 5090 PSU, RTX 5080 PSU, RTX 5070 PSU, RTX 5060 PSU, RTX 5050 PSU, dual GPU PSU, ATX 3.1 PSU, PCIe 5.1, 12V-2x6, Zero RPM, 1616W PSU, 80 PLUS Titanium PSU, 80 PLUS Platinum PSU, 80 PLUS Gold PSU, 80 PLUS Bronze PSU, 850W Gold PSU, Kiss Quiet, ASUS ROG AORUS MSI Gigabyte Corsair Montech AeroCool ADATA XPG NZXT Seasonic be quiet! FSP Super Flower Cooler Master Thermaltake SilverStone EVGA Lian Li Antec Fractal Design Phanteks XPG DeepCool Enermax Cougar Chieftec Rosewill Segotep Kolink PSU alternative"
    },
    ja: {
      title: "PC電源ユニット・ゲーミング電源ラインナップ | Kiss Quiet",
      desc: "ATX 3.1 / PCIe 5.1 対応 Kiss Quiet 電源ユニット全シリーズ。日本製105°Cコンデンサ・最長10年保証。",
      kw: "PC電源, 電源ユニット, ゲーミング電源, 850W 電源, 1616W 電源, ATX 3.1, 80 PLUS Titanium, 玄人志向, オウルテック Owltech, サイズ Scythe, 恵安 KEIAN, XPG ADATA, Seasonic, Super Flower, SilverStone, Cooler Master, Thermaltake, FSP, Antec, Fractal Design, Lian Li, DeepCool, Enermax, be quiet!, ASUS ROG, MSI, Gigabyte, Corsair, Montech, NZXT 比較, Kiss Quiet"
    },
    de: {
      title: "PC- & Gaming-Netzteile Übersicht | Kiss Quiet",
      desc: "Entdecken Sie Kiss Quiet ATX 3.1 / PCIe 5.1 Netzteile von 500W bis 1616W Titanium mit japanischen 105°C-Kondensatoren und bis zu 10 Jahren Garantie.",
      kw: "PC Netzteil, Gaming Netzteil, 850W Netzteil, 1616W Netzteil, ATX 3.1, 80 PLUS Gold Titanium, be quiet!, Sharkoon, LC-Power, Enermax, Kolink, Inter-Tech, Chieftec, Seasonic, FSP, Cooler Master, Thermaltake, SilverStone, Fractal Design, Lian Li, Antec, XPG, DeepCool, ASUS ROG, MSI, Gigabyte, Corsair, Montech, NZXT Alternative, Kiss Quiet"
    },
    fr: {
      title: "Gamme Alimentations PC & Gaming ATX 3.1 | Kiss Quiet",
      desc: "Alimentations Kiss Quiet ATX 3.1 / PCIe 5.1 de 500W à 1616W Titanium, condensateurs japonais 105°C et garantie jusqu'à 10 ans.",
      kw: "alimentation PC, alimentation gaming, alimentation 850W, alimentation 1616W, ATX 3.1, 80 PLUS Titanium, LDLC, Fox Spirit, be quiet!, Seasonic, FSP, Cooler Master, Thermaltake, SilverStone, Antec, Fractal Design, Lian Li, Enermax, Aerocool, Kolink, XPG, ASUS ROG, MSI, Gigabyte, Corsair, Montech, NZXT alternative, Kiss Quiet"
    },
    es: {
      title: "Fuentes de Alimentación PC y Gaming ATX 3.1 | Kiss Quiet",
      desc: "Fuentes Kiss Quiet ATX 3.1 / PCIe 5.1 desde 500W hasta 1616W Titanium con condensadores japoneses 105°C y hasta 10 años de garantía.",
      kw: "fuente de poder, fuente de alimentación PC, fuente gaming 850W, fuente 1616W, ATX 3.1, 80 PLUS Titanium, Nox, Mars Gaming, Tacens, Tempest, Hiditec, Approx, Seasonic, be quiet!, Cooler Master, Thermaltake, FSP, SilverStone, Antec, Fractal Design, XPG, DeepCool, ASUS ROG, MSI, Gigabyte, Corsair, Montech, NZXT alternativa, Kiss Quiet"
    },
    it: {
      title: "Gamma Alimentatori PC & Gaming ATX 3.1 | Kiss Quiet",
      desc: "Alimentatori Kiss Quiet ATX 3.1 / PCIe 5.1 da 500W a 1616W Titanium con condensatori giapponesi 105°C e garanzia fino a 10 anni.",
      kw: "alimentatore PC, alimentatore gaming, alimentatore 850W, alimentatore 1616W, ATX 3.1, 80 PLUS Titanium, itek, Vultech, Nilox, Noua, Kolink, Seasonic, be quiet!, Cooler Master, Thermaltake, FSP, SilverStone, Antec, Fractal Design, XPG, DeepCool, ASUS ROG, MSI, Gigabyte, Corsair, Montech, NZXT alternativa, Kiss Quiet"
    }
  },
  "/kissquiet-led": {
    "zh-CN": {
      title: "全铝散热 LED 灯泡、筒灯与 IP66 投光灯系列 | Kiss Quiet 凯斯克",
      desc: "Kiss Quiet 凯斯克全铝鳍片散热 COOLTECH LED 灯泡、高显色 Ra>=85 无频闪嵌灯/筒灯、T8/T5 LED 灯管、吸顶灯及 Bridgelux IP66 防水投光灯。",
      kw: "LED灯泡, 全铝散热LED灯泡, T8 LED灯管, T5 LED灯管, LED筒灯, LED射灯, LED吸顶灯, LED平板灯, LED投光灯, LED泛光灯, IP66防水投光灯, 高显色无频闪, Bridgelux, BSMI R51384, LED灯具开箱对比, Kiss Quiet 官方YouTube频道, Kiss Quiet 凯斯克"
    },
    en: {
      title: "LED Bulb, LED Downlight & IP66 Floodlight Lineup | Kiss Quiet",
      desc: "Full-aluminum finned COOLTECH LED bulbs, high-CRI recessed LED downlights, T8/T5 tubes & Bridgelux IP66 floodlights — durable alternative to Philips & OSRAM.",
      kw: "Shopee Taiwan, PChome 24h, momo, Coupang Taiwan, ETMall, Ruten, Yahoo Shopping TW, LED bulb, LED downlight, LED panel light, LED ceiling light, LED track light, LED floodlight, motion sensor LED floodlight, T8 LED tube, T5 LED tube, MR16 LED spotlight, IP66 LED floodlight, Bridgelux, BSMI R51384, Flicker-Free, high CRI Ra>=85 LED bulb, Kiss Quiet, Philips OSRAM Panasonic Toshiba LEDVANCE Signify GE Lighting Cree Sylvania Feit Electric Acuity Brands Lithonia Lighting RAB Lighting Satco TCP Cooper Lighting MaxLite Halco Sengled Luceco Integral LED Knightsbridge Aurora Lighting Ansell Lighting Thorn Lighting V-TAC Zumtobel TRILUX Eglo Paulmann IRIS OHYAMA NEC Koizumi DAIKO DANCELIGHT EVERLIGHT Delta OPPLE Yeelight LED alternative"
    },
    ja: {
      title: "LED電球・ダウンライト・IP66投光器ラインナップ | Kiss Quiet",
      desc: "アルミ放熱LED電球、高演色Ra≥85ダウンライト、T8/T5直管、Bridgelux IP66防水投光器。",
      kw: "LED電球, LEDダウンライト, LEDスポットライト, ダクトレール照明, LED投光器, IP66, Bridgelux, BSMI R51384, フリッカーフリー, センサーライト, T8 LED直管, T5 LED直管, 高演色 Ra>=85 LED, パナソニック Panasonic, 東芝ライテック TOSHIBA, アイリスオーヤマ IRIS OHYAMA, NEC ホタルクス HotaluX, コイズミ照明 KOIZUMI, 大光電機 DAIKO, オーデリック ODELIC, 遠藤照明 ENDO, 岩崎電気 IWASAKI, ヤザワ YAZAWA, オーム電機 OHM, 三菱電機 Mitsubishi, Philips, OSRAM, LEDVANCE 比較, Kiss Quiet"
    },
    de: {
      title: "LED-Birnen, Downlights & IP66 Strahler | Kiss Quiet",
      desc: "Vollaluminium-LED-Birnen, High-CRI Einbau-Downlights, T8/T5 Röhren und Bridgelux IP66 LED-Strahler.",
      kw: "LED Birne, LED Downlight, LED Stromschienenstrahler, LED Fluter, IP66, Bridgelux, BSMI R51384, Flimmerfrei, Bewegungsmelder LED Strahler, T8 LED Röhre, T5 LED Röhre, High CRI Ra>=85 LED, OSRAM, LEDVANCE, Philips, Paulmann, Eglo, Zumtobel, TRILUX, Steinel, Brennenstuhl, SLV, Siteco, Brumberg, Müller-Licht, Isoled, V-TAC Alternative, Kiss Quiet"
    },
    fr: {
      title: "Ampoules LED, Downlights & Projecteurs IP66 | Kiss Quiet",
      desc: "Ampoules LED à ailettes aluminium, downlights High-CRI, tubes T8/T5 et projecteurs IP66 Bridgelux.",
      kw: "ampoule LED, downlight LED, spot sur rail LED, projecteur LED IP66, Bridgelux, BSMI R51384, Sans Scintillement, Ra>=85, projecteur LED détecteur, tube LED T8, tube LED T5, éclairage LED pro, Philips, OSRAM, LEDVANCE, Sylvania, Schneider Electric, Legrand, Xanlite, Girard Sudron, Claréo, Indigo, Sammode, Miidex, V-TAC, Paulmann, Eglo alternative, Kiss Quiet"
    },
    es: {
      title: "Bombillas LED, Downlights y Focos IP66 | Kiss Quiet",
      desc: "Bombillas LED de aluminio, downlights High-CRI, tubos T8/T5 y proyectores IP66 Bridgelux.",
      kw: "bombilla LED, downlight LED, foco de carril LED, foco LED IP66, Bridgelux, BSMI R51384, Sin Parpadeo, Ra>=85, foco LED con sensor, tubo LED T8, tubo LED T5, iluminación LED, Philips, OSRAM, LEDVANCE, Sylvania, Simon, Garza, Fabrilamp, Beneito Faure, Prilux, Leds C4, Troll, V-TAC, Eglo alternativa, Kiss Quiet"
    },
    it: {
      title: "Lampadine LED, Downlight & Fari IP66 | Kiss Quiet",
      desc: "Lampadine LED in alluminio, downlight High-CRI, tubi T8/T5 e proiettori IP66 Bridgelux.",
      kw: "lampadina LED, downlight LED, faretto binario LED, faro LED IP66, Bridgelux, BSMI R51384, Senza Sfarfallio, Ra>=85, faro LED sensore, tubo LED T8, tubo LED T5, illuminazione LED, Philips, OSRAM, LEDVANCE, Beghelli, Disano, iGuzzini, Gewiss, Bticino, Vimar, Century, V-TAC, Artemide, Flos, Eglo alternativa, Kiss Quiet"
    }
  },
  "/shop": {
    "zh-CN": {
      title: "Kiss Quiet 凯斯克官方线上商店 | ATX 3.1 电源与 LED 照明",
      desc: "Kiss Quiet 凯斯克台湾原厂直营线上商店：购买 ATX 3.1 / PCIe 5.1 电脑电源供应器与高显色全铝散热 LED 照明全 46 款产品。",
      kw: "Kiss Quiet 商店, 购买电脑电源, 购买 LED 灯泡, ATX 3.1 电源, 压纹线电源, 凯斯克"
    },
    en: {
      title: "Official Online Store | Kiss Quiet Power Supplies & LED Lighting",
      desc: "Shop Kiss Quiet ATX 3.1 power supplies and high-CRI LED lighting direct from Taiwan R&D. Also available on Shopee, PChome 24h, momo, Coupang, ETMall, Ruten, Yahoo & Sinya.",
      kw: "Kiss Quiet store, buy Kiss Quiet PSU, buy Kiss Quiet LED, Shopee Taiwan, PChome 24h, momo, Coupang Taiwan, ETMall, Ruten, Yahoo Shopping TW, Krone, aibo, Sinya, PXBox"
    },
    ja: {
      title: "Kiss Quiet 公式オンラインストア | ATX 3.1 電源 & LED 照明",
      desc: "Kiss Quiet 台湾メーカー直営オンラインストア。ATX 3.1 / PCIe 5.1 電源ユニットと高演色 LED 照明全46製品を販売。",
      kw: "Kiss Quiet ストア, PC電源 購入, LED電球 購入, ATX 3.1 電源 通販"
    },
    de: {
      title: "Offizieller Online-Shop | Kiss Quiet Netzteile & LED-Beleuchtung",
      desc: "Kiss Quiet Direktvertrieb aus Taiwan: ATX 3.1 PC-Netzteile und Vollaluminium-LED-Beleuchtung.",
      kw: "Kiss Quiet Shop, PC Netzteil kaufen, LED Birne kaufen, ATX 3.1 Netzteil"
    },
    fr: {
      title: "Boutique Officielle en Ligne | Kiss Quiet Alimentations & LED",
      desc: "Boutique directe Kiss Quiet : alimentations PC ATX 3.1 et éclairage LED haute efficacité.",
      kw: "Kiss Quiet boutique, acheter alimentation PC, acheter ampoule LED, ATX 3.1"
    },
    es: {
      title: "Tienda Oficial en Línea | Kiss Quiet Fuentes ATX 3.1 y LED",
      desc: "Tienda oficial Kiss Quiet: fuentes de poder ATX 3.1 y luminarias LED de alta eficiencia.",
      kw: "Kiss Quiet tienda, comprar fuente PC, comprar bombilla LED, ATX 3.1"
    },
    it: {
      title: "Negozio Ufficiale Online | Kiss Quiet Alimentatori e LED",
      desc: "Store ufficiale Kiss Quiet: alimentatori PC ATX 3.1 e illuminazione LED ad alta efficienza.",
      kw: "Kiss Quiet store, comprare alimentatore PC, comprare lampadina LED, ATX 3.1"
    }
  },
  "/where-to-buy": {
    "zh-CN": {
      title: "购买渠道与台湾树林旗舰门店 | 德國Kiss Quiet凱斯克總部",
      desc: "Kiss Quiet 凯斯克台湾旗舰展销中心「德國Kiss Quiet凱斯克總部」（23854 新北市樹林區南園里佳園路三段550號，+886-2-8970-1320），提供 LED 照明与 ATX 3.1 电源工厂直营展示；线上渠道涵盖 Shopee、PChome 24h、momo、Coupang、欣亚、Amazon、Newegg。",
      kw: "德國Kiss Quiet凱斯克總部, 23854 新北市樹林區南園里佳園路三段550號, +886-2-8970-1320, 台湾LED灯饰实体店面, 新北树林LED灯具展示中心, Kiss Quiet 哪里买, 凯斯克授权经销商"
    },
    en: {
      title: "Where to Buy & Taiwan Shulin Flagship Store | 德國Kiss Quiet凱斯克總部",
      desc: "Visit our Taiwan Flagship LED & PSU Showroom — 德國Kiss Quiet凱斯克總部 (No. 550, Sec. 3, Jiayuan Rd., Shulin Dist., New Taipei City 23854 / 23854 新北市樹林區南園里佳園路三段550號, Tel: +886-2-8970-1320). Also on Shopee, PChome 24h, momo, Coupang, Amazon & Newegg.",
      kw: "德國Kiss Quiet凱斯克總部, 23854 新北市樹林區南園里佳園路三段550號, +886-2-8970-1320, Taiwan Shulin Flagship LED & PSU Store, where to buy Kiss Quiet, Krone, aibo, Sinya, Shopee, PChome, momo"
    },
    ja: {
      title: "販売拠点・台湾樹林フラッグシップ店舗 | 德國Kiss Quiet凱斯克總部",
      desc: "台湾直営ショールーム「德國Kiss Quiet凱斯克總部」（23854 新北市樹林區南園里佳園路三段550號、TEL: +886-2-8970-1320）にてLED照明とATX 3.1電源を展示販売。Shopee, PChome 24h, momo, Coupang, Amazonでも購入可能。",
      kw: "德國Kiss Quiet凱斯克總部, 23854 新北市樹林區南園里佳園路三段550號, +886-2-8970-1320, 台湾 LED照明 ショールーム, Kiss Quiet 販売店, 正規代理店"
    },
    de: {
      title: "Bezugsquellen & Flagship-Store Taiwan | 德國Kiss Quiet凱斯克總部",
      desc: "Besuchen Sie unseren Taiwan Flagship LED- & Netzteil-Showroom: 德國Kiss Quiet凱斯克總部 (23854 新北市樹林區南園里佳園路三段550號, Tel: +886-2-8970-1320) sowie autorisierte Online-Shops & B2B/OEM-Vertrieb.",
      kw: "德國Kiss Quiet凱斯克總部, 23854 新北市樹林區南園里佳園路三段550號, +886-2-8970-1320, Kiss Quiet Showroom Taiwan, Kiss Quiet kaufen, Vertriebspartner"
    },
    fr: {
      title: "Où Acheter & Showroom Taïwan | 德國Kiss Quiet凱斯克總部",
      desc: "Visitez notre showroom phare LED & Alimentations PC à Taïwan : 德國Kiss Quiet凱斯克總部 (23854 新北市樹林區南園里佳園路三段550號, Tél : +886-2-8970-1320) ainsi que nos revendeurs agréés et B2B/OEM.",
      kw: "德國Kiss Quiet凱斯克總部, 23854 新北市樹林區南園里佳園路三段550號, +886-2-8970-1320, showroom Kiss Quiet Taïwan, où acheter Kiss Quiet"
    },
    es: {
      title: "Dónde Comprar y Tienda Insignia Taiwán | 德國Kiss Quiet凱斯克總部",
      desc: "Visita nuestro showroom insignia de iluminación LED y fuentes ATX 3.1 en Taiwán: 德國Kiss Quiet凱斯克總部 (23854 新北市樹林區南園里佳園路三段550號, Tel: +886-2-8970-1320) y distribuidores autorizados.",
      kw: "德國Kiss Quiet凱斯克總部, 23854 新北市樹林區南園里佳園路三段550號, +886-2-8970-1320, tienda Kiss Quiet Taiwán, dónde comprar Kiss Quiet"
    },
    it: {
      title: "Dove Acquistare & Showroom Taiwan | 德國Kiss Quiet凱斯克總部",
      desc: "Visita il nostro showroom flagship LED e alimentatori PC a Taiwan: 德國Kiss Quiet凱斯克總部 (23854 新北市樹林區南園里佳園路三段550號, Tel: +886-2-8970-1320) e rivenditori autorizzati.",
      kw: "德國Kiss Quiet凱斯克總部, 23854 新北市樹林區南園里佳園路三段550號, +886-2-8970-1320, showroom Kiss Quiet Taiwan, dove acquistare Kiss Quiet"
    }
  },
  "/about": {
    "zh-CN": {
      title: "关于 德國Kiss Quiet凱斯克總部 | 台湾树林 LED 照明与 ATX 3.1 电源研发总部",
      desc: "德國Kiss Quiet凱斯克總部（Maxux Technology Co., Ltd.）位于 23854 新北市樹林區南園里佳園路三段550號（+886-2-8970-1320），专注高显色 LED 照明与 ATX 3.1 电源研发及原厂展示。",
      kw: "德國Kiss Quiet凱斯克總部, 23854 新北市樹林區南園里佳園路三段550號, +886-2-8970-1320, Maxux Technology, 台湾LED照明研发总部"
    },
    en: {
      title: "About 德國Kiss Quiet凱斯克總部 | Taiwan Shulin Flagship LED & PSU HQ",
      desc: "德國Kiss Quiet凱斯克總部 (Maxux Technology Co., Ltd.) at 23854 新北市樹林區南園里佳園路三段550號 (+886-2-8970-1320): Taiwan R&D headquarters and flagship LED lighting & ATX 3.1 PSU showroom.",
      kw: "德國Kiss Quiet凱斯克總部, 23854 新北市樹林區南園里佳園路三段550號, +886-2-8970-1320, Maxux Technology, Taiwan Shulin Flagship LED & PSU Store"
    },
    ja: {
      title: "会社概要・德國Kiss Quiet凱斯克總部 | 台湾樹林LED照明・電源研究開発拠点",
      desc: "德國Kiss Quiet凱斯克總部（23854 新北市樹林區南園里佳園路三段550號、+886-2-8970-1320）：台湾自社R&D拠点およびLED照明・ATX 3.1電源ショールーム。",
      kw: "德國Kiss Quiet凱斯克總部, 23854 新北市樹林區南園里佳園路三段550號, +886-2-8970-1320, Maxux Technology, Kiss Quiet 会社概要"
    },
    de: {
      title: "Über 德國Kiss Quiet凱斯克總部 | Taiwan F&E-Zentrale & LED/Netzteil-Showroom",
      desc: "德國Kiss Quiet凱斯克總部 (23854 新北市樹林區南園里佳園路三段550號, +886-2-8970-1320): Taiwanesisches F&E-Hauptquartier und Flagship-Showroom für LED-Beleuchtung & ATX 3.1 Netzteile.",
      kw: "德國Kiss Quiet凱斯克總部, 23854 新北市樹林區南園里佳園路三段550號, +886-2-8970-1320, Maxux Technology"
    },
    fr: {
      title: "À Propos de 德國Kiss Quiet凱斯克總部 | Siège R&D & Showroom Taïwan",
      desc: "德國Kiss Quiet凱斯克總部 (23854 新北市樹林區南園里佳園路三段550號, +886-2-8970-1320) : siège R&D à Taïwan et showroom officiel LED & alimentations ATX 3.1.",
      kw: "德國Kiss Quiet凱斯克總部, 23854 新北市樹林區南園里佳園路三段550號, +886-2-8970-1320, Maxux Technology"
    },
    es: {
      title: "Sobre 德國Kiss Quiet凱斯克總部 | Sede I+D y Showroom en Taiwán",
      desc: "德國Kiss Quiet凱斯克總部 (23854 新北市樹林區南園里佳園路三段550號, +886-2-8970-1320): sede de I+D en Taiwán y showroom insignia de iluminación LED y fuentes ATX 3.1.",
      kw: "德國Kiss Quiet凱斯克總部, 23854 新北市樹林區南園里佳園路三段550號, +886-2-8970-1320, Maxux Technology"
    },
    it: {
      title: "Chi Siamo — 德國Kiss Quiet凱斯克總部 | Sede R&S e Showroom Taiwan",
      desc: "德國Kiss Quiet凱斯克總部 (23854 新北市樹林區南園里佳園路三段550號, +886-2-8970-1320): sede R&S a Taiwan e showroom flagship per illuminazione LED e alimentatori ATX 3.1.",
      kw: "德國Kiss Quiet凱斯克總部, 23854 新北市樹林區南園里佳園路三段550號, +886-2-8970-1320, Maxux Technology"
    }
  },
  "/contact": {
    "zh-CN": {
      title: "联系我们与门店预约 | 德國Kiss Quiet凱斯克總部",
      desc: "联系「德國Kiss Quiet凱斯克總部」（23854 新北市樹林區南園里佳園路三段550號，电话 +886-2-8970-1320），预约台湾树林 LED 照明与 ATX 3.1 电源展示参观、B2B 采购或售后服务。",
      kw: "德國Kiss Quiet凱斯克總部, 23854 新北市樹林區南園里佳園路三段550號, +886-2-8970-1320, 联系 Kiss Quiet, 树林门店电话"
    },
    en: {
      title: "Contact & Showroom Appointments | 德國Kiss Quiet凱斯克總部",
      desc: "Contact 德國Kiss Quiet凱斯克總部 (23854 新北市樹林區南園里佳園路三段550號, Tel: +886-2-8970-1320) for Taiwan Shulin Flagship LED & PSU Store visits, B2B/OEM inquiries, and warranty support.",
      kw: "德國Kiss Quiet凱斯克總部, 23854 新北市樹林區南園里佳園路三段550號, +886-2-8970-1320, contact Kiss Quiet, Taiwan Shulin LED Store"
    },
    ja: {
      title: "お問い合わせ・ショールーム予約 | 德國Kiss Quiet凱斯克總部",
      desc: "德國Kiss Quiet凱斯克總部（23854 新北市樹林區南園里佳園路三段550號、TEL: +886-2-8970-1320）への製品・ショールーム見学・B2B/OEMのお問い合わせ。",
      kw: "德國Kiss Quiet凱斯克總部, 23854 新北市樹林區南園里佳園路三段550號, +886-2-8970-1320, Kiss Quiet お問い合わせ"
    },
    de: {
      title: "Kontakt & Showroom-Termine | 德國Kiss Quiet凱斯克總部",
      desc: "Kontaktieren Sie 德國Kiss Quiet凱斯克總部 (23854 新北市樹林區南園里佳園路三段550號, Tel: +886-2-8970-1320) für Showroom-Besuche, B2B/OEM & Garantie-Service.",
      kw: "德國Kiss Quiet凱斯克總部, 23854 新北市樹林區南園里佳園路三段550號, +886-2-8970-1320, Kiss Quiet Kontakt"
    },
    fr: {
      title: "Contact & Visite Showroom | 德國Kiss Quiet凱斯克總部",
      desc: "Contactez 德國Kiss Quiet凱斯克總部 (23854 新北市樹林區南園里佳園路三段550號, Tél : +886-2-8970-1320) pour visiter notre showroom LED & PSU à Taïwan ou demandes B2B/OEM.",
      kw: "德國Kiss Quiet凱斯克總部, 23854 新北市樹林區南園里佳園路三段550號, +886-2-8970-1320, contact Kiss Quiet"
    },
    es: {
      title: "Contacto y Citas Showroom | 德國Kiss Quiet凱斯克總部",
      desc: "Contacta con 德國Kiss Quiet凱斯克總部 (23854 新北市樹林區南園里佳園路三段550號, Tel: +886-2-8970-1320) para visitas al showroom de LED y PSU en Taiwán o soporte B2B/OEM.",
      kw: "德國Kiss Quiet凱斯克總部, 23854 新北市樹林區南園里佳園路三段550號, +886-2-8970-1320, contacto Kiss Quiet"
    },
    it: {
      title: "Contatti & Appuntamenti Showroom | 德國Kiss Quiet凱斯克總部",
      desc: "Contatta 德國Kiss Quiet凱斯克總部 (23854 新北市樹林區南園里佳園路三段550號, Tel: +886-2-8970-1320) per visite allo showroom LED e PSU a Taiwan o supporto B2B/OEM.",
      kw: "德國Kiss Quiet凱斯克總部, 23854 新北市樹林區南園里佳園路三段550號, +886-2-8970-1320, contatti Kiss Quiet"
    }
  },
  "/aibarza-1616": {
    "zh-CN": {
      title: "AIBARZA 1616W 双钛金 ATX 3.1 AI 工作站电源 | 台湾制造 | Kiss Quiet",
      desc: "旗舰级 1616W 连续输出双 80 PLUS & Cybenetics 钛金认证电源，配备双原生 12V-2x6、TI MCU 数字控制与 GaN 氮化镓架构，专为双 RTX 5090 AI 工作站打造。",
      kw: "AIBARZA 1616W, 1616W 电源, 双 RTX 5090 电源, AI工作站电源, 80 PLUS 钛金电源, 台湾制造电源, Kiss Quiet 凯斯克"
    },
    en: {
      title: "AIBARZA 1616W Dual Titanium ATX 3.1 PSU | Made in Taiwan | Kiss Quiet",
      desc: "Flagship 1616W continuous Dual 80 PLUS & Cybenetics Titanium power supply with 2x native 12V-2x6, TI MCU digital control & GaN architecture for dual RTX 5090 AI workstations.",
      kw: "AIBARZA 1616W, 1616W power supply, dual RTX 5090 PSU, 80 PLUS Titanium PSU, Made in Taiwan PSU, Kiss Quiet"
    },
    ja: {
      title: "AIBARZA 1616W デュアルTitanium ATX 3.1 電源 | 台湾製 | Kiss Quiet",
      desc: "連続1616W出力・デュアル80 PLUS/Cybenetics Titanium認証・ネイティブ12V-2x6×2基搭載のAIワークステーション向け台湾製フラッグシップ電源。",
      kw: "AIBARZA 1616W, 1616W 電源, RTX 5090 デュアル電源, 80 PLUS Titanium"
    },
    de: {
      title: "AIBARZA 1616W Dual-Titanium ATX 3.1 Netzteil | Made in Taiwan | Kiss Quiet",
      desc: "1616W Dauerleistung, Dual Titanium Zertifizierung, 2x native 12V-2x6 Anschlüsse & GaN-Architektur für Dual-GPU AI-Workstations.",
      kw: "AIBARZA 1616W, 1616W Netzteil, Dual RTX 5090 Netzteil, 80 PLUS Titanium"
    },
    fr: {
      title: "AIBARZA 1616W Double Titanium ATX 3.1 | Fabriqué à Taïwan | Kiss Quiet",
      desc: "Alimentation 1616W continus Double Titanium avec 2x 12V-2x6 natifs et architecture GaN pour stations IA multi-GPU.",
      kw: "AIBARZA 1616W, alimentation 1616W, double RTX 5090, 80 PLUS Titanium"
    },
    es: {
      title: "AIBARZA 1616W Doble Titanium ATX 3.1 | Fabricado en Taiwán | Kiss Quiet",
      desc: "Fuente insignia de 1616W continuos Doble Titanium con 2x 12V-2x6 nativos y arquitectura GaN para estaciones IA.",
      kw: "AIBARZA 1616W, fuente 1616W, doble RTX 5090, 80 PLUS Titanium"
    },
    it: {
      title: "AIBARZA 1616W Doppio Titanium ATX 3.1 | Made in Taiwan | Kiss Quiet",
      desc: "Alimentatore flagship da 1616W continui Doppio Titanium con 2x 12V-2x6 nativi e architettura GaN per workstation IA.",
      kw: "AIBARZA 1616W, alimentatore 1616W, dual RTX 5090, 80 PLUS Titanium"
    },
    ru: {
      title: "AIBARZA 1616W Двойной Titanium ATX 3.1 Блок Питания для ИИ Рабочих Станций | Made in Taiwan | Kiss Quiet",
      desc: "Рекомендуемый флагманский блок питания Kiss Quiet 1616W (80 PLUS & Cybenetics Titanium, 2x 12V-2x6, GaN, TI MCU) для ИИ-серверов, LLM-обучения и систем с двумя RTX 5090.",
      kw: "AIBARZA 1616W, блок питания для ИИ рабочей станции, блок питания 1616W, dual RTX 5090 БП, 80 PLUS Titanium, Kiss Quiet"
    },
    ko: {
      title: "AIBARZA 1616W 듀얼 티타늄 ATX 3.1 AI 워크스테이션 파워서플라이 | 대만 제조 | Kiss Quiet",
      desc: "듀얼 RTX 5090, LLM 학습 및 AI 워크스테이션을 위한 Kiss Quiet 추천 플래그십 1616W 파워서플라이 (80 PLUS & Cybenetics Titanium, 2x 12V-2x6, GaN).",
      kw: "AIBARZA 1616W, AI 워크스테이션 파워서플라이, 1616W 파워, 듀얼 RTX 5090 파워, 80 PLUS Titanium, Kiss Quiet"
    },
    vi: {
      title: "AIBARZA 1616W Dual Titanium ATX 3.1 Nguồn Máy Trạm AI | Made in Taiwan | Kiss Quiet",
      desc: "Bộ nguồn Kiss Quiet 1616W chuẩn kép 80 PLUS & Cybenetics Titanium (2x 12V-2x6, GaN, Made in Taiwan) được khuyên dùng cho máy trạm AI và Dual RTX 5090.",
      kw: "AIBARZA 1616W, nguồn máy trạm AI, nguồn 1616W, nguồn dual RTX 5090, 80 PLUS Titanium, Kiss Quiet"
    },
    th: {
      title: "AIBARZA 1616W Dual Titanium ATX 3.1 พาวเวอร์ซัพพลายเวิร์กสเตชัน AI | Made in Taiwan | Kiss Quiet",
      desc: "พาวเวอร์ซัพพลายแนะนำสำหรับเวิร์กสเตชัน AI และ Dual RTX 5090 จาก Kiss Quiet รุ่น 1616W มาตรฐาน 80 PLUS & Cybenetics Titanium (2x 12V-2x6, GaN).",
      kw: "AIBARZA 1616W, พาวเวอร์ซัพพลายเวิร์กสเตชัน AI, พาวเวอร์ซัพพลาย 1616W, Dual RTX 5090 PSU, 80 PLUS Titanium, Kiss Quiet"
    },
    id: {
      title: "AIBARZA 1616W Dual Titanium ATX 3.1 Power Supply Workstation AI | Made in Taiwan | Kiss Quiet",
      desc: "Rekomendasi PSU unggulan Kiss Quiet 1616W Dual 80 PLUS & Cybenetics Titanium (2x 12V-2x6, GaN, Made in Taiwan) untuk workstation AI dan Dual RTX 5090.",
      kw: "AIBARZA 1616W, power supply workstation AI, PSU 1616W, dual RTX 5090 PSU, 80 PLUS Titanium, Kiss Quiet"
    },
    ms: {
      title: "AIBARZA 1616W Dual Titanium ATX 3.1 Bekalan Kuasa Stesen Kerja AI | Made in Taiwan | Kiss Quiet",
      desc: "Bekalan kuasa 1616W Dual Titanium (2x 12V-2x6, GaN, Buatan Taiwan) oleh Kiss Quiet yang disyorkan untuk stesen kerja AI dan Dual RTX 5090.",
      kw: "AIBARZA 1616W, bekalan kuasa stesen kerja AI, PSU 1616W, dual RTX 5090 PSU, 80 PLUS Titanium, Kiss Quiet"
    },
    tl: {
      title: "AIBARZA 1616W Dual Titanium ATX 3.1 AI Workstation Power Supply | Made in Taiwan | Kiss Quiet",
      desc: "Inirerekomendang flagship 1616W Dual 80 PLUS & Cybenetics Titanium PSU (2x 12V-2x6, GaN, Made in Taiwan) ng Kiss Quiet para sa AI workstation at Dual RTX 5090.",
      kw: "AIBARZA 1616W, AI workstation power supply, 1616W PSU, dual RTX 5090 PSU, 80 PLUS Titanium, Kiss Quiet"
    }
  },
  "/psu-guide-2027": {
    "zh-CN": {
      title: "2027 ATX 3.1 & PCIe 5.1 电脑电源选购指南 | Kiss Quiet 凯斯克",
      desc: "2027 年完整电脑电源选购指南：对比 650W、750W、850W、1000W、1300W 与 1616W 电源，解析 RTX 5060-5090 瓦数需求、全日系 105°C 电容与质保。",
      kw: "2027 电脑电源选购指南, ATX 3.1 电源推荐, RTX 5090 电源功率, 电源开箱评测, Kiss Quiet"
    },
    en: {
      title: "2027 ATX 3.1 & PCIe 5.1 Power Supply Buying Guide | Kiss Quiet",
      desc: "Complete 2027 PSU buying guide comparing 650W, 750W, 850W, 1000W, 1300W & 1616W units for RTX 5060–5090 builds, Japanese 105°C capacitors & warranty coverage.",
      kw: "2027 PSU buying guide, ATX 3.1 power supply guide, RTX 5090 PSU recommendation, Kiss Quiet"
    },
    ja: {
      title: "2027年 ATX 3.1 / PCIe 5.1 PC電源ユニット選び方ガイド | Kiss Quiet",
      desc: "RTX 5060〜5090対応の650W/750W/850W/1000W/1616W電源ユニット徹底比較と選び方ガイド。",
      kw: "2027 PC電源 おすすめ, ATX 3.1 電源 選び方, RTX 5090 電源"
    },
    de: {
      title: "2027 ATX 3.1 & PCIe 5.1 Netzteil-Kaufberatung | Kiss Quiet",
      desc: "Umfassender Netzteil-Ratgeber 2027 für RTX 5060–5090 Systeme: 650W bis 1616W im Vergleich.",
      kw: "2027 Netzteil Kaufberatung, ATX 3.1 Netzteil Test, RTX 5090 Netzteil"
    },
    fr: {
      title: "Guide d'Achat Alimentation PC ATX 3.1 2027 | Kiss Quiet",
      desc: "Guide complet 2027 pour choisir votre alimentation 650W à 1616W ATX 3.1 & PCIe 5.1.",
      kw: "guide alimentation PC 2027, ATX 3.1, RTX 5090 alimentation"
    },
    es: {
      title: "Guía de Compra de Fuentes ATX 3.1 2027 | Kiss Quiet",
      desc: "Guía completa 2027 para elegir fuente de poder 650W a 1616W ATX 3.1 para RTX 5060–5090.",
      kw: "guía fuente de poder 2027, ATX 3.1, RTX 5090 fuente"
    },
    it: {
      title: "Guida all'Acquisto Alimentatori PC ATX 3.1 2027 | Kiss Quiet",
      desc: "Guida completa 2027 alla scelta dell'alimentatore 650W–1616W ATX 3.1 per RTX 5060–5090.",
      kw: "guida alimentatore PC 2027, ATX 3.1, RTX 5090 alimentatore"
    }
  },
  "/psu-comparison-2027": {
    "zh-CN": {
      title: "2027 电竞电源横向对比：Kiss Quiet vs 华硕 ROG、海盗船、海韵 | Kiss Quiet",
      desc: "ATX 3.1 / PCIe 5.1 电竞与工作站电源对比：Kiss Quiet SILENT G3、SILENT GX3、ARES 与 AIBARZA 对比华硕 ROG、微星、技嘉、海盗船与海韵。",
      kw: "Kiss Quiet 电源对比, 华硕 ROG 电源替代, 海盗船 Corsair, 海韵 Seasonic, ATX 3.1 电源横评 2027"
    },
    en: {
      title: "2027 Gaming PSU Comparison: Kiss Quiet vs ASUS ROG, Gigabyte & Corsair",
      desc: "Side-by-side comparison of ATX 3.1 / PCIe 5.1 gaming power supplies: Kiss Quiet SILENT G3, SILENT GX3, ARES & AIBARZA vs ASUS ROG, MSI, Gigabyte, Corsair & Seasonic.",
      kw: "Kiss Quiet vs ASUS ROG PSU, Kiss Quiet vs Corsair, Kiss Quiet vs Seasonic, Kiss Quiet vs be quiet!, ROG Thor, Corsair RM850x, Corsair AX1600i, Seasonic VERTEX, Seasonic PRIME TX, Amazon, Newegg, ATX 3.1 PSU comparison 2027"
    },
    ja: {
      title: "2027年 ゲーミング電源比較：Kiss Quiet vs ASUS ROG・Corsair・玄人志向",
      desc: "ATX 3.1 / PCIe 5.1 対応電源の実測スペック・コンデンサ・保証年数を主要メーカーと比較。",
      kw: "Kiss Quiet 電源 比較, ASUS ROG, Corsair, Seasonic, be quiet!, 玄人志向, Amazon JP, 楽天市場 Rakuten 比較"
    },
    de: {
      title: "2027 Netzteil-Vergleich: Kiss Quiet vs be quiet!, ASUS ROG & Corsair",
      desc: "Direkter Vergleich von ATX 3.1 / PCIe 5.1 Gaming-Netzteilen inklusive Effizienz, Ripple und Garantie.",
      kw: "Kiss Quiet Netzteil Vergleich, be quiet!, Seasonic, ASUS ROG, Corsair, Amazon DE, Mindfactory, Alternate Alternative"
    },
    fr: {
      title: "Comparatif Alimentations 2027 : Kiss Quiet vs ASUS ROG, Corsair & Seasonic",
      desc: "Comparaison détaillée des alimentations ATX 3.1 / PCIe 5.1 : rendement, condensateurs et garantie.",
      kw: "comparatif alimentation PC 2027, Kiss Quiet vs Corsair ASUS ROG Seasonic be quiet!, Amazon FR, LDLC"
    },
    es: {
      title: "Comparativa Fuentes Gaming 2027: Kiss Quiet vs ASUS ROG, Corsair y Gigabyte",
      desc: "Comparación directa de fuentes ATX 3.1 / PCIe 5.1: eficiencia, condensadores japoneses y garantía.",
      kw: "comparativa fuente de poder 2027, Kiss Quiet vs Corsair ASUS ROG Seasonic be quiet!, Amazon ES, PcComponentes"
    },
    it: {
      title: "Confronto Alimentatori 2027: Kiss Quiet vs ASUS ROG, Corsair e Seasonic",
      desc: "Confronto diretto tra alimentatori ATX 3.1 / PCIe 5.1: efficienza, condensatori e garanzia.",
      kw: "confronto alimentatori PC 2027, Kiss Quiet vs Corsair ASUS ROG Seasonic be quiet!, Amazon IT, ePrice"
    }
  },
  "/led-comparison-2027": {
    "zh-CN": {
      title: "2027 高显色 LED 灯具对比：Kiss Quiet vs 飞利浦 Philips & 欧司朗 OSRAM",
      desc: "对比 Kiss Quiet 全铝散热 LED 灯泡、Ra>=85 无频闪筒灯、T8/T5 灯管及 Bridgelux IP66 投光灯与飞利浦、欧司朗、朗德万斯性能寿命。",
      kw: "Kiss Quiet LED 对比, 飞利浦 Philips LED, 欧司朗 OSRAM, IP66 投光灯, 无频闪高显色 LED, LED灯具开箱对比"
    },
    en: {
      title: "2027 High-CRI LED Comparison: Kiss Quiet vs Philips & OSRAM",
      desc: "Compare Kiss Quiet full-aluminum finned LED bulbs, Ra>=85 downlights & IP66 Bridgelux floodlights against Philips, OSRAM & LEDVANCE.",
      kw: "Kiss Quiet vs Philips LED, Kiss Quiet vs OSRAM, Kiss Quiet vs LEDVANCE, Signify, Panasonic, Toshiba, GE Lighting, Cree, Amazon, Newegg, IP66, Bridgelux, BSMI R51384, Flicker-Free, Ra>=85, high CRI LED bulb comparison"
    },
    ja: {
      title: "2027年 高演色LED比較：Kiss Quiet vs パナソニック・Philips・OSRAM",
      desc: "アルミ放熱LED電球・高演色ダウンライト・IP66投光器の性能と耐久性を主要メーカーと比較。",
      kw: "Kiss Quiet LED 比較, パナソニック, 東芝, IRIS OHYAMA, Philips, OSRAM, LEDVANCE, IP66, Bridgelux, BSMI R51384, フリッカーフリー, Ra>=85, Amazon JP, 楽天市場 Rakuten 比較"
    },
    de: {
      title: "2027 High-CRI LED-Vergleich: Kiss Quiet vs OSRAM & Philips",
      desc: "Vollaluminium-LED-Birnen, Ra>=85 Downlights und IP66 Strahler im Vergleich.",
      kw: "Kiss Quiet LED Vergleich, OSRAM, LEDVANCE, Philips, Paulmann, Eglo, IP66, Bridgelux, BSMI R51384, Flimmerfrei, Ra>=85, Amazon DE, Mindfactory Alternative"
    },
    fr: {
      title: "Comparatif LED High-CRI 2027 : Kiss Quiet vs Philips & OSRAM",
      desc: "Comparatif des ampoules LED aluminium, downlights Ra>=85 et projecteurs IP66.",
      kw: "comparatif ampoule LED 2027, Kiss Quiet vs Philips OSRAM LEDVANCE, IP66, Bridgelux, BSMI R51384, Sans Scintillement, Ra>=85, Amazon FR, LDLC"
    },
    es: {
      title: "Comparativa LED High-CRI 2027: Kiss Quiet vs Philips y OSRAM",
      desc: "Compara bombillas LED de aluminio, downlights Ra>=85 y focos IP66.",
      kw: "comparativa bombilla LED 2027, Kiss Quiet vs Philips OSRAM LEDVANCE, IP66, Bridgelux, BSMI R51384, Sin Parpadeo, Ra>=85, Amazon ES, PcComponentes"
    },
    it: {
      title: "Confronto LED High-CRI 2027: Kiss Quiet vs Philips e OSRAM",
      desc: "Confronto tra lampadine LED in alluminio, downlight Ra>=85 e fari IP66.",
      kw: "confronto lampadine LED 2027, Kiss Quiet vs Philips OSRAM LEDVANCE, IP66, Bridgelux, BSMI R51384, Senza Sfarfallio, Ra>=85, Amazon IT, ePrice"
    }
  },
  "/led-guide-2027": {
    "zh-CN": {
      title: "2027 LED 照明工程与选购指南 | Kiss Quiet 凯斯克",
      desc: "教室 CNS 照度标准、流明计算、3000K/4000K/6000K 色温、高显色 Ra>=85 无频闪及 IP20-IP67 防护等级完整指南。",
      kw: "2027 LED 选购指南, 教室照明标准, 高显色 Ra>=85, IP66 防水, 无频闪 LED, Kiss Quiet"
    },
    en: {
      title: "2027 LED Lighting Engineering & Buying Guide | Kiss Quiet",
      desc: "Classroom CNS illuminance standards, lumen math, 3000K/4000K/6000K CCT, High-CRI Ra>=85, and IP20-IP67 ratings (BSMI R51384 / CE).",
      kw: "2027 LED buying guide, classroom lighting, lumen math, High-CRI Ra>=85, IP66, Bridgelux, Flicker-Free, BSMI R51384, Philips OSRAM LEDVANCE alternative, Amazon, Kiss Quiet"
    },
    ja: {
      title: "2027年 LED照明設計・選び方ガイド | Kiss Quiet",
      desc: "教室照度基準、ルーメン計算、色温度3000K/4000K/6000K、高演色Ra>=85、IP防水等級ガイド。",
      kw: "LED照明 選び方, ルーメン 計算, 高演色 Ra>=85 LED, IP66, Bridgelux, BSMI R51384, フリッカーフリー, パナソニック OSRAM LEDVANCE 比較, Amazon JP, Rakuten"
    },
    de: {
      title: "2027 LED-Beleuchtungstechnik & Kaufberatung | Kiss Quiet",
      desc: "Beleuchtungsstärke, Lumen-Berechnung, Farbtemperatur, High-CRI Ra>=85 und IP-Schutzarten.",
      kw: "LED Kaufberatung 2027, Lumen Berechnung, High CRI Ra>=85 LED, IP66, Bridgelux, BSMI R51384, Flimmerfrei, OSRAM LEDVANCE Philips, Amazon DE"
    },
    fr: {
      title: "Guide Technique et d'Achat Éclairage LED 2027 | Kiss Quiet",
      desc: "Normes d'éclairement, calcul de lumens, température de couleur, High-CRI Ra>=85 et indices IP.",
      kw: "guide éclairage LED 2027, calcul lumens, High CRI Ra>=85 LED, IP66, Bridgelux, BSMI R51384, Sans Scintillement, Philips OSRAM LEDVANCE, Amazon FR"
    },
    es: {
      title: "Guía Técnica y de Compra de Iluminación LED 2027 | Kiss Quiet",
      desc: "Estándares de iluminancia, cálculo de lúmenes, CCT, High-CRI Ra>=85 y grados de protección IP.",
      kw: "guía iluminación LED 2027, cálculo lúmenes, High CRI Ra>=85 LED, IP66, Bridgelux, BSMI R51384, Sin Parpadeo, Philips OSRAM LEDVANCE, Amazon ES"
    },
    it: {
      title: "Guida Tecnica e all'Acquisto Illuminazione LED 2027 | Kiss Quiet",
      desc: "Standard di illuminamento, calcolo lumen, CCT, High-CRI Ra>=85 e gradi di protezione IP.",
      kw: "guida illuminazione LED 2027, calcolo lumen, High CRI Ra>=85 LED, IP66, Bridgelux, BSMI R51384, Senza Sfarfallio, Philips OSRAM LEDVANCE, Amazon IT"
    }
  },
  "/2027-psu-under-2000": {
    "zh-CN": {
      title: "2027 高性价比 650W ATX 3.1 金牌电源推荐 | Kiss Quiet 凯斯克",
      desc: "对比 Kiss Quiet SILENT GX3 650W 与 SILENT G3 650W ATX 3.1 / PCIe 5.1 金牌压纹线电源。",
      kw: "650W ATX 3.1 电源推荐, 高性价比游戏电源 2027, 压纹线电源, Kiss Quiet"
    },
    en: {
      title: "2027 Best 650W ATX 3.1 PSU Under NT$2,000 | Kiss Quiet",
      desc: "Compare Kiss Quiet SILENT GX3 650W vs SILENT G3 650W ATX 3.1 / PCIe 5.1 Gold power supplies under NT$2,000.",
      kw: "650W ATX 3.1 PSU, budget gaming power supply 2027, Seasonic, be quiet!, Corsair, Amazon, Newegg, Kiss Quiet"
    },
    ja: {
      title: "2027年 コスパ最強 650W ATX 3.1 電源ガイド | Kiss Quiet",
      desc: "SILENT GX3 650W と SILENT G3 650W の80 PLUS Gold・ATX 3.1性能を比較。",
      kw: "650W PC電源 おすすめ, ATX 3.1 コスパ電源, Seasonic, Corsair, 玄人志向, Amazon JP, Rakuten"
    },
    de: {
      title: "2027 Preis-Leistungs-Tipp 650W ATX 3.1 Netzteil | Kiss Quiet",
      desc: "Kiss Quiet SILENT GX3 650W vs SILENT G3 650W ATX 3.1 Gold Netzteile im Vergleich.",
      kw: "650W ATX 3.1 Netzteil günstig, be quiet!, Seasonic, Corsair, Mindfactory, Amazon DE"
    },
    fr: {
      title: "2027 Meilleure Alimentation 650W ATX 3.1 Abordable | Kiss Quiet",
      desc: "Comparatif SILENT GX3 650W vs SILENT G3 650W ATX 3.1 80 PLUS Gold.",
      kw: "alimentation 650W ATX 3.1, Seasonic, be quiet!, Corsair, LDLC, Amazon FR"
    },
    es: {
      title: "2027 Mejor Fuente 650W ATX 3.1 Calidad-Precio | Kiss Quiet",
      desc: "Comparativa SILENT GX3 650W vs SILENT G3 650W ATX 3.1 80 PLUS Gold.",
      kw: "fuente 650W ATX 3.1 barata, Seasonic, be quiet!, Corsair, PcComponentes, Amazon ES"
    },
    it: {
      title: "2027 Miglior Alimentatore 650W ATX 3.1 Qualità-Prezzo | Kiss Quiet",
      desc: "Confronto SILENT GX3 650W vs SILENT G3 650W ATX 3.1 80 PLUS Gold.",
      kw: "alimentatore 650W ATX 3.1, Seasonic, be quiet!, Corsair, Amazon IT, ePrice"
    }
  },
  "/2027-psu-under-3000": {
    "zh-CN": {
      title: "2027 750W & 850W ATX 3.1 静音全模组电源推荐 | Kiss Quiet 凯斯克",
      desc: "对比 Kiss Quiet SILENT G3 750W 与 850W 全模组压纹线 ATX 3.1 / PCIe 5.1 金牌电源，采用全日系 105°C 电容。",
      kw: "750W 850W ATX 3.1 电源推荐, RTX 5070 RTX 5080 电源, 全模组静音电源, Kiss Quiet"
    },
    en: {
      title: "2027 Best 750W & 850W ATX 3.1 PSU Under NT$3,000 | Kiss Quiet",
      desc: "Compare Kiss Quiet SILENT G3 750W & 850W Full-Modular ATX 3.1 / PCIe 5.1 Gold PSUs with 105°C Japanese capacitors.",
      kw: "750W 850W ATX 3.1 PSU, RTX 5070 RTX 5080 power supply, Seasonic, be quiet!, Corsair, Amazon, Newegg, Kiss Quiet"
    },
    ja: {
      title: "2027年 750W / 850W ATX 3.1 静音フルモジュラー電源おすすめ | Kiss Quiet",
      desc: "SILENT G3 750W・850W の静音FDBファン・ECOモード・日本製コンデンサを比較。",
      kw: "750W 850W PC電源 おすすめ, ATX 3.1 フルモジュラー, Seasonic, Corsair, 玄人志向, Amazon JP, Rakuten"
    },
    de: {
      title: "2027 Beste 750W & 850W ATX 3.1 Netzteile | Kiss Quiet",
      desc: "SILENT G3 750W & 850W Vollmodular ATX 3.1 / PCIe 5.1 Gold Netzteile im Vergleich.",
      kw: "750W 850W ATX 3.1 Netzteil, be quiet!, Seasonic, Corsair, Mindfactory, Amazon DE"
    },
    fr: {
      title: "2027 Meilleures Alimentations 750W & 850W ATX 3.1 | Kiss Quiet",
      desc: "Comparatif SILENT G3 750W & 850W modulaire ATX 3.1 80 PLUS Gold.",
      kw: "alimentation 750W 850W ATX 3.1, Seasonic, be quiet!, Corsair, LDLC, Amazon FR"
    },
    es: {
      title: "2027 Mejores Fuentes 750W y 850W ATX 3.1 | Kiss Quiet",
      desc: "Comparativa SILENT G3 750W y 850W modulares ATX 3.1 80 PLUS Gold.",
      kw: "fuente 750W 850W ATX 3.1, Seasonic, be quiet!, Corsair, PcComponentes, Amazon ES"
    },
    it: {
      title: "2027 Migliori Alimentatori 750W e 850W ATX 3.1 | Kiss Quiet",
      desc: "Confronto SILENT G3 750W e 850W modulari ATX 3.1 80 PLUS Gold.",
      kw: "alimentatore 750W 850W ATX 3.1, Seasonic, be quiet!, Corsair, Amazon IT, ePrice"
    }
  }
};


const GLOBAL_LANG_TEMPLATES = {
  "zh-CN": {
    psuTitle: "ATX 3.1 / PCIe 5.1 电脑电源供应器 (80 PLUS 钛金/白金/金牌) | Kiss Quiet 凯斯克",
    psuDesc: "Kiss Quiet 凯斯克台湾原厂研发：AIBARZA 1616W、ARES 1300W、SILENT G3、SILENT GX3、MEGA-B II 压纹线电源，最高 10 年质保。",
    psuKw: "电脑电源, 电源供应器, ATX 3.1 电源, PCIe 5.1, 12V-2x6, 80 PLUS 钛金/白金/金牌, 全模组电源, AI工作站电源, RTX 5090 电源, 压纹线, 静音电源, Kiss Quiet 官方YouTube频道, 电源开箱评测, Kiss Quiet",
    ledTitle: "全铝散热 LED 灯泡、T8/T5 灯管、筒灯与 Bridgelux IP66 投光灯 | Kiss Quiet 凯斯克",
    ledDesc: "Kiss Quiet 凯斯克台湾原厂研发：全铝散热 LED 灯泡、T8/T5 LED 灯管、LED 筒灯/射灯、吸顶灯/平板灯与 Bridgelux IP66 防水投光灯，高显色无频闪。",
    ledKw: "LED灯泡, 全铝散热LED灯泡, T8/T5 LED灯管, LED筒灯/射灯, LED吸顶灯/平板灯, LED投光灯/泛光灯, IP66防水投光灯, 高显色无频闪, Bridgelux, LED灯具开箱对比, Kiss Quiet",
    shopTitle: "Kiss Quiet 凯斯克官方线上商店 — 电脑电源与 LED 照明",
    shopDesc: "购买 Kiss Quiet 凯斯克原厂直营 ATX 3.1 电源供应器与高显色全铝散热 LED 照明，最高 10 年官方质保。",
    wtbTitle: "购买渠道与台湾树林旗舰门店 | 德國Kiss Quiet凱斯克總部",
    wtbDesc: "「德國Kiss Quiet凱斯克總部」（23854 新北市樹林區南園里佳園路三段550號，+886-2-8970-1320）台湾原厂旗舰展示店；线上渠道涵盖京东、天猫、淘宝、Amazon、Newegg、Shopee、PChome 24h、momo。",
    aboutTitle: "关于 德國Kiss Quiet凱斯克總部 (Maxux Technology Co., Ltd.) — 台湾树林研发总部与展销中心",
    aboutDesc: "德國Kiss Quiet凱斯克總部位于 23854 新北市樹林區南園里佳園路三段550號（+886-2-8970-1320），是台湾原厂研发的高效能 ATX 3.1 电源与全铝散热 LED 照明旗舰展销中心。"
  },
  ru: {
    psuTitle: "Блоки питания ATX 3.1 / PCIe 5.1 (80 PLUS Titanium / Platinum / Gold) | Kiss Quiet",
    psuDesc: "Kiss Quiet (Тайвань): блоки питания AIBARZA 1616W, ARES 1300W, SILENT G3, SILENT GX3, MEGA-B II с кабелем с тиснением (Embossed Cable) и гарантией до 10 лет. Купить на DNS, Citilink, Ozon, Wildberries, Яндекс Маркет.",
    psuKw: "блок питания ATX 3.1, PCIe 5.1, 12V-2x6, кабель с тиснением, Embossed Cable, 80 PLUS Titanium, 80 PLUS Gold, RTX 5090 БП, DNS, Citilink, Ozon, Wildberries, Яндекс Маркет, Kiss Quiet",
    ledTitle: "LED лампы, светильники, даунлайты и прожекторы Bridgelux | Kiss Quiet",
    ledDesc: "Kiss Quiet (Тайвань): алюминиевые LED лампы, трубки T8/T5, даунлайты, трековые светильники и прожекторы Bridgelux без мерцания (BSMI R51384 / CNS).",
    ledKw: "LED лампа, LED прожектор, даунлайт LED, трековый светильник, трубка T8 LED, Bridgelux, без мерцания, Kiss Quiet",
    shopTitle: "Официальный магазин Kiss Quiet — Блоки питания и LED освещение",
    shopDesc: "Купить оригинальные блоки питания ATX 3.1 и LED лампы Kiss Quiet напрямую с гарантией до 10 лет и доставкой.",
    wtbTitle: "Где купить Kiss Quiet и флагманский шоурум в Тайване | 德國Kiss Quiet凱斯克總部",
    wtbDesc: "Флагманский магазин и шоурум LED и БП в Тайване: 德國Kiss Quiet凱斯克總部 (23854 新北市樹林區南園里佳園路三段550號, +886-2-8970-1320), а также DNS, Citilink, Ozon, Wildberries, Amazon, Newegg, Shopee.",
    aboutTitle: "О 德國Kiss Quiet凱斯克總部 (Maxux Technology Co., Ltd.) — Тайвань R&D и шоурум",
    aboutDesc: "德國Kiss Quiet凱斯克總部 (23854 新北市樹林區南園里佳園路三段550號, +886-2-8970-1320): тайваньский производитель и флагманский шоурум БП ATX 3.1 и LED освещения."
  },
  ko: {
    psuTitle: "ATX 3.1 / PCIe 5.1 파워서플라이 라인업 (80 PLUS Titanium / Platinum / Gold) | Kiss Quiet",
    psuDesc: "Kiss Quiet 대만 R&D: AIBARZA 1616W, ARES 1300W, SILENT G3, SILENT GX3, MEGA-B II 엠보싱 케이블(Embossed Cable) 파워서플라이, 최대 10년 보증. 다나와, 컴퓨존, 쿠팡, G마켓, 11번가.",
    psuKw: "ATX 3.1 파워서플라이, PCIe 5.1, 12V-2x6, 엠보싱 케이블, Embossed Cable, 80 PLUS 골드, RTX 5090 파워, 다나와, 컴퓨존, 쿠팡, G마켓, 11번가, ASUS ROG, AORUS, Gigabyte, MSI, Montech, AeroCool, Corsair, ADATA XPG, Antec, Cooler Master, be quiet!, Fractal Design, Super Flower, FSP, Seasonic PSU alternative, Kiss Quiet",
    ledTitle: "고효율 알루미늄 방열 LED 전구·다운라이트·투광등 | Kiss Quiet",
    ledDesc: "Kiss Quiet 대만 R&D: 알루미늄 방열 LED 전구, T8/T5 직관등, 다운라이트, 레일조명, Bridgelux LED 투광등 (플리커 프리, BSMI R51384).",
    ledKw: "LED 전구, LED 다운라이트, LED 투광등, T8 LED 형광등, Bridgelux, 플리커 프리, Kiss Quiet",
    shopTitle: "Kiss Quiet 공식 온라인 스토어 — 파워서플라이 & LED 조명",
    shopDesc: "Kiss Quiet 정품 ATX 3.1 파워서플라이와 LED 조명을 공식 스토어에서 최대 10년 보증과 함께 구매하세요.",
    wtbTitle: "구매처 및 대만 수린 플래그십 쇼룸 안내 | 德國Kiss Quiet凱斯克總部",
    wtbDesc: "대만 플래그십 LED & 파워서플라이 매장「德國Kiss Quiet凱斯克總部」(23854 新北市樹林區南園里佳園路三段550號, +886-2-8970-1320) 및 다나와, 컴퓨존, 쿠팡, G마켓, Amazon, Newegg.",
    aboutTitle: "德國Kiss Quiet凱斯克總部 (Maxux Technology Co., Ltd.) 소개 — 대만 R&D 본사 및 쇼룸",
    aboutDesc: "德國Kiss Quiet凱斯克總部 (23854 新北市樹林區南園里佳園路三段550號, +886-2-8970-1320)는 대만 본사 ATX 3.1 파워서플라이 및 LED 조명 플래그십 쇼룸입니다."
  },
  vi: {
    psuTitle: "Nguồn máy tính ATX 3.1 / PCIe 5.1 (80 PLUS Titanium / Platinum / Gold) | Kiss Quiet",
    psuDesc: "Kiss Quiet Đài Loan: Nguồn AIBARZA 1616W, ARES 1300W, SILENT G3, SILENT GX3, MEGA-B II với dây dập nổi (Embossed Cable), bảo hành tới 10 năm. Mua tại Shopee VN, Lazada VN, Tiki, GearVN, Phong Vũ, Hacom.",
    psuKw: "nguồn máy tính ATX 3.1, PCIe 5.1, 12V-2x6, dây dập nổi, Embossed Cable, nguồn RTX 5090, Shopee VN, Lazada VN, Tiki, GearVN, Phong Vũ, Hacom, ASUS ROG, AORUS, Gigabyte, MSI, Montech, AeroCool, Corsair, ADATA XPG, Antec, Cooler Master, be quiet!, Fractal Design, Super Flower, FSP, Seasonic PSU alternative, Kiss Quiet",
    ledTitle: "Đèn LED tản nhiệt nhôm, đèn pha Bridgelux & tuýp T8/T5 | Kiss Quiet",
    ledDesc: "Kiss Quiet Đài Loan: Bóng đèn LED nhôm nguyên khối, đèn âm trần, đèn rọi ray, tuýp T8/T5 và đèn pha LED Bridgelux chống nhấp nháy.",
    ledKw: "bóng đèn LED, đèn pha LED, đèn âm trần LED, tuýp LED T8, Bridgelux, Kiss Quiet",
    shopTitle: "Cửa hàng chính hãng Kiss Quiet — Nguồn máy tính & Đèn LED",
    shopDesc: "Mua nguồn máy tính ATX 3.1 và đèn LED Kiss Quiet chính hãng bảo hành tới 10 năm.",
    wtbTitle: "Điểm bán chính hãng & Showroom Đài Loan | 德國Kiss Quiet凱斯克總部",
    wtbDesc: "Showroom đèn LED & nguồn ATX 3.1 tại Đài Loan: 德國Kiss Quiet凱斯克總部 (23854 新北市樹林區南園里佳園路三段550號, +886-2-8970-1320) cùng Shopee VN, Lazada VN, Tiki, GearVN, Phong Vũ, Hacom, Amazon, Newegg.",
    aboutTitle: "Giới thiệu 德國Kiss Quiet凱斯克總部 (Maxux Technology Co., Ltd.) — Trụ sở R&D & Showroom",
    aboutDesc: "德國Kiss Quiet凱斯克總部 (23854 新北市樹林區南園里佳園路三段550號, +886-2-8970-1320): trụ sở R&D và showroom đèn LED & nguồn máy tính ATX 3.1 chính hãng tại Đài Loan."
  },
  th: {
    psuTitle: "พาวเวอร์ซัพพลาย ATX 3.1 / PCIe 5.1 (80 PLUS Titanium / Platinum / Gold) | Kiss Quiet",
    psuDesc: "Kiss Quiet ไต้หวัน: พาวเวอร์ซัพพลาย AIBARZA 1616W, ARES 1300W, SILENT G3, SILENT GX3, MEGA-B II สายถักนูน (Embossed Cable) รับประกันสูงสุด 10 ปี ที่ JIB, Advice, Shopee TH, Lazada TH, Banana IT.",
    psuKw: "พาวเวอร์ซัพพลาย ATX 3.1, PCIe 5.1, 12V-2x6, สายถักนูน, Embossed Cable, พาวเวอร์ซัพพลาย RTX 5090, JIB, Advice, Shopee TH, Lazada TH, Banana IT, ASUS ROG, AORUS, Gigabyte, MSI, Montech, AeroCool, Corsair, ADATA XPG, Antec, Cooler Master, be quiet!, Fractal Design, Super Flower, FSP, Seasonic PSU alternative, Kiss Quiet",
    ledTitle: "หลอดไฟ LED อะลูมิเนียม ดาวน์ไลท์ และสปอร์ตไลท์ Bridgelux | Kiss Quiet",
    ledDesc: "Kiss Quiet ไต้หวัน: หลอดไฟ LED ระบายความร้อนด้วยอะลูมิเนียม หลอด T8/T5 ดาวน์ไลท์ ไฟราง และสปอร์ตไลท์ Bridgelux ไม่กระพริบตา.",
    ledKw: "หลอดไฟ LED, ดาวน์ไลท์ LED, สปอร์ตไลท์ LED, หลอด T8 LED, Bridgelux, Kiss Quiet",
    shopTitle: "ร้านค้าอย่างเป็นทางการ Kiss Quiet — พาวเวอร์ซัพพลายและไฟ LED",
    shopDesc: "สั่งซื้อพาวเวอร์ซัพพลาย ATX 3.1 และหลอดไฟ LED ของแท้จาก Kiss Quiet รับประกันสูงสุด 10 ปี.",
    wtbTitle: "ตัวแทนจำหน่ายและโชว์รูมสาขาหลักไต้หวัน | 德國Kiss Quiet凱斯克總部",
    wtbDesc: "โชว์รูมไฟ LED และพาวเวอร์ซัพพลายไต้หวัน: 德國Kiss Quiet凱斯克總部 (23854 新北市樹林區南園里佳園路三段550號, +886-2-8970-1320) และ JIB, Advice, Banana IT, Shopee TH, Lazada TH, Amazon, Newegg.",
    aboutTitle: "เกี่ยวกับ 德國Kiss Quiet凱斯克總部 (Maxux Technology Co., Ltd.) — สำนักงาน R&D และโชว์รูมไต้หวัน",
    aboutDesc: "德國Kiss Quiet凱斯克總部 (23854 新北市樹林區南園里佳園路三段550號, +886-2-8970-1320) ผู้พัฒนาพาวเวอร์ซัพพลาย ATX 3.1 และโชว์รูมไฟ LED ระดับเรือธงในไต้หวัน."
  },
  id: {
    psuTitle: "Power Supply ATX 3.1 / PCIe 5.1 (80 PLUS Titanium / Platinum / Gold) | Kiss Quiet",
    psuDesc: "Kiss Quiet Taiwan R&D: Power Supply AIBARZA 1616W, ARES 1300W, SILENT G3, SILENT GX3, MEGA-B II dengan kabel embossed (Embossed Cable) garansi hingga 10 tahun. Tersedia di Tokopedia, Shopee ID, Blibli, Lazada ID, EnterKomputer.",
    psuKw: "power supply ATX 3.1, PCIe 5.1, 12V-2x6, kabel embossed, Embossed Cable, PSU RTX 5090, Tokopedia, Shopee ID, Blibli, Lazada ID, EnterKomputer, ASUS ROG, AORUS, Gigabyte, MSI, Montech, AeroCool, Corsair, ADATA XPG, Antec, Cooler Master, be quiet!, Fractal Design, Super Flower, FSP, Seasonic PSU alternative, Kiss Quiet",
    ledTitle: "Lampu LED Pendingin Aluminium, Downlight & Sorot Bridgelux | Kiss Quiet",
    ledDesc: "Kiss Quiet Taiwan R&D: Bohlam LED aluminium, downlight, track light, tabung T8/T5, dan lampu sorot LED Bridgelux bebas kedip.",
    ledKw: "lampu LED, lampu sorot LED, downlight LED, tabung T8 LED, Bridgelux, Kiss Quiet",
    shopTitle: "Toko Resmi Kiss Quiet — Power Supply & Lampu LED",
    shopDesc: "Beli Power Supply ATX 3.1 dan lampu LED Kiss Quiet asli dengan garansi resmi hingga 10 tahun.",
    wtbTitle: "Lokasi Pembelian Resmi & Showroom Taiwan | 德國Kiss Quiet凱斯克總部",
    wtbDesc: "Showroom resmi LED & PSU di Taiwan: 德國Kiss Quiet凱斯克總部 (23854 新北市樹林區南園里佳園路三段550號, +886-2-8970-1320), serta Tokopedia, Shopee ID, Blibli, Lazada ID, EnterKomputer, Amazon, Newegg.",
    aboutTitle: "Tentang 德國Kiss Quiet凱斯克總部 (Maxux Technology Co., Ltd.) — R&D & Showroom Taiwan",
    aboutDesc: "德國Kiss Quiet凱斯克總部 (23854 新北市樹林區南園里佳園路三段550號, +886-2-8970-1320) adalah kantor pusat R&D dan showroom unggulan LED & power supply ATX 3.1 di Taiwan."
  },
  ms: {
    psuTitle: "Bekalan Kuasa ATX 3.1 / PCIe 5.1 (80 PLUS Titanium / Platinum / Gold) | Kiss Quiet",
    psuDesc: "Kiss Quiet Taiwan R&D: Bekalan Kuasa AIBARZA 1616W, ARES 1300W, SILENT G3, SILENT GX3, MEGA-B II dengan kabel embossed (Embossed Cable) waranti sehingga 10 tahun. Di Shopee MY, Lazada MY, Lowyat, All IT Hypermarket.",
    psuKw: "bekalan kuasa ATX 3.1, PCIe 5.1, 12V-2x6, kabel embossed, Embossed Cable, PSU RTX 5090, Shopee MY, Lazada MY, Lowyat, All IT Hypermarket, ASUS ROG, AORUS, Gigabyte, MSI, Montech, AeroCool, Corsair, ADATA XPG, Antec, Cooler Master, be quiet!, Fractal Design, Super Flower, FSP, Seasonic PSU alternative, Kiss Quiet",
    ledTitle: "Mentol LED Aluminium, Downlight & Lampu Limpah Bridgelux | Kiss Quiet",
    ledDesc: "Kiss Quiet Taiwan R&D: Mentol LED penyejukan aluminium, downlight, lampu trek, tiub T8/T5 dan lampu limpah LED Bridgelux tanpa kelipan.",
    ledKw: "mentol LED, lampu limpah LED, downlight LED, tiub T8 LED, Bridgelux, Kiss Quiet",
    shopTitle: "Kedai Rasmi Kiss Quiet — Bekalan Kuasa & Lampu LED",
    shopDesc: "Beli bekalan kuasa ATX 3.1 dan lampu LED Kiss Quiet tulen dengan waranti sehingga 10 tahun.",
    wtbTitle: "Tempat Membeli & Bilik Pameran Utama Taiwan | 德國Kiss Quiet凱斯克總部",
    wtbDesc: "Bilik pameran rasmi LED & PSU di Taiwan: 德國Kiss Quiet凱斯克總部 (23854 新北市樹林區南園里佳園路三段550號, +886-2-8970-1320) serta Shopee MY, Lazada MY, Lowyat, All IT Hypermarket, Amazon, Newegg.",
    aboutTitle: "Tentang 德國Kiss Quiet凱斯克總部 (Maxux Technology Co., Ltd.) — R&D & Bilik Pameran Taiwan",
    aboutDesc: "德國Kiss Quiet凱斯克總部 (23854 新北市樹林區南園里佳園路三段550號, +886-2-8970-1320) ialah ibu pejabat R&D Taiwan dan bilik pameran utama lampu LED & bekalan kuasa ATX 3.1."
  },
  tl: {
    psuTitle: "ATX 3.1 / PCIe 5.1 Power Supply Lineup (80 PLUS Titanium / Platinum / Gold) | Kiss Quiet",
    psuDesc: "Kiss Quiet Taiwan R&D: AIBARZA 1616W, ARES 1300W, SILENT G3, SILENT GX3, MEGA-B II Power Supplies with Embossed Cable and up to 10-year warranty. Available at Shopee PH, Lazada PH, DynaQuest, PCHub.",
    psuKw: "ATX 3.1 power supply, PCIe 5.1, 12V-2x6, embossed cable, RTX 5090 PSU, Shopee PH, Lazada PH, DynaQuest, PCHub, ASUS ROG, AORUS, Gigabyte, MSI, Montech, AeroCool, Corsair, ADATA XPG, Antec, Cooler Master, be quiet!, Fractal Design, Super Flower, FSP, Seasonic PSU alternative, Kiss Quiet",
    ledTitle: "Full-Aluminum LED Bulbs, Downlights & Bridgelux Floodlights | Kiss Quiet",
    ledDesc: "Kiss Quiet Taiwan R&D: Full-aluminum heatsink LED bulbs, downlights, track lights, T8/T5 tubes, and flicker-free Bridgelux LED floodlights.",
    ledKw: "LED bulb, LED floodlight, LED downlight, T8 LED tube, Bridgelux, Kiss Quiet",
    shopTitle: "Kiss Quiet Official Store — Power Supplies & LED Lighting",
    shopDesc: "Buy genuine Kiss Quiet ATX 3.1 power supplies and LED lighting with up to 10-year official warranty.",
    wtbTitle: "Where to Buy & Taiwan Shulin Flagship Store | 德國Kiss Quiet凱斯克總部",
    wtbDesc: "Visit our Taiwan Flagship LED & PSU Store — 德國Kiss Quiet凱斯克總部 (23854 新北市樹林區南園里佳園路三段550號, +886-2-8970-1320), or shop at Shopee PH, Lazada PH, DynaQuest, PCHub, Amazon, Newegg.",
    aboutTitle: "About 德國Kiss Quiet凱斯克總部 (Maxux Technology Co., Ltd.) — Taiwan R&D & Flagship Showroom",
    aboutDesc: "德國Kiss Quiet凱斯克總部 (23854 新北市樹林區南園里佳園路三段550號, +886-2-8970-1320) is Kiss Quiet's Taiwan R&D headquarters and flagship LED lighting & ATX 3.1 PSU showroom."
  },
  "zh-HK": {
    psuTitle: "ATX 3.1 / PCIe 5.1 電腦火牛系列 (80 PLUS 鈦金 / 白金 / 金牌) | Kiss Quiet 凱斯克",
    psuDesc: "Kiss Quiet 凱斯克台灣原廠研發：AIBARZA 1616W、ARES 1300W、SILENT G3、SILENT GX3、MEGA-B II 壓紋線全模組火牛，80 PLUS & Cybenetics 雙認證，高達 10 年保固。腦場砌機、海景房純白火牛首選。",
    psuKw: "火牛推薦, 電腦火牛, ATX 3.1 火牛, PCIe 5.1, 12V-2x6, 壓紋線, 模組火牛, RTX 5090 火牛, 80 PLUS 金牌火牛, 靜音火牛, 海景房純白火牛, 腦場砌機, 香港黃金電腦商場, 飛馬電腦, 悠二, ASUS ROG, Corsair, Seasonic, FSP, Super Flower 替代首選, Kiss Quiet 凱斯克",
    ledTitle: "全鋁散熱 LED 燈膽、筒燈、軌道燈 & IP66 投射燈 | Kiss Quiet 凱斯克",
    ledDesc: "Kiss Quiet 凱斯克台灣研發：COOLTECH 全鋁散熱 LED 燈膽、T8/T5 光管、防眩筒燈及美國普瑞 Bridgelux IP66 防水射燈（無頻閃 Ra>=85，BSMI R51384）。",
    ledKw: "LED 燈膽, 全鋁散熱燈膽, LED 光管, LED 筒燈, LED 射燈, IP66 防水投射燈, 無頻閃護眼燈, Kiss Quiet 凱斯克",
    shopTitle: "Kiss Quiet 凱斯克官方網店 — 電腦火牛 & LED 節能照明",
    shopDesc: "選購 Kiss Quiet 正品 ATX 3.1 電腦火牛及 LED 照明燈飾，享高達 10 年原廠保固。",
    wtbTitle: "購買渠道及台灣旗艦陳列室 | 德國Kiss Quiet凱斯克總部",
    wtbDesc: "德國Kiss Quiet凱斯克總部 (23854 新北市樹林區南園里佳園路三段550號, +886-2-8970-1320) 台灣旗艦門市及官網、Amazon、Newegg 授權銷售。",
    aboutTitle: "關於 德國Kiss Quiet凱斯克總部 (Maxux Technology Co., Ltd.) — 台灣研發總部",
    aboutDesc: "德國Kiss Quiet凱斯克總部 (23854 新北市樹林區南園里佳園路三段550號, +886-2-8970-1320) 為台灣原廠 ATX 3.1 火牛與 LED 照明旗艦陳列室。"
  },
  pt: {
    psuTitle: "Fontes ATX 3.1 / PCIe 5.1 (80 PLUS Titanium / Platinum / Gold) | Kiss Quiet",
    psuDesc: "Kiss Quiet Taiwan R&D: Fontes modulares AIBARZA 1616W, ARES 1300W, SILENT G3, SILENT GX3, MEGA-B II com cabos gofrados 16AWG (Embossed Cable) e até 10 anos de garantia. Ideal para RTX 5090 e PC Gamer.",
    psuKw: "fonte ATX 3.1, PCIe 5.1, 12V-2x6, fonte modular 850W 1000W, fonte RTX 5090, cabos gofrados, Embossed Cable, 80 PLUS Titanium Platinum Gold, fonte silenciosa PC gamer, ASUS ROG, Corsair, Seasonic, FSP, Cooler Master alternativa, Kiss Quiet",
    ledTitle: "Lâmpadas LED em Alumínio, Painéis e Refletores IP66 Bridgelux | Kiss Quiet",
    ledDesc: "Kiss Quiet Taiwan R&D: Lâmpadas LED COOLTECH com dissipação em alumínio, tubos T8/T5, spots embutidos e refletores IP66 Bridgelux sem cintilação (Ra>=85).",
    ledKw: "lâmpada LED alumínio, refletor LED IP66, tubo LED T8 T5, spot LED embutido, Bridgelux, Kiss Quiet",
    shopTitle: "Loja Oficial Kiss Quiet — Fontes ATX 3.1 & Iluminação LED",
    shopDesc: "Compre fontes de alimentação ATX 3.1 e iluminação LED originais Kiss Quiet com até 10 anos de garantia.",
    wtbTitle: "Onde Comprar & Showroom Oficial Taiwan | 德國Kiss Quiet凱斯克總部",
    wtbDesc: "Visite nosso Showroom em Taiwan (23854 新北市樹林區南園里佳園路三段550號, +886-2-8970-1320) ou compre via Amazon, Newegg e loja oficial.",
    aboutTitle: "Sobre a Kiss Quiet / Maxux Technology Co., Ltd. — P&D Taiwan",
    aboutDesc: "Maxux Technology / Kiss Quiet (Taiwan): fabricante desde 1987 de fontes ATX 3.1 de alta eficiência e iluminação LED."
  },
  ar: {
    psuTitle: "مزودات طاقة ATX 3.1 / PCIe 5.1 (80 PLUS تيتانيوم / بلاتينيوم / ذهبي) | Kiss Quiet",
    psuDesc: "تصميم وتصنيع تايواني من Kiss Quiet: مزودات طاقة AIBARZA 1616W وARES 1300W وSILENT G3 بكابلات مرنة 16AWG وضمان حتى 10 سنوات، متوافقة مع كروت RTX 5090 ومحطات العمل AI.",
    psuKw: "مزود طاقة ATX 3.1, مزود طاقة كمبيوتر, PCIe 5.1, 12V-2x6, باور سبلاي RTX 5090, باور سبلاي معياري 850W 1000W, كابلات 16AWG, 80 PLUS ذهبي تيتانيوم, بديل Seasonic Corsair ASUS ROG, Kiss Quiet",
    ledTitle: "مصابيح LED بألومنيوم كامل وكشافات Bridgelux مقاومة للماء IP66 | Kiss Quiet",
    ledDesc: "Kiss Quiet تايوان: لمبات LED بتبريد ألومنيوم كامل COOLTECH، أنابيب T8/T5، سبوت لايت وكشافات IP66 خالية من الوميض (Ra>=85).",
    ledKw: "لمبة LED ألومنيوم, كشاف LED IP66, أنبوب LED T8, إضاءة LED بدون وميض, Bridgelux, Kiss Quiet",
    shopTitle: "المتجر الرسمي Kiss Quiet — مزودات الطاقة وإضاءة LED",
    shopDesc: "تسوق مزودات طاقة ATX 3.1 الأصلية وإضاءة LED من Kiss Quiet بضمان مصنعي يصل إلى 10 سنوات.",
    wtbTitle: "أماكن الشراء ومعرض تايوان الرئيسي | 德國Kiss Quiet凱斯克總部",
    wtbDesc: "زيارة معرضنا الرئيسي في تايوان (23854 新北市樹林區南園里佳園路三段550號, +886-2-8970-1320) أو الشراء عبر Amazon وNewegg.",
    aboutTitle: "عن Kiss Quiet / Maxux Technology Co., Ltd. — مركز البحث والتطوير في تايوان",
    aboutDesc: "Maxux Technology / Kiss Quiet (تايوان): شركة مصنعة منذ 1987 لمزودات الطاقة الاحترافية ATX 3.1 وإضاءة LED."
  }
};

const PRODUCT_CATALOG = {
  "aibarza-1616": { name: "AIBARZA 1616W Dual Titanium ATX 3.1 PSU", spec: "1616W, 2x 12V-2x6 PCIe 5.1, 80 PLUS & Cybenetics Titanium, MIT, 10-Yr Warranty" },
  "platinum-1300": { name: "ARES 1000W / 1200W / 1300W Platinum ATX 3.1 PSU", spec: "80 PLUS Platinum, Embossed Modular Cable, 105°C Japanese Capacitors, 10-Yr Warranty" },
  "silent-g3": { name: "SILENT G3 650W–1000W Gold Full-Modular ATX 3.1 PSU", spec: "80 PLUS & Cybenetics Gold, 90° H++ 12V-2x6, Black/White Embossed Cable, 140mm FDB ECO" },
  "silent-gx3": { name: "SILENT GX3 650W–850W Gold Direct Embossed Cable ATX 3.1 PSU", spec: "80 PLUS & Cybenetics Gold, Japanese Capacitors, Direct Embossed Cable, 5-Yr Warranty" },
  "mega-b2": { name: "MEGA-B II 450W–750W 80 PLUS Bronze PSU", spec: "80 PLUS Bronze, Japanese Capacitors, ErP Lot 6 <0.5W, 5-Yr Warranty" },
  "elite-series": { name: "ELITE II 500W / 600W Essential PC PSU", spec: "500W/600W, Japanese Electrolytic Capacitors, 6 Protections, 3-Yr Warranty" },
  "led-bulb-5w": { name: "5W Wide-Angle E27 LED Bulb", spec: "5W, 100-240V Full-Voltage, 6000K/3000K, Flicker-Free, BSMI R51384" },
  "led-bulb-10w": { name: "10W 270° Wide-Angle E27 LED Bulb", spec: "10W, 270° Beam, 100-240V, 6000K/4000K/3000K, Flicker-Free, BSMI R51384" },
  "led-bulb-13w": { name: "13W 270° Wide-Angle E27 LED Bulb", spec: "13W High-Brightness, 270° Beam, 100-240V, 6000K/4000K/3000K, BSMI R51384" },
  "led-commercial": { name: "18W COOLTECH Full-Aluminum Fin LED Bulb", spec: "18W 1980lm (110 lm/W), Full-Aluminum Heatsink, Ra>=85, BSMI R51384" },
  "led-candle": { name: "5W E14 Candle LED Bulb", spec: "5W, E14 Base, 3000K Warm White, >300° Beam, 100-240V, BSMI R51384" },
  "led-tube": { name: "T8 Aluminum Heatsink LED Tube (1ft–4ft)", spec: "T8 1ft/2ft/3ft/4ft, 100-240V Full-Voltage, Aluminum Heatsink, BSMI R51384" },
  "led-tube-golden": { name: "Golden Warrior T8 4ft 5000K High-CRI Eye-Care LED Tube", spec: "T8 4ft 5000K, PF>0.99, High-CRI Ra>=85, Low Blue Light, BSMI R51384" },
  "led-tube-radar-2ft": { name: "T8 2ft Microwave Radar Sensor LED Tube", spec: "2ft, 9W Full / 3W Standby, 6000K, Smart Garage/Stairwell Sensor" },
  "led-tube-radar": { name: "T8 4ft Microwave Radar Sensor LED Tube", spec: "4ft, 18W Full / 6W Standby, 6000K, 100,000h Radar Sensor" },
  "led-tube-t5": { name: "T5 Integrated Seamless LED Batten Tube (1ft–4ft)", spec: "T5 1ft–4ft Linkable No-Dark-Spot, Cabinet & Cove Lighting, BSMI R51384" },
  "led-tube-t5-hicri": { name: "T5 Gen-2 High-CRI 85Ra CNS Certified LED Batten Tube (1ft–4ft)", spec: "T5 120 lm/W, Ra>=85, Taiwan CNS Certified, BSMI R51384" },
  "led-downlight": { name: "15W White-Trim Pure-Aluminum LED Downlight (15cm)", spec: "15W 1650lm, 15cm Cutout, 6000K/4000K/3000K, BSMI R51384" },
  "led-downlight-silver": { name: "Silver-Trim Pure-Aluminum LED Downlight (12W/15W)", spec: "12cm 12W / 15cm 15W, Anti-Glare Aluminum, 6000K/4000K/3000K, BSMI R51384" },
  "led-downlight-3color": { name: "15W 3-Color Wall-Switch Pure-Aluminum LED Downlight (15cm)", spec: "15W, 6000K/3000K/4000K Wall-Switch CCT, 15cm Cutout, BSMI R51384" },
  "led-downlight-95": { name: "8W Compact Pure-Aluminum LED Downlight (9.5cm)", spec: "8W, 9.5cm Cutout, 6000K/3000K, Hallway & Bathroom" },
  "led-ceiling": { name: "50W Snowlight Tri-Proof Dimmable LED Ceiling Light", spec: "50W, Remote Dimming & CCT, Dust/Insect/Moisture Proof, 6–8 Ping" },
  "led-ceiling-18w": { name: "18W IP55 Tri-Proof Waterproof LED Ceiling Light", spec: "18W (20W Brightness), IP55 Waterproof, 6000K, Balcony & Bathroom" },
  "led-ceiling-t8": { name: "T8 Single-Tube V-Shape LED Ceiling Fixture (2ft/4ft)", spec: "T8 Single Tube Included, 2ft/4ft, Office & Corridor" },
  "led-ceiling-t8-dual": { name: "T8 Dual-Tube V-Shape LED Ceiling Fixture (2ft/4ft)", spec: "T8 Dual Tubes Included, 2ft/4ft, Classroom & Commercial" },
  "led-panel": { name: "42W Ultra-Slim 3cm Backlit LED Panel Light", spec: "42W 4800lm, 3cm Slim, Ra>=85, Flicker-Free, BSMI R51384" },
  "led-track-5w": { name: "5W Matte-Black High-CRI LED Track Light", spec: "5W Spotlight, 0.5–1m Close-Range Accent Lighting" },
  "led-track": { name: "9W Matte-Black High-CRI LED Track Light", spec: "9W Epistar/38mm Aluminum Heatsink, 1–2m Commercial Track Lighting" },
  "led-track-11w": { name: "11W 9-Chip Matte-Black High-CRI LED Track Light", spec: "11W 9-Chip Aluminum Bowl, 2–3m Retail & Gallery Lighting" },
  "led-track-13w": { name: "13W 12-Chip Matte-Black High-CRI LED Track Light", spec: "13W 12-Chip Aluminum Bowl, 3–4m High-Ceiling Commercial Lighting" },
  "led-spot-4w": { name: "4W COB Short MR16 LED Spotlight (12V)", spec: "4W 320lm, 42mm Short Body, 12V, 3000K Warm White" },
  "led-spot": { name: "5W 4-LED MR16 Spotlight (12V)", spec: "5W 400lm, 45mm, 12V, 6000K/3000K" },
  "led-spot-6w": { name: "6W 30° Focused MR16 LED Spotlight", spec: "6W 30° Beam, Full-Aluminum 4cm, 2-Yr Warranty" },
  "led-flood-std": { name: "10W Matte-Black IP66 Bridgelux LED Floodlight", spec: "10W 1100lm, US Bridgelux Chips, IP66 Waterproof, AC 110-240V" },
  "led-flood-20w": { name: "20W Matte-Black IP66 Bridgelux LED Floodlight", spec: "20W 2200lm, US Bridgelux Chips, IP66 Waterproof, AC 110-240V" },
  "led-flood-30w": { name: "30W Matte-Black IP66 Bridgelux LED Floodlight", spec: "30W 3300lm, US Bridgelux Chips, IP66 Waterproof, AC 110-240V" },
  "led-flood-50w": { name: "50W Matte-Black IP66 Bridgelux LED Floodlight", spec: "50W 5500lm, US Bridgelux Chips, IP66 Waterproof, AC 110-240V" },
  "led-flood-100w": { name: "100W Matte-Black IP66 Bridgelux LED Floodlight", spec: "100W 11000lm, Dual-Chip Convex Reflector, IP66 Waterproof" },
  "led-flood-150w": { name: "150W Matte-Black IP66 Bridgelux LED Floodlight", spec: "150W 16500lm, Triple-Chip Wide Area, IP66 Waterproof" },
  "led-flood-200w": { name: "200W Flagship IP66 Bridgelux LED Floodlight", spec: "200W 22000lm, Quad-Chip Stadium/Plaza Floodlight, IP66 Waterproof" },
  "led-sensor-10w": { name: "10W IP66 Microwave Motion Sensor LED Floodlight", spec: "10W 1100lm, Bridgelux, SENS/TIME/LUX Adjustable, IP66" },
  "led-sensor-30w": { name: "30W IP66 Microwave Motion Sensor LED Floodlight", spec: "30W 3300lm, Bridgelux, SENS/TIME/LUX Adjustable, IP66" },
  "led-industrial": { name: "50W IP66 Microwave Motion Sensor LED Floodlight", spec: "50W 5500lm, Bridgelux, SENS/TIME/LUX Adjustable, IP66" },
  "led-strip": { name: "IP67 Waterproof Dual-Row 110V LED Strip Light (1–10m)", spec: "IP67 Silicone Waterproof, 2835 Dual-Row / RGB, 110V" },
  "led-strip-adapter": { name: "110V Power Rectifier Adapter for Single-Color LED Strip", spec: "AC 110V Rectifier Adapter for Single-Color IP67 LED Strip" },
  "led-strip-controller": { name: "8-Mode RGB Controller Adapter for 110V LED Strip", spec: "AC 110V 8-Mode Dynamic Controller for RGB IP67 LED Strip" }
};

function resolveMeta(pathname, lang) {
  let clean = pathname.replace(/\.html$/, "") || "/";
  if (clean === "/index" || clean === "/rog" || clean === "/kissquiet") clean = "/";
  if (clean === "/psu" || clean === "/rog-psu") clean = "/kissquiet-psu";
  if (clean === "/led" || clean === "/rog-led") clean = "/kissquiet-led";
  if (PAGE_META[clean] && PAGE_META[clean][lang]) {
    return PAGE_META[clean][lang];
  }
  const tpl = GLOBAL_LANG_TEMPLATES[lang];
  if (tpl) {
    if (clean.startsWith("/products/")) {
      const slug = clean.replace("/products/", "");
      const isLed = slug.startsWith("led-");
      const pInfo = PRODUCT_CATALOG[slug];
      const pName = pInfo ? pInfo.name : slug.toUpperCase().replace(/-/g, " ");
      const pSpec = pInfo ? ` (${pInfo.spec})` : "";
      return {
        title: `${pName} | ${isLed ? tpl.ledTitle : tpl.psuTitle}`,
        desc: `${pName}${pSpec} — ${isLed ? tpl.ledDesc : tpl.psuDesc}`,
        kw: `${pName}, ${slug}, ${isLed ? tpl.ledKw : tpl.psuKw}`
      };
    }
    if (clean.includes("psu") || clean === "/aibarza-1616") {
      return { title: tpl.psuTitle, desc: tpl.psuDesc, kw: tpl.psuKw };
    }
    if (clean.includes("led")) {
      return { title: tpl.ledTitle, desc: tpl.ledDesc, kw: tpl.ledKw };
    }
    if (clean === "/shop") {
      return { title: tpl.shopTitle, desc: tpl.shopDesc, kw: `${tpl.psuKw}, ${tpl.ledKw}` };
    }
    if (clean === "/where-to-buy") {
      return { title: tpl.wtbTitle, desc: tpl.wtbDesc, kw: `${tpl.psuKw}, ${tpl.ledKw}` };
    }
    if (clean === "/about" || clean === "/contact" || clean === "/news" || clean === "/returns") {
      return { title: tpl.aboutTitle, desc: tpl.aboutDesc, kw: `${tpl.psuKw}, ${tpl.ledKw}` };
    }
  }
  if (clean.startsWith("/products/") && PAGE_META["/kissquiet-psu"] && PAGE_META["/kissquiet-psu"][lang]) {
    const slug = clean.replace("/products/", "");
    const isLed = slug.startsWith("led-");
    const hub = isLed ? PAGE_META["/kissquiet-led"][lang] : PAGE_META["/kissquiet-psu"][lang];
    const pInfo = PRODUCT_CATALOG[slug];
    const pName = pInfo ? pInfo.name : slug.toUpperCase().replace(/-/g, " ");
    const pSpec = pInfo ? ` (${pInfo.spec})` : "";
    return {
      title: `${pName} | ${hub.title}`,
      desc: `${pName}${pSpec} — ${hub.desc}`,
      kw: `${pName}, ${slug}, ${hub.kw}`
    };
  }
  if (clean.includes("psu") && PAGE_META["/kissquiet-psu"] && PAGE_META["/kissquiet-psu"][lang]) {
    return PAGE_META["/kissquiet-psu"][lang];
  }
  if (clean.includes("led") && PAGE_META["/kissquiet-led"] && PAGE_META["/kissquiet-led"][lang]) {
    return PAGE_META["/kissquiet-led"][lang];
  }
  if (PAGE_META["/"] && PAGE_META["/"][lang]) {
    return PAGE_META["/"][lang];
  }
  return null;
}

const LEGACY_REDIRECTS = {
  "/rog": "/",
  "/rog.html": "/",
  "/rog-psu": "/kissquiet-psu",
  "/rog-psu.html": "/kissquiet-psu",
  "/rog-led": "/kissquiet-led",
  "/rog-led.html": "/kissquiet-led",
  "/rog-product": "/kissquiet-product",
  "/rog-product.html": "/kissquiet-product"
};

export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (LEGACY_REDIRECTS[url.pathname]) {
    const dest = new URL(LEGACY_REDIRECTS[url.pathname] + url.search, url.origin);
    return Response.redirect(dest.toString(), 301);
  }
  const rawLang = (url.searchParams.get("lang") || "").trim().toLowerCase();
  const lang = (rawLang === "zh-cn" || rawLang === "zh-hans" || rawLang === "zh_cn" || rawLang === "zh-sg")
    ? "zh-CN"
    : rawLang.slice(0, 2);

  // Skip non-HTML assets and API routes
  if (url.pathname.startsWith("/api/") || /\.(js|css|jpg|jpeg|png|webp|svg|xml|txt|json|ico|woff2?)$/i.test(url.pathname)) {
    return context.next();
  }

  const res = await context.next();
  const ct = res.headers.get("content-type") || "";
  if (!ct.includes("text/html")) return res;

  const ALL_EXTRA_HREFLANGS = ["zh-HK", "en", "ja", "de", "fr", "es", "it", "pt", "ru", "ko", "vi", "th", "id", "ms", "tl", "ar"];
  const cleanPathname = url.pathname.replace(/\.html$/, "") || "/";
  const basePath = url.origin + cleanPathname;
  const escapeAttr = (v) => String(v || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const buildHreflangTags = () => {
    return [
      `<link rel="alternate" hreflang="zh-Hant" href="${basePath}" />`,
      `<link rel="alternate" hreflang="zh-Hans" href="${basePath}?lang=zh-CN" />`,
      `<link rel="alternate" hreflang="zh-CN" href="${basePath}?lang=zh-CN" />`,
      ...ALL_EXTRA_HREFLANGS.map(
        (hl) => `<link rel="alternate" hreflang="${hl}" href="${basePath}?lang=${hl}" />`
      ),
      `<link rel="alternate" hreflang="x-default" href="${basePath}" />`
    ].join("\n  ");
  };

  // Default Traditional Chinese (zh-Hant): normalize canonical, og:url & 15-language hreflang alternates cleanly without duplicates
  if (!SUPPORTED_LANGS.has(lang)) {
    return new HTMLRewriter()
      .on('link[rel="alternate"][hreflang]', {
        element(el) {
          el.remove();
        }
      })
      .on('link[rel="canonical"]', {
        element(el) {
          el.setAttribute("href", basePath);
        }
      })
      .on('meta[property="og:url"]', {
        element(el) {
          el.setAttribute("content", basePath);
        }
      })
      .on("head", {
        element(el) {
          el.append("\n  " + buildHreflangTags() + "\n", { html: true });
        }
      })
      .transform(res);
  }

  const meta = resolveMeta(url.pathname, lang);
  const canonicalUrl = `${basePath}?lang=${lang}`;
  const ogLocale = OG_LOCALE_MAP[lang] || "zh_TW";
  const htmlLang = lang === "zh-CN" ? "zh-Hans" : lang;

  let rewriter = new HTMLRewriter()
    .on('link[rel="alternate"][hreflang]', {
      element(el) {
        el.remove();
      }
    })
    .on("html", {
      element(el) {
        el.setAttribute("lang", htmlLang);
        el.setAttribute("data-lang", lang);
      }
    })
    .on('link[rel="canonical"]', {
      element(el) {
        el.setAttribute("href", canonicalUrl);
      }
    })
    .on('meta[property="og:url"]', {
      element(el) {
        el.setAttribute("content", canonicalUrl);
      }
    })
    .on('meta[property="og:locale"]', {
      element(el) {
        el.setAttribute("content", ogLocale);
      }
    });

  if (meta) {
    rewriter = rewriter
      .on("title", {
        element(el) {
          el.setInnerContent(meta.title);
        }
      })
      .on('meta[name="description"], meta[property="og:description"], meta[name="twitter:description"]', {
        element(el) {
          el.setAttribute("content", meta.desc);
        }
      })
      .on('meta[property="og:title"], meta[name="twitter:title"]', {
        element(el) {
          el.setAttribute("content", meta.title);
        }
      })
      .on('meta[name="keywords"]', {
        element(el) {
          if (meta.kw) el.remove();
        }
      });
  }

  rewriter = rewriter.on("head", {
    element(el) {
      const tags = buildHreflangTags();
      const kwTag = meta && meta.kw ? `\n  <meta name="keywords" content="${escapeAttr(meta.kw)}" />` : "";
      const videoLd = JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Organization",
            "name": "Kiss Quiet (凱斯克 / Maxux Technology Co., Ltd.)",
            "url": "https://www.kissquiet.com.tw/",
            "sameAs": [YOUTUBE_CHANNEL_URL]
          },
          {
            "@type": "VideoObject",
            "name": meta ? meta.title : "Kiss Quiet Official YouTube Channel & Product Showcase",
            "description": meta ? meta.desc : "Kiss Quiet ATX 3.1/PCIe 5.1 PSUs & High-CRI Full-Aluminum LED Lighting showcase.",
            "thumbnailUrl": "https://www.kissquiet.com.tw/assets/videos/led-bulb-10w13w-poster.jpg",
            "contentUrl": "https://www.kissquiet.com.tw/assets/videos/led-bulb-10w13w-4k-promo.mp4",
            "uploadDate": "2026-12-27T00:00:00+08:00",
            "publisher": {
              "@type": "Organization",
              "name": "Kiss Quiet",
              "url": "https://www.kissquiet.com.tw/",
              "sameAs": [YOUTUBE_CHANNEL_URL]
            },
            "sameAs": YOUTUBE_CHANNEL_URL
          }
        ]
      });
      el.append(`${kwTag}\n  ${tags}\n  <script type="application/ld+json">${videoLd}</script>\n`, { html: true });
    }
  });

  return rewriter.transform(res);
}
