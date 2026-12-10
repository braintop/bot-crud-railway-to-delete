import pg from 'pg'

export const db = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
})

await db.query(
  'ALTER TABLE tasks ADD COLUMN IF NOT EXISTS user_id BIGINT'
)
 
