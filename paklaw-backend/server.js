require("dotenv").config();
require("express-async-errors");

const express = require("express");
const cors    = require("cors");
const path    = require("path");
const connectDB     = require("./config/db");
const errorHandler  = require("./middleware/errorHandler");

const app = express();

// Connect DB
connectDB();

// Middleware
app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes
app.use("/api/auth",      require("./routes/auth"));
app.use("/api/documents", require("./routes/documents"));
app.use("/api/ai",        require("./routes/ai"));
app.use("/api/chatbot",   require("./routes/chatbot"));
app.use("/api/lawyers",   require("./routes/lawyers"));
app.use("/api/cases",     require("./routes/cases"));
app.use("/api/feedback",  require("./routes/feedback"));

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "PakLaw API running" });
});

// Error handler (must be last)
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ PakLaw server running on port ${PORT}`));