const { Admins, Vendors, Clients } = require("../models");
const httpStatus = require("http-status");
const ApiError = require("../utils/ApiError");
const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");
const attendanceService = require('./attendance.service');
const taskService = require('./task.service');

// Create User (Admin) with department, designation, and personal email
const createUser = async (userBody) => {
  if (await Admins.isEmailTaken(userBody.email)) {
    throw new ApiError(httpStatus.OK, "Email already taken");
  } else {
    // Hash password before saving
    const hashedPassword = await bcrypt.hash(userBody.password, 10);

    // Validate department_id and designation_id
    if (userBody.department_id && !mongoose.Types.ObjectId.isValid(userBody.department_id)) {
      throw new ApiError(httpStatus.BAD_REQUEST, "Invalid department_id");
    }
    if (userBody.designation_id && !mongoose.Types.ObjectId.isValid(userBody.designation_id)) {
      throw new ApiError(httpStatus.BAD_REQUEST, "Invalid designation_id");
    }

    // Create new user with hashed password and new fields
    const newUser = await Admins.create({
      ...userBody,
      password: hashedPassword,
    });
    console.log("newUser", newUser);
    return newUser;
  }
};

// Create Client with password hashing
const createClient = async (userBody) => {
  if (await Clients.isEmailTaken(userBody.email)) {
    throw new ApiError(httpStatus.OK, "Email already taken");
  } else {
    const hashedPassword = await bcrypt.hash(userBody.password, 10);
    const newUser = await Clients.create({
      ...userBody,
      password: hashedPassword,
    });
    console.log("newUser", newUser);
    return newUser;
  }
};

// Delete Client by ID
const deleteClient = async (id) => {
  const newUser = await Admins.findByIdAndDelete(id);
  return { message: "Employee deleted Successfully", success: true };
};

// Update Employee (Admin) with new fields
const updateEmployee = async (id, data) => {
  console.log(data, "---------------data---------------");

  // Validate department_id and designation_id
  if (data.department_id && !mongoose.Types.ObjectId.isValid(data.department_id)) {
    throw new ApiError(httpStatus.BAD_REQUEST, "Invalid department_id");
  }
  if (data.designation_id && !mongoose.Types.ObjectId.isValid(data.designation_id)) {
    throw new ApiError(httpStatus.BAD_REQUEST, "Invalid designation_id");
  }

  // Update employee and return
  const User = await Admins.findByIdAndUpdate(id, data, {
    new: true,
  });

  return { message: "Employee Updated Successfully", success: true, User };
};

const findEmployeeById = async (id) => {
  const User = await Admins.findById(id)
    .populate("role_id", "name")
    .populate("department_id", "departmentName")
    .populate("designation_id", "designationName")
    .populate("shiftTime_id", "shiftName startTime endTime");
  if (!User) return { message: "User not found", success: false };

  // Attendance analytics
  let attendanceStats = null;
  try {
    attendanceStats = await attendanceService.getEmployeeAttendanceStats(id);
  } catch (e) { attendanceStats = null; }

  // Task analytics
  let taskStats = null;
  try {
    taskStats = await taskService.getEmployeeTaskStats(id);
  } catch (e) { taskStats = null; }
  
  // Mock documents (replace with real fetch if you add a model)
  const documents = [
    { url: `/images/sample1.png`, thumbnailUrl: `/images/sample1_thumb.png` },
    { url: `/images/sample2.png`, thumbnailUrl: `/images/sample2_thumb.png` },
  ];

  return {
    message: "Employee Fetched Successfully",
    success: true,
    User,
    attendanceStats,
    taskStats,
    documents,
  };
};

// Get Admins with pagination, search, and population
const getAdmins = async ({ page, limit, sort, search }) => {
  const query = {};

  // If there's a search term, add it to the query
  if (search) {
    query.$or = [
      { firstName: { $regex: search, $options: "i" } },
      { lastName: { $regex: search, $options: "i" } },
      { email: { $regex: search, $options: "i" } },
    ];
  }

  const sortOptions = sort ? { [sort]: 1 } : { createdAt: -1 };
  const skip = (page - 1) * limit;

  try {
    const admin = await Admins.find(query)
      .sort(sortOptions)
      .skip(skip)
      .limit(limit)
      .populate("role_id")
      .populate("department_id", "departmentName")
      .populate("designation_id", "designationName")
      .populate("shiftTime_id",);

    // Optionally, include total count for pagination
    const total = await Admins.countDocuments(query);
    return { admin, total, page, totalPages: Math.ceil(total / limit) };
  } catch (error) {
    console.error("Error getting admin:", error);
    throw error;
  }
};

// Get user by email
const getUserByEmail = async (email) => {
  return await Admins.findOne({ email: email });
};

// Get vendor by email
const getVendorByEmail = async (email) => {
  return await Vendors.findOne({ email: email });
};

// Get client by email
const getClientByEmail = async (email) => {
  return await Clients.findOne({ email: email });
};

// Get user by remember token
const getUserByToken = async (remembertoken) => {
  return await Admins.findOne({ remembertoken: remembertoken });
};

// Get vendor by remember token
const getVendorByToken = async (remembertoken) => {
  return await Admins.findOne({ remembertoken: remembertoken });
};

// Get client by remember token
const getClientByToken = async (remembertoken) => {
  return await Clients.findOne({ remembertoken: remembertoken });
};

module.exports = {
  createUser,
  getUserByEmail,
  getUserByToken,
  getAdmins,
  getVendorByEmail,
  getVendorByToken,
  createClient,
  getClientByEmail,
  getClientByToken,
  deleteClient,
  findEmployeeById,
  updateEmployee,
};
