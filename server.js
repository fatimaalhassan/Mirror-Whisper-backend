const dotenv = require("dotenv");
dotenv.config();

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const cors = require("cors");
const logger = require("morgan");

const testJwtRouter = require("./controllers/test-jwt");
const authCtrl = require("./controllers/auth");
const usersCtrl = require("./controllers/user");
const motivationCtrl = require("./controllers/motivationmessage");
const favoriteCtrl = require("./controllers/favoritemessage");

const verifyToken = require("./middleware/verify-token");

const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGODB_URI || process.env.MONGO_URI;

// Middleware
app.use(cors());
app.use(express.json());
app.use(logger("dev"));

// Public routes
app.use("/auth", authCtrl);
app.use("/test-jwt", testJwtRouter);

// Protected routes
app.use(verifyToken);
app.use("/users", usersCtrl);
app.use("/motivation", motivationCtrl);
app.use("/favorites", favoriteCtrl);

// Health check
app.get("/", (req, res) => {
  res.json({ status: "ok", app: "Mirror Motivation API" });
});

// Connect DB then start server
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log(`✅ Connected to MongoDB: ${mongoose.connection.name}`);
    app.listen(PORT, () => {
      console.log(`✅ Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1);
  });



















