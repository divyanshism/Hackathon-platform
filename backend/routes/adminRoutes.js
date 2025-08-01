//@ts-nocheck
const express = require('express');
const router = express.Router();
const authenticateToken = require('../middlewares/authMiddlewares');
const Hackathon = require('../models/Hackathon');
const Submission = require('../models/Submission'); // Capitalized properly
const Team = require('../models/team'); // ✅ Adjust path if needed



const {
  getAllUsers,
  deleteUser,
  updateUserRole,
  createHackathon,
  getAllHackathonsForAdmin
} = require('../controllers/adminControllers');

// Get all users
router.get('/users', authenticateToken, getAllUsers);

// Delete a user
router.delete('/user/:id', authenticateToken, deleteUser);

// Update a user's role
router.put('/user/:id/role', authenticateToken, updateUserRole);

// Create a hackathon
router.post('/create-hackathon', authenticateToken, createHackathon);

router.get('/hackathons', authenticateToken, getAllHackathonsForAdmin);

// Optional: Get all hackathons
router.get('/all-hackathons', authenticateToken, async (req, res) => {
  try {
    const hackathons = await Hackathon.find();
    res.status(200).json(hackathons);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching hackathons' });
  }
});
router.get('/hackathons/:id/leaderboard', authenticateToken, async (req, res) => {
  try {
    const hackathonId = req.params.id;

    const submissions = await Submission.find({ hackathonId })
      .populate('userId', 'name email');

    if (!submissions || submissions.length === 0) {
      return res.status(404).json({ message: 'No submissions found for this hackathon' });
    }

    // Filter for quiz-based submissions only (optional safety)
    const quizSubmissions = submissions.filter(sub => typeof sub.score === 'number');

    const leaderboard = quizSubmissions
      .sort((a, b) => b.score - a.score)
      .map((submission, index) => ({
        rank: index + 1,
        name: submission.userId?.name || "Anonymous",
        email: submission.userId?.email || "N/A",
        score: submission.score,
        rating: submission.rating,
      }));

    res.status(200).json({ leaderboard });
  } catch (err) {
    console.error('❌ Error fetching leaderboard:', err);
    res.status(500).json({ message: 'Server error while fetching leaderboard' });
  }
});

// Get all project submissions for a specific hackathon
router.get('/hackathons/:id/submissions', authenticateToken, async (req, res) => {
  try {
    const hackathonId = req.params.id;

    const hackathon = await Hackathon.findById(hackathonId);
    if (!hackathon || hackathon.mode !== 'project') {
      return res.status(404).json({ message: 'Hackathon not found or not a project type' });
    }

    const submissions = await Submission.find({ hackathonId })
      .populate('userId', 'name email');

    res.status(200).json({ submissions });
  } catch (err) {
    console.error("❌ Error fetching submissions:", err);
    res.status(500).json({ message: 'Error retrieving project submissions.' });
  }
});
// Admin gives rating to a specific project submission
router.put('/submissions/:submissionId/rate', authenticateToken, async (req, res) => {
  try {
    const { rating } = req.body;
    const { submissionId } = req.params;

    const submission = await Submission.findById(submissionId);
    if (!submission) {
      return res.status(404).json({ message: 'Submission not found' });
    }

    submission.rating = rating;
    await submission.save();

    res.status(200).json({ message: '✅ Rating submitted successfully' });
  } catch (err) {
    console.error("❌ Error submitting rating:", err);
    res.status(500).json({ message: 'Error while submitting rating' });
  }
});
// GET all teams
router.get('/teams', authenticateToken, async (req, res) => {
  try {
    const teams = await Team.find()
      .populate('createdBy', 'name email') // get name/email of creator
      .sort({ createdAt: -1 });

    res.status(200).json(teams);
  } catch (err) {
    console.error('❌ Failed to fetch teams:', err.message);
    res.status(500).json({ message: 'Server error while fetching teams' });
  }
});



module.exports = router;
