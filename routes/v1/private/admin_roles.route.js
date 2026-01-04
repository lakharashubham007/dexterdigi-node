const express = require("express");
const {adminRolesController} = require("../../../controllers");

const router = express.Router();

// Create a new admin role
router.post("/", adminRolesController.createAdminRole);

// Get all admin roles
router.get("/", adminRolesController.getAllAdminRoles);

// Get a specific admin role by ID
router.get("/:id", adminRolesController.getAdminRoleById);

// Update an admin role
router.put("/:id", adminRolesController.updateAdminRole);

// Delete an admin role
router.delete("/:id", adminRolesController.deleteAdminRole);

// Get active admin roles
router.get("/active", adminRolesController.getActiveAdminRoles);

module.exports = router;
