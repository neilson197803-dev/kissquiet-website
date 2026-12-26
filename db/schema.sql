-- Kiss Quiet 凱斯克官方商城 & 雲端進銷存 (Cloudflare D1 Schema)

CREATE TABLE IF NOT EXISTS orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_no TEXT NOT NULL UNIQUE,
  status TEXT NOT NULL DEFAULT 'PENDING', -- PENDING, PENDING_PAYMENT, PAID, CONFIRMED_COD, SHIPPED, CANCELLED, FAILED
  payment_method TEXT NOT NULL,
  shipping_method TEXT NOT NULL,
  subtotal INTEGER NOT NULL,
  shipping_fee INTEGER NOT NULL,
  total_amount INTEGER NOT NULL,
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  shipping_address TEXT NOT NULL,
  invoice_type TEXT NOT NULL DEFAULT 'personal',
  tax_id TEXT DEFAULT '',
  carrier_code TEXT DEFAULT '',
  items_json TEXT NOT NULL,
  newebpay_trade_no TEXT DEFAULT '',
  paid_at TEXT DEFAULT '',
  note TEXT DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now', '+8 hours')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now', '+8 hours'))
);

CREATE TABLE IF NOT EXISTS order_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_no TEXT NOT NULL,
  product_id TEXT NOT NULL,
  product_name TEXT NOT NULL,
  variant_label TEXT NOT NULL,
  unit_price INTEGER NOT NULL,
  quantity INTEGER NOT NULL,
  line_total INTEGER NOT NULL,
  FOREIGN KEY (order_no) REFERENCES orders(order_no)
);

CREATE TABLE IF NOT EXISTS payment_logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_no TEXT NOT NULL,
  gateway TEXT NOT NULL,
  status TEXT NOT NULL,
  trade_no TEXT DEFAULT '',
  amount INTEGER DEFAULT 0,
  pay_type TEXT DEFAULT '',
  raw_message TEXT DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now', '+8 hours'))
);

CREATE INDEX IF NOT EXISTS idx_orders_order_no ON orders(order_no);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_order_items_order_no ON order_items(order_no);
