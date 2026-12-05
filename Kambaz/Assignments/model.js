const mongoose = require("mongoose");

const assignmentSchema = new mongoose.Schema(
  {
    _id: String,
    title: String,
    description: String,
    course: { type: String, ref: "CourseModel" },
    points: Number,
    group: String,
    displayGradeAs: String,
    submissionType: String,
    dueDate: String,
    availableFrom: String,
    availableUntil: String,
  },
  { collection: "assignments" }
);

module.exports = mongoose.model("AssignmentModel", assignmentSchema);
