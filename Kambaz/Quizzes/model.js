const mongoose = require("mongoose");

const choiceSchema = new mongoose.Schema({
  _id: { type: String, default: () => new mongoose.Types.ObjectId().toString() },
  text: { type: String, default: "" },
  isCorrect: { type: Boolean, default: false },
}, { _id: false });

const questionSchema = new mongoose.Schema({
  _id: { type: String, default: () => require("crypto").randomUUID() },
  type: { type: String, enum: ["Multiple Choice", "True/False", "Fill in the Blank"], default: "Multiple Choice" },
  title: { type: String, default: "New Question" },
  points: { type: Number, default: 1 },
  question: { type: String, default: "" },
  choices: { type: [choiceSchema], default: [] },
  correctAnswer: { type: Boolean, default: true },
  possibleAnswers: { type: [String], default: [] },
}, { _id: false });

const quizSchema = new mongoose.Schema({
  _id: { type: String, default: () => require("crypto").randomUUID() },
  title: { type: String, default: "New Quiz" },
  description: { type: String, default: "" },
  course: { type: String, required: true },
  quizType: { type: String, enum: ["Graded Quiz", "Practice Quiz", "Graded Survey", "Ungraded Survey"], default: "Graded Quiz" },
  assignmentGroup: { type: String, enum: ["Quizzes", "Exams", "Assignments", "Project"], default: "Quizzes" },
  shuffleAnswers: { type: Boolean, default: true },
  timeLimit: { type: Number, default: 20 },
  multipleAttempts: { type: Boolean, default: false },
  howManyAttempts: { type: Number, default: 1 },
  showCorrectAnswers: { type: String, default: "" },
  accessCode: { type: String, default: "" },
  oneQuestionAtATime: { type: Boolean, default: true },
  webcamRequired: { type: Boolean, default: false },
  lockQuestionsAfterAnswering: { type: Boolean, default: false },
  dueDate: { type: String, default: "" },
  availableDate: { type: String, default: "" },
  untilDate: { type: String, default: "" },
  published: { type: Boolean, default: false },
  questions: { type: [questionSchema], default: [] },
}, { collection: "quizzes" });

module.exports = mongoose.model("QuizModel", quizSchema);
