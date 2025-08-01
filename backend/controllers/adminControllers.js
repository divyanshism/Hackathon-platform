const User = require('../models/user');
const Hackathon = require('../models/Hackathon');

// GET all users
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({}, 'name email role');
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching users' });
  }
};

// DELETE user
const deleteUser = async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);
    if (!deletedUser) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.status(200).json({ message: 'User deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Error deleting user' });
  }
};

// UPDATE role
const updateUserRole = async (req, res) => {
  const { role } = req.body;
  try {
    const updatedUser = await User.findByIdAndUpdate(req.params.id, { role }, { new: true });
    if (!updatedUser) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.status(200).json({ message: 'User role updated', user: updatedUser });
  } catch (err) {
    res.status(500).json({ message: 'Error updating user role' });
  }
};

// CREATE Hackathon
const createHackathon = async (req, res) => {
  try {
    const {
      name,
      description,
      rules,
      mode,
      startDate,
      endDate,
      teamSize,
      quizQuestions,
      projectInstructions,
    } = req.body;

    const newHackathon = new Hackathon({
      name,
      description,
      rules,
      mode,
      startDate,
      endDate,
      teamSize,
      quizQuestions: mode === 'quiz' ? quizQuestions : [],
      projectInstructions: mode === 'project' ? projectInstructions : ''
    });

    await newHackathon.save();
    res.status(201).json({ message: 'Hackathon created successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Error creating hackathon' });
  }
};
// GET all hackathons for admin
const getAllHackathonsForAdmin = async (req, res) => {
  try {
    // 🚨 Check role first
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied. Admins only.' });
    }

    const hackathons = await Hackathon.find();
    res.status(200).json(hackathons);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching hackathons for admin' });
  }
};



module.exports = {
  getAllUsers,
  deleteUser,
  updateUserRole,
  createHackathon,
  getAllHackathonsForAdmin
};
