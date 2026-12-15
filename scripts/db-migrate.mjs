// Apply the SQL files in db/migrations in name order.
// Run with: node --env-file=.env scripts/db-migrate.mjs
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import pg from 'pg';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dir = path.join(root, 'db', 'migrations');

if (!process.env.DATABASE_URL) {
  console.error('DATABASE_URL is not set. Add it to .env or pass --env-file=<env file>.');
  process.exit(1);
}

const files = (await readdir(dir)).filter((name) => name.endsWith('.sql')).sort();
const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL, max: 1 });

try {
  for (const file of files) {
    const sql = await readFile(path.join(dir, file), 'utf8');
    await pool.query(sql);
    console.log('applied ' + file);
  }
} catch (error) {
  console.error('migration failed: ' + error.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}
