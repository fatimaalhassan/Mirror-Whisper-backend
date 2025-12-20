const express = require("express");
const router = express.Router();
const MESSAGES = [
  "Every step I take, I’m getting closer to the life I deserve.",
  "You are capable of more than you know.",
  "Small steps today lead to big changes tomorrow.",
  "Your effort matters. Keep going.",
  "Be proud of how far you’ve come."
];
// GET /motivation/random  (Protected لأننا حاطينه تحت verifyToken في server.js)
router.get("/random", (req, res) => {
  const i = Math.floor(Math.random() * MESSAGES.length);
  res.json({ message: MESSAGES[i] });
});
module.exports = router;










