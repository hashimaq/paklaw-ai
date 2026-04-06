const mongoose = require("mongoose");

const lawyerSchema = new mongoose.Schema({
  name:          { type: String, required: true },
  city:          { type: String, required: true },
  specialization:{ type: String, required: true },
  caseTypes:     [{ type: String, enum: ["fir", "notice", "agreement"] }],
  experience:    Number,
  rating:        { type: Number, default: 0, min: 0, max: 5 },
  reviewCount:   { type: Number, default: 0 },
  phone:         String,
  languages:     [String],
  badge:         { type: String, enum: ["Verified", "Top Rated", "Senior Counsel"], default: "Verified" },
  isActive:      { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model("Lawyer", lawyerSchema);