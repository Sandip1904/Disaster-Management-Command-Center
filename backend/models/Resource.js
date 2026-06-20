const mongoose = require('mongoose');

const resourceSchema = new mongoose.Schema({
  type: { type: String, enum: ['ambulance', 'fire_truck', 'boat', 'food', 'medical', 'water', 'shelter'], required: true },
  total: { type: Number, default: 0 },
  available: { type: Number, default: 0 },
  location: {
    address: String,
    coordinates: [Number]
  },
}, { timestamps: true });

module.exports = mongoose.model('Resource', resourceSchema);