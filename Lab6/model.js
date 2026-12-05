const mongoose = require("mongoose");

const todoSchema = new mongoose.Schema(
  {
    _id: String,
    title: { type: String, required: true },
    description: String,
    completed: { type: Boolean, default: false },
    dueDate: String,
  },
  { collection: "todos", toJSON: { virtuals: true }, toObject: { virtuals: true } }
);

module.exports = mongoose.model("TodoModel", todoSchema);
