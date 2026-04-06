const express = require("express");
const Case    = require("../models/Case");

const router = express.Router();

// @route  GET /api/cases
router.get("/", async (req, res) => {
  const query = { isAnonymized: true };
  if (req.query.type    && req.query.type    !== "All")          query.type    = req.query.type;
  if (req.query.outcome && req.query.outcome !== "All Outcomes") query.outcome = req.query.outcome;

  const cases = await Case.find(query).sort({ createdAt: -1 });
  res.json({ success: true, count: cases.length, cases });
});

// @route  GET /api/cases/:id
router.get("/:id", async (req, res) => {
  const c = await Case.findById(req.params.id);
  if (!c) return res.status(404).json({ success: false, message: "Case not found." });
  res.json({ success: true, case: c });
});

module.exports = router;