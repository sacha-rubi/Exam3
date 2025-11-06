const { Router } = require('express');
const { listRooms, createRoom } = require('../services/rooms.service');
const router = Router();

router.get('/', async (req, res, next) => {
  try {
    const rows = await listRooms(req.query.search);
    res.json(rows);
  } catch (e) { next(e); }
});

router.post('/', async (req, res, next) => {
  try {
    const { name } = req.body;
    if (!name) return res.status(400).json({ error: 'name is required' });
    const created = await createRoom(name);
    res.status(201).json(created);
  } catch (e) { next(e); }
});

module.exports = router;
