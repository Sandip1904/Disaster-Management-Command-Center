const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: String,
  role: { type: String, enum: ['admin', 'operator', 'viewer'], default: 'viewer' },
  contact: {
    email: String,
    phone: String,
  }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);