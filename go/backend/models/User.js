const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  profileImage: { type: String, default: '' },
  phone: { type: String, default: '' },
  rewardPoints: { type: Number, default: 0 },
  subscription: {
    type: String,
    enum: ['Free', 'Premium', 'Business'],
    default: 'Free'
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user'
  }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
