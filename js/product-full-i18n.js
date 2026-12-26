// Full 7-language (zh/en/ja/es/fr/de/it) product specifications & visual story cards
// Covers all 18 previously uncovered products + 23 LED products lacking localized PDP banners
(function () {
  "use strict";

  const FULL_PSU_EXTRA = {
    "platinum-1300": {
      en: {
        name: "ARES 80 PLUS® Platinum",
        subtitle: "ARES 80 PLUS® Platinum · 1000W / 1200W / 1300W · ATX 3.1 & PCIe 5.1 Full Modular",
        highlights: [
          "80 PLUS® Platinum high-efficiency certification · Flagship 1000W / 1200W / 1300W series",
          "Intel ATX 3.1 & native PCIe 5.1 (12V-2x6) direct delivery for flagship GPUs",
          "3D honeycomb dual-sided ventilated chassis · Precision airflow & smart silent fan",
          "Full modular embossed flat cables · 100% Japanese 105°C capacitors · 8-way protection"
        ],
        specs: [
          { label: "Efficiency", value: "80 PLUS® Platinum Certified (Up to 92%+ peak efficiency)" },
          { label: "Wattage Lineup", value: "1000W / 1200W / 1300W Flagship Full-Modular Series" },
          { label: "ATX / PCIe Spec", value: "Intel ATX 3.1 & Native PCIe 5.1 (12V-2x6)" },
          { label: "Cables", value: "Full-Modular Matte Black Embossed Flat Cables (Easy routing)" },
          { label: "Thermal & Chassis", value: "3D Honeycomb Full-Mesh Airflow Chassis · Smart Silent Fan" },
          { label: "Capacitors & Safety", value: "100% Japanese 105°C Capacitors · 8-Way Protection (OVP/UVP/OCP/OPP/SCP/OTP/SIP/NLO)" }
        ],
        p1300Extra: {
          k: "05 · 80 PLUS® PLATINUM EFFICIENCY & PROTECTION",
          h: "92%+ Platinum Conversion Efficiency · 8-Way Industrial Protection",
          m1: "Peak Efficiency at 50% Load", m2: "Native PCIe 5.1 12V-2x6", m3: "100% Japanese Capacitors",
          m4t: "8-WAY", m4: "OVP · UVP · OCP · OPP · SCP · OTP · Surge · No-Load",
          t1: "High-End Gaming / Single Flagship GPU", t2: "Creator Rig / AI Workstation", t3: "Extreme AI Compute / Overclocking"
        }
      },
      ja: {
        name: "ARES 80 PLUS® Platinum",
        subtitle: "ARES 80 PLUS® Platinum · 1000W / 1200W / 1300W · ATX 3.1 & PCIe 5.1 フルモジュラー",
        highlights: [
          "80 PLUS® Platinum 高効率認証 · 1000W / 1200W / 1300W フラッグシップ帯",
          "Intel ATX 3.1 & ネイティブ PCIe 5.1 (12V-2x6) で次世代ハイエンド GPU に直結給電",
          "立体ハニカム両面メッシュ筐体 · 高エアフロー設計と静音温度制御ファン",
          "フルモジュラー仕様 · オール日本製 105℃ コンデンサ · 8重工業グレード保護"
        ],
        specs: [
          { label: "効率認証", value: "80 PLUS® Platinum 認証（最大 92%+ 変換効率）" },
          { label: "出力ラインナップ", value: "1000W / 1200W / 1300W フラッグシップ・フルモジュラー" },
          { label: "ATX / PCIe 規格", value: "Intel ATX 3.1 & ネイティブ PCIe 5.1 (12V-2x6)" },
          { label: "ケーブル構成", value: "フルモジュラー・マットブラックエンボスフラットケーブル" },
          { label: "筐体・冷却構造", value: "立体ハニカム高エアフロー筐体 · スマート静音温調ファン" },
          { label: "コンデンサ・保護", value: "オール日本製 105℃ 電解コンデンサ · 8重保護回路（OVP/UVP/OCP/OPP/SCP/OTP/サージ/無負荷）" }
        ],
        p1300Extra: {
          k: "05 · 80 PLUS® PLATINUM 高効率と安全保護",
          h: "92%+ プラチナ変換効率 · 8重工業グレード安全保護",
          m1: "50%負荷時ピーク変換効率", m2: "ネイティブ PCIe 5.1 12V-2x6", m3: "オール日本製コンデンサ",
          m4t: "8重保護", m4: "過電圧・低電圧・過電流・過負荷・短絡・過温・サージ・無負荷",
          t1: "ハイエンドゲーミング / 単体フラッグシップ", t2: "クリエイターPC / AI ワークステーション", t3: "AI演算 / 極限オーバークロック"
        }
      },
      es: {
        name: "ARES 80 PLUS® Platinum",
        subtitle: "ARES 80 PLUS® Platinum · 1000W / 1200W / 1300W · ATX 3.1 y PCIe 5.1 Modular",
        highlights: [
          "Certificación 80 PLUS® Platinum · Serie insignia de 1000W / 1200W / 1300W",
          "Intel ATX 3.1 y PCIe 5.1 nativo (12V-2x6) para GPUs de máximo consumo",
          "Chasis de panel en panal 3D de doble cara · Flujo de aire preciso y ventilador silencioso",
          "Cables planos texturizados 100% modulares · Condensadores japoneses 105°C · 8 protecciones"
        ],
        specs: [
          { label: "Certificación", value: "80 PLUS® Platinum (Hasta 92%+ de eficiencia)" },
          { label: "Potencias", value: "1000W / 1200W / 1300W Serie Modular Insignia" },
          { label: "Norma ATX / PCIe", value: "Intel ATX 3.1 y PCIe 5.1 Nativo (12V-2x6)" },
          { label: "Cableado", value: "Cables planos texturizados negro mate 100% modulares" },
          { label: "Refrigeración", value: "Chasis panal 3D de alto flujo · Ventilador térmico inteligente" },
          { label: "Protección", value: "Condensadores japoneses 105°C · 8 protecciones industriales" }
        ],
        p1300Extra: {
          k: "05 · EFICIENCIA Y PROTECCIÓN 80 PLUS® PLATINUM",
          h: "Eficiencia Platinum >92% · Protección Industrial de 8 Vías",
          m1: "Eficiencia máx. al 50% de carga", m2: "PCIe 5.1 12V-2x6 Nativo", m3: "Condensadores Japoneses 105°C",
          m4t: "8 VÍAS", m4: "OVP · UVP · OCP · OPP · SCP · OTP · Sobretensión · Sin carga",
          t1: "Gaming Extremo / GPU Insignia", t2: "Estación Creadores / IA", t3: "Cómputo IA / Overclocking Extremo"
        }
      },
      fr: {
        name: "ARES 80 PLUS® Platinum",
        subtitle: "ARES 80 PLUS® Platinum · 1000W / 1200W / 1300W · ATX 3.1 & PCIe 5.1 Modulaire",
        highlights: [
          "Certification 80 PLUS® Platinum · Gamme phare 1000W / 1200W / 1300W",
          "Intel ATX 3.1 & PCIe 5.1 natif (12V-2x6) pour cartes graphiques haute puissance",
          "Châssis alvéolé 3D double face · Flux d'air optimisé et ventilateur silencieux",
          "Câblage 100% modulaire · Condensateurs japonais 105°C · Octuple protection"
        ],
        specs: [
          { label: "Certification", value: "80 PLUS® Platinum (Rendement jusqu'à 92%+)" },
          { label: "Puissances", value: "1000W / 1200W / 1300W Série Modulaire" },
          { label: "Norme ATX / PCIe", value: "Intel ATX 3.1 & PCIe 5.1 Natif (12V-2x6)" },
          { label: "Câbles", value: "Câbles plats texturés noir mat 100% modulaires" },
          { label: "Refroidissement", value: "Châssis nid d'abeille 3D · Ventilateur thermorégulé silencieux" },
          { label: "Sécurité", value: "Condensateurs japonais 105°C · 8 protections industrielles" }
        ],
        p1300Extra: {
          k: "05 · RENDEMENT ET PROTECTION 80 PLUS® PLATINUM",
          h: "Rendement Platinum 92%+ · Octuple Protection Industrielle",
          m1: "Rendement maximal à 50% de charge", m2: "PCIe 5.1 12V-2x6 Natif", m3: "Condensateurs Japonais 105°C",
          m4t: "8 VOIES", m4: "OVP · UVP · OCP · OPP · SCP · OTP · Surtension · Hors charge",
          t1: "Gaming Haut de Gamme", t2: "Station Créateur / IA", t3: "Calcul IA / Overclocking Extrême"
        }
      },
      de: {
        name: "ARES 80 PLUS® Platinum",
        subtitle: "ARES 80 PLUS® Platinum · 1000W / 1200W / 1300W · ATX 3.1 & PCIe 5.1 Vollmodular",
        highlights: [
          "80 PLUS® Platinum Zertifizierung · Flaggschiff-Serie 1000W / 1200W / 1300W",
          "Intel ATX 3.1 & natives PCIe 5.1 (12V-2x6) für High-End-Grafikkarten",
          "3D-Waben-Belüftungsgehäuse · Präziser Airflow und leise Lüftersteuerung",
          "Vollmodulares Kabelmanagement · Japanische 105°C-Kondensatoren · 8-fach Schutz"
        ],
        specs: [
          { label: "Effizienz", value: "80 PLUS® Platinum Zertifiziert (Bis zu 92%+ Wirkungsgrad)" },
          { label: "Leistungsklassen", value: "1000W / 1200W / 1300W Flaggschiff-Serie" },
          { label: "ATX / PCIe Standard", value: "Intel ATX 3.1 & Natives PCIe 5.1 (12V-2x6)" },
          { label: "Kabel", value: "Vollmodulare mattschwarze geprägte Flachbandkabel" },
          { label: "Kühlung", value: "3D-Waben-Airflow-Gehäuse · Intelligenter Silent-Lüfter" },
          { label: "Schutzschaltungen", value: "Japanische 105°C-Kondensatoren · 8-fach Schutz (OVP/UVP/OCP/OPP/SCP/OTP/Surge/NLO)" }
        ],
        p1300Extra: {
          k: "05 · 80 PLUS® PLATINUM EFFIZIENZ & SCHUTZ",
          h: "92%+ Platinum-Wirkungsgrad · 8-fach Industrieschutz",
          m1: "Spitzeneffizienz bei 50% Last", m2: "Natives PCIe 5.1 12V-2x6", m3: "Japanische 105°C-Kondensatoren",
          m4t: "8-FACH", m4: "OVP · UVP · OCP · OPP · SCP · OTP · Überspannung · Leerlauf",
          t1: "High-End Gaming / Flaggschiff-GPU", t2: "Creator-System / KI-Workstation", t3: "KI-Compute / Extrem-Overclocking"
        }
      },
      it: {
        name: "ARES 80 PLUS® Platinum",
        subtitle: "ARES 80 PLUS® Platinum · 1000W / 1200W / 1300W · ATX 3.1 & PCIe 5.1 Modulare",
        highlights: [
          "Certificazione 80 PLUS® Platinum · Serie ammiraglia 1000W / 1200W / 1300W",
          "Intel ATX 3.1 e PCIe 5.1 nativo (12V-2x6) per GPU ad alta potenza",
          "Telaio a nido d'ape 3D · Flusso d'aria ottimizzato e ventola silenziosa",
          "100% modulare · Condensatori giapponesi 105°C · 8 protezioni industriali"
        ],
        specs: [
          { label: "Efficienza", value: "Certificazione 80 PLUS® Platinum (Fino al 92%+)" },
          { label: "Potenze", value: "1000W / 1200W / 1300W Serie Modulare" },
          { label: "Standard ATX / PCIe", value: "Intel ATX 3.1 e PCIe 5.1 Nativo (12V-2x6)" },
          { label: "Cavi", value: "Cavi piatti goffrati nero opaco 100% modulari" },
          { label: "Raffreddamento", value: "Telaio a nido d'ape 3D · Ventola termocontrollata silenziosa" },
          { label: "Sicurezza", value: "Condensatori giapponesi 105°C · 8 protezioni industriali" }
        ],
        p1300Extra: {
          k: "05 · EFFICIENZA E PROTEZIONE 80 PLUS® PLATINUM",
          h: "Efficienza Platinum 92%+ · 8 Protezioni Industriali",
          m1: "Picco di efficienza al 50% di carico", m2: "PCIe 5.1 12V-2x6 Nativo", m3: "Condensatori Giapponesi 105°C",
          m4t: "8 VIE", m4: "OVP · UVP · OCP · OPP · SCP · OTP · Sovratensione · A vuoto",
          t1: "Gaming Estremo / GPU Flagship", t2: "Workstation Creator / AI", t3: "Calcolo AI / Overclocking Estremo"
        }
      }
    },
    "elite-series": {
      en: {
        name: "ELITE II Power Supply",
        subtitle: "500W / 600W · Exclusive Japanese Capacitors · 6-Way Protection · 3-Yr Warranty",
        highlights: [
          "500W / 600W mainstream system choice · Exclusive high-grade Japanese capacitors",
          "120mm smart thermal FDB silent fan · Compliant with EU ErP Lot 6 2013 (<0.5W)",
          "6 safety protections (OVP/OPP/OCP/UVP/OTP/SCP) · 3-year warranty (1-year replacement)"
        ],
        specs: [
          { label: "Wattage Options", value: "ELITE II 500W / 600W" },
          { label: "Capacitors", value: "Exclusive High-Grade Japanese Electrolytic Capacitors" },
          { label: "Cooling Fan", value: "120mm Smart Thermal FDB Silent Fan (800–1800 rpm)" },
          { label: "6-Way Protection", value: "OVP / OPP / OCP / UVP / OTP / SCP" },
          { label: "Certifications", value: "CE / FCC / RoHS / BSMI R38256 · ErP Lot 6 2013 Standby <0.5W" },
          { label: "Warranty", value: "3-Year Factory Warranty (1-Year Free Replacement)" }
        ]
      },
      ja: {
        name: "ELITE II 電源ユニット",
        subtitle: "500W / 600W · 日本製コンデンサ採用 · 6重保護 · 3年保証（1年交換）",
        highlights: [
          "500W / 600W メインストリーム構成に最適 · 高品質日本製電解コンデンサを採用",
          "120mm スマート温調静音 FDB ファン · EU ErP Lot 6 2013 準拠（待機時 <0.5W）",
          "6重安全保護回路（OVP/OPP/OCP/UVP/OTP/SCP）· メーカー 3 年保証（1年交換対応）"
        ],
        specs: [
          { label: "出力モデル", value: "ELITE II 500W / 600W" },
          { label: "コンデンサ", value: "高品質日本製電解コンデンサ採用" },
          { label: "冷却ファン", value: "120mm スマート温調静音 FDB ファン（800–1800rpm）" },
          { label: "6重保護回路", value: "OVP / OPP / OCP / UVP / OTP / SCP" },
          { label: "安全規格・省エネ", value: "CE / FCC / RoHS / BSMI R38256 · ErP Lot 6 2013 (<0.5W)" },
          { label: "メーカー保証", value: "3年メーカー保証（1年無償交換）" }
        ]
      },
      es: {
        name: "Fuente ELITE II",
        subtitle: "500W / 600W · Condensadores Japoneses · 6 Protecciones · 3 Años de Garantía",
        highlights: [
          "Opciones de 500W / 600W para equipos estándar · Condensadores electrolíticos japoneses",
          "Ventilador silencioso FDB de 120 mm · Cumple normativa europea ErP Lot 6 (<0.5W)",
          "6 protecciones (OVP/OPP/OCP/UVP/OTP/SCP) · 3 años de garantía (1 año reemplazo)"
        ],
        specs: [
          { label: "Potencias", value: "ELITE II 500W / 600W" },
          { label: "Condensadores", value: "Condensadores electrolíticos japoneses exclusivos" },
          { label: "Ventilador", value: "120 mm FDB térmico silencioso (800–1800 rpm)" },
          { label: "6 Protecciones", value: "OVP / OPP / OCP / UVP / OTP / SCP" },
          { label: "Certificaciones", value: "CE / FCC / RoHS / BSMI R38256 · ErP Lot 6 2013 (<0.5W)" },
          { label: "Garantía", value: "3 años de garantía (1 año de reemplazo directo)" }
        ]
      },
      fr: {
        name: "Alimentation ELITE II",
        subtitle: "500W / 600W · Condensateurs Japonais · 6 Protections · Garantie 3 Ans",
        highlights: [
          "500W / 600W idéal pour configurations polyvalentes · Condensateurs japonais exclusifs",
          "Ventilateur silencieux FDB 120 mm · Conforme ErP Lot 6 2013 (<0,5W en veille)",
          "6 protections de sécurité (OVP/OPP/OCP/UVP/OTP/SCP) · Garantie 3 ans (1 an échange)"
        ],
        specs: [
          { label: "Puissances", value: "ELITE II 500W / 600W" },
          { label: "Condensateurs", value: "Condensateurs électrolytiques japonais haute qualité" },
          { label: "Ventilateur", value: "120 mm FDB thermorégulé silencieux (800–1800 tr/min)" },
          { label: "6 Protections", value: "OVP / OPP / OCP / UVP / OTP / SCP" },
          { label: "Certifications", value: "CE / FCC / RoHS / BSMI R38256 · ErP Lot 6 (<0,5W)" },
          { label: "Garantie", value: "Garantie constructeur 3 ans (1 an échange gratuit)" }
        ]
      },
      de: {
        name: "ELITE II Netzteil",
        subtitle: "500W / 600W · Japanische Kondensatoren · 6-fach Schutz · 3 Jahre Garantie",
        highlights: [
          "500W / 600W Mainstream-Wahl · Exklusive hochwertige japanische Kondensatoren",
          "120mm leiser FDB-Lüfter mit Temperaturregelung · ErP Lot 6 2013 konform (<0,5W)",
          "6 Schutzschaltungen (OVP/OPP/OCP/UVP/OTP/SCP) · 3 Jahre Garantie (1 Jahr Austausch)"
        ],
        specs: [
          { label: "Leistungsstufen", value: "ELITE II 500W / 600W" },
          { label: "Kondensatoren", value: "Exklusive japanische Elektrolytkondensatoren" },
          { label: "Lüfter", value: "120mm Silent-FDB-Lüfter (800–1800 U/min)" },
          { label: "6 Schutzschaltungen", value: "OVP / OPP / OCP / UVP / OTP / SCP" },
          { label: "Zertifikate", value: "CE / FCC / RoHS / BSMI R38256 · ErP Lot 6 2013 (<0,5W)" },
          { label: "Garantie", value: "3 Jahre Herstellergarantie (1 Jahr Direktaustausch)" }
        ]
      },
      it: {
        name: "Alimentatore ELITE II",
        subtitle: "500W / 600W · Condensatori Giapponesi · 6 Protezioni · Garanzia 3 Anni",
        highlights: [
          "500W / 600W per PC desktop mainstream · Condensatori elettrolitici giapponesi",
          "Ventola silenziosa FDB da 120 mm · Conforme a ErP Lot 6 2013 (<0,5W)",
          "6 protezioni di sicurezza (OVP/OPP/OCP/UVP/OTP/SCP) · Garanzia 3 anni (1 anno sostituzione)"
        ],
        specs: [
          { label: "Potenze", value: "ELITE II 500W / 600W" },
          { label: "Condensatori", value: "Esclusivi condensatori elettrolitici giapponesi" },
          { label: "Ventola", value: "120 mm FDB termocontrollata (800–1800 rpm)" },
          { label: "6 Protezioni", value: "OVP / OPP / OCP / UVP / OTP / SCP" },
          { label: "Certificazioni", value: "CE / FCC / RoHS / BSMI R38256 · ErP Lot 6 (<0,5W)" },
          { label: "Garanzia", value: "3 anni di garanzia (1 anno sostituzione gratuita)" }
        ]
      }
    }
  };

  // Compact multi-language definitions for the 16 uncovered LED products
  // Structure: id -> { en, ja, es, fr, de, it } with name, subtitle, highlights, specs
  const FULL_LED_EXTRA = {
    "led-commercial": {
      en: {
        name: "18W All-Aluminum Fin Thermal LED Bulb",
        subtitle: "18W True-Color Series · COOLTECH® All-Aluminum Fin Cooling · BSMI R51384",
        highlights: [
          "18W delivers 21W-equivalent brightness · 110 lm/W high efficacy (1980lm/1900lm/1880lm)",
          "All-aluminum body with patented COOLTECH® fin cooling · 15,000-hour lifespan",
          "CRI > 80Ra · 300° wide beam · 6000K White / 4000K Natural / 3000K Warm",
          "AC 110V–240V universal · IP50 rated · BSMI R51384 certified"
        ],
        specs: [
          { label: "Power", value: "18W (21W equivalent lumen output)" },
          { label: "Voltage", value: "AC 110V – 240V Universal" },
          { label: "Dimensions", value: "H120mm × Ø80mm" },
          { label: "IP / Beam", value: "IP50 · 300° Wide Beam" },
          { label: "Luminous Flux", value: "1980lm (6000K) / 1900lm (4000K) / 1880lm (3000K) · 110 lm/W" },
          { label: "CCT / CRI", value: "6000K / 4000K / 3000K · CRI > 80Ra" },
          { label: "Cooling / Life", value: "COOLTECH® All-Aluminum Fin · 15,000 Hours" },
          { label: "Certifications", value: "BSMI R51384 · CE / RoHS" }
        ]
      },
      ja: {
        name: "全アルミフィン放熱 LED 電球 (18W)",
        subtitle: "18W 高演色シリーズ · COOLTECH® 全アルミ放熱フィン · BSMI R51384",
        highlights: [
          "18W で従来 21W 相当の明るさ · 110 lm/W 高効率（1980lm / 1900lm / 1880lm）",
          "独自 COOLTECH® 全アルミ放熱フィン筐体 · 光束減衰を抑え 15,000 時間長寿命",
          "CRI > 80Ra 高演色 · 300° 広配光 · 昼光色 6000K / 白色 4000K / 電球色 3000K",
          "AC 110V–240V 広範囲電圧対応 · IP50 防塵 · BSMI R51384 認証"
        ],
        specs: [
          { label: "消費電力", value: "18W（21W相当の明るさ）" },
          { label: "定格電圧", value: "AC 110V – 240V" },
          { label: "サイズ", value: "高さ 120mm × 直径 80mm" },
          { label: "保護・配光角", value: "IP50 · 300° 広配光" },
          { label: "全光束", value: "1980lm (6000K) / 1900lm (4000K) / 1880lm (3000K)" },
          { label: "色温度・演色性", value: "6000K / 4000K / 3000K · CRI > 80Ra" },
          { label: "放熱・寿命", value: "COOLTECH® 全アルミフィン · 15,000時間" },
          { label: "安全認証", value: "BSMI R51384 · CE / RoHS" }
        ]
      },
      es: {
        name: "Bombilla LED 18W Disipación Aluminio",
        subtitle: "Serie 18W · Disipación COOLTECH® de aluminio completo · BSMI R51384",
        highlights: [
          "18W con brillo equivalente a 21W · Alta eficacia de 110 lm/W (hasta 1980 lm)",
          "Cuerpo íntegro de aluminio con aletas COOLTECH® · 15.000 horas de vida útil",
          "CRI > 80Ra · Ángulo amplio 300° · 6000K / 4000K / 3000K",
          "Multivoltaje AC 110V–240V · Protección IP50 · Certificado BSMI R51384"
        ],
        specs: [
          { label: "Potencia", value: "18W (Brillo equivalente a 21W)" },
          { label: "Voltaje", value: "AC 110V – 240V" },
          { label: "Dimensiones", value: "120 mm × Ø80 mm" },
          { label: "IP / Haz", value: "IP50 · 300°" },
          { label: "Flujo luminoso", value: "1980 lm / 1900 lm / 1880 lm (110 lm/W)" },
          { label: "CCT / CRI", value: "6000K / 4000K / 3000K · CRI > 80Ra" },
          { label: "Refrigeración", value: "Aletas de aluminio COOLTECH® · 15.000 h" },
          { label: "Certificados", value: "BSMI R51384 · CE / RoHS" }
        ]
      },
      fr: {
        name: "Ampoule LED 18W Dissipateur Aluminium",
        subtitle: "Série 18W · Dissipateur COOLTECH® tout aluminium · BSMI R51384",
        highlights: [
          "18W offrant la luminosité d'une 21W · 110 lm/W (jusqu'à 1980 lm)",
          "Corps tout aluminium à ailettes COOLTECH® · Durée de vie 15 000 heures",
          "IRC > 80Ra · Angle 300° · 6000K / 4000K / 3000K",
          "Tension universelle AC 110–240V · IP50 · Certifié BSMI R51384"
        ],
        specs: [
          { label: "Puissance", value: "18W (Équivalent 21W)" },
          { label: "Tension", value: "AC 110V – 240V" },
          { label: "Dimensions", value: "H 120 mm × Ø 80 mm" },
          { label: "IP / Angle", value: "IP50 · 300°" },
          { label: "Flux lumineux", value: "1980 lm / 1900 lm / 1880 lm" },
          { label: "CCT / IRC", value: "6000K / 4000K / 3000K · IRC > 80Ra" },
          { label: "Refroidissement", value: "Ailettes aluminium COOLTECH® · 15 000 h" },
          { label: "Certifications", value: "BSMI R51384 · CE / RoHS" }
        ]
      },
      de: {
        name: "18W Voll-Aluminium-Kühlrippen LED-Lampe",
        subtitle: "18W Serie · COOLTECH® Voll-Aluminium-Kühlung · BSMI R51384",
        highlights: [
          "18W mit Leuchtkraft einer 21W-Lampe · 110 lm/W (bis 1980 lm)",
          "Voll-Aluminiumgehäuse mit COOLTECH®-Kühlrippen · 15.000 Stunden Lebensdauer",
          "CRI > 80Ra · 300° Abstrahlwinkel · 6000K / 4000K / 3000K",
          "Weitbereichsspannung AC 110–240V · IP50 · BSMI R51384 zertifiziert"
        ],
        specs: [
          { label: "Leistung", value: "18W (21W Äquivalent)" },
          { label: "Spannung", value: "AC 110V – 240V" },
          { label: "Maße", value: "H 120 mm × Ø 80 mm" },
          { label: "Schutz / Winkel", value: "IP50 · 300°" },
          { label: "Lichtstrom", value: "1980 lm / 1900 lm / 1880 lm" },
          { label: "CCT / CRI", value: "6000K / 4000K / 3000K · CRI > 80Ra" },
          { label: "Kühlung", value: "COOLTECH® Voll-Aluminium · 15.000 Std." },
          { label: "Zertifikate", value: "BSMI R51384 · CE / RoHS" }
        ]
      },
      it: {
        name: "Lampadina LED 18W Dissipatore Alluminio",
        subtitle: "Serie 18W · Dissipazione COOLTECH® in alluminio · BSMI R51384",
        highlights: [
          "18W con luminosità pari a 21W · Alta efficienza 110 lm/W (fino a 1980 lm)",
          "Corpo in alluminio con alette COOLTECH® · Durata 15.000 ore",
          "CRI > 80Ra · Fascio 300° · 6000K / 4000K / 3000K",
          "Tensione universale AC 110–240V · IP50 · Certificato BSMI R51384"
        ],
        specs: [
          { label: "Potenza", value: "18W (Equivalente 21W)" },
          { label: "Tensione", value: "AC 110V – 240V" },
          { label: "Dimensioni", value: "120 mm × Ø 80 mm" },
          { label: "IP / Angolo", value: "IP50 · 300°" },
          { label: "Flusso luminoso", value: "1980 lm / 1900 lm / 1880 lm" },
          { label: "CCT / CRI", value: "6000K / 4000K / 3000K · CRI > 80Ra" },
          { label: "Dissipazione", value: "Alette alluminio COOLTECH® · 15.000 ore" },
          { label: "Certificazioni", value: "BSMI R51384 · CE / RoHS" }
        ]
      }
    },
    "led-panel": {
      en: {
        name: "42W Ultra-Slim 3cm Backlit LED Panel",
        subtitle: "42W Backlit 4800lm · Ultra-Slim 3cm (600×600mm) · BSMI R51384",
        highlights: [
          "42W backlit micro-prism diffuser · 4800lm (110lm/W) · 6000K Daylight White",
          "Ultra-slim 3cm (600×600×30mm) T-bar ceiling fit · Uniform 160° glare-free spread",
          "External isolated driver (R51384) · Flicker-free eye protection · Ra > 85"
        ],
        specs: [
          { label: "Power", value: "42W Backlit LED Panel (3cm Ultra-Slim)" },
          { label: "Dimensions", value: "600mm × 600mm × 30mm" },
          { label: "Luminous Flux", value: "4800 lm · 110 lm/W" },
          { label: "CCT / CRI", value: "6000K White · Ra > 85 Full-Spectrum" },
          { label: "Beam Angle", value: "160° Uniform Micro-Prism Diffuser + 3030 LEDs" },
          { label: "Voltage / Driver", value: "AC 85–265V · Isolated Driver (Flicker-Free)" },
          { label: "Certifications", value: "BSMI R51384 · Office / Medical / Cleanroom" }
        ]
      },
      ja: {
        name: "42W 直下型 超薄型 3cm LED パネルライト",
        subtitle: "42W 直下型 4800lm · 厚さ 3cm (600×600mm) · BSMI R51384",
        highlights: [
          "42W 直下型高透過拡散板 · 4800lm（110lm/W）· 昼光色 6000K",
          "極薄 3cm（600×600×30mm）システム天井対応 · 160° 均一・低グレア配光",
          "外付け絶縁電源ドライバ（R51384）· フリッカーレス眼保護 · Ra > 85"
        ],
        specs: [
          { label: "消費電力", value: "42W 直下型 LED パネル（3cm 極薄）" },
          { label: "本体サイズ", value: "600mm × 600mm × 30mm" },
          { label: "全光束・効率", value: "4800 lm · 110 lm/W" },
          { label: "色温度・演色", value: "6000K 昼光色 · Ra > 85" },
          { label: "配光角", value: "160° マイクロプリズム拡散板 + 3030 LED" },
          { label: "電圧・ドライバ", value: "AC 85–265V · 外付け絶縁電源（フリッカーレス）" },
          { label: "認証・用途", value: "BSMI R51384 · オフィス・医療・クリーンルーム" }
        ]
      },
      es: {
        name: "Panel LED Retroiluminado 42W (3cm)",
        subtitle: "42W 4800 lm · Ultrafino 3 cm (600×600 mm) · BSMI R51384",
        highlights: [
          "Difusor microprismático de 42W · 4800 lm (110 lm/W) · Blanco 6000K",
          "Diseño ultrafino de 3 cm (600×600×30 mm) · Luz uniforme 160° sin deslumbramiento",
          "Driver aislado externo (R51384) · Sin parpadeo · CRI Ra > 85"
        ],
        specs: [
          { label: "Potencia", value: "42W Panel LED Retroiluminado (3 cm)" },
          { label: "Dimensiones", value: "600 × 600 × 30 mm" },
          { label: "Flujo luminoso", value: "4800 lm · 110 lm/W" },
          { label: "CCT / CRI", value: "6000K Blanco · Ra > 85" },
          { label: "Ángulo", value: "160° Difusor microprismático" },
          { label: "Voltaje / Driver", value: "AC 85–265V · Driver aislado sin parpadeo" },
          { label: "Certificación", value: "BSMI R51384 · Oficina / Salud / Sala limpia" }
        ]
      },
      fr: {
        name: "Dalle LED Rétroéclairée 42W Ultra-Fine (3cm)",
        subtitle: "42W 4800 lm · Ultra-fine 3 cm (600×600 mm) · BSMI R51384",
        highlights: [
          "42W à diffuseur microprismatique · 4800 lm (110 lm/W) · Blanc 6000K",
          "Épaisseur 3 cm (600×600×30 mm) · Diffusion uniforme 160° anti-éblouissement",
          "Alimentation isolée externe (R51384) · Sans scintillement · IRC Ra > 85"
        ],
        specs: [
          { label: "Puissance", value: "42W Dalle LED (3 cm)" },
          { label: "Dimensions", value: "600 × 600 × 30 mm" },
          { label: "Flux lumineux", value: "4800 lm · 110 lm/W" },
          { label: "CCT / IRC", value: "6000K · Ra > 85" },
          { label: "Angle", value: "160° Diffuseur haute transparence" },
          { label: "Tension / Driver", value: "AC 85–265V · Driver isolé sans scintillement" },
          { label: "Certifications", value: "BSMI R51384 · Bureau / Médical / Salle blanche" }
        ]
      },
      de: {
        name: "42W Ultra-Slim 3cm Backlit LED-Panel",
        subtitle: "42W 4800 lm · Ultraflach 3 cm (600×600 mm) · BSMI R51384",
        highlights: [
          "42W Backlit-Mikroprismen-Diffusor · 4800 lm (110 lm/W) · Kaltweiß 6000K",
          "Ultraflache 3 cm Bauhöhe (600×600×30 mm) · Homogene 160°-Ausleuchtung",
          "Externer isolierter Treiber (R51384) · Flimmerfrei · CRI Ra > 85"
        ],
        specs: [
          { label: "Leistung", value: "42W Backlit LED-Panel (3 cm)" },
          { label: "Abmessungen", value: "600 × 600 × 30 mm" },
          { label: "Lichtstrom", value: "4800 lm · 110 lm/W" },
          { label: "CCT / CRI", value: "6000K · Ra > 85" },
          { label: "Abstrahlwinkel", value: "160° Blendfreier Diffusor" },
          { label: "Spannung / Treiber", value: "AC 85–265V · Isolierter Treiber (flimmerfrei)" },
          { label: "Zertifikate", value: "BSMI R51384 · Büro / Medizin / Reinraum" }
        ]
      },
      it: {
        name: "Pannello LED Retroilluminato 42W (3cm)",
        subtitle: "42W 4800 lm · Ultrasottile 3 cm (600×600 mm) · BSMI R51384",
        highlights: [
          "Diffusore microprismatico da 42W · 4800 lm (110 lm/W) · Bianco 6000K",
          "Profilo ultrasottile 3 cm (600×600×30 mm) · Luce uniforme 160° antiabbagliamento",
          "Driver isolato esterno (R51384) · Zero sfarfallio · CRI Ra > 85"
        ],
        specs: [
          { label: "Potenza", value: "42W Pannello LED (3 cm)" },
          { label: "Dimensioni", value: "600 × 600 × 30 mm" },
          { label: "Flusso luminoso", value: "4800 lm · 110 lm/W" },
          { label: "CCT / CRI", value: "6000K · Ra > 85" },
          { label: "Angolo", value: "160° Diffusore ad alta trasmissione" },
          { label: "Tensione / Driver", value: "AC 85–265V · Driver isolato flicker-free" },
          { label: "Certificazioni", value: "BSMI R51384 · Ufficio / Sanità / Camera bianca" }
        ]
      }
    },
    "led-candle": {
      en: {
        name: "5W E14 Flame-Tip Wide-Angle LED Candle",
        subtitle: "5W E14 Wide-Angle LED Candle Bulb · 3000K Warm · AC 110–240V · >300°",
        highlights: [
          "High-brightness 2835 LED chips with >300° omnidirectional illumination",
          "Standard E14 small screw base · 3000K warm ambient glow",
          "AC 110–240V universal · Precision gold-anodized aluminum heatsink · 1-year warranty"
        ],
        specs: [
          { label: "Power / Base", value: "5W / E14 Flame-Tip Candle" },
          { label: "Voltage", value: "AC 110V – 240V Universal" },
          { label: "CCT / Lumens", value: "3000K Warm White · 280 lm" },
          { label: "Beam / CRI", value: ">300° Wide Angle · 75Ra" },
          { label: "Dimensions", value: "Ø33mm × H133mm" },
          { label: "Warranty", value: "1-Year Factory Warranty" }
        ]
      },
      ja: {
        name: "5W E14 広配光シャンデリア LED 電球",
        subtitle: "5W E14 シャンデリア型 LED 電球（電球色 3000K · 全電圧 >300°）",
        highlights: [
          "高輝度 2835 チップ採用 · 300° 以上の広角全方向配光",
          "E14 口金 · 落ち着いた 3000K 電球色で空間を演出",
          "AC 110–240V 全電圧対応 · 金アルミ放熱ベース · メーカー 1 年保証"
        ],
        specs: [
          { label: "消費電力・口金", value: "5W / E14 ロウソク型" },
          { label: "定格電圧", value: "AC 110V – 240V" },
          { label: "色温度・全光束", value: "3000K 電球色 · 280lm" },
          { label: "配光角・演色", value: ">300° 広角 · 75Ra" },
          { label: "サイズ", value: "Ø33mm × 高さ 133mm" },
          { label: "保証", value: "1年保証" }
        ]
      },
      es: {
        name: "Vela LED 5W E14 Punta Llama Gran Angular",
        subtitle: "5W E14 Luz Cálida 3000K · Multivoltaje AC 110–240V · >300°",
        highlights: [
          "Chips LED 2835 de alto brillo con apertura superior a 300°",
          "Casquillo E14 · Luz cálida 3000K para lámparas de araña y apliques",
          "AC 110–240V · Base disipadora de aluminio · 1 año de garantía"
        ],
        specs: [
          { label: "Potencia / Casquillo", value: "5W / E14 Vela" },
          { label: "Voltaje", value: "AC 110V – 240V" },
          { label: "CCT / Lúmenes", value: "3000K Cálido · 280 lm" },
          { label: "Ángulo / CRI", value: ">300° · 75Ra" },
          { label: "Dimensiones", value: "Ø33 mm × 133 mm" },
          { label: "Garantía", value: "1 año de garantía" }
        ]
      },
      fr: {
        name: "Bougie LED 5W E14 Flamme Grand Angle",
        subtitle: "5W E14 Blanc Chaud 3000K · AC 110–240V · >300°",
        highlights: [
          "Puces LED 2835 haute luminosité à diffusion omnidirectionnelle >300°",
          "Culot E14 · Ambiance chaleureuse 3000K pour lustres et appliques",
          "AC 110–240V · Base aluminium dissipatrice · Garantie 1 an"
        ],
        specs: [
          { label: "Puissance / Culot", value: "5W / E14 Flamme" },
          { label: "Tension", value: "AC 110V – 240V" },
          { label: "CCT / Flux", value: "3000K Chaud · 280 lm" },
          { label: "Angle / IRC", value: ">300° · 75Ra" },
          { label: "Dimensions", value: "Ø33 mm × 133 mm" },
          { label: "Garantie", value: "Garantie 1 an" }
        ]
      },
      de: {
        name: "5W E14 Weitwinkel-LED-Kerzenlampe",
        subtitle: "5W E14 Warmweiß 3000K · AC 110–240V · >300° Abstrahlwinkel",
        highlights: [
          "Leuchtstarke 2835-LEDs mit über 300° Rundum-Abstrahlung",
          "E14-Sockel · Behagliches 3000K Warmweiß für Kronleuchter & Wandleuchten",
          "AC 110–240V · Gold-eloxierter Aluminiumkühlkörper · 1 Jahr Garantie"
        ],
        specs: [
          { label: "Leistung / Sockel", value: "5W / E14 Kerze" },
          { label: "Spannung", value: "AC 110V – 240V" },
          { label: "CCT / Lichtstrom", value: "3000K Warmweiß · 280 lm" },
          { label: "Winkel / CRI", value: ">300° · 75Ra" },
          { label: "Maße", value: "Ø33 mm × H 133 mm" },
          { label: "Garantie", value: "1 Jahr Herstellergarantie" }
        ]
      },
      it: {
        name: "Candela LED 5W E14 Grandangolo",
        subtitle: "5W E14 Luce Calda 3000K · AC 110–240V · >300°",
        highlights: [
          "Chip LED 2835 ad alta luminosità con diffusione oltre 300°",
          "Attacco E14 · Luce calda 3000K per lampadari e applique",
          "AC 110–240V · Base in alluminio dissipante · Garanzia 1 anno"
        ],
        specs: [
          { label: "Potenza / Attacco", value: "5W / E14 Candela" },
          { label: "Tensione", value: "AC 110V – 240V" },
          { label: "CCT / Flusso", value: "3000K Caldo · 280 lm" },
          { label: "Angolo / CRI", value: ">300° · 75Ra" },
          { label: "Dimensioni", value: "Ø33 mm × 133 mm" },
          { label: "Garanzia", value: "Garanzia 1 anno" }
        ]
      }
    }
  };

  // Generic template helper for standard 7-language LED series (Ceiling, Tube, Strip, Radar)
  function makeLangObj(nameMap, subMap, hlMap, specRows) {
    const out = {};
    ["en", "ja", "es", "fr", "de", "it"].forEach((l) => {
      out[l] = {
        name: nameMap[l],
        subtitle: subMap[l],
        highlights: hlMap[l],
        specs: specRows.map((row) => ({ label: row.label[l], value: row.value[l] }))
      };
    });
    return out;
  }

  FULL_LED_EXTRA["led-ceiling"] = makeLangObj(
    {
      en: "50W Snowlight Tri-Proof Remote Dimming LED Ceiling Light",
      ja: "50W スノーライト 三防リモコン調光調色 LED シーリングライト",
      es: "Plafón LED 50W Snowlight Tri-Proof con Control Remoto",
      fr: "Plafonnier LED 50W Snowlight Étanche avec Télécommande",
      de: "50W Snowlight Tri-Proof LED-Deckenleuchte mit Fernbedienung",
      it: "Plafoniera LED 50W Snowlight Tri-Proof con Telecomando"
    },
    {
      en: "50W Tri-Proof (Dust/Insect/Moisture) · 2700K–6500K Remote Dimming · 20–26 m²",
      ja: "50W 三防（防塵・防虫・防湿）· リモコン無段階調光調色 (2700K–6500K) · 6–8坪対応",
      es: "50W Tri-Proof (Polvo/Insectos/Humedad) · Atenuación remota 2700K–6500K · 20–26 m²",
      fr: "50W Tri-Proof (Poussière/Insectes/Humidité) · Variation télécommandée 2700K–6500K",
      de: "50W Tri-Proof (Staub/Insekten/Feuchtigkeit) · Fernbedienung 2700K–6500K",
      it: "50W Tri-Proof (Polvere/Insetti/Umidità) · Dimmerazione remota 2700K–6500K"
    },
    {
      en: ["50W Tri-Proof sealed housing (dust, insect & moisture resistant) · 2700K–6500K remote dimming", "Eye-care low blue-light optical diffuser · Fits 20–26 m² living & bedrooms", "AC 100–240V universal · 2-year Taiwan factory warranty"],
      ja: ["50W 三防密閉構造（防塵・防虫・防湿）· リモコンで 2700K–6500K 無段階調光調色（6–8坪向け）", "ブルーライト軽減・アイケア光学ディフューザー採用", "AC 100–240V 全電圧対応 · 2年メーカー保証"],
      es: ["Diseño sellado Tri-Proof 50W · Control remoto continuo 2700K–6500K para 20–26 m²", "Difusor óptico sin luz azul dañina para cuidado ocular", "AC 100–240V universal · 2 años de garantía"],
      fr: ["Structure étanche Tri-Proof 50W · Télécommande 2700K–6500K pour pièces de 20–26 m²", "Diffuseur optique protecteur sans lumière bleue nocive", "AC 100–240V universel · Garantie 2 ans"],
      de: ["50W Tri-Proof-Gehäuse (staub-/insekten-/feuchtigkeitsdicht) · 2700K–6500K Fernbedienung", "Augenschonende Optik ohne Blaulichtgefahr", "AC 100–240V · 2 Jahre Herstellergarantie"],
      it: ["Struttura sigillata Tri-Proof 50W · Telecomando 2700K–6500K per 20–26 m²", "Diffusore ottico anti-luce blu per protezione visiva", "AC 100–240V universale · Garanzia 2 anni"]
    },
    [
      { label: { en: "Models", ja: "モデル", es: "Modelos", fr: "Modèles", de: "Modelle", it: "Modelli" }, value: { en: "50W Remote Dimming / 18W IP55 / T8 V-Shape", ja: "50W リモコン調光 / 18W IP55 / T8 山型", es: "50W Control Remoto / 18W IP55 / T8", fr: "50W Télécommande / 18W IP55 / T8", de: "50W Fernbedienung / 18W IP55 / T8", it: "50W Telecomando / 18W IP55 / T8" } },
      { label: { en: "Protection", ja: "三防構造", es: "Protección", fr: "Protection", de: "Schutz", it: "Protezione" }, value: { en: "Dustproof, Insect-proof, Moisture-proof · Low Blue-Light", ja: "防塵・防虫・防湿密閉 · 低ブルーライト設計", es: "Antipolvo, antiinsectos, antihumedad · Sin luz azul", fr: "Anti-poussière, insectes et humidité · Sans lumière bleue", de: "Staub-, Insekten- & Feuchtigkeitsschutz", it: "Antipolvere, anti-insetti, antiumidità" } },
      { label: { en: "Voltage / Warranty", ja: "電圧・保証", es: "Voltaje / Garantía", fr: "Tension / Garantie", de: "Spannung / Garantie", it: "Tensione / Garanzia" }, value: { en: "AC 100–240V Universal · 2-Year Warranty", ja: "AC 100–240V 全電圧 · 2年保証", es: "AC 100–240V · 2 años de garantía", fr: "AC 100–240V · Garantie 2 ans", de: "AC 100–240V · 2 Jahre Garantie", it: "AC 100–240V · Garanzia 2 anni" } }
    ]
  );

  FULL_LED_EXTRA["led-ceiling-18w"] = makeLangObj(
    {
      en: "18W IP55 Tri-Proof Waterproof LED Ceiling Light",
      ja: "18W IP55 三防防水 LED シーリングライト",
      es: "Plafón LED Impermeable 18W IP55 Tri-Proof",
      fr: "Plafonnier LED Étanche 18W IP55 Tri-Proof",
      de: "18W IP55 Wasserdichte Tri-Proof LED-Deckenleuchte",
      it: "Plafoniera LED Impermeabile 18W IP55 Tri-Proof"
    },
    {
      en: "18W IP55 Waterproof (20W Output) · 6000K White · Ideal for 6–10 m² Balcony / Bath",
      ja: "18W IP55 防水・防塵・防虫（20W相当の明るさ）· 昼光色 6000K · 2–3坪向け",
      es: "18W IP55 Impermeable (Brillo 20W) · Blanco 6000K · Baños y balcones",
      fr: "18W IP55 Étanche (Rendu 20W) · Blanc 6000K · Salle de bain / Balcon",
      de: "18W IP55 Wasserdicht (20W Helligkeit) · 6000K · Bad / Balkon / Flur",
      it: "18W IP55 Impermeabile (Resa 20W) · Bianco 6000K · Bagno / Balcone"
    },
    {
      en: ["IP55 moisture, dust & insect protection · Ideal for bathrooms, balconies & entryways", "18W power delivering 20W-class brightness · 6000K White · Low blue-light eye care", "Quick-mount twist base · AC 100–240V universal · 2-year warranty"],
      ja: ["IP55 防湿・防塵・防虫構造 · 浴室、ベランダ、玄関、廊下に最適", "18W で 20W クラスの高輝度 · 6000K 昼光色 · アイケア設計", "簡単クイック取付 · AC 100–240V · 2年メーカー保証"],
      es: ["IP55 contra humedad, polvo e insectos · Ideal para baños y terrazas", "18W con rendimiento de 20W · Blanco 6000K · Luz suave sin fatiga visual", "Instalación rápida · AC 100–240V · 2 años de garantía"],
      fr: ["IP55 contre humidité, poussière et insectes · Idéal salle de bain & entrée", "18W offrant une luminosité équivalente 20W · Blanc 6000K", "Montage rapide · AC 100–240V · Garantie 2 ans"],
      de: ["IP55 Schutz gegen Feuchtigkeit, Staub & Insekten · Ideal für Bad & Flur", "18W Verbrauch mit 20W Leuchtkraft · 6000K · Augenschonend", "Schnellmontage · AC 100–240V · 2 Jahre Garantie"],
      it: ["IP55 contro umidità, polvere e insetti · Ideale per bagno e ingresso", "18W con luminosità equivalente a 20W · Bianco 6000K", "Installazione rapida · AC 100–240V · Garanzia 2 anni"]
    },
    [
      { label: { en: "Power / Area", ja: "消費電力・広さ", es: "Potencia / Área", fr: "Puissance / Surface", de: "Leistung / Fläche", it: "Potenza / Area" }, value: { en: "18W (20W equiv.) · 6–10 m²", ja: "18W（20W相当）· 2–3坪", es: "18W (equiv. 20W) · 6–10 m²", fr: "18W (équiv. 20W) · 6–10 m²", de: "18W (20W Äquiv.) · 6–10 m²", it: "18W (equiv. 20W) · 6–10 m²" } },
      { label: { en: "CCT / IP", ja: "色温度・保護", es: "CCT / IP", fr: "CCT / IP", de: "CCT / IP", it: "CCT / IP" }, value: { en: "6000K White · IP55 Tri-Proof", ja: "6000K 昼光色 · IP55 三防", es: "6000K Blanco · IP55", fr: "6000K Blanc · IP55", de: "6000K Kaltweiß · IP55", it: "6000K Bianco · IP55" } },
      { label: { en: "Voltage / Warranty", ja: "電圧・保証", es: "Voltaje / Garantía", fr: "Tension / Garantie", de: "Spannung / Garantie", it: "Tensione / Garanzia" }, value: { en: "AC 100–240V · 2-Year Warranty", ja: "AC 100–240V · 2年保証", es: "AC 100–240V · 2 años", fr: "AC 100–240V · 2 ans", de: "AC 100–240V · 2 Jahre", it: "AC 100–240V · 2 anni" } }
    ]
  );

  FULL_LED_EXTRA["led-ceiling-t8"] = makeLangObj(
    {
      en: "T8 Single-Tube V-Shape LED Ceiling Fixture (2ft / 4ft)",
      ja: "T8 シングル管 山型 LED ベースライト (2尺 / 4尺 ランプ付)",
      es: "Regleta LED V-Shape T8 Monotubo (2ft / 4ft con Tubo)",
      fr: "Réglette LED V-Shape T8 Simple Tube (2ft / 4ft Inclus)",
      de: "T8 Einrohr-V-Profil LED-Deckenleuchte (2ft / 4ft inkl. Röhre)",
      it: "Plafoniera LED T8 Monotubo a V (2ft / 4ft con Tubo)"
    },
    {
      en: "T8 Single-Tube V-Shape Fixture (2ft / 4ft · High-Efficacy LED Tube Included)",
      ja: "T8 シングル管 山型ベースライト（2尺 / 4尺 · 高効率 LED 直管付属）",
      es: "Regleta V-Shape T8 Monotubo (2ft / 4ft · Incluye tubo LED)",
      fr: "Réglette V-Shape T8 Simple (2ft / 4ft · Tube LED haute efficacité inclus)",
      de: "T8 Einrohr-Deckenleuchte (2ft / 4ft · Inkl. hocheffizienter LED-Röhre)",
      it: "Plafoniera T8 Monotubo a V (2ft / 4ft · Tubo LED incluso)"
    },
    {
      en: ["Powder-coated V-shape steel housing with T8 LED tube included", "Available in 2ft and 4ft · 6000K White / 4000K Natural / 3000K Warm", "BSMI R51384 certified · AC 100–240V universal"],
      ja: ["焼付塗装スチール山型本体 · 高効率 T8 LED 直管付属ですぐ点灯", "2尺 / 4尺ラインナップ · 6000K / 4000K / 3000K から選択可能", "BSMI R51384 認証 · AC 100–240V 全電圧"],
      es: ["Cuerpo de acero lacado en V · Incluye tubo LED T8 de alta eficiencia", "Disponible en 2ft y 4ft · 6000K / 4000K / 3000K", "Certificado BSMI R51384 · AC 100–240V"],
      fr: ["Châssis acier profilé en V · Tube LED T8 haute efficacité inclus", "Formats 2ft et 4ft · 6000K / 4000K / 3000K", "Certifié BSMI R51384 · AC 100–240V"],
      de: ["Lackiertes V-Profil-Stahlgehäuse inkl. T8 LED-Röhre", "In 2ft und 4ft · 6000K / 4000K / 3000K wählbar", "BSMI R51384 zertifiziert · AC 100–240V"],
      it: ["Corpo in acciaio verniciato a V con tubo LED T8 incluso", "Formati 2ft e 4ft · 6000K / 4000K / 3000K", "Certificato BSMI R51384 · AC 100–240V"]
    },
    [
      { label: { en: "Sizes", ja: "サイズ仕様", es: "Formatos", fr: "Formats", de: "Größen", it: "Formati" }, value: { en: "T8 Single V-Shape (2ft / 4ft, Tube Included)", ja: "T8 シングル山型（2尺 / 4尺・ランプ付）", es: "T8 Monotubo (2ft / 4ft, tubo incluido)", fr: "T8 Simple (2ft / 4ft, tube inclus)", de: "T8 Einrohr (2ft / 4ft, inkl. Röhre)", it: "T8 Monotubo (2ft / 4ft, tubo incluso)" } },
      { label: { en: "CCT Options", ja: "色温度", es: "CCT", fr: "CCT", de: "Farbtemperatur", it: "CCT" }, value: { en: "6000K White / 4000K Natural / 3000K Warm", ja: "6000K 昼光色 / 4000K 白色 / 3000K 電球色", es: "6000K / 4000K / 3000K", fr: "6000K / 4000K / 3000K", de: "6000K / 4000K / 3000K", it: "6000K / 4000K / 3000K" } },
      { label: { en: "Safety", ja: "安全認証", es: "Certificación", fr: "Sécurité", de: "Zertifikat", it: "Sicurezza" }, value: { en: "BSMI R51384 · AC 100–240V", ja: "BSMI R51384 · AC 100–240V", es: "BSMI R51384 · AC 100–240V", fr: "BSMI R51384 · AC 100–240V", de: "BSMI R51384 · AC 100–240V", it: "BSMI R51384 · AC 100–240V" } }
    ]
  );

  FULL_LED_EXTRA["led-ceiling-t8-dual"] = makeLangObj(
    {
      en: "T8 Dual-Tube V-Shape LED Ceiling Fixture (2ft / 4ft)",
      ja: "T8 ダブル管 山型 LED ベースライト (2尺 / 4尺 2灯付)",
      es: "Regleta LED V-Shape T8 Doble Tubo (2ft / 4ft)",
      fr: "Réglette LED V-Shape T8 Double Tube (2ft / 4ft)",
      de: "T8 Zweirohr-V-Profil LED-Deckenleuchte (2ft / 4ft)",
      it: "Plafoniera LED T8 Doppio Tubo a V (2ft / 4ft)"
    },
    {
      en: "T8 Dual-Tube V-Shape Fixture (2ft / 4ft · Dual LED Tubes Included)",
      ja: "T8 ダブル管 山型ベースライト（2尺 / 4尺 · 高効率 LED 直管2本付）",
      es: "Regleta V-Shape T8 Doble (2ft / 4ft · Incluye 2 tubos LED)",
      fr: "Réglette V-Shape T8 Double (2ft / 4ft · 2 tubes LED inclus)",
      de: "T8 Zweirohr-Deckenleuchte (2ft / 4ft · Inkl. 2 LED-Röhren)",
      it: "Plafoniera T8 Doppio Tubo a V (2ft / 4ft · 2 tubi LED inclusi)"
    },
    {
      en: ["High-output dual-tube steel fixture with 2 T8 LED tubes included", "Available in 2ft & 4ft · Ideal for offices, classrooms & workshops", "BSMI R51384 certified · AC 100–240V universal"],
      ja: ["高輝度ダブル管スチール本体 · T8 LED 直管2本付属", "2尺 / 4尺 · オフィス、教室、工場のメイン照明に最適", "BSMI R51384 認証 · AC 100–240V 全電圧"],
      es: ["Luminaria doble de alto brillo con 2 tubos LED T8 incluidos", "Formatos 2ft y 4ft · Ideal para oficinas, aulas y talleres", "Certificado BSMI R51384 · AC 100–240V"],
      fr: ["Luminaire double haute luminosité avec 2 tubes LED T8 inclus", "Formats 2ft et 4ft · Idéal bureaux, salles de classe et ateliers", "Certifié BSMI R51384 · AC 100–240V"],
      de: ["Leistungsstarke Zweirohr-Leuchte inkl. 2 T8 LED-Röhren", "In 2ft & 4ft · Ideal für Büros, Klassenräume & Werkstätten", "BSMI R51384 zertifiziert · AC 100–240V"],
      it: ["Plafoniera doppia ad alta luminosità con 2 tubi LED T8 inclusi", "Formati 2ft e 4ft · Ideale per uffici, aule e laboratori", "Certificato BSMI R51384 · AC 100–240V"]
    },
    [
      { label: { en: "Sizes", ja: "サイズ仕様", es: "Formatos", fr: "Formats", de: "Größen", it: "Formati" }, value: { en: "T8 Dual V-Shape (2ft / 4ft, 2 Tubes Included)", ja: "T8 ダブル山型（2尺 / 4尺・2本付）", es: "T8 Doble (2ft / 4ft, 2 tubos)", fr: "T8 Double (2ft / 4ft, 2 tubes)", de: "T8 Zweirohr (2ft / 4ft, 2 Röhren)", it: "T8 Doppio (2ft / 4ft, 2 tubi)" } },
      { label: { en: "CCT Options", ja: "色温度", es: "CCT", fr: "CCT", de: "Farbtemperatur", it: "CCT" }, value: { en: "6000K White / 4000K Natural / 3000K Warm", ja: "6000K 昼光色 / 4000K 白色 / 3000K 電球色", es: "6000K / 4000K / 3000K", fr: "6000K / 4000K / 3000K", de: "6000K / 4000K / 3000K", it: "6000K / 4000K / 3000K" } },
      { label: { en: "Safety", ja: "安全認証", es: "Certificación", fr: "Sécurité", de: "Zertifikat", it: "Sicurezza" }, value: { en: "BSMI R51384 · AC 100–240V", ja: "BSMI R51384 · AC 100–240V", es: "BSMI R51384 · AC 100–240V", fr: "BSMI R51384 · AC 100–240V", de: "BSMI R51384 · AC 100–240V", it: "BSMI R51384 · AC 100–240V" } }
    ]
  );

  FULL_LED_EXTRA["led-tube"] = makeLangObj(
    {
      en: "T8 Aluminum-Cooled LED Tube (1ft–4ft)",
      ja: "T8 独自アルミ放熱 LED 直管ランプ (1尺–4尺)",
      es: "Tubo LED T8 Disipación Aluminio (1ft–4ft)",
      fr: "Tube LED T8 Dissipateur Aluminium (1ft–4ft)",
      de: "T8 Aluminium-Gekühlte LED-Röhre (1ft–4ft)",
      it: "Tubo LED T8 Dissipazione Alluminio (1ft–4ft)"
    },
    {
      en: "T8 Aluminum-Cooled LED Tube (1ft / 2ft / 3ft / 4ft · AC 100–260V)",
      ja: "独自アルミ放熱 T8 LED ランプ（1尺 / 2尺 / 3尺 / 4尺 · 全電圧）",
      es: "Tubo LED T8 Aluminio (1ft / 2ft / 3ft / 4ft · Multivoltaje)",
      fr: "Tube LED T8 Aluminium (1ft / 2ft / 3ft / 4ft · AC 100–260V)",
      de: "T8 Aluminium-LED-Röhre (1ft / 2ft / 3ft / 4ft · AC 100–260V)",
      it: "Tubo LED T8 Alluminio (1ft / 2ft / 3ft / 4ft · AC 100–260V)"
    },
    {
      en: ["Exclusive aluminum thermal spine · AC 100–260V · Low blue-light hazard", "Full sizes: 1ft 5W / 2ft 10W / 3ft 16W / 4ft 21W", "Over 55% energy savings vs fluorescent tubes · Instant flicker-free start"],
      ja: ["独自アルミ放熱バックバー · AC 100–260V · ブルーライト軽減・高省エネ", "1尺 5W / 2尺 10W / 3尺 16W / 4尺 21W のフルサイズ展開", "従来蛍光灯比 55% 以上省エネ · 瞬時点灯・チラつきなし"],
      es: ["Chasis trasero de aluminio refrigerante · AC 100–260V · Sin luz azul dañina", "Tamaños: 1ft 5W / 2ft 10W / 3ft 16W / 4ft 21W", "Más de 55% de ahorro frente a tubos fluorescentes · Encendido instantáneo"],
      fr: ["Dissipateur aluminium intégré · AC 100–260V · Sans lumière bleue nocive", "Tailles : 1ft 5W / 2ft 10W / 3ft 16W / 4ft 21W", "Plus de 55% d'économie d'énergie · Allumage instantané sans scintillement"],
      de: ["Exklusive Aluminium-Kühlrückseite · AC 100–260V · Kein Blaulichtrisiko", "Größen: 1ft 5W / 2ft 10W / 3ft 16W / 4ft 21W", "Über 55% Energieersparnis · Sofortstart ohne Flackern"],
      it: ["Dissipatore posteriore in alluminio · AC 100–260V · Bassa luce blu", "Formati: 1ft 5W / 2ft 10W / 3ft 16W / 4ft 21W", "Oltre il 55% di risparmio energetico · Accensione istantanea"]
    },
    [
      { label: { en: "Length & Power", ja: "サイズ・出力", es: "Longitud / Potencia", fr: "Longueur / Puissance", de: "Länge / Leistung", it: "Lunghezza / Potenza" }, value: { en: "1ft 5W / 2ft 10W / 3ft 16W / 4ft 21W", ja: "1尺 5W / 2尺 10W / 3尺 16W / 4尺 21W", es: "1ft 5W / 2ft 10W / 3ft 16W / 4ft 21W", fr: "1ft 5W / 2ft 10W / 3ft 16W / 4ft 21W", de: "1ft 5W / 2ft 10W / 3ft 16W / 4ft 21W", it: "1ft 5W / 2ft 10W / 3ft 16W / 4ft 21W" } },
      { label: { en: "Thermal & Eye Care", ja: "放熱・アイケア", es: "Refrigeración", fr: "Refroidissement", de: "Kühlung", it: "Dissipazione" }, value: { en: "Aluminum Cooling · Low Blue-Light", ja: "独自アルミ放熱 · ブルーライト軽減", es: "Aluminio refrigerante · Sin luz azul", fr: "Aluminium · Protection oculaire", de: "Aluminiumkühlung · Augenschonend", it: "Alluminio · Protezione visiva" } },
      { label: { en: "Voltage", ja: "対応電圧", es: "Voltaje", fr: "Tension", de: "Spannung", it: "Tensione" }, value: { en: "AC 100–260V Universal", ja: "AC 100–260V 全電圧", es: "AC 100–260V", fr: "AC 100–260V", de: "AC 100–260V", it: "AC 100–260V" } }
    ]
  );

  FULL_LED_EXTRA["led-tube-golden"] = makeLangObj(
    {
      en: "Golden Warrior T8 4ft 5000K Eye-Care High-CRI LED Tube",
      ja: "ゴールデンウォーリア T8 4尺 5000K 高演色アイケア LED 直管",
      es: "Tubo LED Golden Warrior T8 4ft 5000K Alto CRI",
      fr: "Tube LED Golden Warrior T8 4ft 5000K Haut IRC",
      de: "Golden Warrior T8 4ft 5000K High-CRI LED-Röhre",
      it: "Tubo LED Golden Warrior T8 4ft 5000K Alto CRI"
    },
    {
      en: "Golden Warrior T8 4ft 5000K Eye-Care LED Tube (PF > 0.99 · CRI > 85)",
      ja: "ゴールデンウォーリア T8 4尺 5000K アイケア高演色（PF > 0.99 · CRI > 85）",
      es: "Tubo T8 4ft 5000K Cuidado Ocular (PF > 0.99 · CRI > 85)",
      fr: "Tube T8 4ft 5000K Confort Visuel (PF > 0.99 · IRC > 85)",
      de: "T8 4ft 5000K Augenschonende High-CRI Röhre (PF > 0.99 · CRI > 85)",
      it: "Tubo T8 4ft 5000K Comfort Visivo (PF > 0.99 · CRI > 85)"
    },
    {
      en: ["PF > 0.99 precision driver · High CRI > 85 restores true natural colors", "5000K eye-care daylight · Zero blue-light hazard · Aluminum heatsink", "T8 4ft (120cm) AC 100–260V universal · 2-year factory warranty"],
      ja: ["PF > 0.99 高力率設計 · 高演色 CRI > 85 で自然な色合いを忠実再現", "5000K アイケア白色 · ブルーライト軽減 · アルミ放熱で光束維持", "T8 4尺 (120cm) AC 100–260V · メーカー 2 年保証"],
      es: ["Factor de potencia PF > 0.99 · CRI > 85 para colores reales", "5000K neutro protector ocular · Disipador de aluminio", "T8 4ft (120 cm) AC 100–260V · 2 años de garantía"],
      fr: ["Facteur de puissance PF > 0,99 · IRC > 85 fidélité des couleurs", "5000K confort visuel · Dissipateur aluminium durable", "T8 4ft (120 cm) AC 100–260V · Garantie 2 ans"],
      de: ["Leistungsfaktor PF > 0,99 · CRI > 85 für naturgetreue Farbwiedergabe", "5000K augenschonendes Tageslicht · Aluminiumkühlung", "T8 4ft (120 cm) AC 100–260V · 2 Jahre Garantie"],
      it: ["Fattore di potenza PF > 0,99 · CRI > 85 colori reali", "5000K luce neutra riposante · Dissipatore in alluminio", "T8 4ft (120 cm) AC 100–260V · Garanzia 2 anni"]
    },
    [
      { label: { en: "Size & Power", ja: "サイズ・力率", es: "Tamaño / FP", fr: "Taille / FP", de: "Größe / PF", it: "Dimensione / PF" }, value: { en: "T8 4ft (120cm) · 21W · PF > 0.99", ja: "T8 4尺 (120cm) · 21W · PF > 0.99", es: "T8 4ft (120 cm) · 21W · PF > 0.99", fr: "T8 4ft (120 cm) · 21W · PF > 0,99", de: "T8 4ft (120 cm) · 21W · PF > 0,99", it: "T8 4ft (120 cm) · 21W · PF > 0,99" } },
      { label: { en: "CRI & CCT", ja: "演色性・色温度", es: "CRI / CCT", fr: "IRC / CCT", de: "CRI / CCT", it: "CRI / CCT" }, value: { en: "CRI > 85 · 5000K Eye-Care White", ja: "CRI > 85 · 5000K アイケア白", es: "CRI > 85 · 5000K Blanco Neutro", fr: "IRC > 85 · 5000K Blanc Neutre", de: "CRI > 85 · 5000K Tageslicht", it: "CRI > 85 · 5000K Bianco Neutro" } },
      { label: { en: "Voltage / Warranty", ja: "電圧・保証", es: "Voltaje / Garantía", fr: "Tension / Garantie", de: "Spannung / Garantie", it: "Tensione / Garanzia" }, value: { en: "AC 100–260V · 2-Year Warranty", ja: "AC 100–260V · 2年保証", es: "AC 100–260V · 2 años", fr: "AC 100–260V · 2 ans", de: "AC 100–260V · 2 Jahre", it: "AC 100–260V · 2 anni" } }
    ]
  );

  FULL_LED_EXTRA["led-tube-t5"] = makeLangObj(
    {
      en: "T5 Integrated Seamless-Link LED Batten Tube (1ft–4ft)",
      ja: "T5 一体型シームレス連結 LED 棚下・間接照明バー (1尺–4尺)",
      es: "Regleta LED Integrada T5 Enlazable Sin Sombras (1ft–4ft)",
      fr: "Réglette LED Intégrée T5 Raccordable Sans Ombre (1ft–4ft)",
      de: "T5 Integrierte Nahtlos-Kopplungs LED-Lichtleiste (1ft–4ft)",
      it: "Barra LED Integrata T5 Collegabile Senza Ombre (1ft–4ft)"
    },
    {
      en: "T5 Integrated Seamless-Link LED Batten (1ft / 2ft / 3ft / 4ft · AC 100–260V)",
      ja: "T5 一体型シームレス連結 LED バー（1尺 / 2尺 / 3尺 / 4尺）",
      es: "T5 Integrada Enlazable Sin Sombras (1ft / 2ft / 3ft / 4ft)",
      fr: "T5 Intégrée Raccordable (1ft / 2ft / 3ft / 4ft)",
      de: "T5 Integrierte Lichtleiste (1ft / 2ft / 3ft / 4ft)",
      it: "T5 Integrata Collegabile (1ft / 2ft / 3ft / 4ft)"
    },
    {
      en: ["Driver-free direct install · Seamless end-to-end linking for coves & shelves", "Aluminum cooling body · 1ft 5W / 2ft 10W / 3ft 15W / 4ft 21W", "AC 100–260V universal · 6000K White / 4000K Natural / 3000K Warm"],
      ja: ["安定器不要の直結施工 · 継ぎ目のないシームレス連結で間接照明に最適", "独自アルミ放熱構造 · 1尺 5W / 2尺 10W / 3尺 15W / 4尺 21W", "AC 100–260V 全電圧 · 6000K / 4000K / 3000K 対応"],
      es: ["Instalación directa sin balasto · Conexión continua sin zonas oscuras", "Cuerpo de aluminio · 1ft 5W / 2ft 10W / 3ft 15W / 4ft 21W", "AC 100–260V · Blanco 6000K / Neutro 4000K / Cálido 3000K"],
      fr: ["Installation directe sans ballast · Raccordement continu sans zone d'ombre", "Corps aluminium · 1ft 5W / 2ft 10W / 3ft 15W / 4ft 21W", "AC 100–260V · 6000K / 4000K / 3000K"],
      de: ["Direktanschluss ohne Vorschaltgerät · Nahtlose Reihenschaltung für Vouten", "Aluminiumgehäuse · 1ft 5W / 2ft 10W / 3ft 15W / 4ft 21W", "AC 100–260V · 6000K / 4000K / 3000K"],
      it: ["Installazione diretta senza reattore · Collegamento continuo senza ombre", "Corpo in alluminio · 1ft 5W / 2ft 10W / 3ft 15W / 4ft 21W", "AC 100–260V · 6000K / 4000K / 3000K"]
    },
    [
      { label: { en: "Sizes & Power", ja: "サイズ・出力", es: "Longitud / Potencia", fr: "Longueur / Puissance", de: "Länge / Leistung", it: "Lunghezza / Potenza" }, value: { en: "1ft 5W / 2ft 10W / 3ft 15W / 4ft 21W", ja: "1尺 5W / 2尺 10W / 3尺 15W / 4尺 21W", es: "1ft 5W / 2ft 10W / 3ft 15W / 4ft 21W", fr: "1ft 5W / 2ft 10W / 3ft 15W / 4ft 21W", de: "1ft 5W / 2ft 10W / 3ft 15W / 4ft 21W", it: "1ft 5W / 2ft 10W / 3ft 15W / 4ft 21W" } },
      { label: { en: "Linking & Body", ja: "連結・放熱", es: "Conexión", fr: "Raccordement", de: "Kopplung", it: "Collegamento" }, value: { en: "Seamless Linking · Aluminum Cooling", ja: "シームレス連結 · アルミ放熱", es: "Enlace continuo · Aluminio", fr: "Raccordement continu · Aluminium", de: "Nahtlose Kopplung · Aluminium", it: "Collegamento continuo · Alluminio" } },
      { label: { en: "Voltage", ja: "対応電圧", es: "Voltaje", fr: "Tension", de: "Spannung", it: "Tensione" }, value: { en: "AC 100–260V Universal", ja: "AC 100–260V 全電圧", es: "AC 100–260V", fr: "AC 100–260V", de: "AC 100–260V", it: "AC 100–260V" } }
    ]
  );

  FULL_LED_EXTRA["led-tube-t5-hicri"] = makeLangObj(
    {
      en: "High-CRI 85Ra CNS Certified 2nd-Gen T5 Integrated LED Batten",
      ja: "高演色 85Ra CNS 認証 第2世代 T5 一体型 LED バー (1尺–4尺)",
      es: "Regleta LED T5 2ª Gen Alto CRI 85Ra Certificada CNS (1ft–4ft)",
      fr: "Réglette LED T5 2e Gén Haut IRC 85Ra Certifiée CNS (1ft–4ft)",
      de: "High-CRI 85Ra CNS-Zertifizierte T5 Gen-2 LED-Lichtleiste (1ft–4ft)",
      it: "Barra LED T5 Gen-2 Alto CRI 85Ra Certificata CNS (1ft–4ft)"
    },
    {
      en: "High-CRI 85Ra CNS Certified 2nd-Gen T5 LED Batten (1ft–4ft · OEM Ready)",
      ja: "高演色 85Ra · CNS 認証 T5 第2世代一体型（1尺–4尺 · OEM 対応）",
      es: "T5 2ª Gen Alto CRI 85Ra · Certificada CNS (1ft–4ft · Apta para OEM)",
      fr: "T5 2e Gén Haut IRC 85Ra · Certifiée CNS (1ft–4ft · Prête OEM)",
      de: "T5 Gen-2 High-CRI 85Ra · CNS-zertifiziert (1ft–4ft · OEM-fähig)",
      it: "T5 Gen-2 Alto CRI 85Ra · Certificata CNS (1ft–4ft · Pronta per OEM)"
    },
    {
      en: ["Up to 120 lm/W Taiwan 2835 SMD LEDs · Ra ≥ 85 true-color rendering", "Full 1ft 5W / 2ft 10W / 3ft 15W / 4ft 21W lineup · OEM/ODM supported", "CNS certified · Extruded aluminum body · Seamless dual-end link · 2-yr warranty"],
      ja: ["最大 120 lm/W 台湾製 2835 LED 搭載 · Ra≥85 高演色性", "1尺 5W / 2尺 10W / 3尺 15W / 4尺 21W · OEM/ODM カスタム対応", "CNS 安全認証取得 · 純アルミ放熱本体 · 両端シームレス連結 · 2年保証"],
      es: ["Hasta 120 lm/W con chips 2835 · Ra ≥ 85 alta fidelidad cromática", "1ft 5W / 2ft 10W / 3ft 15W / 4ft 21W · Disponible para OEM/ODM", "Certificación CNS · Aluminio extruido · Enlace continuo · 2 años de garantía"],
      fr: ["Jusqu'à 120 lm/W LED 2835 · Ra ≥ 85 rendu fidèle des couleurs", "1ft 5W / 2ft 10W / 3ft 15W / 4ft 21W · Prise en charge OEM/ODM", "Certifié CNS · Corps aluminium extrudé · Raccordement continu · 2 ans"],
      de: ["Bis zu 120 lm/W SMD-2835 LEDs · Ra ≥ 85 Farbwiedergabe", "1ft 5W / 2ft 10W / 3ft 15W / 4ft 21W · OEM/ODM-fähig", "CNS-zertifiziert · Aluminium-Kühlkörper · Nahtlose Kopplung · 2 Jahre Garantie"],
      it: ["Fino a 120 lm/W LED SMD 2835 · Ra ≥ 85 resa cromatica fedele", "1ft 5W / 2ft 10W / 3ft 15W / 4ft 21W · Supporto OEM/ODM", "Certificato CNS · Corpo in alluminio · Collegamento continuo · 2 anni"]
    },
    [
      { label: { en: "Model Series", ja: "型番シリーズ", es: "Serie", fr: "Série", de: "Modellserie", it: "Serie" }, value: { en: "KQ-T5-HICRI-1FT / 2FT / 3FT / 4FT", ja: "KQ-T5-HICRI-1FT / 2FT / 3FT / 4FT", es: "KQ-T5-HICRI-1FT / 2FT / 3FT / 4FT", fr: "KQ-T5-HICRI-1FT / 2FT / 3FT / 4FT", de: "KQ-T5-HICRI-1FT / 2FT / 3FT / 4FT", it: "KQ-T5-HICRI-1FT / 2FT / 3FT / 4FT" } },
      { label: { en: "Rated Power", ja: "定格消費電力", es: "Potencia", fr: "Puissance", de: "Nennleistung", it: "Potenza" }, value: { en: "1ft 5W | 2ft 10W | 3ft 15W | 4ft 21W", ja: "1尺 5W | 2尺 10W | 3尺 15W | 4尺 21W", es: "1ft 5W | 2ft 10W | 3ft 15W | 4ft 21W", fr: "1ft 5W | 2ft 10W | 3ft 15W | 4ft 21W", de: "1ft 5W | 2ft 10W | 3ft 15W | 4ft 21W", it: "1ft 5W | 2ft 10W | 3ft 15W | 4ft 21W" } },
      { label: { en: "Dimensions", ja: "本体サイズ", es: "Dimensiones", fr: "Dimensions", de: "Abmessungen", it: "Dimensioni" }, value: { en: "300 / 600 / 900 / 1200 mm (22 × 34 mm)", ja: "300 / 600 / 900 / 1200 mm (22 × 34 mm)", es: "300 / 600 / 900 / 1200 mm", fr: "300 / 600 / 900 / 1200 mm", de: "300 / 600 / 900 / 1200 mm", it: "300 / 600 / 900 / 1200 mm" } },
      { label: { en: "Luminous Flux", ja: "全光束", es: "Flujo luminoso", fr: "Flux lumineux", de: "Lichtstrom", it: "Flusso luminoso" }, value: { en: "550 / 1100 / 1650 / 2050–2400 lm", ja: "550 / 1100 / 1650 / 2050–2400 lm", es: "550 / 1100 / 1650 / 2050–2400 lm", fr: "550 / 1100 / 1650 / 2050–2400 lm", de: "550 / 1100 / 1650 / 2050–2400 lm", it: "550 / 1100 / 1650 / 2050–2400 lm" } },
      { label: { en: "Efficacy & CRI", ja: "効率・演色性", es: "Eficacia / CRI", fr: "Efficacité / IRC", de: "Effizienz / CRI", it: "Efficienza / CRI" }, value: { en: "110–120 lm/W · Ra ≥ 85 (OEM Ra ≥ 90)", ja: "110–120 lm/W · Ra ≥ 85 (OEM Ra ≥ 90)", es: "110–120 lm/W · Ra ≥ 85", fr: "110–120 lm/W · Ra ≥ 85", de: "110–120 lm/W · Ra ≥ 85", it: "110–120 lm/W · Ra ≥ 85" } },
      { label: { en: "Voltage & Driver", ja: "電圧・ドライバ", es: "Voltaje / Driver", fr: "Tension / Driver", de: "Spannung / Treiber", it: "Tensione / Driver" }, value: { en: "AC 100–260V · CNS Driver · PF ≥ 0.90 · Flicker-Free", ja: "AC 100–260V · CNS 認証ドライバ · PF ≥ 0.90", es: "AC 100–260V · Driver CNS · PF ≥ 0.90", fr: "AC 100–260V · Driver CNS · PF ≥ 0,90", de: "AC 100–260V · CNS-Treiber · PF ≥ 0,90", it: "AC 100–260V · Driver CNS · PF ≥ 0,90" } },
      { label: { en: "Warranty & OEM", ja: "保証・OEM", es: "Garantía / OEM", fr: "Garantie / OEM", de: "Garantie / OEM", it: "Garanzia / OEM" }, value: { en: "2-Year Warranty · Laser Logo & Custom OEM Ready", ja: "2年メーカー保証 · OEM レーザー刻印・特注対応", es: "2 años de garantía · Servicio OEM/ODM", fr: "Garantie 2 ans · Personnalisation OEM/ODM", de: "2 Jahre Garantie · OEM/ODM-fähig", it: "Garanzia 2 anni · Supporto OEM/ODM" } }
    ]
  );

  FULL_LED_EXTRA["led-strip"] = makeLangObj(
    {
      en: "IP67 Waterproof Double-Row LED Strip (White / Warm / Blue / RGB)",
      ja: "IP67 防水ダブルライン LED テープライト (昼光/電球/青/RGB)",
      es: "Tira LED Impermeable IP67 Doble Fila (Blanco / Cálido / Azul / RGB)",
      fr: "Ruban LED Étanche IP67 Double Rangée (Blanc / Chaud / Bleu / RGB)",
      de: "IP67 Wasserdichter Zweireihen-LED-Streifen (Weiß / Warm / Blau / RGB)",
      it: "Striscia LED Impermeabile IP67 Doppia Fila (Bianco / Caldo / Blu / RGB)"
    },
    {
      en: "IP67 Silicone-Sealed Double-Row 2835 / RGB LED Strip (AC 110V)",
      ja: "IP67 シリコン完全防水 ダブルライン 2835 / RGB LED テープ（110V専用）",
      es: "Tira LED IP67 Silicona Doble Fila 2835 / RGB (110V)",
      fr: "Ruban LED IP67 Silicone Double Rangée 2835 / RGB (110V)",
      de: "IP67 Silikon-LED-Streifen 2835 / RGB (110V)",
      it: "Striscia LED IP67 Silicone Doppia Fila 2835 / RGB (110V)"
    },
    {
      en: ["180 LEDs/m double-row high-lumen 2835 chips (PF > 0.99)", "Full silicone-tube IP67 waterproof for coves, showcases, kitchens & gaming", "110V design in 6000K White, 3000K Warm, Ice Blue & RGB 3-color"],
      ja: ["180灯/m ダブル配列高輝度 2835 チップ（PF > 0.99）", "シリコン完全被覆 IP67 防水 · 間接照明、ショーケース、ゲーミング空間に最適", "110V 専用 · 6000K白 / 3000K電球 / アイスブルー / RGB 3色展開"],
      es: ["Doble fila de 180 LEDs/m 2835 de alto brillo (PF > 0.99)", "Cubierta de silicona IP67 impermeable para vitrinas, cocinas y gaming", "Diseño 110V en Blanco 6000K, Cálido 3000K, Azul y RGB"],
      fr: ["Double rangée 180 LED/m 2835 haute luminosité (PF > 0,99)", "Gaine silicone IP67 étanche pour corniches, vitrines et setups gaming", "Version 110V en Blanc 6000K, Chaud 3000K, Bleu et RGB"],
      de: ["180 LEDs/m Zweireihen-2835-Chips (PF > 0,99) für doppelte Helligkeit", "IP67 Silikon-Vollummantelung für Vitrinen, Küchen & Gaming-Setups", "110V Ausführung in 6000K, 3000K, Eisblau & RGB"],
      it: ["Doppia fila 180 LED/m chip 2835 ad alta luminosità (PF > 0,99)", "Rivestimento in silicone IP67 impermeabile per vetrine e gaming", "Versione 110V in Bianco 6000K, Caldo 3000K, Blu e RGB"]
    },
    [
      { label: { en: "LED Chips", ja: "LED チップ", es: "Chips LED", fr: "Puces LED", de: "LED-Chips", it: "Chip LED" }, value: { en: "Double-Row 2835 (180/m · PF > 0.99) / 5050 RGB", ja: "ダブルライン 2835 (180灯/m · PF>0.99) / 5050 RGB", es: "2835 Doble Fila (180/m) / 5050 RGB", fr: "2835 Double (180/m) / 5050 RGB", de: "2835 Zweireihe (180/m) / 5050 RGB", it: "2835 Doppia Fila (180/m) / 5050 RGB" } },
      { label: { en: "Colors", ja: "発光色", es: "Colores", fr: "Couleurs", de: "Lichtfarben", it: "Colori" }, value: { en: "6000K White / 3000K Warm / Ice Blue / RGB", ja: "6000K 白 / 3000K 暖色 / ブルー / RGB", es: "Blanco 6000K / Cálido 3000K / Azul / RGB", fr: "Blanc 6000K / Chaud 3000K / Bleu / RGB", de: "6000K / 3000K / Eisblau / RGB", it: "Bianco 6000K / Caldo 3000K / Blu / RGB" } },
      { label: { en: "Voltage / IP", ja: "電圧・防水", es: "Voltaje / IP", fr: "Tension / IP", de: "Spannung / IP", it: "Tensione / IP" }, value: { en: "AC 110V · IP67 Waterproof · 6-Month Replacement", ja: "AC 110V · IP67 防水 · 半年交換保証", es: "AC 110V · IP67 Impermeable", fr: "AC 110V · IP67 Étanche", de: "AC 110V · IP67 Wasserdicht", it: "AC 110V · IP67 Impermeabile" } }
    ]
  );

  FULL_LED_EXTRA["led-strip-controller"] = makeLangObj(
    {
      en: "8-Mode Controller Adapter Cable (For RGB LED Strip)",
      ja: "8モード切替コントローラーケーブル (RGB LED テープ専用)",
      es: "Cable Controlador 8 Modos (Para Tira LED RGB)",
      fr: "Câble Contrôleur 8 Modes (Pour Ruban LED RGB)",
      de: "8-Modi-Steuerkabel (Für RGB-LED-Streifen)",
      it: "Cavo Controller 8 Modalità (Per Striscia LED RGB)"
    },
    {
      en: "8-Mode Dynamic Controller Adapter for RGB 3-Color LED Strip (AC 110V)",
      ja: "RGB 3色 LED テープ専用 · 8種発光パターン切替コントローラー（110V）",
      es: "Controlador de 8 modos para tira LED RGB (AC 110V)",
      fr: "Contrôleur 8 modes pour ruban LED RGB (AC 110V)",
      de: "8-Modi-Controller-Adapter für RGB-LED-Streifen (AC 110V)",
      it: "Adattatore controller 8 modalità per striscia LED RGB (AC 110V)"
    },
    {
      en: ["Plug-and-play controller built for Kiss Quiet RGB waterproof LED strips", "One-button 8 modes: Steady, Slow Fade, Wave, Flash, Sequence, Combo & more", "Standard 2-pin plug · Waterproof inline connector · Insulated housing"],
      ja: ["Kiss Quiet RGB 防水 LED テープ専用の簡単プラグ接続", "ボタン1つで常時点灯・スロー・ウェーブ・フラッシュなど8パターン切替", "標準2ピン電源プラグ · 専用防水コネクタ · 難燃絶縁ケース"],
      es: ["Diseño plug-and-play para tiras LED RGB Kiss Quiet", "8 modos con un botón: fijo, onda, desvanecimiento, destello y más", "Enchufe estándar 2 pines · Conector estanco · Carcasa aislada"],
      fr: ["Plug-and-play pour rubans LED RGB Kiss Quiet", "8 modes par bouton : fixe, vague, fondu lent, flash et séquence", "Prise 2 broches · Connecteur étanche · Boîtier isolé"],
      de: ["Plug-and-Play für Kiss Quiet RGB-LED-Streifen", "8 Effekte per Knopfdruck: Dauerlicht, Welle, Blitz, Sequenz u.a.", "2-Pol-Stecker · Wasserdichter Verbinder · Isoliertes Gehäuse"],
      it: ["Plug-and-play per strisce LED RGB Kiss Quiet", "8 modalità con un clic: fisso, onda, dissolvenza, flash e altro", "Spina 2 poli · Connettore stagno · Guscio isolato"]
    },
    [
      { label: { en: "Compatibility", ja: "対応製品", es: "Compatibilidad", fr: "Compatibilité", de: "Kompatibilität", it: "Compatibilità" }, value: { en: "RGB 3-Color LED Strip (Add-on NT$160)", ja: "RGB 3色 LED テープ専用（単体 NT$160）", es: "Tira LED RGB 3 colores", fr: "Ruban LED RGB 3 couleurs", de: "RGB-LED-Streifen", it: "Striscia LED RGB" } },
      { label: { en: "8 Light Modes", ja: "8種モード", es: "8 Modos", fr: "8 Modes", de: "8 Modi", it: "8 Modalità" }, value: { en: "Steady / Slow / Wave / Flash / Chase / Combo", ja: "常灯 / スロー / ウェーブ / 点滅 / 連続 / コンボ", es: "Fijo / Lento / Onda / Flash / Secuencia", fr: "Fixe / Lent / Vague / Flash / Séquence", de: "Dauer / Langsam / Welle / Blitz / Kombi", it: "Fisso / Lento / Onda / Flash / Combo" } },
      { label: { en: "Power", ja: "電源仕様", es: "Alimentación", fr: "Alimentation", de: "Stromversorgung", it: "Alimentazione" }, value: { en: "AC 110V 2-Pin Plug · Insulated Safety Case", ja: "AC 110V 2ピンプラグ · 安全絶縁仕様", es: "AC 110V · Carcasa aislada", fr: "AC 110V · Boîtier isolé", de: "AC 110V · Isoliertes Gehäuse", it: "AC 110V · Scocca isolata" } }
    ]
  );

  FULL_LED_EXTRA["led-strip-adapter"] = makeLangObj(
    {
      en: "110V Power Adapter Cable (For Single-Color LED Strip)",
      ja: "LED テープ用 110V 整流電源ケーブル (単色専用)",
      es: "Cable Adaptador 110V (Para Tira LED Monocolor)",
      fr: "Câble Alimentation 110V (Pour Ruban LED Monocouleur)",
      de: "110V Netzadapterkabel (Für Einfarbige LED-Streifen)",
      it: "Cavo Alimentazione 110V (Per Striscia LED Monocolore)"
    },
    {
      en: "110V Rectifier Power Cable for Single-Color LED Strips (White / Warm / Blue)",
      ja: "単色（昼光/電球/青）防水 LED テープ専用 110V 整流電源コード",
      es: "Cable rectificador 110V para tiras LED monocolor",
      fr: "Câble redresseur 110V pour rubans LED monocouleurs",
      de: "110V Gleichrichter-Netzkabel für einfarbige LED-Streifen",
      it: "Cavo raddrizzatore 110V per strisce LED monocolore"
    },
    {
      en: ["Built for Kiss Quiet single-color 2835 double-row LED strips", "Integrated safety rectifier box · Heavy-duty flame-retardant cable", "Standard 2-pin plug + quick-lock connector (Add-on NT$60)"],
      ja: ["Kiss Quiet 単色 2835 ダブルライン LED テープ専用", "安全整流ボックス内蔵 · 太径難燃ケーブルで安定給電", "2ピンプラグ＋クイック防水コネクタで即使用可能（単体 NT$60）"],
      es: ["Compatible con tiras LED monocolor 2835 Kiss Quiet", "Caja rectificadora de seguridad integrada · Cable ignífugo reforzado", "Enchufe estándar 2 pines + conector rápido"],
      fr: ["Pour rubans LED monocouleurs 2835 Kiss Quiet", "Boîtier redresseur de sécurité intégré · Câble ignifugé renforcé", "Prise 2 broches + connecteur rapide"],
      de: ["Für einfarbige Kiss Quiet 2835 LED-Streifen", "Integrierte Gleichrichterbox · Flammhemmendes Starkstromkabel", "2-Pol-Stecker + Schnellverbinder"],
      it: ["Per strisce LED monocolore 2835 Kiss Quiet", "Scatola raddrizzatrice integrata · Cavo ignifugo rinforzato", "Spina 2 poli + connettore rapido"]
    },
    [
      { label: { en: "Compatibility", ja: "対応製品", es: "Compatibilidad", fr: "Compatibilité", de: "Kompatibilität", it: "Compatibilità" }, value: { en: "White / Warm / Blue Single-Color LED Strips", ja: "白 / 電球 / 青 単色 LED テープ専用", es: "Tiras monocolor Blanco / Cálido / Azul", fr: "Rubans monocouleurs Blanc / Chaud / Bleu", de: "Einfarbige LED-Streifen (Weiß/Warm/Blau)", it: "Strisce monocolore Bianco / Caldo / Blu" } },
      { label: { en: "Power", ja: "電源仕様", es: "Alimentación", fr: "Alimentation", de: "Stromversorgung", it: "Alimentazione" }, value: { en: "AC 110V 2-Pin Plug · Built-in Rectifier", ja: "AC 110V 2ピンプラグ · 整流器内蔵", es: "AC 110V · Rectificador integrado", fr: "AC 110V · Redresseur intégré", de: "AC 110V · Integrierter Gleichrichter", it: "AC 110V · Raddrizzatore integrato" } },
      { label: { en: "Build", ja: "構造特徴", es: "Construcción", fr: "Construction", de: "Bauweise", it: "Struttura" }, value: { en: "Reinforced Flame-Retardant Cable · Quick Plug", ja: "太径難燃コード · クイック接続端子", es: "Cable ignífugo reforzado · Conexión rápida", fr: "Câble ignifugé · Connexion rapide", de: "Flammhemmendes Kabel · Schnellstecker", it: "Cavo ignifugo · Innesto rapido" } }
    ]
  );

  FULL_LED_EXTRA["led-tube-radar-2ft"] = makeLangObj(
    {
      en: "T8 2ft Microwave Radar Sensor LED Tube (9W Full / 3W Standby)",
      ja: "T8 2尺 マイクロ波レーダー人感 LED ランプ (全灯9W / 常夜3W)",
      es: "Tubo LED T8 2ft Sensor Radar Microondas (9W / 3W)",
      fr: "Tube LED T8 2ft Détecteur Radar Micro-Ondes (9W / 3W)",
      de: "T8 2ft Mikrowellen-Radarsensor LED-Röhre (9W / 3W)",
      it: "Tubo LED T8 2ft Sensore Radar Microonde (9W / 3W)"
    },
    {
      en: "T8 2ft Microwave Radar LED Tube (9W Active / 3W Dim · 6000K White)",
      ja: "T8 2尺 マイクロ波レーダー感応 LED 直管（全灯9W / 待機3W · 昼光色6000K）",
      es: "Tubo T8 2ft Sensor Radar (9W activo / 3W reposo · Blanco 6000K)",
      fr: "Tube T8 2ft Radar Micro-Ondes (9W actif / 3W veille · Blanc 6000K)",
      de: "T8 2ft Mikrowellen-Sensorröhre (9W Voll / 3W Standby · 6000K)",
      it: "Tubo T8 2ft Sensore Radar (9W attivo / 3W standby · Bianco 6000K)"
    },
    {
      en: ["2ft (600mm) smart dual-level radar: 9W full brightness when active, 3W standby", "5–10m wide >120° radar detection · 18–25s auto hold delay", "6000K White · AC 85–265V · Ideal for stairwells, corridors & garages"],
      ja: ["2尺 (600mm) 非消灯型レーダー感知 · 検知時 9W 全灯、無人時 3W 微灯待機", "5–10m 高感度マイクロ波センサー（検知角 >120° · 18–25秒遅延）", "6000K 昼光色 · AC 85–265V · 地下駐車場・階段・廊下に最適"],
      es: ["2ft (600 mm) modo dual: 9W al detectar movimiento, 3W en espera", "Alcance radar 5–10 m (>120°) con retardo automático de 18–25 s", "Blanco 6000K · AC 85–265V · Ideal para garajes, escaleras y pasillos"],
      fr: ["2ft (600 mm) double niveau : 9W actif, 3W veille sans extinction totale", "Détection radar 5–10 m (>120°) · Temporisation 18–25 s", "Blanc 6000K · AC 85–265V · Idéal parkings, couloirs et escaliers"],
      de: ["2ft (600 mm) Zweistufen-Radar: 9W bei Bewegung, 3W Dimm-Standby", "5–10 m Erfassungsbereich (>120°) · 18–25 s Nachlaufzeit", "6000K Kaltweiß · AC 85–265V · Ideal für Tiefgaragen & Treppenhäuser"],
      it: ["2ft (600 mm) doppio livello: 9W attivo, 3W standby attenuato", "Rilevamento radar 5–10 m (>120°) · Ritardo 18–25 s", "Bianco 6000K · AC 85–265V · Ideale per garage, scale e corridoi"]
    },
    [
      { label: { en: "Size & Power", ja: "サイズ・出力", es: "Tamaño / Potencia", fr: "Taille / Puissance", de: "Größe / Leistung", it: "Dimensione / Potenza" }, value: { en: "T8 2ft (600×30mm) · 9W Active / 3W Dim", ja: "T8 2尺 (600×30mm) · 全灯9W / 待機3W", es: "T8 2ft (600×30mm) · 9W / 3W", fr: "T8 2ft (600×30mm) · 9W / 3W", de: "T8 2ft (600×30mm) · 9W / 3W", it: "T8 2ft (600×30mm) · 9W / 3W" } },
      { label: { en: "CCT & Voltage", ja: "色温度・電圧", es: "CCT / Voltaje", fr: "CCT / Tension", de: "CCT / Spannung", it: "CCT / Tensione" }, value: { en: "6000K White · AC 85–265V · PF > 0.95", ja: "6000K 昼光色 · AC 85–265V · PF > 0.95", es: "6000K · AC 85–265V · PF > 0.95", fr: "6000K · AC 85–265V · PF > 0,95", de: "6000K · AC 85–265V · PF > 0,95", it: "6000K · AC 85–265V · PF > 0,95" } },
      { label: { en: "Radar & Life", ja: "感知範囲・寿命", es: "Radar / Vida útil", fr: "Radar / Durée", de: "Sensor / Lebensdauer", it: "Radar / Durata" }, value: { en: "5–10m (>120°) · 100,000-Hr Rated", ja: "5–10m (>120°) · 設計寿命 100,000時間", es: "5–10 m (>120°) · 100.000 h", fr: "5–10 m (>120°) · 100 000 h", de: "5–10 m (>120°) · 100.000 Std.", it: "5–10 m (>120°) · 100.000 ore" } }
    ]
  );

  FULL_LED_EXTRA["led-tube-radar"] = makeLangObj(
    {
      en: "T8 4ft Microwave Radar Sensor LED Tube (18W Full / 6W Standby)",
      ja: "T8 4尺 マイクロ波レーダー人感・車両感知 LED ランプ (18W / 6W)",
      es: "Tubo LED T8 4ft Sensor Radar Microondas (18W / 6W)",
      fr: "Tube LED T8 4ft Détecteur Radar Micro-Ondes (18W / 6W)",
      de: "T8 4ft Mikrowellen-Radarsensor LED-Röhre (18W / 6W)",
      it: "Tubo LED T8 4ft Sensore Radar Microonde (18W / 6W)"
    },
    {
      en: "T8 4ft Microwave Radar LED Tube (18W Active / 6W Dim · 6000K White)",
      ja: "T8 4尺 マイクロ波レーダー感知 LED 直管（全灯18W / 待機6W · 昼光色6000K）",
      es: "Tubo T8 4ft Sensor Radar (18W activo / 6W reposo · Blanco 6000K)",
      fr: "Tube T8 4ft Radar Micro-Ondes (18W actif / 6W veille · Blanc 6000K)",
      de: "T8 4ft Mikrowellen-Sensorröhre (18W Voll / 6W Standby · 6000K)",
      it: "Tubo T8 4ft Sensore Radar (18W attivo / 6W standby · Bianco 6000K)"
    },
    {
      en: ["4ft (1200mm) dual-level radar: 18W (1800lm) active, 6W low-power standby", "Tuned for parking garages (15–20 km/h vehicle & pedestrian sensing) · 18–25s hold", "6000K White · AC 85–265V · 100,000-hour long-life design"],
      ja: ["4尺 (1200mm) 非消灯型 · 検知時 18W (1800lm) 全灯、無人時 6W 待機", "地下駐車場専用チューニング（時速15–20km 車両・歩行者検知）· 18–25秒遅延", "6000K 昼光色 · AC 85–265V · 100,000 時間長寿命"],
      es: ["4ft (1200 mm) modo dual: 18W (1800 lm) activo, 6W en espera", "Calibrado para garajes (detección de vehículos a 15–20 km/h y peatones)", "Blanco 6000K · AC 85–265V · Vida útil de 100.000 h"],
      fr: ["4ft (1200 mm) double niveau : 18W (1800 lm) actif, 6W veille", "Optimisé pour parkings souterrains (véhicules 15–20 km/h & piétons)", "Blanc 6000K · AC 85–265V · Durée de vie 100 000 h"],
      de: ["4ft (1200 mm) Zweistufen-Radar: 18W (1800 lm) aktiv, 6W Standby", "Optimiert für Tiefgaragen (Fahrzeuge 15–20 km/h & Fußgänger)", "6000K Kaltweiß · AC 85–265V · 100.000 Std. Lebensdauer"],
      it: ["4ft (1200 mm) doppio livello: 18W (1800 lm) attivo, 6W standby", "Tarato per autorimesse (veicoli 15–20 km/h e pedoni)", "Bianco 6000K · AC 85–265V · Durata 100.000 ore"]
    },
    [
      { label: { en: "Size & Power", ja: "サイズ・出力", es: "Tamaño / Potencia", fr: "Taille / Puissance", de: "Größe / Leistung", it: "Dimensione / Potenza" }, value: { en: "T8 4ft (1200×30mm) · 18W (1800lm) / 6W Dim", ja: "T8 4尺 (1200×30mm) · 全灯18W (1800lm) / 6W", es: "T8 4ft (1200×30mm) · 18W / 6W", fr: "T8 4ft (1200×30mm) · 18W / 6W", de: "T8 4ft (1200×30mm) · 18W / 6W", it: "T8 4ft (1200×30mm) · 18W / 6W" } },
      { label: { en: "CCT & Voltage", ja: "色温度・電圧", es: "CCT / Voltaje", fr: "CCT / Tension", de: "CCT / Spannung", it: "CCT / Tensione" }, value: { en: "6000K White · AC 85–265V · PF > 0.95", ja: "6000K 昼光色 · AC 85–265V · PF > 0.95", es: "6000K · AC 85–265V · PF > 0.95", fr: "6000K · AC 85–265V · PF > 0,95", de: "6000K · AC 85–265V · PF > 0,95", it: "6000K · AC 85–265V · PF > 0,95" } },
      { label: { en: "Radar & Life", ja: "感知範囲・寿命", es: "Radar / Vida útil", fr: "Radar / Durée", de: "Sensor / Lebensdauer", it: "Radar / Durata" }, value: { en: "5–10m (>120°) · 100,000-Hr Rated", ja: "5–10m (>120°) · 設計寿命 100,000時間", es: "5–10 m (>120°) · 100.000 h", fr: "5–10 m (>120°) · 100 000 h", de: "5–10 m (>120°) · 100.000 Std.", it: "5–10 m (>120°) · 100.000 ore" } }
    ]
  );

  // Commercial Story-Card Labels per Language (used for products lacking native localized PDP images)
  const STORY_KICKERS = {
    en: ["01 · OPTICAL ENGINEERING", "02 · PRECISION & DURABILITY", "03 · CERTIFIED RELIABILITY"],
    ja: ["01 · 光学エンジニアリング", "02 · 高耐久放熱構造", "03 · 安全認証・品質保証"],
    es: ["01 · INGENIERÍA ÓPTICA", "02 · PRECISIÓN Y DURABILIDAD", "03 · FIABILIDAD CERTIFICADA"],
    fr: ["01 · INGÉNIERIE OPTIQUE", "02 · PRÉCISION & DURABILITÉ", "03 · FIABILITÉ CERTIFIÉE"],
    de: ["01 · OPTISCHE TECHNIK", "02 · PRÄZISION & HALTBARKEIT", "03 · ZERTIFIZIERTE QUALITÄT"],
    it: ["01 · INGEGNERIA OTTICA", "02 · PRECISIONE E DURATA", "03 · AFFIDABILITÀ CERTIFICATA"]
  };

  // Override / wrap window.kqGetPsuLocalized & window.kqGetLedLocalized
  const origPsuLoc = window.kqGetPsuLocalized;
  window.kqGetPsuLocalized = function (id, lang) {
    if (origPsuLoc) {
      const res = origPsuLoc(id, lang);
      if (res) return res;
    }
    const entry = FULL_PSU_EXTRA[id];
    if (!entry) return null;
    return entry[lang] || entry.en || null;
  };

  const origLedLoc = window.kqGetLedLocalized;
  window.kqGetLedLocalized = function (id, lang) {
    if (origLedLoc) {
      const res = origLedLoc(id, lang);
      if (res) return res;
    }
    const entry = FULL_LED_EXTRA[id];
    if (!entry) return null;
    return entry[lang] || entry.en || null;
  };

  // Generate Taste.md commercial visual story cards for any product lacking localized PDP images
  window.kqGetLedStorySlides = function (prod, locPdp, lang) {
    if (!prod || !lang || lang === "zh") return null;
    const kickers = STORY_KICKERS[lang] || STORY_KICKERS.en;
    const imgs = [];
    const isCleanNonZhImg = (src) => {
      if (!src || src.includes("/pdp/")) return false;
      const s = src.toLowerCase();
      return s.includes("-white") || s.includes("-whitebg") || s.includes("/composites/") || s.includes("-poster");
    };
    const pushCleanImg = (src) => {
      if (!isCleanNonZhImg(src)) return;
      if (imgs.indexOf(src) === -1) imgs.push(src);
    };
    pushCleanImg(prod.imageWhite);
    pushCleanImg(prod.imageDark);
    (prod.gallery || []).forEach(pushCleanImg);
    if (!imgs.length) {
      if (prod.imageWhite && !prod.imageWhite.includes("/pdp/")) imgs.push(prod.imageWhite);
      else if (prod.imageDark && !prod.imageDark.includes("/pdp/")) imgs.push(prod.imageDark);
    }
    if (!imgs.length) return null;

    const hl = (locPdp && locPdp.highlights && locPdp.highlights.length)
      ? locPdp.highlights
      : (prod.highlights || []);
    const specs = (locPdp && locPdp.specs && locPdp.specs.length)
      ? locPdp.specs
      : (prod.specs || []);
    const titleBase = (locPdp && locPdp.name) || prod.name || "";
    const subBase = (locPdp && locPdp.subtitle) || (prod.subtitle && (prod.subtitle[lang] || prod.subtitle.en)) || "";

    const slides = [];
    // Card 1: Flagship Overview
    slides.push({
      img: imgs[0],
      tag: kickers[0],
      title: titleBase,
      desc: hl[0] || subBase
    });
    // Card 2: Engineering & Highlights
    if (hl[1] || specs[0]) {
      const s0 = specs[0] ? `${specs[0].label}: ${specs[0].value}` : "";
      slides.push({
        img: imgs[1] || imgs[0],
        tag: kickers[1],
        title: (specs[0] && specs[0].value) ? specs[0].value : titleBase,
        desc: hl[1] || s0 || subBase
      });
    }
    // Card 3: Certifications & Full Specs Summary
    if (hl[2] || specs.length > 1) {
      const specSummary = specs.slice(0, 3).map((s) => `${s.label}: ${s.value}`).join(" · ");
      slides.push({
        img: imgs[2] || imgs[1] || imgs[0],
        tag: kickers[2],
        title: (specs[specs.length - 1] && specs[specs.length - 1].value) || titleBase,
        desc: hl[2] || specSummary || subBase
      });
    }
    return slides;
  };

  const FULL_PDP_BANNERS = {"led-flood-30w": {"en": ["assets/official/pdp/led-flood-30w-en/01-hero.jpg", "assets/official/pdp/led-flood-30w-en/02-engineering.jpg"], "ja": ["assets/official/pdp/led-flood-30w-ja/01-hero.jpg", "assets/official/pdp/led-flood-30w-ja/02-engineering.jpg"], "es": ["assets/official/pdp/led-flood-30w-es/01-hero.jpg", "assets/official/pdp/led-flood-30w-es/02-engineering.jpg"], "fr": ["assets/official/pdp/led-flood-30w-fr/01-hero.jpg", "assets/official/pdp/led-flood-30w-fr/02-engineering.jpg"], "de": ["assets/official/pdp/led-flood-30w-de/01-hero.jpg", "assets/official/pdp/led-flood-30w-de/02-engineering.jpg"], "it": ["assets/official/pdp/led-flood-30w-it/01-hero.jpg", "assets/official/pdp/led-flood-30w-it/02-engineering.jpg"]}, "led-flood-200w": {"en": ["assets/official/pdp/led-flood-200w-en/01-hero.jpg", "assets/official/pdp/led-flood-200w-en/02-engineering.jpg"], "ja": ["assets/official/pdp/led-flood-200w-ja/01-hero.jpg", "assets/official/pdp/led-flood-200w-ja/02-engineering.jpg"], "es": ["assets/official/pdp/led-flood-200w-es/01-hero.jpg", "assets/official/pdp/led-flood-200w-es/02-engineering.jpg"], "fr": ["assets/official/pdp/led-flood-200w-fr/01-hero.jpg", "assets/official/pdp/led-flood-200w-fr/02-engineering.jpg"], "de": ["assets/official/pdp/led-flood-200w-de/01-hero.jpg", "assets/official/pdp/led-flood-200w-de/02-engineering.jpg"], "it": ["assets/official/pdp/led-flood-200w-it/01-hero.jpg", "assets/official/pdp/led-flood-200w-it/02-engineering.jpg"]}, "led-bulb-5w": {"en": ["assets/official/pdp/led-bulb-5w-en/01-hero.jpg", "assets/official/pdp/led-bulb-5w-en/02-engineering.jpg"], "ja": ["assets/official/pdp/led-bulb-5w-ja/01-hero.jpg", "assets/official/pdp/led-bulb-5w-ja/02-engineering.jpg"], "es": ["assets/official/pdp/led-bulb-5w-es/01-hero.jpg", "assets/official/pdp/led-bulb-5w-es/02-engineering.jpg"], "fr": ["assets/official/pdp/led-bulb-5w-fr/01-hero.jpg", "assets/official/pdp/led-bulb-5w-fr/02-engineering.jpg"], "de": ["assets/official/pdp/led-bulb-5w-de/01-hero.jpg", "assets/official/pdp/led-bulb-5w-de/02-engineering.jpg"], "it": ["assets/official/pdp/led-bulb-5w-it/01-hero.jpg", "assets/official/pdp/led-bulb-5w-it/02-engineering.jpg"]}, "led-bulb-10w": {"en": ["assets/official/pdp/led-bulb-10w-en/01-hero.jpg", "assets/official/pdp/led-bulb-10w-en/02-engineering.jpg"], "ja": ["assets/official/pdp/led-bulb-10w-ja/01-hero.jpg", "assets/official/pdp/led-bulb-10w-ja/02-engineering.jpg"], "es": ["assets/official/pdp/led-bulb-10w-es/01-hero.jpg", "assets/official/pdp/led-bulb-10w-es/02-engineering.jpg"], "fr": ["assets/official/pdp/led-bulb-10w-fr/01-hero.jpg", "assets/official/pdp/led-bulb-10w-fr/02-engineering.jpg"], "de": ["assets/official/pdp/led-bulb-10w-de/01-hero.jpg", "assets/official/pdp/led-bulb-10w-de/02-engineering.jpg"], "it": ["assets/official/pdp/led-bulb-10w-it/01-hero.jpg", "assets/official/pdp/led-bulb-10w-it/02-engineering.jpg"]}, "led-bulb-13w": {"en": ["assets/official/pdp/led-bulb-13w-en/01-hero.jpg", "assets/official/pdp/led-bulb-13w-en/02-engineering.jpg"], "ja": ["assets/official/pdp/led-bulb-13w-ja/01-hero.jpg", "assets/official/pdp/led-bulb-13w-ja/02-engineering.jpg"], "es": ["assets/official/pdp/led-bulb-13w-es/01-hero.jpg", "assets/official/pdp/led-bulb-13w-es/02-engineering.jpg"], "fr": ["assets/official/pdp/led-bulb-13w-fr/01-hero.jpg", "assets/official/pdp/led-bulb-13w-fr/02-engineering.jpg"], "de": ["assets/official/pdp/led-bulb-13w-de/01-hero.jpg", "assets/official/pdp/led-bulb-13w-de/02-engineering.jpg"], "it": ["assets/official/pdp/led-bulb-13w-it/01-hero.jpg", "assets/official/pdp/led-bulb-13w-it/02-engineering.jpg"]}, "led-panel": {"en": ["assets/official/pdp/led-panel-en/01-hero.jpg", "assets/official/pdp/led-panel-en/02-engineering.jpg"], "ja": ["assets/official/pdp/led-panel-ja/01-hero.jpg", "assets/official/pdp/led-panel-ja/02-engineering.jpg"], "es": ["assets/official/pdp/led-panel-es/01-hero.jpg", "assets/official/pdp/led-panel-es/02-engineering.jpg"], "fr": ["assets/official/pdp/led-panel-fr/01-hero.jpg", "assets/official/pdp/led-panel-fr/02-engineering.jpg"], "de": ["assets/official/pdp/led-panel-de/01-hero.jpg", "assets/official/pdp/led-panel-de/02-engineering.jpg"], "it": ["assets/official/pdp/led-panel-it/01-hero.jpg", "assets/official/pdp/led-panel-it/02-engineering.jpg"]}, "led-downlight": {"en": ["assets/official/pdp/led-downlight-en/01-hero.jpg", "assets/official/pdp/led-downlight-en/02-engineering.jpg"], "ja": ["assets/official/pdp/led-downlight-ja/01-hero.jpg", "assets/official/pdp/led-downlight-ja/02-engineering.jpg"], "es": ["assets/official/pdp/led-downlight-es/01-hero.jpg", "assets/official/pdp/led-downlight-es/02-engineering.jpg"], "fr": ["assets/official/pdp/led-downlight-fr/01-hero.jpg", "assets/official/pdp/led-downlight-fr/02-engineering.jpg"], "de": ["assets/official/pdp/led-downlight-de/01-hero.jpg", "assets/official/pdp/led-downlight-de/02-engineering.jpg"], "it": ["assets/official/pdp/led-downlight-it/01-hero.jpg", "assets/official/pdp/led-downlight-it/02-engineering.jpg"]}, "led-downlight-silver": {"en": ["assets/official/pdp/led-downlight-silver-en/01-hero.jpg", "assets/official/pdp/led-downlight-silver-en/02-engineering.jpg"], "ja": ["assets/official/pdp/led-downlight-silver-ja/01-hero.jpg", "assets/official/pdp/led-downlight-silver-ja/02-engineering.jpg"], "es": ["assets/official/pdp/led-downlight-silver-es/01-hero.jpg", "assets/official/pdp/led-downlight-silver-es/02-engineering.jpg"], "fr": ["assets/official/pdp/led-downlight-silver-fr/01-hero.jpg", "assets/official/pdp/led-downlight-silver-fr/02-engineering.jpg"], "de": ["assets/official/pdp/led-downlight-silver-de/01-hero.jpg", "assets/official/pdp/led-downlight-silver-de/02-engineering.jpg"], "it": ["assets/official/pdp/led-downlight-silver-it/01-hero.jpg", "assets/official/pdp/led-downlight-silver-it/02-engineering.jpg"]}, "led-downlight-95": {"en": ["assets/official/pdp/led-downlight-95-en/01-hero.jpg", "assets/official/pdp/led-downlight-95-en/02-engineering.jpg"], "ja": ["assets/official/pdp/led-downlight-95-ja/01-hero.jpg", "assets/official/pdp/led-downlight-95-ja/02-engineering.jpg"], "es": ["assets/official/pdp/led-downlight-95-es/01-hero.jpg", "assets/official/pdp/led-downlight-95-es/02-engineering.jpg"], "fr": ["assets/official/pdp/led-downlight-95-fr/01-hero.jpg", "assets/official/pdp/led-downlight-95-fr/02-engineering.jpg"], "de": ["assets/official/pdp/led-downlight-95-de/01-hero.jpg", "assets/official/pdp/led-downlight-95-de/02-engineering.jpg"], "it": ["assets/official/pdp/led-downlight-95-it/01-hero.jpg", "assets/official/pdp/led-downlight-95-it/02-engineering.jpg"]}, "led-ceiling-t8": {"en": ["assets/official/pdp/led-ceiling-t8-en/01-hero.jpg", "assets/official/pdp/led-ceiling-t8-en/02-engineering.jpg"], "ja": ["assets/official/pdp/led-ceiling-t8-ja/01-hero.jpg", "assets/official/pdp/led-ceiling-t8-ja/02-engineering.jpg"], "es": ["assets/official/pdp/led-ceiling-t8-es/01-hero.jpg", "assets/official/pdp/led-ceiling-t8-es/02-engineering.jpg"], "fr": ["assets/official/pdp/led-ceiling-t8-fr/01-hero.jpg", "assets/official/pdp/led-ceiling-t8-fr/02-engineering.jpg"], "de": ["assets/official/pdp/led-ceiling-t8-de/01-hero.jpg", "assets/official/pdp/led-ceiling-t8-de/02-engineering.jpg"], "it": ["assets/official/pdp/led-ceiling-t8-it/01-hero.jpg", "assets/official/pdp/led-ceiling-t8-it/02-engineering.jpg"]}, "led-ceiling-t8-dual": {"en": ["assets/official/pdp/led-ceiling-t8-dual-en/01-hero.jpg", "assets/official/pdp/led-ceiling-t8-dual-en/02-engineering.jpg"], "ja": ["assets/official/pdp/led-ceiling-t8-dual-ja/01-hero.jpg", "assets/official/pdp/led-ceiling-t8-dual-ja/02-engineering.jpg"], "es": ["assets/official/pdp/led-ceiling-t8-dual-es/01-hero.jpg", "assets/official/pdp/led-ceiling-t8-dual-es/02-engineering.jpg"], "fr": ["assets/official/pdp/led-ceiling-t8-dual-fr/01-hero.jpg", "assets/official/pdp/led-ceiling-t8-dual-fr/02-engineering.jpg"], "de": ["assets/official/pdp/led-ceiling-t8-dual-de/01-hero.jpg", "assets/official/pdp/led-ceiling-t8-dual-de/02-engineering.jpg"], "it": ["assets/official/pdp/led-ceiling-t8-dual-it/01-hero.jpg", "assets/official/pdp/led-ceiling-t8-dual-it/02-engineering.jpg"]}, "led-tube": {"en": ["assets/official/pdp/led-tube-en/01-hero.jpg", "assets/official/pdp/led-tube-en/02-engineering.jpg"], "ja": ["assets/official/pdp/led-tube-ja/01-hero.jpg", "assets/official/pdp/led-tube-ja/02-engineering.jpg"], "es": ["assets/official/pdp/led-tube-es/01-hero.jpg", "assets/official/pdp/led-tube-es/02-engineering.jpg"], "fr": ["assets/official/pdp/led-tube-fr/01-hero.jpg", "assets/official/pdp/led-tube-fr/02-engineering.jpg"], "de": ["assets/official/pdp/led-tube-de/01-hero.jpg", "assets/official/pdp/led-tube-de/02-engineering.jpg"], "it": ["assets/official/pdp/led-tube-it/01-hero.jpg", "assets/official/pdp/led-tube-it/02-engineering.jpg"]}, "led-tube-golden": {"en": ["assets/official/pdp/led-tube-golden-en/01-hero.jpg", "assets/official/pdp/led-tube-golden-en/02-engineering.jpg"], "ja": ["assets/official/pdp/led-tube-golden-ja/01-hero.jpg", "assets/official/pdp/led-tube-golden-ja/02-engineering.jpg"], "es": ["assets/official/pdp/led-tube-golden-es/01-hero.jpg", "assets/official/pdp/led-tube-golden-es/02-engineering.jpg"], "fr": ["assets/official/pdp/led-tube-golden-fr/01-hero.jpg", "assets/official/pdp/led-tube-golden-fr/02-engineering.jpg"], "de": ["assets/official/pdp/led-tube-golden-de/01-hero.jpg", "assets/official/pdp/led-tube-golden-de/02-engineering.jpg"], "it": ["assets/official/pdp/led-tube-golden-it/01-hero.jpg", "assets/official/pdp/led-tube-golden-it/02-engineering.jpg"]}, "led-tube-t5": {"en": ["assets/official/pdp/led-tube-t5-en/01-hero.jpg", "assets/official/pdp/led-tube-t5-en/02-engineering.jpg"], "ja": ["assets/official/pdp/led-tube-t5-ja/01-hero.jpg", "assets/official/pdp/led-tube-t5-ja/02-engineering.jpg"], "es": ["assets/official/pdp/led-tube-t5-es/01-hero.jpg", "assets/official/pdp/led-tube-t5-es/02-engineering.jpg"], "fr": ["assets/official/pdp/led-tube-t5-fr/01-hero.jpg", "assets/official/pdp/led-tube-t5-fr/02-engineering.jpg"], "de": ["assets/official/pdp/led-tube-t5-de/01-hero.jpg", "assets/official/pdp/led-tube-t5-de/02-engineering.jpg"], "it": ["assets/official/pdp/led-tube-t5-it/01-hero.jpg", "assets/official/pdp/led-tube-t5-it/02-engineering.jpg"]}, "led-strip": {"en": ["assets/official/pdp/led-strip-en/01-hero.jpg", "assets/official/pdp/led-strip-en/02-engineering.jpg"], "ja": ["assets/official/pdp/led-strip-ja/01-hero.jpg", "assets/official/pdp/led-strip-ja/02-engineering.jpg"], "es": ["assets/official/pdp/led-strip-es/01-hero.jpg", "assets/official/pdp/led-strip-es/02-engineering.jpg"], "fr": ["assets/official/pdp/led-strip-fr/01-hero.jpg", "assets/official/pdp/led-strip-fr/02-engineering.jpg"], "de": ["assets/official/pdp/led-strip-de/01-hero.jpg", "assets/official/pdp/led-strip-de/02-engineering.jpg"], "it": ["assets/official/pdp/led-strip-it/01-hero.jpg", "assets/official/pdp/led-strip-it/02-engineering.jpg"]}, "led-strip-controller": {"en": ["assets/official/pdp/led-strip-controller-en/01-hero.jpg", "assets/official/pdp/led-strip-controller-en/02-engineering.jpg"], "ja": ["assets/official/pdp/led-strip-controller-ja/01-hero.jpg", "assets/official/pdp/led-strip-controller-ja/02-engineering.jpg"], "es": ["assets/official/pdp/led-strip-controller-es/01-hero.jpg", "assets/official/pdp/led-strip-controller-es/02-engineering.jpg"], "fr": ["assets/official/pdp/led-strip-controller-fr/01-hero.jpg", "assets/official/pdp/led-strip-controller-fr/02-engineering.jpg"], "de": ["assets/official/pdp/led-strip-controller-de/01-hero.jpg", "assets/official/pdp/led-strip-controller-de/02-engineering.jpg"], "it": ["assets/official/pdp/led-strip-controller-it/01-hero.jpg", "assets/official/pdp/led-strip-controller-it/02-engineering.jpg"]}, "led-strip-adapter": {"en": ["assets/official/pdp/led-strip-adapter-en/01-hero.jpg", "assets/official/pdp/led-strip-adapter-en/02-engineering.jpg"], "ja": ["assets/official/pdp/led-strip-adapter-ja/01-hero.jpg", "assets/official/pdp/led-strip-adapter-ja/02-engineering.jpg"], "es": ["assets/official/pdp/led-strip-adapter-es/01-hero.jpg", "assets/official/pdp/led-strip-adapter-es/02-engineering.jpg"], "fr": ["assets/official/pdp/led-strip-adapter-fr/01-hero.jpg", "assets/official/pdp/led-strip-adapter-fr/02-engineering.jpg"], "de": ["assets/official/pdp/led-strip-adapter-de/01-hero.jpg", "assets/official/pdp/led-strip-adapter-de/02-engineering.jpg"], "it": ["assets/official/pdp/led-strip-adapter-it/01-hero.jpg", "assets/official/pdp/led-strip-adapter-it/02-engineering.jpg"]}, "led-tube-radar-2ft": {"en": ["assets/official/pdp/led-tube-radar-2ft-en/01-hero.jpg", "assets/official/pdp/led-tube-radar-2ft-en/02-engineering.jpg"], "ja": ["assets/official/pdp/led-tube-radar-2ft-ja/01-hero.jpg", "assets/official/pdp/led-tube-radar-2ft-ja/02-engineering.jpg"], "es": ["assets/official/pdp/led-tube-radar-2ft-es/01-hero.jpg", "assets/official/pdp/led-tube-radar-2ft-es/02-engineering.jpg"], "fr": ["assets/official/pdp/led-tube-radar-2ft-fr/01-hero.jpg", "assets/official/pdp/led-tube-radar-2ft-fr/02-engineering.jpg"], "de": ["assets/official/pdp/led-tube-radar-2ft-de/01-hero.jpg", "assets/official/pdp/led-tube-radar-2ft-de/02-engineering.jpg"], "it": ["assets/official/pdp/led-tube-radar-2ft-it/01-hero.jpg", "assets/official/pdp/led-tube-radar-2ft-it/02-engineering.jpg"]}, "led-tube-radar": {"en": ["assets/official/pdp/led-tube-radar-en/01-hero.jpg", "assets/official/pdp/led-tube-radar-en/02-engineering.jpg"], "ja": ["assets/official/pdp/led-tube-radar-ja/01-hero.jpg", "assets/official/pdp/led-tube-radar-ja/02-engineering.jpg"], "es": ["assets/official/pdp/led-tube-radar-es/01-hero.jpg", "assets/official/pdp/led-tube-radar-es/02-engineering.jpg"], "fr": ["assets/official/pdp/led-tube-radar-fr/01-hero.jpg", "assets/official/pdp/led-tube-radar-fr/02-engineering.jpg"], "de": ["assets/official/pdp/led-tube-radar-de/01-hero.jpg", "assets/official/pdp/led-tube-radar-de/02-engineering.jpg"], "it": ["assets/official/pdp/led-tube-radar-it/01-hero.jpg", "assets/official/pdp/led-tube-radar-it/02-engineering.jpg"]}, "led-spot-4w": {"en": ["assets/official/pdp/led-spot-4w-en/01-hero.jpg", "assets/official/pdp/led-spot-4w-en/02-engineering.jpg"], "ja": ["assets/official/pdp/led-spot-4w-ja/01-hero.jpg", "assets/official/pdp/led-spot-4w-ja/02-engineering.jpg"], "es": ["assets/official/pdp/led-spot-4w-es/01-hero.jpg", "assets/official/pdp/led-spot-4w-es/02-engineering.jpg"], "fr": ["assets/official/pdp/led-spot-4w-fr/01-hero.jpg", "assets/official/pdp/led-spot-4w-fr/02-engineering.jpg"], "de": ["assets/official/pdp/led-spot-4w-de/01-hero.jpg", "assets/official/pdp/led-spot-4w-de/02-engineering.jpg"], "it": ["assets/official/pdp/led-spot-4w-it/01-hero.jpg", "assets/official/pdp/led-spot-4w-it/02-engineering.jpg"]}, "led-spot": {"en": ["assets/official/pdp/led-spot-en/01-hero.jpg", "assets/official/pdp/led-spot-en/02-engineering.jpg"], "ja": ["assets/official/pdp/led-spot-ja/01-hero.jpg", "assets/official/pdp/led-spot-ja/02-engineering.jpg"], "es": ["assets/official/pdp/led-spot-es/01-hero.jpg", "assets/official/pdp/led-spot-es/02-engineering.jpg"], "fr": ["assets/official/pdp/led-spot-fr/01-hero.jpg", "assets/official/pdp/led-spot-fr/02-engineering.jpg"], "de": ["assets/official/pdp/led-spot-de/01-hero.jpg", "assets/official/pdp/led-spot-de/02-engineering.jpg"], "it": ["assets/official/pdp/led-spot-it/01-hero.jpg", "assets/official/pdp/led-spot-it/02-engineering.jpg"]}, "led-spot-6w": {"en": ["assets/official/pdp/led-spot-6w-en/01-hero.jpg", "assets/official/pdp/led-spot-6w-en/02-engineering.jpg"], "ja": ["assets/official/pdp/led-spot-6w-ja/01-hero.jpg", "assets/official/pdp/led-spot-6w-ja/02-engineering.jpg"], "es": ["assets/official/pdp/led-spot-6w-es/01-hero.jpg", "assets/official/pdp/led-spot-6w-es/02-engineering.jpg"], "fr": ["assets/official/pdp/led-spot-6w-fr/01-hero.jpg", "assets/official/pdp/led-spot-6w-fr/02-engineering.jpg"], "de": ["assets/official/pdp/led-spot-6w-de/01-hero.jpg", "assets/official/pdp/led-spot-6w-de/02-engineering.jpg"], "it": ["assets/official/pdp/led-spot-6w-it/01-hero.jpg", "assets/official/pdp/led-spot-6w-it/02-engineering.jpg"]}};
  window.kqGetFullPdpBanners = function (id, lang) {
    if (!id || !lang || lang === 'zh') return null;
    const entry = FULL_PDP_BANNERS[id];
    return entry ? (entry[lang] || entry.en || null) : null;
  };
})();
