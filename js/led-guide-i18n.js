/* Kiss Quiet LED Engineering Guide (led-guide-2027.html) — Full 7-Language Deep Content Localization */
(function () {
  const DATA = {
    en: {
      figcaps: [
        "Case 1: Classroom & Studio — 42W Backlit Panel (Ra>85 Flicker-Free 4000K Uniform Light)",
        "Case 2: Modern Living Room — Matte Black LED Track Spotlights × 3000K High-CRI Cove Lighting",
        "Case 3: Courtyard & Driveway — IP66 Industrial Waterproof / Microwave Sensor Floodlight",
        "Indoor CCT Comparison: Left 3000K Warm Bedroom | Center 4000K Natural Living Room | Right 6000K Bright Study",
        "High-CRI (Ra≥85) Comparison: Left True-to-Life Wood, Produce & Art | Right Dull Gray Low-CRI Distortion",
        "All-Aluminum Heatsink & Taiwan BSMI / CE Dual Certifications for Flicker-Free, Low-Decay Longevity"
      ],
      scenes1: [
        ["CLASSROOM & STUDY · 500–750 LUX", "Classroom & Eye-Care Study Lighting", "Per CNS standards, desks need <strong>500–750 Lux</strong> and chalkboards <strong>750 Lux</strong> with <strong>zero visible flicker, low glare, High-CRI Ra≥85</strong> and <strong>IEC 62471 RG0</strong> blue-light safety.", "Recommended: <a href=\"product.html?id=led-panel\">42W Backlit Panel (Ra>85)</a>, <a href=\"product.html?id=led-ceiling-t8-dual\">T8 Dual-Tube Batten</a>, <a href=\"product.html?id=led-tube-t5-hicri\">High-CRI 85Ra T5 Tube</a>"],
        ["OFFICE & COMMERCIAL · 500 LUX", "Offices, Meeting Rooms & Retail", "Use <strong>4000K Neutral or 6000K Daylight</strong> for focus; retail and showrooms can pair track spotlights and High-CRI cove tubes to render product colors vividly.", "Recommended: <a href=\"product.html?id=led-panel\">42W Panel Light</a>, <a href=\"product.html?id=led-track-11w\">11W/13W Track Light</a>, <a href=\"product.html?id=led-downlight-3color\">15cm 3-CCT Downlight</a>"],
        ["HOME LIVING · 150–500 LUX", "Living Room, Bedroom, Study & Balcony", "Living/study spaces favor 4000K–6000K; bedrooms suit 3000K warm light; bathrooms and balconies need <strong>IP55 moisture/dust/insect-proof</strong> tri-proof ceiling lights.", "Recommended: <a href=\"product.html?id=led-commercial\">18W Aluminum Bulb</a>, <a href=\"product.html?id=led-ceiling\">50W Snowlight Ceiling</a>, <a href=\"product.html?id=led-ceiling-18w\">18W IP55 Tri-Proof Ceiling</a>"],
        ["OUTDOOR & SECURITY · IP66 / IP67", "Courtyards, Arcades, Parking & Signage", "Rain-exposed outdoors require <strong>IP66 waterproof</strong> & surge protection; driveways and alleys benefit from <strong>5.8GHz microwave motion sensors</strong> for auto-on security.", "Recommended: <a href=\"product.html?id=led-industrial\">50W IP66 Sensor Floodlight</a>, <a href=\"product.html?id=led-flood-100w\">100W–200W Floodlights</a>, <a href=\"product.html?id=led-strip\">IP67 LED Strip</a>"]
      ],
      cctTh: ["Color Temp", "Visual Feel", "Best Spaces & Uses", "Design Tip"],
      cctRows: [
        ["<strong>3000K Warm White</strong>", "Cozy, relaxing, soft on eyes", "Bedrooms, dining, hotels, cafes, cove lighting", "Enhances food tones and reduces evening blue light"],
        ["<strong>4000K Natural White</strong>", "Balanced afternoon sunlight", "Classrooms, living rooms, studies, offices", "Most versatile eye-care CCT for long reading"],
        ["<strong>6000K Daylight White</strong>", "Bright, crisp, high focus", "Offices, cram schools, kitchens, garages, outdoors", "Highest visual contrast for precision tasks"]
      ],
      lumenP: "Look at <strong>Luminous Flux (Lumens, lm)</strong> rather than wattage alone! Target lumens per m² (1 ping ≈ 3.3 m²):",
      lumenLis: [
        "<strong>Bedroom / Lounge</strong>: ~<strong>240 lm/m²</strong> (800 lm per 3.3 m²)",
        "<strong>Living Room</strong>: ~<strong>300 lm/m²</strong> (1,000 lm per 3.3 m²)",
        "<strong>Study / Classroom</strong>: ~<strong>390–450 lm/m²</strong> (1,300–1,500 lm per 3.3 m²)"
      ],
      lumenTh: ["Space Example", "Approx. Area", "Target Lumens", "Kiss Quiet Setup Example"],
      lumenRows: [
        ["Master Bedroom", "~13 m² (4 ping)", "3,200 – 3,500 lm", "2× <a href=\"product.html?id=led-commercial\">18W Alu Bulbs</a> (~3,760 lm) or 1× <a href=\"product.html?id=led-ceiling\">50W Snowlight Ceiling</a>"],
        ["Living Room", "~16–20 m² (5–6 ping)", "5,000 – 6,000 lm", "3× <a href=\"product.html?id=led-commercial\">18W Alu Bulbs</a> (~5,940 lm) or 4× <a href=\"product.html?id=led-downlight\">15W Downlights</a> (6,600 lm)"],
        ["Study / Studio", "~10–13 m² (3–4 ping)", "4,300 – 5,200 lm", "1× <a href=\"product.html?id=led-panel\">42W Panel Light</a> (4,800 lm) + 1× <a href=\"product.html?id=led-tube-t5-hicri\">T5 High-CRI Tube</a>"],
        ["Classroom", "~50–66 m² (15–20 ping)", "22,000 – 30,000 lm", "6–8× <a href=\"product.html?id=led-panel\">42W Panel Lights</a> or 6–8× <a href=\"product.html?id=led-ceiling-t8-dual\">T8 Dual-Tube Battens</a>"]
      ],
      criLis: [
        "<strong>CRI (Color Rendering Index)</strong>: Daylight = 100. Standard lighting is Ra≥80; classrooms, studies, and retail should choose <strong>High-CRI Ra≥85</strong> (like Kiss Quiet <a href=\"product.html?id=led-tube-t5-hicri\">T5 Gen-2</a> & <a href=\"product.html?id=led-panel\">42W Panel</a>).",
        "<strong>Flicker-Free Constant-Current Driver</strong>: High-PF (≥0.90) drivers eliminate invisible AC flicker that causes eye strain and headaches.",
        "<strong>IEC 62471 RG0 Blue-Light Safety</strong>: Certified RG0 photobiological safety with tight color consistency (SDCM ≤ 5)."
      ],
      ipTh: ["IP Rating", "Dust / Water Protection", "Environment", "Kiss Quiet Series"],
      ipRows: [
        ["<strong>IP20</strong>", "Basic solid protection, non-waterproof", "Dry indoor ceilings & offices", "Panels, Downlights, T5/T8 Tubes, Track Lights"],
        ["<strong>IP50</strong>", "Enhanced dust protection", "Indoor E27 sockets", "<a href=\"product.html?id=led-commercial\">18W Aluminum Bulb</a>, 10W/13W/5W Bulbs"],
        ["<strong>IP55</strong>", "Dust, insect & water-jet proof", "Bathrooms, balconies, kitchens", "<a href=\"product.html?id=led-ceiling-18w\">18W IP55 Tri-Proof Ceiling Light</a>"],
        ["<strong>IP66</strong>", "Dust-tight, storm & heavy-rain proof", "Yards, signage, warehouses", "<a href=\"product.html?id=led-industrial\">Sensor Floodlights</a>, <a href=\"product.html?id=led-flood-100w\">10W–200W Floodlights</a>"],
        ["<strong>IP67</strong>", "Dust-tight & temporary immersion proof", "Outdoor coves & wet channels", "<a href=\"product.html?id=led-strip\">110V IP67 Waterproof LED Strip</a>"]
      ],
      thermalP: "Heat is the #1 killer of LED lifespan. Plastic-clad bulbs trap heat and dim within months. Kiss Quiet uses <strong>COOLTECH® all-aluminum heatsink fins & die-cast aluminum housings</strong> paired with <strong>BSMI, CE, CNS & RoHS</strong> certified drivers for long-term stability.",
      advCards: [
        ["01 · COOLTECH® ALL-ALUMINUM", "True Aluminum Fins, 2–3× Lifespan", "No cheap plastic heat traps! High-wattage bulbs and floodlights use all-aluminum fins to stay cool and bright for years."],
        ["02 · TAIWAN BSMI × EUROPE CE", "Flicker-Free, Ra≥85 & RG0 Eye-Care", "Strict surge, EMI, constant-current flicker-free, and IEC 62471 RG0 compliance protect family and student vision."],
        ["03 · FULL IP20–IP67 × OEM", "One-Stop Lineup & Custom Projects", "From classroom panels to IP66 floodlights; Taiwan factory warranty (+886-2-89701310/20, LINE maxux550) & 1–4ft OEM customization."]
      ],
      crossHtml: "<strong>Further Reading & One-Stop Store:</strong><br />Need an ATX 3.1 silent PSU? Check our <a href=\"psu-guide-2027.html\">PSU Buying Guide</a> or browse the <a href=\"led.html\">Kiss Quiet LED Lighting Catalog</a>.",
      faqCats: ["I. Selection, Brightness & Color Temp", "II. Eye-Care, Cooling & Safety Certs", "III. DIY Installation & Troubleshooting", "IV. Channels, Warranty & Custom Orders", "V. Distributor Partnership & Tenders"],
      faqs: [
        ["Q1: How should I choose LED fixtures for classrooms?", "Target 500–750 Lux on desks (750 Lux on boards) with 4000K/6000K, Ra≥85, flicker-free drivers & IEC 62471 RG0 (e.g. 42W Panel or T8 Dual Batten)."],
        ["Q2: How many 18W LED bulbs do I need for living rooms or bedrooms?", "Estimate ~240 lm/m² (bedroom), ~300 lm/m² (living room), ~390 lm/m² (study) and divide by bulb lumens (18W reaches 1,980 lm)."],
        ["Q3: Does higher wattage (W) always mean brighter?", "No! Wattage is power draw; Lumens (lm) measure actual brightness. Higher lm/W efficiency gives more light with less electricity."],
        ["Q4: How do I match 3000K, 4000K, and 6000K to rooms?", "3000K Warm for bedrooms/dining; 4000K Natural for classrooms/living/study; 6000K Daylight for offices, kitchens, garages & outdoors."],
        ["Q5: How can I check for LED flicker with my phone?", "Point your phone camera (or slow-motion video) at the lit fixture; dark rolling bands indicate flicker. Kiss Quiet constant-current drivers show clean, steady output."],
        ["Q6: Why do aluminum heatsinks and BSMI/CE certs matter?", "Heat causes rapid lumen decay. COOLTECH® aluminum fins double or triple lifespan, while BSMI & CE ensure surge and electrical safety."],
        ["Q7: Which IP rating should I pick for bathrooms or balconies?", "Indoor dry rooms use IP50; humid bathrooms/balconies need IP55 Tri-Proof ceilings; outdoor yards need IP66 floodlights; wet channels need IP67 strips."],
        ["Q8: Can I DIY replace LED bulbs or ceiling lights?", "Always turn off the main breaker before wiring! Measure existing ceiling cutout diameter for downlights; hire a licensed electrician for high or outdoor wiring."],
        ["Q9: Can standard LEDs work with old dimmer switches? What about afterglow?", "Non-dimmable LEDs must not use legacy rotary dimmers. Faint afterglow when switched off is caused by neutral-line switching or illuminated wall switches."],
        ["Q10: How many T5/T8 batten tubes can be daisy-chained?", "Follow the max link limit per circuit (typically 6–8 tubes max) and ensure connectors are firmly seated to avoid voltage drop."],
        ["Q11: Where can I buy Kiss Quiet LED products?", "Via our Official Store, momo, PChome 24h, Shopee, authorized electrical/3C dealers, or B2B direct (+886-2-89701310/20)."],
        ["Q12: How long is the LED warranty and how do I claim RMA?", "Full 1-Yr or 2-Yr factory warranty depending on series. Keep proof of purchase and send photos/video to your dealer, LINE (maxux550), or +886-2-89701310/20."],
        ["Q13: How can electricians or lighting stores become dealers?", "Contact us via Contact Us, +886-2-89701310/20, or LINE (maxux550) with your business info for wholesale pricing and catalogs."],
        ["Q14: Do you provide formal quotes & 3-copy invoices for tenders?", "Yes! We supply stamped quotations, 3-copy business invoices, volume pricing, and scheduled batch deliveries."],
        ["Q15: Can you supply BSMI / CE / CNS test documents for acceptance?", "Yes, full BSMI, CE, RoHS, and specification sheets are available for project tenders and inspections."],
        ["Q16: Do you offer custom OEM/ODM lengths or color temperatures?", "Yes—we support 1–4ft custom tube lengths, 2700K–6500K custom CCTs, High-CRI specs, and laser-branded OEM/ODM."]
      ]
    }
  };

  // Compact multi-language packs (ja, de, fr, es, it) for sections & 16 FAQs
  const SHORT_PACKS = {
    ja: {
      figcaps: [
        "実例1：教室・スタジオ — 42W 直下式パネルライト（Ra>85 フリッカーフリー 4000K）",
        "実例2：モダンリビング — マットブラック軌道灯 × 3000K 高演色間接照明",
        "実例3：中庭・車道 — IP66 防水／マイクロ波センサー LED 投光器",
        "色温度比較：左 3000K 電球色寝室 ｜ 中 4000K 温白色リビング ｜ 右 6000K 昼光色書斎",
        "高演色（Ra≥85）比較：左 自然で鮮やかな発色 ｜ 右 低演色のくすみ",
        "オールアルミ放熱フィンと台湾 BSMI / 欧州 CE 認証による低光束減衰・長寿命設計"
      ],
      lumenP: "ワット数（W）だけでなく<strong>全光束（ルーメン lm）</strong>で選びましょう（1㎡あたり目安）：",
      lumenLis: [
        "<strong>寝室・リラックス空間</strong>：約 <strong>240 lm/㎡</strong>",
        "<strong>リビング・居間</strong>：約 <strong>300 lm/㎡</strong>",
        "<strong>書斎・教室・読書空間</strong>：約 <strong>390–450 lm/㎡</strong>"
      ],
      thermalP: "LED寿命の最大の敵は「熱」です。Kiss Quiet は <strong>COOLTECH® オールアルミ放熱フィン</strong>と <strong>BSMI・CE・RoHS</strong> 認証ドライバにより、長期間安定した明るさを維持します。",
      crossHtml: "<strong>関連ガイド・カタログ：</strong><br />ATX 3.1 静音電源をお探しの方は <a href=\"psu-guide-2027.html\">電源選び方総覧</a>、または <a href=\"led.html\">Kiss Quiet LED 全シリーズ</a> をご覧ください。",
      faqCats: ["1. 選定・明るさ・色温度", "2. アイケア・放熱・安全認証", "3. DIY設置・トラブル解決", "4. 購入窓口・保証・特注", "5. 代理店提携・法人案件"]
    },
    de: {
      figcaps: [
        "Beispiel 1: Klassenzimmer & Studio — 42W LED-Panel (Ra>85 Flimmerfrei 4000K)",
        "Beispiel 2: Wohnzimmer — Mattschwarze Schienenstrahler × 3000K High-CRI",
        "Beispiel 3: Außenbereich — IP66 Wasserdichter / Mikrowellen-Sensor-Fluter",
        "Farbtemperatur-Vergleich: Links 3000K Warm | Mitte 4000K Neutral | Rechts 6000K Kaltweiß",
        "High-CRI (Ra≥85) Vergleich: Links natürliche Farben | Rechts blasse Wiedergabe",
        "Vollaluminium-Kühlkörper & BSMI / CE Zertifizierung für lange Lebensdauer"
      ],
      lumenP: "Achten Sie auf den <strong>Lichtstrom (Lumen, lm)</strong> statt nur auf Watt (Richtwert pro m²):",
      lumenLis: [
        "<strong>Schlafzimmer</strong>: ca. <strong>240 lm/m²</strong>",
        "<strong>Wohnzimmer</strong>: ca. <strong>300 lm/m²</strong>",
        "<strong>Arbeitszimmer / Klassenzimmer</strong>: ca. <strong>390–450 lm/m²</strong>"
      ],
      thermalP: "Hitze verkürzt die LED-Lebensdauer drastisch. Kiss Quiet nutzt <strong>COOLTECH® Vollaluminium-Kühlrippen</strong> und <strong>BSMI / CE / RoHS</strong>-zertifizierte Treiber.",
      crossHtml: "<strong>Weiterführend:</strong><br />Entdecken Sie unseren <a href=\"psu-guide-2027.html\">PSU-Kaufberater</a> oder den <a href=\"led.html\">Kiss Quiet LED-Katalog</a>.",
      faqCats: ["I. Auswahl, Helligkeit & Farbtemperatur", "II. Augenschutz, Kühlung & Zertifikate", "III. Montage & Fehlerbehebung", "IV. Bezugsquellen & Garantie", "V. Fachhandel & Ausschreibungen"]
    },
    fr: {
      figcaps: [
        "Cas 1 : Classe & Studio — Dalle LED 42W (Ra>85 Sans Scintillement 4000K)",
        "Cas 2 : Salon Moderne — Spots sur Rail Noir Mat × Éclairage Indirect 3000K",
        "Cas 3 : Cour & Allée — Projecteur Étanche IP66 / Détecteur Micro-ondes",
        "Comparatif CCT : Gauche 3000K Chaud | Centre 4000K Neutre | Droite 6000K Jour",
        "Comparatif Haut IRC (Ra≥85) : Gauche couleurs fidèles | Droite rendu terne",
        "Dissipation tout aluminium et certifications BSMI / CE pour une longévité maximale"
      ],
      lumenP: "Privilégiez le <strong>flux lumineux (Lumens, lm)</strong> par m² :",
      lumenLis: [
        "<strong>Chambre</strong> : env. <strong>240 lm/m²</strong>",
        "<strong>Salon</strong> : env. <strong>300 lm/m²</strong>",
        "<strong>Bureau / Classe</strong> : env. <strong>390–450 lm/m²</strong>"
      ],
      thermalP: "La chaleur est l'ennemi des LED. Kiss Quiet associe les ailettes <strong>COOLTECH® tout aluminium</strong> aux pilotes certifiés <strong>BSMI, CE & RoHS</strong>.",
      crossHtml: "<strong>À lire aussi :</strong><br />Consultez notre <a href=\"psu-guide-2027.html\">Guide PSU</a> ou le <a href=\"led.html\">Catalogue LED Kiss Quiet</a>.",
      faqCats: ["I. Choix, Luminosité & CCT", "II. Confort Visuel & Certifications", "III. Installation & Dépannage", "IV. Achat & Garantie", "V. Distributeurs & Projets B2B"]
    },
    es: {
      figcaps: [
        "Caso 1: Aula y Estudio — Panel LED 42W (Ra>85 Sin Parpadeo 4000K)",
        "Caso 2: Sala Moderna — Focos de Riel Negro Mate × Luz Indirecta 3000K",
        "Caso 3: Exterior — Foco Impermeable IP66 / Sensor de Microondas",
        "Comparativa CCT: Izquierda 3000K Cálida | Centro 4000K Neutra | Derecha 6000K Fría",
        "Comparativa Alto CRI (Ra≥85): Izquierda colores reales | Derecha tonos apagados",
        "Disipación 100% aluminio y certificaciones BSMI / CE para máxima durabilidad"
      ],
      lumenP: "Fíjese en los <strong>Lúmenes (lm)</strong> por m² más allá de los vatios:",
      lumenLis: [
        "<strong>Dormitorio</strong>: aprox. <strong>240 lm/m²</strong>",
        "<strong>Sala de estar</strong>: aprox. <strong>300 lm/m²</strong>",
        "<strong>Estudio / Aula</strong>: aprox. <strong>390–450 lm/m²</strong>"
      ],
      thermalP: "El calor reduce la vida del LED. Kiss Quiet emplea aletas de aluminio puro <strong>COOLTECH®</strong> y drivers certificados <strong>BSMI, CE y RoHS</strong>.",
      crossHtml: "<strong>Más información:</strong><br />Visite nuestra <a href=\"psu-guide-2027.html\">Guía de Fuentes PSU</a> o el <a href=\"led.html\">Catálogo LED Kiss Quiet</a>.",
      faqCats: ["I. Selección, Brillo y Temperatura", "II. Protección Visual y Certificados", "III. Instalación y Solución de Fallos", "IV. Compra y Garantía", "V. Distribuidores y Licitaciones"]
    },
    it: {
      figcaps: [
        "Caso 1: Aula e Studio — Pannello LED 42W (Ra>85 Anti-Sfarfallio 4000K)",
        "Caso 2: Soggiorno Moderno — Faretti a Binario Nero Opaco × Luce 3000K",
        "Caso 3: Esterni — Faro Impermeabile IP66 / Sensore a Microonde",
        "Confronto CCT: Sinistra 3000K Calda | Centro 4000K Neutra | Destra 6000K Fredda",
        "Confronto Alto CRI (Ra≥85): Sinistra colori fedeli | Destra colori spenti",
        "Dissipatore in puro alluminio e certificazioni BSMI / CE per lunga durata"
      ],
      lumenP: "Considera sempre i <strong>Lumen (lm)</strong> per m² oltre ai Watt:",
      lumenLis: [
        "<strong>Camera da letto</strong>: circa <strong>240 lm/m²</strong>",
        "<strong>Soggiorno</strong>: circa <strong>300 lm/m²</strong>",
        "<strong>Studio / Aula</strong>: circa <strong>390–450 lm/m²</strong>"
      ],
      thermalP: "Il calore è il nemico numero uno dei LED. Kiss Quiet utilizza alette in alluminio <strong>COOLTECH®</strong> e driver certificati <strong>BSMI, CE e RoHS</strong>.",
      crossHtml: "<strong>Approfondimenti:</strong><br />Consulta la <a href=\"psu-guide-2027.html\">Guida Alimentatori PSU</a> o il <a href=\"led.html\">Catalogo LED Kiss Quiet</a>.",
      faqCats: ["I. Scelta, Luminosità e Colore", "II. Comfort Visivo e Certificazioni", "III. Installazione e Risoluzione", "IV. Acquisto e Garanzia", "V. Rivenditori e Progetti B2B"]
    }
  };

  window.kqApplyLedGuideDetails = function (code, main) {
    if (!main || code === "zh") return;
    const en = DATA.en;
    const sp = SHORT_PACKS[code] || {};

    // Figcaptions
    const figs = sp.figcaps || en.figcaps;
    main.querySelectorAll("figcaption").forEach((el, i) => { if (figs[i]) el.textContent = figs[i]; });

    // Scene cards (4 in section 1 + 3 advantages in section 7)
    const sceneCards = main.querySelectorAll(".scene-card");
    for (let i = 0; i < 4; i++) {
      const c = sceneCards[i];
      if (!c) continue;
      const d = en.scenes1[i];
      const tag = c.querySelector(".scene-tag");
      const h3 = c.querySelector("h3");
      const ps = c.querySelectorAll("p");
      if (tag) tag.textContent = d[0];
      if (h3) h3.textContent = d[1];
      if (ps[0]) ps[0].innerHTML = d[2];
      if (ps[1]) ps[1].innerHTML = d[3];
    }
    for (let j = 0; j < 3; j++) {
      const c = sceneCards[4 + j];
      if (!c) continue;
      const d = en.advCards[j];
      const tag = c.querySelector(".scene-tag");
      const h3 = c.querySelector("h3");
      const p = c.querySelector("p");
      if (tag) tag.textContent = d[0];
      if (h3) h3.textContent = d[1];
      if (p) p.textContent = d[2];
    }

    // Tables (0: CCT, 1: Lumen, 2: IP)
    const tables = main.querySelectorAll("table");
    const applyTable = (tbl, th, rows) => {
      if (!tbl) return;
      const trH = tbl.querySelector("thead tr");
      const tb = tbl.querySelector("tbody");
      if (trH) trH.innerHTML = th.map((x) => `<th>${x}</th>`).join("");
      if (tb) tb.innerHTML = rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("");
    };
    applyTable(tables[0], en.cctTh, en.cctRows);
    applyTable(tables[1], en.lumenTh, en.lumenRows);
    applyTable(tables[2], en.ipTh, en.ipRows);

    // Direct <p> & <ul> in main
    const topPs = Array.from(main.children).filter((el) => el.tagName === "P");
    if (topPs[1]) topPs[1].innerHTML = sp.lumenP || en.lumenP;
    if (topPs[2]) topPs[2].innerHTML = sp.thermalP || en.thermalP;

    const uls = Array.from(main.children).filter((el) => el.tagName === "UL");
    const lLis = sp.lumenLis || en.lumenLis;
    if (uls[0]) uls[0].innerHTML = lLis.map((x) => `<li>${x}</li>`).join("");
    if (uls[1]) uls[1].innerHTML = en.criLis.map((x) => `<li>${x}</li>`).join("");

    // Cross-box
    const cross = main.querySelector(".cross-box");
    if (cross) cross.innerHTML = sp.crossHtml || en.crossHtml;

    // FAQ Category headings & 16 FAQs
    const faqH3s = Array.from(main.children).filter((el) => el.tagName === "H3");
    const cats = sp.faqCats || en.faqCats;
    faqH3s.forEach((h, i) => { if (cats[i]) h.textContent = cats[i]; });

    main.querySelectorAll(".faq-item").forEach((item, i) => {
      if (!en.faqs[i]) return;
      const h3 = item.querySelector("h3");
      const p = item.querySelector("p");
      if (h3) h3.textContent = en.faqs[i][0];
      if (p) p.innerHTML = en.faqs[i][1];
    });
  };
})();
