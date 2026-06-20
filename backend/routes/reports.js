const router = require('express').Router();
const { Parser } = require('json2csv');

router.get('/generate', async (req, res, next) => {
  try {
    const format = req.query.format || 'pdf';
    // Dummy report generation; in real app use proper libraries
    const data = [
      { incident: 'Flood', severity: 'high', status: 'active' },
      { incident: 'Earthquake', severity: 'critical', status: 'resolved' },
    ];

    if (format === 'csv') {
      const parser = new Parser();
      const csv = parser.parse(data);
      res.header('Content-Type', 'text/csv');
      res.attachment('report.csv');
      return res.send(csv);
    }

    // For simplicity, return JSON for other formats
    res.json(data);
  } catch (err) {
    next(err);
  }
});

module.exports = router;