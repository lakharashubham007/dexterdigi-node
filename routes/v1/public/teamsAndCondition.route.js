const express = require("express");
const router = express.Router();
const { termsAndConditionsController } = require("../../../controllers/index");

// Routes for Terms and Conditions Section
router.post("/create", termsAndConditionsController.createTermsAndConditions); // Create a new terms and conditions
router.get("/terms-list", termsAndConditionsController.getTermsAndConditions); // Get all terms and conditions
router.get("/terms-list/:id", termsAndConditionsController.getTermsAndConditionsById); // Get terms and conditions by ID
router.patch("/edit/:id", termsAndConditionsController.updateTermsAndConditions); // Update a specific terms and conditions
router.put("/update-published-status/:id", termsAndConditionsController.updateIsPublishedStatus); // Update 'isPublished' status
router.delete("/delete/:id", termsAndConditionsController.deleteTermsAndConditions); // Delete terms and conditions by ID

module.exports = router;
