const { Router } = require('express');
const { listGroups, createGroup } = require('../services/groups.service');
const router = Router();

router.get('/', async (req, res, next) => {
  try {
    const rows = await listGroups(req.query.search);
    res.json(rows);
  } catch (e) { next(e); }
});

router.post('/', async (req, res, next) => {
  try {
    const { name } = req.body;
    if (!name) return res.status(400).json({ error: 'name is required' });
    const created = await createGroup(name);
    res.status(201).json(created);
  } catch (e) { next(e); }
});

module.exports = router;
