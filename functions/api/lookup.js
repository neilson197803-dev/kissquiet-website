// Cloudflare Pages Function: /api/lookup
// Lets customers look up their order status & warranty/RMA records using Email + optional Order/Serial ID.

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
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

export async function onRequestPost({ request, env }) {
  try {
    const body = await request.json();
    const email = String(body.email || "").trim().toLowerCase();
    const code = String(body.code || "").trim().toLowerCase();

    if (!email || !email.includes("@")) {
      return json({ ok: false, error: "請輸入有效的電子郵件地址 / Please enter a valid email." }, 400);
    }

    const orders = [];
    const warranties = [];

    const db = env.kissquiet_erp_db || env.DB;
    if (db) {
      // 1. Query contact_submissions (warranty registrations, RMA, inquiries)
      try {
        const res = await db.prepare(
          `SELECT id, form_type, name, email, subject, payload_json, created_at
           FROM contact_submissions
           WHERE LOWER(email) = ?
           ORDER BY id DESC LIMIT 25`
        )
          .bind(email)
          .all();

        for (const row of res.results || []) {
          let payload = {};
          try { payload = JSON.parse(row.payload_json || "{}"); } catch (_) {}
          const serial = String(payload.serial || payload.sn || "").trim();
          const orderNo = String(payload.orderNo || payload.orderId || `KQ-${row.id}`).trim();
          if (code) {
            const hay = `${orderNo} ${serial} ${row.subject || ""} ${row.id}`.toLowerCase();
            if (!hay.includes(code)) continue;
          }
          warranties.push({
            id: row.id,
            ref: orderNo,
            type: row.form_type || "warranty",
            subject: row.subject || row.form_type || "Record",
            product: payload.product || row.subject || "",
            serial: serial || "—",
            status: row.form_type === "rma" ? "處理中 / Processing" : "已建檔 / Registered",
            createdAt: row.created_at,
          });
        }
      } catch (_) {}

      // 2. Query orders table (created by /api/orders/create)
      try {
        const oRes = await db.prepare(
          `SELECT id, order_no, customer_email, status, total_amount, items_json, created_at
           FROM orders
           WHERE LOWER(customer_email) = ?
           ORDER BY id DESC LIMIT 25`
        )
          .bind(email)
          .all();

        for (const row of oRes.results || []) {
          const orderNo = String(row.order_no || `KQ-${row.id}`).trim();
          if (code && !orderNo.toLowerCase().includes(code)) continue;
          orders.push({
            orderNo,
            status: row.status || "CONFIRMED",
            totalTwd: row.total_amount || 0,
            itemsJson: row.items_json || "[]",
            createdAt: row.created_at || "",
          });
        }
      } catch (_) {}
    }

    return json({ ok: true, orders, warranties });
  } catch (err) {
    return json({ ok: false, error: err?.message || "Lookup error" }, 500);
  }
}
