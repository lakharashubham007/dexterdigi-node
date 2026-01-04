const express = require("express");
const { jobApplicationController } = require("../../../controllers/index");

const multer = require("multer");
const router = express.Router();

// Setting up multer for handling file uploads
// const upload = multer({
//   storage: multer.diskStorage({
//       destination: function (req, file, cb) {

//       cb(null, "images");
//     },
//     filename: function (req, file, cb) {
//       cb(null, file.originalname.replace(/\s+/g, '_'));

//     },
//   }),
// }).fields([
//   { name: "image", maxCount: 1 }, // Allow multiple images for the gallery
// ]);

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'images/'); // Ensure the folder exists or create it
  },
  filename: (req, file, cb) => {
    cb(null, file.originalname); // Store files with unique names
  }
});
const upload = multer({ storage: storage });



// Routes for Job Application

// Route to create a new job application
router.post("/create", upload.single('resume'), jobApplicationController.createJobApplication);

// Route to get all job applications
router.get("/list", jobApplicationController.getAllJobApplications);

// Route to get a job application by ID
router.get("/list/:id", jobApplicationController.getJobApplicationById);

// Route to update a job application
router.patch("/edit/:id",upload.single('resume'), jobApplicationController.updateJobApplication);

// Route to delete a job application
router.delete("/delete/:id", jobApplicationController.deleteJobApplication);

// Route to update the application status
router.patch("/update-status/:id", jobApplicationController.updateApplicationStatus);

module.exports = router;
