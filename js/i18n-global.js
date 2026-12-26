/* Kiss Quiet Global 7-Language Localization Engine (zh / en / ja / de / fr / es / it) */
(function () {
  const EXACT_UI = {
    // Nav & Edition Pills
    "官方商城": { en: "Official Online Store", ja: "公式オンラインストア", de: "Offizieller Online-Shop", fr: "Boutique en ligne", es: "Tienda Online Oficial", it: "Negozio Online Ufficiale" },
    "Cooler Master 版": { en: "Classic Edition", ja: "クラシック版", de: "Classic Edition", fr: "Édition Classic", es: "Edición Clásica", it: "Edizione Classic" },
    "電競旗艦版": { en: "Gaming Edition", ja: "ゲーミング版", de: "Gaming Edition", fr: "Édition Gaming", es: "Edición Gaming", it: "Edizione Gaming" },
    "線上商城": { en: "Online Store", ja: "オンラインストア", de: "Online-Shop", fr: "Boutique en ligne", es: "Tienda Online", it: "Negozio Online" },
    // LED Subcategory Tabs
    "全部 LED 產品": { en: "All LED Lighting", ja: "すべてのLED製品", de: "Alle LED-Produkte", fr: "Tous les LED", es: "Todos los LED", it: "Tutti i LED" },
    "全部 LED": { en: "All LED", ja: "すべて", de: "Alle LED", fr: "Tous LED", es: "Todos LED", it: "Tutti LED" },
    "感應投光燈": { en: "Sensor Floodlights", ja: "人感センサー投光器", de: "Sensor-Fluter", fr: "Projecteurs détecteur", es: "Focos con sensor", it: "Fari con sensore" },
    "防水投光燈": { en: "Waterproof Floodlights", ja: "IP66防水投光器", de: "IP66 LED-Fluter", fr: "Projecteurs IP66", es: "Focos IP66", it: "Fari IP66" },
    "防水投射燈": { en: "Waterproof Floodlights", ja: "IP66防水投光器", de: "IP66 LED-Fluter", fr: "Projecteurs IP66", es: "Focos IP66", it: "Fari IP66" },
    "LED 燈泡 / 蠟燭燈": { en: "LED Bulbs / Candles", ja: "LED電球・シャンデリア球", de: "LED-Lampen / Kerzen", fr: "Ampoules LED", es: "Bombillas LED", it: "Lampadine LED" },
    "全鋁燈泡": { en: "Aluminum Bulbs", ja: "アルミ放熱電球", de: "Alu-LED-Lampen", fr: "Ampoules Alu", es: "Bombillas Alu", it: "Lampadine Alu" },
    "LED 軌道燈": { en: "Track Lights", ja: "LEDスポット・ダクトレール灯", de: "Stromschienenstrahler", fr: "Spots sur rail", es: "Focos de riel", it: "Faretti a binario" },
    "軌道燈": { en: "Track Lights", ja: "ダクトレール灯", de: "Schienenstrahler", fr: "Spots sur rail", es: "Focos de riel", it: "Faretti a binario" },
    "LED 崁燈": { en: "Downlights", ja: "LEDダウンライト", de: "LED-Downlights", fr: "Spots encastrés", es: "Downlights LED", it: "Faretti incasso" },
    "LED 吸頂燈 / 平板燈": { en: "Ceiling & Panel Lights", ja: "シーリング・パネルライト", de: "Decken- & Panel-Leuchten", fr: "Plafonniers & Dalles", es: "Plafones y Paneles", it: "Plafoniere e Pannelli" },
    "吸頂燈": { en: "Ceiling Lights", ja: "シーリングライト", de: "Deckenleuchten", fr: "Plafonniers", es: "Plafones", it: "Plafoniere" },
    "平板燈": { en: "Panel Lights", ja: "LEDパネルライト", de: "LED-Panels", fr: "Dalles LED", es: "Paneles LED", it: "Pannelli LED" },
    "T8 / T5 燈管 / 山形燈": { en: "T8 / T5 Tubes & Battens", ja: "T8/T5直管・ベースライト", de: "T8/T5 Röhren & Leisten", fr: "Tubes T8/T5 & Réglettes", es: "Tubos T8/T5", it: "Tubi T8/T5" },
    "T8 / T5 燈管": { en: "T8 / T5 Tubes", ja: "T8 / T5 直管LED", de: "T8 / T5 Röhren", fr: "Tubes T8 / T5", es: "Tubos T8 / T5", it: "Tubi T8 / T5" },
    "雷達感應燈管": { en: "Radar Sensor Tubes", ja: "レーダー人感直管LED", de: "Radar-Sensor-Röhren", fr: "Tubes Radar", es: "Tubos Radar", it: "Tubi Radar" },
    "山形吸頂燈": { en: "V-Shape Ceiling Lights", ja: "富士型ベースライト", de: "V-Deckenleuchten", fr: "Réglettes V", es: "Luminarias en V", it: "Plafoniere a V" },
    "MR16 杯燈": { en: "MR16 Spotlights", ja: "MR16 スポット電球", de: "MR16 Strahler", fr: "Spots MR16", es: "Focos MR16", it: "Faretti MR16" },
    // PDP Buttons
    "← 返回官方商城（回上一頁）": { en: "← Back to Official Online Store", ja: "← 公式オンラインストアへ戻る", de: "← Zurück zum Online-Shop", fr: "← Retour à la boutique en ligne", es: "← Volver a la tienda online", it: "← Torna al negozio online" },
    "🛡 查看原廠保固條款與 RMA": { en: "🛡 Official Warranty & RMA", ja: "🛡 メーカー保証・RMA規定", de: "🛡 Garantie & RMA", fr: "🛡 Garantie & RMA", es: "🛡 Garantía y RMA", it: "🛡 Garanzia e RMA" },
    "技術規格": { en: "Technical Specifications", ja: "製品仕様", de: "Technische Daten", fr: "Spécifications", es: "Especificaciones", it: "Specifiche Tecniche" },
    "產品特色": { en: "Key Features", ja: "主な特長", de: "Hauptmerkmale", fr: "Caractéristiques", es: "Características", it: "Caratteristiche" },
    "產品介紹": { en: "Product Overview", ja: "製品概要", de: "Produktübersicht", fr: "Présentation", es: "Descripción", it: "Panoramica" },
    "立即詢價": { en: "Inquire Now", ja: "お問い合わせ", de: "Jetzt anfragen", fr: "Nous contacter", es: "Consultar ahora", it: "Richiedi info" },
    "← 返回產品列表": { en: "← Back to Products", ja: "← 製品一覧へ戻る", de: "← Zurück zur Übersicht", fr: "← Retour aux produits", es: "← Volver a productos", it: "← Torna ai prodotti" },
    "查看原廠保固條款": { en: "Warranty Policy", ja: "メーカー保証規定", de: "Garantiebedingungen", fr: "Politique de garantie", es: "Política de garantía", it: "Politica di garanzia" },
    "原廠保固": { en: "Warranty", ja: "メーカー保証", de: "Garantie", fr: "Garantie", es: "Garantía", it: "Garanzia" },
    // PDP Quick-Switch PSU Pills
    "ARES 白金牌": { en: "ARES Platinum", ja: "ARES Platinum", de: "ARES Platinum", fr: "ARES Platinum", es: "ARES Platinum", it: "ARES Platinum" },
    "SILENT G3 金牌": { en: "SILENT G3 Gold", ja: "SILENT G3 Gold", de: "SILENT G3 Gold", fr: "SILENT G3 Gold", es: "SILENT G3 Gold", it: "SILENT G3 Gold" },
    "SILENT GX3 金牌": { en: "SILENT GX3 Gold", ja: "SILENT GX3 Gold", de: "SILENT GX3 Gold", fr: "SILENT GX3 Gold", es: "SILENT GX3 Gold", it: "SILENT GX3 Gold" },
    "MEGA-B II 銅牌": { en: "MEGA-B II Bronze", ja: "MEGA-B II Bronze", de: "MEGA-B II Bronze", fr: "MEGA-B II Bronze", es: "MEGA-B II Bronze", it: "MEGA-B II Bronze" },
    // Mega Menu Cards
    "關於凱斯克": { en: "About Kiss Quiet", ja: "Kiss Quietについて", de: "Über Kiss Quiet", fr: "À propos de Kiss Quiet", es: "Sobre Kiss Quiet", it: "Su Kiss Quiet" },
    "IP66 投光燈 · 13W 調光燈泡 · 工業商空": { en: "IP66 Floodlights · Aluminum Bulbs · Commercial LED", ja: "IP66投光器 · アルミ電球 · 商業施設照明", de: "IP66 Fluter · Alu-Lampen · Gewerbe-LED", fr: "Projecteurs IP66 · Ampoules Alu · LED Pro", es: "Focos IP66 · Bombillas Alu · LED Comercial", it: "Fari IP66 · Lampadine Alu · LED Commerciali" },
    "即時裝機瓦數與規格配對": { en: "Real-Time PSU Wattage & Build Matcher", ja: "リアルタイム電源容量シミュレーション", de: "Echtzeit-Netzteil-Leistungsrechner", fr: "Calculateur de puissance PSU en temps réel", es: "Calculadora de potencia PSU en tiempo real", it: "Calcolatore potenza PSU in tempo reale" },
    "德國 ECO 理念 · 新北樹林研發總部": { en: "German ECO Philosophy · Taiwan R&D HQ", ja: "ドイツECO理念 · 台湾研究開発本社", de: "Deutsche ECO-Philosophie · Taiwan R&D-Hauptsitz", fr: "Philosophie ECO Allemande · Siège R&D Taïwan", es: "Filosofía ECO Alemana · Sede I+D Taiwán", it: "Filosofia ECO Tedesca · Sede R&D Taiwan" },
    // Contact Page Tabs & Headings
    "聯絡我們 Contact Us": { en: "Contact Us", ja: "お問い合わせ・サポート", de: "Kontakt & Support", fr: "Contact & Support", es: "Contacto y Soporte", it: "Contatti e Supporto" },
    "① 聯絡我們與總部資訊": { en: "① Contact Us & Headquarters", ja: "① お問い合わせ・本社情報", de: "① Kontakt & Hauptsitz", fr: "① Contact & Siège", es: "① Contacto y Sede", it: "① Contatti e Sede" },
    "② 產品保固註冊": { en: "② Product Registration", ja: "② 製品保証登録", de: "② Produktregistrierung", fr: "② Enregistrement Garantie", es: "② Registro de Garantía", it: "② Registrazione Garanzia" },
    "③ 線上 RMA 報修申請": { en: "③ Online RMA Request", ja: "③ オンラインRMA修理申請", de: "③ Online-RMA-Antrag", fr: "③ Demande RMA en ligne", es: "③ Solicitud RMA", it: "③ Richiesta RMA Online" },
    "④ 原廠保固政策一覽": { en: "④ Official Warranty Policy", ja: "④ メーカー保証規定一覧", de: "④ Garantiebedingungen", fr: "④ Politique de Garantie", es: "④ Política de Garantía", it: "④ Politica di Garanzia" },
    "⑤ 全球銷售據點": { en: "⑤ Global Sales Network", ja: "⑤ グローバル販売拠点", de: "⑤ Globales Vertriebsnetz", fr: "⑤ Réseau Mondial", es: "⑤ Red Global de Ventas", it: "⑤ Rete Vendita Globale" },
    "台灣研發總部 · 聯絡資訊": { en: "Taiwan R&D Headquarters · Contact Info", ja: "台湾研究開発本社・お問い合わせ窓口", de: "Taiwan R&D-Hauptsitz · Kontakt", fr: "Siège R&D Taïwan · Contact", es: "Sede I+D Taiwán · Contacto", it: "Sede R&D Taiwan · Contatti" },
    "掃碼加官方 LINE": { en: "Add Official LINE", ja: "公式LINEを追加", de: "Offizielles LINE", fr: "LINE Officiel", es: "LINE Oficial", it: "LINE Ufficiale" },
    "開啟 Google 地圖導航 →": { en: "Open Google Maps →", ja: "Googleマップで開く →", de: "In Google Maps öffnen →", fr: "Ouvrir Google Maps →", es: "Abrir Google Maps →", it: "Apri Google Maps →" },
    "Facebook 官方粉絲團": { en: "Official Facebook", ja: "公式Facebook", de: "Offizielles Facebook", fr: "Facebook Officiel", es: "Facebook Oficial", it: "Facebook Ufficiale" },
    "YouTube 官方頻道": { en: "Official YouTube", ja: "公式YouTube", de: "Offizielles YouTube", fr: "YouTube Officiel", es: "YouTube Oficial", it: "YouTube Ufficiale" },
    "線上聯絡與經銷採購詢價": { en: "Online Contact & Distributor Inquiry", ja: "お問い合わせ・代理店・法人お見積り", de: "Kontakt- & Händleranfrage", fr: "Contact & Demande Distributeur", es: "Contacto y Consulta Comercial", it: "Contatto e Richiesta Rivenditori" },
    "歡迎經銷商詢價、企業專案採購或產品諮詢，送出後將即時通報 sales@kissquiet.com.tw。": {
      en: "For distributor pricing, B2B projects, or product inquiries. Submissions are routed directly to sales@kissquiet.com.tw.",
      ja: "代理店お取引、法人プロジェクト導入、製品に関するご相談を承ります。送信内容は sales@kissquiet.com.tw へ即時通知されます。",
      de: "Für Händlerpreise, B2B-Projekte oder Produktanfragen. Anfragen gehen direkt an sales@kissquiet.com.tw.",
      fr: "Pour les tarifs distributeurs, projets B2B ou questions produits. Envoyé directement à sales@kissquiet.com.tw.",
      es: "Para distribuidores, proyectos B2B o consultas de productos. Se envía directamente a sales@kissquiet.com.tw.",
      it: "Per rivenditori, progetti B2B o informazioni sui prodotti. Inviato direttamente a sales@kissquiet.com.tw."
    },
    "姓名 / 公司": { en: "Name / Company", ja: "お名前 / 会社名", de: "Name / Firma", fr: "Nom / Société", es: "Nombre / Empresa", it: "Nome / Azienda" },
    "電子郵件": { en: "Email Address", ja: "メールアドレス", de: "E-Mail-Adresse", fr: "Adresse e-mail", es: "Correo electrónico", it: "Indirizzo email" },
    "電子郵件 *": { en: "Email Address *", ja: "メールアドレス *", de: "E-Mail-Adresse *", fr: "Adresse e-mail *", es: "Correo electrónico *", it: "Indirizzo email *" },
    "項目": { en: "Inquiry Type", ja: "お問い合わせ種別", de: "Betreff", fr: "Objet", es: "Asunto", it: "Oggetto" },
    "型號 / 需求數量": { en: "Model / Quantity", ja: "製品型番 / ご希望数量", de: "Modell / Menge", fr: "Modèle / Quantité", es: "Modelo / Cantidad", it: "Modello / Quantità" },
    "內容說明": { en: "Message", ja: "お問い合わせ内容", de: "Nachricht", fr: "Message", es: "Mensaje", it: "Messaggio" },
    "送出洽詢": { en: "Submit Inquiry", ja: "お問い合わせを送信", de: "Anfrage senden", fr: "Envoyer", es: "Enviar consulta", it: "Invia richiesta" },
    "各產品系列原廠保固政策一覽": { en: "Official Product Warranty Policy", ja: "製品シリーズ別 メーカー保証規定一覧", de: "Offizielle Garantiebedingungen", fr: "Politique de garantie officielle", es: "Política Oficial de Garantía", it: "Politica di Garanzia Ufficiale" },
    "線上產品保固註冊": { en: "Online Product Warranty Registration", ja: "オンライン製品保証登録", de: "Online-Garantieregistrierung", fr: "Enregistrement de garantie en ligne", es: "Registro de Garantía en Línea", it: "Registrazione Garanzia Online" },
    "聯絡人姓名 *": { en: "Full Name *", ja: "ご担当者様氏名 *", de: "Vollständiger Name *", fr: "Nom complet *", es: "Nombre completo *", it: "Nome completo *" },
    "聯絡電話 *": { en: "Phone Number *", ja: "電話番号 *", de: "Telefonnummer *", fr: "Téléphone *", es: "Teléfono *", it: "Telefono *" },
    "產品系列與型號 *": { en: "Product Series & Model *", ja: "製品シリーズ・型番 *", de: "Produktserie & Modell *", fr: "Série et modèle *", es: "Serie y modelo *", it: "Serie e modello *" },
    "產品序號 (S/N) *": { en: "Serial Number (S/N) *", ja: "シリアル番号 (S/N) *", de: "Seriennummer (S/N) *", fr: "Numéro de série (S/N) *", es: "Número de serie (S/N) *", it: "Numero di serie (S/N) *" },
    "購買日期 *": { en: "Purchase Date *", ja: "ご購入日 *", de: "Kaufdatum *", fr: "Date d'achat *", es: "Fecha de compra *", it: "Data di acquisto *" },
    "購買通路 / 門市": { en: "Retailer / Store", ja: "ご購入店舗・ECサイト", de: "Händler / Shop", fr: "Revendeur / Magasin", es: "Tienda / Distribuidor", it: "Rivenditore / Negozio" },
    "發票號碼或訂單編號": { en: "Invoice or Order No.", ja: "領収書または注文番号", de: "Rechnungs- / Bestellnr.", fr: "N° de facture ou commande", es: "N.º de factura o pedido", it: "N. fattura o ordine" },
    "完成保固註冊並產生憑證": { en: "Complete Registration", ja: "保証登録を完了する", de: "Registrierung abschließen", fr: "Valider l'enregistrement", es: "Completar registro", it: "Completa registrazione" },
    "保固條款與貼心提醒": { en: "Warranty Terms & Notes", ja: "保証規約およびご注意", de: "Garantiehinweise", fr: "Conditions de garantie", es: "Términos de garantía", it: "Termini di garanzia" },
    "線上 RMA 報修與技術檢測申請": { en: "Online RMA & Technical Inspection Request", ja: "オンラインRMA修理・技術点検申請", de: "Online-RMA & Prüfungsantrag", fr: "Demande RMA et diagnostic technique", es: "Solicitud RMA e Inspección Técnica", it: "Richiesta RMA e Verifica Tecnica" },
    "申請人姓名 *": { en: "Applicant Name *", ja: "申請者氏名 *", de: "Name *", fr: "Nom du demandeur *", es: "Nombre *", it: "Nome richiedente *" },
    "聯絡手機 *": { en: "Mobile Phone *", ja: "携帯電話番号 *", de: "Mobiltelefon *", fr: "Téléphone portable *", es: "Teléfono móvil *", it: "Cellulare *" },
    "報修型號與 S/N *": { en: "Model & Serial Number *", ja: "対象型番・シリアル番号 *", de: "Modell & Seriennummer *", fr: "Modèle & N° de série *", es: "Modelo y S/N *", it: "Modello e S/N *" },
    "故障現象類別": { en: "Issue Category", ja: "症状カテゴリ", de: "Fehlerkategorie", fr: "Type de problème", es: "Tipo de problema", it: "Categoria problema" },
    "詳細故障狀況與收件地址 *": { en: "Issue Description & Return Address *", ja: "症状の詳細・返送先ご住所 *", de: "Fehlerbeschreibung & Rücksendeadresse *", fr: "Description et adresse de retour *", es: "Descripción y dirección de retorno *", it: "Descrizione e indirizzo di reso *" },
    "取得 RMA 報修單號": { en: "Generate RMA Number", ja: "RMA受付番号を発行する", de: "RMA-Nummer anfordern", fr: "Générer un n° RMA", es: "Obtener número RMA", it: "Ottieni numero RMA" },
    "RMA 送修寄件資訊": { en: "RMA Shipping Information", ja: "RMA修理品 送付先情報", de: "RMA-Versandadresse", fr: "Adresse d'expédition RMA", es: "Dirección de envío RMA", it: "Indirizzo spedizione RMA" },
    "全球銷售據點 Global Sales & Distribution": { en: "Global Sales & Distribution", ja: "グローバル販売拠点・代理店ネットワーク", de: "Globales Vertriebsnetz", fr: "Ventes et Distribution Mondiales", es: "Ventas y Distribución Global", it: "Vendite e Distribuzione Globale" },
    // Footer Headings & Links
    "關於我們": { en: "About Us", ja: "企業情報", de: "Über uns", fr: "À propos", es: "Sobre nosotros", it: "Chi siamo" },
    "支援與服務": { en: "Support & Service", ja: "サポート", de: "Support & Service", fr: "Support & Service", es: "Soporte y Servicio", it: "Supporto e Servizi" },
    "產品系列": { en: "Products", ja: "製品ラインアップ", de: "Produkte", fr: "Produits", es: "Productos", it: "Prodotti" },
    "資源中心": { en: "Resources", ja: "公式チャンネル", de: "Ressourcen", fr: "Ressources", es: "Recursos", it: "Risorse" },
    "全球銷售據點": { en: "Where to Buy", ja: "販売拠点", de: "Vertrieb", fr: "Points de vente", es: "Dónde Comprar", it: "Dove Acquistare" },
    "首頁": { en: "Home", ja: "ホーム", de: "Startseite", fr: "Accueil", es: "Inicio", it: "Home" },
    "關於 KISS QUIET": { en: "About Kiss Quiet", ja: "Kiss Quietについて", de: "Über Kiss Quiet", fr: "À propos de Kiss Quiet", es: "Sobre Kiss Quiet", it: "Su Kiss Quiet" },
    "原廠保固政策": { en: "Official Warranty Policy", ja: "メーカー保証規定", de: "Herstellergarantie", fr: "Politique de garantie", es: "Política de garantía", it: "Politica di garanzia" },
    "RMA 技術支援": { en: "RMA & Tech Support", ja: "RMA・技術サポート", de: "RMA & Support", fr: "Support RMA", es: "Soporte RMA", it: "Supporto RMA" },
    "品牌歷程": { en: "Brand Story", ja: "ブランド沿革", de: "Markengeschichte", fr: "Notre Histoire", es: "Historia de Marca", it: "Storia del Brand" },
    "聯絡我們": { en: "Contact Us", ja: "お問い合わせ", de: "Kontakt", fr: "Contact", es: "Contacto", it: "Contatti" },
    "保固政策": { en: "Warranty Policy", ja: "保証規定", de: "Garantie", fr: "Garantie", es: "Garantía", it: "Garanzia" },
    "經銷詢價": { en: "Distributor Inquiry", ja: "代理店お問い合わせ", de: "Händleranfrage", fr: "Distributeurs", es: "Distribuidores", it: "Rivenditori" },
    "PSU 瓦數計算機": { en: "PSU Wattage Calculator", ja: "電源容量計算ツール", de: "Netzteil-Rechner", fr: "Calculateur PSU", es: "Calculadora PSU", it: "Calcolatore PSU" },
    "產品保固註冊": { en: "Product Registration", ja: "製品保証登録", de: "Garantieregistrierung", fr: "Enregistrement Garantie", es: "Registro de Garantía", it: "Registrazione Garanzia" },
    "電源供應器": { en: "Power Supplies", ja: "PC電源ユニット", de: "Netzteile", fr: "Alimentations", es: "Fuentes de Poder", it: "Alimentatori" },
    "LED 照明": { en: "LED Lighting", ja: "LED照明", de: "LED-Beleuchtung", fr: "Éclairage LED", es: "Iluminación LED", it: "Illuminazione LED" },
    "LED 節能照明": { en: "ECO LED Lighting", ja: "ECO LED照明", de: "ECO LED-Beleuchtung", fr: "Éclairage LED ECO", es: "Iluminación LED ECO", it: "Illuminazione LED ECO" },
    "亞洲 Asia": { en: "Asia", ja: "アジア", de: "Asien", fr: "Asie", es: "Asia", it: "Asia" },
    "歐洲 Europe": { en: "Europe", ja: "ヨーロッパ", de: "Europa", fr: "Europe", es: "Europa", it: "Europa" },
    "美洲 Americas": { en: "Americas", ja: "アメリカ大陸", de: "Amerika", fr: "Amériques", es: "América", it: "Americhe" },
    "非洲 Africa": { en: "Africa", ja: "アフリカ", de: "Afrika", fr: "Afrique", es: "África", it: "Africa" },
    "大洋洲 Oceania": { en: "Oceania", ja: "オセアニア", de: "Ozeanien", fr: "Océanie", es: "Oceanía", it: "Oceania" },
    "台灣 Taiwan": { en: "Taiwan", ja: "台湾", de: "Taiwan", fr: "Taïwan", es: "Taiwán", it: "Taiwan" },
    "韓國 South Korea": { en: "South Korea", ja: "韓国", de: "Südkorea", fr: "Corée du Sud", es: "Corea del Sur", it: "Corea del Sud" },
    "日本 Japan": { en: "Japan", ja: "日本", de: "Japan", fr: "Japon", es: "Japón", it: "Giappone" },
    "德國 Germany": { en: "Germany", ja: "ドイツ", de: "Deutschland", fr: "Allemagne", es: "Alemania", it: "Germania" },
    // About Page
    "探索更多 →": { en: "Explore More →", ja: "詳しく見る →", de: "Mehr erfahren →", fr: "En savoir plus →", es: "Explorar más →", it: "Scopri di più →" },
    "探索更多 ›": { en: "Explore More ›", ja: "詳しく見る ›", de: "Mehr erfahren ›", fr: "En savoir plus ›", es: "Explorar más ›", it: "Scopri di più ›" },
    "探索我們的產品": { en: "EXPLORE OUR PRODUCTS", ja: "製品ラインアップ", de: "UNSERE PRODUKTE ENTDECKEN", fr: "DÉCOUVREZ NOS PRODUITS", es: "EXPLORA NUESTROS PRODUCTOS", it: "ESPLORA I NOSTRI PRODOTTI" },
    "全面融合電競光影、頂部打光與鏡面反射，全系列產品": {
      en: "Next-gen ATX 3.1 power supplies and ECO LED lighting engineered for gamers and professionals.",
      ja: "次世代ATX 3.1電源ユニットとECO LED照明の全ラインアップを一目でご覧いただけます。",
      de: "ATX 3.1 Netzteile der nächsten Generation & ECO LED-Beleuchtung auf einen Blick.",
      fr: "Alimentations ATX 3.1 nouvelle génération et éclairage LED ECO en un coup d'œil.",
      es: "Fuentes ATX 3.1 de nueva generación e iluminación LED ECO de un vistazo.",
      it: "Alimentatori ATX 3.1 di nuova generazione e illuminazione LED ECO a colpo d'occhio."
    },
    "裝機瓦數試算": { en: "PSU Wattage Calculator", ja: "電源容量シミュレーター", de: "Netzteil-Rechner", fr: "Calculateur PSU", es: "Calculadora PSU", it: "Calcolatore PSU" },
    "KISS QUIET 焦點產品": { en: "KISS QUIET HIGHLIGHTS", ja: "KISS QUIET 注目製品", de: "KISS QUIET HIGHLIGHTS", fr: "PRODUITS PHARES KISS QUIET", es: "DESTACADOS KISS QUIET", it: "IN EVIDENZA KISS QUIET" },
    "探索更多 ›": { en: "Explore More ›", ja: "詳しく見る ›", de: "MEHR ERFAHREN ›", fr: "EN SAVOIR PLUS ›", es: "EXPLORAR MÁS ›", it: "SCOPRI DI PIÙ ›" },
    "查看全部產品總覽 ›": { en: "VIEW ALL PRODUCTS ›", ja: "すべての製品を見る ›", de: "ALLE PRODUKTE ANSEHEN ›", fr: "VOIR TOUS LES PRODUITS ›", es: "VER TODOS LOS PRODUCTOS ›", it: "VEDI TUTTI I PRODOTTI ›" },
    "註冊": { en: "SIGN UP", ja: "登録する", de: "ANMELDEN", fr: "S'INSCRIRE", es: "SUSCRIBIRSE", it: "ISCRIVITI" },
    "AIBARZA 鈦金牌 1616W": { en: "AIBARZA Titanium 1616W", ja: "AIBARZA Titanium 1616W", de: "AIBARZA Titanium 1616W", fr: "AIBARZA Titanium 1616W", es: "AIBARZA Titanium 1616W", it: "AIBARZA Titanium 1616W" },
    "ATX 3.1 & PCIe 5.1 · MIT 雙鈦金 AI 旗艦": {
      en: "ATX 3.1 & PCIe 5.1 · Made in Taiwan Dual-Titanium AI Flagship",
      ja: "ATX 3.1 & PCIe 5.1 · 台湾製デュアルTitanium AIフラッグシップ",
      de: "ATX 3.1 & PCIe 5.1 · Made in Taiwan Dual-Titanium AI-Flaggschiff",
      fr: "ATX 3.1 & PCIe 5.1 · Double Titanium AI Fabriqué à Taïwan",
      es: "ATX 3.1 & PCIe 5.1 · Buque Insignia IA Doble Titanium MIT",
      it: "ATX 3.1 & PCIe 5.1 · Flagship IA Doppio Titanium Made in Taiwan"
    },
    "ARES 白金牌 1000W–1300W": { en: "ARES Platinum 1000W–1300W", ja: "ARES Platinum 1000W–1300W", de: "ARES Platinum 1000W–1300W", fr: "ARES Platinum 1000W–1300W", es: "ARES Platinum 1000W–1300W", it: "ARES Platinum 1000W–1300W" },
    "ATX 3.1 & PCIe 5.1 · 白金牌全模組壓紋扁線 · 10 年保固": {
      en: "ATX 3.1 & PCIe 5.1 · Platinum Full-Modular Embossed Cables · 10-Year Warranty",
      ja: "ATX 3.1 & PCIe 5.1 · Platinum フルモジュラーエンボスケーブル · 10年保証",
      de: "ATX 3.1 & PCIe 5.1 · Platinum Vollmodular Geprägte Kabel · 10 Jahre Garantie",
      fr: "ATX 3.1 & PCIe 5.1 · Platinum Modulaire Câbles Gaufrés · Garantie 10 ans",
      es: "ATX 3.1 & PCIe 5.1 · Platinum Full-Modular Cables Gofrados · 10 Años Garantía",
      it: "ATX 3.1 & PCIe 5.1 · Platinum Modulare Cavi Goffrati · Garanzia 10 Anni"
    },
    "SILENT G3 金牌全模組 650W–1000W": {
      en: "SILENT G3 Gold Full-Modular 650W–1000W",
      ja: "SILENT G3 Gold フルモジュラー 650W–1000W",
      de: "SILENT G3 Gold Vollmodular 650W–1000W",
      fr: "SILENT G3 Gold Modulaire 650W–1000W",
      es: "SILENT G3 Gold Full-Modular 650W–1000W",
      it: "SILENT G3 Gold Modulare 650W–1000W"
    },
    "ATX 3.1 & PCIe 5.1 全模組 · 650W–1000W · 7 年 / 10 年保固": {
      en: "ATX 3.1 & PCIe 5.1 Full-Modular · 650W–1000W · 7 / 10-Year Warranty",
      ja: "ATX 3.1 & PCIe 5.1 フルモジュラー · 650W–1000W · 7年 / 10年保証",
      de: "ATX 3.1 & PCIe 5.1 Vollmodular · 650W–1000W · 7 / 10 Jahre Garantie",
      fr: "ATX 3.1 & PCIe 5.1 Modulaire · 650W–1000W · Garantie 7 / 10 ans",
      es: "ATX 3.1 & PCIe 5.1 Full-Modular · 650W–1000W · 7 / 10 Años Garantía",
      it: "ATX 3.1 & PCIe 5.1 Modulare · 650W–1000W · Garanzia 7 / 10 Anni"
    },
    "SILENT GX3 金牌直出壓紋 (650W–850W)": {
      en: "SILENT GX3 Gold Embossed Cable (650W–850W)",
      ja: "SILENT GX3 Gold エンボスケーブル (650W–850W)",
      de: "SILENT GX3 Gold Geprägte Kabel (650W–850W)",
      fr: "SILENT GX3 Gold Câbles Gaufrés (650W–850W)",
      es: "SILENT GX3 Gold Cables Gofrados (650W–850W)",
      it: "SILENT GX3 Gold Cavi Goffrati (650W–850W)"
    },
    "80 PLUS 金牌直出壓紋線 · 黑白雙色 · 5 年保固": {
      en: "80 PLUS Gold Embossed Cable · Black & White · 5-Year Warranty",
      ja: "80 PLUS Gold エンボスケーブル · ブラック/ホワイト · 5年保証",
      de: "80 PLUS Gold Geprägte Kabel · Schwarz & Weiß · 5 Jahre Garantie",
      fr: "80 PLUS Gold Câbles Gaufrés · Noir & Blanc · Garantie 5 ans",
      es: "80 PLUS Gold Cables Gofrados · Blanco y Negro · 5 Años Garantía",
      it: "80 PLUS Gold Cavi Goffrati · Nero e Bianco · Garanzia 5 Anni"
    },
    "SILENT G3 金牌全模組 650W–1000W 黑白雙色 ATX 3.1 & PCIe 5.1：原生 90° H++ 接頭與 7 年 / 10 年保固": {
      en: "SILENT G3 Gold Full-Modular 650W–1000W Black & White ATX 3.1 & PCIe 5.1: Native 90° H++ Connector & 7 / 10-Year Warranty",
      ja: "SILENT G3 Gold フルモジュラー 650W–1000W ATX 3.1 & PCIe 5.1：ネイティブ90° H++コネクタ・7年/10年保証",
      de: "SILENT G3 Gold Vollmodular 650W–1000W ATX 3.1 & PCIe 5.1: Nativer 90° H++-Anschluss & 7 / 10 Jahre Garantie",
      fr: "SILENT G3 Gold Modulaire 650W–1000W ATX 3.1 & PCIe 5.1 : Connecteur 90° H++ natif & Garantie 7 / 10 ans",
      es: "SILENT G3 Gold Full-Modular 650W–1000W ATX 3.1 & PCIe 5.1: Conector 90° H++ nativo y Garantía de 7 / 10 Años",
      it: "SILENT G3 Gold Modulare 650W–1000W ATX 3.1 & PCIe 5.1: Connettore nativo 90° H++ e Garanzia 7 / 10 Anni"
    },
    "AIBARZA 1616W MIT：TI MCU 全數位調控與 GaN 雙鈦金極致架構": {
      en: "AIBARZA 1616W MIT: Full-Digital TI MCU Control & Dual-Titanium GaN Architecture",
      ja: "AIBARZA 1616W MIT：TI MCU フルデジタル制御＆GaN デュアルTitanium構造",
      de: "AIBARZA 1616W MIT: Digitale TI MCU-Steuerung & Dual-Titanium GaN-Architektur",
      fr: "AIBARZA 1616W MIT : Contrôle numérique TI MCU & Architecture GaN Double Titanium",
      es: "AIBARZA 1616W MIT: Control Digital TI MCU y Arquitectura GaN Doble Titanium",
      it: "AIBARZA 1616W MIT: Controllo Digitale TI MCU e Architettura GaN Doppio Titanium"
    },
    "MEGA-B II (450W–750W)：全日系電解電容 5 年原廠保固": {
      en: "MEGA-B II (450W–750W): 100% Japanese Capacitors & 5-Year Official Warranty",
      ja: "MEGA-B II (450W–750W)：オール日本製コンデンサ採用・5年メーカー保証",
      de: "MEGA-B II (450W–750W): 100% Japanische Kondensatoren & 5 Jahre Herstellergarantie",
      fr: "MEGA-B II (450W–750W) : Condensateurs 100% Japonais & Garantie 5 ans",
      es: "MEGA-B II (450W–750W): Condensadores 100% Japoneses y 5 Años de Garantía",
      it: "MEGA-B II (450W–750W): Condensatori 100% Giapponesi e Garanzia 5 Anni"
    },
    "微波感應 LED 投光燈：全鋁鰭高效散熱 · 智慧微波感應照明": {
      en: "IP66 Microwave Sensor LED Floodlight: Die-Cast Aluminum Cooling & Smart Microwave Detection",
      ja: "IP66 マイクロ波センサーLED投光器：高放熱アルミボディ＆スマートマイクロ波感知",
      de: "IP66 Mikrowellen-Sensor LED-Fluter: Aluminium-Kühlstruktur & Intelligenter Mikrowellensensor",
      fr: "Projecteur LED à Détecteur Micro-ondes IP66 : Refroidissement Aluminium & Détection Micro-ondes",
      es: "Foco LED con Sensor de Microondas IP66: Disipación en Aluminio y Detección Microondas",
      it: "Faro LED con Sensore a Microonde IP66: Dissipazione in Alluminio e Rilevamento Microonde"
    },
    "全系列 LED 照明燈具：吸頂燈 · 平板燈 · 投光燈 · 軌道燈 · 燈泡 · 燈管": {
      en: "Complete ECO LED Lighting: Ceiling · Panel · Floodlight · Track · Bulb · Tube",
      ja: "ECO LED照明フルラインアップ：シーリング・パネル・投光器・スポット・電球・直管",
      de: "Komplette ECO LED-Beleuchtung: Decken · Panel · Fluter · Schiene · Lampen · Röhren",
      fr: "Gamme Complète LED ECO : Plafonniers · Dalles · Projecteurs · Rails · Ampoules · Tubes",
      es: "Gama Completa LED ECO: Plafones · Paneles · Focos · Riel · Bombillas · Tubos",
      it: "Gamma Completa LED ECO: Plafoniere · Pannelli · Fari · Binario · Lampadine · Tubi"
    },
    "德國 ECO 節能理念 · 台灣精密電源與照明工藝": {
      en: "German ECO Engineering · Precision Power & LED Craftsmanship from Taiwan",
      ja: "ドイツECO省エネ理念 × 台湾の精密電源・LED照明テクノロジー",
      de: "Deutsche ECO-Philosophie · Präzise Stromversorgung & LED-Technik aus Taiwan",
      fr: "Philosophie ECO Allemande · Ingénierie Alimentation & LED de Taïwan",
      es: "Filosofía ECO Alemana · Ingeniería de Precisión en Fuentes y LED",
      it: "Filosofia ECO Tedesca · Ingegneria Alimentatori e LED da Taiwan"
    },
    // Sort & PSU Calculator Options
    "最新的": { en: "Newest", ja: "新着順", de: "Neueste", fr: "Plus récents", es: "Más recientes", it: "Più recenti" },
    "最舊的": { en: "Oldest", ja: "古い順", de: "Älteste", fr: "Plus anciens", es: "Más antiguos", it: "Meno recenti" },
    "字母順序 (A-Z)": { en: "Alphabetical (A-Z)", ja: "アルファベット順 (A-Z)", de: "Alphabetisch (A-Z)", fr: "Alphabétique (A-Z)", es: "Alfabético (A-Z)", it: "Alfabetico (A-Z)" },
    "字母順序 (Z-A)": { en: "Alphabetical (Z-A)", ja: "アルファベット逆順 (Z-A)", de: "Alphabetisch (Z-A)", fr: "Alphabétique (Z-A)", es: "Alfabético (Z-A)", it: "Alfabetico (Z-A)" },
    "處理器 (CPU)": { en: "Processor (CPU)", ja: "プロセッサ (CPU)", de: "Prozessor (CPU)", fr: "Processeur (CPU)", es: "Procesador (CPU)", it: "Processore (CPU)" },
    "顯示卡 (GPU)": { en: "Graphics Card (GPU)", ja: "グラフィックボード (GPU)", de: "Grafikkarte (GPU)", fr: "Carte Graphique (GPU)", es: "Tarjeta Gráfica (GPU)", it: "Scheda Video (GPU)" },
    "水冷與風扇擴充": { en: "AIO Cooler & Fans", ja: "水冷・ファン拡張", de: "Wasserkühlung & Lüfter", fr: "Watercooling & Ventilateurs", es: "Refrigeración Líquida y Ventiladores", it: "Raffreddamento a Liquido e Ventole" },
    "安全餘裕": { en: "Safety Headroom", ja: "安全マージン", de: "Sicherheitsreserve", fr: "Marge de sécurité", es: "Margen de seguridad", it: "Margine di sicurezza" },
    "入門級 (65W)": { en: "Entry Level (65W)", ja: "エントリー (65W)", de: "Einstieg (65W)", fr: "Entrée de gamme (65W)", es: "Nivel Básico (65W)", it: "Base (65W)" },
    "主流遊戲 (125W)": { en: "Mainstream Gaming (125W)", ja: "メインストリーム (125W)", de: "Mainstream-Gaming (125W)", fr: "Gaming Standard (125W)", es: "Gaming Estándar (125W)", it: "Gaming Mainstream (125W)" },
    "高階旗艦 (253W)": { en: "High-End Flagship (253W)", ja: "ハイエンド (253W)", de: "High-End Flaggschiff (253W)", fr: "Haut de gamme (253W)", es: "Gama Alta (253W)", it: "Fascia Alta (253W)" },
    "工作站 (350W+)": { en: "Workstation (350W+)", ja: "ワークステーション (350W+)", de: "Workstation (350W+)", fr: "Station de travail (350W+)", es: "Estación de trabajo (350W+)", it: "Workstation (350W+)" },
    "內顯 (~50W)": { en: "Integrated GPU (~50W)", ja: "内蔵GPU (~50W)", de: "Integrierte GPU (~50W)", fr: "GPU Intégré (~50W)", es: "GPU Integrada (~50W)", it: "GPU Integrata (~50W)" },
    "主流 RTX 4060 / 5060 (~160W)": { en: "Mainstream RTX 4060 / 5060 (~160W)", ja: "ミドルレンジ RTX 4060 / 5060 (~160W)", de: "Mainstream RTX 4060 / 5060 (~160W)", fr: "Milieu de gamme RTX 4060 / 5060 (~160W)", es: "Gama Media RTX 4060 / 5060 (~160W)", it: "Fascia Media RTX 4060 / 5060 (~160W)" },
    "中高階 RTX 4070 Ti / 5070 Ti (~285W)": { en: "Performance RTX 4070 Ti / 5070 Ti (~285W)", ja: "ハイパフォーマンス RTX 4070 Ti / 5070 Ti (~285W)", de: "Performance RTX 4070 Ti / 5070 Ti (~285W)", fr: "Performance RTX 4070 Ti / 5070 Ti (~285W)", es: "Rendimiento RTX 4070 Ti / 5070 Ti (~285W)", it: "Alte Prestazioni RTX 4070 Ti / 5070 Ti (~285W)" },
    "旗艦 RTX 4090 / 5090 (~450W+)": { en: "Flagship RTX 4090 / 5090 (~450W+)", ja: "フラッグシップ RTX 4090 / 5090 (~450W+)", de: "Flaggschiff RTX 4090 / 5090 (~450W+)", fr: "Fleuron RTX 4090 / 5090 (~450W+)", es: "Tope de Gama RTX 4090 / 5090 (~450W+)", it: "Flagship RTX 4090 / 5090 (~450W+)" },
    "多卡 AI 工作站 (~900W+)": { en: "Multi-GPU AI Workstation (~900W+)", ja: "マルチGPU AIワークステーション (~900W+)", de: "Multi-GPU AI-Workstation (~900W+)", fr: "Station IA Multi-GPU (~900W+)", es: "Estación IA Multi-GPU (~900W+)", it: "Workstation IA Multi-GPU (~900W+)" },
    "標準 (45W)": { en: "Standard (45W)", ja: "標準 (45W)", de: "Standard (45W)", fr: "Standard (45W)", es: "Estándar (45W)", it: "Standard (45W)" },
    "360 水冷 + RGB (85W)": { en: "360mm AIO + RGB (85W)", ja: "360mm水冷 + RGB (85W)", de: "360mm AIO + RGB (85W)", fr: "Watercooling 360 + RGB (85W)", es: "Refrigeración 360 + RGB (85W)", it: "AIO 360 + RGB (85W)" },
    "滿載擴充 (140W)": { en: "Full Expansion (140W)", ja: "フル拡張 (140W)", de: "Vollausbau (140W)", fr: "Extension complète (140W)", es: "Expansión completa (140W)", it: "Espansione completa (140W)" },
    "標準 (×1.25)": { en: "Standard (×1.25)", ja: "標準 (×1.25)", de: "Standard (×1.25)", fr: "Standard (×1.25)", es: "Estándar (×1.25)", it: "Standard (×1.25)" },
    "靜音最佳點 (×1.35)": { en: "Silent Sweet Spot (×1.35)", ja: "静音最適ポイント (×1.35)", de: "Leise-Optimum (×1.35)", fr: "Point silencieux optimal (×1.35)", es: "Punto óptimo silencioso (×1.35)", it: "Punto silenzioso ottimale (×1.35)" },
    "極限超頻 (×1.50)": { en: "Extreme OC (×1.50)", ja: "極限オーバークロック (×1.50)", de: "Extremes OC (×1.50)", fr: "Overclocking extrême (×1.50)", es: "Overclock extremo (×1.50)", it: "Overclock estremo (×1.50)" },
    "查看規格內頁": { en: "View Full Specs", ja: "製品仕様を見る", de: "Technische Daten", fr: "Voir les spécifications", es: "Ver especificaciones", it: "Vedi specifiche" },
    "查看規格": { en: "View Specs", ja: "製品仕様を見る", de: "Technische Daten", fr: "Voir les spécifications", es: "Ver especificaciones", it: "Vedi specifiche" },
    "聯絡詢價 / 保固註冊": { en: "Inquiry / Warranty Registration", ja: "お問い合わせ・保証登録", de: "Anfrage / Garantieregistrierung", fr: "Contact / Garantie", es: "Consulta / Registro Garantía", it: "Contatto / Garanzia" },
    "產品詳情與原廠規格介紹": { en: "Product Overview & Official Specifications", ja: "製品詳細・公式スペック紹介", de: "Produktdetails & Technische Daten", fr: "Présentation & Spécifications Officielles", es: "Detalles y Especificaciones Oficiales", it: "Dettagli e Specifiche Ufficiali" },
    "規格": { en: "Specifications", ja: "製品仕様", de: "Technische Daten", fr: "Spécifications", es: "Especificaciones", it: "Specifiche" },
    "下載": { en: "Downloads", ja: "ダウンロード", de: "Downloads", fr: "Téléchargements", es: "Descargas", it: "Download" },
    "產品官方規格簡報與專案報價支援": { en: "Official Product Datasheets & Project Quote Support", ja: "公式スペック資料・法人お見積りサポート", de: "Offizielle Datenblätter & Projektangebote", fr: "Fiches techniques officielles & devis projets", es: "Fichas técnicas oficiales y cotizaciones", it: "Schede tecniche ufficiali e preventivi" },
    "聯繫索取完整型錄": { en: "Request Full Catalog", ja: "総合カタログを請求する", de: "Gesamtkatalog anfordern", fr: "Demander le catalogue", es: "Solicitar catálogo completo", it: "Richiedi catalogo completo" },
    "LED 照明全系列": { en: "Complete ECO LED Lighting Lineup", ja: "ECO LED照明 フルラインアップ", de: "Komplette ECO LED-Beleuchtung", fr: "Gamme Complète d'Éclairage LED ECO", es: "Gama Completa de Iluminación LED ECO", it: "Gamma Completa Illuminazione LED ECO" },
    "選擇瓦數規格（點擊切換實機圖與規格）：": { en: "Select Wattage (click to switch photo & specs):", ja: "ワット数を選択（クリックで画像・仕様を切替）：", de: "Leistung wählen (für Foto & Daten klicken):", fr: "Choisir la puissance (cliquer pour voir les specs) :", es: "Seleccionar potencia (clic para ver foto y datos):", it: "Seleziona potenza (clicca per foto e specifiche):" },
    "選擇長度規格（點擊切換實機圖與規格）：": { en: "Select Length (click to switch photo & specs):", ja: "長さを選択（クリックで画像・仕様を切替）：", de: "Länge wählen (für Foto & Daten klicken):", fr: "Choisir la longueur (cliquer pour voir les specs) :", es: "Seleccionar longitud (clic para ver foto y datos):", it: "Seleziona lunghezza (clicca per foto e specifiche):" },
    "聯絡採購 / 詢價": { en: "Inquire / Order", ja: "お問い合わせ・お見積り", de: "Anfrage / Kauf", fr: "Contact / Devis", es: "Consultar / Comprar", it: "Richiedi / Acquista" },
    "功能特色": { en: "Features", ja: "主な特長", de: "Funktionen", fr: "Caractéristiques", es: "Características", it: "Caratteristiche" },
    "產品詳情圖資": { en: "Product Gallery & Specs", ja: "製品詳細・ビジュアル", de: "Produktdetails & Banner", fr: "Présentation & Galerie", es: "Detalles y Galería", it: "Dettagli e Galleria" },
    "支援與保固": { en: "Support & Warranty", ja: "サポート・保証", de: "Support & Garantie", fr: "Support & Garantie", es: "Soporte y Garantía", it: "Supporto e Garanzia" },
    "// 官方規格與架構詳情": { en: "// OFFICIAL SPECIFICATIONS & ARCHITECTURE", ja: "// 公式スペック＆設計アーキテクチャ", de: "// OFFIZIELLE SPEZIFIKATIONEN & ARCHITEKTUR", fr: "// SPÉCIFICATIONS OFFICIELLES & ARCHITECTURE", es: "// ESPECIFICACIONES OFICIALES Y ARQUITECTURA", it: "// SPECIFICHE UFFICIALI E ARCHITETTURA" },
    // ROG PSU & LED Catalog Pages (rog-psu.html & rog-led.html)
    "電源供應器全系列": { en: "Full Power Supply Lineup", ja: "PC電源ユニット全ラインナップ", de: "Komplette Netzteil-Serie", fr: "Gamme Complète d'Alimentations", es: "Gama Completa de Fuentes PSU", it: "Gamma Completa Alimentatori" },
    "AI PSU 瓦數試算": { en: "AI PSU Wattage Calculator", ja: "AI 電源容量シミュレーター", de: "AI Netzteil-Rechner", fr: "Calculateur PSU IA", es: "Calculadora PSU IA", it: "Calcolatore PSU IA" },
    "輸出瓦數：全部": { en: "Wattage: All", ja: "出力ワット数：すべて", de: "Leistung: Alle", fr: "Puissance : Toutes", es: "Potencia: Todas", it: "Potenza: Tutte" },
    "1000W 以上旗艦": { en: "1000W+ Flagship", ja: "1000W以上 フラッグシップ", de: "1000W+ Flaggschiff", fr: "1000W+ Flagship", es: "1000W+ Flagship", it: "1000W+ Flagship" },
    "650W – 850W 主流電競": { en: "650W – 850W Mainstream Gaming", ja: "650W – 850W ゲーミング主力", de: "650W – 850W Gaming-Klasse", fr: "650W – 850W Gaming", es: "650W – 850W Gaming", it: "650W – 850W Gaming" },
    "550W – 650W 裝機入門": { en: "550W – 650W Entry & Mainstream", ja: "550W – 650W スタンダード", de: "550W – 650W Einstiegsklasse", fr: "550W – 650W Standard", es: "550W – 650W Estándar", it: "550W – 650W Standard" },
    "80 PLUS 認證：全部": { en: "80 PLUS Rating: All", ja: "80 PLUS 認証：すべて", de: "80 PLUS Zertifizierung: Alle", fr: "Certification 80 PLUS : Toutes", es: "Certificación 80 PLUS: Todas", it: "Certificazione 80 PLUS: Tutte" },
    "80 PLUS Titanium 雙鈦金": { en: "80 PLUS Titanium Dual-Cert", ja: "80 PLUS Titanium デュアルチタン", de: "80 PLUS Titanium Dual-Zert.", fr: "80 PLUS Titanium Double", es: "80 PLUS Titanium Doble", it: "80 PLUS Titanium Doppio" },
    "80 PLUS Platinum 白金牌": { en: "80 PLUS Platinum", ja: "80 PLUS Platinum プラチナ", de: "80 PLUS Platinum", fr: "80 PLUS Platinum", es: "80 PLUS Platinum", it: "80 PLUS Platinum" },
    "80 PLUS Gold 金牌": { en: "80 PLUS Gold", ja: "80 PLUS Gold ゴールド", de: "80 PLUS Gold", fr: "80 PLUS Gold", es: "80 PLUS Gold", it: "80 PLUS Gold" },
    "80 PLUS Bronze 銅牌": { en: "80 PLUS Bronze", ja: "80 PLUS Bronze ブロンズ", de: "80 PLUS Bronze", fr: "80 PLUS Bronze", es: "80 PLUS Bronze", it: "80 PLUS Bronze" },
    "線材設計：全部": { en: "Cable Type: All", ja: "ケーブル仕様：すべて", de: "Kabeldesign: Alle", fr: "Câblage : Tous", es: "Cableado: Todos", it: "Cablaggio: Tutti" },
    "全模組化壓紋線": { en: "Full-Modular Embossed Cables", ja: "フルモジュラー・エンボスケーブル", de: "Vollmodulare geprägte Kabel", fr: "100% Modulaire Câbles Gaufrés", es: "Full-Modular Cables Gofrados", it: "Full-Modular Cavi Goffrati" },
    "高穩定直出扁線": { en: "Non-Modular Flat / Embossed Cables", ja: "高安定直付けフラットケーブル", de: "Direktanschluss-Flachkabel", fr: "Câbles Plats Directs", es: "Cables Planos Directos", it: "Cavi Piatti Diretti" },
    "篩選產品": { en: "Filter Products", ja: "製品を絞り込む", de: "Produkte filtern", fr: "Filtrer les produits", es: "Filtrar productos", it: "Filtra prodotti" },
    "查看規格": { en: "View Specs", ja: "仕様を見る", de: "Spezifikationen", fr: "Voir les specs", es: "Ver especificaciones", it: "Vedi specifiche" },
    "焦點產品": { en: "HIGHLIGHTS", ja: "注目製品", de: "HIGHLIGHTS", fr: "PRODUITS PHARES", es: "PRODUCTOS DESTACADOS", it: "PRODOTTI IN EVIDENZA" },
    "官方 LED 照明全系列 · 完整同步收錄": { en: "Official LED Lighting Lineup · Full Catalog", ja: "公式 LED 照明全シリーズ収録", de: "Offizielle LED-Serie · Gesamtkatalog", fr: "Catalogue Officiel LED Complet", es: "Catálogo Oficial LED Completo", it: "Catalogo Ufficiale LED Completo" },
    "AIBARZA 鈦金牌 1616W ATX 3.1 & PCIe 5.1": { en: "AIBARZA Titanium 1616W ATX 3.1 & PCIe 5.1", ja: "AIBARZA Titanium 1616W ATX 3.1 & PCIe 5.1", de: "AIBARZA Titanium 1616W ATX 3.1 & PCIe 5.1", fr: "AIBARZA Titanium 1616W ATX 3.1 & PCIe 5.1", es: "AIBARZA Titanium 1616W ATX 3.1 & PCIe 5.1", it: "AIBARZA Titanium 1616W ATX 3.1 & PCIe 5.1" },
    "MIT 雙鈦金 · TI 全數位 AI · 雙 GaN · 雙 12V-2x6 · 10 年保固": { en: "MIT Dual Titanium · TI Digital AI · Dual GaN · 2× 12V-2x6 · 10-Yr Warranty", ja: "台湾製デュアルチタン · TIデジタルAI · デュアルGaN · 2× 12V-2x6 · 10年保証", de: "MIT Dual-Titanium · TI Digital-KI · Dual GaN · 2× 12V-2x6 · 10 J. Garantie", fr: "MIT Double Titanium · TI IA Numérique · Dual GaN · 2× 12V-2x6 · 10 Ans", es: "MIT Doble Titanium · TI IA Digital · Dual GaN · 2× 12V-2x6 · 10 Años", it: "MIT Doppio Titanium · TI IA Digitale · Dual GaN · 2× 12V-2x6 · 10 Anni" },
    "ARES 白金牌 (1000W–1300W)": { en: "ARES Platinum (1000W–1300W)", ja: "ARES Platinum (1000W–1300W)", de: "ARES Platinum (1000W–1300W)", fr: "ARES Platinum (1000W–1300W)", es: "ARES Platinum (1000W–1300W)", it: "ARES Platinum (1000W–1300W)" },
    "ATX 3.1 & PCIe 5.1 · 80 PLUS 白金牌 · 全模組壓紋扁線 · 全日系電容": { en: "ATX 3.1 & PCIe 5.1 · 80 PLUS Platinum · Full-Modular · 100% Japanese Capacitors", ja: "ATX 3.1 & PCIe 5.1 · 80 PLUS Platinum · フルモジュラー · 日本製コンデンサ", de: "ATX 3.1 & PCIe 5.1 · 80 PLUS Platinum · Vollmodular · Japanische Kondensatoren", fr: "ATX 3.1 & PCIe 5.1 · 80 PLUS Platinum · 100% Modulaire · Condensateurs Japonais", es: "ATX 3.1 & PCIe 5.1 · 80 PLUS Platinum · Full-Modular · Condensadores Japoneses", it: "ATX 3.1 & PCIe 5.1 · 80 PLUS Platinum · Full-Modular · Condensatori Giapponesi" },
    "SILENT G3 金牌全模組 (650W–1000W)": { en: "SILENT G3 Gold Full-Modular (650W–1000W)", ja: "SILENT G3 Gold フルモジュラー (650W–1000W)", de: "SILENT G3 Gold Vollmodular (650W–1000W)", fr: "SILENT G3 Gold 100% Modulaire (650W–1000W)", es: "SILENT G3 Gold Full-Modular (650W–1000W)", it: "SILENT G3 Gold Full-Modular (650W–1000W)" },
    "ATX 3.1 雙金牌全模組 · 黑白雙色 · 90° H++ 接頭 · 7 年 / 10 年保固": { en: "ATX 3.1 Dual Gold Full-Modular · Black & White · 90° H++ · 7/10-Yr Warranty", ja: "ATX 3.1 ダブルGoldフルモジュラー · 黒/白 · 90° H++ · 7/10年保証", de: "ATX 3.1 Dual Gold Vollmodular · Schwarz & Weiß · 90° H++ · 7/10 J. Garantie", fr: "ATX 3.1 Double Gold Modulaire · Noir & Blanc · 90° H++ · Garantie 7/10 Ans", es: "ATX 3.1 Doble Gold Modular · Negro y Blanco · 90° H++ · Garantía 7/10 Años", it: "ATX 3.1 Doppio Gold Modulare · Nero e Bianco · 90° H++ · Garanzia 7/10 Anni" },
    "SILENT GX3 80 PLUS 金牌直出 (650W–850W)": { en: "SILENT GX3 80 PLUS Gold (650W–850W)", ja: "SILENT GX3 80 PLUS Gold (650W–850W)", de: "SILENT GX3 80 PLUS Gold (650W–850W)", fr: "SILENT GX3 80 PLUS Gold (650W–850W)", es: "SILENT GX3 80 PLUS Gold (650W–850W)", it: "SILENT GX3 80 PLUS Gold (650W–850W)" },
    "直出壓紋線 · ATX 3.1 雙金牌 · 黑白雙色 · <30mV 超低紋波 · 5 年保固": { en: "Embossed Cables · ATX 3.1 Dual Gold · Black & White · <30mV Ripple · 5-Yr Warranty", ja: "エンボスケーブル · ATX 3.1 ダブルGold · 黒/白 · <30mV低リップル · 5年保証", de: "Geprägte Kabel · ATX 3.1 Dual Gold · Schwarz & Weiß · <30mV Ripple · 5 J. Garantie", fr: "Câbles Gaufrés · ATX 3.1 Double Gold · Noir & Blanc · <30mV · Garantie 5 Ans", es: "Cables Gofrados · ATX 3.1 Doble Gold · Negro y Blanco · <30mV · Garantía 5 Años", it: "Cavi Goffrati · ATX 3.1 Doppio Gold · Nero e Bianco · <30mV · Garanzia 5 Anni" },
    "450W/550W/650W/750W · 80 PLUS 銅牌 · 全日系電解電容 · 5 年保固": { en: "450W/550W/650W/750W · 80 PLUS Bronze · 100% Japanese Capacitors · 5-Yr Warranty", ja: "450W/550W/650W/750W · 80 PLUS Bronze · 日本製コンデンサ · 5年保証", de: "450W/550W/650W/750W · 80 PLUS Bronze · Japanische Kondensatoren · 5 J. Garantie", fr: "450W/550W/650W/750W · 80 PLUS Bronze · Condensateurs Japonais · Garantie 5 Ans", es: "450W/550W/650W/750W · 80 PLUS Bronze · Condensadores Japoneses · 5 Años", it: "450W/550W/650W/750W · 80 PLUS Bronze · Condensatori Giapponesi · 5 Anni" },
    "500W/600W · 日系電容 · 6 大保護 · 3 年保固（1 年換新）": { en: "500W/600W · Japanese Capacitors · 6 Protections · 3-Yr Warranty (1-Yr Replacement)", ja: "500W/600W · 日本製コンデンサ · 6重保護 · 3年保証（1年交換）", de: "500W/600W · Japan. Kondensatoren · 6-fach Schutz · 3 J. Garantie (1 J. Austausch)", fr: "500W/600W · Condensateurs Japonais · 6 Protections · Garantie 3 Ans (Échange 1 An)", es: "500W/600W · Condensadores Japoneses · 6 Protecciones · 3 Años (1 Año Reemplazo)", it: "500W/600W · Condensatori Giapponesi · 6 Protezioni · 3 Anni (1 Anno Sostituzione)" },
  };

  // Ordered phrase replacement glossary for product names, subtitles, highlights, and specs
  const GLOSSARY = [
    ["（微波感應）", { en: "(Microwave Sensor)", ja: "（マイクロ波センサー）", de: "(Mikrowellen-Sensor)", fr: "(Détecteur Micro-ondes)", es: "(Sensor de Microondas)", it: "(Sensore a Microonde)" }],
    ["（旗艦白光）", { en: "(Flagship 6000K White)", ja: "（昼光色 6000K 限定）", de: "(6000K Kaltweiß)", fr: "(Blanc 6000K)", es: "(Blanco 6000K)", it: "(Bianco 6000K)" }],
    ["（旗艦白光限定）", { en: "(Flagship 6000K White Only)", ja: "（昼光色 6000K 限定）", de: "(Nur 6000K Kaltweiß)", fr: "(Blanc 6000K uniquement)", es: "(Solo Blanco 6000K)", it: "(Solo Bianco 6000K)" }],
    ["（單色限定）", { en: "(Single Color Only)", ja: "（単色限定）", de: "(Einzelfarbe)", fr: "(Couleur unique)", es: "(Color único)", it: "(Colore unico)" }],
    ["（白光限定）", { en: "(6000K White Only)", ja: "（昼光色限定）", de: "(Nur Kaltweiß)", fr: "(Blanc uniquement)", es: "(Solo Blanco)", it: "(Solo Bianco)" }],
    ["白光 6000K 限定", { en: "6000K White Only", ja: "昼光色6000K限定", de: "Nur 6000K Weiß", fr: "Blanc 6000K uniquement", es: "Solo Blanco 6000K", it: "Solo Bianco 6000K" }],
    ["質感黑 IP66 LED 防水投光燈", { en: "Matte Black IP66 Waterproof LED Floodlight", ja: "マットブラック IP66 防水LED投光器", de: "Mattschwarzer IP66 LED-Fluter", fr: "Projecteur LED IP66 Noir Mat", es: "Foco LED IP66 Negro Mate", it: "Faro LED IP66 Nero Opaco" }],
    ["質感黑 IP66 LED 防水投射燈", { en: "Matte Black IP66 Waterproof LED Floodlight", ja: "マットブラック IP66 防水LED投光器", de: "Mattschwarzer IP66 LED-Fluter", fr: "Projecteur LED IP66 Noir Mat", es: "Foco LED IP66 Negro Mate", it: "Faro LED IP66 Nero Opaco" }],
    ["IP66 LED 感應投光燈", { en: "IP66 Motion Sensor LED Floodlight", ja: "IP66 人感センサーLED投光器", de: "IP66 Sensor-LED-Fluter", fr: "Projecteur LED IP66 à Détecteur", es: "Foco LED IP66 con Sensor", it: "Faro LED IP66 con Sensore" }],
    ["IP66 防水微波感應 LED 投光燈", { en: "IP66 Microwave Sensor Floodlight", ja: "IP66 防水マイクロ波センサー投光器", de: "IP66 Mikrowellen-Sensor-Fluter", fr: "Projecteur Détecteur Micro-ondes IP66", es: "Foco Sensor de Microondas IP66", it: "Faro Sensore a Microonde IP66" }],
    ["IP66 戶外防水投光燈", { en: "IP66 Outdoor Waterproof Floodlight", ja: "IP66 屋外防水LED投光器", de: "IP66 Außen-Fluter", fr: "Projecteur Extérieur IP66", es: "Foco Exterior IP66", it: "Faro Esterno IP66" }],
    ["IP66 戶外防水防塵", { en: "IP66 Outdoor Waterproof & Dustproof", ja: "IP66 屋外防塵・防水仕様", de: "IP66 Wasser- & Staubdicht", fr: "Étanche IP66 Extérieur", es: "IP66 Resistente al Agua y Polvo", it: "IP66 Impermeabile Esterno" }],
    ["IP66 工業級防水防塵", { en: "IP66 Industrial Waterproof & Dustproof", ja: "IP66 工業グレード防塵・防水", de: "IP66 Industrie-Schutzart", fr: "IP66 Qualité Industrielle", es: "IP66 Grado Industrial", it: "IP66 Grado Industriale" }],
    ["IP66 工業級高效防水防塵", { en: "IP66 Industrial Waterproof & Dustproof", ja: "IP66 工業グレード高耐久防塵防水", de: "IP66 Industrie-Schutzart", fr: "IP66 Haute Étanchéité", es: "IP66 Alta Protección", it: "IP66 Alta Protezione" }],
    ["微波雷達感應 LED 燈管", { en: "Microwave Radar Sensor LED Tube", ja: "マイクロ波レーダー人感LED直管ランプ", de: "Mikrowellen-Radar LED-Röhre", fr: "Tube LED Détecteur Radar", es: "Tubo LED Sensor Radar", it: "Tubo LED Sensore Radar" }],
    ["全鋁鰭散熱 LED 燈泡", { en: "All-Aluminum Fin LED Bulb", ja: "フルアルミ放熱フィンLED電球", de: "Vollalu-Kühlrippen LED-Lampe", fr: "Ampoule LED Ailettes Aluminium", es: "Bombilla LED Aletas de Aluminio", it: "Lampadina LED Alette Alluminio" }],
    ["全鋁散熱 LED 燈泡", { en: "Aluminum Thermal LED Bulb", ja: "アルミ放熱LED電球", de: "Alu-LED-Lampe", fr: "Ampoule LED Aluminium", es: "Bombilla LED Aluminio", it: "Lampadina LED Alluminio" }],
    ["LED 軌道燈（質感黑）", { en: "LED Track Light (Matte Black)", ja: "LEDダクトレールスポットライト（マットブラック）", de: "LED-Stromschienenstrahler (Mattschwarz)", fr: "Spot LED sur Rail (Noir Mat)", es: "Foco LED de Riel (Negro Mate)", it: "Faretto LED Binario (Nero Opaco)" }],
    ["LED 軌道燈", { en: "LED Track Light", ja: "LEDダクトレールスポットライト", de: "LED-Schienenstrahler", fr: "Spot LED sur Rail", es: "Foco LED de Riel", it: "Faretto LED a Binario" }],
    ["質感黑 LED 軌道燈", { en: "Matte Black LED Track Light", ja: "マットブラック LEDスポットライト", de: "Mattschwarzer LED-Schienenstrahler", fr: "Spot LED sur Rail Noir Mat", es: "Foco de Riel LED Negro Mate", it: "Faretto LED Binario Nero Opaco" }],
    ["直下式極薄 LED 平板燈", { en: "Ultra-Slim Backlit LED Panel Light", ja: "直下型ウルトラスリムLEDパネルライト", de: "Ultraschlankes LED-Panel", fr: "Dalle LED Ultra-Fine", es: "Panel LED Ultrafino", it: "Pannello LED Ultrasottile" }],
    ["雪之光 遙控調光調色 LED 吸頂燈", { en: "Snowlight Remote Dimming LED Ceiling Light", ja: "スノーライト リモコン調光調色LEDシーリングライト", de: "Snowlight LED-Deckenleuchte mit Fernbedienung", fr: "Plafonnier LED Snowlight Télécommandé", es: "Plafón LED Snowlight con Control Remoto", it: "Plafoniera LED Snowlight con Telecomando" }],
    ["三防 IP55 防水 LED 吸頂燈", { en: "Tri-Proof IP55 Waterproof LED Ceiling Light", ja: "トリプルプロテクション IP55防水LEDシーリングライト", de: "IP55 Wasserdichte LED-Deckenleuchte", fr: "Plafonnier LED Étanche IP55", es: "Plafón LED Impermeable IP55", it: "Plafoniera LED Impermeabile IP55" }],
    ["山形 LED 吸頂燈（雙管）", { en: "V-Shape LED Batten Ceiling Light (Dual Tube)", ja: "富士型LEDベースライト（2灯式）", de: "V-Deckenleuchte (2-flammig)", fr: "Réglette LED en V (Double Tube)", es: "Luminaria LED en V (Doble Tubo)", it: "Plafoniera LED a V (Doppio Tubo)" }],
    ["山形 LED 吸頂燈（單管）", { en: "V-Shape LED Batten Ceiling Light (Single Tube)", ja: "富士型LEDベースライト（1灯式）", de: "V-Deckenleuchte (1-flammig)", fr: "Réglette LED en V (Simple Tube)", es: "Luminaria LED en V (Tubo Simple)", it: "Plafoniera LED a V (Singolo Tubo)" }],
    ["山形 LED 吸頂燈", { en: "V-Shape LED Batten Ceiling Light", ja: "富士型LEDベースライト", de: "V-Deckenleuchte", fr: "Réglette LED en V", es: "Luminaria LED en V", it: "Plafoniera LED a V" }],
    ["壁切三色 LED 崁燈", { en: "3-Color Switchable LED Downlight", ja: "壁スイッチ3色調色LEDダウンライト", de: "3-Farben-LED-Downlight", fr: "Spot Encastré LED 3 Couleurs", es: "Downlight LED 3 Colores", it: "Faretto Incasso LED 3 Colori" }],
    ["LED 崁燈", { en: "LED Downlight", ja: "LEDダウンライト", de: "LED-Downlight", fr: "Spot Encastré LED", es: "Downlight LED", it: "Faretto Incasso LED" }],
    ["LED 蠟燭燈", { en: "LED Candle Bulb", ja: "LEDシャンデリア電球", de: "LED-Kerzenlampe", fr: "Ampoule LED Flamme", es: "Bombilla LED Vela", it: "Lampadina LED Candela" }],
    ["LED 杯燈", { en: "MR16 LED Spotlight", ja: "MR16 LEDスポット電球", de: "MR16 LED-Strahler", fr: "Spot LED MR16", es: "Foco LED MR16", it: "Faretto LED MR16" }],
    ["LED 燈管", { en: "LED Tube", ja: "LED直管ランプ", de: "LED-Röhre", fr: "Tube LED", es: "Tubo LED", it: "Tubo LED" }],
    ["工業天井燈 / 工礦燈", { en: "Industrial High-Bay LED Light", ja: "高天井用LEDハイベイライト", de: "LED-Hallenstrahler", fr: "Luminaire Industriel High-Bay", es: "Campana Industrial LED", it: "Lampada Industriale High-Bay" }],
    ["鈦金牌全模組電源供應器", { en: "Titanium Full-Modular Power Supply", ja: "80 PLUS Titanium フルモジュラー電源", de: "Titanium Vollmodulares Netzteil", fr: "Alimentation Titanium Modulaire", es: "Fuente Titanium Full-Modular", it: "Alimentatore Titanium Modulare" }],
    ["白金牌全模組電源供應器", { en: "Platinum Full-Modular Power Supply", ja: "80 PLUS Platinum フルモジュラー電源", de: "Platinum Vollmodulares Netzteil", fr: "Alimentation Platinum Modulaire", es: "Fuente Platinum Full-Modular", it: "Alimentatore Platinum Modulare" }],
    ["金牌全模組電源供應器", { en: "Gold Full-Modular Power Supply", ja: "80 PLUS Gold フルモジュラー電源", de: "Gold Vollmodulares Netzteil", fr: "Alimentation Gold Modulaire", es: "Fuente Gold Full-Modular", it: "Alimentatore Gold Modulare" }],
    ["金牌電源供應器", { en: "Gold Power Supply", ja: "80 PLUS Gold 電源ユニット", de: "Gold Netzteil", fr: "Alimentation Gold", es: "Fuente Gold", it: "Alimentatore Gold" }],
    ["銅牌電源供應器", { en: "Bronze Power Supply", ja: "80 PLUS Bronze 電源ユニット", de: "Bronze Netzteil", fr: "Alimentation Bronze", es: "Fuente Bronze", it: "Alimentatore Bronze" }],
    ["電源供應器", { en: "Power Supply", ja: "PC電源ユニット", de: "Netzteil", fr: "Alimentation", es: "Fuente de Poder", it: "Alimentatore" }],
    ["金牌全模組", { en: "Gold Full-Modular", ja: "Gold フルモジュラー", de: "Gold Vollmodular", fr: "Gold Modulaire", es: "Gold Modular", it: "Gold Modulare" }],
    ["金牌直出壓紋", { en: "Gold Embossed Cable", ja: "Gold エンボスケーブル", de: "Gold Geprägte Kabel", fr: "Gold Câbles Gaufrés", es: "Gold Cables Gofrados", it: "Gold Cavi Goffrati" }],
    ["雙金牌全模組", { en: "Dual Gold Full-Modular", ja: "デュアルGold フルモジュラー", de: "Dual Gold Vollmodular", fr: "Double Gold Modulaire", es: "Doble Gold Modular", it: "Doppio Gold Modulare" }],
    ["全模組", { en: "Full-Modular", ja: "フルモジュラー", de: "Vollmodular", fr: "100% Modulaire", es: "Full-Modular", it: "Full-Modular" }],
    ["直出壓紋線", { en: "Embossed Cable", ja: "エンボス加工ケーブル", de: "Geprägte Kabel", fr: "Câbles gaufrés", es: "Cables gofrados", it: "Cavi goffrati" }],
    ["壓紋線", { en: "Embossed Cable", ja: "エンボスケーブル", de: "Geprägte Kabel", fr: "Câbles gaufrés", es: "Cables gofrados", it: "Cavi goffrati" }],
    ["鈦金牌", { en: "Titanium", ja: "Titanium認証", de: "Titanium", fr: "Titanium", es: "Titanium", it: "Titanium" }],
    ["白金牌", { en: "Platinum", ja: "Platinum認証", de: "Platinum", fr: "Platinum", es: "Platinum", it: "Platinum" }],
    ["雙金牌", { en: "Dual Gold", ja: "デュアルGold", de: "Dual Gold", fr: "Double Gold", es: "Doble Gold", it: "Doppio Gold" }],
    ["金牌", { en: "Gold", ja: "Gold認証", de: "Gold", fr: "Gold", es: "Gold", it: "Gold" }],
    ["銅牌", { en: "Bronze", ja: "Bronze認証", de: "Bronze", fr: "Bronze", es: "Bronze", it: "Bronze" }],
    ["額定功率 / 光通量", { en: "Rated Power / Luminous Flux", ja: "定格電力 / 全光束", de: "Leistung / Lichtstrom", fr: "Puissance / Flux Lumineux", es: "Potencia / Flujo Luminoso", it: "Potenza / Flusso Luminoso" }],
    ["適用電壓 / 色溫", { en: "Input Voltage / Color Temp", ja: "対応電圧 / 色温度", de: "Spannung / Farbtemperatur", fr: "Tension / Température", es: "Voltaje / Temperatura de Color", it: "Tensione / Temperatura Colore" }],
    ["適用電壓 / 接線", { en: "Input Voltage / Wiring", ja: "対応電圧 / 配線仕様", de: "Spannung / Verkabelung", fr: "Tension / Câblage", es: "Voltaje / Cableado", it: "Tensione / Cablaggio" }],
    ["產品尺寸 / 發光角", { en: "Dimensions / Beam Angle", ja: "製品寸法 / 配光角", de: "Abmessungen / Abstrahlwinkel", fr: "Dimensions / Angle", es: "Dimensiones / Ángulo", it: "Dimensioni / Angolo" }],
    ["微波感應器", { en: "Microwave Sensor", ja: "マイクロ波センサー", de: "Mikrowellen-Sensor", fr: "Détecteur Micro-ondes", es: "Sensor de Microondas", it: "Sensore a Microonde" }],
    ["防護與認證", { en: "Protection & Certifications", ja: "保護等級・安全認証", de: "Schutzart & Zertifikate", fr: "Protection & Certifications", es: "Protección y Certificaciones", it: "Protezione e Certificazioni" }],
    ["防護等級", { en: "Protection Rating", ja: "保護等級", de: "Schutzart", fr: "Indice de protection", es: "Grado de Protección", it: "Grado di Protezione" }],
    ["結構工藝", { en: "Engineering & Construction", ja: "構造・放熱設計", de: "Konstruktion", fr: "Conception", es: "Ingeniería", it: "Struttura" }],
    ["可選色溫", { en: "Color Temperature", ja: "色温度バリエーション", de: "Farbtemperatur", fr: "Température de couleur", es: "Temperatura de color", it: "Temperatura colore" }],
    ["LED 晶片 / 壽命", { en: "LED Chip / Lifespan", ja: "LEDチップ / 定格寿命", de: "LED-Chip / Lebensdauer", fr: "Puce LED / Durée de vie", es: "Chip LED / Vida útil", it: "Chip LED / Durata" }],
    ["LED 晶片", { en: "LED Chip", ja: "LEDチップ", de: "LED-Chip", fr: "Puce LED", es: "Chip LED", it: "Chip LED" }],
    ["適用電壓", { en: "Input Voltage", ja: "対応電圧", de: "Eingangsspannung", fr: "Tension d'entrée", es: "Voltaje de entrada", it: "Tensione di ingresso" }],
    ["額定功率", { en: "Rated Power", ja: "定格出力", de: "Nennleistung", fr: "Puissance nominale", es: "Potencia nominal", it: "Potenza nominale" }],
    ["轉換效率", { en: "Efficiency", ja: "変換効率", de: "Effizienz", fr: "Efficacité", es: "Eficiencia", it: "Efficienza" }],
    ["模組化設計", { en: "Modularity", ja: "モジュラー仕様", de: "Modularität", fr: "Modularité", es: "Modularidad", it: "Modularità" }],
    ["保護機制", { en: "Protections", ja: "保護回路", de: "Schutzschaltungen", fr: "Protections", es: "Protecciones", it: "Protezioni" }],
    ["保固年限", { en: "Warranty", ja: "メーカー保証", de: "Garantie", fr: "Garantie", es: "Garantía", it: "Garanzia" }],
    ["散熱風扇", { en: "Cooling Fan", ja: "冷却ファン", de: "Lüfter", fr: "Ventilateur", es: "Ventilador", it: "Ventola" }],
    ["安規認證", { en: "Safety Certifications", ja: "安全規格認証", de: "Sicherheitszertifikate", fr: "Certifications", es: "Certificaciones", it: "Certificazioni" }],
    ["美國普瑞 Bridgelux 高亮燈珠", { en: "Bridgelux High-Output LEDs", ja: "米国Bridgelux高輝度LEDチップ", de: "Bridgelux Hochleistungs-LEDs", fr: "LED Bridgelux Haute Luminosité", es: "LEDs Bridgelux de Alto Brillo", it: "LED Bridgelux Alta Luminosità" }],
    ["美國普瑞金線銅支架高亮燈珠", { en: "Bridgelux Gold-Wire Copper-Frame LEDs", ja: "米国Bridgelux金線銅フレーム高輝度LED", de: "Bridgelux Golddraht-LEDs", fr: "LED Bridgelux Fil d'Or", es: "LEDs Bridgelux Hilo de Oro", it: "LED Bridgelux Filo d'Oro" }],
    ["美國普瑞金線銅支架燈珠", { en: "Bridgelux Gold-Wire LEDs", ja: "米国Bridgelux金線銅フレームLED", de: "Bridgelux Golddraht-LEDs", fr: "LED Bridgelux Fil d'Or", es: "LEDs Bridgelux", it: "LED Bridgelux" }],
    ["美國普瑞燈珠", { en: "Bridgelux LEDs", ja: "米国Bridgelux LED", de: "Bridgelux LEDs", fr: "LED Bridgelux", es: "LEDs Bridgelux", it: "LED Bridgelux" }],
    ["美國普瑞高亮燈珠", { en: "Bridgelux High-Output LEDs", ja: "米国Bridgelux高輝度LED", de: "Bridgelux LEDs", fr: "LED Bridgelux", es: "LEDs Bridgelux", it: "LED Bridgelux" }],
    ["白光 6000K / 黃光 3000K", { en: "Daylight 6000K / Warm 3000K", ja: "昼光色 6000K / 電球色 3000K", de: "Kaltweiß 6000K / Warmweiß 3000K", fr: "Blanc 6000K / Chaud 3000K", es: "Blanco 6000K / Cálido 3000K", it: "Bianco 6000K / Caldo 3000K" }],
    ["白光 6000K", { en: "Daylight White 6000K", ja: "昼光色 6000K", de: "Kaltweiß 6000K", fr: "Blanc Jour 6000K", es: "Blanco Frío 6000K", it: "Bianco Freddo 6000K" }],
    ["自然光 4000K", { en: "Neutral White 4000K", ja: "昼白色 4000K", de: "Neutralweiß 4000K", fr: "Blanc Neutre 4000K", es: "Blanco Neutro 4000K", it: "Bianco Neutro 4000K" }],
    ["黃光 3000K", { en: "Warm White 3000K", ja: "電球色 3000K", de: "Warmweiß 3000K", fr: "Blanc Chaud 3000K", es: "Blanco Cálido 3000K", it: "Bianco Caldo 3000K" }],
    ["全電壓通用", { en: "Universal Voltage", ja: "全電圧対応", de: "Universalspannung", fr: "Tension universelle", es: "Voltaje universal", it: "Tensione universale" }],
    ["全電壓", { en: "Universal Voltage", ja: "全電圧対応", de: "Universalspannung", fr: "Tension universelle", es: "Voltaje universal", it: "Tensione universale" }],
    ["真實足瓦", { en: "True Rated Wattage", ja: "実測フルワット", de: "Echte Nennleistung", fr: "Puissance réelle", es: "Potencia real", it: "Potenza reale" }],
    ["發光角度", { en: "Beam Angle", ja: "配光角", de: "Abstrahlwinkel", fr: "Angle d'éclairage", es: "Ángulo de haz", it: "Angolo fascio" }],
    ["壽命 20,000 小時", { en: "20,000h Lifespan", ja: "定格寿命 20,000時間", de: "20.000 Std. Lebensdauer", fr: "Durée de vie 20 000 h", es: "Vida útil 20.000 h", it: "Durata 20.000 ore" }],
    ["壽命高達 100,000 小時", { en: "Up to 100,000h Lifespan", ja: "最大100,000時間の長寿命", de: "Bis zu 100.000 Std. Lebensdauer", fr: "Jusqu'à 100 000 h", es: "Hasta 100.000 h", it: "Fino a 100.000 ore" }],
    ["符合台灣 BSMI 安全認證", { en: "Taiwan BSMI Safety Certified", ja: "台湾BSMI安全認証取得", de: "Taiwan BSMI-zertifiziert", fr: "Certifié BSMI Taïwan", es: "Certificación BSMI Taiwán", it: "Certificato BSMI Taiwan" }],
    ["台灣 BSMI 安全認證", { en: "Taiwan BSMI Safety Certified", ja: "台湾BSMI安全認証", de: "BSMI-Sicherheitszertifikat", fr: "Certification BSMI", es: "Certificación BSMI", it: "Certificazione BSMI" }],
    ["全亮", { en: "Full", ja: "全点灯", de: "Voll", fr: "Plein", es: "Pleno", it: "Pieno" }],
    ["微亮", { en: "Standby", ja: "待機調光", de: "Standby", fr: "Veille", es: "Espera", it: "Standby" }],
    ["4尺", { en: "4ft", ja: "4フィート(120cm)", de: "120 cm", fr: "120 cm", es: "120 cm", it: "120 cm" }],
    ["3尺", { en: "3ft", ja: "3フィート(90cm)", de: "90 cm", fr: "90 cm", es: "90 cm", it: "90 cm" }],
    ["2尺", { en: "2ft", ja: "2フィート(60cm)", de: "60 cm", fr: "60 cm", es: "60 cm", it: "60 cm" }],
    ["1尺", { en: "1ft", ja: "1フィート(30cm)", de: "30 cm", fr: "30 cm", es: "30 cm", it: "30 cm" }],
    ["開孔", { en: "Cutout", ja: "埋込穴", de: "Ausschnitt", fr: "Découpe", es: "Corte", it: "Foro" }],
    ["年保固", { en: "-Year Warranty", ja: "年保証", de: " Jahre Garantie", fr: " ans de garantie", es: " años de garantía", it: " anni di garanzia" }],
    ["年原廠保固", { en: "-Year Official Warranty", ja: "年メーカー保証", de: " Jahre Herstellergarantie", fr: " ans de garantie fabricant", es: " años de garantía oficial", it: " anni di garanzia ufficiale" }],
    ["流明", { en: " lm", ja: " lm", de: " lm", fr: " lm", es: " lm", it: " lm" }],
  ];

  window.kqTranslateText = function (text, lang) {
    if (!text || !lang || lang === "zh") return text;
    const trimmed = String(text).trim();
    if (EXACT_UI[trimmed] && EXACT_UI[trimmed][lang]) return EXACT_UI[trimmed][lang];
    let out = trimmed;
    for (let i = 0; i < GLOSSARY.length; i++) {
      const [src, map] = GLOSSARY[i];
      if (out.includes(src)) {
        out = out.split(src).join(map[lang] || map.en);
      }
    }
    return out;
  };

  window.kqLocalizeDom = function (lang) {
    // Sync <html lang="..."> so Apple.com per-language typography activates dynamically
    document.documentElement.lang = (lang === "zh") ? "zh-Hant" : (lang || "en");
    document.documentElement.setAttribute("data-lang", lang || "zh");

    // Official Online Store (shop.html) is Taiwan Traditional Chinese (zh) ONLY:
    // Hide all shop.html links/nav items/buttons on all overseas languages (en/ja/de/fr/es/it)
    if (!window.location.pathname.includes("shop.html")) {
      const hideStore = (lang !== "zh");
      document.querySelectorAll('a[href*="shop.html"]').forEach((a) => {
        const li = a.closest("li");
        if (li && li.querySelectorAll("a").length === 1) {
          li.style.display = hideStore ? "none" : "";
        }
        a.style.display = hideStore ? "none" : "";
      });
    }
    // Translate nav pills, LED tabs, contact/about headings, form labels, buttons, footer columns
    const selectors = [
      ".nav-links a", ".rog-nav-links a", ".rog-subbar-top a", ".rog-subbar-tabs a", ".edition-switch a", ".edition-switch span",
      "#ledSubcatTabs button", "#kqPdpQuickNav a", "#pdpBackShopBtn",
      ".kq-tabs button", ".kq-region-bar button", ".kq-country-bar button",
      ".rog-explore-white h2", ".rog-explore-white p", ".rog-explore-white a",
      ".rog-series-body h3", ".rog-series-body span", ".rog-highlights-title span", ".rog-article-body h3", ".rog-view-all a",
      ".rog-dense-head a", ".rog-dense-head span", "#rogFilterApply", ".rog-dense-card p", ".rog-dense-card a",
      "main h1", "main h2", "main h3", "main label", "main option", "main button[type='submit']", "#calcSpecBtn", ".cm-pdp-overview a", ".cm-download-row span", ".cm-download-row a", "#kqPdpVariantBar div",
      ".inquiry-card p", ".inquiry-card a",
      ".site-footer h4", ".site-footer a", ".rog-footer h4", ".rog-footer a", ".rog-footer button"
    ];
    document.querySelectorAll(selectors.join(",")).forEach((el) => {
      if (el.hasAttribute("data-i18n") || el.hasAttribute("data-i18n-html") || el.hasAttribute("data-ab")) return;
      if (el.children.length > 0) return; // leaf text nodes only so we never break nested markup
      if (!el.dataset.kqOrigZh) el.dataset.kqOrigZh = el.textContent.trim();
      if (!el.dataset.origZh) el.dataset.origZh = el.dataset.kqOrigZh;
      const orig = el.dataset.kqOrigZh;
      if (!orig) return;
      if (lang === "zh") {
        el.textContent = orig;
      } else if (EXACT_UI[orig] && EXACT_UI[orig][lang]) {
        el.textContent = EXACT_UI[orig][lang];
      } else {
        const tr = window.kqTranslateText(orig, lang);
        if (tr !== orig) el.textContent = tr;
      }
    });

    // Contact page HQ info block full localization
    const hqCardP = document.querySelector("#panel-contact .inquiry-card p");
    if (hqCardP) {
      if (!hqCardP.dataset.kqOrigHtml) hqCardP.dataset.kqOrigHtml = hqCardP.innerHTML;
      if (lang === "zh") {
        hqCardP.innerHTML = hqCardP.dataset.kqOrigHtml;
      } else {
        const hqBlock = {
          en: `<strong style="color:#ffffff;font-size:1.05rem;">Kiss Quiet</strong><br />Address: No. 550, Sec. 3, Jiayuan Rd., Shulin Dist., New Taipei City 23854, Taiwan<br />Tel: <a href="tel:+886289701320" style="color:#38bdf8;">+886-2-8970-1320 / 1310</a><br />Fax: +886-2-2680-9157<br />Hours: Mon–Fri 09:00 – 18:00 (GMT+8, excl. holidays)<br />Email: <a href="mailto:sales@kissquiet.com.tw" style="text-decoration:underline;color:#38bdf8;">sales@kissquiet.com.tw</a>`,
          ja: `<strong style="color:#ffffff;font-size:1.05rem;">Kiss Quiet</strong><br />所在地：台湾新北市樹林区佳園路三段550号（〒23854）<br />TEL：<a href="tel:+886289701320" style="color:#38bdf8;">+886-2-8970-1320 / 1310</a><br />FAX：+886-2-2680-9157<br />営業時間：月〜金 09:00 – 18:00（台湾時間・祝日除く）<br />メール：<a href="mailto:sales@kissquiet.com.tw" style="text-decoration:underline;color:#38bdf8;">sales@kissquiet.com.tw</a>`,
          de: `<strong style="color:#ffffff;font-size:1.05rem;">Kiss Quiet</strong><br />Adresse: No. 550, Sec. 3, Jiayuan Rd., Shulin Dist., New Taipei City 23854, Taiwan<br />Tel.: <a href="tel:+886289701320" style="color:#38bdf8;">+886-2-8970-1320 / 1310</a><br />Fax: +886-2-2680-9157<br />Öffnungszeiten: Mo–Fr 09:00 – 18:00 Uhr (GMT+8)<br />E-Mail: <a href="mailto:sales@kissquiet.com.tw" style="text-decoration:underline;color:#38bdf8;">sales@kissquiet.com.tw</a>`,
          fr: `<strong style="color:#ffffff;font-size:1.05rem;">Kiss Quiet</strong><br />Adresse : No. 550, Sec. 3, Jiayuan Rd., Shulin Dist., New Taipei City 23854, Taïwan<br />Tél. : <a href="tel:+886289701320" style="color:#38bdf8;">+886-2-8970-1320 / 1310</a><br />Fax : +886-2-2680-9157<br />Horaires : Lun–Ven 09:00 – 18:00 (GMT+8)<br />E-mail : <a href="mailto:sales@kissquiet.com.tw" style="text-decoration:underline;color:#38bdf8;">sales@kissquiet.com.tw</a>`,
          es: `<strong style="color:#ffffff;font-size:1.05rem;">Kiss Quiet</strong><br />Dirección: No. 550, Sec. 3, Jiayuan Rd., Shulin Dist., New Taipei City 23854, Taiwán<br />Tel.: <a href="tel:+886289701320" style="color:#38bdf8;">+886-2-8970-1320 / 1310</a><br />Fax: +886-2-2680-9157<br />Horario: Lun–Vie 09:00 – 18:00 (GMT+8)<br />Correo: <a href="mailto:sales@kissquiet.com.tw" style="text-decoration:underline;color:#38bdf8;">sales@kissquiet.com.tw</a>`,
          it: `<strong style="color:#ffffff;font-size:1.05rem;">Kiss Quiet</strong><br />Indirizzo: No. 550, Sec. 3, Jiayuan Rd., Shulin Dist., New Taipei City 23854, Taiwan<br />Tel.: <a href="tel:+886289701320" style="color:#38bdf8;">+886-2-8970-1320 / 1310</a><br />Fax: +886-2-2680-9157<br />Orari: Lun–Ven 09:00 – 18:00 (GMT+8)<br />Email: <a href="mailto:sales@kissquiet.com.tw" style="text-decoration:underline;color:#38bdf8;">sales@kissquiet.com.tw</a>`
        };
        hqCardP.innerHTML = hqBlock[lang] || hqBlock.en;
      }
    }

    // ROG Footer: company contact info, locale badge, legal line, newsletter input
    const rogCompanyLine = {
      zh: "Kiss Quiet 凱斯克 · 23854 新北市樹林區佳園路三段550號 · Tel: +886-2-8970-1320 / 1310 · Email: sales@kissquiet.com.tw",
      en: "Kiss Quiet · No. 550, Sec. 3, Jiayuan Rd., Shulin Dist., New Taipei City 23854, Taiwan · Tel: +886-2-8970-1320 / 1310 · Email: sales@kissquiet.com.tw",
      ja: "Kiss Quiet（台湾本社：新北市樹林区佳園路三段550号）· Tel: +886-2-8970-1320 / 1310 · Email: sales@kissquiet.com.tw",
      de: "Kiss Quiet · No. 550, Sec. 3, Jiayuan Rd., Shulin Dist., New Taipei City 23854, Taiwan · Tel: +886-2-8970-1320 / 1310 · Email: sales@kissquiet.com.tw",
      fr: "Kiss Quiet · No. 550, Sec. 3, Jiayuan Rd., Shulin Dist., New Taipei City 23854, Taïwan · Tél: +886-2-8970-1320 / 1310 · Email: sales@kissquiet.com.tw",
      es: "Kiss Quiet · No. 550, Sec. 3, Jiayuan Rd., Shulin Dist., New Taipei City 23854, Taiwán · Tel: +886-2-8970-1320 / 1310 · Email: sales@kissquiet.com.tw",
      it: "Kiss Quiet · No. 550, Sec. 3, Jiayuan Rd., Shulin Dist., New Taipei City 23854, Taiwan · Tel: +886-2-8970-1320 / 1310 · Email: sales@kissquiet.com.tw"
    };
    const localeBadge = {
      zh: "Taiwan / 繁體中文",
      en: "Global / English",
      ja: "Japan / 日本語",
      de: "Deutschland / Deutsch",
      fr: "France / Français",
      es: "España / Español",
      it: "Italia / Italiano"
    };
    const legalLine = {
      zh: "使用條款 · 隱私權保護政策 · Copyright 2026 © Kiss Quiet All Rights Reserved",
      en: "Terms of Use · Privacy Policy · Copyright 2026 © Kiss Quiet All Rights Reserved",
      ja: "利用規約 · プライバシーポリシー · Copyright 2026 © Kiss Quiet All Rights Reserved",
      de: "Nutzungsbedingungen · Datenschutz · Copyright 2026 © Kiss Quiet All Rights Reserved",
      fr: "Conditions d'utilisation · Confidentialité · Copyright 2026 © Kiss Quiet All Rights Reserved",
      es: "Términos de uso · Privacidad · Copyright 2026 © Kiss Quiet All Rights Reserved",
      it: "Termini d'uso · Privacy · Copyright 2026 © Kiss Quiet All Rights Reserved"
    };
    const emailPh = {
      zh: "輸入電子郵件地址",
      en: "Enter email address",
      ja: "メールアドレスを入力",
      de: "E-Mail-Adresse eingeben",
      fr: "Entrez votre e-mail",
      es: "Ingrese su correo electrónico",
      it: "Inserisci indirizzo email"
    };
    document.querySelectorAll(".rog-footer div, .rog-footer span").forEach((el) => {
      if (el.children.length > 0) return;
      const txt = el.textContent.trim();
      if (!el.dataset.kqOrigZh) el.dataset.kqOrigZh = txt;
      const orig = el.dataset.kqOrigZh;
      if (orig.includes("Kiss Quiet 凱斯克") && orig.includes("佳園路")) {
        el.textContent = rogCompanyLine[lang] || rogCompanyLine.en;
      } else if (orig === "Taiwan / 繁體中文") {
        el.textContent = localeBadge[lang] || localeBadge.en;
      } else if (orig.includes("使用條款") && orig.includes("Kiss Quiet")) {
        el.textContent = legalLine[lang] || legalLine.en;
      }
    });
    document.querySelectorAll(".rog-newsletter input[type='email']").forEach((inp) => {
      inp.placeholder = emailPh[lang] || emailPh.en;
    });
    // Localized 7-language real-product LED hero banner (led.html & rog-led.html)
    const ledHeroImg = document.querySelector("#ledEcoHeroBanner img");
    if (ledHeroImg) {
      const validLangs = ["zh", "en", "ja", "de", "fr", "es", "it"];
      const code = validLangs.includes(lang) ? lang : "en";
      ledHeroImg.src = `assets/official/banner-led-eco-life-${code}.jpg?v=5`;
    }

    // Localized 7-language ELITE II card/hero image across index, rog, psu, rog-psu
    const eliteHeroMap = {
      zh: "assets/official/pdp/elite-series/1.jpg?v=2",
      en: "assets/official/pdp/elite-series-en/1.jpg?v=4",
      ja: "assets/official/pdp/elite-series-ja/1.jpg?v=2",
      de: "assets/official/pdp/elite-series-de/1.jpg?v=2",
      fr: "assets/official/pdp/elite-series-fr/1.jpg?v=2",
      es: "assets/official/pdp/elite-series-es/1.jpg?v=2",
      it: "assets/official/pdp/elite-series-it/1.jpg?v=2"
    };
    const eliteSrc = eliteHeroMap[lang] || eliteHeroMap.en;
    document.querySelectorAll("img").forEach((im) => {
      const s = im.getAttribute("src") || "";
      if (s.includes("psu-elite.jpg") || /pdp\/elite-series(-[a-z]{2})?\/1\.jpg/.test(s)) {
        if (!im.closest("#pdpBanners")) {
          im.src = eliteSrc;
        }
      }
    });

    document.querySelectorAll(".footer-legal span").forEach((sp) => {
      if (!sp.dataset.kqOrigZh) sp.dataset.kqOrigZh = sp.textContent.trim();
      const orig = sp.dataset.kqOrigZh;
      if (lang === "zh") {
        sp.textContent = orig;
      } else if (orig.includes("Kiss Quiet 凱斯克")) {
        sp.textContent = "Copyright 2026 © Kiss Quiet";
      } else if (orig.includes("統一編號") || orig.includes("使用條款")) {
        sp.textContent = "Terms · Privacy · All Rights Reserved";
      }
    });
  };

  // Global Official LINE Direct Add-Friend (opens official LINE add-friend immediately)
  window.kqOpenLineQr = function (e) {
    if (e && e.preventDefault) e.preventDefault();
    window.open("https://line.me/ti/p/~maxux550", "_blank", "noopener,noreferrer");
  };

  // Global 7-Language Cookie Consent Card (NZXT-style bottom floating card)
  const COOKIE_I18N = {
    zh: {
      brand: "KISS QUIET · 隱私與 Cookie 偏好",
      title: "Cookie 設定",
      desc: "我們使用 Cookie 來提升您的瀏覽體驗、分析流量並記憶語系偏好。您可以選擇「接受」全部 Cookie，或選擇「不接受」非必要項目。",
      policy: "隱私權政策",
      accept: "接受",
      decline: "不接受",
      prefs: "偏好設定",
      save: "儲存偏好設定",
      req: "必要 Cookie（永遠啟用）",
      ana: "流量分析與效能統計",
      mkt: "個人化內容與語系偏好記憶"
    },
    en: {
      brand: "KISS QUIET · PRIVACY & COOKIES",
      title: "Cookie Settings",
      desc: "We use cookies to enhance your browsing experience, analyze traffic, and remember your language preference. You may choose Accept or Decline for non-essential cookies.",
      policy: "Privacy Policy",
      accept: "Accept",
      decline: "Decline",
      prefs: "Preferences",
      save: "Save Preferences",
      req: "Essential Cookies (Always Active)",
      ana: "Analytics & Performance",
      mkt: "Personalization & Language Memory"
    },
    ja: {
      brand: "KISS QUIET · プライバシーと Cookie",
      title: "Cookie 設定",
      desc: "閲覧体験の向上、トラフィック分析、言語設定の保持のために Cookie を使用しています。「同意する」または「同意しない」を選択してください。",
      policy: "プライバシーポリシー",
      accept: "同意する",
      decline: "同意しない",
      prefs: "詳細設定",
      save: "設定を保存",
      req: "必須 Cookie（常時有効）",
      ana: "アクセス解析・パフォーマンス",
      mkt: "パーソナライズ・言語設定の保持"
    },
    de: {
      brand: "KISS QUIET · DATENSCHUTZ & COOKIES",
      title: "Cookie-Einstellungen",
      desc: "Wir verwenden Cookies zur Verbesserung Ihres Erlebnisses, zur Verkehrsanalyse und zur Speicherung Ihrer Sprache. Sie können nicht notwendige Cookies akzeptieren oder ablehnen.",
      policy: "Datenschutzrichtlinie",
      accept: "Akzeptieren",
      decline: "Ablehnen",
      prefs: "Präferenzen",
      save: "Auswahl speichern",
      req: "Erforderliche Cookies (Immer aktiv)",
      ana: "Analyse & Leistung",
      mkt: "Personalisierung & Sprachspeicher"
    },
    fr: {
      brand: "KISS QUIET · CONFIDENTIALITÉ",
      title: "Paramètres des cookies",
      desc: "Nous utilisons des cookies pour améliorer votre expérience, analyser le trafic et mémoriser votre langue. Vous pouvez accepter ou refuser les cookies non essentiels.",
      policy: "Politique de confidentialité",
      accept: "Accepter",
      decline: "Refuser",
      prefs: "Préférences",
      save: "Enregistrer",
      req: "Cookies essentiels (Toujours actifs)",
      ana: "Analyse et performance",
      mkt: "Personnalisation et langue"
    },
    es: {
      brand: "KISS QUIET · PRIVACIDAD Y COOKIES",
      title: "Configuración de cookies",
      desc: "Usamos cookies para mejorar tu experiencia, analizar el tráfico y recordar tu idioma. Puedes aceptar o rechazar las cookies no esenciales.",
      policy: "Política de privacidad",
      accept: "Aceptar",
      decline: "Rechazar",
      prefs: "Preferencias",
      save: "Guardar preferencias",
      req: "Cookies esenciales (Siempre activas)",
      ana: "Análisis y rendimiento",
      mkt: "Personalización e idioma"
    },
    it: {
      brand: "KISS QUIET · PRIVACY E COOKIE",
      title: "Impostazioni cookie",
      desc: "Utilizziamo i cookie per migliorare la tua esperienza, analizzare il traffico e ricordare la lingua. Puoi accettare o rifiutare i cookie non essenziali.",
      policy: "Informativa sulla privacy",
      accept: "Accetta",
      decline: "Rifiuta",
      prefs: "Preferenze",
      save: "Salva preferenze",
      req: "Cookie essenziali (Sempre attivi)",
      ana: "Analisi e prestazioni",
      mkt: "Personalizzazione e lingua"
    }
  };

  function getSavedConsent() {
    try {
      const raw = localStorage.getItem("kq_cookie_consent");
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return null;
  }

  // GA4 (Google Analytics 4) + Google Consent Mode v2 + Meta Pixel Consent-Gated Loader
  // Fill in your real GA4 Measurement ID ("G-XXXXXXXXXX") and Meta Pixel ID ("123456789012345") below:
  window.KQ_ANALYTICS_CONFIG = window.KQ_ANALYTICS_CONFIG || {
    ga4Id: "GTM-NSRT6ZTB",
    metaPixelId: ""
  };

  function applyTrackingConsent(prefs) {
    const ana = !!(prefs && prefs.analytics);
    const mkt = !!(prefs && prefs.personalization);
    const cfg = window.KQ_ANALYTICS_CONFIG || {};

    // 1. Google Analytics 4 + Consent Mode v2 (supports G- and GTM- tag IDs)
    if (cfg.ga4Id && /^G(TM)?-[A-Z0-9]+$/i.test(cfg.ga4Id)) {
      window.dataLayer = window.dataLayer || [];
      window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
      if (!document.querySelector('script[src*="googletagmanager.com/gtag/js"]') && !window.__kqGa4Loaded) {
        window.__kqGa4Loaded = true;
        window.gtag("consent", "default", {
          analytics_storage: ana ? "granted" : "denied",
          ad_storage: mkt ? "granted" : "denied",
          ad_user_data: mkt ? "granted" : "denied",
          ad_personalization: mkt ? "granted" : "denied"
        });
        window.gtag("js", new Date());
        window.gtag("config", cfg.ga4Id, { anonymize_ip: true });
        const s = document.createElement("script");
        s.async = true;
        s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(cfg.ga4Id);
        document.head.appendChild(s);
      } else {
        window.gtag("consent", "update", {
          analytics_storage: ana ? "granted" : "denied",
          ad_storage: mkt ? "granted" : "denied",
          ad_user_data: mkt ? "granted" : "denied",
          ad_personalization: mkt ? "granted" : "denied"
        });
      }
    }

    // 2. Meta Pixel (Facebook / Instagram)
    if (cfg.metaPixelId && /^\d{8,20}$/.test(String(cfg.metaPixelId).trim())) {
      const pxId = String(cfg.metaPixelId).trim();
      if (!window.fbq) {
        !function (f, b, e, v, n, t, s) {
          if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
          if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = [];
          t = b.createElement(e); t.async = !0; t.src = v;
          s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
        }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
      }
      window.fbq("consent", mkt ? "grant" : "revoke");
      if (!window.__kqMetaInit && mkt) {
        window.__kqMetaInit = true;
        window.fbq("init", pxId);
        window.fbq("track", "PageView");
      }
    }
  }

  function saveConsent(prefs) {
    const data = { essential: true, analytics: !!prefs.analytics, personalization: !!prefs.personalization, updatedAt: new Date().toISOString() };
    try { localStorage.setItem("kq_cookie_consent", JSON.stringify(data)); } catch (_) {}
    document.cookie = "kq_consent=" + encodeURIComponent(JSON.stringify(data)) + "; path=/; max-age=31536000; SameSite=Lax";
    applyTrackingConsent(data);
    const card = document.getElementById("kqCookieCard");
    if (card) card.style.display = "none";
  }

  window.kqOpenCookieBanner = function () {
    const lang = (localStorage.getItem("kq_lang") || "zh").toLowerCase().slice(0, 2);
    const t = COOKIE_I18N[lang] || COOKIE_I18N.en;
    let card = document.getElementById("kqCookieCard");
    if (!card) {
      card = document.createElement("div");
      card.id = "kqCookieCard";
      card.style.cssText = "position:fixed;bottom:18px;right:18px;z-index:9999;width:min(410px,calc(100vw - 24px));background:linear-gradient(160deg,#111319 0%,#090a0e 100%);color:#f4f4f5;border-radius:10px;box-shadow:0 24px 60px rgba(0,0,0,0.72),0 0 0 1px rgba(255,0,51,0.38);padding:20px 22px;font-family:'Inter','Noto Sans TC',sans-serif;border-top:2px solid #ff0033;";
      document.body.appendChild(card);
    }
    const saved = getSavedConsent() || { analytics: true, personalization: true };
    card.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
        <div style="display:flex;flex-direction:column;gap:2px;">
          <span style="font-size:0.68rem;font-weight:700;letter-spacing:0.12em;color:#38bdf8;">${t.brand}</span>
          <strong style="font-size:1.05rem;font-weight:700;color:#ffffff;">${t.title}</strong>
        </div>
        <button type="button" id="kqCookieClose" aria-label="Close" style="background:transparent;border:none;font-size:1.3rem;line-height:1;color:#a1a1aa;cursor:pointer;padding:2px 6px;">×</button>
      </div>
      <p style="font-size:0.84rem;line-height:1.62;color:#cbd5e1;margin:0 0 14px;">
        ${t.desc} <a href="returns.html" style="color:#38bdf8;text-decoration:none;font-weight:600;">${t.policy}</a>
      </p>
      <div id="kqCookiePrefsPanel" style="display:none;margin-bottom:14px;padding:12px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.12);border-radius:8px;font-size:0.8rem;color:#e4e4e7;gap:8px;flex-direction:column;">
        <label style="display:flex;align-items:center;gap:8px;opacity:0.75;"><input type="checkbox" checked disabled /> <span>${t.req}</span></label>
        <label style="display:flex;align-items:center;gap:8px;cursor:pointer;"><input type="checkbox" id="kqCkAna" ${saved.analytics ? "checked" : ""} /> <span>${t.ana}</span></label>
        <label style="display:flex;align-items:center;gap:8px;cursor:pointer;"><input type="checkbox" id="kqCkMkt" ${saved.personalization ? "checked" : ""} /> <span>${t.mkt}</span></label>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
        <button type="button" id="kqCookieAccept" style="padding:10px 14px;border-radius:4px;border:none;background:linear-gradient(90deg,#d9001b 0%,#990014 100%);color:#ffffff;font-size:0.88rem;font-weight:700;cursor:pointer;letter-spacing:0.04em;">${t.accept}</button>
        <button type="button" id="kqCookieDecline" style="padding:10px 14px;border-radius:4px;border:1px solid rgba(255,255,255,0.28);background:rgba(255,255,255,0.05);color:#e4e4e7;font-size:0.88rem;font-weight:600;cursor:pointer;letter-spacing:0.04em;">${t.decline}</button>
      </div>
      <div style="margin-top:10px;text-align:center;">
        <button type="button" id="kqCookiePrefsBtn" style="background:transparent;border:none;color:#94a3b8;font-size:0.78rem;text-decoration:underline;cursor:pointer;">${t.prefs}</button>
      </div>
    `;
    card.style.display = "block";
    document.getElementById("kqCookieClose")?.addEventListener("click", () => { card.style.display = "none"; });
    document.getElementById("kqCookieAccept")?.addEventListener("click", () => saveConsent({ analytics: true, personalization: true }));
    document.getElementById("kqCookieDecline")?.addEventListener("click", () => saveConsent({ analytics: false, personalization: false }));
    const prefsBtn = document.getElementById("kqCookiePrefsBtn");
    const panel = document.getElementById("kqCookiePrefsPanel");
    prefsBtn?.addEventListener("click", () => {
      if (panel.style.display === "none") {
        panel.style.display = "flex";
        prefsBtn.textContent = t.save;
        prefsBtn.style.color = "#38bdf8";
      } else {
        saveConsent({
          analytics: document.getElementById("kqCkAna")?.checked,
          personalization: document.getElementById("kqCkMkt")?.checked
        });
      }
    });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      const saved = getSavedConsent();
      if (saved) applyTrackingConsent(saved);
      else window.kqOpenCookieBanner();
    });
  } else {
    const saved = getSavedConsent();
    if (saved) applyTrackingConsent(saved);
    else window.kqOpenCookieBanner();
  }
  // Footer Newsletter Subscription -> /api/contact (D1 + Email notification)
  document.addEventListener("submit", async (ev) => {
    const form = ev.target && ev.target.closest ? ev.target.closest("form.rog-newsletter") : null;
    if (!form) return;
    ev.preventDefault();
    const input = form.querySelector("input[type='email']");
    const btn = form.querySelector("button[type='submit'], button");
    const email = (input && input.value ? input.value.trim() : "");
    if (!email || !btn) return;
    const lang = (localStorage.getItem("kq_lang") || document.documentElement.lang || "zh").toLowerCase().slice(0, 2);
    const doneLbl = { zh: "已訂閱 ✓", en: "Subscribed ✓", ja: "登録完了 ✓", de: "Abonniert ✓", fr: "Inscrit ✓", es: "Suscrito ✓", it: "Iscritto ✓" }[lang] || "Subscribed ✓";
    const errLbl = { zh: "請重試", en: "Retry", ja: "再試行", de: "Fehler", fr: "Erreur", es: "Reintentar", it: "Riprova" }[lang] || "Retry";
    const prevTxt = btn.textContent;
    btn.disabled = true;
    btn.textContent = "...";
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "newsletter",
          name: "Newsletter Subscriber",
          email,
          subject: "頁尾電子報訂閱 Newsletter Subscription",
          message: `Footer newsletter signup (${lang}) from ${window.location.pathname}`,
          lang
        })
      });
      if (!res.ok) throw new Error("HTTP " + res.status);
      btn.textContent = doneLbl;
      if (input) input.value = "";
      if (typeof gtag === "function") {
        gtag("event", "generate_lead", { form_type: "newsletter", page_path: window.location.pathname });
      }
    } catch (_) {
      btn.textContent = errLbl;
      btn.disabled = false;
      setTimeout(() => { btn.textContent = prevTxt; }, 2200);
    }
  });
  // Kiss Quiet Floating Back-to-Top Button
  if (!document.getElementById("kqBackToTop")) {
    const topBtn = document.createElement("button");
    topBtn.type = "button";
    topBtn.id = "kqBackToTop";
    topBtn.setAttribute("aria-label", "Back to top");
    topBtn.innerHTML = "↑";
    topBtn.style.cssText = "position:fixed;right:18px;bottom:84px;z-index:9980;width:40px;height:40px;border-radius:999px;border:1px solid rgba(56,189,248,0.42);background:rgba(10,16,28,0.88);backdrop-filter:blur(12px);color:#38bdf8;font-size:1.1rem;font-weight:800;cursor:pointer;display:none;align-items:center;justify-content:center;box-shadow:0 8px 24px rgba(0,0,0,0.45);transition:transform 0.15s,opacity 0.2s;";
    document.body.appendChild(topBtn);
    window.addEventListener("scroll", () => {
      topBtn.style.display = window.scrollY > 360 ? "flex" : "none";
    }, { passive: true });
    topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }
})();
