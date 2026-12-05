const Attempt = require("./model");
const { randomUUID } = require("crypto");

const findAttemptsForUserAndQuiz = (userId, quizId) =>
  Attempt.find({ user: userId, quiz: quizId }).sort({ attemptNumber: 1 });

const findLastAttempt = (userId, quizId) =>
  Attempt.findOne({ user: userId, quiz: quizId }).sort({ attemptNumber: -1 });

const countAttempts = (userId, quizId) => Attempt.countDocuments({ user: userId, quiz: quizId });

const createAttempt = async (attemptData) => {
  const count = await countAttempts(attemptData.user, attemptData.quiz);
  const attempt = { ...attemptData, _id: randomUUID(), attemptNumber: count + 1 };
  return Attempt.create(attempt);
};

module.exports = { findAttemptsForUserAndQuiz, findLastAttempt, countAttempts, createAttempt };
