const express = require("express");
const Lawyer  = require("../models/Lawyer");

const router = express.Router();

// @route  GET /api/lawyers
router.get("/", async (req, res) => {
  const query = { isActive: true };
  if (req.query.city && req.query.city !== "All Cities") query.city = req.query.city;
  if (req.query.type && req.query.type !== "All Types")  query.caseTypes = req.query.type;

  const lawyers = await Lawyer.find(query).sort({ rating: -1 });
  res.json({ success: true, count: lawyers.length, lawyers });
});

// @route  GET /api/lawyers/:id
router.get("/:id", async (req, res) => {
  const lawyer = await Lawyer.findById(req.params.id);
  if (!lawyer) return res.status(404).json({ success: false, message: "Lawyer not found." });
  res.json({ success: true, lawyer });
});

module.exports = router;