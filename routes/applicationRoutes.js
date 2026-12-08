
const express = require("express");
const router = express.Router();

const controller = require("../controllers/applicationController");
const { protect, authorize } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

// Applicant routes
router.post(
  "/",
  protect,
  authorize("applicant"),
  upload.single("resume"),
  controller.applyForJob
);

router.get(
  "/my",
  protect,
  authorize("applicant"),
  controller.getMyApplications
);

// Recruiter routes
router.get(
  "/job/:jobId",
  protect,
  authorize("recruiter"),
  controller.getJobApplications
);

router.put(
  "/:id/status",
  protect,
  authorize("recruiter"),
  controller.updateApplicationStatus
);

module.exports = router;
