const express = require("express");
const cors = require("cors");
const path = require("path");
const dotenv = require("dotenv");
const crypto = require("node:crypto");
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const transactionRoutes = require("./routes/transactionRoutes");
const budgetRoutes = require("./routes/budgetRoutes");

dotenv.config({ path: path.resolve(__dirname, ".env") });
const app = express();
const allowedOrigins = new Set([
  "https://smart-expense-tracker-megaraj.vercel.app",
  "https://smart-expense-tracker-dun-zeta.vercel.app",
  "https://smart-expense-tracker-git-main-megaraj.vercel.app",
  "http://localhost:5173",
  "http://127.0.0.1:5173",
]);

app.use(cors({ origin(origin, callback) {
  callback(null, !origin || allowedOrigins.has(origin));
}}));
app.use(express.json({ limit: "16kb" }));
app.get("/", (_req, res) => res.send("Smart Expense Tracker Backend Running"));
app.get("/health", (_req, res) => {
  const connected = mongoose.connection.readyState === 1;
  res.status(connected ? 200 : 503).json({ status: connected ? "ok" : "unavailable", database: connected ? "connected" : "disconnected" });
});

// Each browser holds a random, unguessable key. Only its hash is stored in Atlas.
app.use("/api", (req, res, next) => {
  const key = req.get("X-Tracker-Key") || "";
  if (!/^[a-f0-9]{64}$/i.test(key)) {
    return res.status(401).json({ success: false, message: "A valid browser tracker key is required." });
  }
  req.owner = crypto.createHash("sha256").update(key).digest("hex");
  res.setHeader("Cache-Control", "no-store");
  next();
});
app.use("/api/transactions", transactionRoutes);
app.use("/api/budget", budgetRoutes);
app.use((err, _req, res, _next) => {
  if (err.type === "entity.parse.failed") return res.status(400).json({ success: false, message: "Invalid JSON." });
  res.status(500).json({ success: false, message: "Request failed." });
});

const PORT = process.env.PORT || 5000;
connectDB().then(() => {
  app.listen(PORT, "0.0.0.0", () => console.log("Server listening on port " + PORT));
}).catch(error => {
  // Do not print connection strings or credential-bearing errors.
  console.error("Database initialization failed:", error.name);
  process.exit(1);
});
