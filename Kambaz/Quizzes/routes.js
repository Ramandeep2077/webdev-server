const dao = require("./dao");

module.exports = function QuizRoutes(app) {
  app.get("/api/courses/:courseId/quizzes", async (req, res) => {
    res.json(await dao.findQuizzesForCourse(req.params.courseId));
  });

  app.post("/api/courses/:courseId/quizzes", async (req, res) => {
    const quiz = { ...req.body, course: req.params.courseId };
    res.json(await dao.createQuiz(quiz));
  });

  app.get("/api/quizzes/:quizId", async (req, res) => {
    const quiz = await dao.findQuizById(req.params.quizId);
    if (!quiz) return res.status(404).json({ message: "Quiz not found" });
    res.json(quiz);
  });

  app.put("/api/quizzes/:quizId", async (req, res) => {
    const updated = await dao.updateQuiz(req.params.quizId, req.body);
    res.json(updated);
  });

  app.delete("/api/quizzes/:quizId", async (req, res) => {
    res.json(await dao.deleteQuiz(req.params.quizId));
  });

  app.put("/api/quizzes/:quizId/publish", async (req, res) => {
    const { published } = req.body;
    res.json(await dao.publishQuiz(req.params.quizId, published));
  });

  // Nested aliases
  app.put("/api/courses/:courseId/quizzes/:quizId", async (req, res) => {
    res.json(await dao.updateQuiz(req.params.quizId, req.body));
  });
  app.delete("/api/courses/:courseId/quizzes/:quizId", async (req, res) => {
    res.json(await dao.deleteQuiz(req.params.quizId));
  });
};
