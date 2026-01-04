const express = require("express");
const router = express.Router();
const { hiringController } = require("../../../controllers/index");


// Routes for Hiring
router.post("/create", hiringController.createHiring); // Create a new hiring entry
router.get("/list", hiringController.getAllHiring); // Get all hiring entries
router.get("/list/:id", hiringController.getHiringById); // Get a hiring entry by ID
router.patch("/edit/:id", hiringController.updateHiring); // Update a hiring entry
router.put("/update-featured-status/:id", hiringController.updateHiringStatus); // Update featured status
router.delete("/delete/:id", hiringController.deleteHiring); // Delete a hiring entry

module.exports = router;
