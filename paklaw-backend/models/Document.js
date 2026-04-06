const mongoose = require("mongoose");

const documentSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  originalName: String,
  filePath:     String,
  fileType:     String, // image/jpeg, application/pdf
  fileSize:     Number,

  // AI Results
  status: {
    type: String,
    enum: ["uploaded", "processing", "done", "failed"],
    default: "uploaded",
  },
  docType: {
    type: String,
    enum: ["FIR", "Legal Notice", "Agreement", "Unknown"],
    default: "Unknown",
  },
  confidence:     Number,
  extractedText:  String,
  extractedFields: { type: Map, of: String },

  summaryEn: String,
  summaryUr: String,

  language: {
    type: String,
    enum: ["english", "urdu", "both"],
    default: "english",
  },
}, { timestamps: true });

module.exports = mongoose.model("Document", documentSchema);