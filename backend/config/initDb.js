const { pool } = require('./db');

const initDatabase = async () => {
  try {
    // Create database if not exists
    await pool.query(`CREATE DATABASE IF NOT EXISTS appdb2`);
    await pool.query(`USE appdb2`);

    // Create users table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        role VARCHAR(50) DEFAULT 'user',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);

    console.log('Users table created successfully!');
  } catch (error) {
    console.error('Error initializing database:', error.message);
  }
};

module.exports = initDatabase;
