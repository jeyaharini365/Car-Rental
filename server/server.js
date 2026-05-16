// server.js

const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MySQL Connection
const db = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'car_rental'
});

db.connect(err => {
  if (err) {
    console.error('❌ MySQL connection error:', err.message);
    process.exit(1);
  } else {
    console.log('✅ MySQL connected');
  }
});

// Get all cars
app.get('/api/cars', (req, res) => {
  const query = 'SELECT * FROM cars';
  db.query(query, (err, results) => {
    if (err) {
      console.error('❌ Error fetching cars:', err);
      res.status(500).json({ error: 'Internal server error' });
    } else {
      res.json(results);
    }
  });
});

// Create a booking
app.post('/api/bookings', (req, res) => {
  const { car_id, user_name, from_date, to_date, total_cost } = req.body;

  const query = `
    INSERT INTO bookings (car_id, user_name, from_date, to_date, total_cost)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(query, [car_id, user_name, from_date, to_date, total_cost], (err, result) => {
    if (err) {
      console.error('❌ Error inserting booking:', err);
      return res.status(500).json({ error: 'Failed to create booking' });
    }

    res.status(201).json({ message: '✅ Booking successful!', bookingId: result.insertId });
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚗 Server running on http://localhost:${PORT}`);
});
