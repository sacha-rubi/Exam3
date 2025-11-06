const { Router } = require('express');
const { listMeetings } = require('../services/meetings.service');
const router = Router();

router.get('/', async (req, res, next) => {
  try {
    const { groupId, roomId, date, page, limit } = req.query;
    const result = await listMeetings({ groupId, roomId, date, page, limit });
    res.json(result);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
