const express = require("express");
const router = express.Router();

const FAVORITES = [];



router.get("/", (req, res) => {
  res.json(FAVORITES);
});


router.post("/", (req, res) => {
  const { message } = req.body;

  if (!message) {
    return res.status(400).json({ error: "Message is required" });
  }

  if (FAVORITES.includes(message)) {
    return res.status(400).json({ error: "Message already in favorites" });
  }

  FAVORITES.push(message);
  res.status(201).json({ message: "Added to favorites", favorites: FAVORITES });
});


router.delete("/", (req, res) => {
  const { message } = req.body;

  const index = FAVORITES.indexOf(message);
  if (index === -1) {
    return res.status(404).json({ error: "Message not found" });
  }

  FAVORITES.splice(index, 1);
  res.json({ message: "Removed from favorites", favorites: FAVORITES });
});

module.exports = router;
