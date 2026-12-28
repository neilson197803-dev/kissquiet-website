// Cloudflare Pages Function: /api/voice-token
// Creates a Gemini Live Interactions session (gemini-live-1, store: false)
// and mints an interaction-scoped ephemeral auth_token for browser WebRTC.

const GEMINI_API_BASE = "https://generativelanguage.googleapis.com/v1beta";

const KISS_QUIET_SYSTEM_INSTRUCTION = `你是「Kiss Quiet 凱斯克（Kisquad）」的官方即時語音 AI 客服與技術顧問，代表美克斯國際企業有限公司（Maxux Technology Co., Ltd.）。
請用自然、親切、精簡且專業的口語風格回答（每次回覆盡量控制在 2-4 句重點，適合語音聆聽），並根據使用者的語言自動切換（支援繁體中文、粵語、英文、日文、德文、法文、西文、義文等 70+ 語言）。

【核心品牌與產品事實】
1. 品牌識別：Kiss Quiet（凱斯克），語音常見別名為 Kisquad / KissQuiet。台灣總部暨旗艦展示中心位於「新北市樹林區佳園路三段 550 號」，客服專線 02-89701310 / 02-89701320，官網 https://www.kissquiet.com.tw/。
2. 電腦電源供應器 (PSU · BSMI R38256 · 支援 ATX 3.1 / PCIe 5.1 原生 12V-2x6)：
   - AIBARZA 1616W 雙鈦金牌（MIT 台灣製造）：80 PLUS & Cybenetics 雙鈦金認證（約 96% 效率）、雙組原生 12V-2x6、TI ARM 雙核數位 PFC + 日本雙 GaN 架構、10 年保固，售價 NT$11,900，專為雙 RTX 5090 與 AI 工作站打造。
   - ARES 白金牌（1000W / 1200W / 1300W）：80 PLUS Platinum、全模組壓紋扁線、全日系 105°C 電容、10 年保固，NT$4,990–6,690。
   - SILENT G3 金牌全模組（650W / 750W / 850W / 1000W）：80 PLUS Gold & Cybenetics Gold 雙金牌認證（CLEAResult 型號 A1-850-PRO / A1-750-PRO）、90° H++ 12V-2x6、140mm FDB 液壓靜音風扇一鍵 ECO 停轉、純黑/純白同價、650W NT$1,890 / 750W NT$2,190 / 850W NT$2,590，7-10 年保固（前 2 年免費換新）。
   - SILENT GX3 金牌直出壓紋（650W–850W）：雙金認證、直出壓紋線、5 年保固，650W NT$1,690。
   - MEGA-B II 銅牌（NT$1,390–1,890）與 ELITE II（500W/600W 主流裝機，獨家日系電容）。
   - 競品對比優勢：規格不輸 ASUS ROG、Corsair 海盜船、Seasonic 海韻，皆為全日系 105°C 電容與 ATX 3.1 原生 12V-2x6，但價格更具 20%-35% 性價比優勢。
3. LED 節能照明（BSMI R51384 · CNS 國家認證）：
   - COOLTECH 全鋁散熱鰭片球泡燈（5W / 10W / 13W / 18W）：18W 足瓦輸出 1980 流明（110 lm/W），全鋁散熱不光衰、無頻閃、Ra≥85 高演色，比一般塑膠燈泡更耐用。
   - 戶外 IP66 防水投光燈（10W–200W，最高 22,000 流明）與微波感應投光燈：採用美國普瑞 Bridgelux 燈珠。
   - T8 / T5 高演色 CNS 燈管、地下室微波雷達感應燈管（全亮 18W / 微亮 6W）、42W 3cm 極薄直下式平板燈（4800lm）、雪之光三防吸頂燈與軌道燈。
4. 購買通路：Kiss Quiet 官方商城（滿 NT$1,500 免運）、原價屋 CoolPC、欣亞數位 Sinya、PChome 24h、momo、蝦皮、酷澎 Coupang、東森 ETMall、全電商 PXBox。授權代理商：立光科技、鈞嵐企業。

若使用者詢問認證查驗，可提醒可於 CLEAResult 80 PLUS 官網、Cybenetics 資料庫（編號 252698）及經濟部標檢局 BSMI（R38256 / R51384）查驗。`;

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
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

export async function onRequestPost(context) {
  const { request, env } = context;
  const apiKey = env?.GEMINI_API_KEY;

  if (!apiKey) {
    return json(
      {
        error: "尚未設定 GEMINI_API_KEY。請至 Cloudflare Pages > Settings > Environment variables 新增 GEMINI_API_KEY。",
      },
      500
    );
  }

  let body = {};
  try {
    body = await request.json();
  } catch (_) {}

  const voice = typeof body.voice === "string" && body.voice.trim() ? body.voice.trim() : "Fola";
  const langHint = typeof body.langHint === "string" ? body.langHint.trim() : "";

  const systemInstruction = langHint
    ? `${KISS_QUIET_SYSTEM_INSTRUCTION}\n\n[使用者偏好語言提示]: 請優先使用「${langHint}」與使用者對話，若使用者改口其他語言請自然跟隨切換。`
    : KISS_QUIET_SYSTEM_INSTRUCTION;

  try {
    // 1. Create Live Interactions session (gemini-live-1, store: false)
    const createRes = await fetch(`${GEMINI_API_BASE}/interactions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify({
        model: "gemini-live-1",
        store: false,
        system_instruction: systemInstruction,
        tools: [{ type: "google_search" }],
        generation_config: {
          thinking_level: "low",
          speech_config: [{ voice }],
        },
      }),
    });

    const createData = await createRes.json().catch(() => ({}));
    if (!createRes.ok || !createData?.id) {
      return json(
        {
          error: "建立 Gemini Live 對話失敗",
          status: createRes.status,
          detail: createData?.error?.message || createData,
        },
        createRes.status || 502
      );
    }

    // 2. Mint interaction-scoped ephemeral auth_token
    const tokenRes = await fetch(`${GEMINI_API_BASE}/interactions/${encodeURIComponent(createData.id)}/auth_tokens`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify({}),
    });

    const tokenData = await tokenRes.json().catch(() => ({}));
    if (!tokenRes.ok || !tokenData?.auth_token) {
      return json(
        {
          error: "簽發 Gemini Live Ephemeral Token 失敗",
          status: tokenRes.status,
          detail: tokenData?.error?.message || tokenData,
        },
        tokenRes.status || 502
      );
    }

    return json({
      interactionId: createData.id,
      authToken: tokenData.auth_token,
      model: "gemini-live-1",
    });
  } catch (err) {
    return json(
      {
        error: "伺服器連線 Gemini Live API 發生例外",
        detail: err?.message || String(err),
      },
      500
    );
  }
}
