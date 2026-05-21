import pg from 'pg';
const { Pool } = pg;

const pool = new Pool({
  host: process.env.DB_HOST || 'db.vgvldnlmmgszublfyiav.supabase.co',
  port: 5432,
  database: 'postgres',
  user: 'postgres',
  password: process.env.DB_PASSWORD || 'Wjo5H8RRfv7UjJkc',
  ssl: { rejectUnauthorized: false },
  max: 3
});

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  try {
    if (req.method === 'POST') {
      const { name, email, mobile, enrolled_course_id } = req.body;
      
      if (!name || !email || !enrolled_course_id) {
        return res.status(400).json({ error: 'Name, email, and course are required' });
      }

      const result = await pool.query(
        'INSERT INTO students (name, email, mobile, enrolled_course_id) VALUES ($1, $2, $3, $4) RETURNING *;',
        [name, email, mobile, enrolled_course_id]
      );
      return res.status(201).json(result.rows[0]);
    }

    // GET - fetch all students with course name
    const result = await pool.query(`
      SELECT s.*, c.name as course_name 
      FROM students s 
      JOIN courses c ON s.enrolled_course_id = c.id 
      ORDER BY s.id;
    `);
    res.status(200).json(result.rows);
  } catch (err) {
    console.error('DB Error:', err.message);
    if (err.code === '23505') {
      return res.status(409).json({ error: 'Email already registered' });
    }
    res.status(500).json({ error: 'Database error' });
  }
}
