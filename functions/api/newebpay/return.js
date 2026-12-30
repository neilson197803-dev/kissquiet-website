// POST / GET /api/newebpay/return — NewebPay MPG 2.0 Customer ReturnURL Redirector
// NewebPay posts back via HTTP POST to ReturnURL; static HTML on Cloudflare Pages returns 405 on POST.
// This Function safely accepts POST (and GET), verifies optional TradeSha if present, and 303-redirects to /shop.
import { newebpayDecrypt, newebpaySha256, timingSafeEqual } from "../_lib/newebpay.js";

async function handleReturn(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  let orderNo = (url.searchParams.get("order") || "").trim();
  let payStatus = "SUCCESS";

  if (request.method === "POST") {
    try {
      const form = await request.formData();
      const status = String(form.get("Status") || "").trim();
      const tradeInfo = String(form.get("TradeInfo") || "").trim();
      const tradeSha = String(form.get("TradeSha") || "").trim();
      if (status) payStatus = status;

      if (tradeInfo && tradeSha && env.NEWEBPAY_HASH_KEY && env.NEWEBPAY_HASH_IV) {
        const expected = await newebpaySha256(tradeInfo, env.NEWEBPAY_HASH_KEY, env.NEWEBPAY_HASH_IV);
        if (timingSafeEqual(expected, tradeSha)) {
          const decoded = await newebpayDecrypt(tradeInfo, env.NEWEBPAY_HASH_KEY, env.NEWEBPAY_HASH_IV);
          const result = decoded?.Result || {};
          if (result.MerchantOrderNo) orderNo = String(result.MerchantOrderNo);
          if (decoded?.Status) payStatus = String(decoded.Status);
        }
      }
    } catch {
      // Fall back gracefully to query param orderNo
    }
  }

  const target = new URL("/shop", url.origin);
  target.searchParams.set("paid", payStatus === "SUCCESS" ? "1" : "0");
  if (orderNo) target.searchParams.set("order", orderNo);
  if (payStatus && payStatus !== "SUCCESS") target.searchParams.set("status", payStatus);

  return Response.redirect(target.toString(), 303);
}

export async function onRequestPost(context) {
  return handleReturn(context);
}

export async function onRequestGet(context) {
  return handleReturn(context);
}
