const express = require('express');
const router = express.Router();
const pool = require('../db');

// Get all animals
router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM animals ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get single animal
router.get('/:id', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM animals WHERE id = $1', [req.params.id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'Animal not found' });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add animal
// Add animal
router.post('/', async (req, res) => {
  const { name, tag_number, type, birth_date, notes } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO animals (name, tag_number, type, birth_date, notes) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [name, tag_number, type, birth_date, notes]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('DB ERROR:', err); // add this line
    res.status(500).json({ error: err.message });
  }
});
// Delete animal
router.delete('/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM animals WHERE id = $1', [req.params.id]);
    res.json({ message: 'Animal deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;