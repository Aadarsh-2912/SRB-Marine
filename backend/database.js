const { Pool } = require('pg');
require('dotenv').config();

// Create a connection pool
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
});

// Initialize database tables
const initializeDatabase = async () => {
  try {
    // Create students table
    const createStudentsTable = `
      CREATE TABLE IF NOT EXISTS students (
        id SERIAL PRIMARY KEY,
        student_id VARCHAR(20) UNIQUE NOT NULL,
        name VARCHAR(255) NOT NULL,
        date_of_birth DATE NOT NULL,
        phone_number VARCHAR(20) NOT NULL,
        country_code VARCHAR(5) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `;

    // Create index for faster lookups
    const createIndex = `
      CREATE INDEX IF NOT EXISTS idx_student_id ON students(student_id);
      CREATE INDEX IF NOT EXISTS idx_phone_number ON students(phone_number);
    `;

    await pool.query(createStudentsTable);
    await pool.query(createIndex);
    
    console.log('Database tables initialized successfully');
  } catch (error) {
    console.error('Error initializing database:', error);
    throw error;
  }
};

// Generate unique student ID
const generateStudentId = async () => {
  const currentYear = new Date().getFullYear();
  
  try {
    // Get the count of students for this year
    const result = await pool.query(
      'SELECT COUNT(*) as count FROM students WHERE student_id LIKE $1',
      [`${currentYear}%`]
    );
    
    const count = parseInt(result.rows[0].count) + 1;
    const studentId = `${currentYear}${count.toString().padStart(4, '0')}`;
    
    return studentId;
  } catch (error) {
    console.error('Error generating student ID:', error);
    throw error;
  }
};

// Test database connection
const testConnection = async () => {
  try {
    const result = await pool.query('SELECT NOW()');
    console.log('Database connected successfully:', result.rows[0]);
    return true;
  } catch (error) {
    console.error('Database connection failed:', error);
    return false;
  }
};

module.exports = {
  pool,
  initializeDatabase,
  generateStudentId,
  testConnection
}; 