const router = require('express').Router();
const Incident = require('../models/Incident');
const Resource = require('../models/Resource');

router.get('/', async (req, res, next) => {
  try {
    const incidents = await Incident.find();
    const resources = await Resource.find();

    const severityCount = {
      low: incidents.filter(i => i.severity === 'low').length,
      medium: incidents.filter(i => i.severity === 'medium').length,
      high: incidents.filter(i => i.severity === 'high').length,
      critical: incidents.filter(i => i.severity === 'critical').length,
    };

    const statusCount = {
      active: incidents.filter(i => i.status === 'active').length,
      pending: incidents.filter(i => i.status === 'pending').length,
      resolved: incidents.filter(i => i.status === 'resolved').length,
    };

    const avgResponseTime = Math.floor(Math.random() * 30) + 5; // placeholder
    const resourcesUtilized = resources.reduce((sum, r) => sum + (r.total - r.available), 0);

    const trend = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      trend.push({
        date: date.toISOString().slice(0, 10),
        count: Math.floor(Math.random() * 10) + 1,
      });
    }

    res.json({
      severityDistribution: Object.entries(severityCount).map(([name, value]) => ({ name, value })),
      statusCount,
      avgResponseTime,
      resourcesUtilized,
      activeCount: statusCount.active,
      trend,
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;