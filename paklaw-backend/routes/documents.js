const express  = require("express");
const multer   = require("multer");
const path     = require("path");
const fs       = require("fs");
const Document = require("../models/Document");
const { protect } = require("../middleware/auth");

const router = express.Router();

// Multer config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = "uploads/";
    if (!fs.existsSync(dir)) fs.mkdirSync(dir);
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, unique + path.extname(file.originalname));
  },
});

const fileFilter = (req, file, cb) => {
  const allowed = ["image/jpeg", "image/png", "application/pdf"];
  if (allowed.includes(file.mimetype)) cb(null, true);
  else cb(new Error("Only JPG, PNG, PDF files are allowed."), false);
};

const upload = multer({ storage, fileFilter, limits: { fileSize: 10 * 1024 * 1024 } }); // 10MB

// @route  POST /api/documents/upload
router.post("/upload", protect, upload.single("document"), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: "No file uploaded." });
  }

  const doc = await Document.create({
    user:         req.user._id,
    originalName: req.file.originalname,
    filePath:     req.file.path,
    fileType:     req.file.mimetype,
    fileSize:     req.file.size,
    language:     req.body.language || "english",
    status:       "uploaded",
  });

  res.status(201).json({
    success: true,
    message: "Document uploaded successfully.",
    document: doc,
  });
});

// @route  GET /api/documents
router.get("/", protect, async (req, res) => {
  const docs = await Document.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json({ success: true, count: docs.length, documents: docs });
});

// @route  GET /api/documents/:id
router.get("/:id", protect, async (req, res) => {
  const doc = await Document.findOne({ _id: req.params.id, user: req.user._id });
  if (!doc) return res.status(404).json({ success: false, message: "Document not found." });
  res.json({ success: true, document: doc });
});

// @route  DELETE /api/documents/:id
router.delete("/:id", protect, async (req, res) => {
  const doc = await Document.findOne({ _id: req.params.id, user: req.user._id });
  if (!doc) return res.status(404).json({ success: false, message: "Document not found." });

  // Delete file from disk
  if (fs.existsSync(doc.filePath)) fs.unlinkSync(doc.filePath);
  await doc.deleteOne();

  res.json({ success: true, message: "Document deleted." });
});

module.exports = router;