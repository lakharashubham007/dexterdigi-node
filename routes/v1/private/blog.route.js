const express = require("express");
const {blogController} = require("../../../controllers");

const router = express.Router();

// Create a new blog
router.post("/", blogController.createBlog);

// Get all blogs
router.get("/", blogController.getAllBlogs);

// Get blog by ID
router.get("/:id", blogController.getBlogById);

// Update a blog
router.put("/:id", blogController.updateBlog);

// Delete a blog
router.delete("/:id", blogController.deleteBlog);

// Get active blogs
router.get("/active", blogController.getActiveBlogs);

module.exports = router;
