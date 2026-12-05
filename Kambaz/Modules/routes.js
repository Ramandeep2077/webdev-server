const dao = require("./dao");

module.exports = function ModuleRoutes(app) {
  const findModulesForCourse = async (req, res) => {
    res.json(await dao.findModulesForCourse(req.params.courseId));
  };

  const createModuleForCourse = async (req, res) => {
    const module = { ...req.body, course: req.params.courseId };
    res.json(await dao.createModule(module));
  };

  const updateModule = async (req, res) => {
    const { moduleId } = req.params;
    const status = await dao.updateModule(moduleId, req.body);
    res.json(status);
  };

  const deleteModule = async (req, res) => {
    res.json(await dao.deleteModule(req.params.moduleId));
  };

  app.get("/api/courses/:courseId/modules", findModulesForCourse);
  app.post("/api/courses/:courseId/modules", createModuleForCourse);
  app.put("/api/modules/:moduleId", updateModule);
  app.delete("/api/modules/:moduleId", deleteModule);
  // Nested aliases for clients that address modules under their course.
  app.put("/api/courses/:courseId/modules/:moduleId", updateModule);
  app.delete("/api/courses/:courseId/modules/:moduleId", deleteModule);
};
