const express = require('express');
const router = express.Router();
const db = require('../db');

// Create new booking
router.post('/', async (req, res) => {
  const {
    customer_name,
    phone_number,
    email,
    court_id,
    start_time,
    end_time,
    payment_mode,
    amount
  } = req.body;

  try {
    // Check if court is available for the requested time
    const [existingBookings] = await db.promise().query(
      `SELECT * FROM bookings 
       WHERE court_id = ? 
       AND ((start_time BETWEEN ? AND ?) 
       OR (end_time BETWEEN ? AND ?))`,
      [court_id, start_time, end_time, start_time, end_time]
    );

    if (existingBookings.length > 0) {
      return res.status(400).json({ error: 'Court is already booked for this time slot' });
    }

    // Create booking
    const [result] = await db.promise().query(
      `INSERT INTO bookings 
       (customer_name, phone_number, email, court_id, start_time, end_time, payment_mode, amount) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [customer_name, phone_number, email, court_id, start_time, end_time, payment_mode, amount]
    );

    res.status(201).json({ 
      message: 'Booking created successfully',
      booking_id: result.insertId 
    });
  } catch (error) {
    res.status(500).json({ error: 'Error creating booking' });
  }
});

// Get booking history
router.get('/history', async (req, res) => {
  try {
    const [bookings] = await db.promise().query(
      `SELECT b.*, c.court_number 
       FROM bookings b 
       JOIN courts c ON b.court_id = c.court_id 
       ORDER BY b.booking_date DESC`
    );
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching booking history' });
  }
});

module.exports = router;
