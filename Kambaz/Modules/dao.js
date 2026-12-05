const { randomUUID } = require("crypto");
const model = require("./model");

const findModulesForCourse = (courseId) => model.find({ course: courseId });
const createModule = (module) => {
  const { _id, ...rest } = module;
  return model.create({ ...rest, _id: randomUUID() });
};
const updateModule = (moduleId, module) => {
  const { _id, ...updates } = module;
  return model.updateOne({ _id: moduleId }, { $set: updates });
};
const deleteModule = (moduleId) => model.deleteOne({ _id: moduleId });
const deleteModulesForCourse = (courseId) => model.deleteMany({ course: courseId });

module.exports = { findModulesForCourse, createModule, updateModule, deleteModule, deleteModulesForCourse };
