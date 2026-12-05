const mongoose = require("mongoose");

const answerSchema = new mongoose.Schema({
  questionId: { type: String },
  answer: { type: mongoose.Schema.Types.Mixed },
  isCorrect: { type: Boolean, default: false },
}, { _id: false });

const attemptSchema = new mongoose.Schema({
  _id: { type: String, default: () => require("crypto").randomUUID() },
  quiz: { type: String, required: true },
  user: { type: String, required: true },
  course: { type: String },
  score: { type: Number, default: 0 },
  totalPoints: { type: Number, default: 0 },
  dateTaken: { type: Date, default: Date.now },
  attemptNumber: { type: Number, default: 1 },
  answers: { type: [answerSchema], default: [] },
}, { collection: "quizattempts" });

module.exports = mongoose.model("QuizAttemptModel", attemptSchema);
