
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config();

const connectDB = require("./config/database");

const authRoutes = require("./routes/authRoutes");
const jobRoutes = require("./routes/jobRoutes");
const applicationRoutes = require("./routes/applicationRoutes");

console.log("===== ROUTE CHECK =====");
console.log("authRoutes:", typeof authRoutes);
console.log("jobRoutes:", typeof jobRoutes);
console.log("applicationRoutes:", typeof applicationRoutes);
console.log("=======================");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Serve uploaded resumes
const uploadPath = path.join(__dirname, "uploads");

app.use("/uploads", express.static(uploadPath));

// Test route
app.get("/", (req, res) => {
  res.send("Job Board & ATS Backend is Running Successfully!");
});

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/applications", applicationRoutes);

// Database
connectDB();

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
