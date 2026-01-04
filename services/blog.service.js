const { Blog } = require("../models"); // Importing the Blog model

/**
 * Create a new Blog
 */

// // Create a new project
// async function createBlog(data) {
//   const project = new Blog(data);
//   await project.save();
//   return project;
// }
const createBlog = async (data) => {
  try {
    const blog = new Blog(data);
    await blog.save();
    return blog;
  } catch (error) {
    console.log(error);
  }
};
// const createBlog = async (data) => {
//   console.log(data,'data is here')
//   try {
//     const blog = await Blog.create({...data});
//     return blog;
//   } catch (error) {

//     console.error("Error creating blog:", error);
//     throw error;
//   }
// };

/**
 * Get all Blogs
 */
const getAllBlogs = async (page, limit, sortField, sortOrder, search) => {
  try {
    const query = {};

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { author: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ];
    }

    const pageNumber = parseInt(page, 10) || 1;
    const limitNumber = parseInt(limit, 10) || 10;
    const skip = (pageNumber - 1) * limitNumber;

    const sortCriteria = {};
    if (sortField) {
      let backendSortField = sortField;
      if (sortField === "created_at") {
        backendSortField = "createdAt";
      } else if (sortField === "status") {
        backendSortField = "isFeatured";
      }
      sortCriteria[backendSortField] = sortOrder === 'desc' ? -1 : 1;
    } else {
      sortCriteria.createdAt = -1;
    }

    const totalItems = await Blog.countDocuments(query);

    const blogs = await Blog.find(query)
      .sort(sortCriteria)
      .skip(skip)
      .limit(limitNumber);

    return {
      blogs,
      totalItems,
      totalPages: Math.ceil(totalItems / limitNumber),
      currentPage: pageNumber,
      rowsPerPage: limitNumber,
    };
  } catch (error) {
    console.error("Error fetching blogs:", error);
    throw error;
  }
};



  // Get a Blog by its ID
 
const getBlogById = async (id) => {
  try {
    const blog = await Blog.findById(id);
    if (!blog) {
      throw new Error("Blog not found");
    }
    return blog;
  } catch (error) {
    console.error("Error fetching blog by ID:", error);
    throw error;
  }
};

/**
 * Update a Blogata to update (e.g., title, content, status)
 */
const updateBlog = async (id, updatedData) => {
  try {
    const blog = await Blog.findByIdAndUpdate(id, updatedData, { new: true });
    if (!blog) {
      throw new Error("Blog not found");
    }
    return blog;
  } catch (error) {
    console.error("Error updating blog:", error);
    throw error;
  }
};

/**
 * Update Blog Title
 */
const updateBlogTitle = async (id, newTitle) => {
  try {
    const blog = await Blog.findByIdAndUpdate(
      id,
      { title: newTitle },
      { new: true }
    );
    if (!blog) {
      throw new Error("Blog not found");
    }
    return blog;
  } catch (error) {
    console.error("Error updating blog title:", error);
    throw error;
  }
};

/**
 * Delete a Blog
 * @param {String} id - Blog ID
 * @returns {Object} - Deleted blog with confirmation message
 */
const deleteBlog = async (id) => {
  try {
    const blog = await Blog.findByIdAndDelete(id);
    if (!blog) {
      throw new Error("Blog not found");
    }
    return { message: "Blog deleted successfully", blog };
  } catch (error) {
    console.error("Error deleting blog:", error);
    throw error;
  }
};

/**
 * Mark a Blog as Featured
 */
const updateIsFeaturedStatus = async (id, isFeatured) => {
  try {
    const blog = await Blog.findByIdAndUpdate(
      id,
      { isFeatured },
      { new: true }
    );
    if (!blog) {
      throw new Error("Blog not found");
    }
    return blog;
  } catch (error) {
    console.error("Error updating blog featured status:", error);
    throw error;
  }
};

module.exports = {
  createBlog,
  getAllBlogs,
  getBlogById,
  updateBlog,
  updateBlogTitle,
  deleteBlog,
  updateIsFeaturedStatus,
};
