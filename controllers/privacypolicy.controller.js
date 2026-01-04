const httpStatus = require("http-status");
const catchAsync = require("../utils/catchAsync");
const { privacyPolicyService } = require("../services");

// Create a new Privacy Policy
const createPrivacyPolicy = async (req, res) => {
  try {
    const privacyPolicy = await privacyPolicyService.createPrivacyPolicy(req.body);
    res.status(httpStatus.CREATED).json({
      success: true,
      privacyPolicy,
      message: "Privacy Policy Created Successfully!",
    });
  } catch (error) {
    console.error("Error creating privacy policy:", error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// Get all Privacy Policies
const getPrivacyPolicies = catchAsync(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const sortBy = req.query.sortBy || "createdAt";
  const sortDirection = req.query.sortDirection === "asc" ? 1 : -1; 
  const search = req.query.search || "";
  const status = req.query.status;

  const { privacyPolicies, totalItems } =
    await privacyPolicyService.getPrivacyPolicies(
      page,
      limit,
      sortBy,
      sortDirection,
      search,
      status
    );

  res.json({
    success: true,
    privacyPolicies,
    totalItems,
    currentPage: page,
    itemsPerPage: limit,
  });
});

// Get a specific Privacy Policy by ID
const getPrivacyPolicyById = catchAsync(async (req, res) => {
  const { id } = req.params;
  const privacyPolicy = await privacyPolicyService.getPrivacyPolicyById(id);
  if (!privacyPolicy) {
    return res.status(httpStatus.NOT_FOUND).json({
      success: false,
      message: "Privacy Policy not found",
    });
  }
  res.json({
    success: true,
    privacyPolicy,
  });
});

// Update Privacy Policy by ID
const updatePrivacyPolicy = catchAsync(async (req, res) => {
  const { id } = req.params;
  const updatedData = req.body;
  const updatedPrivacyPolicy = await privacyPolicyService.updatePrivacyPolicy(id, updatedData);
  res.json({
    success: true,
    privacyPolicy: updatedPrivacyPolicy,
    message: "Privacy Policy Updated Successfully!",
  });
});

// Update the 'isPublished' status of Privacy Policy
const updateIsPublishedStatus = catchAsync(async (req, res) => {
  const { id } = req.params;
  const { isPublished } = req.body;
  const updatedPrivacyPolicy = await privacyPolicyService.updateIsPublishedStatus(id, isPublished);
  res.json({
    success: true,
    privacyPolicy: updatedPrivacyPolicy,
    message: "Privacy Policy 'isPublished' Status Updated Successfully!",
  });
});

// Delete a Privacy Policy by ID
const deletePrivacyPolicy = catchAsync(async (req, res) => {
  const { id } = req.params;
  await privacyPolicyService.deletePrivacyPolicy(id);
  res.json({
    success: true,
    message: "Privacy Policy Deleted Successfully!",
  });
});

module.exports = {
  createPrivacyPolicy,
  getPrivacyPolicies,
  getPrivacyPolicyById,
  updatePrivacyPolicy,
  updateIsPublishedStatus,
  deletePrivacyPolicy,
};
