const Quiz = require("./model");
const { randomUUID } = require("crypto");

const findQuizzesForCourse = (courseId) => Quiz.find({ course: courseId });

const findQuizById = (quizId) => Quiz.findById(quizId);

const createQuiz = (quiz) => {
  const newQuiz = { ...quiz, _id: quiz._id || randomUUID() };
  return Quiz.create(newQuiz);
};

const updateQuiz = (quizId, quiz) => Quiz.findByIdAndUpdate(quizId, { $set: quiz }, { new: true });

const deleteQuiz = (quizId) => Quiz.findByIdAndDelete(quizId);

const publishQuiz = (quizId, published) => Quiz.findByIdAndUpdate(quizId, { $set: { published } }, { new: true });

module.exports = { findQuizzesForCourse, findQuizById, createQuiz, updateQuiz, deleteQuiz, publishQuiz };
