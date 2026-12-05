const dao = require("./dao");
const quizDao = require("../Quizzes/dao");

module.exports = function QuizAttemptRoutes(app) {
  // Get last attempt for current user on a quiz
  app.get("/api/quizzes/:quizId/attempts/last", async (req, res) => {
    const userId = req.session?.currentUser?._id;
    if (!userId) return res.status(401).json({ message: "Not signed in" });
    const attempt = await dao.findLastAttempt(userId, req.params.quizId);
    res.json(attempt || null);
  });

  // Get attempt count for current user
  app.get("/api/quizzes/:quizId/attempts/count", async (req, res) => {
    const userId = req.session?.currentUser?._id;
    if (!userId) return res.status(401).json({ message: "Not signed in" });
    const count = await dao.countAttempts(userId, req.params.quizId);
    res.json({ count });
  });

  // Submit a quiz attempt
  app.post("/api/quizzes/:quizId/attempts", async (req, res) => {
    const userId = req.session?.currentUser?._id;
    if (!userId) return res.status(401).json({ message: "Not signed in" });

    const quiz = await quizDao.findQuizById(req.params.quizId);
    if (!quiz) return res.status(404).json({ message: "Quiz not found" });

    // Check attempt limit
    if (quiz.multipleAttempts) {
      const count = await dao.countAttempts(userId, req.params.quizId);
      if (count >= quiz.howManyAttempts) {
        return res.status(400).json({ message: "No attempts remaining" });
      }
    } else {
      const existing = await dao.findLastAttempt(userId, req.params.quizId);
      if (existing) return res.status(400).json({ message: "Already submitted" });
    }

    // Grade the answers
    const { answers } = req.body;
    let score = 0;
    const totalPoints = quiz.questions.reduce((sum, q) => sum + (q.points || 0), 0);

    const gradedAnswers = (answers || []).map((a) => {
      const question = quiz.questions.find((q) => String(q._id) === String(a.questionId));
      if (!question) return { ...a, isCorrect: false };

      let isCorrect = false;
      if (question.type === "Multiple Choice") {
        const correctChoice = question.choices.find((c) => c.isCorrect);
        isCorrect = correctChoice && String(correctChoice._id) === String(a.answer);
      } else if (question.type === "True/False") {
        isCorrect = String(a.answer) === String(question.correctAnswer);
      } else if (question.type === "Fill in the Blank") {
        const normalised = String(a.answer || "").trim().toLowerCase();
        isCorrect = question.possibleAnswers.some(
          (pa) => pa.trim().toLowerCase() === normalised
        );
      }

      if (isCorrect) score += question.points || 0;
      return { questionId: a.questionId, answer: a.answer, isCorrect };
    });

    const attempt = await dao.createAttempt({
      quiz: req.params.quizId,
      user: userId,
      course: quiz.course,
      score,
      totalPoints,
      answers: gradedAnswers,
    });
    res.json(attempt);
  });
};
