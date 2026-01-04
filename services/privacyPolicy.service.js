const { PrivacyPolicy } = require("../models"); // Importing the PrivacyPolicy model

// Create a new Privacy Policy
const createPrivacyPolicy = async (data) => {
  try {
    const privacyPolicy = await PrivacyPolicy.create(data);
    return privacyPolicy;
  } catch (error) {
    console.error("Error creating privacy policy:", error);
    throw error;
  }
};

// Get all Privacy Policies
const getPrivacyPolicies = async (page, limit, sortBy, sortDirection, search, status) => {
  try {
    const query = {};

    if (search) {
      query.title = { $regex: search, $options: "i" };
    }

    if (status !== undefined && (status === "true" || status === "false")) {
      query.isPublished = status === "true";
    }

    const sortOptions = {};
    if (sortBy === "createdAt" || sortBy === "title" || sortBy === "isPublished") {
      sortOptions[sortBy] = sortDirection;
    } else {
      sortOptions.createdAt = -1;
    }

    const privacyPolicies = await PrivacyPolicy.find(query)
      .sort(sortOptions)
      .skip((page - 1) * limit)
      .limit(limit);

    const totalItems = await PrivacyPolicy.countDocuments(query); 

    return { privacyPolicies, totalItems };
  } catch (error) {
    console.error("Error getting privacy policies:", error);
    throw error;
  }
};

// Get a Privacy Policy by its ID
const getPrivacyPolicyById = async (id) => {
  try {
    const privacyPolicy = await PrivacyPolicy.findById(id);
    if (!privacyPolicy) {
      throw new Error("Privacy policy not found");
    }
    return privacyPolicy;
  } catch (error) {
    console.error("Error getting privacy policy by ID:", error);
    throw error;
  }
};

// Update a Privacy Policy (includes content, shortDescription, and isPublished status)
const updatePrivacyPolicy = async (id, updatedData) => {
  try {
    const updatedPrivacyPolicy = await PrivacyPolicy.findByIdAndUpdate(
      id,
      {
        title: updatedData.title,
        shortDescription: updatedData.shortDescription,
        policyContent: updatedData.policyContent,
        isPublished: updatedData.isPublished,
      },
      { new: true }
    );

    if (!updatedPrivacyPolicy) {
      throw new Error("Privacy policy not found");
    }

    return updatedPrivacyPolicy;
  } catch (error) {
    console.error("Error updating privacy policy:", error);
    throw error;
  }
};

// Update the 'isPublished' status of Privacy Policy
const updateIsPublishedStatus = async (id, isPublished) => {
  try {
    // Find and update the 'isPublished' status of the Privacy Policy
    const updatedPrivacyPolicy = await PrivacyPolicy.findByIdAndUpdate(
      id,
      { isPublished }, // Only update 'isPublished' status
      { new: true }
    );

    if (!updatedPrivacyPolicy) {
      throw new Error("Privacy policy not found");
    }

    return updatedPrivacyPolicy;
  } catch (error) {
    console.error("Error updating 'isPublished' status:", error);
    throw error;
  }
};

// Delete a Privacy Policy
const deletePrivacyPolicy = async (id) => {
  try {
    const deletedPrivacyPolicy = await PrivacyPolicy.findByIdAndDelete(id);
    if (!deletedPrivacyPolicy) {
      throw new Error("Privacy policy not found");
    }
    return { message: "Privacy policy deleted successfully", deletedPrivacyPolicy };
  } catch (error) {
    console.error("Error deleting privacy policy:", error);
    throw error;
  }
};

module.exports = {
  createPrivacyPolicy,
  getPrivacyPolicies,
  getPrivacyPolicyById,
  updatePrivacyPolicy,
  deletePrivacyPolicy,
  updateIsPublishedStatus,
};
