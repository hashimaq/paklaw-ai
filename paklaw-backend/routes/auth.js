const express = require("express");
const jwt     = require("jsonwebtoken");
const User    = require("../models/User");
const { protect } = require("../middleware/auth");

const router = express.Router();

const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE });

// @route  POST /api/auth/register
router.post("/register", async (req, res) => {
  const { name, email, password, userType, consent } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ success: false, message: "Please provide name, email and password." });
  }

  const existing = await User.findOne({ email });
  if (existing) {
    return res.status(400).json({ success: false, message: "Email already registered." });
  }

  const user = await User.create({ name, email, password, userType, consentGiven: consent });
  const token = signToken(user._id);

  res.status(201).json({
    success: true,
    message: "Account created successfully.",
    token,
    user: { id: user._id, name: user.name, email: user.email, userType: user.userType },
  });
});

// @route  POST /api/auth/login
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ success: false, message: "Please provide email and password." });
  }

  const user = await User.findOne({ email }).select("+password");
  if (!user || !(await user.matchPassword(password))) {
    return res.status(401).json({ success: false, message: "Invalid email or password." });
  }

  const token = signToken(user._id);

  res.json({
    success: true,
    message: "Login successful.",
    token,
    user: { id: user._id, name: user.name, email: user.email, userType: user.userType },
  });
});

// @route  GET /api/auth/me
router.get("/me", protect, async (req, res) => {
  res.json({ success: true, user: req.user });
});

module.exports = router;