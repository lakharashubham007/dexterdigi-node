const express = require("express");
const {blogCategoryController} = require("../../../controllers");

const router = express.Router();

// Create a new blog category
router.post("/", blogCategoryController.createBlogCategory);

// Get all blog categories
router.get("/", blogCategoryController.getAllBlogCategories);

// Get blog category by ID
router.get("/:id", blogCategoryController.getBlogCategoryById);

// Update a blog category
router.put("/:id", blogCategoryController.updateBlogCategory);

// Delete a blog category
router.delete("/:id", blogCategoryController.deleteBlogCategory);

// Get active blog categories
router.get("/active", blogCategoryController.getActiveBlogCategories);

module.exports = router;
