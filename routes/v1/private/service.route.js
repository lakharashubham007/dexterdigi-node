const express = require("express");
const {serviceController} = require("../../../controllers");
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
        cb(null,uniqueSuffix+"-"+ trimmedName);
  
      },
    }),
  }).fields([
    { name: "image", maxCount: 1 },
    { name: "gallery", maxCount: 10 }, // Allow multiple images for the gallery
  ]);
// Create a new service
router.post("/create-service",Authentication,Authorization, upload,serviceController.createService);

// Get all services
router.get("/get-services", serviceController.getAllServices);

// Get a specific service by ID
router.get("/get-service/:id",Authentication,Authorization, serviceController.getServiceById);

// Update a service
router.patch("/edit-service/:id",Authentication,Authorization, upload,serviceController.updateService);

// Delete a service
router.delete("/delete-service/:id",Authentication,Authorization, serviceController.deleteService);
//Status
router.get("/status-service/:id",Authentication,Authorization, serviceController.updateStatus);

module.exports = router;
