import React, { useEffect, useMemo, useState } from 'react';

const BASE = 'http://localhost:4000/api';

async function getGroups(search = '') {
  const q = new URLSearchParams(search ? { search } : {});
  const res = await fetch(`${BASE}/groups?${q}`);
  return res.json();
}

async function getRooms(search = '') {
  const q = new URLSearchParams(search ? { search } : {});
  const res = await fetch(`${BASE}/rooms?${q}`);
  return res.json();
}

async function getMeetings(filters = {}) {
  const q = new URLSearchParams();
  for (const k in filters) if (filters[k]) q.set(k, filters[k]);
  const res = await fetch(`${BASE}/meetings?${q}`);
  return res.json();
}

export default function App() {
  const [groups, setGroups] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [meetings, setMeetings] = useState({ data: [], meta: {} });
  const [groupId, setGroupId] = useState('');
  const [roomId, setRoomId] = useState('');
  const [page, setPage] = useState(1);

  useEffect(() => { getGroups().then(setGroups); getRooms().then(setRooms); }, []);
  useEffect(() => {
    getMeetings({ groupId, roomId, page }).then(setMeetings);
  }, [groupId, roomId, page]);

  const pages = useMemo(
    () => Array.from({ length: meetings.meta.pages || 1 }, (_, i) => i + 1),
    [meetings.meta.pages]
  );

  return (
    <div className="container">
      <h1>📅 Team Meetings Dashboard</h1>
      <div className="controls">
        <select value={groupId} onChange={e => { setGroupId(e.target.value); setPage(1); }}>
          <option value="">All Teams</option>
          {groups.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}
        </select>
        <select value={roomId} onChange={e => { setRoomId(e.target.value); setPage(1); }}>
          <option value="">All Rooms</option>
          {rooms.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
        </select>
      </div>

      <table className="table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Team</th>
            <th>Room</th>
            <th>Start</th>
            <th>End</th>
          </tr>
        </thead>
        <tbody>
          {meetings.data.map(m => (
            <tr key={m.id}>
              <td>{m.title}</td>
              <td>{m.group_name}</td>
              <td>{m.room_name}</td>
              <td>{new Date(m.start_at).toLocaleString()}</td>
              <td>{new Date(m.end_at).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="pagination">
        {pages.map(p => (
          <button key={p} onClick={() => setPage(p)} className={p === page ? 'active' : ''}>{p}</button>
        ))}
      </div>
    </div>
  );
}
