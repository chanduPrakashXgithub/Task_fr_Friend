const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['user', 'mentor'], default: 'user' },
  profileImage: { type: String },
  followedMentors: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Mentor' }],
  conversations: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Message' }],
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);