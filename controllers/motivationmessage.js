const express = require("express");
const router = express.Router();
const MotivationMessage = require("../models/motivationmessage");
const FavoriteMessage = require("../models/favoritemessage");

// GET /motivation/random
router.get("/random", async (req, res) => {
  try {
    const filter = { isActive: true, language: "en" };
    const count = await MotivationMessage.countDocuments(filter);
    if (count === 0) {
      return res.status(404).json({ message: "No motivation messages found" });
    }
    const randomIndex = Math.floor(Math.random() * count);
    const msg = await MotivationMessage.findOne(filter)
      .skip(randomIndex)
      .select("text");
    return res.json({ message: msg.text });
  } catch (err) {
    return res.status(500).json({ message: "Server error", error: err.message });
  }
});
module.exports = router;







