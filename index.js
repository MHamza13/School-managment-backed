const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const path = require("path");
const fs = require("fs");

const app = express();
const Routes = require("./routes/route.js");

dotenv.config();

const PORT = process.env.PORT || 6000;

// Uploads folder check
const uploadDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
  console.log("✅ 'uploads' folder created successfully.");
}

// Middlewares
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));
app.use(cors());

// Static Images Serve
app.use("/uploads", express.static(uploadDir));

// =========================================================
// 👇 1. DIST FOLDER (FRONTEND) STATIC FILES SERVE KARNA 👇
// =========================================================

// Database Connection
mongoose
  .connect(process.env.MONGO_URL, {})
  .then(() => {
    console.log("✅ Connected to MongoDB");
  })
  .catch((err) => {
    console.error("❌ NOT CONNECTED TO MongoDB", err);
  });

app.use("/", Routes);

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server started at port no. ${PORT}`);
  console.log(`📂 Image Upload Path: ${uploadDir}`);
});
