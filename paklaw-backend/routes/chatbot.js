const express = require("express");
const { protect } = require("../middleware/auth");

const router = express.Router();

// Rule-based answer engine
const RULES = {
  keywords: {
    fir:         ["fir", "first information report", "police report", "case register"],
    bail:        ["bail", "anticipatory", "arrest", "custody"],
    rights:      ["rights", "right to", "lawyer right", "legal right"],
    ppc420:      ["420", "ppc 420", "fraud", "cheating", "dishonestly"],
    notice:      ["legal notice", "notice", "respond to notice", "cancel notice"],
    agreement:   ["agreement", "contract", "sign", "clause"],
    lawyer:      ["lawyer", "advocate", "attorney", "legal help", "hire"],
    disclaimer:  ["replace", "advice", "professional", "verdict", "outcome"],
  },
  answers: {
    fir: "An FIR (First Information Report) is a written document prepared by police when they receive information about a cognizable offence. It is the first step of the criminal justice process in Pakistan. Filing an FIR is free and your right under Section 154 CrPC.",
    bail: "There are two types of bail in Pakistan:\n1. Anticipatory Bail — before arrest, filed at Sessions/High Court.\n2. Regular Bail — after arrest. A lawyer must file the application. Eligibility depends on whether the offence is bailable or non-bailable.",
    rights: "If an FIR is filed against you, your rights include:\n• Right to know charges\n• Right to hire a lawyer\n• Right to remain silent\n• Right to apply for bail\n• Right to challenge a false FIR in High Court",
    ppc420: "PPC Section 420 is 'Cheating and dishonestly inducing delivery of property'. It is a non-bailable, cognizable offence with up to 7 years imprisonment and fine. Commonly used in fraud cases.",
    notice: "A legal notice once sent cannot be cancelled. However, the sender can withdraw the claim, or both parties can settle out of court. Always respond in writing within the deadline given (usually 15–30 days).",
    agreement: "Read every clause before signing. Key things to check: payment terms, duration, penalties, termination clauses. For important agreements, always have a lawyer review before signing.",
    lawyer: "You can find verified lawyers on our 'Find Lawyers' page. Filter by city and case type. Always verify credentials before hiring.",
    disclaimer: "PakLaw AI is an information tool only — not a replacement for a lawyer. We cannot provide legal advice for your specific case or predict outcomes. Always consult a qualified advocate.",
  },
  default: "I can help with general information about FIRs, legal notices, agreements, and basic Pakistani law. Please note I cannot provide legal advice for specific cases. Try asking about: FIR, bail, legal notice, PPC 420, agreements, or finding a lawyer.",
};

const getAnswer = (text) => {
  const lower = text.toLowerCase();
  for (const [key, kws] of Object.entries(RULES.keywords)) {
    if (kws.some(kw => lower.includes(kw))) {
      return RULES.answers[key];
    }
  }
  return RULES.default;
};

// @route  POST /api/chatbot/message
router.post("/message", protect, async (req, res) => {
  const { message } = req.body;

  if (!message || message.trim() === "") {
    return res.status(400).json({ success: false, message: "Message cannot be empty." });
  }

  const answer = getAnswer(message.trim());

  res.json({
    success: true,
    userMessage: message.trim(),
    botReply: answer,
    timestamp: new Date().toISOString(),
  });
});

module.exports = router;