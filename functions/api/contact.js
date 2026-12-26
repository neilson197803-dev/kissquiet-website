// Cloudflare Pages Function: /api/contact
// Stores Contact / Warranty Registration / RMA submissions in D1 (if bound)
// and forwards email notifications to all 3 Kiss Quiet / Maxux addresses via Resend when RESEND_API_KEY is set.

const GENERAL_RECIPIENTS = [
  "sales@kissquiet.com.tw",
  "molly@maxux-tech.com",
  "yvonne@maxux-tech.com",
];

const OEM_DISTRIBUTOR_RECIPIENTS = [
  "neilson@kissquiet.com.tw",
  "sales@kissquiet.com.tw",
  "neilson@maxux-tech.com",
];

function resolveRecipients(formType, subject, detail) {
  const hay = `${formType} ${subject} ${detail}`.toLowerCase();
  if (
    formType === "oem-inquiry" ||
    formType === "distributor" ||
    /oem|odm|經銷|代理|distributor|reseller|partner/.test(hay)
  ) {
    return OEM_DISTRIBUTOR_RECIPIENTS;
  }
  return GENERAL_RECIPIENTS;
}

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
    const formType = String(body.type || body.formType || "contact").trim();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    const subject = String(body.subject || body.issueType || body.product || formType).trim();
    const message = String(body.message || body.details || "").trim();
    const submittedAt = new Date().toISOString();

    if (!email && !name && !message) {
      return json({ ok: false, error: "請填寫聯絡資訊與內容" }, 400);
    }

    const recipients = resolveRecipients(formType, subject, `${message} ${body.detail || ""}`);

    // 1. Persist to Cloudflare D1 if DB binding is available
    let dbSaved = false;
    const db = env.kissquiet_erp_db || env.DB;
    if (db) {
      try {
        await db.prepare(
          `CREATE TABLE IF NOT EXISTS contact_submissions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            form_type TEXT,
            name TEXT,
            email TEXT,
            phone TEXT,
            subject TEXT,
            payload_json TEXT,
            created_at TEXT
          )`
        ).run();
        await db.prepare(
          `INSERT INTO contact_submissions (form_type, name, email, phone, subject, payload_json, created_at)
           VALUES (?, ?, ?, ?, ?, ?, ?)`
        )
          .bind(formType, name, email, phone, subject, JSON.stringify(body), submittedAt)
          .run();
        dbSaved = true;
      } catch (e) {
        console.error("D1 contact save error:", e);
      }
    }

    // 2. Send email notification to all 3 addresses via Resend if configured
    let emailSent = false;
    let emailError = null;
    if (env.RESEND_API_KEY) {
      const fromAddr = env.MAIL_FROM || "Kiss Quiet 官網通知 <noreply@kissquiet.com.tw>";
      const lines = Object.entries(body)
        .filter(([k, v]) => v !== undefined && v !== null && String(v).trim() !== "")
        .map(([k, v]) => `${k}: ${typeof v === "object" ? JSON.stringify(v) : v}`)
        .join("\n");

      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromAddr,
          to: recipients,
          reply_to: email || undefined,
          subject: `[Kiss Quiet ${formType.toUpperCase()}] ${subject || name || "新表單通知"}`,
          text: `Kiss Quiet 官網收到一筆新表單（${submittedAt}）：\n\n${lines}\n`,
        }),
      });
      if (resendRes.ok) {
        emailSent = true;
      } else {
        emailError = await resendRes.text();
        console.error("Resend error:", emailError);
      }
    }

    // 3. Send LINE Messaging API push notification if configured
    let lineSent = false;
    if (env.LINE_CHANNEL_ACCESS_TOKEN && env.LINE_ADMIN_TO) {
      const targets = String(env.LINE_ADMIN_TO)
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      const previewMsg = message.length > 220 ? `${message.slice(0, 220)}...` : message;
      const lineText = [
        `📩 Kiss Quiet 官網新表單通知`,
        `類型：${formType}`,
        `主旨：${subject || "-"}`,
        `姓名：${name || "-"}`,
        `電話：${phone || "-"}`,
        `信箱：${email || "-"}`,
        previewMsg ? `內容：${previewMsg}` : "",
      ]
        .filter(Boolean)
        .join("\n");

      const pushes = await Promise.allSettled(
        targets.map((to) =>
          fetch("https://api.line.me/v2/bot/message/push", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${env.LINE_CHANNEL_ACCESS_TOKEN}`,
            },
            body: JSON.stringify({ to, messages: [{ type: "text", text: lineText }] }),
          })
        )
      );
      lineSent = pushes.some((r) => r.status === "fulfilled" && r.value.ok);
    }

    return json({
      ok: true,
      recipients,
      dbSaved,
      emailSent,
      lineSent,
      note: emailSent
        ? "已送出並寄發通知信至三位收件人"
        : "已記錄於系統（若需即時自動寄信，請於 Cloudflare Pages 設定 RESEND_API_KEY）",
    });
  } catch (err) {
    return json({ ok: false, error: err?.message || "Server error" }, 500);
  }
}
