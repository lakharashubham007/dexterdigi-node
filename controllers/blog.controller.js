const { blogService } = require("../services"); // Importing blogService

// Blog create
async function createBlog(req, res) {
  try {
    const image = req.files.image ? req.files.image[0].originalname : null; // Single image
    const gallery = req.files.gallery
      ? req.files.gallery.map((file) => file.originalname)
      : []; // Multiple gallery images

    // Combine the form data and file data
    const data = {
      ...req.body, // Include other form data
      image, // Main image path
      gallery, // Array of gallery image paths
    };

    // Call the service to create the project
    const blog = await blogService.createBlog(data);

    res.status(201).json({
      message: "blog created successfully",
      data: blog,
      success: true,
    });
  } catch (error) {
    console.error("Error creating blog:", error);
    res
      .status(error.status || 500)
      .json({ message: error.message || "Internal server error" });
  }
}

/**
 * Get all blogs
 */
const getAllBlogs = async (req, res) => {
  try {
    const { page, limit, sortField, sortOrder, search } = req.query;

    const blogData = await blogService.getAllBlogs(
      page,
      limit,
      sortField,
      sortOrder,
      search
    );

    res.json({
      success: true,
      blogs: blogData.blogs,
      totalItems: blogData.totalItems,
      totalPages: blogData.totalPages,
      currentPage: blogData.currentPage,
      rowsPerPage: blogData.rowsPerPage,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

/**
 * Get a blog by ID
 */
const getBlogById = async (req, res) => {
  try {
    const { id } = req.params;
    const blog = await blogService.getBlogById(id);
    if (!blog) {
      return res
        .status(404)
        .json({ success: false, message: "Blog not found" });
    }
    res.json({ success: true, blog });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

/**
 * Update a blog
 */
const updateBlog = async (req, res) => {
  // Handle single image
  const image = req.files.image ? req.files.image[0].originalname : null; // Single image
  const gallery = req.files.gallery
    ? req.files.gallery.map((file) => file.originalname)
    : []; // Multiple gallery images

  // Combine the form data and file data
  const data = {
    ...req.body, // Include other form data
    image, // Main image path
    gallery, // Array of gallery image paths
  };
  // Ensure req.body.gallery is an array before merging

  try {
    const project = await blogService.updateBlog(req.params.id, data);
    res.status(200).json({
      message: "Blog updated successfully",
      data: project,
      success: true,
    });
  } catch (error) {
    res
      .status(error.status || 500)
      .json({ message: error.message || "Internal server error" });
  }
};

/**
 * Delete a blog
 */
const deleteBlog = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await blogService.deleteBlog(id);
    res.json({ success: true, message: result.message, blog: result.blog });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

/**
 * Update the title of a blog
 */
const updateBlogTitle = async (req, res) => {
  try {
    const { id } = req.params;
    const { title } = req.body;
    const updatedBlog = await blogService.updateBlogTitle(id, title);
    if (!updatedBlog) {
      return res
        .status(404)
        .json({ success: false, message: "Blog not found" });
    }
    res.json({ success: true, blog: updatedBlog });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

/**
 * Update the featured status of a blog
 */
const updateIsFeaturedStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { isFeatured } = req.body;
    const updatedBlog = await blogService.updateIsFeaturedStatus(
      id,
      isFeatured
    );
    if (!updatedBlog) {
      return res
        .status(404)
        .json({ success: false, message: "Blog not found" });
    }
    res.json({
      success: true,
      blog: updatedBlog,
      message: "Blog is Published",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

module.exports = {
  getAllBlogs,
  getBlogById,
  createBlog,
  updateBlog,
  deleteBlog,
  updateBlogTitle,
  updateIsFeaturedStatus,
};
