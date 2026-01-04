const { Designation } = require("../models"); // Importing the Designation model

// Create a new Designation
const createDesignation = async (data) => {
  try {
    const designation = await Designation.create(data);
    return designation;
  } catch (error) {
    console.error("Error creating designation:", error);
    throw error;
  }
};

/// Get all Designations with optional filters, pagination, and sorting
const getDesignations = async (filters = {}, options = {}) => {
  try {
    const matchStage = {};

    // Match designationName
    if (filters.name) {
      matchStage.designationName = { $regex: filters.name, $options: "i" };
    }

    // Match isPublished
    if (typeof filters.isPublished !== "undefined") {
      matchStage.isPublished = filters.isPublished === "true";
    }

    const page = options.page || 1;
    const limit = options.limit || 10;
    const skip = (page - 1) * limit;

    const sortField = options.sortBy || "created_at";
    const sortOrder = options.order === "asc" ? 1 : -1;

    const pipeline = [
      { $match: matchStage },
      {
        $lookup: {
          from: "departments",
          localField: "department_id",
          foreignField: "_id",
          as: "department",
        },
      },
      { $unwind: "$department" },
    ];

    // Match department name
    if (filters.departmentName) {
      pipeline.push({
        $match: {
          "department.name": { $regex: filters.departmentName, $options: "i" },
        },
      });
    }

    // Count total after all filters
    const countPipeline = [...pipeline, { $count: "total" }];
    const totalCountResult = await Designation.aggregate(countPipeline);
    const total = totalCountResult[0]?.total || 0;

    // Add sort, skip, limit
    pipeline.push(
      { $sort: { [sortField]: sortOrder } },
      { $skip: skip },
      { $limit: limit }
    );

    const data = await Designation.aggregate(pipeline);

    return {
      data,
      total,
      totalPages: Math.ceil(total / limit),
    };
  } catch (error) {
    console.error("Error getting designations with department filter:", error);
    throw error;
  }
};



// Get a Designation by ID
const getDesignationById = async (id) => {
  try {
    const designation =
      await Designation.findById(id).populate("department_id");
    if (!designation) {
      throw new Error("Designation not found");
    }
    return designation;
  } catch (error) {
    console.error("Error getting designation by ID:", error);
    throw error;
  }
};

// Update Designation (name, department_id, isPublished)
const updateDesignation = async (id, updatedData) => {
  try {
    const updatedDesignation = await Designation.findByIdAndUpdate(
      id,
      {
        designationName: updatedData.designationName,
        department_id: updatedData.department_id,
        isPublished: updatedData.isPublished,
      },
      { new: true }
    );

    if (!updatedDesignation) {
      throw new Error("Designation not found");
    }

    return updatedDesignation;
  } catch (error) {
    console.error("Error updating designation:", error);
    throw error;
  }
};

// Update only isPublished status
const updateIsPublishedStatus = async (id, isPublished) => {
  try {
    const updatedDesignation = await Designation.findByIdAndUpdate(
      id,
      { isPublished },
      { new: true }
    );

    if (!updatedDesignation) {
      throw new Error("Designation not found");
    }

    return updatedDesignation;
  } catch (error) {
    console.error("Error updating isPublished status:", error);
    throw error;
  }
};

// Delete Designation
const deleteDesignation = async (id) => {
  try {
    const deletedDesignation = await Designation.findByIdAndDelete(id);
    if (!deletedDesignation) {
      throw new Error("Designation not found");
    }
    return { message: "Designation deleted successfully", deletedDesignation };
  } catch (error) {
    console.error("Error deleting designation:", error);
    throw error;
  }
};

module.exports = {
  createDesignation,
  getDesignations,
  getDesignationById,
  updateDesignation,
  updateIsPublishedStatus,
  deleteDesignation,
};
