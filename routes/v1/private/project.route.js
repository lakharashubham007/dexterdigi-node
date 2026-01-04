const express = require("express");
const {projectController} = require("../../../controllers");
// const { Authentication, Authorization } = require("../../../middleware");
const multer=require("multer");
const { Authentication, Authorization } = require("../../../middleware");
const router = express.Router();
const upload = multer({
  storage: multer.diskStorage({
      destination: function (req, file, cb) {

      cb(null, "images");
    },
    filename: function (req, file, cb) {
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
      const trimmedName = file.originalname.trim().replace(/\s+/g, '_');
      console.log(uniqueSuffix,"_______",trimmedName, "---------------uniqueSuffix,,trimmedName---------------",trimmedName);
      cb(null, uniqueSuffix+"_"+trimmedName);

    },
  }),
}).fields([
  { name: "image", maxCount: 1 },
  { name: "gallery", maxCount: 10 }, // Allow multiple images for the gallery
]);


// Create a new project
router.post("/create-project", Authentication,Authorization,upload, projectController.createProject);

// Get all projects
router.get("/get-project", projectController.getAllProjects);

// Get project by ID
router.get("/get-project/:id",Authentication,Authorization,projectController.getProjectById);

// Update a project
router.patch("/edit-project/:id",Authentication,Authorization,upload, projectController.updateProject);

// Delete a project
router.delete("/delete-project/:id",Authentication,Authorization, projectController.deleteProject);
// Active a project
router.get("/status-project/:id",Authentication,Authorization, projectController.updateStatus);

module.exports = router;
