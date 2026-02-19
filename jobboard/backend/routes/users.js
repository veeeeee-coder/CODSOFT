const express = require('express');
const User = require('../models/User');
const { protect } = require('../middleware/auth');
const router = express.Router();

// @route PUT /api/users/profile - Update profile
router.put('/profile', protect, async (req, res) => {
  try {
    const { name, bio, skills, company, companyDescription, website } = req.body;
    const user = await User.findById(req.user._id);
    
    if (name) user.name = name;
    if (bio) user.bio = bio;
    if (skills) user.skills = skills;
    if (company) user.company = company;
    if (companyDescription) user.companyDescription = companyDescription;
    if (website) user.website = website;

    const updated = await user.save();
    res.json({ _id: updated._id, name: updated.name, email: updated.email, role: updated.role,
      bio: updated.bio, skills: updated.skills, company: updated.company });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
