const router = require('express').Router();
const Team = require('../models/Team');

router.get('/', async (req, res, next) => {
  try {
    const teams = await Team.find();
    res.json(teams);
  } catch (err) {
    next(err);
  }
});

router.patch('/:id', async (req, res, next) => {
  try {
    const team = await Team.findByIdAndUpdate(req.params.id, req.body, { new: true });
    req.app.get('io')?.emit('teams:update', { teams: await Team.find() });
    res.json(team);
  } catch (err) {
    next(err);
  }
});

module.exports = router;