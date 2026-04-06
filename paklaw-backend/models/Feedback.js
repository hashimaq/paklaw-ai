const mongoose = require("mongoose");

const feedbackSchema = new mongoose.Schema({
  user:     { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  document: { type: mongoose.Schema.Types.ObjectId, ref: "Document" },
  helpful:  { type: Boolean, required: true },
  comment:  String,
}, { timestamps: true });

module.exports = mongoose.model("Feedback", feedbackSchema);