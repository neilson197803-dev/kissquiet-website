// POST /api/newebpay/notify — NewebPay MPG 2.0 Callback Signature Verification & Idempotent Order Update
import { newebpayDecrypt, newebpaySha256, timingSafeEqual } from "../_lib/newebpay.js";

export async function onRequestPost(context) {
  const { request, env } = context;
  if (!env.NEWEBPAY_HASH_KEY || !env.NEWEBPAY_HASH_IV) {
    return new Response("GATEWAY_NOT_CONFIGURED", { status: 503 });
  }

  let formData;
  try {
    formData = await request.formData();
  } catch {
    return new Response("INVALID_BODY", { status: 400 });
  }

  const status = String(formData.get("Status") || "");
  const tradeInfo = String(formData.get("TradeInfo") || "");
  const tradeSha = String(formData.get("TradeSha") || "").toUpperCase();

  if (!tradeInfo || !tradeSha) {
    return new Response("MISSING_PARAMS", { status: 400 });
  }

  // 1. Strict SHA-256 signature verification
  const expectedSha = await newebpaySha256(tradeInfo, env.NEWEBPAY_HASH_KEY, env.NEWEBPAY_HASH_IV);
  if (!timingSafeEqual(expectedSha, tradeSha)) {
    return new Response("INVALID_SIGNATURE", { status: 400 });
  }

  // 2. AES-256-CBC decrypt TradeInfo
  let decoded;
  try {
    decoded = await newebpayDecrypt(tradeInfo, env.NEWEBPAY_HASH_KEY, env.NEWEBPAY_HASH_IV);
  } catch {
    return new Response("DECRYPT_FAILED", { status: 400 });
  }

  const result = decoded.Result || decoded || {};
  const orderNo = String(result.MerchantOrderNo || "");
  const amt = Number(result.Amt || 0);
  const tradeNo = String(result.TradeNo || "");
  const payType = String(result.PaymentType || "");
  const payTime = String(result.PayTime || new Date().toISOString());
  const isSuccess = status === "SUCCESS" || decoded.Status === "SUCCESS";

  const db = env.kissquiet_erp_db;
  if (!db || !orderNo) return new Response("DB_OR_ORDER_MISSING", { status: 500 });

  // 3. Verify existing order & amount integrity (idempotent)
  const existing = await db.prepare("SELECT order_no, status, total_amount FROM orders WHERE order_no = ?").bind(orderNo).first();
  if (!existing) return new Response("ORDER_NOT_FOUND", { status: 404 });

  if (isSuccess && Number(existing.total_amount) !== amt) {
    await db.prepare(
      "INSERT INTO payment_logs (order_no, gateway, status, trade_no, amount, pay_type, raw_message) VALUES (?, 'NewebPay', 'AMOUNT_MISMATCH', ?, ?, ?, ?)"
    ).bind(orderNo, tradeNo, amt, payType, `Expected ${existing.total_amount}, got ${amt}`).run();
    return new Response("AMOUNT_MISMATCH", { status: 400 });
  }

  const nextStatus = isSuccess ? "PAID" : "FAILED";
  await db.batch([
    db.prepare(
      "INSERT INTO payment_logs (order_no, gateway, status, trade_no, amount, pay_type, raw_message) VALUES (?, 'NewebPay', ?, ?, ?, ?, ?)"
    ).bind(orderNo, nextStatus, tradeNo, amt, payType, String(decoded.Message || "")),
    db.prepare(
      `UPDATE orders SET status = CASE WHEN status = 'PAID' THEN 'PAID' ELSE ? END,
       newebpay_trade_no = ?, paid_at = CASE WHEN ? = 'PAID' THEN ? ELSE paid_at END,
       updated_at = datetime('now', '+8 hours') WHERE order_no = ?`
    ).bind(nextStatus, tradeNo, nextStatus, payTime, orderNo),
  ]);

  // 4. Optional LINE notify on confirmed payment
  if (isSuccess && existing.status !== "PAID" && env.LINE_CHANNEL_ACCESS_TOKEN && env.LINE_ADMIN_TO) {
    context.waitUntil(
      fetch("https://api.line.me/v2/bot/message/push", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${env.LINE_CHANNEL_ACCESS_TOKEN}`,
        },
        body: JSON.stringify({
          to: env.LINE_ADMIN_TO,
          messages: [{ type: "text", text: `✅ 藍新收款成功！\n單號：${orderNo}\n實付：NT$${amt.toLocaleString()}\n方式：${payType}\n序號：${tradeNo}` }],
        }),
      }).catch(() => {})
    );
  }

  return new Response("OK", { status: 200 });
}
