const httpStatus = require("http-status");
const catchAsync = require("../utils/catchAsync");
const { termsAndConditionsService } = require("../services");

// Create a new Terms and Conditions
const createTermsAndConditions = async (req, res) => {
  try {
    const termsAndConditions = await termsAndConditionsService.createTermsAndConditions(req.body);
    res.status(httpStatus.CREATED).json({
      success: true,
      termsAndConditions,
      message: "Terms and Conditions Created Successfully!",
    });
  } catch (error) {
    console.error('Error creating terms and conditions:', error);
    res.status(500).json({
      success: false,
      message: 'Internal Server Error',
    });
  }
};

// Get all Terms and Conditions
const getTermsAndConditions = catchAsync(async (req, res) => {
  const { page = 1, limit = 10, sortBy = 'created_at', sortOrder = 'desc', searchQuery, filterStatus } = req.query;

  const options = {
    page: parseInt(page, 10),
    limit: parseInt(limit, 10),
    sortBy,
    sortOrder,
    searchQuery,
    filterStatus,
  };

  const result = await termsAndConditionsService.getTermsAndConditions(options);

  res.json({
    success: true,
    termsAndConditions: result.termsAndConditions,
    totalItems: result.totalItems,
    totalPages: result.totalPages,
    currentPage: result.currentPage,
    rowsPerPage: result.rowsPerPage,
  });
});

// Get a specific Terms and Conditions by ID
const getTermsAndConditionsById = catchAsync(async (req, res) => {
  const { id } = req.params;
  const termsAndConditions = await termsAndConditionsService.getTermsAndConditionsById(id);
  if (!termsAndConditions) {
    return res.status(httpStatus.NOT_FOUND).json({
      success: false,
      message: "Terms and Conditions not found",
    });
  }
  res.json({
    success: true,
    termsAndConditions,
  });
});

// Update Terms and Conditions by ID
const updateTermsAndConditions = catchAsync(async (req, res) => {
  const { id } = req.params;
  const updatedData = req.body;
  const updatedTermsAndConditions = await termsAndConditionsService.updateTermsAndConditions(id, updatedData);
  res.json({
    success: true,
    termsAndConditions: updatedTermsAndConditions,
    message: "Terms and Conditions Updated Successfully!",
  });
});

// Update the 'isPublished' status of Terms and Conditions
const updateIsPublishedStatus = catchAsync(async (req, res) => {
  const { id } = req.params;
  const { isPublished } = req.body;
  const updatedTermsAndConditions = await termsAndConditionsService.updateIsPublishedStatus(id, isPublished);
  res.json({
    success: true,
    termsAndConditions: updatedTermsAndConditions,
    message: "Terms and Conditions 'isPublished' Status Updated Successfully!",
  });
});

// Delete a Terms and Conditions by ID
const deleteTermsAndConditions = catchAsync(async (req, res) => {
  const { id } = req.params;
  await termsAndConditionsService.deleteTermsAndConditions(id);
  res.json({
    success: true,
    message: "Terms and Conditions Deleted Successfully!",
  });
});

module.exports = {
  createTermsAndConditions,
  getTermsAndConditions,
  getTermsAndConditionsById,
  updateTermsAndConditions,
  updateIsPublishedStatus,
  deleteTermsAndConditions,
};
