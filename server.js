const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const cors = require("cors");
const logger = require("morgan");
// Controllers (Routers)
const testJwtRouter = require("./controllers/test-jwt");
const authCtrl = require("./controllers/auth");
const usersCtrl = require("./controllers/users");
const motivationCtrl = require("./controllers/motivation"); // بنضيفه
// Middleware
const verifyToken = require("./middleware/verify-token");
// :white_check_mark: PORT لازم قبل listen
const PORT = process.env.PORT || 3000;
// :white_check_mark: Mongo URI (يدعم الاسمين لو انتي مستخدمه واحد منهم)
const MONGO_URI = process.env.MONGODB_URI || process.env.MONGO_URI;
// Middleware
app.use(cors());
app.use(express.json());
app.use(logger("dev"));
// Public Routes
app.use("/auth", authCtrl);
app.use("/test-jwt", testJwtRouter);
// Protected Routes
app.use(verifyToken);
app.use("/users", usersCtrl);
app.use("/motivation", motivationCtrl);
app.get("/", (req, res) => {
  res.json({ status: "ok", app: "Mirror Motivation API" });
});
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log(`:white_check_mark: Connected to MongoDB: ${mongoose.connection.name}`);
    app.listen(PORT, () => {
      console.log(`:white_check_mark: The express app is ready on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error(":x: MongoDB connection error:", err.message);
    process.exit(1);
  });