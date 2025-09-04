const express = require('express');
const router = express.Router();
const Mentor = require('../models/Mentor');
const User = require('../models/User');

// List mentors with search, filter, and sort
router.get('/', async (req, res) => {
  try {
    const { search, category, sort } = req.query;
    let query = {};
    if (search) {
      query.name = { $regex: search, $options: 'i' };
    }
    if (category) {
      query.category = category;
    }
    let mentors = await Mentor.find(query);
    if (sort === 'popularity') {
      mentors = mentors.sort((a, b) => b.popularity - a.popularity);
    } else if (sort === 'rating') {
      mentors = mentors.sort((a, b) => b.rating - a.rating);
    }
    res.json(mentors);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Follow/Unfollow mentor
router.post('/:id/follow', async (req, res) => {
  try {
    const userId = req.body.userId;
    const mentorId = req.params.id;
    const user = await User.findById(userId);
    const mentor = await Mentor.findById(mentorId);
    if (!user || !mentor) return res.status(404).json({ message: 'User or Mentor not found' });
    const isFollowing = user.followedMentors.includes(mentorId);
    if (isFollowing) {
      user.followedMentors.pull(mentorId);
      mentor.followers.pull(userId);
    } else {
      user.followedMentors.push(mentorId);
      mentor.followers.push(userId);
    }
    await user.save();
    await mentor.save();
    res.json({ followed: !isFollowing });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;