const express = require("express");
const { designationController } = require("../../../controllers");
const { Authentication, Authorization } = require("../../../middleware");

const router = express.Router();

// Create a new designation
router.post("/create-designation", Authentication, Authorization, designationController.createDesignation);

// Get all designations (with optional filters)
router.get("/get-designations", designationController.getDesignations);

// Get a specific designation by ID
router.get("/get-designation/:id", Authentication, Authorization, designationController.getDesignationById);

// Update a designation
router.patch("/edit-designation/:id", Authentication, Authorization, designationController.updateDesignation);

// Update isPublished status only
router.put("/status-designation/:id", Authentication, Authorization, designationController.updateIsPublishedStatus);

// Delete a designation
router.delete("/delete-designation/:id", Authentication, Authorization, designationController.deleteDesignation);

module.exports = router;
