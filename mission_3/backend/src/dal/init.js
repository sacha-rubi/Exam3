const fs = require('fs');
const path = require('path');
const { getPool } = require('./db');
require('dotenv').config();

(async () => {
  const pool = getPool();
  const runFile = async (p) => {
    const sql = fs.readFileSync(path.join(__dirname, p), 'utf8');
    const statements = sql.split(/;\s*\n/).map(s => s.trim()).filter(Boolean);
    for (const stmt of statements) {
      await pool.query(stmt);
    }
  };

  try {
    await runFile('init.sql');
    await runFile('seed.sql');
    console.log('✅ Database initialized and seeded');
    process.exit(0);
  } catch (e) {
    console.error('❌ Init error:', e);
    process.exit(1);
  }
})();
