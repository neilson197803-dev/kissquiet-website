/* Kiss Quiet Homepage (index.html & rog.html) — 7-Language News & Technology Center Sync */
(function () {
  const HOME_NEWS = {
    zh: {
      kicker: "NEWS & TECHNOLOGY CENTER",
      heading: "最新新聞與技術知識中心",
      allLink: "進入新聞與技術中心 →",
      faqLink: "常見問題 FAQ →",
      ftNews: "最新新聞與技術知識中心",
      ftFaq: "常見問題 FAQ",
      c3Img: "assets/composites/news-aibarza-2027-award.jpg?v=4",
      c4: ["LED 專業照明規劃與選購指南（教室・坪數流明・色溫・IP防護）", "完整圖解教室 CNS 照度、坪數流明公式、高顯指 Ra≥85、全鋁散熱與 BSMI R51384 / CE 規範。", "閱讀技術指南 →"],
      c1: ["兩千元以下電源推薦：ATX 3.1 金牌 Silent GX3 vs Silent G3", "預算 NT$2,000 以下也能買到 ATX 3.1 金牌！完整比較 Silent GX3 650W 與 Silent G3 650W 全模組規格。", "閱讀報導 →"],
      c2: ["三千元以下 750W / 850W 電源推薦：靜音全模組 ATX 3.1 指南", "深入比較 Silent G3 750W / 850W，14cm FDB 靜音風扇、全日系電容與 7 年原廠保固實測解析。", "閱讀報導 →"],
      c3: ["各級距電源供應器推薦與選購指南", "一表掌握 RTX 50 系列顯卡瓦數對照、各價位帶推薦機型與原廠保固 FAQ，快速配對最適合電源。", "查看總覽 →"]
    },
    en: {
      kicker: "NEWS & TECHNOLOGY CENTER",
      heading: "News & Technology Center",
      allLink: "Open News & Tech Center →",
      faqLink: "FAQ →",
      ftNews: "News & Technology Center",
      ftFaq: "FAQ",
      c3Img: "assets/composites/news-aibarza-2027-award.jpg?v=4",
      c4: ["LED Lighting Engineering & Buying Guide (Classroom, Lumens, CCT & IP)", "Master classroom 500–750 Lux eye-care standards, room lumen math, High-CRI Ra≥85 & IP20–IP67 ratings.", "Read Tech Guide →"],
      c1: ["Best-Value 650W ATX 3.1 Gold PSU Guide: Silent GX3 vs. Silent G3", "Compare Kiss Quiet Silent GX3 650W and Silent G3 650W full-modular ATX 3.1 80 PLUS Gold power supplies.", "Read Article →"],
      c2: ["750W / 850W Silent Full-Modular ATX 3.1 Gold PSU Buying Guide", "Deep dive into Silent G3 750W & 850W with 140mm FDB fan, 100% Japanese capacitors, and 7-year warranty.", "Read Article →"],
      c3: ["Complete PSU Lineup & GPU Wattage Matching Overview", "Match GPU wattage across ELITE II, MEGA-B II, SILENT GX3, SILENT G3, ARES Platinum & AIBARZA 1616W.", "View Overview →"]
    },
    ja: {
      kicker: "ニュース＆技術センター",
      heading: "最新ニュース＆技術ナレッジセンター",
      allLink: "ニュース＆技術センターへ →",
      faqLink: "よくある質問 FAQ →",
      ftNews: "最新ニュース＆技術センター",
      ftFaq: "よくある質問 FAQ",
      c3Img: "assets/composites/news-aibarza-2027-award.jpg?v=4",
      c4: ["LED 専門照明計画・選び方ガイド（教室照度・ルーメン・色温度・IP保護）", "教室 500–750 Lux 基準、面積別ルーメン計算、高演色 Ra≥85、アルミ放熱と IP20–IP67 を徹底解説。", "技術ガイドを読む →"],
      c1: ["高コスパ 650W ATX 3.1 Gold 電源ガイド：Silent GX3 vs Silent G3", "RTX 5050 / 5060 向け Silent GX3 650W とフルモジュラー Silent G3 650W の仕様・保証を徹底比較。", "記事を読む →"],
      c2: ["750W / 850W 静音フルモジュラー ATX 3.1 Gold 電源の選び方", "140mm FDB 静音ファン＋ECO ゼロRPM、日本製コンデンサ100%、7年保証の Silent G3 を深掘り解説。", "記事を読む →"],
      c3: ["クラス別 電源ユニット（PSU）全6シリーズ比較＆GPU容量ガイド", "RTX 50 対応容量早見表から ELITE II・SILENT G3・ARES Platinum・AIBARZA 1616W まで完全網羅。", "総覧を見る →"]
    },
    de: {
      kicker: "NEWS & TECHNIKZENTRUM",
      heading: "News & Technik-Wissenszentrum",
      allLink: "Zum News- & Technikzentrum →",
      faqLink: "Häufige Fragen FAQ →",
      ftNews: "News & Technikzentrum",
      ftFaq: "Häufige Fragen FAQ",
      c3Img: "assets/composites/news-aibarza-2027-award.jpg?v=4",
      c4: ["LED-Lichtplanungsguide (Klassenraum-Lux, Lumen, Farbtemperatur & IP)", "500–750 Lux Standards, Lumen-Berechnung, CRI Ra≥85, Aluminium-Kühlung & IP20–IP67 im Überblick.", "Technikguide lesen →"],
      c1: ["Preis-Leistungs-Guide 650W ATX 3.1 Gold (unter €99): Silent GX3 vs. G3", "Vergleich der ATX 3.1 80 PLUS Gold Netzteile Silent GX3 650W & Silent G3 650W Vollmodular.", "Artikel lesen →"],
      c2: ["750W / 850W Leise Vollmodulare ATX 3.1 Gold Netzteile (unter €135)", "Silent G3 750W & 850W mit 140mm FDB-Lüfter, 100% japanischen Kondensatoren & 7 Jahren Garantie.", "Artikel lesen →"],
      c3: ["Komplette PSU-Kaufberatung & GPU-Watt-Referenz (Alle 6 Serien)", "GPU-Watt-Tabelle für RTX 50 von ELITE II über SILENT G3 & ARES Platinum bis AIBARZA 1616W.", "Übersicht ansehen →"]
    },
    fr: {
      kicker: "ACTUALITÉS & CENTRE TECHNIQUE",
      heading: "Actualités & Centre de Connaissances Techniques",
      allLink: "Ouvrir le Centre Technique →",
      faqLink: "FAQ →",
      ftNews: "Actualités & Centre Technique",
      ftFaq: "FAQ",
      c3Img: "assets/composites/news-aibarza-2027-award.jpg?v=4",
      c4: ["Guide d'Ingénierie Éclairage LED (Lux, Lumens, CCT & Indice IP)", "Normes 500–750 Lux en classe, calcul des lumens, haut IRC Ra≥85 et indices IP20 à IP67.", "Lire le guide →"],
      c1: ["Meilleures PSU 650W ATX 3.1 Gold (moins de 99 €) : Silent GX3 vs G3", "Comparatif complet des alimentations 80 PLUS Gold ATX 3.1 Silent GX3 650W et Silent G3 650W.", "Lire l'article →"],
      c2: ["Guide 750W / 850W Silencieuses Modulaires ATX 3.1 Gold (moins de 135 €)", "Zoom sur Silent G3 750W & 850W : ventilateur FDB 140mm, condensateurs japonais 100% et garantie 7 ans.", "Lire l'article →"],
      c3: ["Guide Complet des Alimentations PC & Puissance GPU (6 Gammes)", "Tableau de puissance RTX 50 de ELITE II à SILENT G3, ARES Platinum et AIBARZA 1616W.", "Voir l'aperçu →"]
    },
    es: {
      kicker: "NOTICIAS Y CENTRO TÉCNICO",
      heading: "Centro de Noticias y Conocimiento Técnico",
      allLink: "Abrir Centro Técnico →",
      faqLink: "Preguntas Frecuentes →",
      ftNews: "Noticias y Centro Técnico",
      ftFaq: "Preguntas Frecuentes",
      c3Img: "assets/composites/news-aibarza-2027-award.jpg?v=4",
      c4: ["Guía de Ingeniería LED (Lux en Aulas, Lúmenes, CCT y Protección IP)", "Domina estándares de 500–750 Lux, cálculo de lúmenes, alto CRI Ra≥85 y grados IP20–IP67.", "Leer guía técnica →"],
      c1: ["Guía de Fuentes 650W ATX 3.1 Gold (menos de 99 €): Silent GX3 vs G3", "Compara las fuentes ATX 3.1 80 PLUS Gold Silent GX3 650W y Silent G3 650W 100% modular.", "Leer artículo →"],
      c2: ["Guía 750W / 850W Silenciosas Modulares ATX 3.1 Gold (menos de 135 €)", "Análisis de Silent G3 750W y 850W con ventilador FDB 140mm, condensadores japoneses y 7 años de garantía.", "Leer artículo →"],
      c3: ["Guía Completa de Fuentes PSU y Tabla de Potencia GPU (6 Series)", "Elige la potencia ideal para RTX 50 desde ELITE II hasta SILENT G3, ARES Platinum y AIBARZA 1616W.", "Ver resumen →"]
    },
    it: {
      kicker: "NOTIZIE E CENTRO TECNICO",
      heading: "Centro Notizie e Conoscenza Tecnica",
      allLink: "Apri Centro Tecnico →",
      faqLink: "FAQ →",
      ftNews: "Notizie e Centro Tecnico",
      ftFaq: "FAQ",
      c3Img: "assets/composites/news-aibarza-2027-award.jpg?v=4",
      c4: ["Guida Ingegneria LED (Lux Aule, Lumen, Temperatura Colore e IP)", "Standard 500–750 Lux, calcolo lumen per ambiente, alto CRI Ra≥85 e protezione IP20–IP67.", "Leggi la guida →"],
      c1: ["Guida PSU 650W ATX 3.1 Gold (sotto i 99 €): Silent GX3 vs Silent G3", "Confronto completo tra Silent GX3 650W e Silent G3 650W full-modular ATX 3.1 80 PLUS Gold.", "Leggi l'articolo →"],
      c2: ["Guida 750W / 850W Silenziosi Modulari ATX 3.1 Gold (sotto i 135 €)", "Analisi di Silent G3 750W e 850W con ventola FDB 140mm, condensatori giapponesi 100% e 7 anni di garanzia.", "Leggi l'articolo →"],
      c3: ["Guida Completa Alimentatori PC e Tabella Potenza GPU (6 Serie)", "Abbina la potenza ideale per RTX 50 da ELITE II a SILENT G3, ARES Platinum e AIBARZA 1616W.", "Vedi panoramica →"]
    }
  };

  function syncHomeNewsLang() {
    var raw = (localStorage.getItem("kq_lang") || "zh").toLowerCase().slice(0, 2);
    var code = HOME_NEWS[raw] ? raw : "zh";
    var d = HOME_NEWS[code];
    var set = function (id, txt) { var el = document.getElementById(id); if (el) el.textContent = txt; };
    var href = function (id, url) { var el = document.getElementById(id); if (el) el.setAttribute("href", url); };

    var sec = document.getElementById("kqNewsSection");
    if (sec) {
      var kicker = sec.querySelector("div > div > span");
      if (kicker) kicker.textContent = d.kicker;
      var c3ImgEl = sec.querySelector("#kqNewsCard3 img");
      if (c3ImgEl && d.c3Img) c3ImgEl.src = d.c3Img;
    }

    var hEl = document.getElementById("kqNewsHeading");
    if (hEl) {
      var hA = hEl.querySelector("a");
      if (hA) hA.textContent = d.heading; else hEl.textContent = d.heading;
    }
    var navNewsLabels = { zh: "新聞中心", en: "News", ja: "ニュース", de: "News", fr: "Actualités", es: "Noticias", it: "Notizie" };
    document.querySelectorAll('[data-i18n="navNews"]').forEach(function (el) { el.textContent = navNewsLabels[code] || navNewsLabels.zh; });
    set("kqNewsAllLink", d.allLink);
    set("kqNewsFaqLink", d.faqLink);
    set("ftNewsLink", d.ftNews);
    set("ftFaqLink", d.ftFaq);

    set("kqNewsT4", d.c4[0]); set("kqNewsD4", d.c4[1]); set("kqNewsM4", d.c4[2]); href("kqNewsCard4", "led-guide-2027.html");
    set("kqNewsT1", d.c1[0]); set("kqNewsD1", d.c1[1]); set("kqNewsM1", d.c1[2]); href("kqNewsCard1", "2027-psu-under-2000.html");
    set("kqNewsT2", d.c2[0]); set("kqNewsD2", d.c2[1]); set("kqNewsM2", d.c2[2]); href("kqNewsCard2", "2027-psu-under-3000.html");
    set("kqNewsT3", d.c3[0]); set("kqNewsD3", d.c3[1]); set("kqNewsM3", d.c3[2]); href("kqNewsCard3", "psu-guide-2027.html");
  }

  syncHomeNewsLang();
  document.addEventListener("DOMContentLoaded", syncHomeNewsLang);
  document.addEventListener("change", function (e) {
    if (e.target && e.target.id === "langSelect") setTimeout(syncHomeNewsLang, 40);
  });
  window.addEventListener("storage", syncHomeNewsLang);
})();
