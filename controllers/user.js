const express = require("express");
const router = express.Router();
const User = require("../models/User");
// GET /users
router.get("/", async (req, res) => {
  try {
    const users = await User.find({}, "username");
    return res.json(users);
  } catch (err) {
    return res.status(500).json({ err: err.message });
  }
});
// GET /users/current-user
router.get("/current-user", async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("_id username createdAt");
    return res.json(user);
  } catch (err) {
    return res.status(500).json({ err: err.message });
  }
});
// GET /users/:id
router.get("/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("_id username createdAt");
    return res.json(user);
  } catch (err) {
    return res.status(500).json({ err: err.message });
  }
});
module.exports = router;
