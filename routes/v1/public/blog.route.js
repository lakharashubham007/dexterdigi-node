const express = require("express");
const { blogController } = require("../../../controllers/index");


const multer=require("multer")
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



// Routes for Blog
router.post("/create", upload, blogController.createBlog); // Create a new blog
router.get("/list", blogController.getAllBlogs); // Get all blogs
router.get("/list/:id", blogController.getBlogById); // Get a blog by ID
router.patch("/edit/:id",upload, blogController.updateBlog); // Update a blog
router.patch("/update-title/:id", blogController.updateBlogTitle); // Update blog title
router.put("/update-featured-status/:id", blogController.updateIsFeaturedStatus); // Update featured status
router.delete("/delete/:id", blogController.deleteBlog); // Delete a blog

module.exports = router;
