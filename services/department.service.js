const { Department } = require("../models"); // Importing the Department model

// Create a new Department
const createDepartment = async (data) => {
  try {
    const department = await Department.create(data);
    return department;
  } catch (error) {
    console.error("Error creating department:", error);
    throw error;
  }
};

// Get all Departments
const getDepartments = async (filters = {}, options = {}) => {
  try {
    const query = {};

    // Search by name (case-insensitive)
    if (filters.name) {
      query.departmentName = { $regex: filters.name, $options: "i" };
    }

    // Filter by publish status
    if (typeof filters.isPublished !== "undefined") {
      query.isPublished = filters.isPublished === "true";
    }

    const page = options.page || 1;
    const limit = options.limit || 10;
    const skip = (page - 1) * limit;

    const sortOptions = {};
    if (options.sortBy) {
      sortOptions[options.sortBy] = options.order || -1;
    }

    const total = await Department.countDocuments(query);
    const data = await Department.find(query)
      .sort(sortOptions)
      .skip(skip)
      .limit(limit);

    return {
      data,
      total,
      totalPages: Math.ceil(total / limit),
    };
  } catch (error) {
    console.error("Error getting departments with filters:", error);
    throw error;
  }
};

  

// Get a Department by ID
const getDepartmentById = async (id) => {
  try {
    const department = await Department.findById(id);
    if (!department) {
      throw new Error("Department not found");
    }
    return department;
  } catch (error) {
    console.error("Error getting department by ID:", error);
    throw error;
  }
};

// Update Department (name and isPublished)
const updateDepartment = async (id, updatedData) => {
  try {
    const updatedDepartment = await Department.findByIdAndUpdate(
      id,
      {
        name: updatedData.name,
        isPublished: updatedData.isPublished,
      },
      { new: true }
    );

    if (!updatedDepartment) {
      throw new Error("Department not found");
    }

    return updatedDepartment;
  } catch (error) {
    console.error("Error updating department:", error);
    throw error;
  }
};

// Update only isPublished status
const updateIsPublishedStatus = async (id, isPublished) => {
  try {
    const updatedDepartment = await Department.findByIdAndUpdate(
      id,
      { isPublished },
      { new: true }
    );

    if (!updatedDepartment) {
      throw new Error("Department not found");
    }

    return updatedDepartment;
  } catch (error) {
    console.error("Error updating isPublished status:", error);
    throw error;
  }
};

// Delete Department
const deleteDepartment = async (id) => {
  try {
    const deletedDepartment = await Department.findByIdAndDelete(id);
    if (!deletedDepartment) {
      throw new Error("Department not found");
    }
    return { message: "Department deleted successfully", deletedDepartment };
  } catch (error) {
    console.error("Error deleting department:", error);
    throw error;
  }
};

module.exports = {
  createDepartment,
  getDepartments,
  getDepartmentById,
  updateDepartment,
  updateIsPublishedStatus,
  deleteDepartment,
};
