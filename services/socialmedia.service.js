const { SocialMediaSection } = require("../models"); // Importing the SocialMediaSection model

// Create a new Social Media Section
const createSocialMediaSection = async (data) => {
  try {
    const socialMediaSection = await SocialMediaSection.create(data);
    return socialMediaSection;
  } catch (error) {
    console.error('Error creating social media section:', error);
    throw error;
  }
};

// Get all Social Media Sections
const getSocialMediaSections = async (filter, options) => {
  try {
      const { sortBy, orderType, page, limit } = options;

      const skip = (page - 1) * limit;

      const totalItems = await SocialMediaSection.countDocuments(filter);

      const socialMediaSections = await SocialMediaSection.find(filter)
          .sort({ [sortBy]: orderType })
          .skip(skip)
          .limit(limit);

      return {
          socialMediaSections,
          totalItems,
          totalPages: Math.ceil(totalItems / limit),
          currentPage: page,
      };
  } catch (error) {
      console.error("Error getting social media sections with filters:", error);
      throw error;
  }
};

// Get a Social Media Section by its ID
const getSocialMediaSectionById = async (id) => {
  try {
    const socialMediaSection = await SocialMediaSection.findById(id);
    if (!socialMediaSection) {
      throw new Error("Social media section not found");
    }
    return socialMediaSection;
  } catch (error) {
    console.error("Error getting social media section by ID:", error);
    throw error;
  }
};

// Update a Social Media Section (includes isPublished status)
const updateSocialMediaSection = async (id, updatedData) => {
  try {
    const updatedSocialMediaSection = await SocialMediaSection.findByIdAndUpdate(
      id,
      {
        name: updatedData.name,
        url: updatedData.url,
        isPublished: updatedData.isPublished,
      },
      { new: true }
    );

    if (!updatedSocialMediaSection) {
      throw new Error("Social media section not found");
    }

    return updatedSocialMediaSection;
  } catch (error) {
    console.error("Error updating social media section:", error);
    throw error;
  }
};

// Update the 'isPublished' status of a Social Media Section
const updateIsPublishedStatus = async (id, isPublished) => {
  try {
    // Find and update the 'isPublished' status of the SocialMediaSection
    const updatedSocialMediaSection = await SocialMediaSection.findByIdAndUpdate(
      id,
      { isPublished },  // Only update 'isPublished' status
      { new: true }
    );

    if (!updatedSocialMediaSection) {
      throw new Error("Social media section not found");
    }

    return updatedSocialMediaSection;
  } catch (error) {
    console.error("Error updating 'isPublished' status:", error);
    throw error;
  }
};

// Delete a Social Media Section
const deleteSocialMediaSection = async (id) => {
  try {
    const deletedSocialMediaSection = await SocialMediaSection.findByIdAndDelete(id);
    if (!deletedSocialMediaSection) {
      throw new Error("Social media section not found");
    }
    return { message: "Social media section deleted successfully", deletedSocialMediaSection };
  } catch (error) {
    console.error("Error deleting social media section:", error);
    throw error;
  }
};

module.exports = {
  createSocialMediaSection,
  getSocialMediaSections,
  getSocialMediaSectionById,
  updateSocialMediaSection,
  deleteSocialMediaSection,
  updateIsPublishedStatus,
};
