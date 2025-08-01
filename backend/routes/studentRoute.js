//@ts-nocheck
const express = require('express');
const router = express.Router();
const authenticateToken = require('../middlewares/authMiddlewares');
const Hackathon = require('../models/Hackathon');
const Submission = require('../models/Submission'); // ✅ correct name
const { createTeam } = require('../controllers/studentController');

const User = require('../models/user');// ✅ adjust path if needed
const Team = require('../models/team'); // 👈 make sure this path is correct
// 👈 make sure this path is correct

console.log("✅ studentRoute.js file loaded");
router.get('/test', (req, res) => {
  res.send('✅ Student Route Mounted Correctly');
});


// ✅ Route to fetch all quiz hackathons
// ✅ Route to fetch ALL hackathons (quiz + project)
router.get('/hackathons', authenticateToken, async (req, res) => {
  try {
    console.log("🔐 Student authenticated:", req.user?.id);
    const hackathons = await Hackathon.find(); // removed { mode: 'quiz' }
    res.json(hackathons);
  } catch (err) {
    console.error('❌ Failed to fetch hackathons:', err);
    res.status(500).json({ message: 'Error retrieving hackathons' });
  }
});


// ✅ Route to fetch quiz questions for a specific hackathon
router.get('/hackathons/:id/quiz', authenticateToken, async (req, res) => {
  try {
    const hackathon = await Hackathon.findById(req.params.id);
    if (!hackathon || hackathon.mode !== 'quiz') {
      return res.status(404).json({ message: 'Hackathon not found or not a quiz hackathon' });
    }

    res.json({ quizQuestions: hackathon.quizQuestions });
  } catch (err) {
    console.error("❌ Failed to fetch quiz questions:", err);
    res.status(500).json({ message: 'Failed to load quiz questions' });
  }
});

// ✅ Route to submit quiz answers

router.post('/hackathons/:id/submit-quiz', authenticateToken, async (req, res) => {
  try {
    const hackathonId = req.params.id;
    const userId = req.user.id;
    const { answers } = req.body;

    const hackathon = await Hackathon.findById(hackathonId);
    if (!hackathon || hackathon.mode !== 'quiz') {
      return res.status(404).json({ message: 'Hackathon not found or not a quiz' });
    }

    // Prevent duplicate submissions
    const existingSubmission = await Submission.findOne({ userId, hackathonId });
    if (existingSubmission) {
      return res.status(400).json({ message: 'You have already submitted this quiz.' });
    }

    // Calculate score
    let score = 0;
    hackathon.quizQuestions.forEach((question, index) => {
      if (question.correctAnswer === answers[index]) {
        score++;
      }
    });

    const percentage = (score / hackathon.quizQuestions.length) * 100;

    let rating = 1;
    if (percentage >= 80) rating = 5;
    else if (percentage >= 60) rating = 4;
    else if (percentage >= 40) rating = 3;
    else if (percentage >= 20) rating = 2;

    // Save submission in Submission model
    const submission = new Submission({
      userId,
      hackathonId,
      score,
      rating
    });

    await submission.save();

    res.status(200).json({ score, rating });

  } catch (err) {
    console.error("❌ Error submitting quiz:", err);
    res.status(500).json({ message: 'Server error during quiz submission' });
  }
});


// Make sure this exists



// ✅ Student Profile Route
router.get("/profile", authenticateToken, async (req, res) => {
  try {
    const studentId = req.user.id;

    const student = await User.findById(studentId).select("name email stars");

    const submissions = await Submission.find({ userId: studentId })
      .populate("hackathonId", "name mode") // include mode
      .exec();

    const history = submissions.map(sub => ({
      hackathonName: sub.hackathonId?.name || "Unknown",
      mode: sub.hackathonId?.mode || "unknown",
      score: sub.score,
      rating: sub.rating,
      submittedAt: sub._id.getTimestamp(),
      projectTitle: sub.projectTitle,
      description: sub.description,
      githubLink: sub.githubLink
    }));

    res.json({ student, history });

  } catch (error) {
    console.error("❌ Error fetching student profile:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ Project Submission Route

router.post('/hackathons/:id/submit-project', authenticateToken, async (req, res) => {
  try {
    const { title, description, githubLink } = req.body;
    const hackathonId = req.params.id;
    const userId = req.user.id;

    console.log("📥 Incoming submission body:", req.body);

    const hackathon = await Hackathon.findById(hackathonId);
    if (!hackathon || hackathon.mode !== 'project') {
      return res.status(404).json({ message: 'Hackathon not found or not a project hackathon' });
    }

    const alreadySubmitted = await Submission.findOne({ userId, hackathonId });
    if (alreadySubmitted) {
      return res.status(400).json({ message: 'You have already submitted your project.' });
    }

    const submission = new Submission({
      userId,
      hackathonId,
      projectTitle: title,
      description,
      githubLink,
      rating: 0
    });

    console.log("📤 Saving submission:", submission);

    await submission.save();

    res.status(200).json({ message: '✅ Project submitted successfully.' });
  } catch (err) {
    console.error("❌ Error submitting project:", err);
    res.status(500).json({ message: 'Server error during project submission.' });
  }
});
router.post('/create-team', authenticateToken, async (req, res) => {
  const { teamName, description, members, hackathonId } = req.body;
  const userId = req.user.id;

  console.log("➡️ Incoming team creation request:");
  console.log("teamName:", teamName);
  console.log("description:", description);
  console.log("members (emails):", members);
  console.log("hackathonId:", hackathonId);
  console.log("createdBy:", userId);

  if (!teamName || !description || !hackathonId || !Array.isArray(members) || !members.length) {
    console.log("❌ Validation failed");
    return res.status(400).json({ message: 'All fields are required' });
  }

  try {
    // Fetch users by email
    const memberUsers = await User.find({ email: { $in: members } });

    if (memberUsers.length !== members.length) {
      return res.status(400).json({ message: 'One or more team members are not registered users' });
    }

    const memberIds = memberUsers.map(user => user._id);

    // Include the creator as a member
    const fullMemberList = [userId, ...memberIds];

    const team = new Team({
      teamName,
      description,
      members: fullMemberList,
      hackathonId,
      createdBy: userId
    });

    await team.save();
    console.log("✅ Team saved to DB");
    res.status(201).json({ message: 'Team created successfully' });
  } catch (err) {
    console.error('❌ Team creation failed:', err.message, err);
    res.status(500).json({ message: 'Server error' });
  }
});
// ✅ ADD this in routes/studentRoute.js or similar
router.get('/my-team/:hackathonId', authenticateToken, async (req, res) => {
  const userId = req.user.id;
  const hackathonId = req.params.hackathonId;

  try {
    // 🔍 Find team where current user is a member AND for the specific hackathon
    const team = await Team.findOne({
      members: userId,
      hackathonId: hackathonId,
    }).populate('members', 'name email');

    if (!team) {
      return res.status(404).json({ message: 'No team found' });
    }

    res.status(200).json({ team });
  } catch (err) {
    console.error('❌ Error fetching team:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
});


module.exports = router; 