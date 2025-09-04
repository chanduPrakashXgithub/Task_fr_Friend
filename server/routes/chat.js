const express = require('express');
const router = express.Router();
const Message = require('../models/Message');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Fetch messages between two users
router.get('/:userId/:mentorId', async (req, res) => {
  try {
    const { userId, mentorId } = req.params;
    const messages = await Message.find({
      $or: [
        { sender: userId, receiver: mentorId },
        { sender: mentorId, receiver: userId }
      ]
    }).sort({ timestamp: 1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Send message
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { sender, receiver, content, mentorImage } = req.body;
    const senderUser = await User.findById(req.userId);
    if (!senderUser || senderUser.role !== 'mentor') {
      return res.status(403).json({ message: 'Only mentors can reply in chat' });
    }
    const message = new Message({ sender, receiver, content, mentorImage });
    await message.save();
    res.status(201).json(message);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;

// Middleware to verify JWT and attach user
function authMiddleware(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'No token provided' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch {
    res.status(401).json({ message: 'Invalid token' });
  }
}