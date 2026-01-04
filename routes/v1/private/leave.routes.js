const express = require("express");
const { leaveController } = require("../../../controllers");
const { Authentication, Authorization } = require("../../../middleware");

const router = express.Router();

// Create a new leave
router.post("/create-leave", Authentication, Authorization, leaveController.createLeave);

// Get all leaves (with optional filter by employeeId)
router.get("/get-leaves",  leaveController.getAllLeaves);

// Get a specific leave by ID
router.get("/get-leave/:id", Authentication, Authorization, leaveController.getLeaveById);

// Update a specific leave by ID
router.put("/edit-leave/:id", Authentication, Authorization, leaveController.updateLeave);

// Delete a specific leave by ID
router.delete("/delete-leave/:id", Authentication, Authorization, leaveController.deleteLeave);

// Get leave summary (total, taken, remaining)
router.get("/leave-summary", Authentication, Authorization, leaveController.getLeaveSummary);

router.get("/dashboard-summary",Authentication, Authorization, leaveController.getDashboardSummary);

router.post("/export",Authentication, Authorization, leaveController.exportLeaveReport);

module.exports = router;
