const { Shift, ShiftChangeRequest, Admins } = require("../models"); // Importing the Shift model
const { sendNotification } = require("./notification.service");

// Create a new Shift
const createShift = async (data) => {
  console.log(data);
  
  try {
    const shift = await Shift.create(data);
    return shift;
  } catch (error) {
    console.error("Error creating shift:", error);
    throw error;
  }
};

// Get all Shifts with optional filters
const getShifts = async (filters = {}, options = {}) => {
  try {
    const query = {};

    // Combined $or search across shiftName, startTime, and endTime
    if (filters.name) {
      const regex = { $regex: filters.name, $options: "i" };
      query.$or = [
        { shiftName: regex },
        { startTime: regex },
        { endTime: regex }
      ];
    }

    // Filter by isPublished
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

    const total = await Shift.countDocuments(query);
    const data = await Shift.find(query)
      .sort(sortOptions)
      .skip(skip)
      .limit(limit);

    return {
      data,
      total,
      totalPages: Math.ceil(total / limit),
    };
  } catch (error) {
    console.error("Error getting shifts with filters:", error);
    throw error;
  }
};


// Get a Shift by ID
const getShiftById = async (id) => {
  try {
    const shift = await Shift.findById(id);
    if (!shift) {
      throw new Error("Shift not found");
    }
    return shift;
  } catch (error) {
    console.error("Error getting shift by ID:", error);
    throw error;
  }
};

// Update Shift (fields like shiftName, startTime, endTime, and isPublished)
const updateShift = async (id, updatedData) => {
  try {
    const updatedShift = await Shift.findByIdAndUpdate(id, updatedData, {
      new: true,
    });

    if (!updatedShift) {
      throw new Error("Shift not found");
    }

    return updatedShift;
  } catch (error) {
    console.error("Error updating shift:", error);
    throw error;
  }
};

// Update only isPublished status
const updateIsPublishedStatus = async (id, isPublished) => {
  try {
    const updatedShift = await Shift.findByIdAndUpdate(
      id,
      { isPublished },
      { new: true }
    );

    if (!updatedShift) {
      throw new Error("Shift not found");
    }

    return updatedShift;
  } catch (error) {
    console.error("Error updating isPublished status:", error);
    throw error;
  }
};

// Delete Shift
const deleteShift = async (id) => {
  try {
    const deletedShift = await Shift.findByIdAndDelete(id);
    if (!deletedShift) {
      throw new Error("Shift not found");
    }
    return { message: "Shift deleted successfully", deletedShift };
  } catch (error) {
    console.error("Error deleting shift:", error);
    throw error;
  }
};

// Create Shift Change Request
const createShiftChangeRequest = async (data) => {
  try {
     // Check if there is already a pending request for this employee
     const existingRequest = await ShiftChangeRequest.findOne({
      employeeId: data.employeeId,
      status: "pending",
    });

    if (existingRequest) {
      // If a pending request exists, do not create a new one
      throw new Error("A shift change request is already pending for this employee.");
    }
    const request = await ShiftChangeRequest.create(data);
    return request;
  } catch (error) {
    console.error("Error creating shift change request:", error);
    throw error;
  }
};

// List all Shift Change Requests (with optional filters)
const getShiftChangeRequests = async (filters = {}, options = {}) => {
  try {
    const query = {};
                 
    // Filter by status (MUST keep this)
    if (filters.status) {
      query.status = filters.status.toLowerCase();
    }

    // Fetch from DB
    const rawData = await ShiftChangeRequest.find(query)
      .populate({
        path: "employeeId",
        populate: [
          { path: "department_id", select: "departmentName" },
          { path: "designation_id", select: "designationName" },
          { path: "role_id", select: "name" },
        ],
      })
      .populate("currentShift")
      .populate("requestedShift")
      .sort({ created_at: -1 });

    // 🧠 Apply search on populated fields in JS (after fetching)
    const search = filters.search?.toLowerCase() || "";

    const filteredData = rawData.filter((item) => {
      const emp = item.employeeId;

      const fullName = `${emp?.firstName || ""} ${emp?.lastName || ""}`.toLowerCase();
      const designation = emp?.designation_id?.designationName?.toLowerCase() || "";
      const department = emp?.department_id?.departmentName?.toLowerCase() || "";
      const role = emp?.role_id?.name?.toLowerCase() || "";
      const status = item.status?.toLowerCase() || "";

      return (
        fullName.includes(search) ||
        designation.includes(search) ||
        department.includes(search) ||
        role.includes(search) ||
        status.includes(search)
      );
    });

    // Pagination
    const total = filteredData.length;
    const page = options.page || 1;
    const limit = options.limit || 10;
    const skip = (page - 1) * limit;
    const paginatedData = filteredData.slice(skip, skip + limit);

    // Map extra fields
    const data = paginatedData.map((item) => ({
      ...item.toObject(),
      employeeName: `${item.employeeId?.firstName || ""} ${item.employeeId?.lastName || ""}`.trim(),
      departmentName: item.employeeId?.department_id?.departmentName || "",
      designationName: item.employeeId?.designation_id?.designationName || "",
      roleName: item.employeeId?.role_id?.name || "",
    }));

    return {
      data,
      total,
      totalPages: Math.ceil(total / limit),
    };
  } catch (error) {
    console.error("Error listing shift change requests:", error);
    throw error;
  }
};



// Get Shift Change Request by ID
const getShiftChangeRequestById = async (id) => {
  try {
    const request = await ShiftChangeRequest.findById(id)
      .populate("employeeId", "empId name role department designation")
      .populate("currentShift")
      .populate("requestedShift");

    if (!request) {
      throw new Error("Shift change request not found");
    }

    return request;
  } catch (error) {
    console.error("Error fetching shift change request by ID:", error);
    throw error;
  }
};

// Update Shift Change Request Status (approve/reject)
const updateShiftChangeRequestStatus = async (id, status, approvedBy) => {
  try {
    const allowedStatuses = ["approved", "rejected"];
    if (!allowedStatuses.includes(status)) {
      throw new Error("Invalid status");
    }

    const request = await ShiftChangeRequest.findById(id)
      .populate("employeeId")
      .populate("requestedShift")
      .populate("currentShift");

    if (!request) {
      throw new Error("Shift change request not found");
    }

    const sender = await Admins.findById(approvedBy, "firstName , lastName");
    const receiver = await Admins.findById(request.employeeId, "firstName");

    if (status === "approved") {
      await Admins.findByIdAndUpdate(
        request.employeeId._id,
        { shiftTime_id: request.requestedShift._id, updated_at: new Date() }
      );
    }

    const updatedRequest = await ShiftChangeRequest.findByIdAndUpdate(
      id,
      { status, approvedBy:approvedBy, updated_at: new Date() },
      { new: true }
    );

    const notification = {
      module:"shiftChangeRequest",
      title: "Shift Change Request",
      receiver: {
        name:receiver.firstName,
        id: request.employeeId,
      },
      sender: {
        name: `${sender.firstName} ${sender.lastName}`,
        id: approvedBy,
      },
      status,
      keywords: ["Shift Change", status],
    }
    // Send Notification on Status Change
    await sendNotification(notification);

    return updatedRequest;
  } catch (error) {
    console.error("Error updating shift change request status:", error);
    throw error;
  }
};

// delete the change request 
const deleteShiftChangeRequest = async (id) => {
  try {
    const deletedRequest = await ShiftChangeRequest.findByIdAndDelete(id);

    if (!deletedRequest) {
      throw new Error("Shift change request not found");
    }

    return {
      message: "Shift change request deleted successfully",
      data: deletedRequest,
    };
  } catch (error) {
    console.error("Error deleting shift change request:", error.message);
    throw error;
  }
};

module.exports = {
  createShift,
  getShifts,
  getShiftById,
  updateShift,
  updateIsPublishedStatus,
  deleteShift,
// Shift User change Request 
  createShiftChangeRequest,
  getShiftChangeRequests,
  getShiftChangeRequestById,
  updateShiftChangeRequestStatus,
  deleteShiftChangeRequest,
};
