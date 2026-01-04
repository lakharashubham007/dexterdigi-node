const express = require("express");
const { newsController } = require("../../../controllers/index");

const multer = require("multer");
const router = express.Router();
const upload = multer({
  storage: multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, "images");
    },
    filename: function (req, file, cb) {
      cb(null, file.originalname.replace(/\s+/g, '_'));
    },
  }),
}).fields([
  { name: "image", maxCount: 1 },
  { name: "gallery", maxCount: 10 }, // Allow multiple images for the gallery
]);

// Routes for News
router.post("/create", upload, newsController.createNews); // Create a new news
router.get("/list", newsController.getAllNews); // Get all news
router.get("/list/:id", newsController.getNewsById); // Get a news by ID
router.patch("/edit/:id", upload,newsController.updateNews); // Update a news
router.patch("/update-title/:id", newsController.updateNewsTitle); // Update news title
router.put("/update-featured-status/:id", newsController.updateIsFeaturedStatus); // Update featured status
router.delete("/delete/:id", newsController.deleteNews); // Delete a news

module.exports = router;
