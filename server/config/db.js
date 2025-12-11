const mysql = require('mysql2/promise');
require('dotenv').config();

console.log('Initializing DB pool with:', {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  database: process.env.DB_NAME || 'mynotes_db'
});

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'mynotes_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  connectionTimeout: 5000,
  enableKeepAlive: true,
  keepAliveInitialDelayMs: 30000
});

pool.on('error', (err) => {
  console.error('Pool error:', err);
});

module.exports = pool;
