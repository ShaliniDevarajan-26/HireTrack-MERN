
const express = require("express");
const router = express.Router();

const {
  createJob,
  getJobs,
  getJobById,
  updateJob,
  deleteJob,
} = require("../controllers/jobController");

const {
  protect,
  authorize,
} = require("../middleware/authMiddleware");

// Get all jobs - Public
router.get("/", getJobs);

// Get single job - Public
router.get("/:id", getJobById);

// Create job - Recruiter only
router.post("/", protect, authorize("recruiter"), createJob);

// Update job - Recruiter only
router.put("/:id", protect, authorize("recruiter"), updateJob);

// Delete job - Recruiter only
router.delete("/:id", protect, authorize("recruiter"), deleteJob);

module.exports = router;
