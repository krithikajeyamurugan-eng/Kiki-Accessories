const path = require('path');
const Database = require('better-sqlite3');

const dbPath = path.join(__dirname, 'database.sqlite');
const db = new Database(dbPath);

// Enable WAL mode for better concurrency
db.pragma('journal_mode = WAL');

// Create items table tailored to Kiki accessories store
db.exec(`
  CREATE TABLE IF NOT EXISTS items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    category TEXT DEFAULT 'Accessories',
    price REAL DEFAULT 0,
    color TEXT DEFAULT 'Multi',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

// Seed 2 sample rows if the table is empty
const countRow = db.prepare('SELECT COUNT(*) AS count FROM items').get();
if (countRow.count === 0) {
  const insert = db.prepare(
    'INSERT INTO items (title, category, price, color) VALUES (?, ?, ?, ?)'
  );
  insert.run('Pastel Cloud Claw Clip', 'Hair', 14.0, 'Pink');
  insert.run('Sunny Daisy Tote Bag', 'Bags', 28.0, 'Yellow');
}

module.exports = db;
