const express = require("express");
const Database = require("better-sqlite3");
const cors = require("cors");
const path = require("path");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(express.json({ limit: "10mb" }));

// Ensure data directory exists
const DATA_DIR = path.join(__dirname, "data");
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

// Connect to SQLite database
const db = new Database(path.join(DATA_DIR, "saree_store.db"));

// Enable WAL mode for better performance
db.pragma("journal_mode = WAL");

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT DEFAULT '',
    stock INTEGER DEFAULT 0,
    price INTEGER DEFAULT 0,
    image TEXT DEFAULT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS receipts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    customer TEXT NOT NULL,
    phone TEXT DEFAULT '',
    total INTEGER DEFAULT 0,
    date TEXT NOT NULL,
    time TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS receipt_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    receipt_id INTEGER NOT NULL,
    category_id INTEGER NOT NULL,
    cat_name TEXT NOT NULL,
    qty INTEGER NOT NULL,
    price INTEGER NOT NULL,
    subtotal INTEGER NOT NULL,
    FOREIGN KEY (receipt_id) REFERENCES receipts(id) ON DELETE CASCADE
  );
`);

// Seed default categories if empty
const count = db.prepare("SELECT COUNT(*) as c FROM categories").get();
if (count.c === 0) {
  const insert = db.prepare("INSERT INTO categories (name, description, stock, price) VALUES (?, ?, ?, ?)");
  insert.run("Banarasi Silk", "Rich silk sarees from Varanasi with intricate zari work", 12, 4500);
  insert.run("Kanjeevaram", "Traditional South Indian temple silk with bold borders", 8, 7200);
  insert.run("Chiffon", "Lightweight party wear with delicate embroidery", 20, 1800);
  insert.run("Cotton", "Breathable daily wear in vibrant block prints", 35, 900);
}

// ─── CATEGORY ROUTES ───────────────────────────────────────────────

// GET all categories
app.get("/api/categories", (req, res) => {
  const rows = db.prepare("SELECT * FROM categories ORDER BY created_at ASC").all();
  res.json(rows);
});

// POST add category
app.post("/api/categories", (req, res) => {
  const { name, description, stock, price, image } = req.body;
  if (!name) return res.status(400).json({ error: "Name is required" });
  const result = db.prepare(
    "INSERT INTO categories (name, description, stock, price, image) VALUES (?, ?, ?, ?, ?)"
  ).run(name, description || "", parseInt(stock) || 0, parseInt(price) || 0, image || null);
  const row = db.prepare("SELECT * FROM categories WHERE id = ?").get(result.lastInsertRowid);
  res.json(row);
});

// PUT update category
app.put("/api/categories/:id", (req, res) => {
  const { name, description, price, image } = req.body;
  db.prepare(
    "UPDATE categories SET name=?, description=?, price=?, image=? WHERE id=?"
  ).run(name, description || "", parseInt(price) || 0, image, parseInt(req.params.id));
  const row = db.prepare("SELECT * FROM categories WHERE id=?").get(parseInt(req.params.id));
  res.json(row);
});

// PATCH add stock
app.patch("/api/categories/:id/add-stock", (req, res) => {
  const { qty } = req.body;
  db.prepare("UPDATE categories SET stock = stock + ? WHERE id = ?")
    .run(parseInt(qty) || 0, parseInt(req.params.id));
  const row = db.prepare("SELECT * FROM categories WHERE id=?").get(parseInt(req.params.id));
  res.json(row);
});

// PATCH reduce stock
app.patch("/api/categories/:id/reduce-stock", (req, res) => {
  const { qty } = req.body;
  const cat = db.prepare("SELECT * FROM categories WHERE id=?").get(parseInt(req.params.id));
  if (!cat) return res.status(404).json({ error: "Not found" });
  const n = parseInt(qty) || 0;
  if (n > cat.stock) return res.status(400).json({ error: `Only ${cat.stock} in stock` });
  db.prepare("UPDATE categories SET stock = MAX(0, stock - ?) WHERE id = ?")
    .run(n, parseInt(req.params.id));
  const row = db.prepare("SELECT * FROM categories WHERE id=?").get(parseInt(req.params.id));
  res.json(row);
});

// DELETE category
app.delete("/api/categories/:id", (req, res) => {
  db.prepare("DELETE FROM categories WHERE id=?").run(parseInt(req.params.id));
  res.json({ success: true });
});

// ─── RECEIPT ROUTES ─────────────────────────────────────────────────

// GET all receipts with items
app.get("/api/receipts", (req, res) => {
  const receipts = db.prepare("SELECT * FROM receipts ORDER BY created_at DESC").all();
  const getItems = db.prepare("SELECT * FROM receipt_items WHERE receipt_id=?");
  const result = receipts.map(r => ({ ...r, items: getItems.all(r.id) }));
  res.json(result);
});

// POST create receipt
app.post("/api/receipts", (req, res) => {
  const { customer, phone, items } = req.body;
  if (!customer || !items?.length) return res.status(400).json({ error: "Customer and items required" });

  const now = new Date();
  const date = now.toLocaleDateString("en-IN");
  const time = now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
  const total = items.reduce((s, i) => s + i.subtotal, 0);

  const insertReceipt = db.prepare(
    "INSERT INTO receipts (customer, phone, total, date, time) VALUES (?, ?, ?, ?, ?)"
  );
  const insertItem = db.prepare(
    "INSERT INTO receipt_items (receipt_id, category_id, cat_name, qty, price, subtotal) VALUES (?, ?, ?, ?, ?, ?)"
  );
  const deductStock = db.prepare(
    "UPDATE categories SET stock = MAX(0, stock - ?) WHERE id = ?"
  );

  // Run as a transaction
  const run = db.transaction(() => {
    const receipt = insertReceipt.run(customer, phone || "", total, date, time);
    const rid = receipt.lastInsertRowid;
    for (const item of items) {
      insertItem.run(rid, item.catId, item.catName, item.qty, item.price, item.subtotal);
      deductStock.run(item.qty, item.catId);
    }
    return rid;
  });

  const rid = run();
  const row = db.prepare("SELECT * FROM receipts WHERE id=?").get(rid);
  const rowItems = db.prepare("SELECT * FROM receipt_items WHERE receipt_id=?").all(rid);
  res.json({ ...row, items: rowItems });
});

// DELETE receipt
app.delete("/api/receipts/:id", (req, res) => {
  db.prepare("DELETE FROM receipts WHERE id=?").run(parseInt(req.params.id));
  res.json({ success: true });
});

// ─── START SERVER ────────────────────────────────────────────────────
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`✅ Sri Ganda Sarees API running on port ${PORT}`));
