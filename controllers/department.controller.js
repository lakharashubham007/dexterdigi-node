const httpStatus = require("http-status");
const catchAsync = require("../utils/catchAsync");
const { departmentService } = require("../services");

// Create Department
const createDepartment = catchAsync(async (req, res) => {
  const department = await departmentService.createDepartment(req.body);
  res.status(httpStatus.CREATED).json({
    success: true,
    department,
    message: "Department created successfully!",
  });
});

// Get All Departments with optional filters
// Get All Departments with optional filters, pagination, and sorting
const getDepartments = catchAsync(async (req, res) => {
  const filters = {
    name: req.query.name,
    isPublished: req.query.isPublished,
  };

  const options = {
    page: parseInt(req.query.page, 10) || 1,
    limit: parseInt(req.query.limit, 10) || 10,
    sortBy: req.query.sortBy || "createdAt",
    order: req.query.order === "asc" ? 1 : -1, // Mongo uses 1 for ASC and -1 for DESC
  };

  const { data, total, totalPages } = await departmentService.getDepartments(filters, options);

  res.json({
    success: true,
    departments: data,
    total,
    totalPages,
    currentPage: options.page,
    rowsPerPage: options.limit,
  });
});

// Get Single Department by ID
const getDepartmentById = catchAsync(async (req, res) => {
  const department = await departmentService.getDepartmentById(req.params.id);
  if (!department) {
    return res.status(httpStatus.NOT_FOUND).json({
      success: false,
      message: "Department not found",
    });
  }
  res.json({ success: true, department });
});

// Update Department
const updateDepartment = catchAsync(async (req, res) => {
  const updatedDepartment = await departmentService.updateDepartment(req.params.id, req.body);
  res.json({
    success: true,
    department: updatedDepartment,
    message: "Department updated successfully!",
  });
});

// Update Only isPublished Status
const updateIsPublishedStatus = catchAsync(async (req, res) => {
  const { id } = req.params;
  const { isPublished } = req.body;
  const updatedDepartment = await departmentService.updateIsPublishedStatus(id, isPublished);
  res.json({
    success: true,
    department: updatedDepartment,
    message: "Publish status updated successfully!",
  });
});

// Delete Department
const deleteDepartment = catchAsync(async (req, res) => {
  await departmentService.deleteDepartment(req.params.id);
  res.json({
    success: true,
    message: "Department deleted successfully!",
  });
});

module.exports = {
  createDepartment,
  getDepartments,
  getDepartmentById,
  updateDepartment,
  updateIsPublishedStatus,
  deleteDepartment,
};
