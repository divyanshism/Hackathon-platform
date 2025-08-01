const mongoose = require('mongoose');

const quizQuestionSchema = new mongoose.Schema({
  question: { type: String, required: true },
  options: [{ type: String, required: true }],
  correctAnswer: { type: Number, required: true }
});

const hackathonSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  rules: String,
  mode: { type: String, enum: ['quiz', 'project'], required: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  teamSize: Number,
  quizQuestions: [quizQuestionSchema],
  projectInstructions: String
}, { timestamps: true });

module.exports = mongoose.model('Hackathon', hackathonSchema);
