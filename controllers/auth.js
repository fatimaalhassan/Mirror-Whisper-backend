const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs"); 
const User = require("../models/User");
function signToken(user) {
  const payload = { _id: user._id.toString(), username: user.username };
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "7d" });
}
// POST /auth/sign-up
router.post("/sign-up", async (req, res) => {
  try {
    const { username, password } = req.body;
    // Required fields
    if (!username || !password) {
      return res.status(400).json({ err: "Username and password are required" });
    }
    const u = String(username).trim();
    const userInDatabase = await User.findOne({ username: u });
    if (userInDatabase) {
      return res.status(409).json({ err: "Username already exists" });
    }
    const hashedPassword = bcrypt.hashSync(password, 10);
    const newUser = await User.create({ username: u, hashedPassword });
    const token = signToken(newUser);
    return res.status(201).json({ token, user: newUser });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ err: "Something went wrong!" });
  }
});
// POST /auth/sign-in
router.post("/sign-in", async (req, res) => {
  try {
    const { username, password } = req.body;
    // Required fields
    if (!username || !password) {
      return res.status(400).json({ err: "Username and password are required" });
    }
    const u = String(username).trim();
    const userInDatabase = await User.findOne({ username: u });
    if (!userInDatabase) {
      return res.status(401).json({ err: "Username or Password is invalid" });
    }
    const validPassword = bcrypt.compareSync(password, userInDatabase.hashedPassword);
    if (!validPassword) {
      return res.status(401).json({ err: "Username or Password is invalid" });
    }
    const token = signToken(userInDatabase);
    return res.json({ token, user: userInDatabase });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ err: "Invalid Username or Password" });
  }
});
module.exports = router;










