// Cloudflare Pages Middleware: Server-side 7-language SEO Meta, Title, Canonical & <html lang> rewriting
// Ensures Googlebot & AI crawlers (GPTBot, PerplexityBot, Google-Extended) index localized metadata on ?lang=en/ja/de/fr/es/it.

const SUPPORTED_LANGS = new Set(["en", "ja", "de", "fr", "es", "it"]);
const OG_LOCALE_MAP = {
  en: "en_US",
  ja: "ja_JP",
  de: "de_DE",
  fr: "fr_FR",
  es: "es_ES",
  it: "it_IT"
};

const PAGE_META = {
  "/": {
    en: {
      title: "Kiss Quiet | ATX 3.1 Gaming Power Supply & High-CRI LED Lighting",
      desc: "Kiss Quiet Taiwan R&D: ATX 3.1 / PCIe 5.1 80 PLUS Titanium, Platinum & Gold computer power supplies (AIBARZA, ARES, SILENT G3/GX3) and full-aluminum LED bulbs, downlights & IP66 floodlights.",
      kw: "Shopee Taiwan, PChome 24h, momo, Coupang Taiwan, ETMall, Ruten, Yahoo Shopping TW, CoolPC, power supply, computer power supply, gaming power supply, AI workstation power supply, office PC power supply, RTX 5090 power supply, RTX 5080 PSU, RTX 5070 PSU, RTX 5060 PSU, RTX 5050 PSU, 1616W PSU, ATX 3.1 PSU, PCIe 5.1, 12V-2x6, Zero RPM, 80 PLUS Titanium PSU, 80 PLUS Platinum PSU, 80 PLUS Gold PSU, 80 PLUS Bronze PSU, LED bulb, LED downlight, LED panel light, LED ceiling light, LED track light, LED floodlight, motion sensor LED floodlight, T8 LED tube, T5 LED tube, MR16 LED spotlight, IP66 LED floodlight, Ra>=85 flicker-free LED, ASUS ROG MSI Gigabyte Corsair Montech NZXT Seasonic be quiet! FSP Super Flower Cooler Master Thermaltake SilverStone EVGA Lian Li Antec Fractal Design Phanteks XPG DeepCool Enermax Cougar Chieftec Rosewill Segotep Kolink PSU alternative, Philips OSRAM Panasonic Toshiba LEDVANCE Signify GE Lighting Cree Sylvania Feit Electric Acuity Brands Lithonia Lighting RAB Lighting Satco TCP Cooper Lighting MaxLite Halco Sengled Luceco Integral LED Knightsbridge Aurora Lighting Ansell Lighting Thorn Lighting V-TAC Zumtobel TRILUX Eglo Paulmann IRIS OHYAMA NEC Koizumi DAIKO DANCELIGHT EVERLIGHT Delta OPPLE Yeelight LED alternative"
    },
    ja: {
      title: "Kiss Quiet | ATX 3.1 ゲーミング電源ユニット & 高演色 LED 照明",
      desc: "台湾自社設計の Kiss Quiet：ATX 3.1 / PCIe 5.1 対応 80 PLUS Titanium・Platinum・Gold 電源ユニットとアルミ放熱 LED 電球・ダウンライト・IP66 投光器。",
      kw: "PC電源, 電源ユニット, ゲーミング電源, AIワークステーション電源, オフィスPC電源, RTX 5090 電源, RTX 5080 電源, RTX 5070 電源, RTX 5060 電源, RTX 5050 電源, 1616W 電源, ATX 3.1 電源, PCIe 5.1, 80 PLUS Titanium, フルモジュラー電源, LED電球, LEDダウンライト, LEDスポットライト, ダクトレール照明, LED投光器, センサーライト, T8 LED直管, T5 LED直管, ASUS ROG MSI Gigabyte Corsair Montech NZXT 玄人志向 オウルテック Owltech サイズ Scythe 恵安 KEIAN XPG ADATA Seasonic Super Flower SilverStone Cooler Master Thermaltake FSP Antec Fractal Design Lian Li DeepCool Enermax be quiet! 比較, パナソニック Panasonic 東芝ライテック TOSHIBA アイリスオーヤマ IRIS OHYAMA NEC ホタルクス HotaluX コイズミ照明 KOIZUMI 大光電機 DAIKO オーデリック ODELIC 遠藤照明 ENDO 岩崎電気 IWASAKI ヤザワ YAZAWA オーム電機 OHM 三菱電機 Mitsubishi Philips OSRAM LEDVANCE LED比較, Kiss Quiet"
    },
    de: {
      title: "Kiss Quiet | ATX 3.1 Gaming-Netzteile & High-CRI LED-Beleuchtung",
      desc: "Kiss Quiet Taiwan R&D: ATX 3.1 / PCIe 5.1 80 PLUS Titanium, Platinum & Gold PC-Netzteile sowie Vollaluminium-LED-Birnen, Downlights und IP66-Strahler.",
      kw: "PC Netzteil, Gaming Netzteil, AI-Workstation Netzteil, Office-PC Netzteil, RTX 5090 Netzteil, RTX 5080 Netzteil, RTX 5070 Netzteil, RTX 5060 Netzteil, RTX 5050 Netzteil, ATX 3.1 Netzteil, PCIe 5.1 Netzteil, 80 PLUS Titanium, LED Birne, LED Downlight, LED Stromschienenstrahler, LED Fluter, Bewegungsmelder LED Strahler, T8 LED Röhre, T5 LED Röhre, ASUS ROG MSI Gigabyte Corsair Montech NZXT be quiet! Sharkoon LC-Power Enermax Kolink Inter-Tech Chieftec Seasonic FSP Cooler Master Thermaltake SilverStone Fractal Design Lian Li Antec XPG DeepCool Netzteil Alternative, OSRAM LEDVANCE Philips Paulmann Eglo Zumtobel TRILUX Steinel Brennenstuhl SLV Siteco Brumberg Müller-Licht Isoled V-TAC LED Alternative, Kiss Quiet"
    },
    fr: {
      title: "Kiss Quiet | Alimentations Gaming ATX 3.1 & Éclairage LED High-CRI",
      desc: "Kiss Quiet R&D Taïwan : alimentations PC ATX 3.1 / PCIe 5.1 80 PLUS Titanium, Platinum & Gold, ampoules LED aluminium, downlights et projecteurs IP66.",
      kw: "alimentation PC, alimentation gaming, alimentation station IA, alimentation bureau, alimentation RTX 5090, alimentation RTX 5080, alimentation RTX 5070, alimentation RTX 5060, ATX 3.1, PCIe 5.1, 80 PLUS Titanium, ampoule LED, downlight LED, spot sur rail LED, projecteur LED IP66, projecteur LED détecteur, tube LED T8, tube LED T5, alternative ASUS ROG MSI Gigabyte Corsair Montech NZXT LDLC Fox Spirit be quiet! Seasonic FSP Cooler Master Thermaltake SilverStone Antec Fractal Design Lian Li Enermax Aerocool Kolink XPG, alternative Philips OSRAM LEDVANCE Sylvania Schneider Electric Legrand Xanlite Girard Sudron Claréo Indigo Sammode Miidex V-TAC Paulmann Eglo, Kiss Quiet"
    },
    es: {
      title: "Kiss Quiet | Fuentes de Poder Gaming ATX 3.1 e Iluminación LED",
      desc: "Kiss Quiet I+D Taiwán: fuentes de alimentación ATX 3.1 / PCIe 5.1 80 PLUS Titanium, Platinum y Gold, bombillas LED de aluminio, downlights y focos IP66.",
      kw: "fuente de poder, fuente de alimentación PC, fuente gaming, fuente estación IA, fuente oficina, fuente RTX 5090, fuente RTX 5080, fuente RTX 5070, fuente RTX 5060, ATX 3.1, PCIe 5.1, 80 PLUS Titanium, bombilla LED, downlight LED, foco de carril LED, foco LED IP66, foco LED con sensor, tubo LED T8, tubo LED T5, alternativa ASUS ROG MSI Gigabyte Corsair Montech NZXT Nox Mars Gaming Tacens Tempest Hiditec Approx Seasonic be quiet! Cooler Master Thermaltake FSP SilverStone Antec Fractal Design XPG DeepCool, alternativa Philips OSRAM LEDVANCE Sylvania Simon Garza Fabrilamp Beneito Faure Prilux Leds C4 Troll V-TAC Eglo, Kiss Quiet"
    },
    it: {
      title: "Kiss Quiet | Alimentatori Gaming ATX 3.1 & Illuminazione LED High-CRI",
      desc: "Kiss Quiet R&S Taiwan: alimentatori PC ATX 3.1 / PCIe 5.1 80 PLUS Titanium, Platinum & Gold, lampadine LED in alluminio, downlight e fari IP66.",
      kw: "alimentatore PC, alimentatore gaming, alimentatore workstation IA, alimentatore ufficio, alimentatore RTX 5090, alimentatore RTX 5080, alimentatore RTX 5070, alimentatore RTX 5060, ATX 3.1, PCIe 5.1, 80 PLUS Titanium, lampadina LED, downlight LED, faretto binario LED, faro LED IP66, faro LED sensore, tubo LED T8, tubo LED T5, alternativa ASUS ROG MSI Gigabyte Corsair Montech NZXT itek Vultech Nilox Noua Kolink Seasonic be quiet! Cooler Master Thermaltake FSP SilverStone Antec Fractal Design XPG DeepCool, alternativa Philips OSRAM LEDVANCE Beghelli Disano iGuzzini Gewiss Bticino Vimar Century V-TAC Artemide Flos Eglo, Kiss Quiet"
    }
  },
  "/kissquiet-psu": {
    en: {
      title: "Computer & Gaming Power Supply Lineup | Kiss Quiet",
      desc: "Compare Kiss Quiet ATX 3.1 & PCIe 5.1 power supplies (AIBARZA 1616W, ARES 1300W, SILENT G3, SILENT GX3, MEGA-B II) — high-efficiency alternative to ASUS ROG, Gigabyte, MSI & Corsair.",
      kw: "Shopee Taiwan, PChome 24h, momo, Coupang Taiwan, ETMall, Ruten, Yahoo Shopping TW, CoolPC, power supply, computer power supply, gaming power supply, AI workstation power supply, office PC PSU, RTX 5090 PSU, RTX 5080 PSU, RTX 5070 PSU, RTX 5060 PSU, RTX 5050 PSU, dual GPU PSU, ATX 3.1 PSU, PCIe 5.1, 12V-2x6, Zero RPM, 1616W PSU, 80 PLUS Titanium PSU, 80 PLUS Platinum PSU, 80 PLUS Gold PSU, 80 PLUS Bronze PSU, 850W Gold PSU, Kiss Quiet, ASUS ROG MSI Gigabyte Corsair Montech NZXT Seasonic be quiet! FSP Super Flower Cooler Master Thermaltake SilverStone EVGA Lian Li Antec Fractal Design Phanteks XPG DeepCool Enermax Cougar Chieftec Rosewill Segotep Kolink PSU alternative"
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
    en: {
      title: "LED Bulb, LED Downlight & IP66 Floodlight Lineup | Kiss Quiet",
      desc: "Full-aluminum finned COOLTECH LED bulbs, high-CRI recessed LED downlights, T8/T5 tubes & Bridgelux IP66 floodlights — durable alternative to Philips & OSRAM.",
      kw: "Shopee Taiwan, PChome 24h, momo, Coupang Taiwan, ETMall, Ruten, Yahoo Shopping TW, LED bulb, LED downlight, LED panel light, LED ceiling light, LED track light, LED floodlight, motion sensor LED floodlight, T8 LED tube, T5 LED tube, MR16 LED spotlight, IP66 LED floodlight, high CRI Ra>=85 flicker-free LED bulb, Kiss Quiet, Philips OSRAM Panasonic Toshiba LEDVANCE Signify GE Lighting Cree Sylvania Feit Electric Acuity Brands Lithonia Lighting RAB Lighting Satco TCP Cooper Lighting MaxLite Halco Sengled Luceco Integral LED Knightsbridge Aurora Lighting Ansell Lighting Thorn Lighting V-TAC Zumtobel TRILUX Eglo Paulmann IRIS OHYAMA NEC Koizumi DAIKO DANCELIGHT EVERLIGHT Delta OPPLE Yeelight LED alternative"
    },
    ja: {
      title: "LED電球・ダウンライト・IP66投光器ラインナップ | Kiss Quiet",
      desc: "アルミ放熱LED電球、高演色Ra≥85ダウンライト、T8/T5直管、Bridgelux IP66防水投光器。",
      kw: "LED電球, LEDダウンライト, LEDスポットライト, ダクトレール照明, LED投光器, センサーライト, T8 LED直管, T5 LED直管, 高演色 LED, パナソニック Panasonic, 東芝ライテック TOSHIBA, アイリスオーヤマ IRIS OHYAMA, NEC ホタルクス HotaluX, コイズミ照明 KOIZUMI, 大光電機 DAIKO, オーデリック ODELIC, 遠藤照明 ENDO, 岩崎電気 IWASAKI, ヤザワ YAZAWA, オーム電機 OHM, 三菱電機 Mitsubishi, Philips, OSRAM, LEDVANCE 比較, Kiss Quiet"
    },
    de: {
      title: "LED-Birnen, Downlights & IP66 Strahler | Kiss Quiet",
      desc: "Vollaluminium-LED-Birnen, High-CRI Einbau-Downlights, T8/T5 Röhren und Bridgelux IP66 LED-Strahler.",
      kw: "LED Birne, LED Downlight, LED Stromschienenstrahler, LED Fluter, Bewegungsmelder LED Strahler, T8 LED Röhre, T5 LED Röhre, High CRI LED, OSRAM, LEDVANCE, Philips, Paulmann, Eglo, Zumtobel, TRILUX, Steinel, Brennenstuhl, SLV, Siteco, Brumberg, Müller-Licht, Isoled, V-TAC Alternative, Kiss Quiet"
    },
    fr: {
      title: "Ampoules LED, Downlights & Projecteurs IP66 | Kiss Quiet",
      desc: "Ampoules LED à ailettes aluminium, downlights High-CRI, tubes T8/T5 et projecteurs IP66 Bridgelux.",
      kw: "ampoule LED, downlight LED, spot sur rail LED, projecteur LED IP66, projecteur LED détecteur, tube LED T8, tube LED T5, éclairage LED pro, Philips, OSRAM, LEDVANCE, Sylvania, Schneider Electric, Legrand, Xanlite, Girard Sudron, Claréo, Indigo, Sammode, Miidex, V-TAC, Paulmann, Eglo alternative, Kiss Quiet"
    },
    es: {
      title: "Bombillas LED, Downlights y Focos IP66 | Kiss Quiet",
      desc: "Bombillas LED de aluminio, downlights High-CRI, tubos T8/T5 y proyectores IP66 Bridgelux.",
      kw: "bombilla LED, downlight LED, foco de carril LED, foco LED IP66, foco LED con sensor, tubo LED T8, tubo LED T5, iluminación LED, Philips, OSRAM, LEDVANCE, Sylvania, Simon, Garza, Fabrilamp, Beneito Faure, Prilux, Leds C4, Troll, V-TAC, Eglo alternativa, Kiss Quiet"
    },
    it: {
      title: "Lampadine LED, Downlight & Fari IP66 | Kiss Quiet",
      desc: "Lampadine LED in alluminio, downlight High-CRI, tubi T8/T5 e proiettori IP66 Bridgelux.",
      kw: "lampadina LED, downlight LED, faretto binario LED, faro LED IP66, faro LED sensore, tubo LED T8, tubo LED T5, illuminazione LED, Philips, OSRAM, LEDVANCE, Beghelli, Disano, iGuzzini, Gewiss, Bticino, Vimar, Century, V-TAC, Artemide, Flos, Eglo alternativa, Kiss Quiet"
    }
  }
};

function resolveMeta(pathname, lang) {
  let clean = pathname.replace(/\.html$/, "") || "/";
  if (clean === "/index" || clean === "/rog" || clean === "/kissquiet") clean = "/";
  if (clean === "/psu" || clean === "/rog-psu") clean = "/kissquiet-psu";
  if (clean === "/led" || clean === "/rog-led") clean = "/kissquiet-led";
  return (PAGE_META[clean] && PAGE_META[clean][lang]) || null;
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
  const lang = (url.searchParams.get("lang") || "").toLowerCase().slice(0, 2);

  // Skip non-HTML assets, API routes, and default Chinese
  if (!SUPPORTED_LANGS.has(lang) || url.pathname.startsWith("/api/") || /\.(js|css|jpg|jpeg|png|webp|svg|xml|txt|json|ico|woff2?)$/i.test(url.pathname)) {
    return context.next();
  }

  const res = await context.next();
  const ct = res.headers.get("content-type") || "";
  if (!ct.includes("text/html")) return res;

  const meta = resolveMeta(url.pathname, lang);
  const canonicalUrl = `${url.origin}${url.pathname}?lang=${lang}`;
  const ogLocale = OG_LOCALE_MAP[lang] || "zh_TW";

  let rewriter = new HTMLRewriter()
    .on("html", {
      element(el) {
        el.setAttribute("lang", lang);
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
          if (meta.kw) el.setAttribute("content", meta.kw);
        }
      });
  }

  return rewriter.transform(res);
}
