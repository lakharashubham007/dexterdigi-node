const { News } = require("../models"); // Importing the News model

/**
 * Create a new News
 */

// Create a new project
const createNews = async (data) => {
  try {
    const news = new News(data);
    await news.save();
    return news;
  } catch (error) {
    console.log(error);
  }
};

/**
 * Get all News
 *- List of all news
 */
 const getAllNews = async (page, limit, sortField, sortOrder, search) => {
  try {
    const query = {};

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { author: { $regex: search, $options: "i" } },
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

    const totalItems = await News.countDocuments(query);

    const news = await News.find(query)
      .sort(sortCriteria)
      .skip(skip)
      .limit(limitNumber);

    return {
      news,
      totalItems,
      totalPages: Math.ceil(totalItems / limitNumber),
      currentPage: pageNumber,
      rowsPerPage: limitNumber,
    };
  } catch (error) {
    console.error("Error fetching news:", error);
    throw error;
  }
};


/**
 * Get a News by its ID
 * @param {String} id - News ID
 * @returns {Object} - News object
 */
const getNewsById = async (id) => {
  try {
    const news = await News.findById(id);
    if (!news) {
      throw new Error("News not found");
    }
    return news;
  } catch (error) {
    console.error("Error fetching news by ID:", error);
    throw error;
  }
};

/**
 * Update a News
 */
const updateNews = async (id, updatedData) => {
  try {
    const news = await News.findByIdAndUpdate(id, updatedData, { new: true });
    if (!news) {
      throw new Error("News not found");
    }
    return news;
  } catch (error) {
    console.error("Error updating news:", error);
    throw error;
  }
};

/**
 * Update News Title
 */
const updateNewsTitle = async (id, newTitle) => {
  try {
    const news = await News.findByIdAndUpdate(
      id,
      { title: newTitle },
      { new: true }
    );
    if (!news) {
      throw new Error("News not found");
    }
    return news;
  } catch (error) {
    console.error("Error updating news title:", error);
    throw error;
  }
};

/**
 * Delete a News
 * @param {String} id - News ID
 * @returns {Object} - Deleted news with confirmation message
 */
const deleteNews = async (id) => {
  try {
    const news = await News.findByIdAndDelete(id);
    if (!news) {
      throw new Error("News not found");
    }
    return { message: "News deleted successfully", news };
  } catch (error) {
    console.error("Error deleting news:", error);
    throw error;
  }
};

/**
 * Mark a News as Featured
 * @param {String} id - News ID
 * @param {Boolean} isFeatured - New featured status
 * @returns {Object} - Updated news with featured status
 */
const updateIsFeaturedStatus = async (id, isFeatured) => {
  try {
    const news = await News.findByIdAndUpdate(
      id,
      { isFeatured },
      { new: true }
    );
    if (!news) {
      throw new Error("News not found");
    }
    return news;
  } catch (error) {
    console.error("Error updating news featured status:", error);
    throw error;
  }
};

module.exports = {
  createNews,
  getAllNews,
  getNewsById,
  updateNews,
  updateNewsTitle,
  deleteNews,
  updateIsFeaturedStatus,
};
