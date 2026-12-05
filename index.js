require("dotenv/config");
const express = require("express");
const cors = require("cors");
const session = require("express-session");
const mongoose = require("mongoose");

const Lab5Routes = require("./Lab5/routes");
const Lab6Routes = require("./Lab6/routes");
const UserRoutes = require("./Kambaz/Users/routes");
const CourseRoutes = require("./Kambaz/Courses/routes");
const ModuleRoutes = require("./Kambaz/Modules/routes");
const AssignmentRoutes = require("./Kambaz/Assignments/routes");
const QuizRoutes = require("./Kambaz/Quizzes/routes");
const QuizAttemptRoutes = require("./Kambaz/QuizAttempts/routes");
const seedDatabase = require("./Kambaz/Database/seed");

const PORT = process.env.PORT || 4000;
const CONNECTION_STRING = process.env.DATABASE_CONNECTION_STRING || "mongodb://127.0.0.1:27017/kambaz";
const isProduction = process.env.SERVER_ENV === "production";

mongoose
  .connect(CONNECTION_STRING)
  .then(async () => {
    console.log(`Connected to MongoDB database "${mongoose.connection.name}"`);
    await seedDatabase();
  })
  .catch((err) => console.error("MongoDB connection error:", err.message));

const app = express();

// CLIENT_URL may hold several comma-separated origins.
const allowedOrigins = [
  ...(process.env.CLIENT_URL || "").split(",").map((url) => url.trim().replace(/\/$/, "")),
  "http://localhost:3000",
].filter(Boolean);

app.use(
  cors({
    credentials: true,
    origin: (origin, callback) => {
      // Allow non-browser clients, configured origins, and Vercel preview deployments.
      if (!origin || allowedOrigins.includes(origin) || /\.vercel\.app$/.test(origin)) {
        return callback(null, true);
      }
      callback(null, false);
    },
  })
);

const sessionOptions = {
  secret: process.env.SESSION_SECRET || "kambaz",
  resave: false,
  saveUninitialized: false,
};
if (isProduction) {
  app.set("trust proxy", 1);
  sessionOptions.proxy = true;
  sessionOptions.cookie = {
    sameSite: "none",
    secure: true,
    ...(process.env.SERVER_URL ? { domain: process.env.SERVER_URL } : {}),
  };
}
app.use(session(sessionOptions));
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Welcome to the Kambaz server", mongo: mongoose.connection.readyState === 1 });
});

Lab5Routes(app);
Lab6Routes(app);
UserRoutes(app);
CourseRoutes(app);
ModuleRoutes(app);
AssignmentRoutes(app);
QuizRoutes(app);
QuizAttemptRoutes(app);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: err.message });
});

app.listen(PORT, () => {
  console.log(`Kambaz server listening on port ${PORT}`);
});
