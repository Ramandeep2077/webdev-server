const dao = require("./dao");
const courseDao = require("../Courses/dao");
const enrollmentsDao = require("../Enrollments/dao");

// Resolve "current" to the signed-in user's id.
const resolveUserId = (req, res) => {
  let { userId } = req.params;
  if (userId === "current") {
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return null;
    }
    userId = currentUser._id;
  }
  return userId;
};

module.exports = function UserRoutes(app) {
  const findAllUsers = async (req, res) => {
    const { role, name } = req.query;
    if (role) return res.json(await dao.findUsersByRole(role));
    if (name) return res.json(await dao.findUsersByPartialName(name));
    res.json(await dao.findAllUsers());
  };

  const findUserById = async (req, res) => {
    const user = await dao.findUserById(req.params.userId);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  };

  const createUser = async (req, res) => {
    if (!req.body.username || !req.body.password) {
      return res.status(400).json({ message: "Username and password are required" });
    }
    if (await dao.findUserByUsername(req.body.username)) {
      return res.status(400).json({ message: "Username already taken" });
    }
    res.json(await dao.createUser(req.body));
  };

  const updateUser = async (req, res) => {
    const { userId } = req.params;
    await dao.updateUser(userId, req.body);
    const updatedUser = await dao.findUserById(userId);
    const currentUser = req.session["currentUser"];
    if (currentUser && currentUser._id === userId) {
      req.session["currentUser"] = updatedUser;
    }
    res.json(updatedUser);
  };

  const deleteUser = async (req, res) => {
    await enrollmentsDao.unenrollUserFromAllCourses(req.params.userId);
    const status = await dao.deleteUser(req.params.userId);
    res.json(status);
  };

  const signup = async (req, res) => {
    if (!req.body.username || !req.body.password) {
      return res.status(400).json({ message: "Username and password are required" });
    }
    if (await dao.findUserByUsername(req.body.username)) {
      return res.status(400).json({ message: "Username already taken" });
    }
    const currentUser = await dao.createUser(req.body);
    req.session["currentUser"] = currentUser;
    res.json(currentUser);
  };

  const signin = async (req, res) => {
    const { username, password } = req.body;
    const currentUser = await dao.findUserByCredentials(username, password);
    if (!currentUser) {
      return res.status(401).json({ message: "Unable to login. Try again later." });
    }
    req.session["currentUser"] = currentUser;
    res.json(currentUser);
  };

  const signout = (req, res) => {
    req.session.destroy(() => res.sendStatus(200));
  };

  const profile = (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) return res.sendStatus(401);
    res.json(currentUser);
  };

  const findCoursesForUser = async (req, res) => {
    const userId = resolveUserId(req, res);
    if (!userId) return;
    res.json(await enrollmentsDao.findCoursesForUser(userId));
  };

  const createCourseForUser = async (req, res) => {
    const userId = resolveUserId(req, res);
    if (!userId) return;
    const newCourse = await courseDao.createCourse(req.body);
    await enrollmentsDao.enrollUserInCourse(userId, newCourse._id);
    res.json(newCourse);
  };

  const enrollUserInCourse = async (req, res) => {
    const userId = resolveUserId(req, res);
    if (!userId) return;
    res.json(await enrollmentsDao.enrollUserInCourse(userId, req.params.courseId));
  };

  const unenrollUserFromCourse = async (req, res) => {
    const userId = resolveUserId(req, res);
    if (!userId) return;
    res.json(await enrollmentsDao.unenrollUserFromCourse(userId, req.params.courseId));
  };

  // Account routes are registered before "/api/users/:userId" so they are not
  // mistaken for user ids.
  app.post("/api/users/signup", signup);
  app.post("/api/users/signin", signin);
  app.post("/api/users/signout", signout);
  app.post("/api/users/profile", profile);
  app.get("/api/users/profile", profile);

  app.get("/api/users", findAllUsers);
  app.post("/api/users", createUser);
  app.get("/api/users/:userId", findUserById);
  app.put("/api/users/:userId", updateUser);
  app.delete("/api/users/:userId", deleteUser);

  app.get("/api/users/:userId/courses", findCoursesForUser);
  app.post("/api/users/:userId/courses", createCourseForUser);
  app.post("/api/users/:userId/courses/:courseId", enrollUserInCourse);
  app.delete("/api/users/:userId/courses/:courseId", unenrollUserFromCourse);
};
