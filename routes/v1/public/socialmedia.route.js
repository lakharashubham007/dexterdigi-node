const express = require("express");
const router = express.Router();
const { socialMediaController } = require("../../../controllers/index");

// Routes for Social Media Section
router.post("/create", socialMediaController.createSocialMediaSection); 
router.get("/social-media-link-list", socialMediaController.getSocialMediaSections); 
router.get("/social-media-link-list/:id", socialMediaController.getSocialMediaSectionById);
router.patch("/edit/:id", socialMediaController.updateSocialMediaSection); 
router.put("/update-published-status/:id", socialMediaController.updateIsPublishedStatus); 
router.delete("/delete/:id", socialMediaController.deleteSocialMediaSection); 

module.exports = router;
