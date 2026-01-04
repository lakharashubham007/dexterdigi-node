const { TermsAndConditions } = require("../models"); // Importing the TermsAndConditions model

// Create a new Terms and Conditions
const createTermsAndConditions = async (data) => {
  try {
    const termsAndConditions = await TermsAndConditions.create(data);
    return termsAndConditions;
  } catch (error) {
    console.error("Error creating terms and conditions:", error);
    throw error;
  }
};

// Get all Terms and Conditions
const getTermsAndConditions = async (options) => {
  const { page, limit, sortBy, sortOrder, searchQuery, filterStatus } = options;

  const query = {};

  if (searchQuery) {
    query.title = { $regex: searchQuery, $options: 'i' }; 
  }

  if (filterStatus && filterStatus !== 'all') {
    query.isPublished = filterStatus === 'true';
  }

  const sort = {};
  if (sortBy) {
    sort[sortBy] = sortOrder === 'asc' ? 1 : -1;
  } else {
    sort.created_at = -1;
  }

  try {
    const totalItems = await TermsAndConditions.countDocuments(query);
    const termsAndConditions = await TermsAndConditions.find(query)
      .sort(sort)
      .skip((page - 1) * limit)
      .limit(limit);

    return {
      termsAndConditions,
      totalItems,
      totalPages: Math.ceil(totalItems / limit),
      currentPage: page,
      rowsPerPage: limit,
    };
  } catch (error) {
    console.error("Error getting terms and conditions:", error);
    throw error;
  }
};

// Get a Terms and Conditions by its ID
const getTermsAndConditionsById = async (id) => {
  try {
    const termsAndConditions = await TermsAndConditions.findById(id);
    if (!termsAndConditions) {
      throw new Error("Terms and conditions not found");
    }
    return termsAndConditions;
  } catch (error) {
    console.error("Error getting terms and conditions by ID:", error);
    throw error;
  }
};

// Update a Terms and Conditions (includes content, shortDescription, and isPublished status)
const updateTermsAndConditions = async (id, updatedData) => {
  try {
    const updatedTermsAndConditions = await TermsAndConditions.findByIdAndUpdate(
      id,
      {
        title: updatedData.title,
        shortDescription: updatedData.shortDescription,
        content: updatedData.content,
        isPublished: updatedData.isPublished,
      },
      { new: true }
    );

    if (!updatedTermsAndConditions) {
      throw new Error("Terms and conditions not found");
    }

    return updatedTermsAndConditions;
  } catch (error) {
    console.error("Error updating terms and conditions:", error);
    throw error;
  }
};

// Update the 'isPublished' status of Terms and Conditions
const updateIsPublishedStatus = async (id, isPublished) => {
  try {
    // Find and update the 'isPublished' status of the Terms and Conditions
    const updatedTermsAndConditions = await TermsAndConditions.findByIdAndUpdate(
      id,
      { isPublished },  // Only update 'isPublished' status
      { new: true }
    );

    if (!updatedTermsAndConditions) {
      throw new Error("Terms and conditions not found");
    }

    return updatedTermsAndConditions;
  } catch (error) {
    console.error("Error updating 'isPublished' status:", error);
    throw error;
  }
};

// Delete a Terms and Conditions
const deleteTermsAndConditions = async (id) => {
  try {
    const deletedTermsAndConditions = await TermsAndConditions.findByIdAndDelete(id);
    if (!deletedTermsAndConditions) {
      throw new Error("Terms and conditions not found");
    }
    return { message: "Terms and conditions deleted successfully", deletedTermsAndConditions };
  } catch (error) {
    console.error("Error deleting terms and conditions:", error);
    throw error;
  }
};

module.exports = {
  createTermsAndConditions,
  getTermsAndConditions,
  getTermsAndConditionsById,
  updateTermsAndConditions,
  deleteTermsAndConditions,
  updateIsPublishedStatus,
};
