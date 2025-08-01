// controllers/studentController.js

const Team = require('../models/team');
const User = require('../models/user');
const Hackathon = require('../models/Hackathon'); // Optional if needed for validation

const createTeam = async (req, res) => {
  try {
    const { teamName, description, members, hackathonId } = req.body;
    const createdBy = req.user.id; // from JWT

    if (!teamName || !hackathonId || !Array.isArray(members)) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    // Validate emails -> convert to user IDs
    const memberDocs = await User.find({ email: { $in: members } });

    if (memberDocs.length !== members.length) {
      return res.status(400).json({ message: 'Some emails are not registered users' });
    }

    const memberIds = memberDocs.map(user => user._id);

    // Create team
    const team = new Team({
      teamName,
      description,
      members: [createdBy, ...memberIds], // include creator
      createdBy,
      hackathonId,
    });

    await team.save();

    res.status(201).json({ message: 'Team created successfully', team });
  } catch (error) {
    console.error('Team creation error:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

module.exports = { createTeam };
