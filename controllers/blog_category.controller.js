const { blogCategoryService } = require("../services");

// Create a new blog category
async function createBlogCategory(req, res) {
  console.log(req, "---------------------------");
  try {
    const blogCategory = await blogCategoryService.createBlogCategory(req.body);
    res.status(201).json({
      message: "Blog category created successfully",
      data: blogCategory,
    });
  } catch (error) {
    res
      .status(error.status || 500)
      .json({ message: error.message || "Internal server error" });
  }
}

// Get all blog categories
async function getAllBlogCategories(req, res) {
  try {
    const blogCategories = await blogCategoryService.getAllBlogCategories();
    res.status(200).json({ data: blogCategories });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
}

// Get a blog category by ID
async function getBlogCategoryById(req, res) {
  try {
    const blogCategory = await blogCategoryService.getBlogCategoryById(
      req.params.id
    );
    res.status(200).json({ data: blogCategory });
  } catch (error) {
    res
      .status(error.status || 500)
      .json({ message: error.message || "Internal server error" });
  }
}

// Update a blog category
async function updateBlogCategory(req, res) {
  try {
    const blogCategory = await blogCategoryService.updateBlogCategory(
      req.params.id,
      req.body
    );
    res.status(200).json({
      message: "Blog category updated successfully",
      data: blogCategory,
    });
  } catch (error) {
    res
      .status(error.status || 500)
      .json({ message: error.message || "Internal server error" });
  }
}

// Delete a blog category
async function deleteBlogCategory(req, res) {
  try {
    await blogCategoryService.deleteBlogCategory(req.params.id);
    res.status(200).json({ message: "Blog category deleted successfully" });
  } catch (error) {
    res
      .status(error.status || 500)
      .json({ message: error.message || "Internal server error" });
  }
}

// Get active blog categories
async function getActiveBlogCategories(req, res) {
  try {
    const blogCategories = await blogCategoryService.getActiveBlogCategories();
    res.status(200).json({ data: blogCategories });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
}

module.exports = {
  createBlogCategory,
  getAllBlogCategories,
  getBlogCategoryById,
  updateBlogCategory,
  deleteBlogCategory,
  getActiveBlogCategories,
};
