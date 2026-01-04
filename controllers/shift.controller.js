const httpStatus = require("http-status");
const catchAsync = require("../utils/catchAsync");
const { shiftService } = require("../services");

// ========================== Shift Management ========================= //

const createShift = catchAsync(async (req, res) => {
  const shift = await shiftService.createShift(req.body);
  res.status(httpStatus.CREATED).json({
    success: true,
    shift,
    message: "Shift created successfully!",
  });
});

const getShifts = catchAsync(async (req, res) => {
  const filters = {
    name: req.query.name,
    isPublished: req.query.isPublished,
  };

  const options = {
    page: parseInt(req.query.page, 10) || 1,
    limit: parseInt(req.query.limit, 10) || 10,
    sortBy: req.query.sortBy || "createdAt",
    order: req.query.order === "asc" ? 1 : -1,
  };

  const { data, total, totalPages } = await shiftService.getShifts(filters, options);

  res.json({
    success: true,
    shifts: data,
    total,
    totalPages,
    currentPage: options.page,
    rowsPerPage: options.limit,
  });
});

const getShiftById = catchAsync(async (req, res) => {
  const shift = await shiftService.getShiftById(req.params.id);
  if (!shift) {
    return res.status(httpStatus.NOT_FOUND).json({
      success: false,
      message: "Shift not found",
    });
  }
  res.json({ success: true, shift });
});

const updateShift = catchAsync(async (req, res) => {
  const updatedShift = await shiftService.updateShift(req.params.id, req.body);
  res.json({
    success: true,
    shift: updatedShift,
    message: "Shift updated successfully!",
  });
});

const updateIsPublishedStatus = catchAsync(async (req, res) => {
  const { id } = req.params;
  const { isPublished } = req.body;
  const updatedShift = await shiftService.updateIsPublishedStatus(id, isPublished);
  res.json({
    success: true,
    shift: updatedShift,
    message: "Publish status updated successfully!",
  });
});

const deleteShift = catchAsync(async (req, res) => {
  await shiftService.deleteShift(req.params.id);
  res.json({
    success: true,
    message: "Shift deleted successfully!",
  });
});

// ========================== Shift Change Request ========================= //

// Create a new shift change request
const createShiftChangeRequest = catchAsync(async (req, res) => {
  const request = await shiftService.createShiftChangeRequest(req.body);
  res.status(httpStatus.CREATED).json({
    success: true,
    request,
    message: "Shift change request submitted!",
  });
});

// Get list of shift change requests (admin view)
const getShiftChangeRequests = catchAsync(async (req, res) => {
  const filters = {
    status: req.query.status,
    search: req.query.search,
  };

  const options = {
    page: parseInt(req.query.page, 10) ,
    limit: parseInt(req.query.limit, 10),
  };

  const { data, total, totalPages } = await shiftService.getShiftChangeRequests(filters, options);

  res.json({
    success: true,
    requests: data,
    total,
    totalPages,
    currentPage: options.page,
    rowsPerPage: options.limit,
  });
});

// Get single shift change request by ID
const getShiftChangeRequestById = catchAsync(async (req, res) => {
  const request = await shiftService.getShiftChangeRequestById(req.params.id);
  if (!request) {
    return res.status(httpStatus.NOT_FOUND).json({
      success: false,
      message: "Shift change request not found",
    });
  }
  res.json({ success: true, request });
});

// Update request status (approve or reject)
const updateShiftChangeRequestStatus = catchAsync(async (req, res) => {
  const approvedByUser = req.user.sub;
  const { status } = req.body;
  const request = await shiftService.updateShiftChangeRequestStatus(req.params.id, status, approvedByUser);

  res.json({
    success: true,
    request,
    message: `Shift change request ${status === "approved" ? "approved" : "rejected"} successfully!`,
  });
});

// Delete shift change request
const deleteShiftChangeRequest = catchAsync(async (req, res) => {
  await shiftService.deleteShiftChangeRequest(req.params.id);
  res.json({
    success: true,
    message: "Shift change request deleted successfully!",
  });
});


module.exports = {
  createShift,
  getShifts,
  getShiftById,
  updateShift,
  updateIsPublishedStatus,
  deleteShift,

  // Shift Change Request
  createShiftChangeRequest,
  getShiftChangeRequests,
  getShiftChangeRequestById,
  updateShiftChangeRequestStatus,
  deleteShiftChangeRequest,
};
