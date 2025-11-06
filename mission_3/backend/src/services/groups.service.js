const { query } = require('../dal/db');

async function listGroups(search) {
  if (search) {
    return query('SELECT id, name FROM `groups` WHERE name LIKE :q ORDER BY name', { q: `%${search}%` });
  }
  return query('SELECT id, name FROM `groups` ORDER BY name');
}

async function createGroup(name) {
  await query('INSERT INTO `groups` (name) VALUES (:name)', { name });
  const rows = await query('SELECT id, name FROM `groups` WHERE name = :name', { name });
  return rows[0];
}

module.exports = { listGroups, createGroup };

