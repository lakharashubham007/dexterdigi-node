const { BlogCategory } = require("../models");

// Create a new blog category
async function createBlogCategory(data) {
  const blogCategory = new BlogCategory(data);
  await blogCategory.save();
  return blogCategory;
}

// Get all blog categories
async function getAllBlogCategories() {
  return await BlogCategory.find({});
}

// Get a blog category by ID
async function getBlogCategoryById(blogCategoryId) {
  const blogCategory = await BlogCategory.findById(blogCategoryId);
  if (!blogCategory) {
    throw { status: 404, message: "Blog category not found" };
  }
  return blogCategory;
}

// Update a blog category
async function updateBlogCategory(blogCategoryId, data) {
  const blogCategory = await BlogCategory.findByIdAndUpdate(
    blogCategoryId,
    { ...data, updatedAt: Date.now() },
    { new: true, runValidators: true }
  );
  if (!blogCategory) {
    throw { status: 404, message: "Blog category not found" };
  }
  return blogCategory;
}

// Delete a blog category
async function deleteBlogCategory(blogCategoryId) {
  const blogCategory = await BlogCategory.findByIdAndDelete(blogCategoryId);
  if (!blogCategory) {
    throw { status: 404, message: "Blog category not found" };
  }
  return blogCategory;
}

// Get active blog categories
async function getActiveBlogCategories() {
  return await BlogCategory.find({ isActive: true });
}

module.exports = {
  createBlogCategory,
  getAllBlogCategories,
  getBlogCategoryById,
  updateBlogCategory,
  deleteBlogCategory,
  getActiveBlogCategories,
};
