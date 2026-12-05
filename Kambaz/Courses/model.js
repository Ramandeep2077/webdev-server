const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema(
  {
    _id: String,
    name: String,
    number: String,
    courseNumber: String,
    subtitle: String,
    description: String,
    department: String,
    credits: Number,
    term: String,
    startDate: String,
    endDate: String,
    image: String,
    author: String,
  },
  { collection: "courses" }
);

module.exports = mongoose.model("CourseModel", courseSchema);
