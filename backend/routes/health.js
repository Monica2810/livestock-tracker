const express = require('express');
const router = express.Router();
const pool = require('../db');

router.get('/all', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM health_records ORDER BY date DESC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get health records for one animal
router.get('/:animal_id', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM health_records WHERE animal_id = $1 ORDER BY date DESC',
      [req.params.animal_id]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update recovery status
router.patch('/:id', async (req, res) => {
  const { recovery_status } = req.body;
  try {
    const result = await pool.query(
      'UPDATE health_records SET recovery_status = $1 WHERE id = $2 RETURNING *',
      [recovery_status, req.params.id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add health record
router.post('/', async (req, res) => {
  const { animal_id, illness, symptoms, treatment, recovery_status, date, notes } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO health_records (animal_id, illness, symptoms, treatment, recovery_status, date, notes) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *',
      [animal_id, illness, symptoms, treatment, recovery_status, date, notes]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
module.exports = router;