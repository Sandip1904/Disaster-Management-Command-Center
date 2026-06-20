const router = require('express').Router();
const Resource = require('../models/Resource');

router.get('/', async (req, res, next) => {
  try {
    const resources = await Resource.find();
    res.json(resources);
  } catch (err) {
    next(err);
  }
});

router.patch('/:id', async (req, res, next) => {
  try {
    const resource = await Resource.findByIdAndUpdate(req.params.id, req.body, { new: true });
    req.app.get('io')?.emit('resources:update', { resources: await Resource.find() });
    res.json(resource);
  } catch (err) {
    next(err);
  }
});

module.exports = router;