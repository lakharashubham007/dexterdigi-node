const express = require("express");
const { teamController } = require("../../../controllers");
const { Authentication, Authorization } = require("../../../middleware");
const router = express.Router();

// Routes for Prices Management
const multer = require('multer');
const path = require('path');

const upload = multer({
  storage: multer.diskStorage({
    destination: function (req, file, cb) {
      // Define the destination folder for uploads
      cb(null, "images"); // Ensure the 'uploads' folder exists
    },
    filename: function (req, file, cb) {
      // Rename the file to avoid conflicts and remove spaces
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
      cb(null, uniqueSuffix + '-' + file.originalname.replace(/\s+/g, '_'));
    },
  }),
  fileFilter: function (req, file, cb) {
    // Optional: Filter allowed file types
    const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg', 'application/pdf', 'application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error(`File type not allowed: ${file.mimetype}`));
    }
  },
  limits: {
    fileSize: 5 * 1024 * 1024, // Optional: Set file size limit (5 MB here)
  },
}).fields([
  { name: "project_resources", maxCount: 10 },
]);


// Create a new Price
router.post("/create-team", Authentication, Authorization, upload,teamController.createTeam);

// Get all Prices
router.get("/get-teams", teamController.getAllTeams);

// Get a Price by ID
router.get("/get-team/:id", Authentication, Authorization, teamController.getTeamById);

// Update a Price
router.patch("/edit-team/:id", Authentication, Authorization, upload,teamController.updateTeam);

// Delete a Price
router.delete("/delete-team/:id", Authentication, Authorization, teamController.deleteTeam);

// Update Status of a Price
router.get("/status-team/:id", Authentication, Authorization, teamController.updateTeamStatus);

module.exports = router;