const mongoose = require('mongoose');

const incidentSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  severity: { type: String, enum: ['low', 'medium', 'high', 'critical'], default: 'medium' },
  status: { type: String, enum: ['active', 'pending', 'in-progress', 'resolved'], default: 'active' },
  location: {
    address: String,
    coordinates: { type: [Number], index: '2dsphere' }
  },
  assignedTeams: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Team' }],
  media: [String],
}, { timestamps: true });

module.exports = mongoose.model('Incident', incidentSchema);