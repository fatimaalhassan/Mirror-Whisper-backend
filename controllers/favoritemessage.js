const express = require("express");
const router = express.Router();
const FavoriteMessage = require("../models/FavoriteMessage");
const MotivationMessage = require("../models/MotivationMessage");
// GET /favorites
router.get("/", async (req, res) => {
  try {
    const favorites = await FavoriteMessage.find({ userId: req.user._id }).populate("messageId");
    return res.json(favorites);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});
// POST /favorites
router.post("/", async (req, res) => {
  try {
    const { messageId } = req.body;
    if (!messageId) {
      return res.status(400).json({ error: "messageId is required" });
    }
    const msg = await MotivationMessage.findById(messageId);
    if (!msg) {
      return res.status(404).json({ error: "Motivation message not found" });
    }
    const favorite = await FavoriteMessage.create({
      userId: req.user._id,
      messageId,
    });
    await favorite.populate("messageId");
    return res.status(201).json({ message: "Added to favorites", favorite });
  } catch (error) {
    // duplicate key (unique index)
    if (error.code === 11000) {
      return res.status(400).json({ error: "Message already in favorites" });
    }
    return res.status(500).json({ error: error.message });
  }
});
// DELETE /favorites/:messageId
router.delete("/:messageId", async (req, res) => {
  try {
    const { messageId } = req.params;
    const favorite = await FavoriteMessage.findOneAndDelete({
      userId: req.user._id,
      messageId,
    });
    if (!favorite) {
      return res.status(404).json({ error: "Favorite not found" });
    }
    return res.json({ message: "Removed from favorites", favorite });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});
module.exports = router;










