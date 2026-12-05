const { randomUUID } = require("crypto");
const model = require("./model");

const findAllCourses = () => model.find();
const findCourseById = (courseId) => model.findById(courseId);
const createCourse = (course) => {
  const { _id, ...rest } = course;
  return model.create({ ...rest, _id: randomUUID() });
};
const updateCourse = (courseId, course) => {
  const { _id, ...updates } = course;
  return model.updateOne({ _id: courseId }, { $set: updates });
};
const deleteCourse = (courseId) => model.deleteOne({ _id: courseId });

module.exports = { findAllCourses, findCourseById, createCourse, updateCourse, deleteCourse };
