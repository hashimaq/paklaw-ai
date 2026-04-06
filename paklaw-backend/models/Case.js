const mongoose = require("mongoose");

const caseSchema = new mongoose.Schema({
  caseId:   { type: String, required: true, unique: true },
  type:     { type: String, enum: ["FIR", "Legal Notice", "Agreement"], required: true },
  title:    String,
  city:     String,
  year:     Number,
  outcome:  { type: String, enum: ["Acquitted", "Settled", "Resolved in Court", "Bail Granted", "Arbitration", "Ongoing"] },
  summary:  String,
  duration: String,
  sections: [String],
  similarityScore: Number,
  isAnonymized: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model("Case", caseSchema);