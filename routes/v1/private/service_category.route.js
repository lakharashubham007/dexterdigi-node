const express = require("express");
const {serviceCategoryController} = require("../../../controllers");

const router = express.Router();

// Create a new service category
router.post("/", serviceCategoryController.createServiceCategory);

// Get all service categories
router.get("/", serviceCategoryController.getAllServiceCategories);

// Get service category by ID
router.get("/:id", serviceCategoryController.getServiceCategoryById);

// Update a service category
router.put("/:id", serviceCategoryController.updateServiceCategory);

// Delete a service category
router.delete("/:id", serviceCategoryController.deleteServiceCategory);

module.exports = router;
