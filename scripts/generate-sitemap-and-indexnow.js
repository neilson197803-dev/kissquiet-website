const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const BASE = "https://www.kissquiet.com.tw";
const TODAY = "2026-12-27";
const LANGS = ["en", "ja", "de", "fr", "es", "it"];

const MULTI_LANG_PAGES = [
  { path: "/", priority: "1.0", changefreq: "daily" },
  { path: "/kissquiet-psu.html", priority: "0.9", changefreq: "weekly" },
  { path: "/kissquiet-led.html", priority: "0.9", changefreq: "weekly" },
  { path: "/news.html", priority: "0.8", changefreq: "weekly" },
  { path: "/about.html", priority: "0.7", changefreq: "monthly" },
  { path: "/where-to-buy.html", priority: "0.7", changefreq: "monthly" },
  { path: "/contact.html", priority: "0.7", changefreq: "monthly" },
];

const STATIC_PAGES = [
  { path: "/shop.html", priority: "0.9", changefreq: "daily" },
  { path: "/order-lookup.html", priority: "0.75", changefreq: "weekly" },
  { path: "/psu-comparison-2027.html", priority: "0.85", changefreq: "weekly" },
  { path: "/led-comparison-2027.html", priority: "0.85", changefreq: "weekly" },
  { path: "/psu-guide-2027.html", priority: "0.85", changefreq: "weekly" },
  { path: "/led-guide-2027.html", priority: "0.85", changefreq: "weekly" },
  { path: "/led-guide-2027-en.html", priority: "0.8", changefreq: "weekly" },
  { path: "/2027-psu-under-2000.html", priority: "0.8", changefreq: "weekly" },
  { path: "/2027-psu-under-3000.html", priority: "0.8", changefreq: "weekly" },
  { path: "/aibarza-1616.html", priority: "0.8", changefreq: "weekly" },
  { path: "/returns.html", priority: "0.5", changefreq: "monthly" },
];

// Extract product IDs from js/app.js
const appSrc = fs.readFileSync(path.join(ROOT, "js", "app.js"), "utf8");
const prodIds = [];
const re = /\{\s*id:\s*"([a-z0-9-]+)"\s*,\s*category:\s*"(psu|led)"/g;
let m;
while ((m = re.exec(appSrc)) !== null) {
  if (!prodIds.includes(m[1])) prodIds.push(m[1]);
}

function xmlEscape(u) {
  return u.replace(/&/g, "&amp;");
}

const urls = [];

for (const p of MULTI_LANG_PAGES) {
  const baseUrl = `${BASE}${p.path}`;
  const alternates = [
    `<xhtml:link rel="alternate" hreflang="zh-Hant" href="${xmlEscape(baseUrl)}" />`,
    ...LANGS.map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${xmlEscape(`${baseUrl}?lang=${l}`)}" />`),
    `<xhtml:link rel="alternate" hreflang="x-default" href="${xmlEscape(baseUrl)}" />`,
  ].join("\n    ");
  urls.push(`  <url>\n    <loc>${xmlEscape(baseUrl)}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <changefreq>${p.changefreq}</changefreq>\n    <priority>${p.priority}</priority>\n    ${alternates}\n  </url>`);
  for (const l of LANGS) {
    urls.push(`  <url>\n    <loc>${xmlEscape(`${baseUrl}?lang=${l}`)}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <changefreq>${p.changefreq}</changefreq>\n    <priority>${(parseFloat(p.priority) - 0.1).toFixed(1)}</priority>\n  </url>`);
  }
}

for (const p of STATIC_PAGES) {
  urls.push(`  <url>\n    <loc>${xmlEscape(`${BASE}${p.path}`)}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <changefreq>${p.changefreq}</changefreq>\n    <priority>${p.priority}</priority>\n  </url>`);
}

for (const id of prodIds) {
  urls.push(`  <url>\n    <loc>${xmlEscape(`${BASE}/kissquiet-product.html?id=${id}`)}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>`);
}

// Include all static /products/*.html pages
const prodHtmlDir = path.join(ROOT, "products");
if (fs.existsSync(prodHtmlDir)) {
  const prodHtmlFiles = fs.readdirSync(prodHtmlDir).filter((f) => f.endsWith(".html")).sort();
  for (const f of prodHtmlFiles) {
    urls.push(`  <url>\n    <loc>${xmlEscape(`${BASE}/products/${f}`)}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>`);
  }
}

const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`;

fs.writeFileSync(path.join(ROOT, "sitemap.xml"), xml, "utf8");
console.log(`Generated sitemap.xml with ${urls.length} URLs (${prodIds.length} products)`);
