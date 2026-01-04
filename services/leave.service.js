const { Leave, Admins, Attendance } = require("../models");
const mongoose = require("mongoose");
const PDFDocument = require("pdfkit");
const ExcelJS = require("exceljs");

// Create a new leave entry

const createLeave = async (data) => {
  try {
    const leave = new Leave(data);
    await leave.save();
    return leave;
  } catch (error) {
    console.error("Error creating leave:", error);
    throw error;
  }
};

// Get all leaves (optionally filter by employeeId)

const getAllLeaves = async (employeeId) => {
  try {
    const filter = {};
    if (employeeId) {
      filter.employeeId = employeeId;
    }

    const leaves = await Leave.find(filter)
      .populate({
        path: "employeeId",
        select: "firstName lastName email",
      })
      .populate({
        path: "approvedBy",
        select: "firstName lastName role_id",
        populate: {
          path: "role_id",
          model: "adminRoles",
          select: "name",
        },
      });

    return leaves;
  } catch (error) {
    console.error("Error fetching leaves:", error);
    throw error;
  }
};

// Get leave by ID
const getLeaveById = async (id) => {
  try {
    const leave = await Leave.findById(id);
    if (!leave) {
      throw new Error("Leave not found");
    }
    return leave;
  } catch (error) {
    console.error("Error fetching leave by ID:", error);
    throw error;
  }
};

// Update leave by ID
const updateLeave = async (id, updatedData) => {
  try {
    const leave = await Leave.findByIdAndUpdate(id, updatedData, { new: true });
    if (!leave) {
      throw new Error("Leave not found");
    }
    return leave;
  } catch (error) {
    console.error("Error updating leave:", error);
    throw error;
  }
};

// Delete leave by ID
const deleteLeave = async (id) => {
  try {
    const leave = await Leave.findByIdAndDelete(id);
    if (!leave) {
      throw new Error("Leave not found");
    }
    return { message: "Leave deleted successfully", leave };
  } catch (error) {
    console.error("Error deleting leave:", error);
    throw error;
  }
};

//  Get leave summary  for an employee
const getLeaveSummary = async (employeeId) => {
  const leaves = await Leave.find({
    employeeId: new mongoose.Types.ObjectId(employeeId),
  });

  const summary = {
    medical: { taken: 0, remaining: 0 },
    casual: { taken: 0, remaining: 0 },
    annual: { taken: 0, remaining: 0 },
    other: { taken: 0, remaining: 0 },
  };

  const maxLeaves = {
    medical: 12,
    casual: 12,
    annual: 12,
    other: 12,
  };

  for (const leave of leaves) {
    const leaveType = (leave.leaveType || "").toLowerCase();
    const days = leave.numberOfDays || 0;

    if (leaveType.includes("medical")) {
      summary.medical.taken += days;
    } else if (leaveType.includes("casual")) {
      summary.casual.taken += days;
    } else if (leaveType.includes("annule") || leaveType.includes("annual")) {
      summary.annual.taken += days;
    } else {
      summary.other.taken += days;
    }
  }

  for (const type in summary) {
    summary[type].remaining = maxLeaves[type] - summary[type].taken;
  }

  return summary;
};

const getDashboardSummary = async () => {
  const today = new Date();
  const todayStart = new Date();
  todayStart.setHours(0, 0, 0, 0);

  const todayEnd = new Date();
  todayEnd.setHours(23, 59, 59, 999);

  const todayAttendance = await Attendance.find({
    date: {
      $gte: todayStart,
      $lte: todayEnd,
    },
  }).select("employeeId punchIn.status");

  const [allAdmins, approvedLeavesToday, plannedLeaves, pendingRequests] =
    await Promise.all([
      Admins.find().select("_id"),
      Leave.find({
        status: "Approved",
        fromDate: { $lte: today },
        toDate: { $gte: today },
      }).select("employeeId"),
      Leave.find({
        status: "Approved",
        fromDate: { $gt: today },
      }).select("employeeId"),
      Leave.find({ status: "Pending" }).select("employeeId"),
    ]);

  const allEmpSet = new Set(allAdmins.map((emp) => emp._id.toString()));
  const presentSet = new Set(
    todayAttendance
      .filter((a) => ["Present", "Late (Present)"].includes(a.punchIn?.status))
      .map((a) => a.employeeId.toString())
  );
  const approvedLeaveTodaySet = new Set(
    approvedLeavesToday.map((l) => l.employeeId.toString())
  );
  const plannedFutureLeaveSet = new Set(
    plannedLeaves.map((l) => l.employeeId.toString())
  );

  const unplannedLeaveSet = new Set(
    [...approvedLeaveTodaySet].filter((id) => !plannedFutureLeaveSet.has(id))
  );

  const absentSet = new Set(
    [...allEmpSet].filter(
      (id) => !presentSet.has(id) && !approvedLeaveTodaySet.has(id)
    )
  );

  return {
    totalPresentToday: presentSet.size,
    totalEmployees: allEmpSet.size,
    plannedLeaves: plannedFutureLeaveSet.size,
    unplannedLeaves: unplannedLeaveSet.size,
    absents: absentSet.size,
    pendingRequests: pendingRequests.length,
  };
};

const getLeavesForExport = async (employeeId) => {
  const query = employeeId === "all" ? {} : { employeeId };

  const leaves = await Leave.find(query)
    .populate("employeeId", "firstName")
    .lean();

  return leaves.map((leave) => ({
    employee: { name: leave.employeeId?.firstName || "N/A" },
    leaveType: leave.leaveType,
    fromDate: leave.fromDate,
    toDate: leave.toDate,
    numberOfDays: leave.numberOfDays,
    status: leave.status,
  }));
};

const generateLeavePDF = async (leaves) => {
  const doc = new PDFDocument({ margin: 40, size: "A4" });

  // Title
  doc.fontSize(18).font("Helvetica-Bold").text("Leave Report", { align: "center" });
  doc.moveDown(1.5);

  // Define column headers and their positions
  const columns = [
    { header: "Employee", width: 100 },
    { header: "Leave Type", width: 100 },
    { header: "From", width: 70 },
    { header: "To", width: 70 },
    { header: "Days", width: 50 },
    { header: "Status", width: 80 },
  ];

  let x = doc.page.margins.left;
  const startY = doc.y;

  // Draw headers
  doc.fontSize(12).font("Helvetica-Bold");
  columns.forEach((col) => {
    doc.text(col.header, x, startY, { width: col.width, align: "left" });
    x += col.width;
  });

  // Horizontal line under headers
  doc.moveTo(40, startY + 18).lineTo(550, startY + 18).stroke();
  doc.moveDown(1);

  // Draw data rows
  doc.font("Helvetica").fontSize(10);
  leaves.forEach((leave) => {
    let rowX = doc.page.margins.left;
    const rowY = doc.y;

    const row = [
      leave.employee.name,
      leave.leaveType,
      leave.fromDate?.toISOString().split("T")[0],
      leave.toDate?.toISOString().split("T")[0],
      leave.numberOfDays,
      leave.status,
    ];

    row.forEach((text, i) => {
      doc.text(String(text), rowX, rowY, {
        width: columns[i].width,
        align: "left",
      });
      rowX += columns[i].width;
    });

    doc.moveDown(0.8);
  });

  return doc;
};


const generateLeaveExcel = async (leaves) => {
  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet("Leave Report");

  sheet.columns = [
    { header: "Employee", key: "employee", width: 25 },
    { header: "Leave Type", key: "leaveType", width: 20 },
    { header: "From", key: "fromDate", width: 15 },
    { header: "To", key: "toDate", width: 15 },
    { header: "Days", key: "numberOfDays", width: 10 },
    { header: "Status", key: "status", width: 15 },
  ];

  leaves.forEach((leave) => {
    sheet.addRow({
      employee: leave.employee.name,
      leaveType: leave.leaveType,
      fromDate: leave.fromDate?.toISOString().split("T")[0],
      toDate: leave.toDate?.toISOString().split("T")[0],
      numberOfDays: leave.numberOfDays,
      status: leave.status,
    });
  });

  const buffer = await workbook.xlsx.writeBuffer();
  return buffer;
};


module.exports = {
  createLeave,
  getAllLeaves,
  getLeaveById,
  updateLeave,
  deleteLeave,
  getLeaveSummary,
  getDashboardSummary,
  getLeavesForExport,
  generateLeavePDF,
  generateLeaveExcel,
};
