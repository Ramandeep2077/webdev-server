const model = require("./model");

const findCoursesForUser = async (userId) => {
  const enrollments = await model.find({ user: userId }).populate("course");
  return enrollments.map((enrollment) => enrollment.course).filter(Boolean);
};
const findUsersForCourse = async (courseId) => {
  const enrollments = await model.find({ course: courseId }).populate("user");
  return enrollments.map((enrollment) => enrollment.user).filter(Boolean);
};
const enrollUserInCourse = (userId, courseId) =>
  model.findOneAndUpdate(
    { _id: `${userId}-${courseId}` },
    { $setOnInsert: { user: userId, course: courseId, enrollmentDate: new Date(), status: "ENROLLED" } },
    { upsert: true, new: true }
  );
const unenrollUserFromCourse = (userId, courseId) => model.deleteOne({ user: userId, course: courseId });
const unenrollAllUsersFromCourse = (courseId) => model.deleteMany({ course: courseId });
const unenrollUserFromAllCourses = (userId) => model.deleteMany({ user: userId });

module.exports = {
  findCoursesForUser,
  findUsersForCourse,
  enrollUserInCourse,
  unenrollUserFromCourse,
  unenrollAllUsersFromCourse,
  unenrollUserFromAllCourses,
};
