const { query } = require('../dal/db');

async function listRooms(search) {
  if (search) {
    return query('SELECT id, name FROM rooms WHERE name LIKE :q ORDER BY name', { q: `%${search}%` });
  }
  return query('SELECT id, name FROM rooms ORDER BY name');
}

async function createRoom(name) {
  await query('INSERT INTO rooms (name) VALUES (:name)', { name });
  const rows = await query('SELECT id, name FROM rooms WHERE name = :name', { name });
  return rows[0];
}

module.exports = { listRooms, createRoom };
