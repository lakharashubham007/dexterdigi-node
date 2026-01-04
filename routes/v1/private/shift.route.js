const express = require("express");
const { shiftController } = require("../../../controllers");
const { Authentication, Authorization } = require("../../../middleware");

const router = express.Router();

// ========================== Shift Routes ========================== //

// Create a new shift
router.post("/create-shift", Authentication, Authorization, shiftController.createShift);

// Get all shifts (with optional filters)
router.get("/get-shifts", shiftController.getShifts);

// Get a specific shift by ID
router.get("/get-shift/:id", Authentication, Authorization, shiftController.getShiftById);

// Update a shift
router.patch("/edit-shift/:id", Authentication, Authorization, shiftController.updateShift);

// Update isPublished status only
router.put("/status-shift/:id", Authentication, Authorization, shiftController.updateIsPublishedStatus);

// Delete a shift
router.delete("/delete-shift/:id", Authentication, Authorization, shiftController.deleteShift);

// ========================== Shift Change Request Routes ========================== //

// Create a new shift change request (Employee)
router.post("/create-shift-change-request", Authentication, shiftController.createShiftChangeRequest);

// Get all shift change requests (Admin/Tech Lead)
router.get("/get-shift-change-requests", Authentication, Authorization, shiftController.getShiftChangeRequests);

// Get specific shift change request by ID
router.get("/get-shift-change-request/:id", Authentication, Authorization, shiftController.getShiftChangeRequestById);

// Update status (approve/reject) of shift change request
router.put("/update-shift-change-status/:id", Authentication, Authorization, shiftController.updateShiftChangeRequestStatus);

// Delete a shift change request (Admin/Tech Lead only)
router.delete("/delete-shift-change-request/:id", Authentication, Authorization, shiftController.deleteShiftChangeRequest);

module.exports = router;
