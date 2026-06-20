const mongoose = require('mongoose');

const alertSchema = new mongoose.Schema({
  message: { type: String, required: true },
  severity: { type: String, enum: ['low', 'medium', 'high', 'critical'], default: 'medium' },
  sentTo: [String],
}, { timestamps: true });

module.exports = mongoose.model('Alert', alertSchema);