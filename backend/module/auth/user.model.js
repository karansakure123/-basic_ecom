const { pool } = require('../../config/db');

const userModel = {
  async findByEmail(email) {
    const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
    return rows[0];
  },

  async findById(id) {
    const [rows] = await pool.query('SELECT id, name, email, role, created_at FROM users WHERE id = ?', [id]);
    return rows[0];
  },

  async create(userData) {
    const { name, email, password, role = 'user' } = userData;
    const [result] = await pool.query(
      'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
      [name, email, password, role]
    );
    return { id: result.insertId, name, email, role };
  },

  async update(id, userData) {
    const { name, email } = userData;
    await pool.query('UPDATE users SET name = ?, email = ? WHERE id = ?', [name, email, id]);
    return this.findById(id);
  },

  async getAll() {
    const [rows] = await pool.query('SELECT id, name, email, role, created_at FROM users');
    return rows;
  }
};

module.exports = userModel;
