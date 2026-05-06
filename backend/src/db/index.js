const { Pool } = require('pg')

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  // При использовании Supabase или облачных БД включить SSL:
  // ssl: { rejectUnauthorized: false },
})

pool.on('error', (err) => {
  console.error('Unexpected DB pool error:', err)
  process.exit(1)
})

module.exports = { pool }
