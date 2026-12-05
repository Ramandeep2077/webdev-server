const mongoose = require("mongoose");

const lessonSchema = new mongoose.Schema(
  { _id: String, name: String, title: String, description: String, module: String, items: [String] },
  { _id: false }
);

const moduleSchema = new mongoose.Schema(
  {
    _id: String,
    name: String,
    description: String,
    course: { type: String, ref: "CourseModel" },
    lessons: [lessonSchema],
  },
  { collection: "modules" }
);

module.exports = mongoose.model("ModuleModel", moduleSchema);
