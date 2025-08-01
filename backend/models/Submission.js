const mongoose = require('mongoose');

const submissionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  hackathonId: { type: mongoose.Schema.Types.ObjectId, ref: 'Hackathon', required: true },

  // For quiz mode
  answers: [Number],
 score: { type: Number, required: false }, // ✅ make it optional

  rating: { type: Number, default: 0 },

  // For project mode
  projectTitle: String,
  description: String,
  githubLink: String,
  adminFeedback: String,

  // Winner info
  isWinner: { type: Boolean, default: false },
  winnerPosition: { type: Number, enum: [1, 2, 3], default: null },

  submittedAt: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

module.exports = mongoose.model('Submission', submissionSchema);
