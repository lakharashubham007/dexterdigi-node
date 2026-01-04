const express = require("express");
const router = express.Router();
const { heroSectionController } = require("../../../controllers/index");


// Routes for Hero Section
router.post("/create",  heroSectionController.createHeroSection); //Done
router.get("/hero-sections-title-list", heroSectionController.getHeroSections);//Done
router.get("/hero-sections-title-list/:id", heroSectionController.getHeroSectionById);//Done
router.patch("/edit/:id", heroSectionController.updateHeroSectionById);//Done
router.delete("/delete/:id", heroSectionController.deleteHeroSection);//Done
router.put("/update-published-status/:id", heroSectionController.updateIsPublishedStatusById);//Done

module.exports = router;
