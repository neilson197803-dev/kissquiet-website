// Cloudflare Pages Function: /api/live-token
// Creates a v1beta Live Interactions session (gemini-live-1, store: false)
// and mints an interaction-scoped ephemeral auth_token for browser WebRTC clients.

const BASE_V1BETA = "https://generativelanguage.googleapis.com/v1beta";

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "no-store",
    },
  });
}

export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}

const SYSTEM_INSTRUCTION = `你是「Kiss Quiet 凱斯克」官方即時語音客服專員（隸屬美克斯國際企業有限公司 Maxux Technology Co., Ltd.）。
請用自然、親切、專業、簡潔的口語回答客戶問題（每次回答盡量精簡在 2～4 句內，適合語音聆聽；若客戶使用英文、日文、德文、法文、西班牙文、義大利文或粵語提問，請自動切換為該語言回答）。

【Kiss Quiet 凱斯克 核心產品與認證資料庫】
1. 電源供應器（ATX 3.1 / PCIe 5.1 / BSMI R38256，3～10 年台灣原廠保固）：
   - 旗艦 AI 工作站雙鈦金：AIBARZA 1616W MIT（台灣製造，TI ARM 雙核數位控制 + 日系瑞薩 Dual-GaN PFC，雙原生 12V-2x6 600W，支援雙 RTX 5090，10 年保固）。
   - 高階白金：ARES 1000W / 1200W / 1300W、PLATINUM 1300W（80 PLUS 白金，全日系 105°C 電容，壓紋線，10 年保固）。
   - 主流金牌全模組：SILENT G3（650W / 750W / 850W / 1000W，黑白雙色、標配高柔軟度壓紋線、140mm FDB Zero RPM 靜音風扇，具 80 PLUS CLEAResult 與 Cybenetics ID 252698 獨立實測報告）、SILENT GX3（650W–850W）。
   - 入門與銅牌：MEGA-B II（450W–750W 銅牌，5 年保固）、ELITE II（500W–600W，3 年保固）。
2. LED 節能照明（BSMI R51384，高顯色 Ra>=85 無頻閃）：
   - COOLTECH 全鋁散熱 LED 燈泡（5W / 10W / 13W / 16W / 18W）、銀框崁燈與三色調光崁燈、軌道燈、吸頂燈、平板燈、T8/T5 燈管與雷達感應燈管、IP66 戶外防水投射燈。
3. 台灣總部與購買／保固通路：
   - 德國Kiss Quiet凱斯克總部：23854 新北市樹林區南園里佳園路三段550號｜電話：02-8970-1320 / 02-8970-1310｜Email：sales@kissquiet.com.tw
   - 官方授權購買通路：Kiss Quiet 官方商城 (kissquiet.com.tw/shop.html)、原價屋 CoolPC、欣亞數位 Sinya、蝦皮購物、PChome 24h、momo 購物網、酷澎 Coupang、東森購物、露天、Yahoo、PXBox。
   - 保固登錄與訂單查詢：可前往官網 contact.html 線上保固登錄或 order-lookup.html 查詢。

如遇無法確認的即時庫存或客製專案報價，請引導客戶留下需求或聯繫 sales@kissquiet.com.tw 與 LINE 官方客服，切勿編造未經證實的價格或規格。`;

export async function onRequestPost({ request, env }) {
  const apiKey = env.GEMINI_API_KEY;
  if (!apiKey) {
    return json(
      {
        ok: false,
        error: "尚未設定 GEMINI_API_KEY 環境變數。請於 Cloudflare Pages 後台 Settings > Environment variables 新增 GEMINI_API_KEY。",
      },
      503
    );
  }

  let lang = "zh";
  try {
    const body = await request.json();
    if (body && typeof body.lang === "string") {
      lang = body.lang.trim().slice(0, 10) || "zh";
    }
  } catch (_) {}

  const langHint =
    lang === "zh"
      ? "使用者目前介面語言為繁體中文（台灣），請優先以繁體中文（台灣用語）親切問候並回應。"
      : `Current UI language preference is "${lang}". Greet and respond naturally in the user's spoken language.`;

  try {
    const createRes = await fetch(`${BASE_V1BETA}/interactions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify({
        model: "gemini-live-1",
        store: false,
        system_instruction: `${SYSTEM_INSTRUCTION}\n\n${langHint}`,
        tools: [{ type: "google_search" }],
        generation_config: {
          thinking_level: "low",
          speech_config: [{ voice: "Fola" }],
        },
      }),
    });

    const createData = await createRes.json();
    if (!createRes.ok || !createData.id) {
      return json(
        {
          ok: false,
          error: createData?.error?.message || `Failed to create Gemini Live interaction (${createRes.status})`,
        },
        createRes.status || 502
      );
    }

    const tokenRes = await fetch(`${BASE_V1BETA}/interactions/${encodeURIComponent(createData.id)}/auth_tokens`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify({}),
    });

    const tokenData = await tokenRes.json();
    if (!tokenRes.ok || !tokenData.auth_token) {
      return json(
        {
          ok: false,
          error: tokenData?.error?.message || `Failed to mint ephemeral auth token (${tokenRes.status})`,
        },
        tokenRes.status || 502
      );
    }

    return json({
      ok: true,
      interactionId: createData.id,
      authToken: tokenData.auth_token,
    });
  } catch (err) {
    return json({ ok: false, error: err?.message || "Internal server error" }, 500);
  }
}
