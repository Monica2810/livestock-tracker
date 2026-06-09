const express = require('express');
const router = express.Router();
const pool = require('../db');

// Get due soon (within 30 days)
router.get('/due/soon', async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT v.*, a.name as animal_name, a.tag_number 
       FROM vaccinations v 
       JOIN animals a ON v.animal_id = a.id
       WHERE v.next_due_date BETWEEN NOW() AND NOW() + INTERVAL '30 days'
       ORDER BY v.next_due_date ASC`
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get vaccinations for one animal
router.get('/:animal_id', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM vaccinations WHERE animal_id = $1 ORDER BY date_given DESC',
      [req.params.animal_id]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
router.get('/all', async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT v.*, a.name as animal_name FROM vaccinations v JOIN animals a ON v.animal_id = a.id ORDER BY v.date_given DESC`
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add vaccination
router.post('/', async (req, res) => {
  const { animal_id, vaccine_name, date_given, next_due_date, administered_by, notes } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO vaccinations (animal_id, vaccine_name, date_given, next_due_date, administered_by, notes) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [animal_id, vaccine_name, date_given, next_due_date, administered_by, notes]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
module.exports = router;
