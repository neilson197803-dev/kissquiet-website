// POST /api/orders/create — Kiss Quiet Official Store Order Creation (Cloudflare D1 + NewebPay MPG 2.0)
import catalog from "../_lib/catalog.json";
import { newebpayEncrypt, newebpaySha256, validateTwTaxId } from "../_lib/newebpay.js";

const FREE_SHIP_THRESHOLD = 1500;
const SHIPPING_FEES = {
  hct: 100,        // 新竹物流宅配
  kerry: 120,      // 嘉里大榮貨運（重件／箱購）
  "711": 60,       // 7-ELEVEN 超商取貨 / 取貨付款
  fami: 60,        // 全家超商取貨 / 取貨付款
  okmart: 60,      // OK 超商取貨 / 取貨付款
  hilife: 60,      // 萊爾富超商取貨 / 取貨付款
};

const VALID_PAYMENTS = new Set([
  "Credit", "ApplePay", "GooglePay", "SamsungPay", "LINEPay", "TaiwanPay",
  "ATM", "WebATM", "CVS", "BARCODE", "CVSCOM", "BankTransfer", "COD"
]);

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });
}

async function sendLineOrWebhookNotify(env, order) {
  if (env.ORDER_WEBHOOK_URL) {
    try {
      await fetch(env.ORDER_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ event: "order_created", order }),
      });
    } catch (_) {}
  }
  if (env.LINE_CHANNEL_ACCESS_TOKEN && env.LINE_ADMIN_TO) {
    try {
      const text = `🔔 Kiss Quiet 新訂單通知\n單號：${order.order_no}\n金額：NT$${order.total_amount.toLocaleString()}\n付款：${order.payment_method} (${order.status})\n配送：${order.shipping_method}\n收件：${order.customer_name} / ${order.customer_phone}\n地址：${order.shipping_address}`;
      await fetch("https://api.line.me/v2/bot/message/push", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${env.LINE_CHANNEL_ACCESS_TOKEN}`,
        },
        body: JSON.stringify({ to: env.LINE_ADMIN_TO, messages: [{ type: "text", text }] }),
      });
    } catch (_) {}
  }
}

export async function onRequestPost(context) {
  const { request, env } = context;
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: "請求格式錯誤，請重新整理後再試。" }, 400);
  }

  const name = String(body.customer_name || "").trim();
  const phone = String(body.customer_phone || "").trim();
  const email = String(body.customer_email || "").trim();
  const address = String(body.shipping_address || "").trim();
  const shipMethod = String(body.shipping_method || "home").trim();
  const payMethod = String(body.payment_method || "COD").trim();
  const invoiceType = body.invoice_type === "company" ? "company" : "personal";
  const taxId = String(body.tax_id || "").trim();
  const carrierCode = String(body.carrier_code || "").trim();
  const rawItems = Array.isArray(body.items) ? body.items : [];

  // 1. Strict Server-Side Form Validation
  if (name.length < 2 || name.length > 60) return json({ ok: false, error: "請填寫正確的收件人真實姓名。" }, 400);
  const cleanPhone = phone.replace(/[\s-]/g, "");
  if (!/^09\d{8}$/.test(cleanPhone) && !/^0[2-8]\d{7,8}$/.test(cleanPhone)) {
    return json({ ok: false, error: "請輸入有效的台灣手機號碼（09xx-xxx-xxx）或市話。" }, 400);
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ ok: false, error: "請輸入有效的電子信箱地址。" }, 400);
  if (address.length < 4 || address.length > 200) return json({ ok: false, error: "請填寫完整收件地址或超商門市名稱。" }, 400);
  if (!(shipMethod in SHIPPING_FEES)) return json({ ok: false, error: "不支援的配送方式。" }, 400);
  if (!VALID_PAYMENTS.has(payMethod)) return json({ ok: false, error: "不支援的付款方式。" }, 400);
  if (invoiceType === "company" && !validateTwTaxId(taxId)) {
    return json({ ok: false, error: "公司統一編號格式錯誤（需為有效的 8 碼台灣統編）。" }, 400);
  }
  if (!rawItems.length || rawItems.length > 50) return json({ ok: false, error: "購物車內沒有商品。" }, 400);

  // 2. Authoritative Server-Side Price Recalculation (Zero Client Price Trust)
  let subtotal = 0;
  const verifiedItems = [];
  for (const item of rawItems) {
    const pid = String(item.id || "");
    const vLabel = String(item.variant || "");
    const qty = Math.floor(Number(item.qty || 0));
    const entry = catalog[pid];
    if (!entry || !(vLabel in entry.variants)) {
      return json({ ok: false, error: `商品或規格不存在或已下架：${pid} (${vLabel})` }, 400);
    }
    if (qty < 1 || qty > 99) {
      return json({ ok: false, error: `商品數量異常：${entry.name}` }, 400);
    }
    const unitPrice = entry.variants[vLabel];
    const lineTotal = unitPrice * qty;
    subtotal += lineTotal;
    verifiedItems.push({
      product_id: pid,
      product_name: entry.name,
      variant_label: vLabel,
      unit_price: unitPrice,
      quantity: qty,
      line_total: lineTotal,
    });
  }

  const shippingFee = subtotal >= FREE_SHIP_THRESHOLD ? 0 : SHIPPING_FEES[shipMethod];
  const totalAmount = subtotal + shippingFee;
  const rand = Math.floor(100 + Math.random() * 900);
  const orderNo = `KQ${Date.now().toString().slice(-10)}${rand}`;
  const isOfflineOrder = payMethod === "COD" || (payMethod === "CVSCOM" && !env.NEWEBPAY_MERCHANT_ID);
  const status = isOfflineOrder ? "CONFIRMED_COD" : "PENDING_PAYMENT";

  // 3. Persist Order & Line Items into Cloudflare D1
  const db = env.kissquiet_erp_db;
  if (!db) {
    return json({ ok: false, error: "雲端訂單資料庫尚未綁定，請聯繫管理員。" }, 500);
  }

  const batchStmts = [
    db.prepare(
      `INSERT INTO orders (order_no, status, payment_method, shipping_method, subtotal, shipping_fee, total_amount,
        customer_name, customer_phone, customer_email, shipping_address, invoice_type, tax_id, carrier_code, items_json)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).bind(
      orderNo, status, payMethod, shipMethod, subtotal, shippingFee, totalAmount,
      name, phone, email, address, invoiceType, taxId, carrierCode, JSON.stringify(verifiedItems)
    ),
    ...verifiedItems.map((it) =>
      db.prepare(
        `INSERT INTO order_items (order_no, product_id, product_name, variant_label, unit_price, quantity, line_total)
         VALUES (?, ?, ?, ?, ?, ?, ?)`
      ).bind(orderNo, it.product_id, it.product_name, it.variant_label, it.unit_price, it.quantity, it.line_total)
    ),
  ];

  try {
    await db.batch(batchStmts);
  } catch (err) {
    return json({ ok: false, error: "建立訂單寫入資料庫失敗，請稍後再試。" }, 500);
  }

  const savedOrder = {
    order_no: orderNo,
    status,
    payment_method: payMethod,
    shipping_method: shipMethod,
    subtotal,
    shipping_fee: shippingFee,
    total_amount: totalAmount,
    customer_name: name,
    customer_phone: phone,
    customer_email: email,
    shipping_address: address,
    items: verifiedItems,
  };

  // Fire non-blocking notification
  context.waitUntil(sendLineOrWebhookNotify(env, savedOrder));

  // 4. Optional NewebPay MPG 2.0 Signed Payload (when env secrets are configured)
  const needsNewebPay = [
    "Credit", "ApplePay", "GooglePay", "SamsungPay", "LINEPay", "TaiwanPay",
    "ATM", "WebATM", "CVS", "BARCODE", "CVSCOM"
  ].includes(payMethod);
  if (needsNewebPay && env.NEWEBPAY_MERCHANT_ID && env.NEWEBPAY_HASH_KEY && env.NEWEBPAY_HASH_IV) {
    const origin = new URL(request.url).origin;
    const isProd = String(env.NEWEBPAY_ENV || env["NEWEBPAY ENV"] || "").trim().toLowerCase() === "production";
    const actionUrl = isProd
      ? "https://core.newebpay.com/MPG/mpg_gateway"
      : "https://ccore.newebpay.com/MPG/mpg_gateway";

    const itemDesc = verifiedItems
      .map((i) => `${i.product_name}(${i.variant_label})x${i.quantity}`)
      .join(" / ")
      .slice(0, 50);

    const tradeData = {
      MerchantID: env.NEWEBPAY_MERCHANT_ID,
      RespondType: "JSON",
      TimeStamp: String(Math.floor(Date.now() / 1000)),
      Version: "2.0",
      MerchantOrderNo: orderNo,
      Amt: totalAmount,
      ItemDesc: itemDesc,
      Email: email,
      LoginType: 0,
      ReturnURL: `${origin}/api/newebpay/return?order=${encodeURIComponent(orderNo)}`,
      NotifyURL: `${origin}/api/newebpay/notify`,
      ClientBackURL: `${origin}/shop`,
      OrderComment: `收件:${name} 電話:${phone} 配送:${shipMethod} 地址:${address}`.slice(0, 280),
    };
    if (payMethod === "Credit") tradeData.CREDIT = 1;
    else if (payMethod === "ApplePay") tradeData.APPLEPAY = 1;
    else if (payMethod === "GooglePay") tradeData.ANDROIDPAY = 1;
    else if (payMethod === "SamsungPay") tradeData.SAMSUNGPAY = 1;
    else if (payMethod === "LINEPay") tradeData.LINEPAY = 1;
    else if (payMethod === "TaiwanPay") tradeData.TAIWANPAY = 1;
    else if (payMethod === "ATM") tradeData.VACC = 1;
    else if (payMethod === "WebATM") tradeData.WEBATM = 1;
    else if (payMethod === "CVS") tradeData.CVS = 1;
    else if (payMethod === "BARCODE") tradeData.BARCODE = 1;
    else if (payMethod === "CVSCOM") tradeData.CVSCOM = 2; // 四大超商取貨付款

    const TradeInfo = await newebpayEncrypt(tradeData, env.NEWEBPAY_HASH_KEY, env.NEWEBPAY_HASH_IV);
    const TradeSha = await newebpaySha256(TradeInfo, env.NEWEBPAY_HASH_KEY, env.NEWEBPAY_HASH_IV);

    return json({
      ok: true,
      order: savedOrder,
      gateway: {
        provider: "newebpay",
        action_url: actionUrl,
        fields: {
          MerchantID: env.NEWEBPAY_MERCHANT_ID,
          TradeInfo,
          TradeSha,
          Version: "2.0",
        },
      },
    });
  }

  return json({
    ok: true,
    order: savedOrder,
    gateway: null,
    notice: needsNewebPay
      ? "訂單已安全存入雲端訂單資料庫；線上金流金鑰尚未啟用，客服人員將主動與您聯繫確認收款與出貨。"
      : "訂單已安全存入雲端訂單資料庫，將儘速為您安排出貨。",
  });
}
