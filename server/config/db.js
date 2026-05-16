// server/config/db.js

const mysql = require('mysql2');
const dotenv = require('dotenv');

dotenv.config();

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASS || 'naveen0130',
  database: process.env.DB_NAME || 'car_rental_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

const connectDB = () => {
  pool.getConnection((err, connection) => {
    if (err) {
      console.error('❌ MySQL connection error:', err.message);
      process.exit(1);
    }
    console.log('✅ MySQL connected');
    connection.release();
  });
};

module.exports = connectDB;
module.exports.pool = pool; // Export for queries
