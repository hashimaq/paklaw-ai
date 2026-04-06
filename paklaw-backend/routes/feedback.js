const express  = require("express");
const Feedback = require("../models/Feedback");
const { protect } = require("../middleware/auth");

const router = express.Router();

// @route  POST /api/feedback
router.post("/", protect, async (req, res) => {
  const { documentId, helpful, comment } = req.body;

  if (helpful === undefined) {
    return res.status(400).json({ success: false, message: "Please provide helpful (true/false)." });
  }

  const fb = await Feedback.create({
    user:     req.user._id,
    document: documentId || null,
    helpful,
    comment:  comment || "",
  });

  res.status(201).json({ success: true, message: "Feedback submitted. Thank you!", feedback: fb });
});

module.exports = router;