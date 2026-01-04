const { HeroSection } = require("../models");

// Create a new Fitting Size
const createHeroSection = async (data) => {
  try {
    const heroSection = await HeroSection.create(data);
    return heroSection;
  } catch (error) {
    console.error('Error creating hersection title :', error);
    throw error;
  }
};

const getHeroSections = async (options) => {
  try {
    const { page, limit, sortBy, sortOrder, search, status } = options;

    const query = {};

    if (search) {
      query.title = { $regex: search, $options: 'i' };
    }

    if (status !== undefined) {
      query.isPublished = status;
    }

    const sortDirection = sortOrder === 'asc' ? 1 : -1;
    const sortQuery = {};
    if (sortBy) {
      sortQuery[sortBy] = sortDirection;
    } else {
      sortQuery.created_at = -1;
    }

    const skip = (page - 1) * limit;

    const heroSections = await HeroSection.find(query)
      .sort(sortQuery)
      .skip(skip)
      .limit(limit);

    const totalItems = await HeroSection.countDocuments(query);

    return { heroSections, totalItems };
  } catch (error) {
    console.error("Error getting hero sections:", error);
    throw error;
  }
};


const getHeroSectionById = async (id) => {
  try {
    const heroSection = await HeroSection.findById(id);
    if (!heroSection) {
      throw new Error("Hero section not found");
    }
    return heroSection;
  } catch (error) {
    console.error("Error getting hero section by ID:", error);
    throw error;
  }
};

const updateHeroSection = async (id, updatedData) => {
  try {
    const updatedHeroSection = await HeroSection.findByIdAndUpdate(
      id,
      {
        title: updatedData.title,
        isPublic: updatedData.isPublic,
        shortDescription: updatedData.shortDescription,
      },
      { new: true }
    );

    if (!updatedHeroSection) {
      throw new Error("Hero section not found");
    }

    return updatedHeroSection;
  } catch (error) {
    console.error("Error updating hero section:", error);
    throw error;
  }
};

const updateIsPublishedStatus = async (id, isPublished) => {
  try {
    // Find and update the 'isPublished' status of the HeroSection
    const updatedHeroSection = await HeroSection.findByIdAndUpdate(
      id,
      { isPublished: isPublished },  // Only update 'isPublished' status
      { new: true }
    );

    if (!updatedHeroSection) {
      throw new Error("Hero section not found");
    }

    return updatedHeroSection;
  } catch (error) {
    console.error("Error updating 'isPublished' status:", error);
    throw error;
  }
};

const deleteHeroSection = async (id) => {
  try {
    const deletedHeroSection = await HeroSection.findByIdAndDelete(id);
    if (!deletedHeroSection) {
      throw new Error("Hero section not found");
    }
    return { message: "Hero section deleted successfully", deletedHeroSection };
  } catch (error) {
    console.error("Error deleting hero section:", error);
    throw error;
  }
};

module.exports = {
  createHeroSection,
  getHeroSections,
  getHeroSectionById,
  updateHeroSection,
  deleteHeroSection,
  updateIsPublishedStatus,
};
