// GET /api/orders/list — Protected Admin/ERP Orders Feed (Cloudflare D1)
export async function onRequestGet(context) {
  const { request, env } = context;
  const authHeader = request.headers.get("Authorization") || "";
  const token = authHeader.replace(/^Bearer\s+/i, "").trim();

  if (!env.ADMIN_TOKEN || token !== env.ADMIN_TOKEN) {
    return new Response(JSON.stringify({ ok: false, error: "Unauthorized" }), {
      status: 401,
      headers: { "Content-Type": "application/json; charset=utf-8" },
    });
  }

  const db = env.kissquiet_erp_db;
  const url = new URL(request.url);
  const limit = Math.min(100, Math.max(1, Number(url.searchParams.get("limit") || 30)));
  const { results } = await db
    .prepare("SELECT * FROM orders ORDER BY id DESC LIMIT ?")
    .bind(limit)
    .all();

  return new Response(JSON.stringify({ ok: true, count: results.length, orders: results }), {
    status: 200,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });
}
