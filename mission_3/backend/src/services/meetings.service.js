const { query } = require('../dal/db');

async function listMeetings({ groupId, roomId, date, page = 1, limit = 10 }) {
  const offset = (page - 1) * limit;
  const where = [];
  const params = { limit, offset };

  if (groupId) { where.push('m.group_id = :groupId'); params.groupId = Number(groupId); }
  if (roomId)  { where.push('m.room_id = :roomId'); params.roomId  = Number(roomId);  }
  if (date)    { where.push('DATE(m.start_at) = :date'); params.date = date; }

  const whereSql = where.length ? 'WHERE ' + where.join(' AND ') : '';

  const totalRow = await query(`SELECT COUNT(*) AS cnt FROM meetings m ${whereSql}`, params);
  const total = totalRow[0]?.cnt || 0;

  const rows = await query(`
    SELECT m.id, m.title, m.start_at, m.end_at, g.name AS group_name, r.name AS room_name
    FROM meetings m
    JOIN groups g ON g.id = m.group_id
    JOIN rooms r ON r.id = m.room_id
    ${whereSql}
    ORDER BY m.start_at DESC
    LIMIT :limit OFFSET :offset
  `, params);

  return { data: rows, meta: { total, page, limit, pages: Math.ceil(total / limit) } };
}

module.exports = { listMeetings };
