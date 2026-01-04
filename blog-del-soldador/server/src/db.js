import dotenv from 'dotenv';
import pkg from 'pg';
dotenv.config();
const { Pool } = pkg;

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// verificación inicial
export async function testDB() {
  const res = await pool.query('SELECT NOW()');
  console.log('DB OK:', res.rows[0].now);
}
