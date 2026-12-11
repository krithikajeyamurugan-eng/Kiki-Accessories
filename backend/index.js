const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Fetch all items ordered by newest first
app.get('/api/items', (req, res) => {
  try {
    const items = db
      .prepare('SELECT * FROM items ORDER BY created_at DESC, id DESC')
      .all();
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch items' });
  }
});

// Create a new item
app.post('/api/items', (req, res) => {
  const { title, category, price, color } = req.body || {};

  if (!title || typeof title !== 'string' || !title.trim()) {
    return res.status(400).json({ error: 'title is required and must be a non-empty string' });
  }

  const parsedPrice = price !== undefined ? Number(price) : 0;
  if (Number.isNaN(parsedPrice) || parsedPrice < 0) {
    return res.status(400).json({ error: 'price must be a non-negative number' });
  }

  try {
    const info = db
      .prepare('INSERT INTO items (title, category, price, color) VALUES (?, ?, ?, ?)')
      .run(
        title.trim(),
        typeof category === 'string' && category.trim() ? category.trim() : 'Accessories',
        parsedPrice,
        typeof color === 'string' && color.trim() ? color.trim() : 'Multi'
      );

    const created = db.prepare('SELECT * FROM items WHERE id = ?').get(info.lastInsertRowid);
    res.status(201).json(created);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create item' });
  }
});

// Delete an item by ID
app.delete('/api/items/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'Invalid item id' });
  }

  try {
    const info = db.prepare('DELETE FROM items WHERE id = ?').run(id);
    if (info.changes === 0) {
      return res.status(404).json({ error: 'Item not found' });
    }
    res.json({ deleted: true, id });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete item' });
  }
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
