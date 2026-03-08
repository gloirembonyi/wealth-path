require('dotenv').config();
const { neon } = require('@neondatabase/serverless');

async function setup() {
  try {
    const sql = neon(process.env.EXPO_PUBLIC_DATABASE_URL);
    await sql`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `;
    console.log('Users table created successfully');
  } catch (error) {
    console.error('Error creating table:', error);
  }
}

setup();
