const httpStatus = require("http-status");
const catchAsync = require("../utils/catchAsync");
const { heroSectionService } = require("../services");

const getHeroSections = async (req, res) => {
  try {
    const { page = 1, limit = 10, sortBy = 'created_at', sortOrder = 'desc', search, status } = req.query;

    const options = {
      page: parseInt(page, 10),
      limit: parseInt(limit, 10),
      sortBy,
      sortOrder,
      search,
      status: status !== undefined ? (status === 'true') : undefined 
    };

    const result = await heroSectionService.getHeroSections(options);
    res.json({ success: true, heroSections: result.heroSections, totalItems: result.totalItems });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

// Create a new food item
const createHeroSection = async (req, res) => {
  try {
      const herosection = await heroSectionService.createHeroSection(req.body); 
      res.json({ success: true, herosection });
  } catch (error) {
      console.error('Error creating food item:', error);
      res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
};

const getHeroSectionById = async (req, res) => {
  const { id } = req.params;
  try {
    const heroSection = await heroSectionService.getHeroSectionById(id);
    if (!heroSection) {
      return res
        .status(404)
        .json({ success: false, message: "Hero Section not found" });
    }
    res.json({ success: true, heroSection });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

const updateHeroSectionById = catchAsync(async (req, res) => {
  const { id } = req.params;
  const updatedData = req.body;
  const updatedHeroSection = await heroSectionService.updateHeroSection(
    id,
    updatedData
  );
  res.json({ success: true, heroSection: updatedHeroSection });
});

const updateIsPublishedStatusById = catchAsync(async (req, res) => {
  const { id } = req.params; 
  const { isPublished } = req.body; 

  if (typeof isPublished !== "boolean") {
    return res.status(httpStatus.BAD_REQUEST).json({
      success: false,
      message: "'isPublished' must be a boolean value (true or false).",
    });
  }

  const updatedHeroSection = await heroSectionService.updateIsPublishedStatus(id, isPublished);

  if (!updatedHeroSection) {
    return res.status(httpStatus.NOT_FOUND).json({
      success: false,
      message: "Hero section not found.",
    });
  }

  res.status(httpStatus.OK).json({
    success: true,
    message: `Hero section 'isPublished' status updated successfully.`,
    heroSection: updatedHeroSection,
  });
});

const deleteHeroSection = catchAsync(async (req, res) => {
  const { id } = req.params;
  await heroSectionService.deleteHeroSection(id);
  res.json({ success: true, message: "Hero Section deleted successfully" });
});

module.exports = {
  getHeroSections,
  createHeroSection,
  getHeroSectionById,
  updateIsPublishedStatusById,
  updateHeroSectionById,
  deleteHeroSection,
};
