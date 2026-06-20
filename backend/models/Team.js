const mongoose = require('mongoose');

const teamSchema = new mongoose.Schema({
  name: String,
  type: { type: String, enum: ['rescue', 'medical', 'fire', 'police'] },
  status: { type: String, enum: ['available', 'deployed', 'offline'], default: 'available' },
  location: {
    address: String,
    coordinates: { type: [Number], index: '2dsphere' }
  },
  eta: Number,
}, { timestamps: true });

module.exports = mongoose.model('Team', teamSchema);