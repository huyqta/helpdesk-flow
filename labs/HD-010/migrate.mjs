import { readFile } from 'node:fs/promises';
import { Client } from 'pg';

if (!process.env.DATABASE_URL) throw new Error('Thiếu DATABASE_URL');
const url = new URL(process.env.DATABASE_URL);
const client = new Client(process.env.PGHOST ? {
  // Tách thông tin kết nối để cấu hình socket không bị connectionString ghi đè.
  host: process.env.PGHOST,
  user: decodeURIComponent(url.username),
  password: decodeURIComponent(url.password),
  database: decodeURIComponent(url.pathname.slice(1)),
} : { connectionString: url.toString() });
const migrations = [
  ['001-init', new URL('../migrations/001-init.sql', import.meta.url)],
];
await client.connect();
try {
  await client.query('BEGIN');
  // Khóa giao dịch ngăn hai tiến trình migration thay schema cùng lúc.
  await client.query('SELECT pg_advisory_xact_lock(72141)');
  await client.query('CREATE TABLE IF NOT EXISTS schema_migrations (id text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())');
  for (const [id, file] of migrations) {
    const existing = await client.query('SELECT id FROM schema_migrations WHERE id = $1', [id]);
    if (existing.rowCount) {
      console.log('Đã áp dụng ' + id);
      continue;
    }
    await client.query(await readFile(file, 'utf8'));
    await client.query('INSERT INTO schema_migrations(id) VALUES ($1)', [id]);
    console.log('Đã chạy ' + id);
  }
  await client.query('COMMIT');
} catch (error) {
  await client.query('ROLLBACK').catch(() => {});
  throw error;
} finally {
  await client.end();
}
