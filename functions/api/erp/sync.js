// POST /api/erp/sync — Kiss Quiet Cloud ERP & POS Multi-User Auth, RBAC & D1 Sync
const te = new TextEncoder();

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });
}

async function sha256Hex(str) {
  const buf = await crypto.subtle.digest("SHA-256", te.encode(String(str || "")));
  return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, "0")).join("");
}

async function ensureTables(db) {
  await db.batch([
    db.prepare(`CREATE TABLE IF NOT EXISTS erp_users (
      username TEXT PRIMARY KEY,
      pass_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'staff',
      perms TEXT NOT NULL DEFAULT '["pos","shipping"]',
      updated_at TEXT DEFAULT CURRENT_TIMESTAMP
    )`),
    db.prepare(`CREATE TABLE IF NOT EXISTS erp_kv (
      k TEXT PRIMARY KEY,
      v TEXT NOT NULL,
      updated_by TEXT,
      updated_at TEXT DEFAULT CURRENT_TIMESTAMP
    )`),
  ]);
}

async function makeSessionToken(username, role, secret) {
  const payload = `${username}|${role}|${Math.floor(Date.now() / 86400000)}`;
  const sig = await sha256Hex(`${payload}|${secret}`);
  return btoa(`${payload}|${sig}`);
}

async function verifySessionToken(token, db, secret) {
  try {
    const raw = atob(String(token || ""));
    const parts = raw.split("|");
    if (parts.length !== 4) return null;
    const [username, role, day, sig] = parts;
    const curDay = Math.floor(Date.now() / 86400000);
    if (Math.abs(curDay - Number(day)) > 7) return null;
    const expected = await sha256Hex(`${username}|${role}|${day}|${secret}`);
    if (sig !== expected) return null;
    const user = await db.prepare("SELECT username, role, perms FROM erp_users WHERE username = ?").bind(username).first();
    return user || null;
  } catch {
    return null;
  }
}

export async function onRequestPost(context) {
  const { request, env } = context;
  const db = env.kissquiet_erp_db;
  if (!db) return json({ ok: false, error: "D1 database kissquiet_erp_db not bound" }, 500);

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: "Invalid JSON" }, 400);
  }

  await ensureTables(db);
  const secret = env.ADMIN_TOKEN || "kq_erp_default_secret_2026";
  const action = String(body.action || "");

  if (action === "login") {
    const username = String(body.username || "").trim().toUpperCase();
    const password = String(body.password || "");
    if (!username || !password) return json({ ok: false, error: "請輸入帳號與密碼" }, 400);

    const countRow = await db.prepare("SELECT COUNT(*) AS cnt FROM erp_users").first();
    if (!countRow || Number(countRow.cnt) === 0) {
      // First-time host initialization: create SUPER admin with user's chosen password
      const hash = await sha256Hex(`kq:${username}:${password}`);
      const allPerms = JSON.stringify(["admin", "pos", "shipping", "inventory", "epay", "report"]);
      await db.prepare("INSERT INTO erp_users (username, pass_hash, role, perms) VALUES (?, ?, 'admin', ?)")
        .bind(username, hash, allPerms)
        .run();
      const token = await makeSessionToken(username, "admin", secret);
      return json({
        ok: true,
        bootstrapped: true,
        user: { username, role: "admin", perms: JSON.parse(allPerms) },
        token,
      });
    }

    const row = await db.prepare("SELECT username, pass_hash, role, perms FROM erp_users WHERE username = ?").bind(username).first();
    if (!row) return json({ ok: false, error: "帳號或密碼錯誤" }, 401);
    const hash = await sha256Hex(`kq:${username}:${password}`);
    if (hash !== row.pass_hash) return json({ ok: false, error: "帳號或密碼錯誤" }, 401);

    const token = await makeSessionToken(row.username, row.role, secret);
    return json({
      ok: true,
      user: { username: row.username, role: row.role, perms: JSON.parse(row.perms || "[]") },
      token,
    });
  }

  // Authenticated actions
  const auth = (request.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "").trim();
  const me = await verifySessionToken(auth, db, secret);
  if (!me) return json({ ok: false, error: "登入逾時或無權限，請重新登入" }, 401);

  if (action === "pull") {
    const rows = await db.prepare("SELECT k, v, updated_at FROM erp_kv WHERE k IN ('ships', 'inv')").all();
    const out = {};
    (rows.results || []).forEach((r) => {
      try { out[r.k] = JSON.parse(r.v); } catch {}
    });
    return json({ ok: true, data: out });
  }

  if (action === "push") {
    const stmts = [];
    if (Array.isArray(body.ships)) {
      stmts.push(
        db.prepare("INSERT INTO erp_kv (k, v, updated_by, updated_at) VALUES ('ships', ?, ?, CURRENT_TIMESTAMP) ON CONFLICT(k) DO UPDATE SET v=excluded.v, updated_by=excluded.updated_by, updated_at=CURRENT_TIMESTAMP")
          .bind(JSON.stringify(body.ships), me.username)
      );
    }
    if (Array.isArray(body.inv)) {
      stmts.push(
        db.prepare("INSERT INTO erp_kv (k, v, updated_by, updated_at) VALUES ('inv', ?, ?, CURRENT_TIMESTAMP) ON CONFLICT(k) DO UPDATE SET v=excluded.v, updated_by=excluded.updated_by, updated_at=CURRENT_TIMESTAMP")
          .bind(JSON.stringify(body.inv), me.username)
      );
    }
    if (stmts.length) await db.batch(stmts);
    const usersRes = await db.prepare("SELECT username, role, perms, updated_at FROM erp_users ORDER BY role ASC, username ASC").all();
    return json({
      ok: true,
      users: (usersRes.results || []).map((u) => ({ username: u.username, role: u.role, perms: JSON.parse(u.perms || "[]"), updated_at: u.updated_at })),
    });
  }

  // Admin-only user management
  if (me.role !== "admin") return json({ ok: false, error: "僅主機管理員 (admin) 可修改帳號權限" }, 403);

  if (action === "list_users") {
    const res = await db.prepare("SELECT username, role, perms, updated_at FROM erp_users ORDER BY role ASC, username ASC").all();
    return json({
      ok: true,
      users: (res.results || []).map((u) => ({ username: u.username, role: u.role, perms: JSON.parse(u.perms || "[]"), updated_at: u.updated_at })),
    });
  }

  if (action === "save_user") {
    const target = String(body.username || "").trim().toUpperCase();
    const pass = String(body.password || "");
    const role = body.role === "admin" ? "admin" : "staff";
    const perms = Array.isArray(body.perms) ? body.perms : (role === "admin" ? ["admin", "pos", "shipping", "inventory", "epay", "report"] : ["pos", "shipping"]);
    if (!target || target.length > 30) return json({ ok: false, error: "請輸入有效帳號名稱" }, 400);

    const existing = await db.prepare("SELECT username FROM erp_users WHERE username = ?").bind(target).first();
    if (!existing && !pass) return json({ ok: false, error: "新增帳號必須設定密碼" }, 400);

    if (pass) {
      const hash = await sha256Hex(`kq:${target}:${pass}`);
      await db.prepare("INSERT INTO erp_users (username, pass_hash, role, perms, updated_at) VALUES (?, ?, ?, ?, CURRENT_TIMESTAMP) ON CONFLICT(username) DO UPDATE SET pass_hash=excluded.pass_hash, role=excluded.role, perms=excluded.perms, updated_at=CURRENT_TIMESTAMP")
        .bind(target, hash, role, JSON.stringify(perms))
        .run();
    } else {
      await db.prepare("UPDATE erp_users SET role = ?, perms = ?, updated_at = CURRENT_TIMESTAMP WHERE username = ?")
        .bind(role, JSON.stringify(perms), target)
        .run();
    }
    const usersRes = await db.prepare("SELECT username, role, perms, updated_at FROM erp_users ORDER BY role ASC, username ASC").all();
    return json({
      ok: true,
      users: (usersRes.results || []).map((u) => ({ username: u.username, role: u.role, perms: JSON.parse(u.perms || "[]"), updated_at: u.updated_at })),
    });
  }

  if (action === "delete_user") {
    const target = String(body.username || "").trim().toUpperCase();
    if (target === me.username) return json({ ok: false, error: "不可刪除目前登入的主機管理員帳號" }, 400);
    await db.prepare("DELETE FROM erp_users WHERE username = ?").bind(target).run();
    const usersRes = await db.prepare("SELECT username, role, perms, updated_at FROM erp_users ORDER BY role ASC, username ASC").all();
    return json({
      ok: true,
      users: (usersRes.results || []).map((u) => ({ username: u.username, role: u.role, perms: JSON.parse(u.perms || "[]"), updated_at: u.updated_at })),
    });
  }

  return json({ ok: false, error: "Unknown action" }, 400);
}
