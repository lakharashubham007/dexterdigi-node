const httpStatus = require("http-status");
const catchAsync = require("../utils/catchAsync");
const { socialMediaService } = require("../services");

// Create a new Social Media Section
// const createSocialMediasection = catchAsync(async (req, res) => {
//   const socialMediaSection = await socialMediaService.createSocialMediaSection(req.body);
//   res.status(httpStatus.CREATED).send({
//     socialMediaSection,
//     message: "Social Media Section Created Successfully!",
//   });
// });

const createSocialMediaSection = async (req, res) => {
  try {
      const socialMediaSection = await socialMediaService.createSocialMediaSection(req.body); 
      res.json({ success: true, socialMediaSection });
  } catch (error) {
      console.error('Error creating social media link:', error);
      res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
};


// Get all Social Media Sections
const getSocialMediaSections = catchAsync(async (req, res) => {
  const { search, status, sortBy, orderType, page, limit } = req.query;

  const filter = {};
  if (search) {
      filter.name = { $regex: search, $options: "i" };
  }
  if (status !== undefined) {
      filter.isPublished = status === "true";
  }

  const options = {
      sortBy: sortBy || "created_at",
      orderType: orderType === "asc" ? 1 : -1,
      page: parseInt(page, 10) || 1,
      limit: parseInt(limit, 10) || 10,
  };

  const result = await socialMediaService.getSocialMediaSections(filter, options);

  res.json({
      success: true,
      socialMediaSections: result.socialMediaSections,
      totalItems: result.totalItems,
      totalPages: result.totalPages,
      currentPage: result.currentPage,
  });
});

// Get a specific Social Media Section by ID
const getSocialMediaSectionById = catchAsync(async (req, res) => {
  const { id } = req.params;
  const socialMediaSection = await socialMediaService.getSocialMediaSectionById(id);
  if (!socialMediaSection) {
    return res.status(httpStatus.NOT_FOUND).json({
      success: false,
      message: "Social Media Name not found",
    });
  }
  res.json({ success: true, socialMediaSection });
});

// Update Social Media Section by ID
const updateSocialMediaSection = catchAsync(async (req, res) => {
  const { id } = req.params;
  const updatedData = req.body;
  const updatedSocialMediaSection = await socialMediaService.updateSocialMediaSection(id, updatedData);
  res.json({
    success: true,
    socialMediaSection: updatedSocialMediaSection,
    message: "Social Media Component  Updated Successfully!",
  });
});

// Update the 'isPublished' status of a Social Media Section
const updateIsPublishedStatus = catchAsync(async (req, res) => {
  const { id } = req.params;
  const { isPublished } = req.body;
  const updatedSocialMediaSection = await socialMediaService.updateIsPublishedStatus(id, isPublished);
  res.json({
    success: true,
    socialMediaSection: updatedSocialMediaSection,
    message: "Social Media Component  'isPublished' Status Updated Successfully!",
  });
});

// Delete a Social Media Section
const deleteSocialMediaSection = catchAsync(async (req, res) => {
  const { id } = req.params;
  await socialMediaService.deleteSocialMediaSection(id);
  res.json({
    success: true,
    message: "Social Media Component Deleted Successfully!",
  });
});

module.exports = {
  createSocialMediaSection,
  getSocialMediaSections,
  getSocialMediaSectionById,
  updateSocialMediaSection,
  updateIsPublishedStatus,
  deleteSocialMediaSection,
};
