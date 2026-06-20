const router = require('express').Router();
const Incident = require('../models/Incident');

router.get('/', async (req, res, next) => {
  try {
    const incidents = await Incident.find().populate('assignedTeams');
    res.json(incidents);
  } catch (err) {
    next(err);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const incident = await Incident.create(req.body);
    // Emit socket event
    req.app.get('io')?.emit('incidents:update', { incidents: await Incident.find() });
    res.status(201).json(incident);
  } catch (err) {
    next(err);
  }
});

router.patch('/:id', async (req, res, next) => {
  try {
    const incident = await Incident.findByIdAndUpdate(req.params.id, req.body, { new: true });
    req.app.get('io')?.emit('incidents:update', { incidents: await Incident.find() });
    res.json(incident);
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    await Incident.findByIdAndDelete(req.params.id);
    req.app.get('io')?.emit('incidents:update', { incidents: await Incident.find() });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

module.exports = router;