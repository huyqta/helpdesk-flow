import { Pool } from 'pg';

if (!process.env.DATABASE_URL) throw new Error('Thiếu DATABASE_URL');
const [ownerId] = process.argv.slice(2);
const pool = new Pool({ connectionString: process.env.DATABASE_URL, max: 2 });
try {
  // SQL cố định. pg truyền ownerId như dữ liệu và PostgreSQL ép sang uuid.
  const result = await pool.query(
    'SELECT id, title, status FROM tickets WHERE owner_id = $1 ORDER BY created_at DESC, id DESC',
    [ownerId],
  );
  console.log(JSON.stringify(result.rows));
} finally {
  await pool.end();
}
