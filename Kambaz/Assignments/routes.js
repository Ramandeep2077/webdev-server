const dao = require("./dao");

module.exports = function AssignmentRoutes(app) {
  const findAssignmentsForCourse = async (req, res) => {
    res.json(await dao.findAssignmentsForCourse(req.params.courseId));
  };

  const findAssignmentById = async (req, res) => {
    const assignment = await dao.findAssignmentById(req.params.assignmentId);
    if (!assignment) return res.status(404).json({ message: "Assignment not found" });
    res.json(assignment);
  };

  const createAssignmentForCourse = async (req, res) => {
    const assignment = { ...req.body, course: req.params.courseId };
    res.json(await dao.createAssignment(assignment));
  };

  const updateAssignment = async (req, res) => {
    const { assignmentId } = req.params;
    await dao.updateAssignment(assignmentId, req.body);
    res.json(await dao.findAssignmentById(assignmentId));
  };

  const deleteAssignment = async (req, res) => {
    res.json(await dao.deleteAssignment(req.params.assignmentId));
  };

  app.get("/api/courses/:courseId/assignments", findAssignmentsForCourse);
  app.post("/api/courses/:courseId/assignments", createAssignmentForCourse);
  app.get("/api/assignments/:assignmentId", findAssignmentById);
  app.put("/api/assignments/:assignmentId", updateAssignment);
  app.delete("/api/assignments/:assignmentId", deleteAssignment);
  // Nested aliases.
  app.put("/api/courses/:courseId/assignments/:assignmentId", updateAssignment);
  app.delete("/api/courses/:courseId/assignments/:assignmentId", deleteAssignment);
};
