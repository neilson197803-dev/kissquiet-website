// POST /api/line/webhook — Kiss Quiet Official LINE OA Webhook Helper
// Verifies X-Line-Signature (when LINE_CHANNEL_SECRET is set) and replies with userId / groupId
// when an admin types "/id" or "id" so it can be pasted into Cloudflare Pages LINE_ADMIN_TO.

async function verifyLineSignature(rawBody, signature, secret) {
  if (!secret) return true;
  if (!signature) return false;
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sigBuf = await crypto.subtle.sign("HMAC", key, enc.encode(rawBody));
  const expected = btoa(String.fromCharCode(...new Uint8Array(sigBuf)));
  return expected === signature;
}

export async function onRequestGet() {
  return new Response(JSON.stringify({ ok: true, service: "kissquiet-line-webhook" }), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}

export async function onRequestPost({ request, env }) {
  const rawBody = await request.text();
  const sig = request.headers.get("x-line-signature") || "";

  if (env.LINE_CHANNEL_SECRET) {
    const valid = await verifyLineSignature(rawBody, sig, env.LINE_CHANNEL_SECRET);
    if (!valid) {
      return new Response("INVALID_SIGNATURE", { status: 401 });
    }
  }

  let payload;
  try {
    payload = JSON.parse(rawBody || "{}");
  } catch {
    return new Response("BAD_REQUEST", { status: 400 });
  }

  const events = Array.isArray(payload.events) ? payload.events : [];
  if (!env.LINE_CHANNEL_ACCESS_TOKEN || !events.length) {
    return new Response("OK", { status: 200 });
  }

  for (const ev of events) {
    if (ev.type !== "message" || ev.message?.type !== "text") continue;
    const text = String(ev.message.text || "").trim().toLowerCase();
    if (text !== "/id" && text !== "id" && text !== "查詢id") continue;

    const src = ev.source || {};
    const targetId = src.groupId || src.roomId || src.userId || "";
    if (!targetId || !ev.replyToken) continue;

    const kind = src.groupId ? "groupId (群組)" : src.roomId ? "roomId (多人聊天室)" : "userId (個人)";
    await fetch("https://api.line.me/v2/bot/message/reply", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${env.LINE_CHANNEL_ACCESS_TOKEN}`,
      },
      body: JSON.stringify({
        replyToken: ev.replyToken,
        messages: [
          {
            type: "text",
            text: `✅ Kiss Quiet LINE 推播目標 ID\n類型：${kind}\nID：${targetId}\n\n請將此 ID 填入 Cloudflare Pages 環境變數 LINE_ADMIN_TO 即可接收官網表單與訂單推播。`,
          },
        ],
      }),
    }).catch(() => {});
  }

  return new Response("OK", { status: 200 });
}
