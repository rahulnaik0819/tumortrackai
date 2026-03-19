const mysql = require('mysql2/promise');
require('dotenv').config();

let dbConfig = {
  host: process.env.DB_HOST || '127.0.0.1',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

let pool = mysql.createPool(dbConfig);

const initDB = async () => {
  try {
    const dbName = process.env.DB_NAME || 'tumortrack';
    await pool.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\`;`);

    dbConfig.database = dbName;
    pool = mysql.createPool(dbConfig); // Re-assign pool attached to the DB

    const createScansTable = `
      CREATE TABLE IF NOT EXISTS scans (
        id VARCHAR(255) PRIMARY KEY,
        patient_id VARCHAR(255) NOT NULL,
        original_image VARCHAR(500) NOT NULL,
        segmented_image VARCHAR(500) NOT NULL,
        tumor_detected BOOLEAN NOT NULL,
        confidence DECIMAL(5,2) NOT NULL,
        size_percentage VARCHAR(50) NOT NULL,
        severity VARCHAR(50) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `;
    
    await pool.query(createScansTable);
    console.log('Database and Scans table configured.');
  } catch (error) {
    console.error('Database configuration failed:', error.message);
  }
};

const query = (...args) => pool.query(...args);

module.exports = { pool, query, initDB };
