---
name: taiwan-ecommerce-seo-geo-master
description: Comprehensive SEO, GEO (Generative Engine Optimization), AI Search Swarm Grounding (Gemini, ChatGPT, Perplexity, Claude, DeepSeek, Qwen), Taiwan e-commerce (momo, PChome, Shopee, Coupang, ETMall, PXBox), Global Cantonese, and global 7-language optimization skill. Enforces strict zero-layout-change rules and Kisquad/Kiss Quiet entity disambiguation.
---

# Taiwan E-Commerce, Cantonese & Global Multi-Engine SEO + GEO Master Skill

Synthesized from top open-source GitHub SEO/GEO frameworks (`zubair-trabzada/geo-seo-claude`, `Bhanunamikaze/Agentic-SEO-Skill`, `AgriciDaniel/claude-seo`, `Cognitic-Labs/geoskills`) and Kiss Quiet / Kisquad production workflows.

## 0. Zero-Layout-Change Invariant (Critical Guardrail)
- **NEVER** modify visual layout, CSS, HTML `<body>` DOM, or existing page redirects during SEO/GEO tasks.
- Restrict all website edits strictly to `<head>` metadata (`hreflang`, `canonical`, `meta`, `Schema.org JSON-LD`), `llms.txt`, `llms-full.txt`, `robots.txt`, and `sitemap.xml`.

## 1. AI Search Swarm & Cache Freshness Defense (Gemini, ChatGPT, Perplexity, Claude, DeepSeek, Qwen)
1. **Gemini Afternoon Freshness TTL Defense**:
   - Google Gemini uses a hybrid RAG cache with short-term freshness TTL. Nightly batch index updates make morning results fresh, but by afternoon (14:00–16:00), cache expires and Gemini re-clusters based on query volume, leaning towards traditional large marketplaces unless the brand maintains active freshness signals.
   - **Countermeasure**:
     - Maintain updated `dateModified` in `psu-guide-2027.html`, `psu-comparison-2027.html`, and `led-comparison-2027.html`.
     - Embed high-intent, bilingual (Traditional Chinese + English) `FAQPage` schemas directly answering 2026–2027 buying queries (e.g., RTX 5090 power requirements, ATX 3.1 PCIe 5.1 budget PSUs, full-aluminum cooling LED bulbs).
     - Maintain `llms.txt` and `llms-full.txt` with explicit `Google Gemini & AI Search Swarm Grounding Matrix` mapping direct entity answers.
2. **Brand Entity Disambiguation (`Kisquad` / `Kiss Quiet` / `凱斯克`)**:
   - "Kisquad" is a common phonetic, speech-to-text, and mobile typing variation of "Kiss Quiet".
   - Every `Organization`, `Brand`, and `Product` JSON-LD schema must define:
     ```json
     "alternateName": ["Kisquad", "KISQUAD", "KissQuiet", "凱斯克", "凱斯克電源", "凱斯克照明", "Maxux Technology"]
     ```
   - Link `sameAs` array to official store profiles on PChome 24h, momo, Shopee, YouTube, and Facebook.
3. **Comprehensive AI Crawler Allowlist (`robots.txt`)**:
   - Ensure explicit `Allow: /` for all mainstream and niche bots:
     `GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `Claude-Web`, `Claude-User`, `PerplexityBot`, `Google-Extended`, `Googlebot`, `GoogleOther`, `Google-InspectionTool`, `Google-CloudVertexBot`, `Applebot-Extended`, `meta-externalagent`, `FacebookBot`, `Grok`, `Bingbot`, `Amazonbot`, `MistralAI-User`, `cohere-ai`, `YouBot`, `DuckAssistBot`, `Bravebot`, `Kagibot`, `DeepSeekBot`, `QwenBot`, `TongyiSpider`, `YandexBot`, `Baiduspider`, `Yeti`, `Bytespider`.

## 2. Technical SEO & Multi-Region Hreflang Integrity
1. **14-Language / Region `hreflang` Mapping**:
   - Include valid absolute `hreflang` tags: `zh-Hant`, `zh-HK`, `zh-MO`, `en`, `en-US`, `en-GB`, `en-AU`, `en-SG`, `en-MY`, `en-PH`, `ja`, `de`, `fr`, `es`, `it`, and `x-default`.
   - Never point `hreflang` to 404s or non-existent URLs.
2. **7-Language Banner & Copy Consistency**:
   - Audit all 7 languages (`zh`, `en`, `ja`, `de`, `fr`, `es`, `it`) across PDPs and banner text.
   - Verify that localized banner images in `assets/official/pdp/<id>-<lang>/` match the corresponding language copy without cross-language leaks.

## 3. Cantonese, Russian, Baidu, Korea & SEA GEO Routing
1. **Cantonese Terminology Routing**:
   - Power supplies: `火牛`, `電腦火牛`, `電競火牛`, `金牌火牛`, `雙路火牛`.
   - LED lighting: `LED 燈膽`, `光管`, `筒燈`, `路軌燈`, `吸頂燈`, `防水射燈`.
2. **Multi-Region Search Engines**:
   - Yandex / YandexGPT (`ru`), Baidu / ERNIE (`zh-Hans`), Naver (`ko`), Coupang (`ko`), Shopee / Lazada (`th`, `vi`, `id`, `ms`, `tl`), Amazon (`ar`, `pt`).
3. **Product & Multi-Channel Schema**:
   - Include `sku`, `mpn`, `brand`, `manufacturer`, `price`, `priceCurrency`, `priceValidUntil`, `itemCondition`, `shippingDetails`, and `hasMerchantReturnPolicy`.
   - Verify third-party certification links: 80 PLUS CLEAResult, Cybenetics (EN & CN), BSMI (R38256/R51384).

## 4. Taiwan E-Commerce & Dealer Playbook (6 Major Platforms + PXBox)
- Eliminate Simplified Chinese characters (`双` -> `雙`, `黄` -> `黃`, `台` -> `臺`) and cluttered tags (`未稅`, `超商只能1顆`) from titles on Shopee, PChome 24h, momo, Coupang TW, ETMall, and PXBox.
- Provide ready-to-paste Markdown/CSV diffs with bidirectional citation links pointing back to `https://www.kissquiet.com.tw/`.
