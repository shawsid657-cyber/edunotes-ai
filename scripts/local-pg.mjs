// Test helper: run a local Postgres on port 55432 for the payment flow check.
// Not used in production.
import EmbeddedPostgres from 'embedded-postgres';

const pg = new EmbeddedPostgres({
  databaseDir: '/tmp/edunotes-pg',
  user: 'edunotes',
  password: 'edunotes',
  port: 55432,
  persistent: false
});

await pg.initialise();
await pg.start();
await pg.createDatabase('edunotes');
console.log('local postgres ready on 55432');
process.on('SIGTERM', async () => {
  await pg.stop();
  process.exit(0);
});
setInterval(() => {}, 1 << 30);
