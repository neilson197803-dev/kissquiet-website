/* Kiss Quiet Contact, Warranty, Registration, RMA & Global Sales — 7-Language i18n (zh / en / ja / de / fr / es / it) */
(function () {
  const TEXT = {
    pageTitle: {
      zh: "聯絡我們 Contact Us | Kiss Quiet 凱斯克",
      en: "Contact Us & Warranty Support | Kiss Quiet",
      ja: "お問い合わせ・保証・RMAサポート | Kiss Quiet",
      de: "Kontakt, Garantie & RMA-Support | Kiss Quiet",
      fr: "Contact, Garantie & Support RMA | Kiss Quiet",
      es: "Contacto, Garantía y Soporte RMA | Kiss Quiet",
      it: "Contatti, Garanzia e Supporto RMA | Kiss Quiet"
    },
    heroTitle: {
      zh: "聯絡我們 Contact Us",
      en: "Contact Us & Support",
      ja: "お問い合わせ・サポート",
      de: "Kontakt & Support",
      fr: "Contact & Support",
      es: "Contacto y Soporte",
      it: "Contatti e Supporto"
    },
    tabContact: {
      zh: "① 聯絡我們與總部資訊",
      en: "① Contact Us & Headquarters",
      ja: "① お問い合わせ・本社情報",
      de: "① Kontakt & Hauptsitz",
      fr: "① Contact & Siège",
      es: "① Contacto y Sede",
      it: "① Contatti e Sede"
    },
    tabRegister: {
      zh: "② 產品保固註冊",
      en: "② Product Registration",
      ja: "② 製品保証登録",
      de: "② Produktregistrierung",
      fr: "② Enregistrement Garantie",
      es: "② Registro de Garantía",
      it: "② Registrazione Garanzia"
    },
    tabRma: {
      zh: "③ 線上 RMA 報修申請",
      en: "③ Online RMA Request",
      ja: "③ オンラインRMA修理申請",
      de: "③ Online-RMA-Antrag",
      fr: "③ Demande RMA en ligne",
      es: "③ Solicitud RMA",
      it: "③ Richiesta RMA Online"
    },
    tabWarranty: {
      zh: "④ 原廠保固政策一覽",
      en: "④ Official Warranty Policy",
      ja: "④ メーカー保証規定一覧",
      de: "④ Garantiebedingungen",
      fr: "④ Politique de Garantie",
      es: "④ Política de Garantía",
      it: "④ Politica di Garanzia"
    },
    tabBuy: {
      zh: "⑤ 全球銷售據點",
      en: "⑤ Global Sales Network",
      ja: "⑤ グローバル販売拠点",
      de: "⑤ Globales Vertriebsnetz",
      fr: "⑤ Réseau Mondial",
      es: "⑤ Red Global de Ventas",
      it: "⑤ Rete Vendita Globale"
    },
    // Tab 4: Warranty
    warTitle: {
      zh: "各產品系列原廠保固政策一覽",
      en: "Official Product Warranty Policy",
      ja: "製品シリーズ別 メーカー保証規定一覧",
      de: "Offizielle Garantiebedingungen",
      fr: "Politique de garantie officielle",
      es: "Política Oficial de Garantía",
      it: "Politica di Garanzia Ufficiale"
    },
    warSub: {
      zh: "凡於台灣授權經銷通路購買之 Kiss Quiet 正品，註冊序號後即啟用對應年限保固保障。",
      en: "Genuine Kiss Quiet products purchased through authorized dealers are covered by the corresponding factory warranty upon serial number registration.",
      ja: "正規販売代理店にてご購入いただいたKiss Quiet製品は、シリアル番号（S/N）をご登録いただくことで各シリーズのメーカー保証が適用されます。",
      de: "Originalprodukte von Kiss Quiet aus dem autorisierten Fachhandel erhalten nach Seriennummern-Registrierung die entsprechende Herstellergarantie.",
      fr: "Les produits authentiques Kiss Quiet achetés auprès de revendeurs agréés bénéficient de la garantie fabricant correspondante dès l'enregistrement du numéro de série.",
      es: "Los productos originales Kiss Quiet adquiridos en distribuidores autorizados cuentan con garantía oficial de fábrica al registrar su número de serie.",
      it: "I prodotti originali Kiss Quiet acquistati presso rivenditori autorizzati sono coperti dalla relativa garanzia ufficiale previa registrazione del numero di serie."
    },
    warCard1Yr: { zh: "7 年 / 10 年保固", en: "7-Yr / 10-Yr Warranty", ja: "7年 / 10年保証", de: "7 / 10 Jahre Garantie", fr: "Garantie 7 / 10 Ans", es: "Garantía 7 / 10 Años", it: "Garanzia 7 / 10 Anni" },
    warCard1Title: { zh: "SILENT G3 金牌 全模組系列", en: "SILENT G3 Gold Full-Modular Series", ja: "SILENT G3 Gold フルモジュラーシリーズ", de: "SILENT G3 Gold Vollmodular-Serie", fr: "Série SILENT G3 Gold 100% Modulaire", es: "Serie SILENT G3 Gold Full-Modular", it: "Serie SILENT G3 Gold Full-Modular" },
    warCard1Desc: {
      zh: "650W–850W 享 7 年保固 · 1000W 升級 10 年保固 · 全系列前 2 年非人為故障免費換新。",
      en: "7-year warranty for 650W–850W · 10-year warranty for 1000W · 2-year free replacement for non-human defects.",
      ja: "650W–850Wは7年保証・1000Wは10年保証。全モデル初期2年間は非人為的故障の無料新品交換に対応。",
      de: "7 Jahre Garantie (650W–850W) · 10 Jahre (1000W) · 2 Jahre kostenloser Vorabaustausch bei Herstellerdefekten.",
      fr: "Garantie 7 ans (650W–850W) · 10 ans (1000W) · Échange à neuf gratuit pendant 2 ans hors dommages physiques.",
      es: "7 años de garantía (650W–850W) · 10 años (1000W) · Reemplazo gratuito los primeros 2 años por fallos de fábrica.",
      it: "Garanzia 7 anni (650W–850W) · 10 anni (1000W) · Sostituzione gratuita per i primi 2 anni per difetti di fabbrica."
    },
    warCard2Yr: { zh: "10 年旗艦保固", en: "10-Yr Flagship Warranty", ja: "10年フラッグシップ保証", de: "10 Jahre Flaggschiff-Garantie", fr: "Garantie Flagship 10 Ans", es: "Garantía Flagship 10 Años", it: "Garanzia Flagship 10 Anni" },
    warCard2Title: { zh: "AIBARZA 1616W / ARES 白金牌", en: "AIBARZA 1616W / ARES Platinum", ja: "AIBARZA 1616W / ARES Platinum", de: "AIBARZA 1616W / ARES Platinum", fr: "AIBARZA 1616W / ARES Platinum", es: "AIBARZA 1616W / ARES Platinum", it: "AIBARZA 1616W / ARES Platinum" },
    warCard2Desc: {
      zh: "AIBARZA 雙鈦金 1616W 與 ARES 白金牌 1000W–1300W 皆享 10 年原廠旗艦保固與優先 RMA 服務。",
      en: "AIBARZA Dual-Titanium 1616W and ARES Platinum 1000W–1300W both include 10-year flagship warranty and priority RMA.",
      ja: "AIBARZA デュアルチタン1616WおよびARESプラチナ1000W–1300Wは10年長期保証と優先RMAサポート対象。",
      de: "AIBARZA Dual-Titanium 1616W und ARES Platinum 1000W–1300W bieten 10 Jahre Flaggschiff-Garantie und Prioritäts-RMA.",
      fr: "AIBARZA Dual-Titanium 1616W et ARES Platinum 1000W–1300W bénéficient d'une garantie de 10 ans et d'un RMA prioritaire.",
      es: "AIBARZA Dual-Titanium 1616W y ARES Platinum 1000W–1300W incluyen 10 años de garantía insignia y RMA prioritario.",
      it: "AIBARZA Dual-Titanium 1616W e ARES Platinum 1000W–1300W includono 10 anni di garanzia flagship e RMA prioritario."
    },
    warCard3Yr: { zh: "5 年保固（前 1 年換新）", en: "5-Yr Warranty (1-Yr Swap)", ja: "5年保証（初年度交換）", de: "5 Jahre (1 J. Austausch)", fr: "Garantie 5 Ans (Échange 1 An)", es: "5 Años (1 Año Reemplazo)", it: "5 Anni (1 Anno Sostituzione)" },
    warCard3Title: { zh: "SILENT GX3 金牌 / MEGA-B II 銅牌", en: "SILENT GX3 Gold / MEGA-B II Bronze", ja: "SILENT GX3 Gold / MEGA-B II Bronze", de: "SILENT GX3 Gold / MEGA-B II Bronze", fr: "SILENT GX3 Gold / MEGA-B II Bronze", es: "SILENT GX3 Gold / MEGA-B II Bronze", it: "SILENT GX3 Gold / MEGA-B II Bronze" },
    warCard3Desc: {
      zh: "SILENT GX3 雙金牌（650W–850W）與 MEGA-B II 銅牌（550W–750W）享 5 年原廠保固，前 1 年非人為故障免費換新。",
      en: "SILENT GX3 Dual-Gold (650W–850W) and MEGA-B II Bronze (550W–750W) include 5-year warranty with 1-year free replacement.",
      ja: "SILENT GX3（650W–850W）およびMEGA-B II（550W–750W）は5年メーカー保証（初年度非人為故障の新品交換対応）。",
      de: "SILENT GX3 Dual-Gold (650W–850W) und MEGA-B II Bronze (550W–750W) bieten 5 Jahre Garantie inkl. 1 Jahr Austausch.",
      fr: "SILENT GX3 Dual-Gold (650W–850W) et MEGA-B II Bronze (550W–750W) incluent 5 ans de garantie dont 1 an d'échange.",
      es: "SILENT GX3 Dual-Gold (650W–850W) y MEGA-B II Bronze (550W–750W) cuentan con 5 años de garantía (1 año reemplazo).",
      it: "SILENT GX3 Dual-Gold (650W–850W) e MEGA-B II Bronze (550W–750W) offrono 5 anni di garanzia (1 anno sostituzione)."
    },
    warCard4Yr: { zh: "3 年保固（前 1 年換新）", en: "3-Yr Warranty (1-Yr Swap)", ja: "3年保証（初年度交換）", de: "3 Jahre (1 J. Austausch)", fr: "Garantie 3 Ans (Échange 1 An)", es: "3 Años (1 Año Reemplazo)", it: "3 Anni (1 Anno Sostituzione)" },
    warCard4Title: { zh: "ELITE II 500W / 600W 電源系列", en: "ELITE II 500W / 600W PSU Series", ja: "ELITE II 500W / 600W 電源シリーズ", de: "ELITE II 500W / 600W Netzteil-Serie", fr: "Série Alimentations ELITE II 500W / 600W", es: "Serie Fuentes ELITE II 500W / 600W", it: "Serie Alimentatori ELITE II 500W / 600W" },
    warCard4Desc: {
      zh: "ELITE II 全系列享 3 年原廠保固，前 1 年非人為故障免費換新服務。",
      en: "ELITE II series includes a 3-year factory warranty with 1-year free replacement for non-human defects.",
      ja: "ELITE II 全シリーズは3年メーカー保証（初年度非人為故障の無料新品交換）に対応。",
      de: "Die ELITE II-Serie bietet 3 Jahre Herstellergarantie mit 1 Jahr kostenlosem Austausch bei Defekten.",
      fr: "La série ELITE II bénéficie d'une garantie de 3 ans avec échange à neuf gratuit la première année.",
      es: "La serie ELITE II ofrece 3 años de garantía oficial con reemplazo gratuito durante el primer año.",
      it: "La serie ELITE II include 3 anni di garanzia ufficiale con sostituzione gratuita nel primo anno."
    },
    warCard5Yr: { zh: "1 年 / 2 年保固", en: "1-Yr / 2-Yr Warranty", ja: "1年 / 2年保証", de: "1 / 2 Jahre Garantie", fr: "Garantie 1 / 2 Ans", es: "Garantía 1 / 2 Años", it: "Garanzia 1 / 2 Anni" },
    warCard5Title: { zh: "LED 節能照明全系列", en: "ECO LED Lighting Full Lineup", ja: "ECO LED 照明全シリーズ", de: "ECO LED-Beleuchtung Gesamtsortiment", fr: "Gamme Complète Éclairage LED ECO", es: "Gama Completa Iluminación LED ECO", it: "Gamma Completa Illuminazione LED ECO" },
    warCard5Desc: {
      zh: "依燈具系列享 1 年或 2 年台灣原廠保固（50W 雪之光／18W 三防吸頂燈／6W 聚光 MR16 等享 2 年保固）。",
      en: "1-year or 2-year factory warranty depending on fixture series (50W Snowlight / 18W Tri-Proof / 6W MR16 carry 2 years).",
      ja: "製品により1年または2年のメーカー保証（50Wスノーライト／18W防湿防虫シーリング／6W MR16等は2年保証）。",
      de: "1 oder 2 Jahre Garantie je nach Leuchtenserie (50W Snowlight / 18W Tri-Proof / 6W MR16 mit 2 Jahren).",
      fr: "Garantie 1 ou 2 ans selon les modèles (Snowlight 50W / Plafonnier IP55 18W / MR16 6W garantis 2 ans).",
      es: "1 o 2 años de garantía según serie (Snowlight 50W / Plafón Tri-Proof 18W / MR16 6W con 2 años).",
      it: "Garanzia 1 o 2 anni per serie (Snowlight 50W / Plafoniera IP55 18W / MR16 6W coperti 2 anni)."
    },
    warViewTerms: {
      zh: "點此查看專屬保固條款 ›",
      en: "View Warranty Terms ›",
      ja: "保証規約の詳細を見る ›",
      de: "Garantiebedingungen ansehen ›",
      fr: "Voir les conditions ›",
      es: "Ver términos de garantía ›",
      it: "Vedi termini di garanzia ›"
    },
    warViewLedTerms: {
      zh: "點此查看 1 年 / 2 年對照條款 ›",
      en: "Compare 1-Yr / 2-Yr Terms ›",
      ja: "1年 / 2年保証の対象を見る ›",
      de: "1 / 2-Jahres-Bedingungen ›",
      fr: "Comparer conditions 1 / 2 ans ›",
      es: "Comparar términos 1 / 2 años ›",
      it: "Confronta termini 1 / 2 anni ›"
    },
    warExclTitle: {
      zh: "保固除外條款（非免費保固範圍）",
      en: "Warranty Exclusions (Non-Covered Cases)",
      ja: "保証対象外規定（有償修理となる場合）",
      de: "Garantieausschlüsse (Nicht abgedeckt)",
      fr: "Exclusions de Garantie",
      es: "Exclusiones de Garantía",
      it: "Esclusioni dalla Garanzia"
    },
    warShipTitle: {
      zh: "售後 RMA 運費與退換貨負擔規範",
      en: "RMA Shipping & Replacement Policy",
      ja: "RMA 修理送料・返品交換規定",
      de: "RMA-Versand- & Rückgaberichtlinie",
      fr: "Politique d'Expédition RMA & Retours",
      es: "Política de Envío RMA y Devoluciones",
      it: "Politica Spedizioni RMA e Resi"
    },
    // Tab 2: Register
    step1Title: { zh: "填寫產品型號與 S/N 序號", en: "Enter Model & S/N", ja: "型番とシリアル番号を入力", de: "Modell & S/N eingeben", fr: "Saisir Modèle & N° de série", es: "Ingresar Modelo y S/N", it: "Inserisci Modello e S/N" },
    step1Desc: { zh: "序號標示於電源機身側邊條碼或外盒貼紙上。", en: "Found on the PSU side barcode label or retail box.", ja: "電源本体の側面バーコードまたは外箱ラベルに記載されています。", de: "Auf dem seitlichen Barcode-Etikett oder der Verpackung.", fr: "Indiqué sur l'étiquette latérale du bloc ou la boîte.", es: "Ubicado en la etiqueta lateral de la fuente o en la caja.", it: "Presente sull'etichetta laterale o sulla scatola." },
    step2Title: { zh: "登錄購買日期與通路", en: "Log Purchase Date & Dealer", ja: "購入日と購入店舗を登録", de: "Kaufdatum & Händler angeben", fr: "Date d'achat & Revendeur", es: "Fecha de compra y Tienda", it: "Data acquisto e Rivenditore" },
    step2Desc: { zh: "保留購買發票或電商訂單編號以利日後快速核驗。", en: "Keep your invoice or order number for fast verification.", ja: "照合のため領収書または注文番号を大切に保管してください。", de: "Rechnung oder Bestellnummer für schnelle Prüfung aufbewahren.", fr: "Conservez votre facture ou n° de commande pour vérification.", es: "Conserve su factura o número de pedido para validación.", it: "Conserva la fattura o numero d'ordine per verifica rapida." },
    step3Title: { zh: "立即取得電子保固編號", en: "Get Instant e-Warranty ID", ja: "電子保証番号を即時発行", de: "Sofortige e-Garantie-ID", fr: "Code e-Garantie instantané", es: "Código e-Garantía al instante", it: "Codice e-Garanzia immediato" },
    step3Desc: { zh: "系統即時產生註冊憑證編號，同步建檔保固起算日。", en: "Generates your digital certificate and logs warranty start date.", ja: "システムが即時に登録証番号を発行し、保証起算日を記録します。", de: "Erstellt sofort Ihr digitales Zertifikat samt Garantiestart.", fr: "Génère votre certificat numérique et enregistre la date de début.", es: "Genera su certificado digital y registra la fecha de inicio.", it: "Genera il certificato digitale e registra la data di inizio." },
    // Tab 1: Contact & OEM
    lineBadge: { zh: "掃碼加官方 LINE", en: "Scan for Official LINE", ja: "公式LINEを追加", de: "Offizielles LINE", fr: "LINE Officiel", es: "LINE Oficial", it: "LINE Ufficiale" },
    inqTitle: {
      zh: "線上聯絡・經銷採購・OEM / ODM 詢價",
      en: "Online Contact · Distribution · OEM / ODM Inquiry",
      ja: "お問い合わせ・代理店・OEM / ODM お見積り",
      de: "Kontakt · Großhandel · OEM / ODM Anfrage",
      fr: "Contact · Distribution · Devis OEM / ODM",
      es: "Contacto · Distribución · Cotización OEM / ODM",
      it: "Contatti · Distribuzione · Preventivo OEM / ODM"
    },
    inqSub: {
      zh: "歡迎經銷商採購、企業專案或 <strong>OEM / ODM 客製代工</strong> 詢價，送出後將即時通報 sales@kissquiet.com.tw。",
      en: "For distributor orders, enterprise projects, or <strong>OEM / ODM customization</strong>. Submissions are routed directly to sales@kissquiet.com.tw.",
      ja: "代理店取引、法人プロジェクト、<strong>OEM / ODM カスタム製造</strong>のお見積りを承ります。送信内容は sales@kissquiet.com.tw へ即時通知されます。",
      de: "Für Händlerbestellungen, B2B-Projekte oder <strong>OEM / ODM-Fertigung</strong>. Anfragen gehen direkt an sales@kissquiet.com.tw.",
      fr: "Pour commandes distributeurs, projets B2B ou <strong>fabrication OEM / ODM</strong>. Envoyé directement à sales@kissquiet.com.tw.",
      es: "Para pedidos de distribuidores, proyectos B2B o <strong>fabricación OEM / ODM</strong>. Enviado directo a sales@kissquiet.com.tw.",
      it: "Per ordini rivenditori, progetti B2B o <strong>produzione OEM / ODM</strong>. Inviato direttamente a sales@kissquiet.com.tw."
    },
    lblInqName: { zh: "姓名 / 公司名稱 *", en: "Name / Company *", ja: "お名前 / 会社名 *", de: "Name / Firma *", fr: "Nom / Société *", es: "Nombre / Empresa *", it: "Nome / Azienda *" },
    lblInqTopic: { zh: "洽詢項目 *", en: "Inquiry Topic *", ja: "お問い合わせ項目 *", de: "Anfragebereich *", fr: "Objet de la demande *", es: "Tema de consulta *", it: "Oggetto richiesta *" },
    lblInqSerial: { zh: "產品型號 / 預估數量", en: "Model / Est. Quantity", ja: "製品型番 / 予定数量", de: "Modell / Geschätzte Menge", fr: "Modèle / Quantité est.", es: "Modelo / Cantidad est.", it: "Modello / Quantità stimata" },
    lblInqMsg: { zh: "內容說明與規格需求 *", en: "Message & Specifications *", ja: "お問い合わせ内容・仕様詳細 *", de: "Nachricht & Spezifikationen *", fr: "Message & Spécifications *", es: "Mensaje y Especificaciones *", it: "Messaggio e Specifiche *" },
    oemHeader: { zh: "OEM / ODM 客製代工詢價結構", en: "OEM / ODM Custom Spec Sheet", ja: "OEM / ODM カスタム仕様フォーム", de: "OEM / ODM Spezifikationen", fr: "Cahier des Charges OEM / ODM", es: "Especificaciones OEM / ODM", it: "Specifiche OEM / ODM" },
    oemSub: { zh: "填寫越完整，工程團隊報價越快", en: "More details enable faster engineering quotes", ja: "詳細をご記入いただくとお見積りが迅速になります", de: "Mehr Details ermöglichen schnellere Angebote", fr: "Plus de détails accélèrent notre devis technique", es: "Más detalles agilizan la cotización técnica", it: "Più dettagli accelerano il preventivo tecnico" },
    lblOemMode: { zh: "合作模式", en: "Cooperation Mode", ja: "協業形態", de: "Kooperationsmodell", fr: "Mode de coopération", es: "Modo de cooperación", it: "Modalità collaborazione" },
    lblOemMoq: { zh: "預估單批 / 年採購量（MOQ）", en: "Estimated Order Qty (MOQ)", ja: "想定発注数量（MOQ）", de: "Geschätzte Bestellmenge (MOQ)", fr: "Quantité estimée (MOQ)", es: "Cantidad estimada (MOQ)", it: "Quantità stimata (MOQ)" },
    lblOemCert: { zh: "目標市場與安規認證需求", en: "Target Market & Safety Certs", ja: "対象市場・安全規格認証", de: "Zielmarkt & Zertifizierungen", fr: "Marché cible & Certifications", es: "Mercado y Certificaciones", it: "Mercato e Certificazioni" },
    lblOemLead: { zh: "預計交期 / 專案時程", en: "Target Lead Time / Schedule", ja: "希望納期・スケジュール", de: "Geplante Lieferzeit", fr: "Délai souhaité", es: "Plazo de entrega", it: "Tempi di consegna" },
    lblOemCustom: { zh: "客製化項目（可複選）", en: "Customization Options (Multi-select)", ja: "カスタマイズ項目（複数選択可）", de: "Anpassungsoptionen (Mehrfachwahl)", fr: "Options de personnalisation", es: "Opciones de personalización", it: "Opzioni di personalizzazione" },
    oemOpt1: { zh: "機身 Logo 印刷", en: "Chassis Logo Printing / Laser", ja: "本体ロゴ印刷・レーザー刻印", de: "Gehäuse-Logo-Druck / Laser", fr: "Impression / Gravure Logo", es: "Impresión / Láser de Logo", it: "Stampa / Incisione Logo" },
    oemOpt2: { zh: "客製彩盒／說明書", en: "Custom Giftbox & Manual", ja: "特注化粧箱・取扱説明書", de: "Individuelle Verpackung & Handbuch", fr: "Boîte & Manuel personnalisés", es: "Caja y Manual personalizados", it: "Scatola e Manuale personalizzati" },
    oemOpt3: { zh: "PSU 瓦數／線材客製", en: "Custom PSU Wattage / Cables", ja: "電源容量・ケーブル仕様変更", de: "Individuelle PSU-Leistung / Kabel", fr: "Puissance / Câbles sur mesure", es: "Potencia / Cables a medida", it: "Potenza / Cavi su misura" },
    oemOpt4: { zh: "LED 色溫／長度客製", en: "Custom LED CCT / Length", ja: "LED 色温度・長さ特注", de: "LED Farbtemperatur / Länge", fr: "Température / Longueur LED", es: "CCT / Longitud LED a medida", it: "CCT / Lunghezza LED su misura" },
    oemOpt5: { zh: "安規與測試報告", en: "Safety Certs & Test Reports", ja: "安全認証・テストレポート支援", de: "Zertifikate & Prüfberichte", fr: "Certifications & Rapports", es: "Certificados y Pruebas", it: "Certificazioni e Report" },
    oemToggleClosed: { zh: "+ 展開 OEM / ODM 客製詢價欄位", en: "+ Expand OEM / ODM Spec Fields", ja: "+ OEM / ODM カスタム項目を開く", de: "+ OEM / ODM-Felder erweitern", fr: "+ Ouvrir les options OEM / ODM", es: "+ Expandir campos OEM / ODM", it: "+ Espandi campi OEM / ODM" },
    oemToggleOpen: { zh: "− 收合 OEM / ODM 客製詢價欄位", en: "− Collapse OEM / ODM Spec Fields", ja: "− OEM / ODM カスタム項目を閉じる", de: "− OEM / ODM-Felder schließen", fr: "− Masquer les options OEM / ODM", es: "− Ocultar campos OEM / ODM", it: "− Nascondi campi OEM / ODM" },
    b2b1Tag: { zh: "PSU OEM / ODM · 電源代工", en: "PSU OEM / ODM · MANUFACTURING", ja: "PSU OEM / ODM · 電源受託製造", de: "PSU OEM / ODM · NETZTEILE", fr: "PSU OEM / ODM · ALIMENTATIONS", es: "PSU OEM / ODM · FABRICACIÓN", it: "PSU OEM / ODM · PRODUZIONE" },
    b2b1Title: { zh: "ATX 3.1 / PCIe 5.1 全系列客製", en: "Full ATX 3.1 / PCIe 5.1 Customization", ja: "ATX 3.1 / PCIe 5.1 全シリーズ対応", de: "ATX 3.1 / PCIe 5.1 Maßanfertigung", fr: "Personnalisation ATX 3.1 / PCIe 5.1", es: "Personalización ATX 3.1 / PCIe 5.1", it: "Personalizzazione ATX 3.1 / PCIe 5.1" },
    b2b1Desc: {
      zh: "支援 400W–1616W（銅牌至雙鈦金）、全模組壓紋線客製、品牌雷雕與 BSMI R38256 / CE / 80 PLUS 取證配合。",
      en: "400W–1616W (Bronze to Dual-Titanium), custom embossed modular cables, laser branding & BSMI R38256 / CE / 80 PLUS certification support.",
      ja: "400W–1616W（Bronze〜Dual-Titanium）、フルモジュラーエンボス線特注、レーザー刻印、BSMI R38256 / CE / 80 PLUS認証取得支援。",
      de: "400W–1616W (Bronze bis Dual-Titanium), geprägte Modularkabel, Laser-Branding & BSMI R38256 / CE / 80 PLUS-Zertifizierung.",
      fr: "400W–1616W (Bronze à Dual-Titanium), câbles gaufrés sur mesure, gravure laser et support BSMI R38256 / CE / 80 PLUS.",
      es: "400W–1616W (Bronze a Dual-Titanium), cables modulares gofrados, grabado láser y soporte BSMI R38256 / CE / 80 PLUS.",
      it: "400W–1616W (Bronze a Dual-Titanium), cavi modulari goffrati, incisione laser e supporto BSMI R38256 / CE / 80 PLUS."
    },
    b2b2Tag: { zh: "LED OEM / ODM · 照明專案", en: "LED OEM / ODM · LIGHTING", ja: "LED OEM / ODM · 法人照明案件", de: "LED OEM / ODM · LICHTPROJEKTE", fr: "LED OEM / ODM · PROJETS", es: "LED OEM / ODM · PROYECTOS", it: "LED OEM / ODM · PROGETTI" },
    b2b2Title: { zh: "商業工程與全鋁燈具客製", en: "Commercial & Aluminum LED Solutions", ja: "商業施設・アルミ放熱灯具カスタム", de: "Gewerbe- & Alu-LED-Lösungen", fr: "Solutions LED Pro & Aluminium", es: "Soluciones LED Comerciales", it: "Soluzioni LED Commerciali" },
    b2b2Desc: {
      zh: "支援 1–4 呎客製長度、2700K–6500K 專案色溫、高顯指 CRI > 85 / 90 與台灣 BSMI R51384 / CE 認證文件。",
      en: "Custom 1–4ft lengths, 2700K–6500K CCTs, High-CRI > 85 / 90 optics & Taiwan BSMI R51384 / CE compliance documentation.",
      ja: "1–4フィート特注長、2700K–6500K色温度、高演色Ra>85/90対応、BSMI R51384 / CE適合書類を提供。",
      de: "Sonderlängen 1–4 ft, 2700K–6500K Farbtemperatur, High-CRI > 85 / 90 & BSMI R51384 / CE-Dokumentation.",
      fr: "Longueurs sur mesure 1–4 ft, CCT 2700K–6500K, IRC > 85 / 90 et dossiers BSMI R51384 / CE.",
      es: "Largos a medida 1–4 pies, CCT 2700K–6500K, alto CRI > 85 / 90 y documentación BSMI R51384 / CE.",
      it: "Lunghezze su misura 1–4 ft, CCT 2700K–6500K, alto CRI > 85 / 90 e documentazione BSMI R51384 / CE."
    },
    b2b3Tag: { zh: "GLOBAL DISTRIBUTOR · 經銷合作", en: "GLOBAL DISTRIBUTOR · PARTNERS", ja: "GLOBAL DISTRIBUTOR · 代理店募集", de: "GLOBAL DISTRIBUTOR · PARTNER", fr: "DISTRIBUTEURS MONDIAUX", es: "DISTRIBUIDORES GLOBALES", it: "DISTRIBUTORI GLOBALI" },
    b2b3Title: { zh: "彈性 MOQ × 台灣原廠一條龍", en: "Flexible MOQ × Taiwan Factory Direct", ja: "柔軟なMOQ × 台湾メーカー直結", de: "Flexibles MOQ × Direkt ab Werk", fr: "MOQ Flexible × Direct Usine Taïwan", es: "MOQ Flexible × Directo de Fábrica", it: "MOQ Flessibile × Diretto Fabbrica" },
    b2b3Desc: {
      zh: "歡迎水電材料行、燈飾店、3C 門市、系統廠與海外代理商洽談批發報價、專屬彩盒印刷與穩定供貨排程。",
      en: "Welcoming electrical wholesalers, lighting stores, PC retailers, SIs & global distributors for wholesale pricing and stable supply.",
      ja: "電材店、照明専門店、PCショップ、SI企業、海外代理店様向けに卸価格・特注パッケージ・安定供給をご案内。",
      de: "Für Elektrogroßhändler, Lichtstudios, PC-Shops, Systemintegratoren & Distributoren mit Großhandelspreisen und stabiler Lieferung.",
      fr: "Pour grossistes, magasins d'éclairage, revendeurs PC, intégrateurs et distributeurs mondiaux.",
      es: "Para mayoristas eléctricos, tiendas de iluminación, PC, integradores y distribuidores internacionales.",
      it: "Per grossisti elettrici, negozi di illuminazione, PC store, integratori e distributori internazionali."
    },
    // Tab 5: Global Sales Network
    buySub: {
      zh: "請選擇洲別與國家／地區，瀏覽 Kiss Quiet 凱斯克官方線上通路、實體授權經銷據點與海外外銷代理合作窗口。",
      en: "Select a region and country to explore Kiss Quiet official online channels, authorized retail stores, and global export partners.",
      ja: "地域・国を選択して、Kiss Quiet の公式オンラインストア、正規取扱店舗、海外代理店窓口をご覧ください。",
      de: "Wählen Sie Region und Land, um offizielle Online-Shops, autorisierte Händler und globale Exportpartner zu entdecken.",
      fr: "Sélectionnez une région et un pays pour découvrir nos boutiques officielles, revendeurs agréés et partenaires export.",
      es: "Seleccione una región y país para explorar canales oficiales online, tiendas autorizadas y socios de exportación.",
      it: "Seleziona regione e paese per scoprire i canali ufficiali, i rivenditori autorizzati e i partner globali."
    },
    cSea: { zh: "東南亞與亞太 APAC", en: "Southeast Asia & APAC", ja: "東南アジア・APAC", de: "Südostasien & APAC", fr: "Asie-Pacifique (APAC)", es: "Sudeste Asiático y APAC", it: "Sud-Est Asiatico e APAC" },
    cEuWest: { zh: "英 / 法 / 西 / 荷 Western Europe", en: "UK / FR / ES / NL Western Europe", ja: "西欧 (英・仏・西・蘭)", de: "Westeuropa (UK/FR/ES/NL)", fr: "Europe de l'Ouest (UK/FR/ES/NL)", es: "Europa Occidental (UK/FR/ES/NL)", it: "Europa Occidentale (UK/FR/ES/NL)" },
    cNa: { zh: "美國 / 加拿大 North America", en: "USA / Canada North America", ja: "北米 (アメリカ・カナダ)", de: "Nordamerika (USA / Kanada)", fr: "Amérique du Nord (USA / Canada)", es: "Norteamérica (EE. UU. / Canadá)", it: "Nord America (USA / Canada)" },
    cLatam: { zh: "中南美洲 Latin America", en: "Latin America", ja: "中南米 (ラテンアメリカ)", de: "Lateinamerika", fr: "Amérique Latine", es: "Latinoamérica", it: "America Latina" },
    cAf: { zh: "南非 / 北非 / 東非 Africa", en: "South / North / East Africa", ja: "アフリカ地域", de: "Afrika", fr: "Afrique", es: "África", it: "Africa" },
    cAnz: { zh: "澳洲 / 紐西蘭 Oceania", en: "Australia / New Zealand", ja: "オセアニア (豪州・NZ)", de: "Ozeanien (AU / NZ)", fr: "Océanie (AU / NZ)", es: "Oceanía (AU / NZ)", it: "Oceania (AU / NZ)" },
    twSec1: { zh: "① 台灣授權代理商（Authorized Distributors）", en: "① Taiwan Authorized Distributors", ja: "① 台湾正規代理店 (Authorized Distributors)", de: "① Autorisierte Distributoren (Taiwan)", fr: "① Distributeurs Agréés (Taïwan)", es: "① Distribuidores Autorizados (Taiwán)", it: "① Distributori Autorizzati (Taiwan)" },
    twSec2: { zh: "② 台灣授權實體門市（Authorized Physical Retail Stores）", en: "② Taiwan Authorized Physical Stores", ja: "② 台湾正規取扱実店舗 (Physical Stores)", de: "② Autorisierte Fachgeschäfte (Taiwan)", fr: "② Magasins Physiques Agréés (Taïwan)", es: "② Tiendas Físicas Autorizadas (Taiwán)", it: "② Negozi Fisici Autorizzati (Taiwan)" },
    twSec3: { zh: "③ 台灣線上購物平台（Online Shopping Platforms）", en: "③ Taiwan Online Shopping Platforms", ja: "③ 台湾公式オンラインモール (Online Platforms)", de: "③ Online-Shopping-Plattformen (Taiwan)", fr: "③ Plateformes E-Commerce (Taïwan)", es: "③ Plataformas Online (Taiwán)", it: "③ Piattaforme Online (Taiwan)" },
    modalRegBtn: { zh: "立即前往保固註冊 →", en: "Register Warranty Now →", ja: "今すぐ保証登録へ →", de: "Jetzt registrieren →", fr: "Enregistrer la garantie →", es: "Registrar garantía →", it: "Registra garanzia ora →" },
    modalRmaBtn: { zh: "申請線上 RMA 報修", en: "Request Online RMA", ja: "オンラインRMA申請", de: "Online-RMA beantragen", fr: "Demander un RMA", es: "Solicitar RMA", it: "Richiedi RMA" }
  };

  const HTML_BLOCKS = {
    warExclBody: {
      en: `This warranty applies solely to defects occurring under normal use. The following cases are excluded from free warranty and replacement (paid repair quotes may be offered depending on parts availability):<br />
<strong>1. Physical Damage & Unauthorized Modification</strong>: Impact damage, drops, deformation, improper installation, exterior/internal modification, or unauthorized repair.<br />
<strong>2. Damaged Warranty Seal or S/N / IMEI</strong>: Broken tamper-evident seals, or torn, altered, illegible, or mismatched Serial Number (S/N / IMEI) stickers.<br />
<strong>3. Non-Original Cables & Adapters</strong>: Mixing modular cables from other brands, modifying cables, or using Y-splitters / third-party adapters causing overheating or melting.<br />
<strong>4. Abnormal Voltage & Force Majeure</strong>: Incorrect input voltage, loosely seated connectors causing melting, or damage from lightning, earthquake, flood, fire, moisture, pests, or foreign objects.<br />
<strong>5. 24/7 Ultra-High Load & Non-Desktop Use</strong>: Consumer PSUs are designed for desktop PCs; 24/7 <strong>cryptocurrency mining</strong>, industrial servers, or burn-in rigs are excluded (<em>AIBARZA 1616W AI Workstation projects governed by separate contract</em>).<br />
<strong>6. Consumables & Accessories</strong>: Retail box, manuals, screws, cable ties, and normal wear items.<br />
<strong>7. Improper Return Packaging</strong>: Transit damage caused by inadequate cushioning when shipping back for RMA.`,
      ja: `本保証は通常使用における自然故障のみを対象とします。以下の場合は無料保証・新品交換の対象外となります（部品在庫状況により有償修理のお見積りが可能です）：<br />
<strong>1. 外的衝撃・無断改造</strong>：落下・衝撃による変形、誤った取り付け、無断の分解・改造、メーカー非公認の修理。<br />
<strong>2. 保証シールまたは S/N・IMEI の破損</strong>：封印シールの破損、またはシリアル番号（S/N / IMEI）シールの剥がれ・改ざん・判読不能・保証書との不一致。<br />
<strong>3. 他社製ケーブル・変換ケーブルの使用</strong>：他社モジュラーケーブルの混用、ケーブル改造、分岐/変換ケーブル使用による発熱・焼損。<br />
<strong>4. 異常電圧・天災等</strong>：定格外の入力電圧、コネクタ差し込み不足による焼損、落雷・地震・水害・火災・湿気・虫害・異物混入。<br />
<strong>5. 24時間連続高負荷・特殊用途</strong>：一般向け電源はデスクトップPC用です。<strong>暗号資産マイニング</strong>、産業用サーバー等の24/7連続高負荷運用は対象外（<em>AIBARZA 1616W AIワークステーション案件は別途規定</em>）。<br />
<strong>6. 消耗品・付属品</strong>：化粧箱、説明書、ネジ、結束バンド等の付属品。<br />
<strong>7. 返送時の梱包不備</strong>：RMA返送時の緩衝材不足による輸送中の破損。`,
      de: `Diese Garantie gilt nur für Defekte bei normalem Gebrauch. Folgende Fälle sind von der kostenlosen Garantie ausgeschlossen:<br />
<strong>1. Physische Schäden & Eingriffe</strong>: Sturz-, Stoß- oder Verformungsschäden, unsachgemäße Montage, Umbauten oder nicht autorisierte Reparaturen.<br />
<strong>2. Beschädigtes Siegel oder S/N / IMEI</strong>: Beschädigtes Garantiesiegel oder entfernte, veränderte bzw. unleserliche Seriennummer (S/N / IMEI).<br />
<strong>3. Fremdkabel & Adapter</strong>: Verwendung fremder Modularkabel, modifizierter Kabel oder Y-Adapter, die zu Überhitzung führen.<br />
<strong>4. Überspannung & höhere Gewalt</strong>: Falsche Eingangsspannung, nicht eingerastete Stecker, Blitzschlag, Hochwasser, Feuer, Feuchtigkeit oder Fremdkörper.<br />
<strong>5. 24/7 Dauerlast & Mining</strong>: Standard-Netzteile sind für Desktop-PCs bestimmt; <strong>Kryptowährungs-Mining</strong> oder Industrieserver sind ausgeschlossen (<em>AIBARZA 1616W AI-Workstation separat geregelt</em>).<br />
<strong>6. Verbrauchsmaterial & Zubehör</strong>: Karton, Handbücher, Schrauben, Kabelbinder.<br />
<strong>7. Unzureichende Rücksendeverpackung</strong>: Transportschäden durch mangelhafte Polsterung beim RMA-Versand.`,
      fr: `Cette garantie couvre uniquement les défauts en utilisation normale. Les cas suivants sont exclus :<br />
<strong>1. Dommages physiques & modifications</strong> : Chocs, chutes, mauvaise installation, démontage ou réparation non autorisée.<br />
<strong>2. Scellé ou S/N / IMEI endommagé</strong> : Sceau de garantie brisé ou étiquette de numéro de série (S/N / IMEI) arrachée, altérée ou illisible.<br />
<strong>3. Câbles non d'origine</strong> : Mélange de câbles modulaires tiers, câbles modifiés ou adaptateurs en Y provoquant une surchauffe.<br />
<strong>4. Tension anormale & force majeure</strong> : Mauvaise tension d'entrée, connecteur mal enfiché, foudre, inondation, incendie, humidité ou corps étrangers.<br />
<strong>5. Charge 24/7 & Minage</strong> : Les alimentations grand public sont destinées aux PC de bureau ; le <strong>minage de cryptomonnaies</strong> ou serveurs 24/7 sont exclus (<em>sauf contrat AIBARZA 1616W</em>).<br />
<strong>6. Accessoires & consommables</strong> : Boîte, manuels, vis, serre-câbles.<br />
<strong>7. Emballage retour insuffisant</strong> : Dommages de transport dus à un calage inadéquat lors du retour RMA.`,
      es: `Esta garantía aplica solo a fallos bajo uso normal. Quedan excluidos:<br />
<strong>1. Daños físicos y modificaciones</strong>: Golpes, caídas, instalación incorrecta, alteración o reparación no autorizada.<br />
<strong>2. Sello o S/N / IMEI dañado</strong>: Sello de garantía roto o etiqueta de número de serie (S/N / IMEI) alterada o ilegible.<br />
<strong>3. Cables no originales</strong>: Uso de cables modulares de otras marcas o adaptadores que causen sobrecalentamiento.<br />
<strong>4. Voltaje anormal y fuerza mayor</strong>: Voltaje incorrecto, conectores mal insertados, rayos, inundaciones, incendios, humedad o plagas.<br />
<strong>5. Carga 24/7 y Minería</strong>: Las fuentes de consumo son para PC de escritorio; se excluye <strong>minería de criptomonedas</strong> o servidores 24/7 (<em>AIBARZA 1616W según contrato</em>).<br />
<strong>6. Consumibles y accesorios</strong>: Caja, manuales, tornillos, bridas.<br />
<strong>7. Embalaje de retorno inadecuado</strong>: Daños en tránsito por falta de protección al enviar a RMA.`,
      it: `La garanzia copre esclusivamente guasti in condizioni d'uso normali. Sono esclusi:<br />
<strong>1. Danni fisici e manomissioni</strong>: Urti, cadute, installazione errata, modifiche o riparazioni non autorizzate.<br />
<strong>2. Sigillo o S/N / IMEI danneggiato</strong>: Sigillo rotto o etichetta del numero di serie (S/N / IMEI) rimossa, alterata o illeggibile.<br />
<strong>3. Cavi non originali</strong>: Uso di cavi modulari di terze parti o adattatori causa di surriscaldamento.<br />
<strong>4. Tensione anomala e forza maggiore</strong>: Voltaggio errato, connettori non inseriti a fondo, fulmini, alluvioni, incendi, umidità o insetti.<br />
<strong>5. Carico 24/7 e Mining</strong>: Gli alimentatori consumer sono per PC desktop; escluso il <strong>mining di criptovalute</strong> o server 24/7 (<em>AIBARZA 1616W su accordo separato</em>).<br />
<strong>6. Accessori e consumabili</strong>: Scatola, manuali, viti, fascette.<br />
<strong>7. Imballaggio di reso inadeguato</strong>: Danni da trasporto per imballaggio insufficiente durante l'invio RMA.`
    },
    warShipBody: {
      en: `<strong>1. DOA & 7-Day Inspection</strong>: Purchases from the Official Store verified as non-human defects within 7 days qualify for free replacement with <strong>round-trip shipping covered by Kiss Quiet</strong>.<br />
<strong>2. In-Warranty RMA (One-Way Each)</strong>: For non-human defects within the warranty period, <strong>inbound shipping to our service center is paid by the customer</strong> (or dropped off via authorized dealer), and <strong>return shipping is covered by Kiss Quiet</strong> (Taiwan main island).<br />
<strong>3. Out-of-Warranty / Physical Damage / No Fault Found</strong>: Inspection/repair fees and <strong>round-trip shipping are borne by the customer</strong>.<br />
<strong>4. Offshore Islands & International</strong>: Shipping fees for offshore islands and overseas regions are quoted separately based on carrier rates.<br />
<strong>5. Official RMA Receiving Center</strong>: No. 550, Sec. 3, Jiayuan Rd., Shulin Dist., New Taipei City 23854, Taiwan · Kiss Quiet RMA Dept. · Hotline <strong>+886-2-8970-1320 / 1310</strong>.`,
      ja: `<strong>1. 初期不良（DOA）および7日以内</strong>：公式ストアでのご購入で7日以内の初期不良と認定された場合、<strong>往復送料はKiss Quiet負担</strong>で新品交換いたします。<br />
<strong>2. 保証期間内の修理・交換（片道ずつ負担）</strong>：保証期間内の自然故障は、<strong>メーカーへの発送送料（往路）はお客様ご負担</strong>（販売店経由も可）、修理・交換後の<strong>返送送料（復路）は弊社負担</strong>となります（台湾本島）。<br />
<strong>3. 保証期間外・人為的損傷・異常なし</strong>：点検／修理費用および<strong>往復送料はお客様ご負担</strong>となります。<br />
<strong>4. 離島および海外地域</strong>：離島・海外からのRMA送料は実費見積りにて別途ご案内いたします。<br />
<strong>5. 公式RMA送付先</strong>：No. 550, Sec. 3, Jiayuan Rd., Shulin Dist., New Taipei City 23854, Taiwan · Kiss Quiet RMA部門 · TEL <strong>+886-2-8970-1320 / 1310</strong>`,
      de: `<strong>1. DOA & 7-Tage-Prüfung</strong>: Bei bestätigten Fabrikationsfehlern innerhalb von 7 Tagen (Offizieller Shop) übernimmt <strong>Kiss Quiet den Hin- und Rückversand</strong>.<br />
<strong>2. Garantie-RMA (Geteilte Kosten)</strong>: Innerhalb der Garantiezeit trägt der <strong>Kunde die Hinsendekosten</strong>, und <strong>Kiss Quiet übernimmt den Rückversand</strong> (Taiwan-Hauptinsel).<br />
<strong>3. Außerhalb der Garantie / Kein Fehler</strong>: Prüf-/Reparaturkosten sowie <strong>Hin- und Rückversand trägt der Kunde</strong>.<br />
<strong>4. Inseln & International</strong>: Versandkosten für Inseln und das Ausland werden nach aktuellem Tarif berechnet.<br />
<strong>5. RMA-Empfangsadresse</strong>: No. 550, Sec. 3, Jiayuan Rd., Shulin Dist., New Taipei City 23854, Taiwan · Kiss Quiet RMA Dept. · Tel. <strong>+886-2-8970-1320 / 1310</strong>.`,
      fr: `<strong>1. Panne au déballage (DOA 7 jours)</strong> : Pour les achats en boutique officielle présentant un défaut sous 7 jours, <strong>les frais de port aller-retour sont pris en charge par Kiss Quiet</strong>.<br />
<strong>2. RMA sous garantie (Chacun un trajet)</strong> : L'<strong>envoi aller vers notre centre est à la charge du client</strong>, et le <strong>retour est offert par Kiss Quiet</strong> (Taïwan).<br />
<strong>3. Hors garantie / Casse / Aucun défaut</strong> : Les frais de diagnostic, réparation et <strong>port aller-retour sont à la charge du client</strong>.<br />
<strong>4. Îles & International</strong> : Les frais d'expédition internationaux sont facturés selon le devis transporteur.<br />
<strong>5. Centre RMA Officiel</strong> : No. 550, Sec. 3, Jiayuan Rd., Shulin Dist., New Taipei City 23854, Taïwan · Service RMA · Tél. <strong>+886-2-8970-1320 / 1310</strong>.`,
      es: `<strong>1. DOA y 7 días</strong>: Compras en tienda oficial con defecto de fábrica dentro de 7 días incluyen <strong>envío de ida y vuelta cubierto por Kiss Quiet</strong>.<br />
<strong>2. RMA en garantía (Un trayecto cada uno)</strong>: El <strong>envío hacia fábrica corre por cuenta del cliente</strong> y el <strong>retorno por Kiss Quiet</strong> (Taiwán).<br />
<strong>3. Fuera de garantía / Daño físico / Sin fallo</strong>: Costos de revisión, reparación y <strong>envío ida y vuelta a cargo del cliente</strong>.<br />
<strong>4. Islas y Extranjero</strong>: Tarifas de envío internacional cotizadas según transportista.<br />
<strong>5. Centro de Recepción RMA</strong>: No. 550, Sec. 3, Jiayuan Rd., Shulin Dist., New Taipei City 23854, Taiwán · Dept. RMA · Tel. <strong>+886-2-8970-1320 / 1310</strong>.`,
      it: `<strong>1. DOA entro 7 giorni</strong>: Per acquisti sullo store ufficiale con difetto di fabbrica entro 7 giorni, <strong>spedizione A/R a carico di Kiss Quiet</strong>.<br />
<strong>2. RMA in garanzia (Una tratta ciascuno)</strong>: L'<strong>invio al centro assistenza è a carico del cliente</strong>, il <strong>ritorno è a carico di Kiss Quiet</strong>.<br />
<strong>3. Fuori garanzia / Danno fisico / Nessun guasto</strong>: Costi di verifica, riparazione e <strong>spedizione A/R a carico del cliente</strong>.<br />
<strong>4. Isole e Estero</strong>: Spedizioni internazionali quotate in base alle tariffe corriere.<br />
<strong>5. Centro RMA Ufficiale</strong>: No. 550, Sec. 3, Jiayuan Rd., Shulin Dist., New Taipei City 23854, Taiwan · Reparto RMA · Tel. <strong>+886-2-8970-1320 / 1310</strong>.`
    },
    regTermsBody: {
      en: `1. Warranty starts from the invoice purchase date; without an invoice, it is calculated from the factory S/N production month.<br />
2. <strong>SILENT G3 Series</strong>: 650W–850W carry <strong>7-year warranty</strong>, 1000W carries <strong>10-year warranty</strong>, with <strong>2-year free replacement</strong>.<br />
3. <strong>AIBARZA 1616W / ARES Platinum (1000W–1300W)</strong>: <strong>10-year flagship warranty</strong> (2-year free replacement).<br />
4. <strong>SILENT GX3 (650W–850W) / MEGA-B II (550W–750W)</strong>: <strong>5-year warranty</strong> (1-year free replacement); <strong>ELITE II (500W–600W)</strong>: <strong>3-year warranty</strong> (1-year swap).<br />
5. <strong>LED Lighting Series</strong>: <strong>1-year or 2-year warranty</strong> depending on model (50W Snowlight / 18W Tri-Proof / 6W MR16 carry 2 years); use with original drivers and rated voltage.<br />
6. Support Hotline: <strong>+886-2-8970-1320</strong> (Mon–Fri 09:00–18:00 GMT+8) ｜ Email: <strong>sales@kissquiet.com.tw</strong>.`,
      ja: `1. 保証期間は購入領収書の日付より起算します。領収書がない場合は製造シリアル番号（S/N）の出荷月より起算します。<br />
2. <strong>SILENT G3 シリーズ</strong>：650W–850Wは<strong>7年保証</strong>、1000Wは<strong>10年保証</strong>（全モデル<strong>2年間無料交換</strong>）。<br />
3. <strong>AIBARZA 1616W / ARES Platinum (1000W–1300W)</strong>：<strong>10年フラッグシップ保証</strong>（2年間無料交換）。<br />
4. <strong>SILENT GX3 / MEGA-B II</strong>：<strong>5年保証</strong>（1年間交換）；<strong>ELITE II</strong>：<strong>3年保証</strong>（1年間交換）。<br />
5. <strong>LED 照明シリーズ</strong>：型番により<strong>1年または2年保証</strong>（50Wスノーライト／18W防湿防虫／6W MR16等は2年保証）。純正ドライバと定格電圧でご使用ください。<br />
6. サポート窓口：<strong>+886-2-8970-1320</strong>（月〜金 09:00–18:00）｜メール：<strong>sales@kissquiet.com.tw</strong>`,
      de: `1. Die Garantie beginnt ab Rechnungsdatum (ohne Rechnung ab Produktionsmonat laut S/N).<br />
2. <strong>SILENT G3 Serie</strong>: 650W–850W <strong>7 Jahre</strong>, 1000W <strong>10 Jahre Garantie</strong> (inkl. <strong>2 Jahre Austausch</strong>).<br />
3. <strong>AIBARZA 1616W / ARES Platinum</strong>: <strong>10 Jahre Flaggschiff-Garantie</strong> (2 Jahre Austausch).<br />
4. <strong>SILENT GX3 / MEGA-B II</strong>: <strong>5 Jahre Garantie</strong> (1 Jahr Austausch); <strong>ELITE II</strong>: <strong>3 Jahre Garantie</strong>.<br />
5. <strong>LED-Beleuchtung</strong>: <strong>1 oder 2 Jahre Garantie</strong> je nach Modell; nur mit Original-Treibern betreiben.<br />
6. Support: <strong>+886-2-8970-1320</strong> (Mo–Fr 09:00–18:00 GMT+8) ｜ E-Mail: <strong>sales@kissquiet.com.tw</strong>.`,
      fr: `1. La garantie débute à la date de facture (ou mois de fabrication S/N sans facture).<br />
2. <strong>Série SILENT G3</strong> : <strong>7 ans</strong> (650W–850W), <strong>10 ans</strong> (1000W), avec <strong>2 ans d'échange</strong>.<br />
3. <strong>AIBARZA 1616W / ARES Platinum</strong> : <strong>Garantie 10 ans</strong> (2 ans d'échange).<br />
4. <strong>SILENT GX3 / MEGA-B II</strong> : <strong>5 ans</strong> (1 an d'échange) ; <strong>ELITE II</strong> : <strong>3 ans</strong>.<br />
5. <strong>Éclairage LED</strong> : <strong>1 ou 2 ans</strong> selon modèle ; utiliser avec l'alimentation d'origine.<br />
6. Support : <strong>+886-2-8970-1320</strong> (Lun–Ven 09:00–18:00 GMT+8) ｜ E-mail : <strong>sales@kissquiet.com.tw</strong>.`,
      es: `1. La garantía rige desde la fecha de factura (o mes de fabricación S/N sin factura).<br />
2. <strong>Serie SILENT G3</strong>: <strong>7 años</strong> (650W–850W), <strong>10 años</strong> (1000W), con <strong>2 años de reemplazo</strong>.<br />
3. <strong>AIBARZA 1616W / ARES Platinum</strong>: <strong>Garantía de 10 años</strong> (2 años reemplazo).<br />
4. <strong>SILENT GX3 / MEGA-B II</strong>: <strong>5 años</strong> (1 año reemplazo); <strong>ELITE II</strong>: <strong>3 años</strong>.<br />
5. <strong>Iluminación LED</strong>: <strong>1 o 2 años</strong> según modelo; usar con driver original.<br />
6. Soporte: <strong>+886-2-8970-1320</strong> (Lun–Vie 09:00–18:00 GMT+8) ｜ Email: <strong>sales@kissquiet.com.tw</strong>.`,
      it: `1. La garanzia decorre dalla data della fattura (o dal mese di produzione S/N).<br />
2. <strong>Serie SILENT G3</strong>: <strong>7 anni</strong> (650W–850W), <strong>10 anni</strong> (1000W), con <strong>2 anni di sostituzione</strong>.<br />
3. <strong>AIBARZA 1616W / ARES Platinum</strong>: <strong>Garanzia 10 anni</strong> (2 anni sostituzione).<br />
4. <strong>SILENT GX3 / MEGA-B II</strong>: <strong>5 anni</strong> (1 anno sostituzione); <strong>ELITE II</strong>: <strong>3 anni</strong>.<br />
5. <strong>Illuminazione LED</strong>: <strong>1 o 2 anni</strong> per modello; utilizzare con driver originali.<br />
6. Assistenza: <strong>+886-2-8970-1320</strong> (Lun–Ven 09:00–18:00 GMT+8) ｜ Email: <strong>sales@kissquiet.com.tw</strong>.`
    },
    rmaShipBody: {
      en: `<strong>Recipient: Kiss Quiet (RMA Service Center)</strong><br />Address: No. 550, Sec. 3, Jiayuan Rd., Shulin Dist., New Taipei City 23854, Taiwan<br />Tel: +886-2-8970-1320 / +886-2-8970-1310<br />Support Email: <a href="mailto:sales@kissquiet.com.tw" style="text-decoration:underline;color:#38bdf8;">sales@kissquiet.com.tw</a><br />* Please include your <strong>RMA Number</strong> and modular cables (if full-modular) inside the parcel for cross-testing.`,
      ja: `<strong>宛先：Kiss Quiet（RMAサポート部門）</strong><br />住所：No. 550, Sec. 3, Jiayuan Rd., Shulin Dist., New Taipei City 23854, Taiwan<br />TEL：+886-2-8970-1320 / +886-2-8970-1310<br />メール：<a href="mailto:sales@kissquiet.com.tw" style="text-decoration:underline;color:#38bdf8;">sales@kissquiet.com.tw</a><br />* 発送時は発行された <strong>RMA番号</strong> とモジュラーケーブル一式を同梱してください。`,
      de: `<strong>Empfänger: Kiss Quiet (RMA Service Center)</strong><br />Adresse: No. 550, Sec. 3, Jiayuan Rd., Shulin Dist., New Taipei City 23854, Taiwan<br />Tel.: +886-2-8970-1320 / +886-2-8970-1310<br />E-Mail: <a href="mailto:sales@kissquiet.com.tw" style="text-decoration:underline;color:#38bdf8;">sales@kissquiet.com.tw</a><br />* Bitte legen Sie Ihre <strong>RMA-Nummer</strong> und ggf. Modularkabel bei.`,
      fr: `<strong>Destinataire : Kiss Quiet (Centre SAV / RMA)</strong><br />Adresse : No. 550, Sec. 3, Jiayuan Rd., Shulin Dist., New Taipei City 23854, Taïwan<br />Tél. : +886-2-8970-1320 / +886-2-8970-1310<br />E-mail : <a href="mailto:sales@kissquiet.com.tw" style="text-decoration:underline;color:#38bdf8;">sales@kissquiet.com.tw</a><br />* Joignez votre <strong>numéro RMA</strong> et les câbles modulaires dans le colis.`,
      es: `<strong>Destinatario: Kiss Quiet (Centro RMA)</strong><br />Dirección: No. 550, Sec. 3, Jiayuan Rd., Shulin Dist., New Taipei City 23854, Taiwán<br />Tel.: +886-2-8970-1320 / +886-2-8970-1310<br />Correo: <a href="mailto:sales@kissquiet.com.tw" style="text-decoration:underline;color:#38bdf8;">sales@kissquiet.com.tw</a><br />* Incluya su <strong>número RMA</strong> y los cables modulares dentro del paquete.`,
      it: `<strong>Destinatario: Kiss Quiet (Centro RMA)</strong><br />Indirizzo: No. 550, Sec. 3, Jiayuan Rd., Shulin Dist., New Taipei City 23854, Taiwan<br />Tel.: +886-2-8970-1320 / +886-2-8970-1310<br />Email: <a href="mailto:sales@kissquiet.com.tw" style="text-decoration:underline;color:#38bdf8;">sales@kissquiet.com.tw</a><br />* Inserisci il <strong>numero RMA</strong> e i cavi modulari nel pacco per i test.`
    }
  };

  const SELECT_OPTIONS = {
    regProduct: {
      en: [
        "SILENT G3 Gold (650W–850W) — 7-Yr Warranty (2-Yr Replacement)",
        "SILENT G3 Gold (1000W) — 10-Yr Warranty (2-Yr Replacement)",
        "ARES Platinum (1000W–1300W) — 10-Yr Warranty",
        "AIBARZA Titanium 1616W — 10-Yr Warranty",
        "SILENT GX3 Gold (650W–850W) — 5-Yr Warranty (1-Yr Replacement)",
        "MEGA-B II Bronze (550W–750W) — 5-Yr Warranty (1-Yr Replacement)",
        "ELITE II (500W–600W) — 3-Yr Warranty (1-Yr Replacement)",
        "42W Backlit Ultra-Slim LED Panel (3cm)",
        "50W Snowlight / 18W Tri-Proof LED Ceiling Light",
        "IP66 Sensor / Waterproof LED Floodlight",
        "All-Aluminum LED Bulb / Downlight / Tube / Track Light"
      ],
      ja: [
        "SILENT G3 Gold (650W–850W) — 7年保証（2年新品交換）",
        "SILENT G3 Gold (1000W) — 10年保証（2年新品交換）",
        "ARES Platinum (1000W–1300W) — 10年保証",
        "AIBARZA Titanium 1616W — 10年保証",
        "SILENT GX3 Gold (650W–850W) — 5年保証（1年新品交換）",
        "MEGA-B II Bronze (550W–750W) — 5年保証（1年新品交換）",
        "ELITE II (500W–600W) — 3年保証（1年新品交換）",
        "42W 直下型ウルトラスリム LED パネル",
        "50W スノーライト / 18W IP55 防湿防虫シーリング",
        "IP66 センサー / 防水 LED 投光器",
        "アルミ放熱 LED 電球 / ダウンライト / 直管 / 軌道灯"
      ],
      de: [
        "SILENT G3 Gold (650W–850W) — 7 J. Garantie (2 J. Austausch)",
        "SILENT G3 Gold (1000W) — 10 J. Garantie (2 J. Austausch)",
        "ARES Platinum (1000W–1300W) — 10 J. Garantie",
        "AIBARZA Titanium 1616W — 10 J. Garantie",
        "SILENT GX3 Gold (650W–850W) — 5 J. Garantie (1 J. Austausch)",
        "MEGA-B II Bronze (550W–750W) — 5 J. Garantie (1 J. Austausch)",
        "ELITE II (500W–600W) — 3 J. Garantie (1 J. Austausch)",
        "42W Ultraschlankes LED-Panel (3cm)",
        "50W Snowlight / 18W IP55 Feuchtraum-Deckenleuchte",
        "IP66 Sensor- / Wasserdichter LED-Fluter",
        "Alu LED-Lampe / Downlight / Röhre / Schienenstrahler"
      ],
      fr: [
        "SILENT G3 Gold (650W–850W) — Garantie 7 ans (Échange 2 ans)",
        "SILENT G3 Gold (1000W) — Garantie 10 ans (Échange 2 ans)",
        "ARES Platinum (1000W–1300W) — Garantie 10 ans",
        "AIBARZA Titanium 1616W — Garantie 10 ans",
        "SILENT GX3 Gold (650W–850W) — Garantie 5 ans (Échange 1 an)",
        "MEGA-B II Bronze (550W–750W) — Garantie 5 ans (Échange 1 an)",
        "ELITE II (500W–600W) — Garantie 3 ans (Échange 1 an)",
        "Dalle LED 42W Ultra-Fine (3cm)",
        "Plafonnier 50W Snowlight / 18W Étanche IP55",
        "Projecteur LED IP66 Détecteur / Étanche",
        "Ampoule Alu / Spot / Tube / Rail LED"
      ],
      es: [
        "SILENT G3 Gold (650W–850W) — 7 Años (2 Años Reemplazo)",
        "SILENT G3 Gold (1000W) — 10 Años (2 Años Reemplazo)",
        "ARES Platinum (1000W–1300W) — 10 Años",
        "AIBARZA Titanium 1616W — 10 Años",
        "SILENT GX3 Gold (650W–850W) — 5 Años (1 Año Reemplazo)",
        "MEGA-B II Bronze (550W–750W) — 5 Años (1 Año Reemplazo)",
        "ELITE II (500W–600W) — 3 Años (1 Año Reemplazo)",
        "Panel LED 42W Ultrafino (3cm)",
        "Plafón LED 50W Snowlight / 18W IP55",
        "Foco LED IP66 Sensor / Impermeable",
        "Bombilla Alu / Downlight / Tubo / Riel LED"
      ],
      it: [
        "SILENT G3 Gold (650W–850W) — 7 Anni (2 Anni Sostituzione)",
        "SILENT G3 Gold (1000W) — 10 Anni (2 Anni Sostituzione)",
        "ARES Platinum (1000W–1300W) — 10 Anni",
        "AIBARZA Titanium 1616W — 10 Anni",
        "SILENT GX3 Gold (650W–850W) — 5 Anni (1 Anno Sostituzione)",
        "MEGA-B II Bronze (550W–750W) — 5 Anni (1 Anno Sostituzione)",
        "ELITE II (500W–600W) — 3 Anni (1 Anno Sostituzione)",
        "Pannello LED 42W Ultrasottile (3cm)",
        "Plafoniera LED 50W Snowlight / 18W IP55",
        "Faro LED IP66 Sensore / Impermeabile",
        "Lampadina Alu / Faretto / Tubo / Binario LED"
      ]
    },
    rmaIssue: {
      en: ["No Power / Fails to Boot", "Fan Noise / RPM Abnormality", "Shutdown Under Load / Voltage Issue", "LED No Light / Sensor Issue", "Other Technical Issue"],
      ja: ["起動しない / 電源が入らない", "ファン異音 / 回転数異常", "高負荷時シャットダウン / 電圧異常", "LED不点灯 / センサー異常", "その他の技術的な問題"],
      de: ["Kein Strom / Startet nicht", "Lüftergeräusch / Drehzahlfehler", "Abschaltung unter Last / Spannung", "LED leuchtet nicht / Sensorfehler", "Sonstiges technisches Problem"],
      fr: ["Pas d'alimentation / Ne démarre pas", "Bruit ventilateur / Vitesse anormale", "Coupure en charge / Tension", "LED éteinte / Problème détecteur", "Autre problème technique"],
      es: ["No enciende / Sin energía", "Ruido de ventilador / RPM anormal", "Apagado bajo carga / Voltaje", "LED no enciende / Sensor", "Otro problema técnico"],
      it: ["Nessuna accensione / Assenza tensione", "Rumore ventola / RPM anomali", "Spegnimento sotto carico / Tensione", "LED spento / Problema sensore", "Altro problema tecnico"]
    },
    inqTopic: {
      en: ["PSU Distribution / Wholesale", "LED Lighting Project / Distribution", "PSU OEM / ODM Manufacturing", "LED Lighting OEM / ODM Manufacturing", "Warranty / General Inquiry"],
      ja: ["電源ユニット 代理店・卸売取引", "LED照明 プロジェクト・代理店", "電源ユニット OEM / ODM 受託製造", "LED照明 OEM / ODM 受託製造", "製品保証・その他のお問い合わせ"],
      de: ["Netzteil Großhandel / Vertrieb", "LED-Projekt / Fachhandel", "Netzteil OEM / ODM Fertigung", "LED OEM / ODM Fertigung", "Garantie / Allgemeine Anfrage"],
      fr: ["Distribution / Achat Alimentations", "Projet / Distribution Éclairage LED", "Fabrication OEM / ODM Alimentations", "Fabrication OEM / ODM Éclairage LED", "Garantie / Autre demande"],
      es: ["Distribución / Mayorista PSU", "Proyecto / Distribución LED", "Fabricación OEM / ODM PSU", "Fabricación OEM / ODM LED", "Garantía / Otras consultas"],
      it: ["Distribuzione / Ingrosso PSU", "Progetto / Distribuzione LED", "Produzione OEM / ODM PSU", "Produzione OEM / ODM LED", "Garanzia / Altre richieste"]
    },
    oemMode: {
      en: ["OEM White-Label (Existing Platform)", "ODM Joint R&D & Custom Design", "System Integrator / Industrial Tender", "Co-Branding / Custom Packaging"],
      ja: ["OEM ブランド受託（既存プラットフォーム）", "ODM 共同開発・構造設計", "SI / 法人・官公庁案件", "コラボブランド / 特注パッケージ"],
      de: ["OEM White-Label (Bestehende Plattform)", "ODM Gemeinsame Entwicklung", "Systemintegrator / Ausschreibung", "Co-Branding / Sonderverpackung"],
      fr: ["OEM Marque Blanche", "ODM Co-développement", "Intégrateur / Appel d'offres", "Co-Branding / Packaging sur mesure"],
      es: ["OEM Marca Blanca", "ODM I+D Conjunto", "Integrador / Licitación", "Co-Branding / Empaque a medida"],
      it: ["OEM White-Label", "ODM Ricerca e Sviluppo", "System Integrator / Gare", "Co-Branding / Packaging su misura"]
    },
    oemMoq: {
      en: ["Under 500 units (Sample / Pilot)", "500 – 2,000 units", "2,000 – 5,000 units", "5,000+ units (Mass Production)"],
      ja: ["500台未満（サンプル・試作）", "500 – 2,000台", "2,000 – 5,000台", "5,000台以上（量産）"],
      de: ["Unter 500 Stk. (Muster / Pilot)", "500 – 2.000 Stk.", "2.000 – 5.000 Stk.", "5.000+ Stk. (Serienfertigung)"],
      fr: ["Moins de 500 unités (Échantillon)", "500 – 2 000 unités", "2 000 – 5 000 unités", "5 000+ unités (Production masse)"],
      es: ["Menos de 500 uds. (Muestra)", "500 – 2,000 uds.", "2,000 – 5,000 uds.", "5,000+ uds. (Producción masiva)"],
      it: ["Meno di 500 pz. (Campione)", "500 – 2.000 pz.", "2.000 – 5.000 pz.", "5.000+ pz. (Produzione di massa)"]
    },
    oemCert: {
      en: ["Taiwan BSMI (PSU R38256 / LED R51384)", "Europe CE / ErP / RoHS", "North America UL / FCC", "Japan PSE", "Multi-Region Certifications (Specify below)"],
      ja: ["台湾 BSMI (電源 R38256 / LED R51384)", "欧州 CE / ErP / RoHS", "北米 UL / FCC", "日本 PSE", "複数地域認証（下記にご記入）"],
      de: ["Taiwan BSMI (PSU R38256 / LED R51384)", "Europa CE / ErP / RoHS", "Nordamerika UL / FCC", "Japan PSE", "Multi-Regionen (Unten angeben)"],
      fr: ["Taïwan BSMI (PSU R38256 / LED R51384)", "Europe CE / ErP / RoHS", "Amérique du Nord UL / FCC", "Japon PSE", "Multi-régions (Préciser ci-dessous)"],
      es: ["Taiwán BSMI (PSU R38256 / LED R51384)", "Europa CE / ErP / RoHS", "Norteamérica UL / FCC", "Japón PSE", "Multirregión (Especificar abajo)"],
      it: ["Taiwan BSMI (PSU R38256 / LED R51384)", "Europa CE / ErP / RoHS", "Nord America UL / FCC", "Giappone PSE", "Multi-regione (Specificare sotto)"]
    },
    oemLead: {
      en: ["Within 30 days (Urgent / Standard)", "45 – 60 days (Standard Custom)", "Quarterly Batch Delivery", "Early Evaluation / Flexible"],
      ja: ["30日以内（急ぎ・標準仕様）", "45 – 60日（標準カスタム生産）", "四半期ごとの分納", "事前検討・柔軟に相談"],
      de: ["Innerhalb 30 Tage (Eilig / Standard)", "45 – 60 Tage (Standard-Custom)", "Quartalsweise Teillieferung", "Vorabprüfung / Flexibel"],
      fr: ["Sous 30 jours (Urgent / Standard)", "45 – 60 jours (Sur mesure)", "Livraison trimestrielle", "Évaluation / Flexible"],
      es: ["En 30 días (Urgente / Estándar)", "45 – 60 días (Personalizado)", "Entregas trimestrales", "Evaluación / Flexible"],
      it: ["Entro 30 giorni (Urgente / Standard)", "45 – 60 giorni (Custom standard)", "Consegne trimestrali", "Valutazione / Flessibile"]
    }
  };

  const PLACEHOLDERS = {
    regName: { en: "Enter your full name", ja: "お名前をご入力ください", de: "Ihr vollständiger Name", fr: "Votre nom complet", es: "Ingrese su nombre", it: "Inserisci il tuo nome" },
    regSerial: { en: "e.g. KQ26G3850W012345", ja: "例：KQ26G3850W012345", de: "z.B. KQ26G3850W012345", fr: "ex. KQ26G3850W012345", es: "ej. KQ26G3850W012345", it: "es. KQ26G3850W012345" },
    regChannel: { en: "Retailer / Amazon / Official Store", ja: "購入店舗 / Amazon / 公式ストア", de: "Händler / Amazon / Online-Shop", fr: "Revendeur / Amazon / Boutique", es: "Tienda / Amazon / Distribuidor", it: "Rivenditore / Amazon / Store" },
    regInvoice: { en: "e.g. INV-12345678", ja: "例：INV-12345678", de: "z.B. RE-12345678", fr: "ex. FAC-12345678", es: "ej. FAC-12345678", it: "es. FAT-12345678" },
    rmaName: { en: "Enter your name", ja: "申請者氏名", de: "Ihr Name", fr: "Votre nom", es: "Su nombre", it: "Il tuo nome" },
    rmaModel: { en: "e.g. Silent G3 850W / S/N...", ja: "例：Silent G3 850W / S/N...", de: "z.B. Silent G3 850W / S/N...", fr: "ex. Silent G3 850W / S/N...", es: "ej. Silent G3 850W / S/N...", it: "es. Silent G3 850W / S/N..." },
    rmaDesc: { en: "Describe the issue and provide your return shipping address...", ja: "故障症状と返送先ご住所をご記入ください...", de: "Fehler beschreiben und Rücksendeadresse angeben...", fr: "Décrivez la panne et indiquez votre adresse de retour...", es: "Describa el problema e indique su dirección de retorno...", it: "Descrivi il problema e indica l'indirizzo di reso..." },
    inqName: { en: "Contact person & company name", ja: "ご担当者様名・貴社名", de: "Ansprechpartner & Firmenname", fr: "Contact & nom de société", es: "Contacto y nombre de empresa", it: "Referente e nome azienda" },
    inqSerial: { en: "e.g. Silent G3 850W / 500 units or 42W Panel", ja: "例：Silent G3 850W / 500台 または 42Wパネル", de: "z.B. Silent G3 850W / 500 Stk.", fr: "ex. Silent G3 850W / 500 unités", es: "ej. Silent G3 850W / 500 uds.", it: "es. Silent G3 850W / 500 pz." },
    inqMsg: { en: "Describe your required specs, channel type, or OEM details...", ja: "ご希望の仕様、販売形態、OEM詳細をご記入ください...", de: "Gewünschte Spezifikationen oder OEM-Details...", fr: "Précisez vos besoins, canal de vente ou détails OEM...", es: "Indique especificaciones requeridas o detalles OEM...", it: "Specifica requisiti tecnici, canale o dettagli OEM..." }
  };

  // Global Sales Network Card Translations (for #panel-buy cards)
  const SALES_CARDS = {
    "立光科技": {
      en: ["TAIWAN DISTRIBUTOR", "Krone Tech (立光科技)", "Authorized Taiwan PC component & PSU distributor offering genuine Kiss Quiet stock and support."],
      ja: ["台湾正規代理店", "Krone Tech（立光科技）", "台湾正規PCパーツ・電源代理店。Kiss Quiet純正品の在庫供給とサポートを提供。"],
      de: ["TAIWAN-DISTRIBUTOR", "Krone Tech", "Autorisierter PC-Komponenten- und Netzteil-Distributor in Taiwan."],
      fr: ["DISTRIBUTEUR TAÏWAN", "Krone Tech", "Distributeur taïwanais agréé de composants PC et d'alimentations Kiss Quiet."],
      es: ["DISTRIBUIDOR TAIWÁN", "Krone Tech", "Distribuidor autorizado en Taiwán de componentes PC y fuentes Kiss Quiet."],
      it: ["DISTRIBUTORE TAIWAN", "Krone Tech", "Distributore autorizzato a Taiwan per componenti PC e alimentatori Kiss Quiet."]
    },
    "鈞嵐企業": {
      en: ["TAIWAN DISTRIBUTOR", "Aibo / Jiun-Lan (鈞嵐企業)", "Authorized Taiwan peripheral & PSU distributor providing genuine Kiss Quiet distribution nationwide."],
      ja: ["台湾正規代理店", "Aibo / 鈞嵐企業", "台湾正規PC周辺機器・電源代理店。全土への純正品流通を担当。"],
      de: ["TAIWAN-DISTRIBUTOR", "Aibo / Jiun-Lan", "Autorisierter Distributor für PC-Peripherie und Netzteile in Taiwan."],
      fr: ["DISTRIBUTEUR TAÏWAN", "Aibo / Jiun-Lan", "Distributeur agréé de périphériques et alimentations Kiss Quiet à Taïwan."],
      es: ["DISTRIBUIDOR TAIWÁN", "Aibo / Jiun-Lan", "Distribuidor autorizado en Taiwán de periféricos y fuentes Kiss Quiet."],
      it: ["DISTRIBUTORE TAIWAN", "Aibo / Jiun-Lan", "Distributore autorizzato a Taiwan per periferiche e alimentatori Kiss Quiet."]
    },
    "欣亞數位": {
      en: ["PHYSICAL RETAIL · NATIONWIDE", "Sinya Digital (欣亞數位)", "Genuine Kiss Quiet PSUs available via Sinya online configurator and retail stores across Taiwan."],
      ja: ["正規実店舗・全土展開", "Sinya Digital（欣亞數位）", "オンライン見積りおよび台湾全土の店舗にてKiss Quiet電源を取扱い。"],
      de: ["FACHHANDEL · LANDESWEIT", "Sinya Digital", "Original Kiss Quiet Netzteile online und in allen Filialen in Taiwan erhältlich."],
      fr: ["MAGASINS PHYSIQUES · NATIONAL", "Sinya Digital", "Alimentations Kiss Quiet disponibles en ligne et dans tous les magasins Sinya à Taïwan."],
      es: ["TIENDAS FÍSICAS · NACIONAL", "Sinya Digital", "Fuentes Kiss Quiet originales disponibles en configurador online y tiendas de todo Taiwán."],
      it: ["NEGOZI FISICI · NAZIONALE", "Sinya Digital", "Alimentatori Kiss Quiet disponibili online e nei negozi Sinya in tutta Taiwan."]
    },
    "YOYO 3C": {
      en: ["PHYSICAL RETAIL", "YOYO 3C", "Authorized Taiwan 3C & PC hardware retail store offering Kiss Quiet PSUs and system builds."],
      ja: ["正規取扱店舗", "YOYO 3C", "Kiss Quiet電源の店頭販売と自作PC相談に対応。"],
      de: ["FACHHANDEL", "YOYO 3C", "Autorisiertes PC-Hardware-Fachgeschäft für Kiss Quiet Netzteile."],
      fr: ["MAGASIN AGRÉÉ", "YOYO 3C", "Magasin informatique agréé proposant les alimentations Kiss Quiet."],
      es: ["TIENDA AUTORIZADA", "YOYO 3C", "Tienda autorizada de hardware PC con stock de fuentes Kiss Quiet."],
      it: ["NEGOZIO AUTORIZZATO", "YOYO 3C", "Negozio hardware autorizzato con alimentatori Kiss Quiet disponibili."]
    },
    "小白的生活工場": {
      en: ["PHYSICAL & ONLINE RETAIL", "XiaoBai PC Studio (小白的生活工場)", "Renowned Taiwan PC DIY & cooling specialist offering in-store pickup and online orders."],
      ja: ["正規実店舗・EC", "小白的生活工場", "台湾の著名DIY・冷却パーツ専門店。店頭受取と通販に対応。"],
      de: ["FACHHANDEL & ONLINE", "XiaoBai PC Studio", "Bekannter PC-DIY- und Kühlspezialist in Taiwan mit Abholung und Online-Shop."],
      fr: ["MAGASIN & EN LIGNE", "XiaoBai PC Studio", "Spécialiste DIY PC taïwanais proposant retrait en magasin et vente en ligne."],
      es: ["TIENDA FÍSICA Y ONLINE", "XiaoBai PC Studio", "Especialista en PC DIY y refrigeración en Taiwán con retiro en tienda."],
      it: ["NEGOZIO FISICO E ONLINE", "XiaoBai PC Studio", "Specialista PC DIY a Taiwan con ritiro in negozio e shop online."]
    },
    "超頻電腦": {
      en: ["PHYSICAL & ONLINE RETAIL", "OCPC DIY (超頻電腦)", "Authorized PC hardware retailer in Taiwan providing Kiss Quiet PSUs and custom builds."],
      ja: ["正規実店舗・EC", "超頻電腦 (OCPC)", "台湾の正規PCハードウェア販売店。"],
      de: ["FACHHANDEL & ONLINE", "OCPC DIY", "Autorisierter PC-Hardware-Händler in Taiwan."],
      fr: ["MAGASIN & EN LIGNE", "OCPC DIY", "Revendeur matériel PC agréé à Taïwan."],
      es: ["TIENDA FÍSICA Y ONLINE", "OCPC DIY", "Minorista autorizado de hardware PC en Taiwán."],
      it: ["NEGOZIO FISICO E ONLINE", "OCPC DIY", "Rivenditore hardware PC autorizzato a Taiwan."]
    },
    "德源電腦": {
      en: ["PHYSICAL & ONLINE RETAIL", "MyPC / Deyuan (德源電腦)", "Taiwan PC DIY store and online configurator offering genuine Kiss Quiet power supplies."],
      ja: ["正規実店舗・EC", "德源電腦 (MyPC)", "台湾の著名PCパーツ店・オンライン見積りサイト。"],
      de: ["FACHHANDEL & ONLINE", "MyPC / Deyuan", "PC-DIY-Fachgeschäft und Online-Konfigurator in Taiwan."],
      fr: ["MAGASIN & EN LIGNE", "MyPC / Deyuan", "Boutique PC DIY et configurateur en ligne à Taïwan."],
      es: ["TIENDA FÍSICA Y ONLINE", "MyPC / Deyuan", "Tienda PC DIY y plataforma online en Taiwán."],
      it: ["NEGOZIO FISICO E ONLINE", "MyPC / Deyuan", "Negozio PC DIY e configuratore online a Taiwan."]
    },
    "逸安資訊": {
      en: ["PHYSICAL RETAIL · TAICHUNG", "YiAn Info (逸安資訊)", "Taichung PC DIY & custom assembly store stocking genuine Kiss Quiet power supplies."],
      ja: ["正規実店舗・台中", "逸安資訊", "台中のPCパーツ・組立専門店。"],
      de: ["FACHHANDEL · TAICHUNG", "YiAn Info", "PC-DIY- und Montagefachgeschäft in Taichung."],
      fr: ["MAGASIN · TAICHUNG", "YiAn Info", "Boutique d'assemblage PC à Taichung proposant Kiss Quiet."],
      es: ["TIENDA · TAICHUNG", "YiAn Info", "Tienda de armado PC en Taichung con stock Kiss Quiet."],
      it: ["NEGOZIO · TAICHUNG", "YiAn Info", "Negozio PC DIY a Taichung con alimentatori Kiss Quiet."]
    },
    "聯太電腦實業股份有限公司": {
      en: ["PHYSICAL RETAIL", "LianTai Computer (聯太電腦)", "Authorized Taiwan PC hardware & system integration retailer stocking Kiss Quiet PSUs."],
      ja: ["正規取扱店舗", "聯太電腦実業", "台湾の正規PCハードウェア・システム統合販売店。"],
      de: ["FACHHANDEL", "LianTai Computer", "Autorisierter PC-Hardware- und Systemintegrator in Taiwan."],
      fr: ["MAGASIN AGRÉÉ", "LianTai Computer", "Revendeur matériel informatique et intégrateur agréé à Taïwan."],
      es: ["TIENDA AUTORIZADA", "LianTai Computer", "Distribuidor autorizado de hardware e integración de sistemas en Taiwán."],
      it: ["NEGOZIO AUTORIZZATO", "LianTai Computer", "Rivenditore hardware e system integrator autorizzato a Taiwan."]
    },
    // South Korea, Japan, APAC, Europe, Americas, Africa, Oceania
    "KC 安規支援 · Coupang KR / Danawa / Compuzone 合作對接": {
      en: ["SOUTH KOREA · CHANNEL & DISTRIBUTION", "KC Certified · Coupang KR / Danawa / Compuzone Ready", "Supporting Korea KC safety certification and Korean localized packaging for PC DIY distributors and e-commerce."],
      ja: ["韓国・代理店およびEC展開", "KC認証対応 · Coupang KR / Danawa / Compuzone 連携", "韓国KC電気安全認証および韓国語パッケージに対応。PC DIY代理店・ECパートナーを募集中。"],
      de: ["SÜDKOREA · VERTRIEB", "KC-Zertifiziert · Coupang KR / Danawa / Compuzone", "Unterstützt KC-Sicherheitszertifizierung und koreanische Verpackungen für Distributoren."],
      fr: ["CORÉE DU SUD · DISTRIBUTION", "Certifié KC · Coupang KR / Danawa / Compuzone", "Certification coréenne KC et packaging localisé pour distributeurs et e-commerce."],
      es: ["COREA DEL SUR · DISTRIBUCIÓN", "Certificación KC · Coupang KR / Danawa / Compuzone", "Soporte de certificación KC y empaque en coreano para distribuidores PC DIY."],
      it: ["COREA DEL SUD · DISTRIBUZIONE", "Certificato KC · Coupang KR / Danawa / Compuzone", "Certificazione KC e packaging localizzato per distributori e e-commerce."]
    },
    "Global Export Team — South Korea": {
      en: ["EXPORT DESK · KOREA", "Global Export Team — South Korea", "Email: sales@kissquiet.com.tw<br />Tel: +886-2-8970-1320 (Container & OEM supply for AIBARZA / SILENT G3 / GX3)"],
      ja: ["韓国輸出窓口", "Global Export Team — South Korea", "Email: sales@kissquiet.com.tw<br />Tel: +886-2-8970-1320（AIBARZA / SILENT G3 / GX3 コンテナ・OEM出荷対応）"],
      de: ["EXPORT-DESK · KOREA", "Global Export Team — South Korea", "E-Mail: sales@kissquiet.com.tw<br />Tel.: +886-2-8970-1320 (Container- & OEM-Lieferung)"],
      fr: ["BUREAU EXPORT · CORÉE", "Global Export Team — South Korea", "E-mail : sales@kissquiet.com.tw<br />Tél. : +886-2-8970-1320 (Approvisionnement OEM & conteneurs)"],
      es: ["EXPORTACIÓN · COREA", "Global Export Team — South Korea", "Correo: sales@kissquiet.com.tw<br />Tel.: +886-2-8970-1320 (Suministro OEM y contenedores)"],
      it: ["UFFICIO EXPORT · COREA", "Global Export Team — South Korea", "Email: sales@kissquiet.com.tw<br />Tel.: +886-2-8970-1320 (Forniture OEM e container)"]
    },
    "PSE 安規認證 · Amazon JP / 樂天 / 秋葉原 DIY 經銷對接": {
      en: ["JAPAN · MARKET & CHANNELS", "PSE Certified · Amazon JP / Rakuten / Akihabara DIY", "100% Japanese 105°C capacitors and quiet FDB fans tailored for Japan's silent PC and commercial LED market."],
      ja: ["日本市場・販売パートナー", "PSE認証取得 · Amazon JP / 楽天市場 / 秋葉原DIY代理店対応", "105°C日本製コンデンサ100%・静音FDBファン採用。日本の静音PC市場・省エネLED照明向けに正規代理店を募集中。"],
      de: ["JAPAN · MARKT & VERTRIEB", "PSE-Zertifiziert · Amazon JP / Rakuten / Akihabara", "100% japanische 105°C-Kondensatoren und leise FDB-Lüfter für den japanischen Markt."],
      fr: ["JAPON · MARCHÉ & RÉSEAU", "Certifié PSE · Amazon JP / Rakuten / Akihabara", "Condensateurs japonais 105°C et ventilateurs FDB silencieux adaptés au marché japonais."],
      es: ["JAPÓN · MERCADO Y CANALES", "Certificación PSE · Amazon JP / Rakuten / Akihabara", "Condensadores japoneses 105°C y ventiladores FDB silenciosos ideales para Japón."],
      it: ["GIAPPONE · MERCATO E CANALI", "Certificato PSE · Amazon JP / Rakuten / Akihabara", "Condensatori giapponesi 105°C e ventole FDB silenziose per il mercato giapponese."]
    },
    "Global Export Team — Japan": {
      en: ["EXPORT DESK · JAPAN", "Global Export Team — Japan", "Email: sales@kissquiet.com.tw<br />Tel: +886-2-8970-1320 (PSE compliance docs & review samples available)"],
      ja: ["日本輸出窓口", "Global Export Team — Japan", "Email: sales@kissquiet.com.tw<br />Tel: +886-2-8970-1320（PSE適合書類・レビュー用サンプル提供可）"],
      de: ["EXPORT-DESK · JAPAN", "Global Export Team — Japan", "E-Mail: sales@kissquiet.com.tw<br />Tel.: +886-2-8970-1320 (PSE-Dokumente & Testmuster)"],
      fr: ["BUREAU EXPORT · JAPON", "Global Export Team — Japan", "E-mail : sales@kissquiet.com.tw<br />Tél. : +886-2-8970-1320 (Documents PSE & échantillons)"],
      es: ["EXPORTACIÓN · JAPÓN", "Global Export Team — Japan", "Correo: sales@kissquiet.com.tw<br />Tel.: +886-2-8970-1320 (Documentación PSE y muestras)"],
      it: ["UFFICIO EXPORT · GIAPPONE", "Global Export Team — Japan", "Email: sales@kissquiet.com.tw<br />Tel.: +886-2-8970-1320 (Documenti PSE e campioni test)"]
    },
    "新加坡 · 馬來西亞 · 泰國 · 越南 · 香港": {
      en: ["SOUTHEAST ASIA & APAC", "Singapore · Malaysia · Thailand · Vietnam · Hong Kong", "Expanding via Shopee Regional, Lazada, and IT malls with multi-region power cords (UK/EU/US/AU) and regional support."],
      ja: ["東南アジア・APAC", "シンガポール・マレーシア・タイ・ベトナム・香港", "Shopee・Lazadaおよび現地PCモールで展開。各国電源コード（UK/EU/US/AU）に対応。"],
      de: ["SÜDOSTASIEN & APAC", "Singapur · Malaysia · Thailand · Vietnam · Hongkong", "Vertrieb über Shopee, Lazada und IT-Malls inkl. regionaler Netzkabel (UK/EU/US/AU)."],
      fr: ["ASIE DU SUD-EST & APAC", "Singapour · Malaisie · Thaïlande · Vietnam · Hong Kong", "Présence sur Shopee, Lazada et revendeurs IT locaux avec cordons UK/EU/US/AU."],
      es: ["SUDESTE ASIÁTICO Y APAC", "Singapur · Malasia · Tailandia · Vietnam · Hong Kong", "Presencia en Shopee, Lazada y tiendas IT con cables de alimentación regionales."],
      it: ["SUD-EST ASIATICO E APAC", "Singapore · Malesia · Thailandia · Vietnam · Hong Kong", "Presente su Shopee, Lazada e centri IT con cavi alimentazione regionali."]
    },
    "APAC Regional Sales Desk": {
      en: ["APAC DISTRIBUTORS", "APAC Regional Sales Desk", "Email: sales@kissquiet.com.tw ｜ System integrators & wholesalers welcome to request dealer price lists."],
      ja: ["APAC 代理店募集", "APAC Regional Sales Desk", "Email: sales@kissquiet.com.tw ｜ SI企業・卸売業者様向け価格表をご用意しております。"],
      de: ["APAC-VERTRIEB", "APAC Regional Sales Desk", "E-Mail: sales@kissquiet.com.tw ｜ Händlerpreislisten für Systemintegratoren & Großhändler."],
      fr: ["DISTRIBUTEURS APAC", "APAC Regional Sales Desk", "E-mail : sales@kissquiet.com.tw ｜ Tarifs revendeurs disponibles sur demande."],
      es: ["DISTRIBUIDORES APAC", "APAC Regional Sales Desk", "Correo: sales@kissquiet.com.tw ｜ Solicite listas de precios mayoristas."],
      it: ["DISTRIBUTORI APAC", "APAC Regional Sales Desk", "Email: sales@kissquiet.com.tw ｜ Listini B2B disponibili per integratori e grossisti."]
    },
    "CE / TÜV-GS / ErP Lot 6 全規認證支援": {
      en: ["GERMANY · ECO HERITAGE", "CE / TÜV-GS / ErP Lot 6 Full Compliance", "Born from German ECO & silent engineering philosophy. All ATX 3.1 PSUs meet 230V EU efficiency standards; recruiting DACH distributors."],
      ja: ["ドイツ・ECO理念発祥", "CE / TÜV-GS / ErP Lot 6 完全適合", "ドイツのECO省エネ・静音思想を継承。230V欧州規格対応、ドイツ・DACH地域の代理店を募集。"],
      de: ["DEUTSCHLAND · ECO-HERKUNFT", "CE / TÜV-GS / ErP Lot 6 Vollzertifiziert", "Inspiriert von deutscher ECO- & Silent-Technik. Alle ATX 3.1 Netzteile erfüllen 230V EU-Standards. DACH-Distributoren gesucht."],
      fr: ["ALLEMAGNE · HÉRITAGE ECO", "Conformité CE / TÜV-GS / ErP Lot 6", "Issu de la philosophie ECO allemande. Alimentations 230V conformes UE ; recrutement de distributeurs DACH."],
      es: ["ALEMANIA · FILOSOFÍA ECO", "Cumplimiento CE / TÜV-GS / ErP Lot 6", "Inspirado en ingeniería ECO alemana. Fuentes ATX 3.1 de 230V para distribuidores DACH."],
      it: ["GERMANIA · ORIGINE ECO", "Conformità CE / TÜV-GS / ErP Lot 6", "Nato dalla filosofia ECO tedesca. Alimentatori 230V conformi UE; cerchiamo distributori DACH."]
    },
    "英國 UK · 法國 FR · 西班牙 ES · 荷蘭 NL · 義大利 IT": {
      en: ["WESTERN EUROPE", "UK · France · Spain · Netherlands · Italy", "Supporting Amazon EU, European PC system integrators, and commercial LED contractors under RoHS / REACH / CE."],
      ja: ["西欧販売ネットワーク", "イギリス · フランス · スペイン · オランダ · イタリア", "Amazon EU・欧州SI・法人LED照明案件に対応（RoHS / REACH / CE適合）。"],
      de: ["WESTEUROPA · VERTRIEB", "UK · Frankreich · Spanien · Niederlande · Italien", "Für Amazon EU, europäische PC-Integratoren und Gewerbe-LED-Projekte nach RoHS / REACH / CE."],
      fr: ["EUROPE DE L'OUEST", "Royaume-Uni · France · Espagne · Pays-Bas · Italie", "Pour Amazon EU, intégrateurs PC européens et projets LED professionnels (RoHS / REACH / CE)."],
      es: ["EUROPA OCCIDENTAL", "Reino Unido · Francia · España · Países Bajos · Italia", "Para Amazon EU, integradores PC europeos y contratistas LED bajo RoHS / REACH / CE."],
      it: ["EUROPA OCCIDENTALE", "Regno Unito · Francia · Spagna · Paesi Bassi · Italia", "Per Amazon EU, system integrator europei e progetti LED (RoHS / REACH / CE)."]
    },
    "EMEA Distribution Desk": {
      en: ["EMEA EXPORT DESK", "EMEA Distribution Desk", "Email: sales@kissquiet.com.tw ｜ Tel: +886-2-8970-1320 (230V EU documentation & direct dispatch)"],
      ja: ["EMEA 輸出窓口", "EMEA Distribution Desk", "Email: sales@kissquiet.com.tw ｜ Tel: +886-2-8970-1320（230V EU認証書類対応）"],
      de: ["EMEA EXPORT-DESK", "EMEA Distribution Desk", "E-Mail: sales@kissquiet.com.tw ｜ Tel.: +886-2-8970-1320 (230V EU-Dokumentation)"],
      fr: ["BUREAU DISTRIBUTION EMEA", "EMEA Distribution Desk", "E-mail : sales@kissquiet.com.tw ｜ Tél. : +886-2-8970-1320"],
      es: ["DISTRIBUCIÓN EMEA", "EMEA Distribution Desk", "Correo: sales@kissquiet.com.tw ｜ Tel.: +886-2-8970-1320"],
      it: ["DISTRIBUZIONE EMEA", "EMEA Distribution Desk", "Email: sales@kissquiet.com.tw ｜ Tel.: +886-2-8970-1320"]
    },
    "美國 USA · 加拿大 Canada（UL / cUL / FCC / 80 PLUS®）": {
      en: ["NORTH AMERICA", "USA · Canada (UL / cUL / FCC / 80 PLUS®)", "Certified for 115V 80 PLUS® Gold / Dual-Titanium & UL/FCC. Open for US/CA distributors, Newegg / Amazon & SI partnerships."],
      ja: ["北米市場展開", "アメリカ · カナダ（UL / cUL / FCC / 80 PLUS®）", "115V 80 PLUS®およびUL/FCC認証対応。北米代理店・Newegg/Amazon・SI協業を募集。"],
      de: ["NORDAMERIKA", "USA · Kanada (UL / cUL / FCC / 80 PLUS®)", "Zertifiziert für 115V 80 PLUS® & UL/FCC. Offen für US/CA-Distributoren und Newegg/Amazon-Partner."],
      fr: ["AMÉRIQUE DU NORD", "États-Unis · Canada (UL / cUL / FCC / 80 PLUS®)", "Certifié 115V 80 PLUS® & UL/FCC. Partenariats distributeurs, Newegg / Amazon & intégrateurs."],
      es: ["NORTEAMÉRICA", "EE. UU. · Canadá (UL / cUL / FCC / 80 PLUS®)", "Certificado 115V 80 PLUS® y UL/FCC para distribuidores en EE. UU. y Canadá."],
      it: ["NORD AMERICA", "USA · Canada (UL / cUL / FCC / 80 PLUS®)", "Certificato 115V 80 PLUS® e UL/FCC per distributori USA/Canada e partner SI."]
    },
    "Americas Sales Desk": {
      en: ["AMERICAS EXPORT DESK", "Americas Sales Desk", "Email: sales@kissquiet.com.tw ｜ Tel: +886-2-8970-1320"],
      ja: ["米州輸出窓口", "Americas Sales Desk", "Email: sales@kissquiet.com.tw ｜ Tel: +886-2-8970-1320"],
      de: ["AMERIKA EXPORT-DESK", "Americas Sales Desk", "E-Mail: sales@kissquiet.com.tw ｜ Tel.: +886-2-8970-1320"],
      fr: ["BUREAU AMÉRIQUES", "Americas Sales Desk", "E-mail : sales@kissquiet.com.tw ｜ Tél. : +886-2-8970-1320"],
      es: ["EXPORTACIÓN AMÉRICAS", "Americas Sales Desk", "Correo: sales@kissquiet.com.tw ｜ Tel.: +886-2-8970-1320"],
      it: ["UFFICIO AMERICHE", "Americas Sales Desk", "Email: sales@kissquiet.com.tw ｜ Tel.: +886-2-8970-1320"]
    },
    "墨西哥 · 巴西 · 智利 · 哥倫比亞": {
      en: ["LATIN AMERICA", "Mexico · Brazil · Chile · Colombia", "Full-range 100–240V Active PFC design built for regional power grids. Welcoming exclusive Latin American importers."],
      ja: ["中南米市場", "メキシコ · ブラジル · チリ · コロンビア", "100–240VワイドレンジActive PFC設計。中南米地域の輸入代理店を募集。"],
      de: ["LATEINAMERIKA", "Mexiko · Brasilien · Chile · Kolumbien", "Weitbereichs-100–240V Active-PFC-Design für lokale Stromnetze."],
      fr: ["AMÉRIQUE LATINE", "Mexique · Brésil · Chili · Colombie", "Conception PFC actif 100–240V adaptée aux réseaux locaux."],
      es: ["LATINOAMÉRICA", "México · Brasil · Chile · Colombia", "Diseño Active PFC 100–240V para redes eléctricas regionales. Buscamos importadores exclusivos."],
      it: ["AMERICA LATINA", "Messico · Brasile · Cile · Colombia", "Design Active PFC 100–240V per reti elettriche locali."]
    },
    "南非 South Africa · 埃及 Egypt · 北非與東非市場": {
      en: ["AFRICA", "South Africa · Egypt · North & East Africa", "Wide-voltage 100–240V stability and high-temp thermal engineering suited for African grids and climates."],
      ja: ["アフリカ地域", "南アフリカ · エジプト · 北・東アフリカ市場", "100–240V広域電圧対応と高耐熱設計。地域代理店・SIパートナーを募集。"],
      de: ["AFRIKA", "Südafrika · Ägypten · Nord- & Ostafrika", "100–240V Weitspannungsdesign und Hitzebeständigkeit für afrikanische Märkte."],
      fr: ["AFRIQUE", "Afrique du Sud · Égypte · Afrique du Nord & de l'Est", "Stabilité 100–240V et dissipation haute température adaptées aux réseaux locaux."],
      es: ["ÁFRICA", "Sudáfrica · Egipto · Norte y Este de África", "Estabilidad 100–240V y diseño térmico de alta temperatura para distribuidores regionales."],
      it: ["AFRICA", "Sudafrica · Egitto · Nord e Est Africa", "Stabilità 100–240V e raffreddamento per alte temperature."]
    },
    "Global Export Team — Africa": {
      en: ["AFRICA EXPORT DESK", "Global Export Team — Africa", "Email: sales@kissquiet.com.tw ｜ Tel: +886-2-8970-1320"],
      ja: ["アフリカ輸出窓口", "Global Export Team — Africa", "Email: sales@kissquiet.com.tw ｜ Tel: +886-2-8970-1320"],
      de: ["AFRIKA EXPORT-DESK", "Global Export Team — Africa", "E-Mail: sales@kissquiet.com.tw ｜ Tel.: +886-2-8970-1320"],
      fr: ["BUREAU EXPORT AFRIQUE", "Global Export Team — Africa", "E-mail : sales@kissquiet.com.tw ｜ Tél. : +886-2-8970-1320"],
      es: ["EXPORTACIÓN ÁFRICA", "Global Export Team — Africa", "Correo: sales@kissquiet.com.tw ｜ Tel.: +886-2-8970-1320"],
      it: ["UFFICIO EXPORT AFRICA", "Global Export Team — Africa", "Email: sales@kissquiet.com.tw ｜ Tel.: +886-2-8970-1320"]
    },
    "澳洲 AU · 紐西蘭 NZ · 阿聯酋 UAE · 沙烏地阿拉伯": {
      en: ["OCEANIA & MIDDLE EAST", "Australia · New Zealand · UAE · Saudi Arabia", "RCM / CB international compliance and 50°C industrial thermal rating for PC PSUs and outdoor IP66 LED lighting."],
      ja: ["オセアニア・中東市場", "オーストラリア · ニュージーランド · UAE · サウジアラビア", "RCM / CB国際認証および50°C耐熱設計。PC電源とIP66屋外LED照明の代理店を募集。"],
      de: ["OZEANIEN & NAHER OSTEN", "Australien · Neuseeland · VAE · Saudi-Arabien", "RCM / CB-Zertifizierung und 50°C-Auslegung für Netzteile und IP66-Außenleuchten."],
      fr: ["OCÉANIE & MOYEN-ORIENT", "Australie · Nouvelle-Zélande · EAU · Arabie Saoudite", "Conformité RCM / CB et tenue thermique 50°C pour alimentations PC et éclairage LED IP66."],
      es: ["OCEANÍA Y MEDIO ORIENTE", "Australia · Nueva Zelanda · EAU · Arabia Saudita", "Certificación RCM / CB y diseño térmico 50°C para fuentes PC y LED IP66."],
      it: ["OCEANIA E MEDIO ORIENTE", "Australia · Nuova Zelanda · EAU · Arabia Saudita", "Conformità RCM / CB e rating termico 50°C per alimentatori PC e fari LED IP66."]
    },
    "International Sales Desk": {
      en: ["GLOBAL EXPORT DESK", "International Sales Desk", "Email: sales@kissquiet.com.tw ｜ Tel: +886-2-8970-1320"],
      ja: ["国際輸出窓口", "International Sales Desk", "Email: sales@kissquiet.com.tw ｜ Tel: +886-2-8970-1320"],
      de: ["GLOBAL EXPORT DESK", "International Sales Desk", "E-Mail: sales@kissquiet.com.tw ｜ Tel.: +886-2-8970-1320"],
      fr: ["BUREAU EXPORT MONDIAL", "International Sales Desk", "E-mail : sales@kissquiet.com.tw ｜ Tél. : +886-2-8970-1320"],
      es: ["VENTAS INTERNACIONALES", "International Sales Desk", "Correo: sales@kissquiet.com.tw ｜ Tel.: +886-2-8970-1320"],
      it: ["UFFICIO VENDITE ESTERO", "International Sales Desk", "Email: sales@kissquiet.com.tw ｜ Tel.: +886-2-8970-1320"]
    }
  };

  // Taiwan online shopping cards (#country-tw .kq-warranty-strip a)
  const TW_ONLINE_CARDS = {
    en: [
      ["Shopee Taiwan", "Official & Authorized Stores", "SILENT G3 / GX3 Gold PSUs and full ECO LED lighting lineup with fast local shipping.", "Shop on Shopee →"],
      ["Coupang Taiwan", "Coupang Rocket Delivery", "Popular ATX 3.1 Gold PSUs (Black & White) and energy-saving LED fixtures.", "Shop on Coupang →"],
      ["momo Shopping", "momo Authorized Store", "Kiss Quiet PSUs and LED lighting with seasonal platform rewards.", "Shop on momo →"],
      ["ETMall", "ETMall Authorized Channel", "ATX 3.1 power supplies and ECO LED lighting available online.", "Shop on ETMall →"],
      ["PChome 24h", "PChome 24h Authorized", "24-hour express delivery across Taiwan for genuine PSUs and LED lighting.", "Shop on PChome →"],
      ["PXBox", "PXMart Official Online", "PXMart official e-commerce offering genuine Kiss Quiet LED lighting & PSUs.", "Shop on PXBox →"],
      ["OCPC DIY", "OCPC Online Store", "PC DIY configurator & nationwide delivery for Kiss Quiet PSUs.", "Shop on OCPC →"],
      ["MyPC Deyuan", "MyPC Online Store", "Authorized PC DIY online store with fast shipping across Taiwan.", "Shop on MyPC →"],
      ["PC Mall", "PC Mall Online", "Professional 3C & PC component platform stocking Kiss Quiet PSUs.", "Shop on PC Mall →"]
    ],
    ja: [
      ["Shopee 台湾", "公式・正規取扱ストア", "SILENT G3 / GX3 Gold電源やLED照明全シリーズを取扱い。", "Shopeeへ →"],
      ["Coupang 台湾", "ロケット配送チャネル", "人気のATX 3.1 Gold電源（黒・白）とLED照明を迅速配送。", "Coupangへ →"],
      ["momo ショッピング", "momo 正規取扱館", "電源ユニット・LED照明を取扱い。", "momoへ →"],
      ["ETMall 東森購物", "公式認定チャネル", "ATX 3.1電源と省エネLED照明をオンライン販売。", "ETMallへ →"],
      ["PChome 24h", "PChome 24h 正規取扱", "24時間スピード配送に対応。", "PChomeへ →"],
      ["PXBox 全電商", "全聯公式オンライン", "純正LED照明および電源を取扱い。", "PXBoxへ →"],
      ["超頻電腦 OCPC", "OCPC オンラインストア", "PC DIY見積りと全国配送に対応。", "OCPCへ →"],
      ["德源電腦 MyPC", "MyPC オンラインストア", "純正電源ユニットの迅速出荷に対応。", "MyPCへ →"],
      ["PC Mall 速易購", "PC Mall オンライン", "PCパーツ専門オンラインストア。", "PC Mallへ →"]
    ],
    de: [
      ["Shopee Taiwan", "Offizieller & Autorisierter Shop", "SILENT G3 / GX3 Gold Netzteile & komplettes LED-Sortiment.", "Zu Shopee →"],
      ["Coupang Taiwan", "Coupang Rocket Delivery", "ATX 3.1 Gold Netzteile & LED-Leuchten mit Schnellversand.", "Zu Coupang →"],
      ["momo Shopping", "Autorisierter momo-Shop", "Kiss Quiet Netzteile und LED-Beleuchtung.", "Zu momo →"],
      ["ETMall", "Autorisierter ETMall-Kanal", "ATX 3.1 Netzteile & ECO LED-Beleuchtung online.", "Zu ETMall →"],
      ["PChome 24h", "PChome 24h Autorisiert", "24-Stunden-Expresslieferung in Taiwan.", "Zu PChome →"],
      ["PXBox", "PXMart Online-Shop", "Original Kiss Quiet LEDs & Netzteile.", "Zu PXBox →"],
      ["OCPC DIY", "OCPC Online-Shop", "PC-DIY-Konfigurator und Versand.", "Zu OCPC →"],
      ["MyPC Deyuan", "MyPC Online-Shop", "Autorisierter PC-DIY-Online-Shop.", "Zu MyPC →"],
      ["PC Mall", "PC Mall Online", "3C- & PC-Komponenten-Plattform.", "Zu PC Mall →"]
    ],
    fr: [
      ["Shopee Taïwan", "Boutiques Officielles & Agréées", "Alimentations SILENT G3 / GX3 Gold et gamme LED complète.", "Voir sur Shopee →"],
      ["Coupang Taïwan", "Livraison Coupang Rocket", "Alimentations ATX 3.1 Gold et luminaires LED.", "Voir sur Coupang →"],
      ["momo Shopping", "Boutique Agréée momo", "Alimentations et éclairage LED Kiss Quiet.", "Voir sur momo →"],
      ["ETMall", "Canal Agréé ETMall", "Alimentations ATX 3.1 et éclairage LED en ligne.", "Voir sur ETMall →"],
      ["PChome 24h", "PChome 24h Agréé", "Livraison express 24h à Taïwan.", "Voir sur PChome →"],
      ["PXBox", "Boutique en ligne PXMart", "Produits LED et alimentations Kiss Quiet.", "Voir sur PXBox →"],
      ["OCPC DIY", "Boutique en ligne OCPC", "Configurateur PC DIY et livraison nationale.", "Voir sur OCPC →"],
      ["MyPC Deyuan", "Boutique en ligne MyPC", "Boutique PC DIY agréée à Taïwan.", "Voir sur MyPC →"],
      ["PC Mall", "PC Mall en ligne", "Plateforme composants PC et 3C.", "Voir sur PC Mall →"]
    ],
    es: [
      ["Shopee Taiwán", "Tiendas Oficiales y Autorizadas", "Fuentes SILENT G3 / GX3 Gold y toda la línea LED.", "Ir a Shopee →"],
      ["Coupang Taiwán", "Envío Coupang Rocket", "Fuentes ATX 3.1 Gold e iluminación LED con envío rápido.", "Ir a Coupang →"],
      ["momo Shopping", "Tienda Autorizada momo", "Fuentes Kiss Quiet e iluminación LED.", "Ir a momo →"],
      ["ETMall", "Canal Autorizado ETMall", "Fuentes ATX 3.1 e iluminación LED online.", "Ir a ETMall →"],
      ["PChome 24h", "PChome 24h Autorizado", "Entrega rápida en 24 horas en Taiwán.", "Ir a PChome →"],
      ["PXBox", "Tienda Online PXMart", "Iluminación LED y fuentes originales.", "Ir a PXBox →"],
      ["OCPC DIY", "Tienda Online OCPC", "Configurador PC DIY y envíos.", "Ir a OCPC →"],
      ["MyPC Deyuan", "Tienda Online MyPC", "Tienda PC DIY autorizada.", "Ir a MyPC →"],
      ["PC Mall", "PC Mall Online", "Plataforma profesional de componentes PC.", "Ir a PC Mall →"]
    ],
    it: [
      ["Shopee Taiwan", "Store Ufficiali e Autorizzati", "Alimentatori SILENT G3 / GX3 Gold e gamma LED completa.", "Vai su Shopee →"],
      ["Coupang Taiwan", "Consegna Coupang Rocket", "Alimentatori ATX 3.1 Gold e illuminazione LED.", "Vai su Coupang →"],
      ["momo Shopping", "Store Autorizzato momo", "Alimentatori e illuminazione LED Kiss Quiet.", "Vai su momo →"],
      ["ETMall", "Canale Autorizzato ETMall", "Alimentatori ATX 3.1 e LED ECO online.", "Vai su ETMall →"],
      ["PChome 24h", "PChome 24h Autorizzato", "Consegna espressa in 24 ore a Taiwan.", "Vai su PChome →"],
      ["PXBox", "Store Online PXMart", "Illuminazione LED e alimentatori originali.", "Vai su PXBox →"],
      ["OCPC DIY", "Store Online OCPC", "Configuratore PC DIY e spedizioni.", "Vai su OCPC →"],
      ["MyPC Deyuan", "Store Online MyPC", "Store PC DIY autorizzato.", "Vai su MyPC →"],
      ["PC Mall", "PC Mall Online", "Piattaforma componenti PC e 3C.", "Vai su PC Mall →"]
    ]
  };

  function getWarrantyModalData(key, lang) {
    const L = lang || "zh";
    const psuClauses = {
      en: (series, yrs, swap) => [
        `<strong>Warranty Period</strong>: This series (${series}) carries a <strong>${yrs}</strong> official factory warranty.`,
        `<strong>Article 1</strong>: Within <strong>${swap}</strong> from purchase date, if a defect occurs under normal use, a one-time free new replacement may be claimed with this warranty card (matching S/N), PSU unit, and complete cables.`,
        `<strong>Article 2</strong>: This warranty card must state the purchase date and dealer stamp (or be accompanied by the purchase invoice).`,
        `<strong>Article 3 (Repair Instead of Free Replacement)</strong>:<br />1. Missing warranty card, dealer stamp, purchase date, or proof of purchase.<br />2. Serial number (S/N) on card does not match the PSU.<br />3. Free replacement has already been used once.<br />4. Exterior damage from improper return packaging.`,
        `<strong>Article 4 (Warranty Exclusions — Paid Repair Only)</strong>:<br />1. Drops, impacts, improper installation, modification, or unauthorized repair.<br />2. Broken tamper seal or torn/altered/illegible S/N sticker.<br />3. Non-original modular cables or third-party adapters causing overheating.<br />4. Force majeure (lightning, flood, fire, moisture) or wrong input voltage.<br />5. 24/7 crypto mining or industrial server rigs (AIBARZA 1616W governed separately).<br />6. Packaging, manuals, screws, and cable ties.`,
        `<strong>Article 5 (RMA Shipping Policy)</strong>:<br />1. <strong>DOA (7 Days)</strong>: Round-trip shipping covered by Kiss Quiet.<br />2. <strong>In-Warranty</strong>: Inbound paid by customer; return shipping covered by Kiss Quiet (Taiwan).<br />3. <strong>Out-of-Warranty / No Fault</strong>: Round-trip shipping & repair borne by customer.`,
        `<strong>Dealer & Service Notes</strong>: 1. Record purchase date & stamp at sale. 2. Art. 3 cases receive repair service. 3. Art. 4 cases require paid repair. 4. Replaced units inherit the original purchase warranty period.`,
        `<strong>Remarks</strong>: 1. Equivalent replacement if unrepairable. 2. Contact your dealer or support. 3. Kiss Quiet reserves the right to amend terms.<br /><span style="color:#a78bfa;font-weight:700;">Kiss Quiet · Support Hotline: +886-2-8970-1320 / 1310</span>`
      ],
      ja: (series, yrs, swap) => [
        `<strong>保証期間</strong>：本シリーズ（${series}）は <strong>${yrs}</strong> のメーカー保証が付帯します。`,
        `<strong>第1条</strong>：購入日より <strong>${swap}</strong> 以内の通常使用による故障は、保証書（本体S/N一致）および本体・ケーブル一式をご提示で1回限り新品交換いたします。`,
        `<strong>第2条</strong>：保証書には購入日と販売店印が必要です（ない場合は購入領収書をご添付ください）。`,
        `<strong>第3条（新品交換対象外・修理対応）</strong>：<br />1. 保証書・販売店印・購入証明の欠如。<br />2. 保証書と本体のシリアル番号不一致。<br />3. すでに無料交換を1回利用済み。<br />4. 返送時の梱包不備による外観損傷。`,
        `<strong>第4条（保証除外規定・有償修理）</strong>：<br />1. 落下・衝撃・誤設置・分解改造・非公認修理。<br />2. 封印シール破損またはS/Nの改ざん・判読不能。<br />3. 他社ケーブル・変換ケーブル使用による焼損。<br />4. 天災・異常電圧・湿気・異物混入。<br />5. 24時間マイニングや産業サーバー用途（AIBARZA 1616W除く）。<br />6. 化粧箱・説明書・ネジ等の付属品。`,
        `<strong>第5条（RMA送料規定）</strong>：<br />1. <strong>初期不良（7日以内）</strong>：往復送料弊社負担。<br />2. <strong>保証期間内</strong>：往路お客様負担、復路弊社負担（台湾本島）。<br />3. <strong>保証外・異常なし</strong>：往復送料および修理費お客様負担。`,
        `<strong>販売店・サポート注意事項</strong>：1. 販売時に購入日・店舗印をご記入ください。 2. 交換後の保証期間は元製品の購入日を基準とします。`,
        `<strong>備考</strong>：1. 修理不可時は同等品と交換いたします。 2. 詳細は販売店またはサポートへお問い合わせください。<br /><span style="color:#a78bfa;font-weight:700;">Kiss Quiet · サポート窓口：+886-2-8970-1320 / 1310</span>`
      ],
      de: (series, yrs, swap) => [
        `<strong>Garantiezeit</strong>: Diese Serie (${series}) bietet <strong>${yrs}</strong> Herstellergarantie.`,
        `<strong>Artikel 1</strong>: Innerhalb von <strong>${swap}</strong> ab Kaufdatum erfolgt bei normalem Gebrauch ein einmaliger kostenloser Austausch mit Garantiekarte (übereinstimmende S/N), Netzteil und Kabeln.`,
        `<strong>Artikel 2</strong>: Kaufdatum und Händlerstempel (oder Kaufrechnung) sind erforderlich.`,
        `<strong>Artikel 3 (Reparatur statt Austausch)</strong>: Fehlender Kaufnachweis, abweichende S/N, bereits genutzter Austausch oder Transportschäden.`,
        `<strong>Artikel 4 (Garantieausschlüsse)</strong>: Physische Schäden, beschädigtes Siegel/S/N, Fremdkabel, Überspannung/höhere Gewalt, 24/7 Mining, Zubehör.`,
        `<strong>Artikel 5 (RMA-Versand)</strong>: 1. DOA (7 Tage): Hin- & Rückversand durch Kiss Quiet. 2. Garantie: Hinversand Kunde, Rückversand Kiss Quiet. 3. Außerhalb Garantie: Kunde trägt Kosten.`,
        `<strong>Hinweis</strong>: Bei Nicht-Reparierbarkeit erfolgt gleichwertiger Ersatz. <span style="color:#a78bfa;font-weight:700;">Kiss Quiet · Hotline: +886-2-8970-1320 / 1310</span>`
      ],
      fr: (series, yrs, swap) => [
        `<strong>Durée de garantie</strong> : Cette série (${series}) bénéficie de <strong>${yrs}</strong> de garantie fabricant.`,
        `<strong>Article 1</strong> : Sous <strong>${swap}</strong> après achat, un échange à neuf unique est accordé en usage normal avec carte de garantie (S/N concordant) et câbles complets.`,
        `<strong>Article 2</strong> : Date d'achat et cachet revendeur (ou facture) requis.`,
        `<strong>Article 3 (Réparation uniquement)</strong> : Absence de justificatif, S/N différent, échange déjà utilisé ou mauvais emballage.`,
        `<strong>Article 4 (Exclusions)</strong> : Chocs, scellé/S/N altéré, câbles tiers, surtension/force majeure, minage 24/7, accessoires.`,
        `<strong>Article 5 (Port RMA)</strong> : 1. DOA 7j : A/R offert. 2. Sous garantie : Aller client, Retour Kiss Quiet. 3. Hors garantie : A/R client.`,
        `<strong>Remarque</strong> : Remplacement équivalent si irréparable. <span style="color:#a78bfa;font-weight:700;">Kiss Quiet · Support : +886-2-8970-1320 / 1310</span>`
      ],
      es: (series, yrs, swap) => [
        `<strong>Período de Garantía</strong>: Esta serie (${series}) cuenta con <strong>${yrs}</strong> de garantía oficial.`,
        `<strong>Artículo 1</strong>: Dentro de <strong>${swap}</strong> desde la compra, aplica reemplazo gratuito único presentando tarjeta de garantía (S/N coincidente), unidad y cables completos.`,
        `<strong>Artículo 2</strong>: Requiere fecha de compra y sello del distribuidor (o factura).`,
        `<strong>Artículo 3 (Solo reparación)</strong>: Falta de factura, S/N distinto, reemplazo ya utilizado o daño por embalaje.`,
        `<strong>Artículo 4 (Exclusiones)</strong>: Golpes, sello/S/N dañado, cables de terceros, fuerza mayor, minería 24/7, accesorios.`,
        `<strong>Artículo 5 (Envíos RMA)</strong>: 1. DOA 7 días: A/R por Kiss Quiet. 2. En garantía: Ida cliente, Vuelta Kiss Quiet. 3. Fuera de garantía: Cliente.`,
        `<strong>Nota</strong>: Reemplazo equivalente si no es reparable. <span style="color:#a78bfa;font-weight:700;">Kiss Quiet · Soporte: +886-2-8970-1320 / 1310</span>`
      ],
      it: (series, yrs, swap) => [
        `<strong>Durata Garanzia</strong>: Questa serie (${series}) include <strong>${yrs}</strong> di garanzia ufficiale.`,
        `<strong>Articolo 1</strong>: Entro <strong>${swap}</strong> dall'acquisto, sostituzione gratuita una tantum con certificato (S/N corrispondente), unità e cavi completi.`,
        `<strong>Articolo 2</strong>: Richiede data d'acquisto e timbro rivenditore (o fattura).`,
        `<strong>Articolo 3 (Solo riparazione)</strong>: Assenza prova d'acquisto, S/N difforme, sostituzione già usata o danno da imballo.`,
        `<strong>Articolo 4 (Esclusioni)</strong>: Urti, sigillo/S/N alterato, cavi non originali, forza maggiore, mining 24/7, accessori.`,
        `<strong>Articolo 5 (Spedizioni RMA)</strong>: 1. DOA 7gg: A/R Kiss Quiet. 2. In garanzia: Andata cliente, Ritorno Kiss Quiet. 3. Fuori garanzia: Cliente.`,
        `<strong>Nota</strong>: Sostituzione equivalente se irreparabile. <span style="color:#a78bfa;font-weight:700;">Kiss Quiet · Supporto: +886-2-8970-1320 / 1310</span>`
      ]
    };

    const seriesMeta = {
      "silent-g3": {
        en: ["Kiss Quiet Official Warranty · 7 / 10-Year Terms", "SILENT G3 Gold Full-Modular Series (650W–850W 7-Yr | 1000W 10-Yr)", "SILENT G3 650W–850W (7-Yr) / 1000W (10-Yr)", "7 / 10 Years", "2 Years"],
        ja: ["Kiss Quiet 公式保証規定 · 7年 / 10年保証", "SILENT G3 Gold フルモジュラーシリーズ（650W–850W 7年｜1000W 10年）", "SILENT G3 650W–850W / 1000W", "7年 / 10年", "2年"],
        de: ["Kiss Quiet Garantiebedingungen · 7 / 10 Jahre", "SILENT G3 Gold Vollmodular-Serie (650W–850W 7 J. | 1000W 10 J.)", "SILENT G3 650W–1000W", "7 / 10 Jahre", "2 Jahren"],
        fr: ["Garantie Officielle Kiss Quiet · 7 / 10 Ans", "Série SILENT G3 Gold Modulaire (650W–850W 7 ans | 1000W 10 ans)", "SILENT G3 650W–1000W", "7 / 10 ans", "2 ans"],
        es: ["Garantía Oficial Kiss Quiet · 7 / 10 Años", "Serie SILENT G3 Gold Full-Modular (650W–850W 7 años | 1000W 10 años)", "SILENT G3 650W–1000W", "7 / 10 años", "2 años"],
        it: ["Garanzia Ufficiale Kiss Quiet · 7 / 10 Anni", "Serie SILENT G3 Gold Full-Modular (650W–850W 7 anni | 1000W 10 anni)", "SILENT G3 650W–1000W", "7 / 10 anni", "2 anni"]
      },
      "flagship-10y": {
        en: ["Kiss Quiet Official Warranty · 10-Year Flagship", "AIBARZA Titanium 1616W / ARES Platinum 1000W–1300W (10-Yr)", "AIBARZA 1616W / ARES 1000W–1300W", "10-Year Flagship", "2 Years"],
        ja: ["Kiss Quiet 公式保証規定 · 10年フラッグシップ", "AIBARZA Titanium 1616W / ARES Platinum 1000W–1300W（10年保証）", "AIBARZA 1616W / ARES 1000W–1300W", "10年フラッグシップ", "2年"],
        de: ["Kiss Quiet Garantiebedingungen · 10 Jahre Flaggschiff", "AIBARZA Titanium 1616W / ARES Platinum 1000W–1300W (10 J.)", "AIBARZA 1616W / ARES 1000W–1300W", "10 Jahre", "2 Jahren"],
        fr: ["Garantie Officielle Kiss Quiet · Flagship 10 Ans", "AIBARZA Titanium 1616W / ARES Platinum 1000W–1300W (10 ans)", "AIBARZA 1616W / ARES 1000W–1300W", "10 ans", "2 ans"],
        es: ["Garantía Oficial Kiss Quiet · Flagship 10 Años", "AIBARZA Titanium 1616W / ARES Platinum 1000W–1300W (10 años)", "AIBARZA 1616W / ARES 1000W–1300W", "10 años", "2 años"],
        it: ["Garanzia Ufficiale Kiss Quiet · Flagship 10 Anni", "AIBARZA Titanium 1616W / ARES Platinum 1000W–1300W (10 anni)", "AIBARZA 1616W / ARES 1000W–1300W", "10 anni", "2 anni"]
      },
      "gx3-megab": {
        en: ["Kiss Quiet Official Warranty · 5-Year Terms", "SILENT GX3 Gold (650W–850W) / MEGA-B II Bronze (550W–750W)", "SILENT GX3 / MEGA-B II Series", "5 Years", "1 Year"],
        ja: ["Kiss Quiet 公式保証規定 · 5年保証", "SILENT GX3 Gold（650W–850W）/ MEGA-B II Bronze（550W–750W）", "SILENT GX3 / MEGA-B II", "5年", "1年"],
        de: ["Kiss Quiet Garantiebedingungen · 5 Jahre", "SILENT GX3 Gold (650W–850W) / MEGA-B II Bronze (550W–750W)", "SILENT GX3 / MEGA-B II", "5 Jahre", "1 Jahr"],
        fr: ["Garantie Officielle Kiss Quiet · 5 Ans", "SILENT GX3 Gold (650W–850W) / MEGA-B II Bronze (550W–750W)", "SILENT GX3 / MEGA-B II", "5 ans", "1 an"],
        es: ["Garantía Oficial Kiss Quiet · 5 Años", "SILENT GX3 Gold (650W–850W) / MEGA-B II Bronze (550W–750W)", "SILENT GX3 / MEGA-B II", "5 años", "1 año"],
        it: ["Garanzia Ufficiale Kiss Quiet · 5 Anni", "SILENT GX3 Gold (650W–850W) / MEGA-B II Bronze (550W–750W)", "SILENT GX3 / MEGA-B II", "5 anni", "1 anno"]
      },
      "elite-3y": {
        en: ["Kiss Quiet Official Warranty · 3-Year Terms", "ELITE II 500W / 600W (3-Year Warranty)", "ELITE II 500W / 600W", "3 Years", "1 Year"],
        ja: ["Kiss Quiet 公式保証規定 · 3年保証", "ELITE II 500W / 600W（3年保証）", "ELITE II 500W / 600W", "3年", "1年"],
        de: ["Kiss Quiet Garantiebedingungen · 3 Jahre", "ELITE II 500W / 600W (3 Jahre Garantie)", "ELITE II 500W / 600W", "3 Jahre", "1 Jahr"],
        fr: ["Garantie Officielle Kiss Quiet · 3 Ans", "ELITE II 500W / 600W (Garantie 3 ans)", "ELITE II 500W / 600W", "3 ans", "1 an"],
        es: ["Garantía Oficial Kiss Quiet · 3 Años", "ELITE II 500W / 600W (Garantía 3 años)", "ELITE II 500W / 600W", "3 años", "1 año"],
        it: ["Garanzia Ufficiale Kiss Quiet · 3 Anni", "ELITE II 500W / 600W (Garanzia 3 anni)", "ELITE II 500W / 600W", "3 anni", "1 anno"]
      }
    };

    if (key === "led-series") {
      const ledModal = {
        en: {
          badge: "Kiss Quiet Official LED Warranty · 1 / 2-Year Tiers",
          title: "ECO LED Lighting Full Lineup — 1-Yr / 2-Yr Coverage",
          items: [
            "<strong>[2-Year Factory Warranty]</strong>: 50W Snowlight Remote Dimming Ceiling Light, 18W Tri-Proof IP55 Ceiling Light, 6W Narrow-Beam 30° MR16 Spotlight, and models marked 2-Yr on packaging.",
            "<strong>[1-Year Factory Warranty]</strong>: 42W Ultra-Slim Panel, IP66 Sensor/Waterproof Floodlights (10W–200W), LED Downlights (8W/12W/15W/3-CCT), LED Bulbs (5W–18W) & Candles, T8/T5 Tubes & Battens, Matte Black Track Lights (5W–13W) & 4W/5W MR16.",
            "<strong>Warranty Start</strong>: Calculated from invoice or order date; covers non-light or flicker defects under normal use.",
            "<strong>Installation Note</strong>: Match rated voltage (AC 100–240V or 12V) and always use the included isolated LED driver.",
            "<strong>Exclusions</strong>: Wrong voltage (e.g., 12V connected to 110V), non-waterproof units exposed to rain, cut wires, drops, or lightning.",
            "<strong>Kiss Quiet</strong> · Support Hotline: <strong>+886-2-8970-1320 / 1310</strong>"
          ]
        },
        ja: {
          badge: "Kiss Quiet 公式LED照明保証規定 · 1年 / 2年保証",
          title: "ECO LED 照明全シリーズ — 1年 / 2年保証対象一覧",
          items: [
            "<strong>【2年メーカー保証対象】</strong>：50W スノーライト調光調色シーリング、18W IP55 防湿防虫シーリング、6W 狭角30° MR16 スポット電球など。",
            "<strong>【1年メーカー保証対象】</strong>：42W 薄型パネル、IP66 投光器（10W–200W）、ダウンライト、LED電球（5W–18W）、T8/T5直管、軌道灯（5W–13W）、4W/5W MR16。",
            "<strong>保証起算日</strong>：購入領収書・注文日より起算。通常使用での不点灯・異常点滅は無償交換対象。",
            "<strong>設置注意</strong>：定格電圧（AC100–240V / 12V専用）を確認し、純正付属ドライバをご使用ください。",
            "<strong>保証対象外</strong>：誤電圧接続、非防水製品の屋外使用、配線切断改造、落下破損、落雷等。",
            "<strong>Kiss Quiet</strong> · サポート窓口：<strong>+886-2-8970-1320 / 1310</strong>"
          ]
        },
        de: {
          badge: "Kiss Quiet LED-Garantie · 1 / 2 Jahre",
          title: "ECO LED-Beleuchtung — 1 / 2 Jahre Garantieübersicht",
          items: [
            "<strong>[2 Jahre Garantie]</strong>: 50W Snowlight Deckenleuchte, 18W IP55 Feuchtraumleuchte, 6W MR16 Strahler.",
            "<strong>[1 Jahr Garantie]</strong>: 42W LED-Panel, IP66 Fluter (10W–200W), Downlights, LED-Lampen, T8/T5 Röhren, Schienenstrahler.",
            "<strong>Beginn</strong>: Ab Rechnungsdatum bei normalem Betrieb.",
            "<strong>Hinweis</strong>: Nennspannung beachten und Original-Treiber verwenden.",
            "<strong>Ausschlüsse</strong>: Falsche Spannung, Wasserschäden bei IP20, Kabelschnitt, Sturz.",
            "<strong>Kiss Quiet</strong> · Hotline: <strong>+886-2-8970-1320 / 1310</strong>"
          ]
        },
        fr: {
          badge: "Garantie LED Kiss Quiet · 1 / 2 Ans",
          title: "Éclairage LED ECO — Couverture 1 / 2 Ans",
          items: [
            "<strong>[Garantie 2 ans]</strong> : Plafonnier 50W Snowlight, Plafonnier IP55 18W, Spot MR16 6W.",
            "<strong>[Garantie 1 an]</strong> : Dalle 42W, Projecteurs IP66 (10W–200W), Downlights, Ampoules LED, Tubes T8/T5, Rails.",
            "<strong>Début</strong> : À compter de la date de facture.",
            "<strong>Installation</strong> : Respecter la tension nominale et utiliser le driver d'origine.",
            "<strong>Exclusions</strong> : Erreur de tension, exposition à l'eau hors IP, fils coupés, chocs.",
            "<strong>Kiss Quiet</strong> · Support : <strong>+886-2-8970-1320 / 1310</strong>"
          ]
        },
        es: {
          badge: "Garantía LED Kiss Quiet · 1 / 2 Años",
          title: "Iluminación LED ECO — Cobertura 1 / 2 Años",
          items: [
            "<strong>[Garantía 2 años]</strong>: Plafón 50W Snowlight, Plafón IP55 18W, Foco MR16 6W.",
            "<strong>[Garantía 1 año]</strong>: Panel 42W, Focos IP66 (10W–200W), Downlights, Bombillas LED, Tubos T8/T5, Rieles.",
            "<strong>Inicio</strong>: Desde la fecha de factura bajo uso normal.",
            "<strong>Instalación</strong>: Respetar voltaje nominal y usar driver original.",
            "<strong>Exclusiones</strong>: Voltaje incorrecto, lluvia en modelos no IP, cables cortados, golpes.",
            "<strong>Kiss Quiet</strong> · Soporte: <strong>+886-2-8970-1320 / 1310</strong>"
          ]
        },
        it: {
          badge: "Garanzia LED Kiss Quiet · 1 / 2 Anni",
          title: "Illuminazione LED ECO — Copertura 1 / 2 Anni",
          items: [
            "<strong>[Garanzia 2 anni]</strong>: Plafoniera 50W Snowlight, Plafoniera IP55 18W, Faretto MR16 6W.",
            "<strong>[Garanzia 1 anno]</strong>: Pannello 42W, Fari IP66 (10W–200W), Downlight, Lampadine LED, Tubi T8/T5, Binari.",
            "<strong>Decorrenza</strong>: Dalla data fattura in condizioni d'uso normali.",
            "<strong>Installazione</strong>: Rispettare la tensione nominale e usare il driver originale.",
            "<strong>Esclusioni</strong>: Tensione errata, pioggia su modelli non impermeabili, cavi tagliati, urti.",
            "<strong>Kiss Quiet</strong> · Assistenza: <strong>+886-2-8970-1320 / 1310</strong>"
          ]
        }
      };
      return ledModal[L] || ledModal.en;
    }
    const m = seriesMeta[key] && (seriesMeta[key][L] || seriesMeta[key].en);
    const fn = psuClauses[L] || psuClauses.en;
    if (!m || !fn) return null;
    return { badge: m[0], title: m[1], items: fn(m[2], m[3], m[4]) };
  }

  function applyContactI18n(lang) {
    const code = TEXT.pageTitle[lang] ? lang : "zh";
    const isZh = code === "zh";

    if (TEXT.pageTitle[code]) document.title = TEXT.pageTitle[code];

    document.querySelectorAll("[data-c-i18n]").forEach((el) => {
      const key = el.getAttribute("data-c-i18n");
      if (!el.dataset.origZh) el.dataset.origZh = el.textContent;
      if (isZh) {
        el.textContent = el.dataset.origZh;
      } else if (TEXT[key] && TEXT[key][code]) {
        el.textContent = TEXT[key][code];
      }
    });

    document.querySelectorAll("[data-c-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-c-i18n-html");
      if (!el.dataset.origHtml) el.dataset.origHtml = el.innerHTML;
      if (isZh) {
        el.innerHTML = el.dataset.origHtml;
      } else if (TEXT[key] && TEXT[key][code]) {
        el.innerHTML = TEXT[key][code];
      } else if (HTML_BLOCKS[key] && HTML_BLOCKS[key][code]) {
        el.innerHTML = HTML_BLOCKS[key][code];
      }
    });

    // Placeholders
    Object.keys(PLACEHOLDERS).forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      if (!el.dataset.origPh) el.dataset.origPh = el.getAttribute("placeholder") || "";
      el.setAttribute("placeholder", isZh ? el.dataset.origPh : (PLACEHOLDERS[id][code] || PLACEHOLDERS[id].en));
    });

    // Select options
    Object.keys(SELECT_OPTIONS).forEach((id) => {
      const sel = document.getElementById(id);
      if (!sel) return;
      const opts = sel.querySelectorAll("option");
      opts.forEach((opt, i) => {
        if (!opt.dataset.origOpt) opt.dataset.origOpt = opt.textContent;
        if (isZh) {
          opt.textContent = opt.dataset.origOpt;
        } else {
          const arr = SELECT_OPTIONS[id][code] || SELECT_OPTIONS[id].en;
          if (arr && arr[i]) opt.textContent = arr[i];
        }
      });
    });

    // Global Sales Network Cards (.kq-step-pill in #panel-buy)
    document.querySelectorAll("#panel-buy .kq-step-pill").forEach((pill) => {
      const strong = pill.querySelector("strong");
      if (!strong) return;
      if (!strong.dataset.origKey) strong.dataset.origKey = strong.textContent.trim();
      const k = strong.dataset.origKey;
      const span = pill.querySelector("span");
      const p = pill.querySelector("p");
      if (!pill.dataset.origSpan && span) pill.dataset.origSpan = span.textContent;
      if (!pill.dataset.origP && p) pill.dataset.origP = p.innerHTML;
      if (isZh) {
        if (span && pill.dataset.origSpan) span.textContent = pill.dataset.origSpan;
        strong.textContent = k;
        if (p && pill.dataset.origP) p.innerHTML = pill.dataset.origP;
      } else if (SALES_CARDS[k]) {
        const entry = SALES_CARDS[k][code] || SALES_CARDS[k].en;
        if (entry) {
          if (span) span.textContent = entry[0];
          strong.textContent = entry[1];
          if (p) p.innerHTML = entry[2];
        }
      }
    });

    // Taiwan Online Cards (#country-tw .kq-warranty-strip .kq-tier-card)
    const twOnlineCards = document.querySelectorAll("#country-tw .kq-warranty-strip .kq-tier-card");
    const twPack = TW_ONLINE_CARDS[code] || TW_ONLINE_CARDS.en;
    twOnlineCards.forEach((card, i) => {
      const y = card.querySelector(".kq-tier-years");
      const h3 = card.querySelector("h3");
      const p = card.querySelector("p");
      const sp = card.querySelector("span");
      if (!card.dataset.origSaved) {
        card.dataset.origSaved = "1";
        card.dataset.origY = y ? y.textContent : "";
        card.dataset.origH3 = h3 ? h3.textContent : "";
        card.dataset.origP = p ? p.textContent : "";
        card.dataset.origSp = sp ? sp.textContent : "";
      }
      if (isZh) {
        if (y) y.textContent = card.dataset.origY;
        if (h3) h3.textContent = card.dataset.origH3;
        if (p) p.textContent = card.dataset.origP;
        if (sp) sp.textContent = card.dataset.origSp;
      } else if (twPack && twPack[i]) {
        if (y) y.textContent = twPack[i][0];
        if (h3) h3.textContent = twPack[i][1];
        if (p) p.textContent = twPack[i][2];
        if (sp) sp.textContent = twPack[i][3];
      }
    });

    // OEM toggle button state
    const oemBlock = document.getElementById("oemStructBlock");
    const toggleOemBtn = document.getElementById("toggleOemBtn");
    if (toggleOemBtn && oemBlock) {
      const isOpen = oemBlock.style.display !== "none";
      const k = isOpen ? "oemToggleOpen" : "oemToggleClosed";
      toggleOemBtn.textContent = (TEXT[k] && TEXT[k][code]) || TEXT[k].zh;
    }

    // Modal buttons
    const regBtn = document.getElementById("kqWmGoReg");
    const rmaBtn = document.getElementById("kqWmGoRma");
    if (regBtn) regBtn.textContent = TEXT.modalRegBtn[code] || TEXT.modalRegBtn.zh;
    if (rmaBtn) rmaBtn.textContent = TEXT.modalRmaBtn[code] || TEXT.modalRmaBtn.zh;
  }

  window.kqApplyContactI18n = applyContactI18n;
  window.kqGetWarrantyModalData = getWarrantyModalData;
  window.kqContactText = TEXT;

  document.addEventListener("DOMContentLoaded", () => {
    const sel = document.getElementById("langSelect");
    const saved = (localStorage.getItem("kq_lang") || "zh").toLowerCase().slice(0, 2);
    applyContactI18n(saved);
    if (sel) {
      sel.addEventListener("change", () => {
        setTimeout(() => applyContactI18n((sel.value || "zh").toLowerCase().slice(0, 2)), 20);
      });
    }
  });
})();
