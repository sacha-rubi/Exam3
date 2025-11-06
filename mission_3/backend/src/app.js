import express from 'express';
import cors from 'cors';
import mysql from 'mysql2/promise';

const app = express();
app.use(cors());
app.use(express.json());

const db = await mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'secret',
  database: 'jb_project'
});

console.log('✅ Connected to MySQL database jb_project');

app.get('/api/groups', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT id, name FROM `groups` ORDER BY name');
    res.json(rows);
  } catch (err) {
    console.error('❌ Error fetching groups:', err);
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/rooms', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT id, name FROM rooms ORDER BY name');
    res.json(rows);
  } catch (err) {
    console.error('❌ Error fetching rooms:', err);
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/meetings', async (req, res) => {
    try {
      const [rows] = await db.query(`
        SELECT 
          m.id, 
          m.title, 
          m.start_at, 
          m.end_at, 
          g.name AS group_name, 
          r.name AS room_name
        FROM meetings m
        JOIN \`groups\` g ON g.id = m.group_id
        JOIN rooms r ON r.id = m.room_id
        ORDER BY m.start_at DESC
      `);
  
      res.json({
        data: rows,
        meta: { pages: 1 } // ton frontend attend cette structure
      });
  
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Erreur serveur' });
    }
  });
  
  

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`🚀 Backend running at http://localhost:${PORT}`);
});

