const express  = require("express");
const axios    = require("axios");
const Document = require("../models/Document");
const { protect } = require("../middleware/auth");

const router = express.Router();
const FASTAPI = process.env.FASTAPI_URL || "http://localhost:8000";

// @route  POST /api/ai/analyze/:docId
// Sends document to FastAPI for OCR + classification
router.post("/analyze/:docId", protect, async (req, res) => {
  const doc = await Document.findOne({ _id: req.params.docId, user: req.user._id });
  if (!doc) return res.status(404).json({ success: false, message: "Document not found." });

  // Mark as processing
  doc.status = "processing";
  await doc.save();

  try {
    // Call FastAPI service
    const response = await axios.post(`${FASTAPI}/analyze`, {
      file_path: doc.filePath,
      file_type: doc.fileType,
      language:  doc.language,
    });

    const result = response.data;

    // Save results back
    doc.status          = "done";
    doc.docType         = result.doc_type       || "Unknown";
    doc.confidence      = result.confidence     || 0;
    doc.extractedText   = result.extracted_text || "";
    doc.extractedFields = result.fields         || {};
    doc.summaryEn       = result.summary_en     || "";
    doc.summaryUr       = result.summary_ur     || "";
    await doc.save();

    res.json({ success: true, message: "Analysis complete.", document: doc });

  } catch (err) {
    doc.status = "failed";
    await doc.save();
    console.error("FastAPI error:", err.message);
    res.status(500).json({ success: false, message: "AI processing failed. Please try again." });
  }
});

// @route  GET /api/ai/result/:docId
router.get("/result/:docId", protect, async (req, res) => {
  const doc = await Document.findOne({ _id: req.params.docId, user: req.user._id });
  if (!doc) return res.status(404).json({ success: false, message: "Document not found." });
  res.json({ success: true, document: doc });
});

module.exports = router;