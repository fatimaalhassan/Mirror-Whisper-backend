const express = require("express");
const router = express.Router();
const FavoriteMessage = require("../models/favoritemessage");
const motivationMessage = require("../models/motivationmessage");

router.get("/", async (req, res) => {
  try {
    const favorites = await FavoriteMessage.find({ userId: req.user._id }).populate("messageId");
    res.json(favorites);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const { messageId } = req.body;

    if (!messageId) {
      return res.status(400).json({ error: "messageId is required" });
    }

    const existing = await FavoriteMessage.findOne({ userId: req.user._id, messageId });
    if (existing) {
      return res.status(400).json({ error: "Message already in favorites" });
    }

    const favorite = await FavoriteMessage.create({
      userId: req.user._id,
      messageId
    });

    await favorite.populate("messageId");
    res.status(201).json({ message: "Added to favorites", favorite });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete("/:messageId", async (req, res) => {
  try {
    const { messageId } = req.params;

    const favorite = await FavoriteMessage.findOneAndDelete({
      userId: req.user._id,
      messageId
    });

    if (!favorite) {
      return res.status(404).json({ error: "Favorite not found" });
    }

    res.json({ message: "Removed from favorites", favorite });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
