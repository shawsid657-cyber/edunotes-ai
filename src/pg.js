import pg from 'pg';

// Payments live in Prisma Postgres. Load .env before the pool reads DATABASE_URL.
// `node --env-file=...` and real environment variables work too.
try {
  process.loadEnvFile();
} catch (error) {
  // No .env file in this environment.
}

if (!process.env.DATABASE_URL) {
  console.warn('DATABASE_URL is not set. Order routes will fail until it is.');
}

const state = globalThis;

// One shared pool per server process. Reuse it across node --watch reloads in dev.
export const pool =
  state.__eduNotesPool ||
  (state.__eduNotesPool = new pg.Pool({
    connectionString: process.env.DATABASE_URL,
    max: 5,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 10_000
  }));

pool.on('error', (error) => {
  console.error('Postgres pool error:', error.message);
});

export function query(text, params) {
  return pool.query(text, params);
}
