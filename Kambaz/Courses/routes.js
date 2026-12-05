const dao = require("./dao");
const enrollmentsDao = require("../Enrollments/dao");
const modulesDao = require("../Modules/dao");
const assignmentsDao = require("../Assignments/dao");

module.exports = function CourseRoutes(app) {
  const findAllCourses = async (req, res) => res.json(await dao.findAllCourses());

  const findCourseById = async (req, res) => {
    const course = await dao.findCourseById(req.params.courseId);
    if (!course) return res.status(404).json({ message: "Course not found" });
    res.json(course);
  };

  const createCourse = async (req, res) => {
    const newCourse = await dao.createCourse(req.body);
    const currentUser = req.session["currentUser"];
    if (currentUser) {
      await enrollmentsDao.enrollUserInCourse(currentUser._id, newCourse._id);
    }
    res.json(newCourse);
  };

  const updateCourse = async (req, res) => {
    const { courseId } = req.params;
    await dao.updateCourse(courseId, req.body);
    res.json(await dao.findCourseById(courseId));
  };

  const deleteCourse = async (req, res) => {
    const { courseId } = req.params;
    await enrollmentsDao.unenrollAllUsersFromCourse(courseId);
    await modulesDao.deleteModulesForCourse(courseId);
    await assignmentsDao.deleteAssignmentsForCourse(courseId);
    const status = await dao.deleteCourse(courseId);
    res.json(status);
  };

  const findUsersForCourse = async (req, res) => {
    res.json(await enrollmentsDao.findUsersForCourse(req.params.courseId));
  };

  app.get("/api/courses", findAllCourses);
  app.post("/api/courses", createCourse);
  app.get("/api/courses/:courseId", findCourseById);
  app.put("/api/courses/:courseId", updateCourse);
  app.delete("/api/courses/:courseId", deleteCourse);
  app.get("/api/courses/:courseId/users", findUsersForCourse);
};
