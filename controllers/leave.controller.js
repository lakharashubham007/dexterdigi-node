const { leaveService } = require("../services");
const mongoose = require("mongoose");


// Create a new leave
const createLeave = async (req, res) => {
  try {
    const leave = await leaveService.createLeave(req.body);
    res.status(201).json({
      success: true,
      message: "Leave created successfully",
      leave,
    });
  } catch (error) {
    console.error("Error creating leave:", error);
    res.status(500).json({ success: false, message: "Error creating leave" });
  }
};


 //Get all leaves (optionally filter by employeeId)
const getAllLeaves = async (req, res) => {
  try {
    const leaves = await leaveService.getAllLeaves(req.query.employeeId);
    res.status(200).json({ success: true, leaves });
  } catch (error) {
    console.error("Error fetching leaves:", error);
    res.status(500).json({ success: false, message: "Error fetching leaves" });
  }
};


 // Get leave by ID

const getLeaveById = async (req, res) => {
  try {
    const leave = await leaveService.getLeaveById(req.params.id);
    if (!leave) return res.status(404).json({ success: false, message: "Leave not found" });
    res.status(200).json({ success: true, leave });
  } catch (error) {
    console.error("Error fetching leave by ID:", error);
    res.status(500).json({ success: false, message: "Error fetching leave" });
  }
};

 // Update leave by ID

const updateLeave = async (req, res) => {
  try {
    const { status } = req.body;

    if ((status === "Approved" || status === "Declined") && req.user?._id) {
      req.body.approvedBy = req.user._id;
    }

    const updatedLeave = await leaveService.updateLeave(req.params.id, req.body);
    if (!updatedLeave) {
      return res.status(404).json({ success: false, message: "Leave not found" });
    }

    if (status === "Approved") {
      const { fromDate, toDate, employeeId } = updatedLeave;

      const start = new Date(fromDate);
      const end = new Date(toDate);

      const attendances = [];
      const currentDate = new Date(start);

      while (currentDate <= end) {
        const isoDate = new Date(currentDate.toISOString().split("T")[0]);

        attendances.push({
          employeeId,
          date: isoDate,
          punchIn: {
            status: "Absent", 
          },
          punchOutTime: null,
          lunchBreak: {},
          teaBreak: {},
          totalDelay: 0,
          workingStats: {
            totalHoursToday: 0,
            totalHoursWeek: 0,
            totalHoursMonth: 0,
            overtimeMonth: 0,
            totalWorkingHours: 0,
            productiveHours: 0,
            breakHours: 0,
            overtime: 0,
          },
        });

        currentDate.setDate(currentDate.getDate() + 1);
      }

      await Attendance.insertMany(attendances);
    }

    return res.status(200).json({
      success: true,
      message: "Leave updated and attendance marked (if approved)",
      leave: updatedLeave,
    });
  } catch (error) {
    console.error("Error updating leave:", error);
    return res.status(500).json({ success: false, message: "Error updating leave" });
  }
};



 // Delete leave by ID
const deleteLeave = async (req, res) => {
  try {
    const result = await leaveService.deleteLeave(req.params.id);
    if (!result) return res.status(404).json({ success: false, message: "Leave not found" });
    res.status(200).json({ success: true, message: "Leave deleted successfully" });
  } catch (error) {
    console.error("Error deleting leave:", error);
    res.status(500).json({ success: false, message: "Error deleting leave" });
  }
};

 // Get leave summary for an employee 
const getLeaveSummary = async (req, res) => {
  try {
    const employeeId  = req.user.sub;
    console.log("Received employeeId in query:", employeeId);

    if (!employeeId) {
      return res.status(400).json({ success: false, message: "Employee ID is required" });
    }

    if (!mongoose.Types.ObjectId.isValid(employeeId)) {
      return res.status(400).json({ success: false, message: "Invalid employee ID format" });
    }

    const leaves = await Leave.find({ employeeId: new mongoose.Types.ObjectId(employeeId) });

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

    return res.status(200).json({
      success: true,
      summary,
    });

  } catch (error) {
    console.error("Get Leave Summary Error:", error);
    return res.status(500).json({
      success: false,
      message: "Error fetching leave summary",
    });
  }
};


const getDashboardSummary = async (req, res) => {
  try {
    const summary = await leaveService.getDashboardSummary();
    return res.status(200).json({ success: true, summary });
  } catch (error) {
    console.error("Error in dashboard summary:", error);
    return res.status(500).json({ success: false, message: "Failed to load dashboard summary" });
  }
};

const exportLeaveReport = async (req, res) => {
  try {
    const { format } = req.query;
    const { employeeId } = req.body;

    const leaves = await leaveService.getLeavesForExport(employeeId);
    if (format === "pdf") {
      const doc = await leaveService.generateLeavePDF(leaves);
      res.setHeader("Content-Type", "application/pdf");
      res.setHeader("Content-Disposition", "attachment; filename=LeaveReport.pdf");
      doc.pipe(res);
      doc.end();
    } else if (format === "excel") {
      const buffer = await leaveService.generateLeaveExcel(leaves);
      res.setHeader(
        "Content-Type",
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
      );
      res.setHeader("Content-Disposition", "attachment; filename=LeaveReport.xlsx");
      res.send(buffer);
    } else {
      res.status(400).json({ message: "Invalid format" });
    }
  } catch (error) {
    console.error("Export error:", error);
    res.status(500).json({ message: "Failed to export leave report" });
  }
};




module.exports = {
  createLeave,
  getAllLeaves,
  getLeaveById,
  updateLeave,
  deleteLeave,
  getLeaveSummary,
  getDashboardSummary,
  exportLeaveReport 
};
