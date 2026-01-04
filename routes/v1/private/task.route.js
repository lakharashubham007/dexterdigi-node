const express = require("express");
const { taskController, workController } = require("../../../controllers");
const { Authentication, Authorization } = require("../../../middleware");
const router = express.Router();
const multer=require("multer");
const { taskService } = require("../../../services");

const upload = multer({
    storage: multer.diskStorage({
      destination: function (req, file, cb) {
        // Define the destination folder for uploads
        cb(null, "images"); // Ensure the 'uploads' folder exists
      },
      filename: function (req, file, cb) {
        // Rename the file to avoid conflicts and remove spaces
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        const trimmedName = file.originalname.trim().replace(/\s+/g, '_');
        cb(null, uniqueSuffix + '-' + trimmedName);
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
    { name: "resources", maxCount: 10 },
  ]);
  
// Create a new Price
router.post(
  "/create-task",
  Authentication,
  Authorization,
  upload,
  taskController.createTask
);

// Get all Task
router.get(
  "/get-task-employees/:id",
  Authentication,
  Authorization,
  taskController.getTaskEmployee
);
// Get all Task
router.get(
  "/get-all-task/:id",
  Authentication,
  taskController.getAllTask
);
// Get a Price by ID
router.get(
  "/get-task/:id",
  Authentication,
  // Authorization,
  taskController.getTaskById
);
// Get a Price by ID
router.get(
  "/get-my-task/:id",
  Authentication,
  // Authorization,
  taskController.getMyTask
);



// Update a Price
router.patch("/edit-task/:id", Authentication, Authorization, upload,taskController.updateTask);

// Delete a Price
router.delete("/delete-task/:id", Authentication, Authorization,  taskController.deleteTaskById);

// Update Status of a Price
// router.get("/status-team/:id", Authentication, Authorization, taskController.updateTask);



//Work


router.get(
  "/get-my-work/:id",
  Authentication,
  Authorization,
  workController.getMyWork
);
router.get(
  "/get-my-work-task/:id",
  Authentication,
  Authorization,
  workController.getMyWorkTask
);
router.get(
  "/status-my-work/:id",
  Authentication,
  Authorization,
  workController.statusMyWork
);
router.get(
  "/submit-my-work/:id",
  Authentication,
  Authorization,
  workController.submitMyWork
);

module.exports = router;
