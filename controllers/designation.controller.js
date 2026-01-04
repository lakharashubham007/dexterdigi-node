const httpStatus = require("http-status");
const catchAsync = require("../utils/catchAsync");
const { designationService } = require("../services");

// Create Designation
const createDesignation = catchAsync(async (req, res) => {
  const designation = await designationService.createDesignation(req.body);
  res.status(httpStatus.CREATED).json({
    success: true,
    designation,
    message: "Designation created successfully!",
  });
});

// Get All Designations with optional filters
const getDesignations = catchAsync(async (req, res) => {
  const filters = {
    name: req.query.name,
    department_id: req.query.department_id,
    isPublished: req.query.isPublished,
  };

  const options = {
    page: parseInt(req.query.page, 10) || 1,
    limit: parseInt(req.query.limit, 10) || 10,
    sortBy: req.query.sortBy || "createdAt",
    order: req.query.order === "asc" ? 1 : -1,
  };

  const { data, total, totalPages } = await designationService.getDesignations(filters, options);

  res.json({
    success: true,
    designations: data,
    total,
    totalPages,
    currentPage: options.page,
    rowsPerPage: options.limit,
  });
});


// Get Single Designation by ID
const getDesignationById = catchAsync(async (req, res) => {
  const designation = await designationService.getDesignationById(req.params.id);
  if (!designation) {
    return res.status(httpStatus.NOT_FOUND).json({
      success: false,
      message: "Designation not found",
    });
  }
  res.json({ success: true, designation });
});

// Update Designation
const updateDesignation = catchAsync(async (req, res) => {
  const updatedDesignation = await designationService.updateDesignation(req.params.id, req.body);
  res.json({
    success: true,
    designation: updatedDesignation,
    message: "Designation updated successfully!",
  });
});

// Update Only isPublished Status
const updateIsPublishedStatus = catchAsync(async (req, res) => {
  const updatedDesignation = await designationService.updateIsPublishedStatus(
    req.params.id,
    req.body.isPublished
  );
  res.json({
    success: true,
    designation: updatedDesignation,
    message: "Publish status updated successfully!",
  });
});

// Delete Designation
const deleteDesignation = catchAsync(async (req, res) => {
  await designationService.deleteDesignation(req.params.id);
  res.json({
    success: true,
    message: "Designation deleted successfully!",
  });
});

module.exports = {
  createDesignation,
  getDesignations,
  getDesignationById,
  updateDesignation,
  updateIsPublishedStatus,
  deleteDesignation,
};
