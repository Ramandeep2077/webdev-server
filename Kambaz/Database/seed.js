// Inserts the JSON seed data into any collection that is currently empty.
// Runs automatically on server start; also available as `npm run seed`.
const UserModel = require("../Users/model");
const CourseModel = require("../Courses/model");
const ModuleModel = require("../Modules/model");
const AssignmentModel = require("../Assignments/model");
const EnrollmentModel = require("../Enrollments/model");
const TodoModel = require("../../Lab6/model");
const QuizModel = require("../Quizzes/model");

const seeds = [
  [UserModel, require("./users.json")],
  [CourseModel, require("./courses.json")],
  [ModuleModel, require("./modules.json")],
  [AssignmentModel, require("./assignments.json")],
  [EnrollmentModel, require("./enrollments.json")],
  [TodoModel, require("./todos.json")],
  [QuizModel, require("./quizzes.json")],
];

module.exports = async function seedDatabase() {
  for (const [model, docs] of seeds) {
    if ((await model.estimatedDocumentCount()) === 0) {
      await model.insertMany(docs);
      console.log(`Seeded ${docs.length} documents into ${model.collection.name}`);
    }
  }
};

if (require.main === module) {
  require("dotenv/config");
  const mongoose = require("mongoose");
  const uri = process.env.DATABASE_CONNECTION_STRING || "mongodb://127.0.0.1:27017/kambaz";
  mongoose
    .connect(uri)
    .then(() => module.exports())
    .then(() => mongoose.disconnect())
    .catch((err) => {
      console.error(err);
      process.exit(1);
    });
}
