const { randomUUID } = require("crypto");
const model = require("./model");

const findAssignmentsForCourse = (courseId) => model.find({ course: courseId });
const findAssignmentById = (assignmentId) => model.findById(assignmentId);
const createAssignment = (assignment) => {
  const { _id, ...rest } = assignment;
  return model.create({ ...rest, _id: randomUUID() });
};
const updateAssignment = (assignmentId, assignment) => {
  const { _id, ...updates } = assignment;
  return model.updateOne({ _id: assignmentId }, { $set: updates });
};
const deleteAssignment = (assignmentId) => model.deleteOne({ _id: assignmentId });
const deleteAssignmentsForCourse = (courseId) => model.deleteMany({ course: courseId });

module.exports = {
  findAssignmentsForCourse,
  findAssignmentById,
  createAssignment,
  updateAssignment,
  deleteAssignment,
  deleteAssignmentsForCourse,
};
