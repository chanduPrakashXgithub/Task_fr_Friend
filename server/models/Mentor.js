const mongoose = require('mongoose');

const MentorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  role: { type: String, required: true },
  bio: { type: String },
  profileImage: { type: String },
  category: { type: String },
  tasksCompleted: { type: Number, default: 0 },
  rating: { type: Number, default: 0 },
  reviews: { type: Number, default: 0 },
  followers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  popularity: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Mentor', MentorSchema);