const express = require("express");
const router = express.Router();
const { privacyPolicyController } = require("../../../controllers/index");

// Routes for Privacy Policy Section
router.post("/create", privacyPolicyController.createPrivacyPolicy); // Create a new privacy policy
router.get("/policy-list", privacyPolicyController.getPrivacyPolicies); // Get all privacy policies
router.get("/policy-list/:id", privacyPolicyController.getPrivacyPolicyById); // Get privacy policy by ID
router.patch("/edit/:id", privacyPolicyController.updatePrivacyPolicy); // Update a specific privacy policy
router.put("/update-published-status/:id", privacyPolicyController.updateIsPublishedStatus); // Update 'isPublished' status
router.delete("/delete/:id", privacyPolicyController.deletePrivacyPolicy); // Delete privacy policy by ID

module.exports = router;
