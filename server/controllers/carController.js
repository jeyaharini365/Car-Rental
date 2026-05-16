// server/controllers/carController.js

const { pool } = require('../config/db');

const getAllCars = (req, res) => {
  pool.query('SELECT * FROM cars', (err, results) => {
    if (err) {
      console.error('❌ Error fetching cars:', err.message);
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(results);
  });
};

module.exports = { getAllCars };
