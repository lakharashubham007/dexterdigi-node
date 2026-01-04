const express = require("express");
const { holidayController } = require("../../../controllers/");
const { Authentication, Authorization } = require("../../../middleware");

const router = express.Router();

//Create A New Holiday
router.post("/create-holiday", Authentication, Authorization, holidayController.createHoliday);

// Get all Holiday
router.get("/get-holiday", Authentication, Authorization, holidayController.getAllHolidays);

// Get a specific Holiday by ID
router.get("/get-holiday/:id", Authentication, Authorization, holidayController.getHolidayById);

//uptade a specific holiday by id
router.put("/edit-holiday/:id", Authentication, Authorization, holidayController.updateHoliday);

//delete a specific holiday by id 
router.delete("/delete-holiday/:id", Authentication, Authorization, holidayController.deleteHoliday);

module.exports = router;
