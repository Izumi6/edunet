// ============================================
// eDuCAT - Supabase PostgreSQL Setup Script
// ============================================
// Run this ONCE to create tables and insert demo data:
//   npm install
//   node setup_supabase.mjs
// ============================================

import pg from 'pg';
const { Client } = pg;

const client = new Client({
  host: 'db.vgvldnlmmgszublfyiav.supabase.co',
  port: 5432,
  database: 'postgres',
  user: 'postgres',
  password: 'Wjo5H8RRfv7UjJkc',
  ssl: { rejectUnauthorized: false }
});

async function setup() {
  try {
    await client.connect();
    console.log('✅ Connected to Supabase PostgreSQL!');

    // Drop dependent tables first
    await client.query(`DROP TABLE IF EXISTS students CASCADE;`);
    await client.query(`DROP TABLE IF EXISTS courses CASCADE;`);
    console.log('🗑️  Old tables dropped!');

    // Create courses table
    await client.query(`
      CREATE TABLE courses (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        description TEXT,
        image_url TEXT,
        price NUMERIC NOT NULL,
        original_price NUMERIC,
        batch TEXT,
        category TEXT,
        created_at TIMESTAMPTZ DEFAULT NOW()
      );
    `);
    console.log('📚 Courses table created!');

    // Create students table
    await client.query(`
      CREATE TABLE students (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        mobile TEXT,
        enrolled_course_id INTEGER REFERENCES courses(id),
        enrolled_at TIMESTAMPTZ DEFAULT NOW()
      );
    `);
    console.log('👨‍🎓 Students table created!');

    // Insert demo courses
    await client.query(`
      INSERT INTO courses (name, description, image_url, price, original_price, batch, category) VALUES
      ('First Year Launchers 2025', 'Complete first year engineering course covering all subjects', 'engfe.jpg', 15000, 30000, '2025', 'Bundle'),
      ('Engineering Mechanics', 'Comprehensive engineering mechanics course for first year', 'engem.jpg', 2500, 5000, '2024', 'Mechanics'),
      ('Basic Electronics Engineering', 'Learn fundamentals of electronics engineering', 'engbxe.jpg', 2500, 5000, '2024', 'Electronics'),
      ('Engineering Physics', 'In-depth engineering physics lectures and notes', 'engphy.jpg', 2500, 5000, '2024', 'Physics'),
      ('Engineering Mathematics I', 'Mathematics Part-I for first year engineering', 'engmaths1.jpg', 2500, 5000, '2024', 'Mathematics'),
      ('System in Mechanical Engineering', 'SME course for first year students', 'engsme.jpg', 2500, 5000, '2024', 'Mechanical'),
      ('Engineering Chemistry', 'Chemistry course for engineering students', 'engchem.jpg', 2500, 5000, '2024', 'Chemistry');
    `);
    console.log('📚 Demo courses inserted!');

    // Insert demo students
    await client.query(`
      INSERT INTO students (name, email, mobile, enrolled_course_id) VALUES
      ('Gandharva Patil', 'gandharva@educat.com', '9876543210', 1),
      ('Sohan Sharma', 'sohan@educat.com', '9876543211', 2);
    `);
    console.log('👨‍🎓 Demo students inserted!');

    // Enable RLS and create policies
    await client.query(`ALTER TABLE courses ENABLE ROW LEVEL SECURITY;`);
    await client.query(`ALTER TABLE students ENABLE ROW LEVEL SECURITY;`);
    
    await client.query(`CREATE POLICY "Allow public read courses" ON courses FOR SELECT USING (true);`);
    await client.query(`CREATE POLICY "Allow public read students" ON students FOR SELECT USING (true);`);
    await client.query(`CREATE POLICY "Allow public insert students" ON students FOR INSERT WITH CHECK (true);`);
    console.log('🔒 RLS policies created!');

    // Grant access to anon role
    await client.query(`GRANT USAGE ON SCHEMA public TO anon;`);
    await client.query(`GRANT SELECT ON courses TO anon;`);
    await client.query(`GRANT SELECT, INSERT ON students TO anon;`);
    await client.query(`GRANT USAGE ON ALL SEQUENCES IN SCHEMA public TO anon;`);
    console.log('🔑 Permissions granted!');

    // Verify data
    const courses = await client.query('SELECT * FROM courses ORDER BY id;');
    console.log('\n--- Courses ---');
    courses.rows.forEach(c => console.log(`  ${c.id}: ${c.name} - ₹${c.price} (was ₹${c.original_price})`));

    const students = await client.query(`
      SELECT s.*, c.name as course_name 
      FROM students s JOIN courses c ON s.enrolled_course_id = c.id 
      ORDER BY s.id;
    `);
    console.log('\n--- Students ---');
    students.rows.forEach(s => console.log(`  ${s.id}: ${s.name} - ${s.email} - Enrolled in: ${s.course_name}`));

    console.log('\n✅ Setup complete! Database is ready.');

  } catch (err) {
    console.error('❌ Error:', err.message);
  } finally {
    await client.end();
  }
}

setup();
