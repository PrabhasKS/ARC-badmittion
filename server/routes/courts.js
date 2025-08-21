const express = require('express');
const router = express.Router();
const db = require('../db');

// Get all courts availability
router.get('/availability', async (req, res) => {
  const { date, time } = req.query;
  try {
    let query = `
      SELECT c.court_id, c.court_number, b.start_time, b.end_time
      FROM courts c
      LEFT JOIN bookings b ON c.court_id = b.court_id AND DATE(b.start_time) = DATE(?)
    `;
    const params = [date];

    if (time) {
      query += ` AND TIME(?) >= TIME(b.start_time) AND TIME(?) < TIME(b.end_time)`
      params.push(time, time);
    }

    const [courts] = await db.promise().query(query, params);
    res.json(courts);
  } catch (error) {
    console.error('Error fetching courts availability:', error);
    res.status(500).json({ error: 'Error fetching courts availability' });
  }
});

module.exports = router;
