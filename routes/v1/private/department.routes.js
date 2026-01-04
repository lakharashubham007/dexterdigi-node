const express = require("express");
const { departmentController } = require("../../../controllers");
const { Authentication, Authorization } = require("../../../middleware");

const router = express.Router();

// Create a new department
router.post("/create-department",Authentication,Authorization,departmentController.createDepartment);

// Get all departments (with optional filters)
router.get("/get-departments", departmentController.getDepartments);

// Get a specific department by ID
router.get("/get-department/:id",Authentication,Authorization,departmentController.getDepartmentById);

// Update a department
router.patch("/edit-department/:id",Authentication,Authorization,departmentController.updateDepartment);

// Update isPublished status only
router.put("/status-department/:id",Authentication,Authorization,departmentController.updateIsPublishedStatus);

// Delete a department
router.delete("/delete-department/:id",Authentication,Authorization,departmentController.deleteDepartment);

module.exports = router;
