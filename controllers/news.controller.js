const { newsService } = require('../services'); // Importing newsService

// News create  
async function createNews(req, res) {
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

    // Call the service to create the news
    const news = await newsService.createNews(data);

    res
      .status(201)
      .json({
        message: "News created successfully",
        data: news,
        success: true,
      });
  } catch (error) {
    console.error("Error creating news:", error);
    res
      .status(error.status || 500)
      .json({ message: error.message || "Internal server error" });
  }
}

const getAllNews = async (req, res) => {
  try {
    const { page, limit, sortField, sortOrder, search } = req.query;

    const newsData = await newsService.getAllNews(
      page,
      limit,
      sortField,
      sortOrder,
      search
    );

    res.json({
      success: true,
      news: newsData.news,
      totalItems: newsData.totalItems,
      totalPages: newsData.totalPages,
      currentPage: newsData.currentPage,
      rowsPerPage: newsData.rowsPerPage,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
};
/**
 * Get a news by ID
 */
const getNewsById = async (req, res) => {
  try {
    const { id } = req.params;
    const news = await newsService.getNewsById(id);
    if (!news) {
      return res.status(404).json({ success: false, message: 'News not found' });
    }
    res.json({ success: true, news });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
};

/**
 * Update a news
 */
const updateNews = async (req, res) => {
  try {

    const image = req.files?.image ? req.files.image[0].originalname : null;

  // Handle gallery images
  const gallery = Array.isArray(req.files?.gallery)
    ? req.files.gallery.map((file) => file.originalname)
    : [];

  let data = req.body;
  // Ensure req.body.gallery is an array before merging
  if (Array.isArray(req?.body?.gallery)) {
    data = { ...data, gallery: [...req.body.gallery, ...gallery] };
  } else if (gallery.length > 0) {
    data = { ...data, gallery };
  }

  if (image) {
    data = { ...data, image };
  }
    const service = await newsService.updateNews(req.params.id, data);
    res
      .status(200)
      .json({ message: "news updated successfully", data: service ,success:true});
  } catch (error) {
    res
      .status(error.status || 500)
      .json({ message: error.message || "Internal server error" });
  }
};

/**
 * Delete a news
 */
const deleteNews = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await newsService.deleteNews(id);
    res.json({ success: true, message: result.message, news: result.news });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
};

/**
 * Update the title of a news
 */
const updateNewsTitle = async (req, res) => {
  try {
    const { id } = req.params;
    const { title } = req.body;
    console.log("req.body in controller",  req.body);
    const updatedNews = await newsService.updateNewsTitle(id, title);
    if (!updatedNews) {
      return res.status(404).json({ success: false, message: 'News not found' });
    }
    res.json({ success: true, news: updatedNews });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
};

/**
 * Update the featured status of a news
 */
const updateIsFeaturedStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { isFeatured } = req.body;
    const updatedNews = await newsService.updateIsFeaturedStatus(id, isFeatured);
    if (!updatedNews) {
      return res.status(404).json({ success: false, message: 'News not found' });
    }
    res.json({ success: true, news: updatedNews, message: 'successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
};

module.exports = {
  getAllNews,
  getNewsById,
  createNews,
  updateNews,
  deleteNews,
  updateNewsTitle,
  updateIsFeaturedStatus,
};
