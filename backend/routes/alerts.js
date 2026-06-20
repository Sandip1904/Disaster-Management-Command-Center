const router = require('express').Router();
const Alert = require('../models/Alert');

router.get('/', async (req, res, next) => {
  try {
    const alerts = await Alert.find().sort({ createdAt: -1 }).limit(20);
    res.json(alerts);
  } catch (err) {
    next(err);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const alert = await Alert.create(req.body);
    req.app.get('io')?.emit('alerts:update', { alerts: await Alert.find().sort({ createdAt: -1 }).limit(20) });
    res.status(201).json(alert);
  } catch (err) {
    next(err);
  }
});

module.exports = router;