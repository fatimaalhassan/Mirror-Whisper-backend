const express = require("express");
const router = express.Router();

const MotivationMessage = require("../models/MotivationMessage");

// ✅ GET /motivation/random
router.get("/random", async (req, res) => {
  try {
    const filter = { isActive: true, language: "en" };
    const count = await MotivationMessage.countDocuments(filter);

    if (count === 0) {
      return res.status(404).json({ error: "No motivation messages found" });
    }

    const randomIndex = Math.floor(Math.random() * count);

    const msg = await MotivationMessage.findOne(filter)
      .skip(randomIndex)
      .select("_id text");

    return res.json({ message: msg }); // { message: { _id, text } }
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// ✅ GET /motivation/mine  
router.get("/mine", async (req, res) => {
  try {
    const myMsgs = await MotivationMessage.find({ author: req.user._id })
      .sort({ createdAt: -1 })
      .select("_id text createdAt updatedAt");
    return res.json(myMsgs);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// ✅ POST /motivation  
router.post("/", async (req, res) => {
  try {
    const { text } = req.body;
    if (!text || !text.trim()) {
      return res.status(400).json({ error: "text is required" });
    }

    const created = await MotivationMessage.create({
      text: text.trim(),
      author: req.user._id,
      language: "en",
      isActive: true,
    });

    return res.status(201).json(created);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// ✅ PUT /motivation/:id  
router.put("/:id", async (req, res) => {
  try {
    const { text } = req.body;

    const msg = await MotivationMessage.findOne({ _id: req.params.id, author: req.user._id });
    if (!msg) return res.status(404).json({ error: "Message not found" });

    if (text !== undefined) msg.text = String(text).trim();
    await msg.save();

    return res.json(msg);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// ✅ DELETE /motivation/:id 
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await MotivationMessage.findOneAndDelete({
      _id: req.params.id,
      author: req.user._id,
    });

    if (!deleted) return res.status(404).json({ error: "Message not found" });

    return res.json({ message: "Deleted", deleted });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

module.exports = router;
