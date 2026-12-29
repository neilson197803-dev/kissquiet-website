/* Kiss Quiet Global 7-Language Localization Engine (zh / en / ja / de / fr / es / it) */
(function () {
  const EXACT_UI = {
    // Nav & Edition Pills
    "官方商城": { en: "Official Online Store", ja: "公式オンラインストア", de: "Offizieller Online-Shop", fr: "Boutique en ligne", es: "Tienda Online Oficial", it: "Negozio Online Ufficiale" },
    "經典版": { en: "Classic Edition", ja: "クラシック版", de: "Classic Edition", fr: "Édition Classic", es: "Edición Clásica", it: "Edizione Classic" },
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
    "公司簡介": {"en":"About Us","ja":"会社概要","de":"Über uns","fr":"À propos","es":"Sobre nosotros","it":"Chi siamo"},
    "Kiss Quiet 凱斯克 · 公司簡介": {"en":"About Kiss Quiet","ja":"Kiss Quiet 会社概要","de":"Über Kiss Quiet","fr":"À propos de Kiss Quiet","es":"Sobre Kiss Quiet","it":"Chi è Kiss Quiet"},
    "源自德國 ECO 節能永續理念，結合台灣精密電力與散熱工藝——Kiss Quiet 凱斯克專注高效能電腦電源供應器與全系列 LED 節能照明研發，以極致靜音與高轉換效率，打造世界一流的電力與光學產品。": {"en":"Born from German ECO sustainability and engineered in Taiwan—Kiss Quiet specializes in high-efficiency PC power supplies and full-series LED lighting built for ultra-quiet acoustics and reliability.","ja":"ドイツのECO省エネ理念と台湾の精密電源・放熱技術を融合。Kiss Quietは超高効率PC電源ユニットと省エネLED照明の開発に注力しています。","de":"Aus deutscher ECO-Nachhaltigkeit und taiwanischer Ingenieurskunst entstanden – Kiss Quiet entwickelt hocheffiziente PC-Netzteile und langlebige LED-Beleuchtung.","fr":"Né de la philosophie ECO allemande et conçu à Taïwan, Kiss Quiet développe des alimentations PC haute efficacité et des luminaires LED ultra-silencieux.","es":"Nacido de la filosofía ECO alemana e ingeniería de Taiwán, Kiss Quiet desarrolla fuentes de poder PC de alta eficiencia e iluminación LED sostenible.","it":"Nato dalla filosofia ECO tedesca e progettato a Taiwan, Kiss Quiet sviluppa alimentatori PC ad alta efficienza e illuminazione LED ultra-silenziosa."},
    "探索電源供應器": {"en":"Explore Power Supplies","ja":"電源ユニットを見る","de":"Netzteile entdecken","fr":"Découvrir les alimentations","es":"Explorar fuentes de poder","it":"Scopri gli alimentatori"},
    "聯絡總部": {"en":"Contact HQ","ja":"本社へのお問い合わせ","de":"Zentrale kontaktieren","fr":"Contacter le siège","es":"Contactar sede","it":"Contatta la sede"},
    "品牌故事 · 源自德國 ECO 理念 × 台灣研發總部": {"en":"Brand Story · German ECO Philosophy × Taiwan R&D HQ","ja":"ブランドストーリー · ドイツECO理念 × 台湾研究開発本社","de":"Markengeschichte · Deutsche ECO-Philosophie × Taiwan R&D","fr":"Histoire · Philosophie ECO Allemande × R&D Taïwan","es":"Historia · Filosofía ECO Alemana × I+D Taiwán","it":"Storia del Brand · Filosofia ECO Tedesca × R&S Taiwan"},
    "Kiss Quiet 凱斯克": {"en":"Kiss Quiet","ja":"Kiss Quiet","de":"Kiss Quiet","fr":"Kiss Quiet","es":"Kiss Quiet","it":"Kiss Quiet"},
    "立足台灣新北市樹林研發總部，深耕高轉換效率電腦電源供應器（PSU）與高效散熱 LED 節能照明兩大核心領域。我們秉持德國 ECO 節能與極致靜音的品牌精神，將嚴謹的工業級穩壓架構、全日系電容選料與精密散熱力學，落實於每一款面向全球電競玩家、AI 工作站與商業照明場域的產品之中。": {"en":"Headquartered in Shulin, New Taipei City, Taiwan, Kiss Quiet focuses on high-efficiency PC power supplies (PSU) and thermal-engineered LED lighting. Guided by German ECO efficiency and ultra-quiet acoustics, we bring industrial voltage regulation, Japanese capacitors, and precision cooling to gamers, AI workstations, and commercial spaces worldwide.","ja":"台湾・新北市樹林区の研究開発本社を拠点に、高効率PC電源ユニット（PSU）と高放熱LED照明の2大分野を展開。ドイツのECO省エネと静音設計の精神のもと、産業グレードの電源回路と日本製コンデンサを世界中のゲーマー・AIワークステーション・商業施設へ届けています。","de":"Mit F&E-Hauptsitz in Shulin, New Taipei City (Taiwan), widmet sich Kiss Quiet hocheffizienten PC-Netzteilen und thermisch optimierter LED-Beleuchtung. Nach deutscher ECO-Philosophie fertigen wir für Gamer, AI-Workstations und Gewerbeobjekte weltweit.","fr":"Basé à Shulin (Nouveau Taipei, Taïwan), Kiss Quiet conçoit des alimentations PC haute efficacité et des éclairages LED à dissipation thermique avancée pour les joueurs, stations IA et espaces commerciaux.","es":"Con sede de I+D en Shulin, Nuevo Taipéi (Taiwán), Kiss Quiet desarrolla fuentes de poder PC de alta eficiencia e iluminación LED con disipación avanzada para gamers, estaciones IA y comercios.","it":"Con sede R&S a Shulin, Nuova Taipei (Taiwan), Kiss Quiet progetta alimentatori PC ad alta efficienza e illuminazione LED ad alta dissipazione per gamer, workstation IA e spazi commerciali."},
    "在電源領域，我們領先推出": {"en":"In power supplies, we lead with ","ja":"電源分野では、","de":"Im Bereich Netzteile führen wir mit ","fr":"En alimentation PC, nous proposons ","es":"En fuentes de poder, lideramos con ","it":"Negli alimentatori guidiamo con "},
    "MIT 台灣製造雙鈦金旗艦 AIBARZA 1616W（80 PLUS & Cybenetics Titanium + GaN MOSFET）": {"en":"Made-in-Taiwan Dual-Titanium flagship AIBARZA 1616W (80 PLUS & Cybenetics Titanium + GaN MOSFET)","ja":"台湾製デュアルTitaniumフラッグシップ AIBARZA 1616W（80 PLUS & Cybenetics Titanium + GaN MOSFET）","de":"Made-in-Taiwan Dual-Titanium-Flaggschiff AIBARZA 1616W (80 PLUS & Cybenetics Titanium + GaN MOSFET)","fr":"le fleuron Double Titanium fabriqué à Taïwan AIBARZA 1616W (80 PLUS & Cybenetics Titanium + GaN MOSFET)","es":"el buque insignia Doble Titanium hecho en Taiwán AIBARZA 1616W (80 PLUS & Cybenetics Titanium + GaN MOSFET)","it":"l'ammiraglia Doppio Titanium Made in Taiwan AIBARZA 1616W (80 PLUS & Cybenetics Titanium + GaN MOSFET)"},
    "，以及全面支援 ATX 3.1 與 PCIe 5.1 的": {"en":", alongside our full ATX 3.1 & PCIe 5.1 lineup including ","ja":"をはじめ、ATX 3.1 & PCIe 5.1完全対応の","de":", sowie unserem kompletten ATX 3.1 & PCIe 5.1 Sortiment aus ","fr":", ainsi que notre gamme complète ATX 3.1 & PCIe 5.1 ","es":", junto con nuestra línea completa ATX 3.1 y PCIe 5.1 de ","it":", insieme alla nostra gamma completa ATX 3.1 e PCIe 5.1 "},
    "ARES 白金牌、SILENT G3 金牌全模組、SILENT GX3 與 MEGA-B II": {"en":"ARES Platinum, SILENT G3 Gold Modular, SILENT GX3, and MEGA-B II","ja":"ARES Platinum、SILENT G3 Goldフルモジュラー、SILENT GX3、MEGA-B II","de":"ARES Platinum, SILENT G3 Gold Modular, SILENT GX3 und MEGA-B II","fr":"ARES Platinum, SILENT G3 Gold Modulaire, SILENT GX3 et MEGA-B II","es":"ARES Platinum, SILENT G3 Gold Modular, SILENT GX3 y MEGA-B II","it":"ARES Platinum, SILENT G3 Gold Modulare, SILENT GX3 e MEGA-B II"},
    "全系列產品線；在照明領域，更將高階電源的穩壓與全鋁鰭散熱工藝延伸至": {"en":"; in lighting, we extend our precision power regulation and full-aluminum fin cooling to ","ja":"を展開。照明分野では高品位電源の安定技術とフルアルミフィン放熱を","de":"; im Lichtbereich übertragen wir unsere präzise Spannungsregelung und Vollaluminium-Kühlung auf ","fr":"; en éclairage, nous appliquons notre régulation de précision et dissipation aluminium à ","es":"; en iluminación, extendemos nuestra regulación de precisión y disipación de aluminio a ","it":"; nell'illuminazione estendiamo la regolazione di precisione e la dissipazione in alluminio a "},
    "全系列 LED 節能照明燈具": {"en":"our full-series ECO LED lighting","ja":"省エネLED照明全シリーズ","de":"unsere gesamte ECO-LED-Beleuchtungsserie","fr":"toute notre gamme d'éclairage LED ECO","es":"toda nuestra serie de iluminación LED ECO","it":"tutta la nostra gamma di illuminazione LED ECO"},
    "，以真實足瓦、高光效與長壽命實踐地球永續節能。": {"en":", delivering true wattage, high efficacy, and long service life.","ja":"へと応用し、実効ワット数と高効率・長寿命を実現しています。","de":" – für echte Wattzahl, hohe Lichtausbeute und lange Lebensdauer.","fr":", offrant une puissance réelle, un haut rendement et une longue durée de vie.","es":", logrando vataje real, alta eficacia y larga vida útil.","it":", offrendo wattaggio reale, alta efficienza e lunga durata."},
    "MIT 雙鈦金": {"en":"MIT Dual Titanium","ja":"台湾製デュアルTitanium","de":"MIT Dual-Titanium","fr":"Double Titanium MIT","es":"Doble Titanium MIT","it":"Doppio Titanium MIT"},
    "台灣研發製造 · 80 PLUS & Cybenetics": {"en":"Taiwan R&D & Mfg · 80 PLUS & Cybenetics","ja":"台湾自社開発・製造 · 80 PLUS & Cybenetics","de":"Taiwan R&D & Fertigung · 80 PLUS & Cybenetics","fr":"R&D & Fab. Taïwan · 80 PLUS & Cybenetics","es":"I+D y Fab. Taiwán · 80 PLUS & Cybenetics","it":"R&S e Prod. Taiwan · 80 PLUS & Cybenetics"},
    "新世代 AI 與旗艦顯卡電力標準": {"en":"Next-Gen AI & Flagship GPU Power Standard","ja":"次世代AI・フラッグシップGPU電源基準","de":"Power-Standard für Next-Gen AI & GPUs","fr":"Standard d'alimentation IA & GPU nouvelle génération","es":"Estándar de energía para IA y GPUs insignia","it":"Standard energetico per IA e GPU di punta"},
    "最高 10 年": {"en":"Up to 10 Years","ja":"最長10年保証","de":"Bis zu 10 Jahre","fr":"Jusqu'à 10 ans","es":"Hasta 10 años","it":"Fino a 10 anni"},
    "台灣原廠直營安心保固承諾": {"en":"Factory-Direct Official Warranty","ja":"メーカー直営安心保証","de":"Direkte Herstellergarantie","fr":"Garantie constructeur directe","es":"Garantía oficial directa de fábrica","it":"Garanzia ufficiale diretta"},
    "ECO 全系列": {"en":"Full ECO Lineup","ja":"ECO 全シリーズ","de":"Komplette ECO-Serie","fr":"Gamme ECO complète","es":"Línea ECO completa","it":"Gamma ECO completa"},
    "電源穩壓 × 全鋁鰭 LED 節能照明": {"en":"Power Regulation × Full-Aluminum LED","ja":"精密電源 × フルアルミ放熱LED照明","de":"Netzteiltechnik × Vollalu-LED-Licht","fr":"Régulation PSU × LED tout aluminium","es":"Regulación PSU × LED aluminio","it":"Regolazione PSU × LED alluminio"},
    "AI 旗艦電源研發": {"en":"AI Flagship PSU R&D","ja":"AIフラッグシップ電源開発","de":"AI-Flaggschiff-Netzteil F&E","fr":"R&D Alimentations Flagship IA","es":"I+D Fuentes Insignia IA","it":"R&S Alimentatori Flagship IA"},
    "從 450W 銅牌到 1616W MIT 雙鈦金旗艦，全線導入全日系電容、壓紋扁線與多重安全保護（OCP/OVP/UVP/SCP/OPP/OTP）。": {"en":"From 450W Bronze to 1616W MIT Dual Titanium, featuring Japanese capacitors, embossed flat cables, and 6-way/8-way circuit protection (OCP/OVP/UVP/SCP/OPP/OTP).","ja":"450W Bronzeから1616W台湾製デュアルTitaniumまで、日本製コンデンサ・エンボスケーブル・多重保護回路（OCP/OVP/UVP/SCP/OPP/OTP）を標準搭載。","de":"Von 450W Bronze bis 1616W MIT Dual-Titanium mit japanischen Kondensatoren, geprägten Flachkabeln und umfassendem Schutz (OCP/OVP/UVP/SCP/OPP/OTP).","fr":"De 450W Bronze à 1616W Double Titanium MIT, avec condensateurs japonais, câbles plats gaufrés et protections complètes (OCP/OVP/UVP/SCP/OPP/OTP).","es":"Desde 450W Bronze hasta 1616W Doble Titanium MIT, con condensadores japoneses, cables gofrados y protecciones múltiples (OCP/OVP/UVP/SCP/OPP/OTP).","it":"Da 450W Bronze a 1616W Doppio Titanium MIT, con condensatori giapponesi, cavi piatti goffrati e protezioni multiple (OCP/OVP/UVP/SCP/OPP/OTP)."},
    "涵蓋吸頂燈、平板燈、IP66 微波感應／防水投光燈、軌道燈、嵌燈、燈泡與 T8/T5 燈管，嚴選美國普瑞與台灣億光高亮燈珠。": {"en":"Covering ceiling lights, panels, IP66 microwave sensor & waterproof floodlights, track lights, downlights, bulbs, and T8/T5 tubes with US Bridgelux & Taiwan Everlight LEDs.","ja":"シーリング、パネル、IP66マイクロ波センサー／防水投光器、ダクトレール、ダウンライト、電球、T8/T5直管まで米国Bridgelux・台湾Everlight製LEDを採用。","de":"Umfasst Deckenleuchten, Panels, IP66 Sensor-/Fluter, Stromschienenstrahler, Downlights, Birnen und T8/T5-Röhren mit US Bridgelux & Everlight LEDs.","fr":"Couvrant plafonniers, dalles, projecteurs IP66 à détecteur, spots sur rail, downlights, ampoules et tubes T8/T5 avec puces Bridgelux US & Everlight.","es":"Abarca plafones, paneles, focos IP66 con sensor, carriles, downlights, bombillas y tubos T8/T5 con chips Bridgelux EE.UU. y Everlight.","it":"Include plafoniere, pannelli, fari IP66 con sensore, faretti a binario, downlight, lampadine e tubi T8/T5 con chip Bridgelux USA ed Everlight."},
    "台灣研發與嚴格品管": {"en":"Taiwan R&D & Strict QC","ja":"台湾自社開発・厳格な品質管理","de":"Taiwan F&E & Strenge Qualitätskontrolle","fr":"R&D Taïwan & Contrôle Qualité Strict","es":"I+D Taiwán y Control de Calidad Estricto","it":"R&S Taiwan e Controllo Qualità Rigoroso"},
    "總部位於台灣新北市樹林區佳園路三段550號，嚴格執行出廠負載測試與台灣 BSMI 安全認證，確保每一件出貨品質。": {"en":"Headquartered at No. 550, Sec. 3, Jiayuan Rd., Shulin Dist., New Taipei City, Taiwan, performing strict burn-in load tests and BSMI safety compliance on every unit.","ja":"台湾新北市樹林区佳園路三段550号の本社にて、全数負荷試験および台湾BSMI安全認証を徹底し、高い品質を保証します。","de":"Hauptsitz in Shulin, New Taipei City, Taiwan – mit strengen Volllast-Tests und BSMI-Sicherheitszertifizierung für jedes Gerät.","fr":"Basé à Shulin, Nouveau Taipei, Taïwan, avec tests de charge en usine et certifications BSMI rigoureuses sur chaque unité.","es":"Con sede en Shulin, Nuevo Taipéi, Taiwán, ejecutando pruebas de carga en fábrica y certificaciones BSMI en cada unidad.","it":"Sede a Shulin, Nuova Taipei, Taiwan, con rigorosi test di carico in fabbrica e certificazioni di sicurezza BSMI su ogni unità."},
    "全球經銷與快速售後": {"en":"Global Distribution & Fast Support","ja":"グローバル展開・迅速なサポート","de":"Globaler Vertrieb & Schneller Service","fr":"Distribution Mondiale & SAV Rapide","es":"Distribución Global y Soporte Rápido","it":"Distribuzione Globale e Assistenza Rapida"},
    "產品行銷亞洲、歐洲與美洲市場，並提供台灣原廠線上保固註冊、RMA 快速檢測與官方 LINE 即時技術支援。": {"en":"Distributed across Asia, Europe, and the Americas with online warranty registration, fast RMA diagnostics, and official LINE technical support.","ja":"アジア・欧州・米州へ展開し、オンライン保証登録、迅速なRMA診断、公式LINE技術サポートを提供しています。","de":"Vertrieb in Asien, Europa und Amerika mit Online-Garantieregistrierung, schneller RMA-Diagnose und offiziellem LINE-Support.","fr":"Distribué en Asie, Europe et Amériques avec enregistrement de garantie en ligne, diagnostic RMA rapide et support LINE officiel.","es":"Distribuido en Asia, Europa y América con registro de garantía en línea, diagnóstico RMA rápido y soporte técnico oficial por LINE.","it":"Distribuito in Asia, Europa e Americhe con registrazione garanzia online, diagnostica RMA rapida e supporto tecnico ufficiale LINE."},
    "台灣研發總部 · 精密電源工藝": {"en":"Taiwan R&D HQ · Precision PSU Craft","ja":"台湾研究開発本社 · 精密電源技術","de":"Taiwan R&D-Zentrale · Präzisions-Netzteile","fr":"Siège R&D Taïwan · Ingénierie PSU","es":"Sede I+D Taiwán · Ingeniería PSU","it":"Sede R&S Taiwan · Ingegneria PSU"},
    "Kiss Quiet 凱斯克 · 台灣新北市樹林區": {"en":"Kiss Quiet · Shulin Dist., New Taipei City, Taiwan","ja":"Kiss Quiet · 台湾新北市樹林区","de":"Kiss Quiet · Shulin, New Taipei City, Taiwan","fr":"Kiss Quiet · Shulin, Nouveau Taipei, Taïwan","es":"Kiss Quiet · Shulin, Nuevo Taipéi, Taiwán","it":"Kiss Quiet · Shulin, Nuova Taipei, Taiwan"},
    "佳園路三段550號": {"en":"No. 550, Sec. 3, Jiayuan Rd.","ja":"佳園路三段550号","de":"No. 550, Sec. 3, Jiayuan Rd.","fr":"No. 550, Sec. 3, Jiayuan Rd.","es":"No. 550, Sec. 3, Jiayuan Rd.","it":"No. 550, Sec. 3, Jiayuan Rd."},
    "探索旗艦電源": {"en":"Explore Flagship PSUs","ja":"フラッグシップ電源を見る","de":"Flaggschiff-Netzteile","fr":"Voir les PSU Flagship","es":"Ver fuentes insignia","it":"Scopri i PSU Flagship"},
    "德國 ECO 散熱延續": {"en":"German ECO Cooling Heritage","ja":"ドイツECO放熱技術の継承","de":"Deutsche ECO-Kühlungstradition","fr":"Héritage thermique ECO allemand","es":"Herencia térmica ECO alemana","it":"Eredità termica ECO tedesca"},
    "將高階電源穩壓與散熱工藝導入": {"en":"Bringing flagship PSU voltage regulation & cooling to ","ja":"ハイエンド電源の安定回路と放熱技術を","de":"Spitzen-Netzteilregelung und Kühltechnik für ","fr":"La régulation et dissipation des PSU haut de gamme appliquées à ","es":"Llevando la regulación y disipación de fuentes de gama alta a ","it":"La regolazione e dissipazione dei PSU di fascia alta applicate a "},
    "探索照明系列": {"en":"Explore LED Series","ja":"LED照明を見る","de":"LED-Serie entdecken","fr":"Découvrir la gamme LED","es":"Explorar línea LED","it":"Scopri la gamma LED"},
    "請先選擇洲別，再點選國家／地區，查看 Kiss Quiet 凱斯克授權實體經銷商、官方線上購物平台與各國代理窗口。": {"en":"Select a region and country/territory to view Kiss Quiet authorized distributors, physical retail stores, and official online marketplaces.","ja":"地域および国・地域を選択して、Kiss Quiet 正規代理店、実店舗、公式オンラインストアをご確認いただけます。","de":"Wählen Sie eine Region und ein Land aus, um autorisierte Kiss Quiet Distributoren, Fachhändler und Online-Shops anzuzeigen.","fr":"Sélectionnez une région et un pays pour consulter les distributeurs agréés, magasins et boutiques en ligne Kiss Quiet.","es":"Seleccione una región y país para ver los distribuidores autorizados, tiendas físicas y plataformas en línea de Kiss Quiet.","it":"Seleziona una regione e un paese per visualizzare i distributori autorizzati, i negozi fisici e gli shop online Kiss Quiet."},
    "香港 / 澳門 HK & Macau": {"en":"HK & Macau","ja":"香港・マカオ","de":"HK & Macau","fr":"HK & Macao","es":"HK y Macao","it":"HK e Macao"},
    "新加坡 Singapore": {"en":"Singapore","ja":"シンガポール","de":"Singapur","fr":"Singapour","es":"Singapur","it":"Singapore"},
    "馬來西亞 Malaysia": {"en":"Malaysia","ja":"マレーシア","de":"Malaysia","fr":"Malaisie","es":"Malasia","it":"Malesia"},
    "泰國 Thailand": {"en":"Thailand","ja":"タイ","de":"Thailand","fr":"Thaïlande","es":"Tailandia","it":"Thailandia"},
    "越南 Vietnam": {"en":"Vietnam","ja":"ベトナム","de":"Vietnam","fr":"Vietnam","es":"Vietnam","it":"Vietnam"},
    "菲律賓 / 印尼 PH & ID": {"en":"Philippines & Indonesia","ja":"フィリピン・インドネシア","de":"Philippinen & Indonesien","fr":"Philippines & Indonésie","es":"Filipinas e Indonesia","it":"Filippine e Indonesia"},
    "印度 India": {"en":"India","ja":"インド","de":"Indien","fr":"Inde","es":"India","it":"India"},
    "英 / 法 / 西 / 荷 Western Europe": {"en":"UK / FR / ES / NL / IT","ja":"英・仏・西・蘭・伊","de":"UK / FR / ES / NL / IT","fr":"UK / FR / ES / NL / IT","es":"UK / FR / ES / NL / IT","it":"UK / FR / ES / NL / IT"},
    "美國 / 加拿大 North America": {"en":"USA & Canada","ja":"米国・カナダ","de":"USA & Kanada","fr":"États-Unis & Canada","es":"EE. UU. y Canadá","it":"USA e Canada"},
    "中南美洲 Latin America": {"en":"Latin America","ja":"中南米","de":"Lateinamerika","fr":"Amérique latine","es":"Latinoamérica","it":"America Latina"},
    "南非 / 北非 / 東非 Africa": {"en":"South / North / East Africa","ja":"南・北・東アフリカ","de":"Süd-/Nord-/Ostafrika","fr":"Afrique du Sud / Nord / Est","es":"África del Sur / Norte / Este","it":"Africa del Sud / Nord / Est"},
    "澳洲 / 紐西蘭 Oceania": {"en":"Australia & New Zealand","ja":"豪州・NZ","de":"Australien & Neuseeland","fr":"Australie & Nouvelle-Zélande","es":"Australia y Nueva Zelanda","it":"Australia e Nuova Zelanda"},
    "① 台灣授權代理商（Authorized Distributors）": {"en":"① Taiwan Authorized Distributors","ja":"① 台湾正規代理店（Authorized Distributors）","de":"① Autorisierte Distributoren in Taiwan","fr":"① Distributeurs agréés à Taïwan","es":"① Distribuidores autorizados en Taiwán","it":"① Distributori autorizzati a Taiwan"},
    "TAIWAN DISTRIBUTOR · 授權代理商": {"en":"TAIWAN DISTRIBUTOR","ja":"台湾正規代理店","de":"TAIWAN-DISTRIBUTOR","fr":"DISTRIBUTEUR TAÏWAN","es":"DISTRIBUIDOR TAIWÁN","it":"DISTRIBUTORE TAIWAN"},
    "立光科技": {"en":"Krone Technology (立光科技)","ja":"立光科技 (Krone)","de":"Krone Technology (立光科技)","fr":"Krone Technology (立光科技)","es":"Krone Technology (立光科技)","it":"Krone Technology (立光科技)"},
    "台灣授權電腦零組件與電源供應器代理商，亦同步於蝦皮購物等平台提供 Kiss Quiet 正品現貨與售後諮詢。": {"en":"Authorized Taiwan PC component & PSU distributor providing authentic Kiss Quiet stock and after-sales support across retail and Shopee.","ja":"台湾の正規PCパーツ・電源代理店。実店舗およびShopeeなどでKiss Quiet正規品とサポートを提供。","de":"Autorisierter taiwanischer PC-Komponenten- und Netzteil-Distributor mit Originalware und Support.","fr":"Distributeur taïwanais agréé de composants PC et d'alimentations Kiss Quiet avec stock et SAV.","es":"Distribuidor autorizado en Taiwán de componentes PC y fuentes Kiss Quiet con stock y soporte.","it":"Distributore autorizzato a Taiwan di componenti PC e alimentatori Kiss Quiet con stock e assistenza."},
    "前往立光科技官網 →": {"en":"Visit Krone Website →","ja":"立光科技公式サイトへ →","de":"Zur Krone-Website →","fr":"Site officiel Krone →","es":"Ir a Krone →","it":"Vai a Krone →"},
    "鈞嵐企業": {"en":"aibo / Junlan Enterprise (鈞嵐企業)","ja":"鈞嵐企業 (aibo)","de":"aibo / Junlan Enterprise (鈞嵐企業)","fr":"aibo / Junlan Enterprise (鈞嵐企業)","es":"aibo / Junlan Enterprise (鈞嵐企業)","it":"aibo / Junlan Enterprise (鈞嵐企業)"},
    "台灣授權電腦周邊與電源供應器代理商（aibo 官方通路），提供 Kiss Quiet 原廠正品經銷與全台通路服務。": {"en":"Authorized Taiwan PC peripheral & PSU distributor (aibo official channel) serving nationwide dealers with authentic Kiss Quiet products.","ja":"台湾の正規PC周辺機器・電源代理店（aibo公式チャネル）。全国の販売店へKiss Quiet正規品を供給。","de":"Autorisierter taiwanischer Peripherie- und Netzteil-Distributor (aibo) für den landesweiten Fachhandel.","fr":"Distributeur agréé à Taïwan (canal officiel aibo) desservant les revendeurs avec des produits Kiss Quiet.","es":"Distribuidor autorizado en Taiwán (canal oficial aibo) para tiendas de todo el país.","it":"Distributore autorizzato a Taiwan (canale ufficiale aibo) per i rivenditori nazionali."},
    "前往鈞嵐企業官網 →": {"en":"Visit aibo Website →","ja":"鈞嵐企業公式サイトへ →","de":"Zur aibo-Website →","fr":"Site officiel aibo →","es":"Ir a aibo →","it":"Vai a aibo →"},
    "② 台灣授權實體門市（Authorized Physical Retail Stores）": {"en":"② Taiwan Authorized Physical Retail Stores","ja":"② 台湾正規実店舗（Authorized Retail Stores）","de":"② Autorisierte Fachgeschäfte in Taiwan","fr":"② Magasins physiques agréés à Taïwan","es":"② Tiendas físicas autorizadas en Taiwán","it":"② Negozi fisici autorizzati a Taiwan"},
    "PHYSICAL RETAIL · 全台連鎖門市": {"en":"PHYSICAL RETAIL · NATIONWIDE CHAIN","ja":"実店舗 · 台湾全土チェーン","de":"FACHHANDEL · LANDESWEIT","fr":"MAGASIN · RÉSEAU NATIONAL","es":"TIENDA FÍSICA · CADENA NACIONAL","it":"NEGOZIO FISICO · CATENA NAZIONALE"},
    "欣亞數位": {"en":"Sinya Digital (欣亞數位)","ja":"欣亞數位 (Sinya)","de":"Sinya Digital (欣亞數位)","fr":"Sinya Digital (欣亞數位)","es":"Sinya Digital (欣亞數位)","it":"Sinya Digital (欣亞數位)"},
    "全台連鎖電腦 DIY 裝機與電競零組件零售通路，線上估價單與全台實體門市皆可選購 Kiss Quiet 正品。": {"en":"Nationwide Taiwan PC DIY & gaming retail chain offering authentic Kiss Quiet PSUs online and across all physical branches.","ja":"台湾全土に展開するPC DIY・ゲーミングパーツ大手チェーン。オンライン見積りと実店舗でKiss Quiet製品を販売。","de":"Landesweite taiwanische PC-DIY- und Gaming-Handelskette mit Online-Konfigurator und Filialen.","fr":"Chaîne taïwanaise de composants PC DIY et gaming proposant les produits Kiss Quiet en ligne et en magasin.","es":"Cadena nacional de PC DIY y gaming en Taiwán con productos Kiss Quiet en línea y en tiendas físicas.","it":"Catena nazionale di componenti PC DIY e gaming a Taiwan con prodotti Kiss Quiet online e in negozio."},
    "前往欣亞數位官網 →": {"en":"Visit Sinya Website →","ja":"欣亞數位公式サイトへ →","de":"Zur Sinya-Website →","fr":"Site officiel Sinya →","es":"Ir a Sinya →","it":"Vai a Sinya →"},
    "PHYSICAL RETAIL · 授權實體門市": {"en":"PHYSICAL RETAIL · AUTHORIZED STORE","ja":"正規実店舗","de":"AUTORISIERTER FACHHANDEL","fr":"MAGASIN AGRÉÉ","es":"TIENDA AUTORIZADA","it":"NEGOZIO AUTORIZZATO"},
    "台灣授權 3C 與電腦零組件實體門市通路，提供 Kiss Quiet 電源供應器現貨諮詢與裝機選購服務。": {"en":"Authorized Taiwan 3C & PC component retail store offering in-stock Kiss Quiet PSUs and PC build consultation.","ja":"台湾の正規PCパーツ販売店。Kiss Quiet電源ユニットの店頭販売・自作相談に対応。","de":"Autorisierter PC-Fachhändler in Taiwan mit Kiss Quiet Netzteilen ab Lager und Einbauberatung.","fr":"Magasin taïwanais agréé proposant les alimentations Kiss Quiet en stock et conseils de montage.","es":"Tienda autorizada en Taiwán con stock de fuentes Kiss Quiet y asesoría de armado.","it":"Negozio autorizzato a Taiwan con alimentatori Kiss Quiet in pronta consegna e consulenza."},
    "PHYSICAL RETAIL · 授權實體與自取門市": {"en":"PHYSICAL RETAIL · STORE & PICKUP","ja":"正規実店舗・店頭受取","de":"FACHHANDEL & ABHOLUNG","fr":"MAGASIN & RETRAIT","es":"TIENDA Y RETIRO","it":"NEGOZIO E RITIRO"},
    "小白的生活工場": {"en":"Xiaobai PC Workshop (小白的生活工場)","ja":"小白的生活工場","de":"Xiaobai PC Workshop (小白的生活工場)","fr":"Xiaobai PC Workshop (小白的生活工場)","es":"Xiaobai PC Workshop (小白的生活工場)","it":"Xiaobai PC Workshop (小白的生活工場)"},
    "台灣知名電腦 DIY 零組件與散熱改裝專賣店（提供實體自取與線上賣場服務），展售 Kiss Quiet 正品電源。": {"en":"Well-known Taiwan PC DIY & cooling specialist (in-store pickup & online store) carrying authentic Kiss Quiet PSUs.","ja":"台湾の著名PC自作・冷却パーツ専門店（店頭受取・オンライン対応）。Kiss Quiet正規品を販売。","de":"Bekannter taiwanischer PC-DIY- und Kühlspezialist (Abholung & Online-Shop) mit Kiss Quiet Netzteilen.","fr":"Spécialiste taïwanais reconnu du PC DIY et refroidissement (retrait en magasin et en ligne).","es":"Especialista taiwanés en PC DIY y refrigeración (retiro en tienda y venta en línea).","it":"Specialista taiwanese di PC DIY e raffreddamento (ritiro in negozio e shop online)."},
    "前往小白的生活工場 →": {"en":"Visit Xiaobai Store →","ja":"小白的生活工場へ →","de":"Zum Xiaobai-Shop →","fr":"Voir Xiaobai →","es":"Ir a Xiaobai →","it":"Vai a Xiaobai →"},
    "PHYSICAL RETAIL · 授權實體與線上門市": {"en":"PHYSICAL RETAIL & ONLINE STORE","ja":"正規実店舗・オンラインショップ","de":"FACHHANDEL & ONLINE-SHOP","fr":"MAGASIN & BOUTIQUE EN LIGNE","es":"TIENDA FÍSICA Y ONLINE","it":"NEGOZIO FISICO E ONLINE"},
    "超頻電腦": {"en":"Overclocking PC (超頻電腦)","ja":"超頻電腦 (OC PC)","de":"Overclocking PC (超頻電腦)","fr":"Overclocking PC (超頻電腦)","es":"Overclocking PC (超頻電腦)","it":"Overclocking PC (超頻電腦)"},
    "台灣專業電腦 DIY 裝機與電競零組件實體門市，同步提供線上選購與 Kiss Quiet 電源現貨諮詢服務。": {"en":"Professional Taiwan PC DIY & gaming hardware store offering online ordering and in-stock Kiss Quiet PSU consultation.","ja":"台湾のPC自作・ゲーミングパーツ専門店。オンライン購入およびKiss Quiet電源の店頭相談に対応。","de":"Professioneller taiwanischer PC-DIY- und Gaming-Händler mit Online-Bestellung und Beratung.","fr":"Magasin taïwanais spécialisé en PC DIY et gaming avec vente en ligne et conseil Kiss Quiet.","es":"Tienda taiwanesa especializada en PC DIY y gaming con venta online y asesoría Kiss Quiet.","it":"Negozio taiwanese specializzato in PC DIY e gaming con vendita online e consulenza Kiss Quiet."},
    "前往超頻電腦官網 →": {"en":"Visit OC PC Website →","ja":"超頻電腦公式サイトへ →","de":"Zur OC-PC-Website →","fr":"Site Overclocking PC →","es":"Ir a Overclocking PC →","it":"Vai a Overclocking PC →"},
    "德源電腦": {"en":"Deyuan PC (德源電腦)","ja":"德源電腦","de":"Deyuan PC (德源電腦)","fr":"Deyuan PC (德源電腦)","es":"Deyuan PC (德源電腦)","it":"Deyuan PC (德源電腦)"},
    "台灣知名電腦 DIY 零組件實體門市與線上估價平台，提供 Kiss Quiet 正品電源供應器選購與裝機服務。": {"en":"Established Taiwan PC DIY store & online build configurator offering authentic Kiss Quiet PSUs and system assembly.","ja":"台湾の老舗PCパーツ実店舗・オンライン見積りサイト。Kiss Quiet正規電源の販売・組立てに対応。","de":"Etablierter taiwanischer PC-DIY-Händler und Online-Konfigurator mit Kiss Quiet Netzteilen.","fr":"Magasin taïwanais reconnu et configurateur en ligne proposant les alimentations Kiss Quiet.","es":"Reconocida tienda taiwanesa de PC DIY y cotizador online con fuentes Kiss Quiet.","it":"Rinomato negozio taiwanese di PC DIY e configuratore online con alimentatori Kiss Quiet."},
    "前往德源電腦官網 →": {"en":"Visit Deyuan Website →","ja":"德源電腦公式サイトへ →","de":"Zur Deyuan-Website →","fr":"Site Deyuan PC →","es":"Ir a Deyuan PC →","it":"Vai a Deyuan PC →"},
    "逸安資訊": {"en":"Yi-An Info (逸安資訊 · Taichung)","ja":"逸安資訊（台中）","de":"Yi-An Info (逸安資訊 · Taichung)","fr":"Yi-An Info (逸安資訊 · Taichung)","es":"Yi-An Info (逸安資訊 · Taichung)","it":"Yi-An Info (逸安資訊 · Taichung)"},
    "台灣專業電腦 3C 零組件與 DIY 裝機實體門市（台中），提供 Kiss Quiet 原廠電源供應器現貨諮詢與組裝服務。": {"en":"Taichung PC 3C & DIY retail store providing in-stock Kiss Quiet PSUs and custom PC assembly.","ja":"台中のPCパーツ・自作店舗。Kiss Quiet純正電源の在庫相談・組立てに対応。","de":"PC-DIY-Fachgeschäft in Taichung mit Kiss Quiet Netzteilen ab Lager.","fr":"Boutique PC DIY à Taichung proposant les alimentations Kiss Quiet en stock.","es":"Tienda PC DIY en Taichung con stock de fuentes Kiss Quiet y armado.","it":"Negozio PC DIY a Taichung con alimentatori Kiss Quiet in pronta consegna."},
    "聯太電腦實業股份有限公司": {"en":"Lian-Tai Computer Co., Ltd.","ja":"聯太電腦實業","de":"Lian-Tai Computer Co., Ltd.","fr":"Lian-Tai Computer Co., Ltd.","es":"Lian-Tai Computer Co., Ltd.","it":"Lian-Tai Computer Co., Ltd."},
    "台灣授權電腦硬體與系統整合實體門市，提供 Kiss Quiet 原廠電源供應器現貨選購與專業裝機服務。": {"en":"Authorized Taiwan computer hardware & system integration store carrying authentic Kiss Quiet PSUs.","ja":"台湾の正規PCハードウェア・システムインテグレーション店舗。Kiss Quiet純正電源を取扱い。","de":"Autorisierter taiwanischer Computer-Hardware- und Systemintegrator mit Kiss Quiet Netzteilen.","fr":"Magasin taïwanais agréé de matériel informatique et intégration système proposant Kiss Quiet.","es":"Tienda autorizada en Taiwán de hardware e integración de sistemas con fuentes Kiss Quiet.","it":"Negozio autorizzato a Taiwan di hardware e system integration con alimentatori Kiss Quiet."},
    "③ 台灣線上購物平台（Online Shopping Platforms）": {"en":"③ Taiwan Online Shopping Platforms","ja":"③ 台湾オンラインショッピングプラットフォーム","de":"③ Online-Shopping-Plattformen in Taiwan","fr":"③ Plateformes d'achat en ligne à Taïwan","es":"③ Plataformas de compra online en Taiwán","it":"③ Piattaforme di shopping online a Taiwan"},
    "ONLINE · 線上購物": {"en":"ONLINE MARKETPLACE","ja":"公式オンライン取扱","de":"ONLINE-MARKTPLATZ","fr":"BOUTIQUE EN LIGNE","es":"TIENDA ONLINE","it":"SHOP ONLINE"},
    "蝦皮購物 Shopee": {"en":"Shopee Taiwan","ja":"Shopee 台湾 (蝦皮購物)","de":"Shopee Taiwan","fr":"Shopee Taïwan","es":"Shopee Taiwán","it":"Shopee Taiwan"},
    "Kiss Quiet 官方與授權經銷商蝦皮賣場，提供 SILENT G3 / GX3 金牌電源與全系列 LED 燈具現貨直購。": {"en":"Official & authorized Shopee Taiwan stores offering SILENT G3 / GX3 Gold PSUs and full-series LED lighting.","ja":"Shopee台湾の公式・正規ストア。SILENT G3 / GX3電源や全LED照明を取り扱い。","de":"Offizielle & autorisierte Shopee-Shops in Taiwan mit SILENT G3 / GX3 Netzteilen und LED-Beleuchtung.","fr":"Boutiques officielles Shopee Taïwan proposant les alimentations SILENT G3 / GX3 et l'éclairage LED.","es":"Tiendas oficiales en Shopee Taiwán con fuentes SILENT G3 / GX3 e iluminación LED.","it":"Negozi ufficiali Shopee Taiwan con alimentatori SILENT G3 / GX3 e illuminazione LED."},
    "前往蝦皮購物 →": {"en":"Shop on Shopee →","ja":"Shopeeで見る →","de":"Zu Shopee →","fr":"Voir sur Shopee →","es":"Ir a Shopee →","it":"Vai su Shopee →"},
    "酷澎 Coupang 台灣": {"en":"Coupang Taiwan","ja":"Coupang 台湾","de":"Coupang Taiwan","fr":"Coupang Taïwan","es":"Coupang Taiwán","it":"Coupang Taiwan"},
    "火箭速配通路，供應熱門 ATX 3.1 金牌電源（Silent G3 / GX3 黑白雙色）與節能 LED 照明。": {"en":"Rocket delivery marketplace stocking ATX 3.1 Gold PSUs (Silent G3 / GX3 Black & White) and ECO LED lighting.","ja":"ロケット配送対応。人気のATX 3.1ゴールド電源（白・黒）と省エネLED照明を取扱い。","de":"Schnellversand-Marktplatz für ATX 3.1 Gold Netzteile (Schwarz & Weiß) und LED-Beleuchtung.","fr":"Livraison rapide pour alimentations ATX 3.1 Gold (noir/blanc) et éclairage LED.","es":"Entrega rápida para fuentes ATX 3.1 Gold (negro/blanco) e iluminación LED ECO.","it":"Consegna rapida per alimentatori ATX 3.1 Gold (nero/bianco) e illuminazione LED."},
    "前往酷澎台灣 →": {"en":"Shop on Coupang →","ja":"Coupangで見る →","de":"Zu Coupang →","fr":"Voir sur Coupang →","es":"Ir a Coupang →","it":"Vai su Coupang →"},
    "momo 購物網": {"en":"momo Shopping","ja":"momo 購物網","de":"momo Shopping","fr":"momo Shopping","es":"momo Shopping","it":"momo Shopping"},
    "涵蓋 Kiss Quiet 電源供應器與 LED 節能燈具，不定期享平台回饋與分期活動。": {"en":"Carrying Kiss Quiet PSUs and ECO LED lighting with platform rewards and installment options.","ja":"Kiss Quiet電源ユニット・LED照明を取扱い。ポイント還元や分割払いに対応。","de":"Kiss Quiet Netzteile und LED-Leuchten mit Plattform-Boni und Ratenzahlung.","fr":"Alimentations Kiss Quiet et éclairages LED avec remises et paiement échelonné.","es":"Fuentes Kiss Quiet e iluminación LED con recompensas y cuotas.","it":"Alimentatori Kiss Quiet e illuminazione LED con promo e pagamenti rateali."},
    "前往 momo 購物網 →": {"en":"Shop on momo →","ja":"momoで見る →","de":"Zu momo →","fr":"Voir sur momo →","es":"Ir a momo →","it":"Vai su momo →"},
    "東森購物 ETMall": {"en":"ETMall","ja":"東森購物 ETMall","de":"ETMall","fr":"ETMall","es":"ETMall","it":"ETMall"},
    "提供 Kiss Quiet ATX 3.1 電源供應器與 LED 照明燈具線上選購與東森幣折抵。": {"en":"Offering Kiss Quiet ATX 3.1 power supplies and LED lighting online with ETMall rewards.","ja":"Kiss Quiet ATX 3.1電源・LED照明をオンライン販売。","de":"Kiss Quiet ATX 3.1 Netzteile und LED-Beleuchtung online.","fr":"Alimentations ATX 3.1 et luminaires LED Kiss Quiet en ligne.","es":"Fuentes ATX 3.1 e iluminación LED Kiss Quiet online.","it":"Alimentatori ATX 3.1 e illuminazione LED Kiss Quiet online."},
    "前往東森購物 →": {"en":"Shop on ETMall →","ja":"ETMallで見る →","de":"Zu ETMall →","fr":"Voir sur ETMall →","es":"Ir a ETMall →","it":"Vai su ETMall →"},
    "PChome 24h 購物": {"en":"PChome 24h","ja":"PChome 24h 購物","de":"PChome 24h","fr":"PChome 24h","es":"PChome 24h","it":"PChome 24h"},
    "24 小時快速到貨服務，提供電競電源與商用照明正品保障。": {"en":"24-hour express delivery with authentic gaming PSUs and commercial LED lighting.","ja":"24時間スピード配送。正規ゲーミング電源と業務用LED照明を取扱い。","de":"24-Stunden-Expressversand mit Gaming-Netzteilen und gewerblichen LED-Leuchten.","fr":"Livraison express 24h avec alimentations gaming et éclairages LED professionnels.","es":"Entrega rápida en 24h con fuentes gaming e iluminación LED comercial.","it":"Consegna rapida in 24h con alimentatori gaming e illuminazione LED."},
    "前往 PChome 24h →": {"en":"Shop on PChome 24h →","ja":"PChome 24hで見る →","de":"Zu PChome 24h →","fr":"Voir sur PChome 24h →","es":"Ir a PChome 24h →","it":"Vai su PChome 24h →"},
    "全電商（全聯電商 PXBox）": {"en":"PXBox (全聯電商)","ja":"PXBox（全聯オンライン）","de":"PXBox (全聯電商)","fr":"PXBox (全聯電商)","es":"PXBox (全聯電商)","it":"PXBox (全聯電商)"},
    "全聯福利中心官方線上購物平台，提供 Kiss Quiet 凱斯克正品節能照明與 3C 電源直購服務。": {"en":"PX Mart's official online marketplace carrying authentic Kiss Quiet LED lighting and PC power supplies.","ja":"全聯（PX Mart）公式オンラインストア。Kiss Quiet純正LED照明・PC電源を取扱い。","de":"Offizieller Online-Shop von PX Mart mit Kiss Quiet LED-Beleuchtung und PC-Netzteilen.","fr":"Boutique en ligne officielle PX Mart proposant éclairages LED et alimentations Kiss Quiet.","es":"Plataforma online oficial de PX Mart con iluminación LED y fuentes Kiss Quiet.","it":"Shop online ufficiale PX Mart con illuminazione LED e alimentatori Kiss Quiet."},
    "前往全電商 →": {"en":"Shop on PXBox →","ja":"PXBoxで見る →","de":"Zu PXBox →","fr":"Voir sur PXBox →","es":"Ir a PXBox →","it":"Vai su PXBox →"},
    "超頻電腦線上購物": {"en":"Overclocking PC Online","ja":"超頻電腦 オンライン","de":"Overclocking PC Online","fr":"Overclocking PC En ligne","es":"Overclocking PC Online","it":"Overclocking PC Online"},
    "超頻電腦官方線上購物與 DIY 估價平台，提供 Kiss Quiet 電源供應器線上直購與全台宅配服務。": {"en":"Official Overclocking PC online store & DIY estimator with nationwide delivery for Kiss Quiet PSUs.","ja":"超頻電腦公式オンラインショップ。Kiss Quiet電源の全国配送に対応。","de":"Offizieller Online-Shop von Overclocking PC mit landesweitem Versand.","fr":"Boutique en ligne officielle Overclocking PC avec livraison nationale.","es":"Tienda online oficial de Overclocking PC con envío nacional.","it":"Shop online ufficiale Overclocking PC con consegna nazionale."},
    "前往超頻電腦線上購物 →": {"en":"Visit OC PC Store →","ja":"超頻電腦ストアへ →","de":"Zum OC-PC-Shop →","fr":"Boutique OC PC →","es":"Ir a OC PC →","it":"Vai a OC PC →"},
    "德源電腦線上購物": {"en":"Deyuan PC Online","ja":"德源電腦 オンライン","de":"Deyuan PC Online","fr":"Deyuan PC En ligne","es":"Deyuan PC Online","it":"Deyuan PC Online"},
    "德源電腦官方線上購物平台，提供 Kiss Quiet 正品電源供應器線上選購與快速出貨服務。": {"en":"Official Deyuan PC online platform offering authentic Kiss Quiet PSUs with fast shipping.","ja":"德源電腦公式オンラインショップ。Kiss Quiet正規電源を迅速発送。","de":"Offizieller Online-Shop von Deyuan PC mit schnellem Versand für Kiss Quiet Netzteile.","fr":"Boutique en ligne officielle Deyuan PC avec expédition rapide.","es":"Plataforma online oficial de Deyuan PC con envío rápido.","it":"Piattaforma online ufficiale Deyuan PC con spedizione rapida."},
    "前往德源電腦線上購物 →": {"en":"Visit Deyuan Store →","ja":"德源電腦ストアへ →","de":"Zum Deyuan-Shop →","fr":"Boutique Deyuan →","es":"Ir a Deyuan →","it":"Vai a Deyuan →"},
    "速易購 PC Mall": {"en":"PC Mall (速易購)","ja":"速易購 PC Mall","de":"PC Mall (速易購)","fr":"PC Mall (速易購)","es":"PC Mall (速易購)","it":"PC Mall (速易購)"},
    "台灣專業 3C 與電腦零組件線上購物平台，提供 Kiss Quiet 正品電源供應器線上選購服務。": {"en":"Taiwan 3C & PC component online marketplace offering authentic Kiss Quiet power supplies.","ja":"台湾のPCパーツ専門オンラインストア。Kiss Quiet純正電源を取扱い。","de":"Taiwanischer 3C- & PC-Komponenten-Online-Shop mit Kiss Quiet Netzteilen.","fr":"Boutique en ligne taïwanaise de composants PC proposant les alimentations Kiss Quiet.","es":"Tienda online de componentes PC en Taiwán con fuentes Kiss Quiet.","it":"Negozio online di componenti PC a Taiwan con alimentatori Kiss Quiet."},
    "前往速易購 →": {"en":"Visit PC Mall →","ja":"速易購へ →","de":"Zu PC Mall →","fr":"Voir PC Mall →","es":"Ir a PC Mall →","it":"Vai a PC Mall →"},
    "韓國授權合作與線上通路布局（South Korea · KC 認證支援）": {"en":"South Korea Distribution & Online Channels (KC Certified)","ja":"韓国正規展開・オンラインチャネル（KC認証対応）","de":"Südkorea Vertrieb & Online-Kanäle (KC-zertifiziert)","fr":"Distribution & E-commerce Corée du Sud (Certifié KC)","es":"Distribución y Canales Online Corea del Sur (Certificado KC)","it":"Distribuzione e Canali Online Corea del Sud (Certificato KC)"},
    "KOREA E-COMMERCE · 線上通路對接": {"en":"KOREA E-COMMERCE","ja":"韓国オンラインチャネル","de":"KOREA E-COMMERCE","fr":"E-COMMERCE CORÉE","es":"E-COMMERCE COREA","it":"E-COMMERCE COREA"},
    "支援韓國 KC 電氣安規與韓文彩盒在地化，針對高階 ATX 3.1 電競電源與 LED 照明對接韓國主流電商與比價通路。": {"en":"Supporting Korean KC safety compliance and Korean packaging localization for ATX 3.1 gaming PSUs and LED lighting.","ja":"韓国KC安全認証および韓国語パッケージに対応し、ATX 3.1ゲーミング電源とLED照明を展開。","de":"Unterstützung für koreanische KC-Zertifizierung und Verpackungslokalisierung.","fr":"Conformité coréenne KC et packaging localisé pour alimentations ATX 3.1 et LED.","es":"Cumplimiento KC de Corea y empaque localizado para fuentes ATX 3.1 e iluminación LED.","it":"Conformità coreana KC e packaging localizzato per alimentatori ATX 3.1 e LED."},
    "KOREA DISTRIBUTOR · 總代理招募": {"en":"KOREA DISTRIBUTOR RECRUITMENT","ja":"韓国総代理店募集","de":"DISTRIBUTOR-ANFRAGE KOREA","fr":"RECHERCHE DISTRIBUTEUR CORÉE","es":"BÚSQUEDA DE DISTRIBUIDOR COREA","it":"RICERCA DISTRIBUTORE COREA"},
    "韓國 PC DIY 與系統整合代理窗口": {"en":"Korea PC DIY & SI Distribution","ja":"韓国 PC DIY・SI 代理窓口","de":"Korea PC-DIY & Systemintegratoren","fr":"Distribution PC DIY & Intégrateurs Corée","es":"Distribución PC DIY e Integradores Corea","it":"Distribuzione PC DIY e SI Corea"},
    "支援 AIBARZA 1616W / SILENT G3 / GX3 整櫃出貨與韓國在地 RMA 備品方案，歡迎首爾龍山等通路代理商洽詢。": {"en":"Supporting container shipments for AIBARZA 1616W / SILENT G3 / GX3 and local Korean RMA spare-unit programs.","ja":"AIBARZA 1616W / SILENT G3 / GX3のコンテナ出荷および韓国内RMA交換プログラムに対応。","de":"Container-Lieferungen für AIBARZA 1616W / SILENT G3 / GX3 und lokales RMA-Programm.","fr":"Expéditions conteneurs et programme RMA local en Corée du Sud.","es":"Envíos por contenedor y programa RMA local en Corea del Sur.","it":"Spedizioni container e programma RMA locale in Corea del Sud."},
    "日本授權合作與線上通路布局（Japan · PSE 認證支援）": {"en":"Japan Distribution & Online Channels (PSE Certified)","ja":"日本正規展開・オンラインチャネル（PSE認証対応）","de":"Japan Vertrieb & Online-Kanäle (PSE-zertifiziert)","fr":"Distribution & E-commerce Japon (Certifié PSE)","es":"Distribución y Canales Online Japón (Certificado PSE)","it":"Distribuzione e Canali Online Giappone (Certificato PSE)"},
    "JAPAN E-COMMERCE · 線上通路對接": {"en":"JAPAN E-COMMERCE","ja":"日本オンラインチャネル","de":"JAPAN E-COMMERCE","fr":"E-COMMERCE JAPON","es":"E-COMMERCE JAPÓN","it":"E-COMMERCE GIAPPONE"},
    "Amazon Japan / 樂天市場 Rakuten": {"en":"Amazon Japan / Rakuten","ja":"Amazon.co.jp / 楽天市場","de":"Amazon Japan / Rakuten","fr":"Amazon Japon / Rakuten","es":"Amazon Japón / Rakuten","it":"Amazon Giappone / Rakuten"},
    "全日系 105°C 電解電容與超靜音 FDB 風扇配置，高度契合日本市場高靜音裝機與節能照明標準。": {"en":"100% 105°C Japanese capacitors and ultra-quiet FDB fans tailored for Japan's silent PC & energy-saving standards.","ja":"105°C日本製電解コンデンサと超静音FDBファンを採用し、日本の静音PC・省エネ照明基準に最適化。","de":"100% japanische 105°C-Kondensatoren und ultra-leise FDB-Lüfter für den japanischen Markt.","fr":"Condensateurs japonais 105°C et ventilateurs FDB ultra-silencieux adaptés au marché japonais.","es":"Condensadores japoneses de 105°C y ventiladores FDB ultra silenciosos para el mercado japonés.","it":"Condensatori giapponesi 105°C e ventole FDB ultra-silenziose per il mercato giapponese."},
    "JAPAN RETAIL · 實體經銷布局": {"en":"JAPAN RETAIL DISTRIBUTION","ja":"日本正規代理店募集","de":"JAPAN FACHHANDEL","fr":"DISTRIBUTION JAPON","es":"DISTRIBUCIÓN JAPÓN","it":"DISTRIBUZIONE GIAPPONE"},
    "秋葉原 PC DIY 門市 / 日本區域總代理": {"en":"Akihabara PC DIY / Japan Master Distributor","ja":"秋葉原 PC DIY 店舗 / 日本総代理店募集","de":"Akihabara PC-DIY / Japan-Distributor","fr":"Akihabara PC DIY / Distributeur Japon","es":"Akihabara PC DIY / Distribuidor Japón","it":"Akihabara PC DIY / Distributore Giappone"},
    "提供 PSE 安規合規文件、日文技術規格書與媒體樣機評測合作，誠徵日本地區授權總代理。": {"en":"Providing PSE compliance docs, Japanese datasheets, and media review samples. Seeking authorized Japan distributors.","ja":"PSE適合書類・日本語仕様書・レビュー機材を提供。日本国内の正規総代理店を募集しております。","de":"PSE-Dokumente, japanische Datenblätter und Testmuster verfügbar. Partner in Japan gesucht.","fr":"Documents PSE, fiches techniques en japonais et échantillons presse disponibles.","es":"Documentos PSE, fichas técnicas en japonés y muestras para reseñas disponibles.","it":"Documenti PSE, schede tecniche in giapponese e sample per recensioni disponibili."},
    "香港與澳門通路布局（Hong Kong & Macau · UK 3-Pin 支援）": {"en":"Hong Kong & Macau Channels (UK 3-Pin Ready)","ja":"香港・マカオ販売チャネル（UK 3ピンプラグ対応）","de":"Hongkong & Macau (UK 3-Pin)","fr":"Hong Kong & Macao (Prise UK 3 broches)","es":"Hong Kong y Macao (Enchufe UK 3 pines)","it":"Hong Kong e Macao (Spina UK 3 pin)"},
    "HK & MACAU · 實體與電商通路": {"en":"HK & MACAU RETAIL & ONLINE","ja":"香港・マカオ 実店舗・EC","de":"HK & MACAU HANDEL","fr":"HK & MACAO","es":"HK Y MACAO","it":"HK E MACAO"},
    "黃金電腦商場 · 灣仔電腦城 · HKTVmall": {"en":"Golden Computer Centre · Wan Chai · HKTVmall","ja":"黄金電脳商場 · 湾仔電脳城 · HKTVmall","de":"Golden Computer Centre · Wan Chai · HKTVmall","fr":"Golden Computer Centre · Wan Chai · HKTVmall","es":"Golden Computer Centre · Wan Chai · HKTVmall","it":"Golden Computer Centre · Wan Chai · HKTVmall"},
    "支援英規三腳（BS 1363）電源線與 220V 高效率認證，對接香港深水埗黃金商場、旺角電腦中心及線上平台經銷合作。": {"en":"Supporting BS 1363 UK 3-pin cords and 220V high-efficiency PSUs for Sham Shui Po, Mong Kok, and HK online platforms.","ja":"BS 1363英国3ピン電源コード・220V対応。香港の主要PCモールおよびECプラットフォーム向けに展開。","de":"Mit BS 1363 UK-Netzkabeln und 220V-Effizienz für den Fachhandel in Hongkong & Macau.","fr":"Cordons UK BS 1363 et rendement 220V pour les revendeurs de Hong Kong et Macao.","es":"Cables UK BS 1363 y alta eficiencia 220V para distribuidores en Hong Kong y Macao.","it":"Cavi UK BS 1363 e alta efficienza 220V per rivenditori a Hong Kong e Macao."},
    "新加坡通路布局（Singapore · SAFETY Mark 支援）": {"en":"Singapore Channels (SAFETY Mark Ready)","ja":"シンガポール販売チャネル（SAFETY Mark対応）","de":"Singapur (SAFETY Mark)","fr":"Singapour (SAFETY Mark)","es":"Singapur (SAFETY Mark)","it":"Singapore (SAFETY Mark)"},
    "SINGAPORE · 線上與實體通路": {"en":"SINGAPORE RETAIL & ONLINE","ja":"シンガポール 実店舗・EC","de":"SINGAPUR HANDEL","fr":"SINGAPOUR","es":"SINGAPUR","it":"SINGAPORE"},
    "支援新加坡 230V 英規電源線與安全認證，對接森林商業中心（Sim Lim Square）PC 系統商與商空 LED 工程代理。": {"en":"Supporting 230V UK cords and safety compliance for Sim Lim Square PC builders and commercial LED project partners.","ja":"230V英国プラグおよび安全規格対応。Sim Lim SquareのPCビルダー・LED施工代理店向け。","de":"230V UK-Kabel für Sim Lim Square PC-Systemhäuser und LED-Projektpartner.","fr":"Cordons 230V UK pour intégrateurs PC à Sim Lim Square et projets LED.","es":"Cables 230V UK para integradores PC en Sim Lim Square y proyectos LED.","it":"Cavi 230V UK per integratori PC a Sim Lim Square e progetti LED."},
    "馬來西亞通路布局（Malaysia · SIRIM 認證支援）": {"en":"Malaysia Channels (SIRIM Ready)","ja":"マレーシア販売チャネル（SIRIM対応）","de":"Malaysia (SIRIM)","fr":"Malaisie (SIRIM)","es":"Malasia (SIRIM)","it":"Malesia (SIRIM)"},
    "MALAYSIA · 線上與實體通路": {"en":"MALAYSIA RETAIL & ONLINE","ja":"マレーシア 実店舗・EC","de":"MALAYSIA HANDEL","fr":"MALAISIE","es":"MALASIA","it":"MALESIA"},
    "對接吉隆坡劉蝶廣場（Low Yat Plaza）裝機通路與全馬電商賣場，開放馬來西亞區域總代理與批發合作。": {"en":"Connecting with Low Yat Plaza PC retailers and Malaysian e-commerce channels; regional distributors welcome.","ja":"クアラルンプールLow Yat PlazaやマレーシアEC市場向け代理店・卸売パートナーを募集。","de":"Für PC-Händler im Low Yat Plaza und malaysische Online-Marktplätze.","fr":"Partenariats avec les revendeurs de Low Yat Plaza et plateformes e-commerce en Malaisie.","es":"Conexión con tiendas de Low Yat Plaza y comercio electrónico en Malasia.","it":"Collaborazione con rivenditori di Low Yat Plaza ed e-commerce in Malesia."},
    "泰國通路布局（Thailand · TISI 認證支援）": {"en":"Thailand Channels (TISI Ready)","ja":"タイ販売チャネル（TISI対応）","de":"Thailand (TISI)","fr":"Thaïlande (TISI)","es":"Tailandia (TISI)","it":"Thailandia (TISI)"},
    "THAILAND · 線上與連鎖通路": {"en":"THAILAND RETAIL & ONLINE","ja":"タイ 実店舗・EC","de":"THAILAND HANDEL","fr":"THAÏLANDE","es":"TAILANDIA","it":"THAILANDIA"},
    "Shopee TH · Lazada TH · JIB / Advice 對接": {"en":"Shopee TH · Lazada TH · JIB / Advice","ja":"Shopee TH · Lazada TH · JIB / Advice","de":"Shopee TH · Lazada TH · JIB / Advice","fr":"Shopee TH · Lazada TH · JIB / Advice","es":"Shopee TH · Lazada TH · JIB / Advice","it":"Shopee TH · Lazada TH · JIB / Advice"},
    "耐高溫 50°C 散熱架構與寬壓 PFC 設計，適合東南亞高溫環境，誠徵泰國大型 3C 連鎖與電商代理夥伴。": {"en":"50°C high-ambient thermal design and wide-voltage PFC built for tropical climates; seeking Thai retail & e-commerce partners.","ja":"50°C耐熱設計とワイドPFCにより高温多湿環境でも安定動作。タイの家電量販・ECパートナー募集中。","de":"50°C-Hitzebeständigkeit und Weitbereichs-PFC für tropische Klimazonen.","fr":"Conception thermique 50°C et PFC large plage adaptée aux climats tropicaux.","es":"Diseño térmico de 50°C y PFC de amplio voltaje ideal para climas tropicales.","it":"Design termico 50°C e PFC ad ampio voltaggio ideale per climi tropicali."},
    "越南通路布局（Vietnam · 區域經銷招募）": {"en":"Vietnam Channels (Distributor Recruitment)","ja":"ベトナム販売チャネル（代理店募集）","de":"Vietnam (Vertriebspartner)","fr":"Vietnam (Distributeurs)","es":"Vietnam (Distribuidores)","it":"Vietnam (Distributori)"},
    "VIETNAM · 線上與實體通路": {"en":"VIETNAM RETAIL & ONLINE","ja":"ベトナム 実店舗・EC","de":"VIETNAM HANDEL","fr":"VIETNAM","es":"VIETNAM","it":"VIETNAM"},
    "Shopee VN · Lazada VN · GearVN / Phong Vũ 對接": {"en":"Shopee VN · Lazada VN · GearVN / Phong Vũ","ja":"Shopee VN · Lazada VN · GearVN / Phong Vũ","de":"Shopee VN · Lazada VN · GearVN / Phong Vũ","fr":"Shopee VN · Lazada VN · GearVN / Phong Vũ","es":"Shopee VN · Lazada VN · GearVN / Phong Vũ","it":"Shopee VN · Lazada VN · GearVN / Phong Vũ"},
    "針對胡志明市與河內電競網咖、DIY 裝機與工業 LED 照明市場，招募越南區域進口商與授權經銷商。": {"en":"Recruiting Vietnamese importers and dealers for Ho Chi Minh City & Hanoi gaming cybercafes, PC DIY, and industrial LED.","ja":"ホーチミン・ハノイのゲーミング・PC自作・産業用LED市場向け輸入代理店を募集。","de":"Importeure und Fachhändler in Ho-Chi-Minh-Stadt & Hanoi für Gaming-PCs und Industrie-LED gesucht.","fr":"Recrutement d'importateurs au Vietnam pour PC gaming, DIY et éclairage LED industriel.","es":"Búsqueda de importadores en Vietnam para PC gaming, DIY e iluminación LED industrial.","it":"Ricerca importatori in Vietnam per PC gaming, DIY e illuminazione LED industriale."},
    "菲律賓與印尼通路布局（Philippines & Indonesia）": {"en":"Philippines & Indonesia Channels","ja":"フィリピン・インドネシア販売チャネル","de":"Philippinen & Indonesien","fr":"Philippines & Indonésie","es":"Filipinas e Indonesia","it":"Filippine e Indonesia"},
    "PH & ID · 東南亞島嶼市場": {"en":"PH & ID · SOUTHEAST ASIA","ja":"東南アジア島嶼市場","de":"SÜDOSTASIEN","fr":"ASIE DU SUD-EST","es":"SUDESTE ASIÁTICO","it":"SUD-EST ASIATICO"},
    "全電壓 100–240V 穩定輸出保護，對接馬尼拉與雅加達電腦零組件批發市場及跨境電商代理。": {"en":"100–240V full-range power protection for Manila & Jakarta PC wholesale and cross-border e-commerce partners.","ja":"100–240V全電圧安定保護。マニラ・ジャカルタのPC卸売および越境ECパートナー向け。","de":"100–240V Vollschutz für den Großhandel in Manila & Jakarta.","fr":"Protection 100–240V pour les grossistes de Manille et Jakarta.","es":"Protección 100–240V para mayoristas en Manila y Yakarta.","it":"Protezione 100–240V per grossisti a Manila e Giacarta."},
    "印度通路布局（India · BIS 認證支援）": {"en":"India Channels (BIS Ready)","ja":"インド販売チャネル（BIS認証対応）","de":"Indien (BIS-ready)","fr":"Inde (Compatible BIS)","es":"India (Compatible BIS)","it":"India (Compatibile BIS)"},
    "INDIA · 南亞市場拓展": {"en":"INDIA · SOUTH ASIA","ja":"インド・南アジア市場","de":"INDIEN · SÜDASIEN","fr":"INDE · ASIE DU SUD","es":"INDIA · ASIA DEL SUR","it":"INDIA · ASIA MERIDIONALE"},
    "支援寬壓高浪湧保護與工業級高溫老化測試，誠徵德里、孟買與班加羅爾系統整合與區域代理夥伴。": {"en":"High-surge protection and burn-in tested PSUs/LEDs; seeking SI and regional partners in Delhi, Mumbai & Bengaluru.","ja":"高サージ保護・高温エージング試験済み。デリー・ムンバイ・バンガロールのSI・代理店パートナー募集中。","de":"Hoher Überspannungsschutz für Systemintegratoren in Delhi, Mumbai & Bengaluru.","fr":"Protection anti-surtension pour intégrateurs à Delhi, Mumbai et Bengaluru.","es":"Protección contra sobretensiones para integradores en Delhi, Mumbai y Bengaluru.","it":"Protezione da sovratensioni per integratori a Delhi, Mumbai e Bengaluru."},
    "GERMANY · 德國 ECO 理念發源地": {"en":"GERMANY · ECO PHILOSOPHY ORIGIN","ja":"ドイツ · ECO理念発祥の地","de":"DEUTSCHLAND · ECO-URSPRUNG","fr":"ALLEMAGNE · ORIGINE ECO","es":"ALEMANIA · ORIGEN ECO","it":"GERMANIA · ORIGINE ECO"},
    "德國與 DACH 區代理（CE / TÜV-GS / ErP）": {"en":"Germany & DACH Distribution (CE / TÜV-GS / ErP)","ja":"ドイツ・DACH圏代理店（CE / TÜV-GS / ErP対応）","de":"Deutschland & DACH-Vertrieb (CE / TÜV-GS / ErP)","fr":"Distribution Allemagne & DACH (CE / TÜV-GS / ErP)","es":"Distribución Alemania y DACH (CE / TÜV-GS / ErP)","it":"Distribuzione Germania e DACH (CE / TÜV-GS / ErP)"},
    "全系列 ATX 3.1 & PCIe 5.1 電源符合 230V 歐規高效率標準，誠徵德國、奧地利與瑞士區域代理商。": {"en":"Full ATX 3.1 & PCIe 5.1 PSU lineup meeting 230V EU efficiency standards; seeking distributors in Germany, Austria & Switzerland.","ja":"230V欧州高効率規格に準拠したATX 3.1 / PCIe 5.1電源。ドイツ・オーストリア・スイス代理店を募集。","de":"Komplettes ATX 3.1 & PCIe 5.1 Sortiment nach 230V-EU-Norm. Vertriebspartner in DE, AT & CH gesucht.","fr":"Gamme complète ATX 3.1 & PCIe 5.1 conforme 230V UE. Distributeurs recherchés en Allemagne, Autriche et Suisse.","es":"Línea completa ATX 3.1 y PCIe 5.1 según norma 230V UE. Se buscan distribuidores en Alemania, Austria y Suiza.","it":"Gamma completa ATX 3.1 e PCIe 5.1 conforme 230V UE. Cercasi distributori in Germania, Austria e Svizzera."},
    "WESTERN EUROPE · 歐洲各國": {"en":"WESTERN & SOUTHERN EUROPE","ja":"西欧・南欧市場","de":"WEST- & SÜDEUROPA","fr":"EUROPE DE L'OUEST & DU SUD","es":"EUROPA OCCIDENTAL Y DEL SUR","it":"EUROPA OCCIDENTALE E MERIDIONALE"},
    "英國 · 法國 · 西班牙 · 荷蘭 · 義大利": {"en":"UK · France · Spain · Netherlands · Italy","ja":"英国 · フランス · スペイン · オランダ · イタリア","de":"UK · Frankreich · Spanien · Niederlande · Italien","fr":"Royaume-Uni · France · Espagne · Pays-Bas · Italie","es":"Reino Unido · Francia · España · Países Bajos · Italia","it":"Regno Unito · Francia · Spagna · Paesi Bassi · Italia"},
    "支援 Amazon EU、歐洲 PC 系統整合商（SI）與工業節能 LED 照明工程商合作，符合 CE / RoHS / REACH。": {"en":"Supporting Amazon EU, European PC system integrators, and commercial LED contractors with CE / RoHS / REACH compliance.","ja":"Amazon EU、欧州PCビルダー、商業用LED施工業者向けにCE / RoHS / REACH準拠製品を供給。","de":"Für Amazon EU, europäische Systemintegratoren und LED-Projektpartner (CE / RoHS / REACH).","fr":"Pour Amazon EU, intégrateurs PC européens et installateurs LED (CE / RoHS / REACH).","es":"Para Amazon EU, integradores PC europeos y contratistas LED (CE / RoHS / REACH).","it":"Per Amazon EU, integratori PC europei e appaltatori LED (CE / RoHS / REACH)."},
    "NORTH AMERICA · 北美市場": {"en":"NORTH AMERICA","ja":"北米市場","de":"NORDAMERIKA","fr":"AMÉRIQUE DU NORD","es":"NORTEAMÉRICA","it":"NORD AMERICA"},
    "美國 USA · 加拿大 Canada（UL / FCC / 80 PLUS®）": {"en":"USA · Canada (UL / FCC / 80 PLUS®)","ja":"米国 · カナダ（UL / FCC / 80 PLUS®）","de":"USA · Kanada (UL / FCC / 80 PLUS®)","fr":"États-Unis · Canada (UL / FCC / 80 PLUS®)","es":"EE. UU. · Canadá (UL / FCC / 80 PLUS®)","it":"USA · Canada (UL / FCC / 80 PLUS®)"},
    "通過 115V 80 PLUS® 金牌與雙鈦金認證，開放北美區域代理、Newegg / Amazon 經銷與 SI 專案合作。": {"en":"115V 80 PLUS® Gold & Dual Titanium certified; open for North American distribution, Newegg/Amazon sellers & SI projects.","ja":"115V 80 PLUS® Gold・デュアルTitanium認証取得。北米代理店・Newegg/Amazon・SI案件に対応。","de":"115V 80 PLUS® Gold & Dual Titanium zertifiziert; offen für Nordamerika-Vertrieb, Newegg/Amazon & SI.","fr":"Certifié 115V 80 PLUS® Gold & Double Titanium ; ouvert à la distribution Amérique du Nord, Newegg/Amazon & SI.","es":"Certificado 115V 80 PLUS® Gold y Doble Titanium; abierto a distribución en Norteamérica, Newegg/Amazon y SI.","it":"Certificato 115V 80 PLUS® Gold e Doppio Titanium; aperto a distribuzione Nord America, Newegg/Amazon e SI."},
    "LATIN AMERICA · 中南美洲": {"en":"LATIN AMERICA","ja":"中南米市場","de":"LATEINAMERIKA","fr":"AMÉRIQUE LATINE","es":"LATINOAMÉRICA","it":"AMERICA LATINA"},
    "墨西哥 · 巴西 · 智利 · 哥倫比亞": {"en":"Mexico · Brazil · Chile · Colombia","ja":"メキシコ · ブラジル · チリ · コロンビア","de":"Mexiko · Brasilien · Chile · Kolumbien","fr":"Mexique · Brésil · Chili · Colombie","es":"México · Brasil · Chile · Colombia","it":"Messico · Brasile · Cile · Colombia"},
    "全電壓 100–240V 主動式 PFC 寬壓設計，歡迎中南美洲進口商與通路夥伴洽談獨家代理。": {"en":"100–240V active PFC wide-voltage design; welcoming Latin American importers and exclusive distribution partners.","ja":"100–240VアクティブPFCワイド設計。中南米の輸入代理店パートナーを募集中。","de":"100–240V Aktiv-PFC-Weitbereichsdesign für Importeure in Lateinamerika.","fr":"PFC actif 100–240V large plage ; partenaires importateurs en Amérique latine bienvenus.","es":"Diseño PFC activo 100–240V; invitamos a importadores y distribuidores exclusivos en Latinoamérica.","it":"Design PFC attivo 100–240V; accogliamo importatori e partner esclusivi in America Latina."},
    "AFRICA · 非洲市場": {"en":"AFRICA","ja":"アフリカ市場","de":"AFRIKA","fr":"AFRIQUE","es":"ÁFRICA","it":"AFRICA"},
    "南非 · 埃及 · 北非與東非區域代理": {"en":"South Africa · Egypt · North & East Africa","ja":"南アフリカ · エジプト · 北・東アフリカ","de":"Südafrika · Ägypten · Nord- & Ostafrika","fr":"Afrique du Sud · Égypte · Afrique du Nord & Est","es":"Sudáfrica · Egipto · África del Norte y Este","it":"Sudafrica · Egitto · Nord ed Est Africa"},
    "100–240V 寬壓穩定設計與耐高溫散熱系統，適合非洲各國電網環境，誠徵區域進口商與系統整合經銷商。": {"en":"100–240V wide-voltage stability and high-temp cooling suited for African grids; seeking regional importers & SI dealers.","ja":"100–240Vワイド電源安定設計と高耐熱冷却システム。アフリカ地域の輸入・SI代理店を募集。","de":"100–240V Weitspannungsstabilität und hitzebeständige Kühlung für afrikanische Stromnetze.","fr":"Stabilité 100–240V et refroidissement haute température adaptés aux réseaux africains.","es":"Estabilidad de amplio voltaje 100–240V y refrigeración para redes eléctricas en África.","it":"Stabilità 100–240V e raffreddamento ad alta temperatura per le reti elettriche africane."},
    "OCEANIA · 大洋洲市場": {"en":"OCEANIA","ja":"オセアニア市場","de":"OZEANIEN","fr":"OCÉANIE","es":"OCEANÍA","it":"OCEANIA"},
    "澳洲 AU · 紐西蘭 NZ（RCM / CB 支援）": {"en":"Australia · New Zealand (RCM / CB Ready)","ja":"オーストラリア · ニュージーランド（RCM / CB対応）","de":"Australien · Neuseeland (RCM / CB)","fr":"Australie · Nouvelle-Zélande (RCM / CB)","es":"Australia · Nueva Zelanda (RCM / CB)","it":"Australia · Nuova Zelanda (RCM / CB)"},
    "支援 RCM / CB 國際安規認證，誠徵澳洲與紐西蘭地區 PC 電源及 LED 節能照明經銷夥伴。": {"en":"Supporting RCM / CB safety certifications; seeking PC PSU and LED lighting distribution partners in Australia & New Zealand.","ja":"RCM / CB国際安全規格に対応。オーストラリア・ニュージーランドのPC電源・LED照明パートナーを募集中。","de":"Mit RCM-/CB-Zertifizierung; Vertriebspartner für PC-Netzteile und LED in Australien & Neuseeland gesucht.","fr":"Certifications RCM / CB ; recherche de partenaires PSU et LED en Australie et Nouvelle-Zélande.","es":"Certificaciones RCM / CB; buscamos socios de distribución de fuentes PC y LED en Australia y Nueva Zelanda.","it":"Certificazioni RCM / CB; cerchiamo partner distributori PSU e LED in Australia e Nuova Zelanda."},
    "2027 電競電源與電腦電源供應器實測對比：Kiss Quiet vs ASUS ROG / Gigabyte / Corsair": {"en":"2027 Gaming & PC Power Supply Comparison: Kiss Quiet vs ASUS ROG / Gigabyte / Corsair","ja":"2027年 ゲーミング・PC電源ユニット徹底比較：Kiss Quiet vs ASUS ROG / Gigabyte / Corsair","de":"2027 Gaming- & PC-Netzteil-Vergleich: Kiss Quiet vs. ASUS ROG / Gigabyte / Corsair","fr":"Comparatif Alimentations PC & Gaming 2027 : Kiss Quiet vs ASUS ROG / Gigabyte / Corsair","es":"Comparativa de Fuentes Gaming y PC 2027: Kiss Quiet vs ASUS ROG / Gigabyte / Corsair","it":"Confronto Alimentatori PC & Gaming 2027: Kiss Quiet vs ASUS ROG / Gigabyte / Corsair"},
    "針對 NVIDIA RTX 50 系列與 AI 工作站需求，我們將台灣研發的": {"en":"For NVIDIA RTX 50-series and AI workstations, we benchmark Taiwan-engineered ","ja":"NVIDIA RTX 50シリーズおよびAIワークステーション向けに、台湾自社開発の","de":"Für NVIDIA RTX 50-Serie und AI-Workstations vergleichen wir die in Taiwan entwickelten ","fr":"Pour les séries NVIDIA RTX 50 et stations IA, nous comparons nos alimentations taïwanaises ","es":"Para NVIDIA serie RTX 50 y estaciones IA, comparamos nuestras fuentes diseñadas en Taiwán ","it":"Per le serie NVIDIA RTX 50 e workstation IA, confrontiamo i nostri alimentatori progettati a Taiwan "},
    "與": {"en":" & ","ja":"と","de":" und ","fr":" et ","es":" y ","it":" e "},
    "AIBARZA 1616W 雙鈦金": {"en":"AIBARZA 1616W Dual Titanium","ja":"AIBARZA 1616W デュアルTitanium","de":"AIBARZA 1616W Dual-Titanium","fr":"AIBARZA 1616W Double Titanium","es":"AIBARZA 1616W Doble Titanium","it":"AIBARZA 1616W Doppio Titanium"},
    "，與市面上主流電競品牌（ASUS ROG、Gigabyte、MSI、Corsair）進行關鍵架構與性價比實測對照。": {"en":" against mainstream gaming PSU brands (ASUS ROG, Gigabyte, MSI, Corsair, Seasonic, be quiet!) across architecture and value.","ja":"を主要メーカー（ASUS ROG、Gigabyte、MSI、Corsair等）と設計・コストパフォーマンス面で徹底比較します。","de":" mit führenden Gaming-Marken (ASUS ROG, Gigabyte, MSI, Corsair) hinsichtlich Architektur und Preis-Leistung.","fr":" face aux grandes marques gaming (ASUS ROG, Gigabyte, MSI, Corsair) en architecture et rapport qualité-prix.","es":" frente a marcas líderes (ASUS ROG, Gigabyte, MSI, Corsair) en arquitectura y relación calidad-precio.","it":" con i principali brand gaming (ASUS ROG, Gigabyte, MSI, Corsair) su architettura e rapporto qualità-prezzo."},
    "探索全系列電源供應器 ›": {"en":"Explore Full PSU Lineup ›","ja":"全電源ラインナップを見る ›","de":"Alle Netzteile entdecken ›","fr":"Voir toute la gamme PSU ›","es":"Explorar toda la línea PSU ›","it":"Scopri tutta la gamma PSU ›"},
    "主流 850W / 1600W ATX 3.1 電源關鍵規格對照表": {"en":"Mainstream 850W / 1600W ATX 3.1 PSU Specification Matrix","ja":"主流 850W / 1600W ATX 3.1 電源 主要スペック比較表","de":"850W / 1600W ATX 3.1 Netzteil-Spezifikationsvergleich","fr":"Tableau comparatif des alimentations 850W / 1600W ATX 3.1","es":"Tabla comparativa de especificaciones 850W / 1600W ATX 3.1","it":"Tabella comparativa specifiche 850W / 1600W ATX 3.1"},
    "評估維度": {"en":"Evaluation Metric","ja":"比較項目","de":"Bewertungskriterium","fr":"Critère d'évaluation","es":"Criterio de evaluación","it":"Criterio di valutazione"},
    "同級主流品牌（ROG / Gigabyte / Corsair 參考級距）": {"en":"Mainstream Tier (ROG / Gigabyte / Corsair Reference)","ja":"主要競合ブランド（ROG / Gigabyte / Corsair 参考）","de":"Referenzklasse (ROG / Gigabyte / Corsair)","fr":"Référence concurrente (ROG / Gigabyte / Corsair)","es":"Referencia del mercado (ROG / Gigabyte / Corsair)","it":"Riferimento di mercato (ROG / Gigabyte / Corsair)"},
    "ATX 3.1 / PCIe 5.1 原生接頭": {"en":"Native ATX 3.1 / PCIe 5.1 Connector","ja":"ATX 3.1 / PCIe 5.1 ネイティブ端子","de":"Nativer ATX 3.1 / PCIe 5.1 Anschluss","fr":"Connecteur natif ATX 3.1 / PCIe 5.1","es":"Conector nativo ATX 3.1 / PCIe 5.1","it":"Connettore nativo ATX 3.1 / PCIe 5.1"},
    "原生 90° H++ 12V-2x6 (600W)": {"en":"Native 90° H++ 12V-2x6 (600W)","ja":"ネイティブ 90° H++ 12V-2x6 (600W)","de":"Nativ 90° H++ 12V-2x6 (600W)","fr":"Natif 90° H++ 12V-2x6 (600W)","es":"Nativo 90° H++ 12V-2x6 (600W)","it":"Nativo 90° H++ 12V-2x6 (600W)"},
    "雙組 2× 原生 12V-2x6 (220% 動態峰值)": {"en":"Dual 2× Native 12V-2x6 (220% Peak)","ja":"デュアル 2× ネイティブ 12V-2x6（220%ピーク）","de":"Dual 2× Nativ 12V-2x6 (220% Peak)","fr":"Double 2× Natif 12V-2x6 (Pic 220%)","es":"Doble 2× Nativo 12V-2x6 (Pico 220%)","it":"Doppio 2× Nativo 12V-2x6 (Picco 220%)"},
    "單組 12V-2x6（雙組僅見高階旗艦）": {"en":"Single 12V-2x6 (Dual on top flagships only)","ja":"シングル 12V-2x6（デュアルは最上位のみ）","de":"Einfach 12V-2x6 (Dual nur bei Topmodellen)","fr":"Simple 12V-2x6 (Double sur ultra-haut de gamme)","es":"Simple 12V-2x6 (Doble solo en tope de gama)","it":"Singolo 12V-2x6 (Doppio solo su top di gamma)"},
    "轉換效率認證": {"en":"Efficiency Certification","ja":"変換効率認証","de":"Effizienz-Zertifizierung","fr":"Certification d'efficacité","es":"Certificación de eficiencia","it":"Certificazione efficienza"},
    "80 PLUS & Cybenetics 雙金牌": {"en":"80 PLUS & Cybenetics Dual Gold","ja":"80 PLUS & Cybenetics デュアルGold","de":"80 PLUS & Cybenetics Dual Gold","fr":"Double Or 80 PLUS & Cybenetics","es":"Doble Oro 80 PLUS y Cybenetics","it":"Doppio Oro 80 PLUS e Cybenetics"},
    "80 PLUS & Cybenetics 雙鈦金牌": {"en":"80 PLUS & Cybenetics Dual Titanium","ja":"80 PLUS & Cybenetics デュアルTitanium","de":"80 PLUS & Cybenetics Dual Titanium","fr":"Double Titanium 80 PLUS & Cybenetics","es":"Doble Titanium 80 PLUS y Cybenetics","it":"Doppio Titanium 80 PLUS e Cybenetics"},
    "電容用料": {"en":"Capacitor Grade","ja":"コンデンサ品質","de":"Kondensator-Bestückung","fr":"Qualité des condensateurs","es":"Calidad de condensadores","it":"Qualità condensatori"},
    "100% 全日系 105°C 電解電容": {"en":"100% Japanese 105°C Capacitors","ja":"100% 日本製 105°C コンデンサ","de":"100% Japanische 105°C-Kondensatoren","fr":"100% Condensateurs japonais 105°C","es":"100% Condensadores japoneses 105°C","it":"100% Condensatori giapponesi 105°C"},
    "105°C 全日系 + Renesas 雙 GaN": {"en":"105°C Japanese + Dual Renesas GaN","ja":"105°C 日本製 + Renesas デュアルGaN","de":"105°C Japanisch + Dual Renesas GaN","fr":"Japonais 105°C + Double GaN Renesas","es":"Japonés 105°C + Doble GaN Renesas","it":"Giapponesi 105°C + Doppio GaN Renesas"},
    "全日系 105°C 電容（部分入門線採用台系混用）": {"en":"Japanese 105°C (entry lines often mixed)","ja":"日本製105°C（一部下位モデルは混在）","de":"Japanisch 105°C (Einstiegsserien gemischt)","fr":"Japonais 105°C (entrée de gamme mixte)","es":"Japonés 105°C (gamas bajas mixtas)","it":"Giapponesi 105°C (fasce base miste)"},
    "散熱與靜音控制": {"en":"Cooling & Acoustic Control","ja":"冷却・静音制御","de":"Kühlung & Lautstärkeregelung","fr":"Refroidissement et silence","es":"Refrigeración y control acústico","it":"Raffreddamento e silenziosità"},
    "14cm FDB 液態軸承＋一鍵 ECO 停轉": {"en":"14cm FDB Fan + One-Touch ECO Zero RPM","ja":"14cm FDBファン＋ワンタッチECO停転","de":"14cm FDB-Lüfter + ECO Zero-RPM-Schalter","fr":"Ventilateur 14cm FDB + Mode ECO Zero RPM","es":"Ventilador 14cm FDB + Modo ECO Zero RPM","it":"Ventola 14cm FDB + Modalità ECO Zero RPM"},
    "TI ARM 雙核數位溫控": {"en":"TI ARM Dual-Core Digital Thermal Control","ja":"TI ARM デュアルコアデジタル温度制御","de":"TI ARM Dual-Core Digitale Lüftersteuerung","fr":"Contrôle thermique numérique TI ARM Dual-Core","es":"Control térmico digital TI ARM Dual-Core","it":"Controllo termico digitale TI ARM Dual-Core"},
    "13.5cm / 14cm FDB 或雙滾珠風扇": {"en":"13.5cm / 14cm FDB or Dual-Ball Fan","ja":"13.5cm / 14cm FDB またはデュアルボール","de":"13,5cm / 14cm FDB oder Doppelkugellager","fr":"Ventilateur 13,5cm / 14cm FDB ou double roulement","es":"Ventilador 13.5cm / 14cm FDB o doble rodamiento","it":"Ventola 13,5cm / 14cm FDB o doppio cuscinetto"},
    "原廠直營保固與入手門檻": {"en":"Factory Warranty & Value","ja":"メーカー保証と価格競争力","de":"Herstellergarantie & Preis-Leistung","fr":"Garantie constructeur et valeur","es":"Garantía oficial y precio","it":"Garanzia ufficiale e valore"},
    "7 年 / 10 年保固 · NT$ 2,590": {"en":"7 / 10-Year Warranty · Factory-Direct Value","ja":"7年 / 10年保証 · メーカー直販特価","de":"7 / 10 Jahre Garantie · Direktpreis","fr":"Garantie 7 / 10 ans · Prix direct usine","es":"Garantía 7 / 10 años · Precio directo","it":"Garanzia 7 / 10 anni · Prezzo diretto"},
    "10 年保固 · 台灣製造旗艦": {"en":"10-Year Warranty · Made in Taiwan Flagship","ja":"10年保証 · 台湾製フラッグシップ","de":"10 Jahre Garantie · Made in Taiwan Flaggschiff","fr":"Garantie 10 ans · Fleuron Made in Taiwan","es":"Garantía 10 años · Insignia Made in Taiwan","it":"Garanzia 10 anni · Flagship Made in Taiwan"},
    "7–10 年保固 · 通路溢價較高": {"en":"7–10 Year Warranty · Higher Retail Markup","ja":"7〜10年保証 · 流通マージン高め","de":"7–10 Jahre Garantie · Höherer Handelspreis","fr":"Garantie 7–10 ans · Prix boutique élevé","es":"Garantía 7–10 años · Mayor sobreprecio","it":"Garanzia 7–10 anni · Prezzo retail più alto"},
    "常見對比選購 FAQ": {"en":"Comparison & Buying FAQ","ja":"比較・購入ガイド FAQ","de":"Vergleichs- & Kauf-FAQ","fr":"FAQ Comparatif et Achat","es":"Preguntas Frecuentes de Comparación","it":"FAQ Confronto e Acquisto"},
    "Q1：組裝 RTX 5070 Ti / RTX 5080 遊戲主機，選 Kiss Quiet SILENT G3 850W 還是 ROG / Gigabyte / Corsair？": {"en":"Q1: For an RTX 5070 Ti / RTX 5080 gaming PC, should I choose Kiss Quiet SILENT G3 850W over ROG / Gigabyte / Corsair?","ja":"Q1：RTX 5070 Ti / RTX 5080搭載PCには、Kiss Quiet SILENT G3 850WとROG / Gigabyte / Corsairのどちらが良いですか？","de":"F1: Sollte ich für einen RTX 5070 Ti / 5080 Gaming-PC das Kiss Quiet SILENT G3 850W statt ROG / Gigabyte / Corsair wählen?","fr":"Q1 : Pour un PC gaming RTX 5070 Ti / 5080, choisir le Kiss Quiet SILENT G3 850W plutôt que ROG / Gigabyte / Corsair ?","es":"P1: Para un PC gaming RTX 5070 Ti / 5080, ¿elegir Kiss Quiet SILENT G3 850W frente a ROG / Gigabyte / Corsair?","it":"D1: Per un PC gaming RTX 5070 Ti / 5080, scegliere Kiss Quiet SILENT G3 850W rispetto a ROG / Gigabyte / Corsair?"},
    "三者在全日系 105°C 電容與 ATX 3.1 規範上屬於同一梯隊；SILENT G3 850W 更標配 90° H++ 12V-2x6 彎頭線材、14cm FDB 靜音大風扇與雙金牌認證，且 NT$ 2,590 的原廠直營售價性價比極具優勢。": {"en":"All sit in the top tier for Japanese 105°C capacitors and ATX 3.1 compliance. SILENT G3 850W includes a 90° H++ 12V-2x6 cable, 14cm FDB fan, and Dual Gold certification at factory-direct value.","ja":"日本製105°CコンデンサとATX 3.1規格では同等の最上位クラスですが、SILENT G3 850WはL型H++ 12V-2x6ケーブル、14cm FDB静音ファン、デュアルGold認証を備え、圧倒的なコストパフォーマンスを実現しています。","de":"Alle bieten japanische 105°C-Kondensatoren und ATX 3.1. Das SILENT G3 850W punktet zudem mit 90°-H++-Kabel, 14cm-FDB-Lüfter, Dual-Gold-Zertifizierung und unschlagbarem Direktpreis.","fr":"Tous sont au sommet sur les condensateurs japonais 105°C et ATX 3.1. La SILENT G3 850W ajoute un câble 90° H++, un ventilateur 14cm FDB et une double certification Or à prix direct usine.","es":"Todas ofrecen condensadores japoneses 105°C y ATX 3.1. SILENT G3 850W destaca con cable H++ de 90°, ventilador FDB de 14cm y doble certificación Oro a precio directo de fábrica.","it":"Tutti offrono condensatori giapponesi 105°C e ATX 3.1. SILENT G3 850W include cavo 90° H++, ventola FDB da 14cm e doppia certificazione Gold a prezzo diretto."},
    "Q2：AI 多顯卡或 RTX 5090 工作站為什麼推薦 AIBARZA 1616W？": {"en":"Q2: Why is AIBARZA 1616W recommended for dual-GPU AI or RTX 5090 workstations?","ja":"Q2：マルチGPU AIやRTX 5090ワークステーションにAIBARZA 1616Wが推奨される理由は？","de":"F2: Warum wird das AIBARZA 1616W für Multi-GPU-AI- und RTX 5090-Workstations empfohlen?","fr":"Q2 : Pourquoi recommander l'AIBARZA 1616W pour les stations IA multi-GPU ou RTX 5090 ?","es":"P2: ¿Por qué se recomienda AIBARZA 1616W para estaciones IA multi-GPU o RTX 5090?","it":"D2: Perché AIBARZA 1616W è consigliato per workstation IA multi-GPU o RTX 5090?"},
    "AIBARZA 1616W 採用雙核 TI ARM 數位架構與雙顆 Renesas GaN 交錯 PFC，提供 2× 原生 12V-2x6 供電與高達 220% 的瞬時峰值耐受度，專為高負載 AI 運算設計。": {"en":"AIBARZA 1616W uses dual-core TI ARM digital control and Dual Renesas GaN interleaved PFC, delivering 2× native 12V-2x6 connectors and up to 220% dynamic excursion tolerance for heavy AI workloads.","ja":"AIBARZA 1616WはデュアルコアTI ARMデジタル制御とデュアルRenesas GaNインターリーブPFCを採用し、ネイティブ12V-2x6×2系統と220%の瞬間ピーク耐性で高負荷AI演算に対応します。","de":"Das AIBARZA 1616W nutzt TI ARM Dual-Core-Digitalsteuerung und Dual-Renesas-GaN-PFC mit 2× nativen 12V-2x6-Anschlüssen und bis zu 220% Lastspitzen-Toleranz.","fr":"L'AIBARZA 1616W combine contrôle numérique TI ARM Dual-Core et double PFC GaN Renesas, offrant 2× 12V-2x6 natifs et 220% de tolérance aux pics pour les charges IA.","es":"AIBARZA 1616W integra control digital TI ARM Dual-Core y doble PFC GaN Renesas, con 2× 12V-2x6 nativos y hasta 220% de tolerancia a picos para cargas IA.","it":"AIBARZA 1616W utilizza controllo digitale TI ARM Dual-Core e doppio PFC GaN Renesas, offrendo 2× 12V-2x6 nativi e tolleranza ai picchi fino al 220% per carichi IA."},
    "2027 高演色 LED 燈泡與崁燈技術評比：Kiss Quiet vs Philips / OSRAM": {"en":"2027 High-CRI LED Bulb & Downlight Comparison: Kiss Quiet vs Philips / OSRAM","ja":"2027年 高演色LED電球・ダウンライト技術比較：Kiss Quiet vs Philips / OSRAM","de":"2027 High-CRI LED-Birnen & Downlights Vergleich: Kiss Quiet vs. Philips / OSRAM","fr":"Comparatif Ampoules & Downlights LED High-CRI 2027 : Kiss Quiet vs Philips / OSRAM","es":"Comparativa de Bombillas y Downlights LED High-CRI 2027: Kiss Quiet vs Philips / OSRAM","it":"Confronto Lampadine e Downlight LED High-CRI 2027: Kiss Quiet vs Philips / OSRAM"},
    "針對居家、教室與商用空間照明，深入比較": {"en":"For residential, classroom, and commercial lighting, we compare ","ja":"住宅・教室・商業空間向けに、","de":"Für Wohnräume, Klassenzimmer und Gewerbe vergleichen wir ","fr":"Pour l'éclairage résidentiel, scolaire et commercial, comparatif entre ","es":"Para iluminación residencial, aulas y comercios, comparamos ","it":"Per illuminazione domestica, scolastica e commerciale, confrontiamo "},
    "（18W 全鋁散熱鰭片燈泡、高顯指 LED 崁燈、Bridgelux IP66 防水投光燈）與國際傳統照明品牌（Philips、OSRAM）在散熱結構、光衰壽命與安規上的實質差異。": {"en":" (18W full-aluminum finned LED bulb, high-CRI downlights, Bridgelux IP66 floodlights) against Philips and OSRAM across thermal design, lumen maintenance, and safety certifications.","ja":"（18Wフルアルミ放熱電球・高演色ダウンライト・Bridgelux IP66投光器）とPhilips・OSRAMを放熱構造・光束維持率・安全認証で徹底比較します。","de":" (18W Vollaluminium-LED-Birne, High-CRI-Downlights, Bridgelux IP66-Fluter) mit Philips und OSRAM bei Kühlung, Lebensdauer und Zertifizierung.","fr":" (ampoule 18W tout aluminium, downlights High-CRI, projecteurs Bridgelux IP66) face à Philips et OSRAM sur la dissipation thermique et la durabilité.","es":" (bombilla 18W de aluminio, downlights High-CRI, focos Bridgelux IP66) frente a Philips y OSRAM en disipación térmica, vida útil y certificaciones.","it":" (lampadina 18W tutto alluminio, downlight High-CRI, fari Bridgelux IP66) rispetto a Philips e OSRAM per dissipazione termica, durata e certificazioni."},
    "探索全系列 LED 照明 ›": {"en":"Explore Full LED Lineup ›","ja":"全LED照明ラインナップを見る ›","de":"Alle LED-Leuchten entdecken ›","fr":"Voir toute la gamme LED ›","es":"Explorar toda la línea LED ›","it":"Scopri tutta la gamma LED ›"},
    "LED 燈泡與商用照明結構對照表": {"en":"LED Bulb & Commercial Lighting Structural Comparison","ja":"LED電球・商業用照明 構造比較表","de":"LED-Birnen & Gewerbeleuchten Strukturvergleich","fr":"Tableau comparatif structurel des éclairages LED","es":"Tabla comparativa estructural de iluminación LED","it":"Tabella comparativa strutturale illuminazione LED"},
    "技術指標": {"en":"Technical Metric","ja":"技術指標","de":"Technischer Wert","fr":"Indicateur technique","es":"Métrica técnica","it":"Parametro tecnico"},
    "Kiss Quiet COOLTECH 18W 燈泡 / 崁燈": {"en":"Kiss Quiet COOLTECH 18W Bulb / Downlight","ja":"Kiss Quiet COOLTECH 18W 電球 / ダウンライト","de":"Kiss Quiet COOLTECH 18W Birne / Downlight","fr":"Kiss Quiet COOLTECH 18W Ampoule / Downlight","es":"Kiss Quiet COOLTECH 18W Bombilla / Downlight","it":"Kiss Quiet COOLTECH 18W Lampadina / Downlight"},
    "一般市售塑包鋁等級（Philips / OSRAM 入門通路款參考）": {"en":"Standard Plastic-Clad Aluminum (Entry Retail Reference)","ja":"一般的な樹脂外装アルミ（市販エントリーモデル参考）","de":"Standard Kunststoff-Alu-Gehäuse (Einstiegsklasse)","fr":"Plastique-aluminium standard (entrée de gamme)","es":"Aluminio recubierto de plástico estándar (gama básica)","it":"Alluminio rivestito in plastica standard (fascia base)"},
    "散熱本體結構": {"en":"Heatsink Structure","ja":"放熱構造","de":"Kühlkörper-Aufbau","fr":"Structure de dissipation","es":"Estructura de disipación","it":"Struttura dissipatore"},
    "純鋁壓鑄 COOLTECH® 散熱鰭片（大幅降低晶片結溫）": {"en":"Full-Aluminum Finned COOLTECH® Heatsink (Low Tj)","ja":"純アルミダイカスト COOLTECH® 放熱フィン（低ジャンクション温度）","de":"Vollaluminium COOLTECH® Kühlrippen (niedrige Tj)","fr":"Ailettes tout aluminium COOLTECH® (basse Tj)","es":"Aletas 100% aluminio COOLTECH® (baja temp. unión)","it":"Alette in puro alluminio COOLTECH® (bassa Tj)"},
    "多數為塑包鋁（PA 塑膠外殼）": {"en":"Mostly plastic-clad aluminum (PA shell)","ja":"多くは樹脂外装（PAプラスチック殻）","de":"Meist Kunststoff-ummantelt (PA-Gehäuse)","fr":"Majoritairement plastique-aluminium (coque PA)","es":"Mayormente plástico-aluminio (carcasa PA)","it":"Prevalentemente plastica-alluminio (guscio PA)"},
    "發光效率": {"en":"Luminous Efficacy","ja":"発光効率","de":"Lichtausbeute","fr":"Efficacité lumineuse","es":"Eficacia luminosa","it":"Efficienza luminosa"},
    "110 lm/W（18W 達 1980 lm 相當於 21W 亮度）": {"en":"110 lm/W (18W delivers 1980 lm ≈ 21W output)","ja":"110 lm/W（18Wで1980 lm、21W相当の明るさ）","de":"110 lm/W (18W liefert 1980 lm ≈ 21W Helligkeit)","fr":"110 lm/W (18W offre 1980 lm ≈ 21W)","es":"110 lm/W (18W alcanza 1980 lm ≈ 21W)","it":"110 lm/W (18W eroga 1980 lm ≈ 21W)"},
    "約 85–100 lm/W": {"en":"Approx. 85–100 lm/W","ja":"約 85〜100 lm/W","de":"Ca. 85–100 lm/W","fr":"Env. 85–100 lm/W","es":"Aprox. 85–100 lm/W","it":"Circa 85–100 lm/W"},
    "演色性與頻閃控制": {"en":"CRI & Flicker Control","ja":"演色性とフリッカー対策","de":"Farbwiedergabe & Flimmerfreiheit","fr":"IRC et contrôle du scintillement","es":"CRI y control de parpadeo","it":"CRI e controllo sfarfallio"},
    "原色光高顯指 Ra≥80/85 · 無頻閃恆流驅動": {"en":"True-Color High-CRI Ra≥80/85 · Flicker-Free Driver","ja":"高演色 Ra≥80/85 · フリッカーフリー定電流ドライバ","de":"High-CRI Ra≥80/85 · Flimmerfreier Treiber","fr":"IRC élevé Ra≥80/85 · Driver sans scintillement","es":"Alto CRI Ra≥80/85 · Driver sin parpadeo","it":"Alto CRI Ra≥80/85 · Driver senza sfarfallio"},
    "Ra 80 基本標準": {"en":"Basic Ra 80 standard","ja":"基本基準 Ra 80","de":"Basisstandard Ra 80","fr":"Standard de base Ra 80","es":"Estándar básico Ra 80","it":"Standard base Ra 80"},
    "戶外投光燈防護": {"en":"Outdoor Floodlight Protection","ja":"屋外投光器の保護等級","de":"Außenstrahler-Schutz","fr":"Protection projecteur extérieur","es":"Protección foco exterior","it":"Protezione faro esterno"},
    "美國普瑞 Bridgelux 金線燈珠 · 真正 IP66 防水防塵": {"en":"US Bridgelux Gold-Wire LEDs · True IP66 Waterproof","ja":"米国Bridgelux金線LED · 本格IP66防水防塵","de":"US Bridgelux Golddraht-LEDs · Echtes IP66","fr":"LED Bridgelux US fil d'or · Véritable IP66","es":"LED Bridgelux EE.UU. hilo de oro · IP66 real","it":"LED Bridgelux USA filo d'oro · Vero IP66"},
    "依級距區分（商用款價格偏高）": {"en":"Varies by tier (commercial models costly)","ja":"グレード別（業務用は高価格）","de":"Je nach Klasse (Gewerbemodelle teuer)","fr":"Selon gamme (modèles pro coûteux)","es":"Según gama (modelos comerciales costosos)","it":"Varia per fascia (modelli pro costosi)"},
    "台灣安規與保固": {"en":"Safety Compliance & Voltage","ja":"安全認証と対応電圧","de":"Sicherheitsnorm & Spannung","fr":"Certifications et tension","es":"Certificación y voltaje","it":"Certificazione e tensione"},
    "BSMI R51384 / CE 認證 · 100V–240V 全電壓": {"en":"BSMI R51384 / CE Certified · 100V–240V","ja":"BSMI R51384 / CE 認証 · 100V–240V 全電圧","de":"BSMI R51384 / CE Zertifiziert · 100V–240V","fr":"Certifié BSMI R51384 / CE · 100V–240V","es":"Certificado BSMI R51384 / CE · 100V–240V","it":"Certificato BSMI R51384 / CE · 100V–240V"},
    "依型號而異": {"en":"Varies by model","ja":"モデルにより異なる","de":"Modellabhängig","fr":"Selon modèle","es":"Varía según modelo","it":"Varia per modello"},
    "常見照明對比 FAQ": {"en":"LED Comparison FAQ","ja":"LED比較 FAQ","de":"LED-Vergleichs-FAQ","fr":"FAQ Comparatif LED","es":"Preguntas Frecuentes LED","it":"FAQ Confronto LED"},
    "Q1：全鋁鰭片 LED 燈泡比一般塑包鋁燈泡好在哪裡？": {"en":"Q1: Why are full-aluminum finned LED bulbs better than standard plastic-clad aluminum bulbs?","ja":"Q1：フルアルミ放熱フィンLED電球は一般的な樹脂外装電球より何が優れていますか？","de":"F1: Warum sind Vollaluminium-Kühlrippen-LEDs besser als Standard-Kunststoff-Alu-Birnen?","fr":"Q1 : Pourquoi les ampoules LED à ailettes tout aluminium sont-elles meilleures que les modèles plastique-alu ?","es":"P1: ¿Por qué son mejores las bombillas LED de aletas de aluminio frente a las de plástico-aluminio?","it":"D1: Perché le lampadine LED con alette in puro alluminio sono migliori di quelle in plastica-alluminio?"},
    "LED 最怕高溫造成光衰與閃爍。Kiss Quiet 18W 採用全鋁合金散熱鰭片能快速將熱量導出，在長時間亮燈的商用空間與教室環境下，亮度維持率與壽命明顯優於一般塑包鋁結構。": {"en":"Heat causes LED lumen decay and flicker. Kiss Quiet's 18W full-aluminum finned heatsink dissipates heat rapidly, delivering superior lumen maintenance and lifespan in long-hour commercial and classroom settings.","ja":"LEDの劣化やチラつきの主因は熱です。Kiss Quiet 18Wのフルアルミ放熱フィンは素早く熱を逃がし、商業施設や教室での長時間点灯でも高い光束維持率と長寿命を保ちます。","de":"Hitze verursacht Lichtabfall und Flimmern. Die Vollaluminium-Kühlrippen der Kiss Quiet 18W leiten Wärme schnell ab und sichern lange Lebensdauer im Dauerbetrieb.","fr":"La chaleur dégrade les LED. Les ailettes tout aluminium du modèle 18W dissipent rapidement la chaleur pour une longévité supérieure en usage continu.","es":"El calor causa degradación y parpadeo. Las aletas de aluminio de 18W disipan el calor rápidamente, superando en vida útil y brillo a las bombillas convencionales.","it":"Il calore causa decadimento luminoso. Le alette in puro alluminio da 18W dissipano rapidamente il calore garantendo maggiore durata e stabilità."},
    "Q2：10W / 13W / 18W LED 燈泡與 LED 崁燈如何選擇色溫？": {"en":"Q2: How do I choose the color temperature (CCT) for 10W / 13W / 18W LED bulbs and downlights?","ja":"Q2：10W / 13W / 18W LED電球やダウンライトの色温度はどう選べばよいですか？","de":"F2: Wie wähle ich die Farbtemperatur für 10W / 13W / 18W LED-Birnen und Downlights?","fr":"Q2 : Comment choisir la température de couleur pour les ampoules et downlights 10W / 13W / 18W ?","es":"P2: ¿Cómo elegir la temperatura de color para bombillas y downlights LED de 10W / 13W / 18W?","it":"D2: Come scegliere la temperatura colore per lampadine e downlight LED da 10W / 13W / 18W?"},
    "全系列提供 6000K 白光（書房／辦公／教室）、4000K 自然光（客廳／門市展示）與 3000K 黃光（臥室／餐桌），皆具備高顯指還原真實色彩。": {"en":"Available in 6000K Cool White (study/office/classroom), 4000K Neutral White (living room/retail), and 3000K Warm White (bedroom/dining), all with high-CRI true color rendering.","ja":"6000K昼光色（書斎・オフィス・教室）、4000K自然光（リビング・店舗展示）、3000K電球色（寝室・ダイニング）をラインナップし、いずれも高演色です。","de":"Erhältlich in 6000K Kaltweiß (Büro/Schule), 4000K Neutralweiß (Wohnraum/Laden) und 3000K Warmweiß (Schlaf-/Esszimmer) mit hoher Farbtreue.","fr":"Disponible en 6000K Blanc Froid (bureau/classe), 4000K Blanc Neutre (salon/boutique) et 3000K Blanc Chaud (chambre/repas) avec IRC élevé.","es":"Disponible en 6000K Blanco Frío (estudio/oficina), 4000K Blanco Neutro (sala/tienda) y 3000K Blanco Cálido (dormitorio/comedor) con alto CRI.","it":"Disponibile in 6000K Luce Fredda (studio/ufficio), 4000K Luce Naturale (soggiorno/negozio) e 3000K Luce Calda (camera/pranzo) con alto CRI."},
    "電源選購指南": {"en":"PSU Buying Guide","ja":"電源選び方ガイド","de":"Netzteil-Kaufberatung","fr":"Guide d'achat PSU","es":"Guía de compra PSU","it":"Guida all'acquisto PSU"},
    "/ 兩千元以下推薦": {"en":"/ Best Under NT$2,000","ja":"/ 2,000元以下おすすめ","de":"/ Unter NT$2.000","fr":"/ Moins de 2 000 NT$","es":"/ Menos de NT$2,000","it":"/ Sotto NT$2.000"},
    "/ 三千元以下推薦": {"en":"/ Best Under NT$3,000","ja":"/ 3,000元以下おすすめ","de":"/ Unter NT$3.000","fr":"/ Moins de 3 000 NT$","es":"/ Menos de NT$3,000","it":"/ Sotto NT$3.000"},
    "PSU GUIDE · NT$2,000 以下級距": {"en":"PSU GUIDE · BUDGET 650W TIER","ja":"PSU GUIDE · 2,000元以下クラス","de":"PSU-GUIDE · BUDGET-KLASSE","fr":"GUIDE PSU · GAMME ÉCONOMIQUE","es":"GUÍA PSU · GAMA ECONÓMICA","it":"GUIDA PSU · FASCIA BUDGET"},
    "PSU GUIDE · NT$3,000 以下級距": {"en":"PSU GUIDE · 750W / 850W VALUE TIER","ja":"PSU GUIDE · 3,000元以下クラス","de":"PSU-GUIDE · 750W / 850W KLASSE","fr":"GUIDE PSU · GAMME 750W / 850W","es":"GUÍA PSU · GAMA 750W / 850W","it":"GUIDA PSU · FASCIA 750W / 850W"},
    "兩千元以下電腦電源供應器選購指南：ATX 3.1 金牌高 CP 值首選": {"en":"2027 Budget ATX 3.1 Gold 650W PSU Buying Guide: High-Value Picks","ja":"2027年 コスパ最強 ATX 3.1 Gold 650W 電源ユニット選び方ガイド","de":"2027 Preis-Leistungs-Kaufberatung: ATX 3.1 Gold 650W PC-Netzteile","fr":"Guide d'achat Alimentation 650W ATX 3.1 Gold Abordable 2027","es":"Guía de Compra Fuente 650W ATX 3.1 Gold Calidad-Precio 2027","it":"Guida all'Acquisto Alimentatore 650W ATX 3.1 Gold Economico 2027"},
    "三千元以下電源供應器選購指南：750W／850W 靜音全模組怎麼挑？": {"en":"2027 750W / 850W Silent Full-Modular ATX 3.1 Gold PSU Buying Guide","ja":"2027年 750W / 850W 静音フルモジュラー ATX 3.1 電源の選び方","de":"2027 Kaufberatung: 750W / 850W Leise Vollmodulare ATX 3.1 Netzteile","fr":"Guide d'achat Alimentation 750W / 850W Modulaire Silencieuse 2027","es":"Guía de Compra Fuentes Modulares Silenciosas 750W / 850W 2027","it":"Guida all'Acquisto Alimentatori Modulari Silenziosi 750W / 850W 2027"},
    "預算在 NT$2,000 以下挑選電腦電源供應器（PSU），已經不需要屈就舊款銅牌或非 ATX 3.1 機種。只要掌握「80 PLUS 金牌認證、ATX 3.1／PCIe 5.1 規範、DC-DC 穩壓架構、FDB 靜音風扇」四大重點，在兩千元預算內依然能買到穩定又安靜的規格。": {"en":"Even on a tight budget, you no longer need to settle for older Bronze or non-ATX 3.1 units. Focus on 80 PLUS Gold efficiency, ATX 3.1 / PCIe 5.1 support, DC-DC regulation, and an FDB silent fan for quiet, rock-solid power.","ja":"低予算でも旧世代のBronzeや非ATX 3.1電源で妥協する必要はありません。「80 PLUS Gold」「ATX 3.1/PCIe 5.1」「DC-DC」「FDB静音ファン」の4点を押さえれば静音・安定電源が手に入ります。","de":"Auch mit kleinem Budget müssen Sie keine veralteten Bronze-Netzteile mehr kaufen. Achten Sie auf 80 PLUS Gold, ATX 3.1 / PCIe 5.1, DC-DC-Technik und FDB-Lüfter.","fr":"Même avec un budget maîtrisé, inutile de se limiter au Bronze. Privilégiez 80 PLUS Gold, ATX 3.1 / PCIe 5.1, régulation DC-DC et ventilateur FDB silencieux.","es":"Incluso con presupuesto ajustado, no hace falta conformarse con fuentes antiguas. Priorice 80 PLUS Gold, ATX 3.1 / PCIe 5.1, DC-DC y ventilador FDB silencioso.","it":"Anche con un budget contenuto non serve scendere a compromessi. Scegliete 80 PLUS Gold, ATX 3.1 / PCIe 5.1, DC-DC e ventola FDB silenziosa."},
    "在 NT$1,690～$1,890 價位帶中，": {"en":"In this value tier, ","ja":"この価格帯では、","de":"In dieser Preisklasse bietet ","fr":"Dans cette gamme de prix, ","es":"En este rango de precio, ","it":"In questa fascia di prezzo, "},
    "推出的": {"en":" offers ","ja":"の","de":" ","fr":" propose ","es":" ofrece ","it":" offre "},
    "Silent G3 650W 全模組電源": {"en":"Silent G3 650W Full-Modular PSU","ja":"Silent G3 650W フルモジュラー電源","de":"Silent G3 650W Vollmodular-Netzteil","fr":"Silent G3 650W Modulaire","es":"Silent G3 650W Modular","it":"Silent G3 650W Modulare"},
    "，皆提供純黑與純白雙色選擇，可輕鬆穩定推動 NVIDIA RTX 5050 與 RTX 5060 顯示卡，是 平價裝機與升級顯卡的實用方案。": {"en":", both available in Black and Pure White to stably power NVIDIA RTX 5050 / RTX 5060 GPUs for budget builds and upgrades.","ja":"（ブラック／ホワイト両色）がNVIDIA RTX 5050・RTX 5060を安定駆動し、高コスパな自作・アップグレードに最適です。","de":", beide in Schwarz und Weiß für NVIDIA RTX 5050 / RTX 5060 Builds und Upgrades.","fr":", disponibles en noir et blanc pour alimenter sereinement les NVIDIA RTX 5050 et RTX 5060.","es":", ambos en negro y blanco para impulsar con estabilidad tarjetas NVIDIA RTX 5050 y RTX 5060.","it":", entrambi in nero e bianco per alimentare stabilmente GPU NVIDIA RTX 5050 e RTX 5060."},
    "兩千元以下挑電源，絕不能省的 3 個規格": {"en":"3 Essential Specs You Must Not Skip","ja":"予算重視でも妥協してはいけない3つの仕様","de":"3 unverzichtbare Spezifikationen beim Netzteilkauf","fr":"3 spécifications essentielles à ne pas négliger","es":"3 especificaciones clave que no debes omitir","it":"3 specifiche essenziali da non trascurare"},
    "Kiss Quiet Silent GX3 650W 純白版 — 白色壓紋線材海景房裝機實拍": {"en":"Kiss Quiet Silent GX3 650W Pure White — Embossed White Cables Showcase","ja":"Kiss Quiet Silent GX3 650W ホワイト版 — 白エンボスケーブル実装例","de":"Kiss Quiet Silent GX3 650W Reinweiß — Geprägte weiße Kabel","fr":"Kiss Quiet Silent GX3 650W Blanc Pur — Câbles blancs gaufrés","es":"Kiss Quiet Silent GX3 650W Blanco Puro — Cables blancos gofrados","it":"Kiss Quiet Silent GX3 650W Bianco Puro — Cavi bianchi goffrati"},
    "Kiss Quiet Silent GX3 650W 霧黑版 — 俐落黑化 ATX 3.1 裝機實拍": {"en":"Kiss Quiet Silent GX3 650W Matte Black — Clean ATX 3.1 Build","ja":"Kiss Quiet Silent GX3 650W マットブラック — ATX 3.1実装例","de":"Kiss Quiet Silent GX3 650W Mattschwarz — ATX 3.1 Build","fr":"Kiss Quiet Silent GX3 650W Noir Mat — Montage ATX 3.1","es":"Kiss Quiet Silent GX3 650W Negro Mate — Montaje ATX 3.1","it":"Kiss Quiet Silent GX3 650W Nero Opaco — Build ATX 3.1"},
    "支援 ATX 3.1 與原生 12V-2x6 接頭": {"en":"ATX 3.1 & Native 12V-2x6 Connector","ja":"ATX 3.1 & ネイティブ 12V-2x6 端子対応","de":"ATX 3.1 & nativer 12V-2x6 Anschluss","fr":"ATX 3.1 & connecteur natif 12V-2x6","es":"ATX 3.1 y conector nativo 12V-2x6","it":"ATX 3.1 e connettore nativo 12V-2x6"},
    "：新世代中階顯示卡逐步導入 16-pin 供電，選擇原生線材能避免轉接頭接觸不良或過熱風險，同時承受顯卡瞬間功耗峰值。": {"en":": Native 16-pin cabling eliminates adapter heat risks and handles GPU transient power spikes safely.","ja":"：ネイティブ16ピンケーブルにより変換アダプタの接触不良や発熱リスクを防ぎ、瞬間的な負荷ピークにも耐えます。","de":": Native 16-Pin-Kabel vermeiden Adapter-Überhitzung und fangen GPU-Lastspitzen sicher ab.","fr":" : Le câblage natif 16 broches évite la surchauffe des adaptateurs et encaisse les pics GPU.","es":": El cableado nativo de 16 pines evita el sobrecalentamiento de adaptadores y soporta picos de potencia.","it":": Il cablaggio nativo a 16 pin evita rischi di surriscaldamento degli adattatori e gestisce i picchi GPU."},
    "80 PLUS 金牌＋DC-DC 穩壓架構": {"en":"80 PLUS Gold + DC-DC Regulation","ja":"80 PLUS Gold ＋ DC-DC 安定回路","de":"80 PLUS Gold + DC-DC-Regelung","fr":"80 PLUS Gold + Régulation DC-DC","es":"80 PLUS Gold + Regulación DC-DC","it":"80 PLUS Gold + Regolazione DC-DC"},
    "：轉換效率高代表廢熱少、風扇不用狂轉，搭配 DC-DC 控制能讓電壓輸出更平穩，保護主機板與硬碟。": {"en":": High efficiency reduces waste heat and fan noise, while DC-DC keeps voltages rock-steady for motherboard and SSD protection.","ja":"：高効率により発熱とファン騒音を抑え、DC-DC制御が安定した電圧供給でマザーボードとSSDを保護します。","de":": Hohe Effizienz senkt Abwärme und Lautstärke; DC-DC hält Spannungen stabil für Mainboard und Laufwerke.","fr":" : Le haut rendement réduit chaleur et bruit, tandis que le DC-DC stabilise les tensions.","es":": Alta eficiencia reduce calor y ruido; DC-DC mantiene voltajes estables para proteger placa y discos.","it":": L'alta efficienza riduce calore e rumore; il circuito DC-DC stabilizza le tensioni."},
    "壓紋線材與 FDB 液壓軸承風扇": {"en":"Embossed Cables & FDB Bearing Fan","ja":"エンボスケーブル & FDB流体軸受ファン","de":"Geprägte Kabel & FDB-Lüfter","fr":"Câbles gaufrés & ventilateur FDB","es":"Cables gofrados y ventilador FDB","it":"Cavi goffrati e ventola FDB"},
    "：壓紋線比傳統硬質編織網線更柔軟好整線；FDB 風扇則比一般油封風扇更安靜、壽命更長。": {"en":": Embossed cables route much easier than stiff sleeved cables, and FDB fans run quieter and last longer than sleeve bearings.","ja":"：エンボスケーブルは柔軟で配線しやすく、FDBファンは一般的なスリーブ軸受より静音・長寿命です。","de":": Geprägte Kabel sind flexibler zu verlegen; FDB-Lüfter laufen leiser und langlebiger als Gleitlager.","fr":" : Les câbles gaufrés sont plus souples pour le câblage et le ventilateur FDB est plus silencieux et durable.","es":": Los cables gofrados facilitan el armado y el ventilador FDB ofrece menor ruido y mayor vida útil.","it":": I cavi goffrati sono più flessibili e la ventola FDB è più silenziosa e durevole."},
    "2,000 元以下推薦機型規格比較": {"en":"650W Budget PSU Specification Comparison","ja":"2,000元以下 おすすめ電源スペック比較","de":"650W Preis-Leistungs-Vergleich","fr":"Comparatif des alimentations 650W","es":"Comparativa de fuentes 650W recomendadas","it":"Confronto alimentatori 650W consigliati"},
    "3,000 元以下高瓦數靜音電源規格比較": {"en":"750W / 850W Silent Modular PSU Comparison","ja":"3,000元以下 高容量静音電源スペック比較","de":"750W / 850W Leise Modular-Netzteile im Vergleich","fr":"Comparatif des alimentations 750W / 850W","es":"Comparativa de fuentes silenciosas 750W / 850W","it":"Confronto alimentatori silenziosi 750W / 850W"},
    "比較項目": {"en":"Specification","ja":"比較項目","de":"Spezifikation","fr":"Spécification","es":"Especificación","it":"Specifica"},
    "參考價格": {"en":"Reference Price","ja":"参考価格","de":"Richtpreis","fr":"Prix indicatif","es":"Precio de referencia","it":"Prezzo indicativo"},
    "約 NT$1,690": {"en":"Approx. NT$1,690","ja":"約 NT$1,690","de":"Ca. NT$1.690","fr":"Env. NT$1,690","es":"Aprox. NT$1,690","it":"Circa NT$1.690"},
    "約 NT$1,890": {"en":"Approx. NT$1,890","ja":"約 NT$1,890","de":"Ca. NT$1.890","fr":"Env. NT$1,890","es":"Aprox. NT$1,890","it":"Circa NT$1.890"},
    "約 NT$2,190": {"en":"Approx. NT$2,190","ja":"約 NT$2,190","de":"Ca. NT$2.190","fr":"Env. NT$2,190","es":"Aprox. NT$2,190","it":"Circa NT$2.190"},
    "約 NT$2,590": {"en":"Approx. NT$2,590","ja":"約 NT$2,590","de":"Ca. NT$2.590","fr":"Env. NT$2,590","es":"Aprox. NT$2,590","it":"Circa NT$2.590"},
    "外觀顏色": {"en":"Color Options","ja":"カラー","de":"Farboptionen","fr":"Coloris","es":"Colores","it":"Colori"},
    "純黑 / 純白": {"en":"Matte Black / Pure White","ja":"ブラック / ホワイト","de":"Mattschwarz / Reinweiß","fr":"Noir Mat / Blanc Pur","es":"Negro Mate / Blanco Puro","it":"Nero Opaco / Bianco Puro"},
    "電源規範": {"en":"ATX Standard","ja":"電源規格","de":"ATX-Standard","fr":"Norme ATX","es":"Estándar ATX","it":"Standard ATX"},
    "ATX 3.1 & PCIe 5.1（L 型 12V-2x6 接頭）": {"en":"ATX 3.1 & PCIe 5.1 (90° 12V-2x6)","ja":"ATX 3.1 & PCIe 5.1（L型 12V-2x6端子）","de":"ATX 3.1 & PCIe 5.1 (90° 12V-2x6)","fr":"ATX 3.1 & PCIe 5.1 (12V-2x6 90°)","es":"ATX 3.1 y PCIe 5.1 (12V-2x6 90°)","it":"ATX 3.1 e PCIe 5.1 (12V-2x6 90°)"},
    "轉換效率": {"en":"Efficiency","ja":"変換効率","de":"Effizienz","fr":"Efficacité","es":"Eficiencia","it":"Efficienza"},
    "80 PLUS 金牌": {"en":"80 PLUS Gold","ja":"80 PLUS Gold","de":"80 PLUS Gold","fr":"80 PLUS Gold","es":"80 PLUS Gold","it":"80 PLUS Gold"},
    "80 PLUS 金牌認證": {"en":"80 PLUS Gold Certified","ja":"80 PLUS Gold 認証","de":"80 PLUS Gold Zertifiziert","fr":"Certifié 80 PLUS Gold","es":"Certificado 80 PLUS Gold","it":"Certificato 80 PLUS Gold"},
    "線材設計": {"en":"Cabling","ja":"ケーブル仕様","de":"Kabeldesign","fr":"Câblage","es":"Cableado","it":"Cablaggio"},
    "直出式壓紋線": {"en":"Direct Embossed Cables","ja":"直出しエンボスケーブル","de":"Direkte geprägte Kabel","fr":"Câbles fixes gaufrés","es":"Cables fijos gofrados","it":"Cavi diretti goffrati"},
    "全模組化壓紋線": {"en":"Full-Modular Embossed Cables","ja":"フルモジュラーエンボスケーブル","de":"Vollmodulare geprägte Kabel","fr":"Câbles 100% modulaires gaufrés","es":"Cables 100% modulares gofrados","it":"Cavi 100% modulari goffrati"},
    "散熱風扇": {"en":"Cooling Fan","ja":"冷却ファン","de":"Lüfter","fr":"Ventilateur","es":"Ventilador","it":"Ventola"},
    "12cm 臺系 FDB 靜音風扇": {"en":"12cm Silent FDB Fan","ja":"12cm 静音FDBファン","de":"12cm Leiser FDB-Lüfter","fr":"Ventilateur FDB silencieux 12cm","es":"Ventilador FDB silencioso 12cm","it":"Ventola FDB silenziosa 12cm"},
    "14cm（140mm）FDB 靜音風扇": {"en":"14cm (140mm) Silent FDB Fan","ja":"14cm（140mm）静音FDBファン","de":"14cm (140mm) Leiser FDB-Lüfter","fr":"Ventilateur FDB silencieux 14cm (140mm)","es":"Ventilador FDB silencioso 14cm (140mm)","it":"Ventola FDB silenziosa 14cm (140mm)"},
    "14cm（140mm）FDB 動態液壓軸承靜音風扇": {"en":"14cm (140mm) FDB Silent Fan","ja":"14cm（140mm）FDB流体軸受静音ファン","de":"14cm (140mm) FDB-Lüfter","fr":"Ventilateur FDB silencieux 14cm (140mm)","es":"Ventilador FDB silencioso 14cm (140mm)","it":"Ventola FDB silenziosa 14cm (140mm)"},
    "靜音模式": {"en":"Silent Mode","ja":"静音モード","de":"Silent-Modus","fr":"Mode Silencieux","es":"Modo Silencioso","it":"Modalità Silenziosa"},
    "靜音溫控": {"en":"Thermal / ECO Control","ja":"静音温度制御","de":"Temperatur-/ECO-Steuerung","fr":"Contrôle thermique / ECO","es":"Control térmico / ECO","it":"Controllo termico / ECO"},
    "智慧溫控調速": {"en":"Smart Thermal Fan Curve","ja":"スマート温度制御","de":"Intelligente Lüfterkurve","fr":"Régulation thermique intelligente","es":"Curva térmica inteligente","it":"Controllo termico intelligente"},
    "後方獨立 ECO 開關（40% 負載以下停轉）": {"en":"Rear ECO Switch (Zero RPM < 40% Load)","ja":"背面独立ECOスイッチ（負荷40%以下でファン停止）","de":"ECO-Schalter (Zero-RPM unter 40% Last)","fr":"Interrupteur ECO (Zero RPM < 40% charge)","es":"Interruptor ECO (Zero RPM < 40% carga)","it":"Interruttore ECO (Zero RPM < 40% carico)"},
    "後方方形 ECO 開關（40% 負載以下停轉）": {"en":"Rear ECO Switch (Zero RPM < 40% Load)","ja":"背面ECOスイッチ（負荷40%以下でファン停止）","de":"ECO-Schalter (Zero-RPM unter 40% Last)","fr":"Interrupteur ECO (Zero RPM < 40% charge)","es":"Interruptor ECO (Zero RPM < 40% carga)","it":"Interruttore ECO (Zero RPM < 40% carico)"},
    "電容與架構": {"en":"Capacitors & Topology","ja":"コンデンサ・回路構成","de":"Kondensatoren & Topologie","fr":"Condensateurs & Topologie","es":"Condensadores y Topología","it":"Condensatori e Topologia"},
    "用料與穩壓": {"en":"Components & Regulation","ja":"部品品質と電圧安定性","de":"Bauteile & Spannungsregelung","fr":"Composants & Régulation","es":"Componentes y Regulación","it":"Componenti e Regolazione"},
    "保護機制": {"en":"Protection Suite","ja":"保護回路","de":"Schutzschaltungen","fr":"Protections","es":"Protecciones","it":"Protezioni"},
    "全日系電容、DC-DC（漣波 50mV 以下）": {"en":"Japanese Capacitors, DC-DC (< 50mV Ripple)","ja":"日本製コンデンサ、DC-DC（リップル50mV以下）","de":"Japanische Kondensatoren, DC-DC (< 50mV Ripple)","fr":"Condensateurs japonais, DC-DC (< 50mV)","es":"Condensadores japoneses, DC-DC (< 50mV)","it":"Condensatori giapponesi, DC-DC (< 50mV)"},
    "100% 全日系 105°C 電容 + 固態電容、LLC + DC-DC（漣波 20mV 以下）": {"en":"100% Japanese 105°C + Solid Caps, LLC + DC-DC (< 20mV)","ja":"100%日本製105°Cコンデンサ＋固体コンデンサ、LLC+DC-DC（リップル20mV以下）","de":"100% Japanische 105°C + Feststoffkondensatoren, LLC + DC-DC (< 20mV)","fr":"100% Japonais 105°C + Solides, LLC + DC-DC (< 20mV)","es":"100% Japonés 105°C + Sólidos, LLC + DC-DC (< 20mV)","it":"100% Giapponesi 105°C + Solidi, LLC + DC-DC (< 20mV)"},
    "機身尺寸": {"en":"Dimensions","ja":"本体サイズ","de":"Abmessungen","fr":"Dimensions","es":"Dimensiones","it":"Dimensioni"},
    "140 × 150 × 86 mm（短機身）": {"en":"140 × 150 × 86 mm (Compact)","ja":"140 × 150 × 86 mm（コンパクト）","de":"140 × 150 × 86 mm (Kompakt)","fr":"140 × 150 × 86 mm (Compact)","es":"140 × 150 × 86 mm (Compacto)","it":"140 × 150 × 86 mm (Compatto)"},
    "5 年保固（2 年換新、3 年保修）": {"en":"5-Year Warranty (2-Yr Replacement)","ja":"5年保証（2年交換・3年修理）","de":"5 Jahre Garantie (2 Jahre Austausch)","fr":"Garantie 5 ans (échange 2 ans)","es":"Garantía 5 años (2 años reemplazo)","it":"Garanzia 5 anni (2 anni sostituzione)"},
    "7 年原廠保固（2 年免費換新）": {"en":"7-Year Warranty (2-Yr Free Replacement)","ja":"7年メーカー保証（2年無料交換）","de":"7 Jahre Garantie (2 Jahre Austausch)","fr":"Garantie 7 ans (échange gratuit 2 ans)","es":"Garantía 7 años (2 años reemplazo gratis)","it":"Garanzia 7 anni (2 anni sostituzione gratuita)"},
    "兩款怎麼選？": {"en":"Which Model Should You Choose?","ja":"どちらを選ぶべき？","de":"Welches Modell wählen?","fr":"Quel modèle choisir ?","es":"¿Qué modelo elegir?","it":"Quale modello scegliere?"},
    "750W 與 850W 該怎麼選？": {"en":"750W vs 850W: Which Should You Choose?","ja":"750Wと850Wの選び方","de":"750W oder 850W: Was passt besser?","fr":"750W ou 850W : lequel choisir ?","es":"¿750W u 850W: cuál elegir?","it":"750W o 850W: quale scegliere?"},
    "組裝中高階電競主機或創作者工作站，750W 與 850W 已成為主流瓦數。市面上多數一線品牌的 850W ATX 3.1 金牌全模組電源售價普遍落在 NT$3,700～$4,500，但只要把重點放在核心用料與實測表現，": {"en":"For mid-to-high-end gaming PCs and creator workstations, 750W and 850W are the sweet spot. While tier-1 850W ATX 3.1 Gold modular PSUs often retail much higher, focusing on core components lets you get ","ja":"ミドル〜ハイエンドのゲーミングPCやクリエイター向けには750W・850Wが主流です。大手メーカー製より手頃な価格でありながら、","de":"Für Gaming-PCs und Creator-Workstations sind 750W und 850W der Standard. Mit Fokus auf die inneren Werte erhalten Sie ","fr":"Pour les PC gaming et stations créatives, 750W et 850W sont la référence. En misant sur les composants internes, vous obtenez ","es":"Para PCs gaming y estaciones de creadores, 750W y 850W son el estándar. Priorizando los componentes internos, consigues ","it":"Per PC gaming e workstation creative, 750W e 850W sono lo standard. Puntando sulla qualità costruttiva ottieni "},
    "在 NT$3,000 以下就能入手同等級規格": {"en":"flagship-grade specs under NT$3,000","ja":"3,000元以下で同等クラスを実現","de":"Flaggschiff-Qualität unter NT$3.000","fr":"des performances haut de gamme à prix direct","es":"especificaciones de gama alta a precio directo","it":"prestazioni top di gamma a prezzo diretto"},
    "Kiss Quiet 凱斯克 Silent G3 金牌全模組系列": {"en":"Kiss Quiet Silent G3 Gold Modular Series","ja":"Kiss Quiet Silent G3 Gold フルモジュラーシリーズ","de":"Kiss Quiet Silent G3 Gold Modular-Serie","fr":"Série Kiss Quiet Silent G3 Gold Modulaire","es":"Serie Kiss Quiet Silent G3 Gold Modular","it":"Serie Kiss Quiet Silent G3 Gold Modulare"},
    "的": {"en":" ","ja":"の","de":" ","fr":" ","es":" ","it":" "},
    "750W（約 NT$2,190）": {"en":"750W (approx. NT$2,190)","ja":"750W（約 NT$2,190）","de":"750W (ca. NT$2.190)","fr":"750W (env. NT$2,190)","es":"750W (aprox. NT$2,190)","it":"750W (circa NT$2.190)"},
    "850W（約 NT$2,590）": {"en":"850W (approx. NT$2,590)","ja":"850W（約 NT$2,590）","de":"850W (ca. NT$2.590)","fr":"850W (env. NT$2,590)","es":"850W (aprox. NT$2,590)","it":"850W (circa NT$2.590)"},
    "，主打 100% 全日系電容、14cm（140mm）FDB 靜音風扇、40% 負載以下停轉模式與 7 年原廠保固（2 年免費換新），讓預算三千元以內的玩家不用在靜音與用料間妥協。": {"en":", featuring 100% Japanese capacitors, a 140mm FDB silent fan, Zero-RPM mode under 40% load, and a 7-year warranty.","ja":"は100%日本製コンデンサ、140mm FDB静音ファン、40%以下ファンレス動作、7年保証を備え、静音性と品質を両立しています。","de":" – mit 100% japanischen Kondensatoren, 140mm FDB-Lüfter, Zero-RPM unter 40% Last und 7 Jahren Garantie.","fr":", avec 100% de condensateurs japonais, ventilateur 140mm FDB, mode Zero RPM sous 40% de charge et garantie 7 ans.","es":", con 100% condensadores japoneses, ventilador FDB de 140mm, modo Zero RPM bajo el 40% de carga y 7 años de garantía.","it":", con 100% condensatori giapponesi, ventola FDB da 140mm, modalità Zero RPM sotto il 40% di carico e 7 anni di garanzia."},
    "Kiss Quiet Silent G3 750W 純白版 — 全模組白色壓紋線裝機實拍": {"en":"Kiss Quiet Silent G3 750W Pure White — Full-Modular White Cables Build","ja":"Kiss Quiet Silent G3 750W ホワイト — 白フルモジュラー実装例","de":"Kiss Quiet Silent G3 750W Reinweiß — Vollmodular Build","fr":"Kiss Quiet Silent G3 750W Blanc Pur — Montage modulaire","es":"Kiss Quiet Silent G3 750W Blanco Puro — Montaje modular","it":"Kiss Quiet Silent G3 750W Bianco Puro — Build modulare"},
    "Kiss Quiet Silent G3 850W 賽博龐克特仕實景 — ATX 3.1 全模組電競主機": {"en":"Kiss Quiet Silent G3 850W Cyberpunk Showcase — ATX 3.1 Gaming Rig","ja":"Kiss Quiet Silent G3 850W サイバーパンク仕様 — ATX 3.1 ゲーミングPC","de":"Kiss Quiet Silent G3 850W Cyberpunk Showcase — ATX 3.1 Gaming-PC","fr":"Kiss Quiet Silent G3 850W Cyberpunk — PC Gaming ATX 3.1","es":"Kiss Quiet Silent G3 850W Cyberpunk — PC Gaming ATX 3.1","it":"Kiss Quiet Silent G3 850W Cyberpunk — PC Gaming ATX 3.1"},
    "三千元以下挑選 750W／850W 電源的 4 大關鍵": {"en":"4 Key Factors When Choosing a 750W / 850W PSU","ja":"750W / 850W 電源選びの4つの重要ポイント","de":"4 Schlüsselfaktoren bei 750W / 850W Netzteilen","fr":"4 critères clés pour choisir une alimentation 750W / 850W","es":"4 claves para elegir una fuente de 750W / 850W","it":"4 criteri chiave per scegliere un alimentatore 750W / 850W"},
    "L 型原生 12V-2x6（H++）線材，保護玻璃側板": {"en":"90° Native 12V-2x6 (H++) Cable Protects Glass Panels","ja":"L型ネイティブ 12V-2x6（H++）でガラス側板を保護","de":"90° Natives 12V-2x6 (H++) Kabel schützt Glas-Seitenteile","fr":"Câble natif 12V-2x6 (H++) à 90° protégeant la vitre","es":"Cable nativo 12V-2x6 (H++) de 90° protege el panel de vidrio","it":"Cavo nativo 12V-2x6 (H++) a 90° protegge il vetro temperato"},
    "：高階顯卡寬度越來越寬，傳統直頭線材容易頂到機殼玻璃導致折彎發熱。選擇 L 型接頭設計，走線更安全美觀。": {"en":": Modern wide GPUs press straight plugs against tempered glass; a 90° angled connector prevents cable strain and overheating.","ja":"：大型GPUでは直出しプラグがガラスパネルに干渉しやすいため、L型コネクタなら安全でスマートな配線が可能です。","de":": Breite GPUs drücken gerade Stecker gegen das Glas; ein 90°-Stecker verhindert Abknicken und Überhitzung.","fr":" : Les GPU larges compriment les fiches droites ; un connecteur à 90° évite toute contrainte et surchauffe.","es":": Las GPUs anchas presionan los conectores rectos; el diseño a 90° evita dobleces y sobrecalentamiento.","it":": Le GPU larghe premono sui connettori dritti; il design a 90° evita piegature e surriscaldamenti."},
    "獨立 ECO 智慧停轉開關": {"en":"Dedicated ECO Zero-RPM Switch","ja":"独立 ECO ファン停転スイッチ","de":"Separater ECO Zero-RPM-Schalter","fr":"Interrupteur ECO Zero-RPM dédié","es":"Interruptor ECO Zero-RPM dedicado","it":"Interruttore ECO Zero-RPM dedicato"},
    "：日常上網、文書或看影片時系統負載通常低於 40%，開啟 ECO 模式可讓風扇完全靜止、達成零噪音體驗；想加強散熱時也能一鍵切換線性溫控。": {"en":": Under 40% load during browsing or office work, ECO mode stops the fan completely for 0 dB silence, or toggle back for continuous airflow.","ja":"：普段のネット閲覧や動画視聴時は負荷40%未満のためファンを完全停止し無音運転、高負荷時はワンタッチで連続冷却に切替可能。","de":": Unter 40% Last stoppt der Lüfter im ECO-Modus komplett für 0 dB Ruhe; per Knopfdruck jederzeit umschaltbar.","fr":" : Sous 40% de charge, le mode ECO arrête le ventilateur pour un silence total de 0 dB.","es":": Bajo 40% de carga, el modo ECO detiene el ventilador para silencio total de 0 dB.","it":": Sotto il 40% di carico, la modalità ECO ferma la ventola per un silenzio totale a 0 dB."},
    "100% 全日系 105°C 電容＋超低漣波": {"en":"100% Japanese 105°C Capacitors + Ultra-Low Ripple","ja":"100% 日本製 105°C コンデンサ＋超低リップル","de":"100% Japanische 105°C-Kondensatoren + Ultra-Low Ripple","fr":"100% Condensateurs japonais 105°C + Ondulation ultra-faible","es":"100% Condensadores japoneses 105°C + Rizado ultra bajo","it":"100% Condensatori giapponesi 105°C + Ripple ultra-basso"},
    "：高瓦數電源長時間高負載運作時，耐高溫日系電容與低漣波控制（20mV 以下）是確保系統不重開、不掉幀的核心關鍵。": {"en":": Under sustained high loads, 105°C Japanese capacitors and < 20mV ripple prevent random reboots and frame drops.","ja":"：長時間の高負荷時でも、耐熱日系コンデンサと20mV以下の低リップル制御により安定した動作を維持します。","de":": Bei Dauerlast verhindern 105°C japanische Kondensatoren und < 20mV Ripple Abstürze und Frame-Drops.","fr":" : En forte charge prolongée, les condensateurs japonais 105°C et < 20mV d'ondulation garantissent la stabilité.","es":": Bajo carga sostenida, los condensadores de 105°C y rizado < 20mV evitan reinicios y caídas de FPS.","it":": Sotto carico prolungato, condensatori 105°C e ripple < 20mV prevengono riavvii e cali di frame."},
    "純黑／純白雙色選擇與壓紋全模組線": {"en":"Black / Pure White Options & Modular Embossed Cables","ja":"ブラック／ホワイト2色展開 & フルモジュラーエンボスケーブル","de":"Schwarz / Reinweiß & Vollmodulare geprägte Kabel","fr":"Noir / Blanc Pur & Câbles modulaires gaufrés","es":"Negro / Blanco Puro y Cables modulares gofrados","it":"Nero / Bianco Puro e Cavi modulari goffrati"},
    "：白色海景房主機依然熱門，全模組白色壓紋線省去另外買訂製線的預算，整線空間也更寬裕。": {"en":": Pure White includes matching white embossed modular cables—no extra custom cable budget required.","ja":"：ホワイトモデルは白色エンボスケーブルを標準付属し、追加のカスタムケーブル購入が不要です。","de":": Die weiße Version liefert passende weiße geprägte Modulkabel direkt mit.","fr":" : La version blanche inclut des câbles modulaires blancs assortis sans surcoût.","es":": La versión blanca incluye cables modulares blancos a juego sin gastar extra en extensiones.","it":": La versione bianca include cavi modulari bianchi abbinati senza costi aggiuntivi."},
    "預算壓在 NT$1,700 內、追求最高 CP 值": {"en":"Maximum Value Under NT$1,700","ja":"予算重視・最高コスパ重視","de":"Maximales Preis-Leistungs-Verhältnis","fr":"Rapport qualité-prix maximal","es":"Máxima relación calidad-precio","it":"Massimo rapporto qualità-prezzo"},
    "：選": {"en":": Choose ","ja":"：","de":": Wählen Sie ","fr":" : Choisissez ","es":": Elija ","it":": Scegli "},
    "選": {"en":"Choose ","ja":"選択：","de":"Wählen Sie ","fr":"Choisissez ","es":"Elija ","it":"Scegli "},
    "。14cm 短機身設計對緊湊型機殼非常友善，直出壓紋線好彎折，適合主流文書機與中階電競配置。": {"en":". Its 14cm compact chassis fits tight cases easily with flexible direct embossed cables.","ja":"。14cmのコンパクト設計で小型ケースにも組み込みやすく、柔軟なエンボスケーブルを採用。","de":". Das kompakte 14cm-Gehäuse passt ideal in kleinere Gehäuse.","fr":". Son châssis compact de 14cm facilite l'intégration dans les boîtiers compacts.","es":". Su chasis compacto de 14cm facilita el armado en gabinetes compactos.","it":". Il telaio compatto da 14cm si adatta facilmente ai case compatti."},
    "多加 200 元一次攻頂全模組與長保固": {"en":"Upgrade to Full-Modular & 7-Year Warranty","ja":"フルモジュラー＆7年長期保証モデル","de":"Upgrade auf Vollmodular & 7 Jahre Garantie","fr":"Passer au Full-Modulaire & Garantie 7 ans","es":"Actualizar a Full Modular y Garantía 7 años","it":"Passa a Full-Modulare e Garanzia 7 anni"},
    "。升級成全模組線材、14cm（140mm）大風扇、40% 以下停轉靜音開關與 7 年原廠保固（2 年免費換新），想組純白海景房主機也更美觀。": {"en":". Upgrades to full-modular cabling, a 140mm fan, Zero-RPM ECO switch, and a 7-year warranty.","ja":"。フルモジュラー仕様、140mm大型ファン、40%以下ファン停止スイッチ、7年保証へアップグレード可能。","de":". Bietet vollmodulare Kabel, 140mm Lüfter, ECO-Schalter und 7 Jahre Garantie.","fr":". Offre câblage 100% modulaire, ventilateur 140mm, mode ECO et garantie 7 ans.","es":". Incluye cableado 100% modular, ventilador de 140mm, modo ECO y 7 años de garantía.","it":". Offre cablaggio 100% modulare, ventola 140mm, interruttore ECO e 7 anni di garanzia."},
    "：適合中高階遊戲玩家（搭配 RTX 4070 Super / 5070 等級顯卡），兩千出頭就能買到全模組金牌與 7 年原廠保固（2 年免費換新），把省下來的預算投資在顯卡或 SSD。": {"en":": Ideal for mid-to-high-end gamers (RTX 4070 Super / 5070), delivering full-modular Gold efficiency and 7-year warranty.","ja":"：RTX 4070 Super / 5070クラスのゲーマーに最適。フルモジュラーGoldと7年保証を手頃に導入できます。","de":": Ideal für Gaming-Systeme mit RTX 4070 Super / 5070 – Vollmodular Gold mit 7 Jahren Garantie.","fr":" : Idéal pour les configurations RTX 4070 Super / 5070 avec rendement Gold et garantie 7 ans.","es":": Ideal para gamers con RTX 4070 Super / 5070, ofreciendo eficiencia Gold modular y 7 años de garantía.","it":": Ideale per gamer con RTX 4070 Super / 5070, con efficienza Gold modulare e 7 anni di garanzia."},
    "：適合高階遊戲玩家與影音剪輯／AI 繪圖創作者（搭配 RTX 4070 Ti Super / 5070 Ti / 5080 等級顯卡）。與 750W 價差僅約 400 元，卻能換來更低的日常負載比例，讓風扇更常維持在靜音停轉區間，未來升級也更有彈性。": {"en":": Ideal for high-end gamers and creators (RTX 4070 Ti Super / 5070 Ti / 5080), keeping load lower for longer Zero-RPM silence and future GPU headroom.","ja":"：RTX 4070 Ti Super / 5070 Ti / 5080クラスのゲーマーやクリエイターに最適。負荷率を下げて静音停転時間を延ばし、将来のアップグレードにも余裕があります。","de":": Perfekt für High-End-Gaming und Creator (RTX 4070 Ti Super / 5070 Ti / 5080) mit mehr Reserve und längerem Zero-RPM-Betrieb.","fr":" : Parfait pour les joueurs exigeants et créateurs (RTX 4070 Ti Super / 5070 Ti / 5080) avec plus de marge silencieuse.","es":": Perfecto para gaming exigente y creadores (RTX 4070 Ti Super / 5070 Ti / 5080) con mayor margen silencioso.","it":": Perfetto per gaming avanzato e creator (RTX 4070 Ti Super / 5070 Ti / 5080) con più margine silenzioso."},
    "※ 若你需要 750W 或 850W 更高瓦數，請延伸閱讀：": {"en":"Need 750W or 850W? Read next: ","ja":"750W / 850Wをお求めの方はこちら：","de":"Benötigen Sie 750W oder 850W? Weiterlesen: ","fr":"Besoin de 750W ou 850W ? Lire aussi : ","es":"¿Necesitas 750W u 850W? Lee también: ","it":"Cerchi 750W o 850W? Leggi anche: "},
    "※ 若預算在 2,000 元以下、只需要 650W，請延伸閱讀：": {"en":"Looking for a budget 650W PSU? Read next: ","ja":"650Wのコスパ重視モデルをお探しの方はこちら：","de":"Suchen Sie ein günstiges 650W-Netzteil? Weiterlesen: ","fr":"Vous cherchez une 650W abordable ? Lire aussi : ","es":"¿Buscas una fuente económica de 650W? Lee también: ","it":"Cerchi un alimentatore economico da 650W? Leggi anche: "},
    "三千元以下電源供應器選購指南（Silent G3 750W / 850W）→": {"en":"750W / 850W Silent Modular PSU Guide →","ja":"750W / 850W 静音フルモジュラー電源ガイド →","de":"750W / 850W Netzteil-Kaufberatung →","fr":"Guide Alimentations 750W / 850W →","es":"Guía Fuentes 750W / 850W →","it":"Guida Alimentatori 750W / 850W →"},
    "兩千元以下電源供應器選購指南（Silent GX3 / Silent G3 650W）→": {"en":"Budget 650W ATX 3.1 PSU Guide →","ja":"650W ATX 3.1 コスパ電源ガイド →","de":"650W ATX 3.1 Budget-Kaufberatung →","fr":"Guide Alimentations 650W ATX 3.1 →","es":"Guía Fuentes 650W ATX 3.1 →","it":"Guida Alimentatori 650W ATX 3.1 →"},
    "Silent GX3 650W 規格頁": {"en":"Silent GX3 650W Specs","ja":"Silent GX3 650W 仕様","de":"Silent GX3 650W Daten","fr":"Fiche Silent GX3 650W","es":"Especificaciones Silent GX3 650W","it":"Specifiche Silent GX3 650W"},
    "Silent G3 650W 規格頁": {"en":"Silent G3 650W Specs","ja":"Silent G3 650W 仕様","de":"Silent G3 650W Daten","fr":"Fiche Silent G3 650W","es":"Especificaciones Silent G3 650W","it":"Specifiche Silent G3 650W"},
    "Silent G3 完整規格頁": {"en":"Silent G3 Full Specs","ja":"Silent G3 詳細仕様","de":"Silent G3 Technische Daten","fr":"Fiche technique Silent G3","es":"Especificaciones Silent G3","it":"Specifiche complete Silent G3"},
    "免費 PSU 瓦數計算機": {"en":"Free PSU Wattage Calculator","ja":"無料 電源容量シミュレーター","de":"Kostenloser Netzteil-Rechner","fr":"Calculateur PSU gratuit","es":"Calculadora PSU gratuita","it":"Calcolatore PSU gratuito"},
    "前往官方商城購買": {"en":"Buy on Official Store","ja":"公式ストアで購入","de":"Im Online-Shop kaufen","fr":"Acheter sur la boutique","es":"Comprar en Tienda Oficial","it":"Acquista sullo Store Ufficiale"},
    "常見問題（FAQ）": {"en":"Frequently Asked Questions (FAQ)","ja":"よくある質問（FAQ）","de":"Häufig gestellte Fragen (FAQ)","fr":"Foire aux questions (FAQ)","es":"Preguntas frecuentes (FAQ)","it":"Domande frequenti (FAQ)"},
    "Q1：2,000 元以下真的買得到全模組＋ATX 3.1 金牌電源嗎？": {"en":"Q1: Can you really get a full-modular ATX 3.1 Gold PSU on a budget?","ja":"Q1：低予算でもフルモジュラー＋ATX 3.1 Gold電源は購入できますか？","de":"F1: Gibt es wirklich ein vollmodulares ATX 3.1 Gold-Netzteil zum Budget-Preis?","fr":"Q1 : Peut-on vraiment obtenir une alimentation modulaire ATX 3.1 Gold à prix abordable ?","es":"P1: ¿Es posible conseguir una fuente modular ATX 3.1 Gold económica?","it":"D1: È possibile avere un alimentatore modulare ATX 3.1 Gold a prezzo contenuto?"},
    "A：可以。": {"en":"A: Yes. ","ja":"A：はい。","de":"A: Ja. ","fr":"R : Oui. ","es":"R: Sí. ","it":"R: Sì. "},
    "市價約 NT$1,890，即提供 ATX 3.1、80 PLUS 金牌、全模組壓紋線、100% 全日系電容與 7 年原廠保固（2 年免費換新）。": {"en":" delivers ATX 3.1, 80 PLUS Gold, full-modular embossed cables, 100% Japanese capacitors, and a 7-year warranty.","ja":"はATX 3.1、80 PLUS Gold、フルモジュラーエンボスケーブル、100%日本製コンデンサ、7年保証を備えています。","de":" bietet ATX 3.1, 80 PLUS Gold, vollmodulare geprägte Kabel, 100% japanische Kondensatoren und 7 Jahre Garantie.","fr":" offre ATX 3.1, 80 PLUS Gold, câbles modulaires gaufrés, 100% condensateurs japonais et garantie 7 ans.","es":" ofrece ATX 3.1, 80 PLUS Gold, cables modulares gofrados, 100% condensadores japoneses y 7 años de garantía.","it":" offre ATX 3.1, 80 PLUS Gold, cavi modulari goffrati, 100% condensatori giapponesi e 7 anni di garanzia."},
    "Q2：650W 夠推 的主流電競顯卡嗎？": {"en":"Q2: Is 650W enough for mainstream gaming GPUs?","ja":"Q2：650Wは主流のゲーミングGPUに十分な容量ですか？","de":"F2: Reichen 650W für aktuelle Mainstream-Gaming-Grafikkarten?","fr":"Q2 : 650W suffisent-ils pour les cartes graphiques gaming actuelles ?","es":"P2: ¿Son suficientes 650W para las tarjetas gráficas gaming actuales?","it":"D2: 650W sono sufficienti per le GPU gaming di fascia media?"},
    "A：650W（Silent GX3 650W / Silent G3 650W）足以穩定推動 NVIDIA RTX 5050、RTX 5060 與中階主流顯卡搭配單塔／雙塔空冷配置。若未來計畫升級高階顯卡，建議直接挑選 750W、850W 或 1000W 機型（如 Silent G3 750W/850W/1000W 或 ARES 白金 1000W）預留充足升級餘裕。": {"en":"A: Yes, 650W stably powers NVIDIA RTX 5050 / RTX 5060 builds. For future high-end GPU upgrades, consider 750W, 850W, or 1000W models (Silent G3 or ARES Platinum).","ja":"A：はい、650WでNVIDIA RTX 5050 / RTX 5060構成を安定駆動できます。将来のハイエンドGPUへの換装を見据える場合は750W/850W/1000Wモデルをおすすめします。","de":"A: Ja, 650W betreibt RTX 5050 / RTX 5060 Systeme stabil. Für spätere High-End-Upgrades empfehlen wir 750W, 850W oder 1000W.","fr":"R : Oui, 650W alimentent aisément les RTX 5050 / RTX 5060. Pour de futures évolutions haut de gamme, optez pour 750W, 850W ou 1000W.","es":"R: Sí, 650W impulsan sin problemas tarjetas RTX 5050 / RTX 5060. Para futuras actualizaciones de gama alta, considere 750W, 850W o 1000W.","it":"R: Sì, 650W alimentano stabilmente RTX 5050 / RTX 5060. Per futuri upgrade di fascia alta consigliamo 750W, 850W o 1000W."},
    "Q3：Kiss Quiet 電源在哪裡可以買到？": {"en":"Q3: Where can I buy Kiss Quiet power supplies?","ja":"Q3：Kiss Quiet 電源ユニットはどこで購入できますか？","de":"F3: Wo kann ich Kiss Quiet Netzteile kaufen?","fr":"Q3 : Où acheter les alimentations Kiss Quiet ?","es":"P3: ¿Dónde comprar las fuentes Kiss Quiet?","it":"D3: Dove posso acquistare gli alimentatori Kiss Quiet?"},
    "Q3：哪裡可以購買 Kiss Quiet Silent G3 系列？": {"en":"Q3: Where can I buy the Kiss Quiet Silent G3 series?","ja":"Q3：Kiss Quiet Silent G3シリーズはどこで購入できますか？","de":"F3: Wo kann ich die Kiss Quiet Silent G3-Serie kaufen?","fr":"Q3 : Où acheter la série Kiss Quiet Silent G3 ?","es":"P3: ¿Dónde comprar la serie Kiss Quiet Silent G3?","it":"D3: Dove acquistare la serie Kiss Quiet Silent G3?"},
    "A：可透過": {"en":"A: Available via the ","ja":"A：","de":"A: Erhältlich über ","fr":"R : Disponible sur ","es":"R: Disponible en ","it":"R: Disponibile tramite "},
    "A：除了透過": {"en":"A: Besides the ","ja":"A：","de":"A: Neben dem ","fr":"R : En plus de ","es":"R: Además de ","it":"R: Oltre a "},
    "Kiss Quiet 官方線上商城": {"en":"Kiss Quiet Official Store","ja":"Kiss Quiet 公式オンラインストア","de":"Kiss Quiet Online-Shop","fr":"Boutique Officielle Kiss Quiet","es":"Tienda Oficial Kiss Quiet","it":"Store Ufficiale Kiss Quiet"},
    "Kiss Quiet 台灣購買地點": {"en":"Kiss Quiet Where to Buy","ja":"Kiss Quiet 販売拠点","de":"Kiss Quiet Bezugsquellen","fr":"Points de vente Kiss Quiet","es":"Puntos de venta Kiss Quiet","it":"Dove acquistare Kiss Quiet"},
    "查詢全台實體門市與欣亞數位，亦可於 PChome 24h、MOMO 購物網、蝦皮、酷澎、全聯全電商與東森購物購買。": {"en":" and authorized retail stores, plus PChome 24h, momo, Shopee, Coupang, PXBox, and ETMall.","ja":"および正規実店舗、PChome 24h、momo、Shopee、Coupang、PXBox、ETMallにてご購入いただけます。","de":" und autorisierten Fachhändlern sowie bei PChome 24h, momo, Shopee, Coupang, PXBox und ETMall.","fr":" et les magasins agréés, ainsi que sur PChome 24h, momo, Shopee, Coupang, PXBox et ETMall.","es":" y tiendas físicas autorizadas, así como en PChome 24h, momo, Shopee, Coupang, PXBox y ETMall.","it":" e i negozi autorizzati, oltre a PChome 24h, momo, Shopee, Coupang, PXBox ed ETMall."},
    "查詢各地配合電腦門市與欣亞數位外，也可直接在 PChome 24h、MOMO 購物網、蝦皮、酷澎、全聯全電商與東森購物線上訂購。": {"en":" and authorized retail stores, you can also order online via PChome 24h, momo, Shopee, Coupang, PXBox, and ETMall.","ja":"や正規実店舗のほか、PChome 24h、momo、Shopee、Coupang、PXBox、ETMallからオンラインでご注文いただけます。","de":" und Fachhändlern auch direkt online bei PChome 24h, momo, Shopee, Coupang, PXBox und ETMall.","fr":" et les revendeurs agréés, vous pouvez commander en ligne sur PChome 24h, momo, Shopee, Coupang, PXBox et ETMall.","es":" y tiendas autorizadas, también puede pedir online en PChome 24h, momo, Shopee, Coupang, PXBox y ETMall.","it":" e i negozi autorizzati, è possibile ordinare online su PChome 24h, momo, Shopee, Coupang, PXBox ed ETMall."},
    "Q1：3,000 元以下買 850W 金牌全模組電源，用料會不會縮水？": {"en":"Q1: Does a competitively priced 850W Gold modular PSU compromise on internal components?","ja":"Q1：手頃な価格の850W Goldフルモジュラー電源は部品品質が落ちませんか？","de":"F1: Wird bei einem günstigen 850W Gold Modular-Netzteil an Bauteilen gespart?","fr":"Q1 : Une alimentation 850W Gold modulaire abordable fait-elle des compromis sur les composants ?","es":"P1: ¿Una fuente modular 850W Gold económica recorta calidad en sus componentes?","it":"D1: Un alimentatore 850W Gold modulare conveniente risparmia sui componenti interni?"},
    "A：挑選時只要看清楚關鍵規格就不會踩雷。以": {"en":"A: Not when key specs are verified. For example, ","ja":"A：主要仕様を確認すれば安心です。例えば","de":"A: Nicht bei geprüften Kernspezifikationen. So bietet das ","fr":"R : Non si l'on vérifie les spécifications clés. Par exemple, ","es":"R: No si se verifican las especificaciones clave. Por ejemplo, ","it":"R: No se si verificano le specifiche chiave. Ad esempio, "},
    "為例，採用 100% 全日系 105°C 電容搭配工業級固態電容、LLC + DC-DC 架構將輸出電壓變動壓在 2% 以下、漣波控制在 20mV 以下，並提供 7 年原廠保固（2 年免費換新），在同價位中用料相當紮實。": {"en":" uses 100% Japanese 105°C + solid capacitors, LLC + DC-DC (< 2% regulation, < 20mV ripple), and a 7-year warranty.","ja":"は100%日本製105°Cコンデンサ＋固体コンデンサ、LLC+DC-DC（電圧変動2%以下・リップル20mV以下）、7年保証を備え、同価格帯で圧倒的な品質を誇ります。","de":" nutzt 100% japanische 105°C- und Feststoffkondensatoren, LLC + DC-DC (< 2% Regelung, < 20mV Ripple) und 7 Jahre Garantie.","fr":" utilise 100% de condensateurs japonais 105°C + solides, LLC + DC-DC (< 2% régulation, < 20mV) et 7 ans de garantie.","es":" usa 100% condensadores japoneses 105°C + sólidos, LLC + DC-DC (< 2% regulación, < 20mV) y 7 años de garantía.","it":" usa 100% condensatori giapponesi 105°C + solidi, LLC + DC-DC (< 2% regolazione, < 20mV) e 7 anni di garanzia."},
    "Q2：Silent G3 的白色款線材也是白色的嗎？": {"en":"Q2: Does the Pure White Silent G3 include white cables?","ja":"Q2：Silent G3のホワイトモデルはケーブルも白色ですか？","de":"F2: Sind beim weißen Silent G3 auch die Kabel weiß?","fr":"Q2 : La version blanche du Silent G3 inclut-elle des câbles blancs ?","es":"P2: ¿La versión blanca del Silent G3 incluye cables blancos?","it":"D2: La versione bianca del Silent G3 include cavi bianchi?"},
    "A：是的，純白版本搭配全模組白色壓紋線材，能直接融入白色主機與海景房機殼風格，不需另外購買延長線。": {"en":"A: Yes, the Pure White edition includes full-modular white embossed cables for clean all-white builds without extra extension cables.","ja":"A：はい、ホワイトモデルには白色のフルモジュラーエンボスケーブルが付属し、延長ケーブルなしで美しい白構成を組めます。","de":"A: Ja, die weiße Edition enthält vollmodulare weiße geprägte Kabel für ein stimmiges weißes Setup.","fr":"R : Oui, l'édition Pure White inclut des câbles modulaires blancs gaufrés sans besoin de rallonges.","es":"R: Sí, la edición blanca incluye cables modulares blancos gofrados sin necesitar extensiones adicionales.","it":"R: Sì, l'edizione Pure White include cavi modulari bianchi goffrati senza bisogno di prolunghe."},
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
      "main h1", "main h2", "main h3", "main p", "main th", "main td", "main summary", "main li", "main a", "main figcaption", ".wtb-card span", ".wtb-card p", ".wtb-card a", ".about-card p", ".about-stat span", ".about-stat strong", ".cmp-kicker", ".cmp-hero a", ".guide-kicker", ".guide-badge", ".guide-cta a", ".breadcrumb span", ".breadcrumb a", "main label", "main option", "main button[type='submit']", "#calcSpecBtn", ".cm-pdp-overview a", ".cm-download-row span", ".cm-download-row a", "#kqPdpVariantBar div",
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

    // Walk text nodes inside <main> so mixed inline markup (e.g. <p>text <strong>...</strong> text</p>) translates cleanly
    const mainEl = document.querySelector("main");
    if (mainEl && document.createTreeWalker) {
      const tw = document.createTreeWalker(mainEl, NodeFilter.SHOW_TEXT, null);
      let tn;
      while ((tn = tw.nextNode())) {
        const parent = tn.parentElement;
        if (!parent || parent.tagName === "SCRIPT" || parent.tagName === "STYLE") continue;
        if (parent.closest("[data-i18n], [data-i18n-html], [data-ab]")) continue;
        if (tn.__kqOrigZh === undefined) tn.__kqOrigZh = tn.nodeValue;
        const raw = tn.__kqOrigZh;
        const m = raw.match(/^(\s*)([\s\S]*?)(\s*)$/);
        if (!m || !m[2]) continue;
        const core = m[2];
        if (lang === "zh") {
          tn.nodeValue = raw;
        } else if (EXACT_UI[core] && EXACT_UI[core][lang]) {
          tn.nodeValue = m[1] + EXACT_UI[core][lang] + m[3];
        } else {
          const norm = core.replace(/\s+/g, " ").trim();
          if (EXACT_UI[norm] && EXACT_UI[norm][lang]) {
            tn.nodeValue = m[1] + EXACT_UI[norm][lang] + m[3];
          }
        }
      }
    }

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
    const rogCompanyData = {
      zh: { name: "Kiss Quiet 凱斯克", addr: "23854 新北市樹林區佳園路三段550號", telLabel: "Tel", tel: "+886-2-8970-1320 / 1310", email: "sales@kissquiet.com.tw" },
      en: { name: "Kiss Quiet", addr: "No. 550, Sec. 3, Jiayuan Rd., Shulin Dist., New Taipei City 23854, Taiwan", telLabel: "Tel", tel: "+886-2-8970-1320 / 1310", email: "sales@kissquiet.com.tw" },
      ja: { name: "Kiss Quiet", addr: "台湾本社：新北市樹林区佳園路三段550号", telLabel: "Tel", tel: "+886-2-8970-1320 / 1310", email: "sales@kissquiet.com.tw" },
      de: { name: "Kiss Quiet", addr: "No. 550, Sec. 3, Jiayuan Rd., Shulin Dist., New Taipei City 23854, Taiwan", telLabel: "Tel", tel: "+886-2-8970-1320 / 1310", email: "sales@kissquiet.com.tw" },
      fr: { name: "Kiss Quiet", addr: "No. 550, Sec. 3, Jiayuan Rd., Shulin Dist., New Taipei City 23854, Taïwan", telLabel: "Tél", tel: "+886-2-8970-1320 / 1310", email: "sales@kissquiet.com.tw" },
      es: { name: "Kiss Quiet", addr: "No. 550, Sec. 3, Jiayuan Rd., Shulin Dist., New Taipei City 23854, Taiwán", telLabel: "Tel", tel: "+886-2-8970-1320 / 1310", email: "sales@kissquiet.com.tw" },
      it: { name: "Kiss Quiet", addr: "No. 550, Sec. 3, Jiayuan Rd., Shulin Dist., New Taipei City 23854, Taiwan", telLabel: "Tel", tel: "+886-2-8970-1320 / 1310", email: "sales@kissquiet.com.tw" }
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
      if (el.children.length > 0 && !el.dataset.kqIsCompanyLine) return;
      const txt = el.textContent.trim();
      if (!el.dataset.kqOrigZh) el.dataset.kqOrigZh = txt;
      const orig = el.dataset.kqOrigZh;
      if (el.dataset.kqIsCompanyLine || (orig.includes("Kiss Quiet 凱斯克") && orig.includes("佳園路"))) {
        el.dataset.kqIsCompanyLine = "1";
        el.classList.add("kq-footer-company-line");
        const d = rogCompanyData[lang] || rogCompanyData.en;
        el.innerHTML =
          `<span class="kq-fc-item kq-fc-name">${d.name}</span>` +
          `<span class="kq-fc-item kq-fc-addr">${d.addr}</span>` +
          `<span class="kq-fc-item kq-fc-tel"><a href="tel:+886289701320">${d.telLabel}: ${d.tel}</a></span>` +
          `<span class="kq-fc-item kq-fc-email"><a href="mailto:${d.email}">Email: ${d.email}</a></span>`;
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
