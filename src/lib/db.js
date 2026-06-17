// src/lib/db.js
import mysql from 'mysql2/promise';

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'product_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

export const db = {
  query: async (sql, params) => {
    try {
      console.log('📊 Query:', sql);
      const [rows] = await pool.query(sql, params);
      return [rows];
    } catch (error) {
      console.error('❌ Query error:', error);
      throw error;
    }
  }
};

export default db;