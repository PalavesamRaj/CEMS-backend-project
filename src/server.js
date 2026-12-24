require('dotenv').config();

const app = require('./app');
const { initializeDatabase, pool } = require('./db');

const port = Number(process.env.PORT) || 3000;

async function start() {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is missing. Copy .env.example to .env and configure it.');
  }
  await initializeDatabase();
  app.listen(port, () => console.log(`API listening on http://localhost:${port}`));
}

start().catch(async (error) => {
  console.error('Server startup failed:', error.message);
  await pool.end();
  process.exit(1);
});
