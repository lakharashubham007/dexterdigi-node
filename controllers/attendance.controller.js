const { attendanceService } = require("../services");
const jwt = require("jsonwebtoken");

// 🕒 Punch-In Controller
async function punchInController(req, res) {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ message: "Authorization token missing" });

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const userId = decoded.sub;

    const punchInTime = req.body.time;
    const attendance = await attendanceService.punchIn(userId, punchInTime);

    res.status(201).json({
      success: true,
      message: "Punched in successfully",
      data: attendance,
    });
  } catch (error) {
    console.error("Punch-in error:", error);
    res.status(error.status || 500).json({ message: error.message || "Internal server error" });
  }
}

// 🕒 Punch-Out Controller
async function punchOutController(req, res) {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ message: "Authorization token missing" });

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const userId = decoded.sub;

    const punchOutTime = req.body.time;
    const attendance = await attendanceService.punchOut(userId, punchOutTime);

    res.status(201).json({
      success: true,
      message: "Punched out successfully",
      data: attendance,
    });
  } catch (error) {
    console.error("Punch-out error:", error);
    res.status(error.status || 500).json({ message: error.message || "Internal server error" });
  }
}

// 📜 List Attendance Controller
async function listAttendanceController(req, res) {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ message: "Authorization token missing" });

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const userId = decoded.sub;

    const { startDate, endDate, status, sort } = req.query;
    const filters = {};

    if (startDate) filters.startDate = new Date(startDate);
    if (endDate) filters.endDate = new Date(endDate);
    if (status) filters.status = status;
    if (sort) filters.sort = sort;

    const records = await attendanceService.listAttendance(userId, filters);

    res.status(200).json({
      message: "Attendance records fetched successfully",
      data: records,
    });
  } catch (error) {
    console.error("List attendance error:", error);
    res.status(error.status || 500).json({ message: error.message || "Internal server error" });
  }
}

// 🍽️ Break Start Controller
async function breakStartController(req, res) {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ message: "Authorization token missing" });

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const userId = decoded.sub;

    const { time } = req.body;
    let { breakType } = req.body;
    
    if (!breakType) {
      return res.status(400).json({ message: "Break type is required" });
    }

    if (breakType === "Lunch Break") {
      breakType = "lunchBreak";
    } else  {
      breakType = "teaBreak";
    }

    const attendance = await attendanceService.breakStart(userId, breakType, time);
    res.status(200).json({
      success: true,
      message: `${breakType} started successfully`,
      data: attendance,
    });
  } catch (error) {
    console.error("Break start error:", error);
    res.status(error.status || 500).json({ message: error.message || "Internal server error" });
  }
}

// ⏳ Break End Controller
async function breakEndController(req, res) {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ message: "Authorization token missing" });

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const userId = decoded.sub;
    
    const { breakType, time, officialStartStr } = req.body;

    if (!breakType || !officialStartStr) {
      return res.status(400).json({ message: "Break type and official start time are required" });
    }

    const attendance = await attendanceService.breakEnd(userId, breakType, time, officialStartStr);
    res.status(200).json({
      success: true,
      message: `${breakType} ended successfully`,
      data: attendance,
    });
  } catch (error) {
    console.error("Break end error:", error);
    res.status(error.status || 500).json({ message: error.message || "Internal server error" });
  }
}

//  Attendance Management (check punch-in status etc.)
async function attendanceManagementController(req, res) {
  try {
    const authHeader = req.headers.authorization;

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const userId = decoded.sub;

    const attendanceStatus = await attendanceService.attendanceManagement(userId);

    res.status(200).json({
      success: true,
      message: "Attendance status fetched",
      data: attendanceStatus,
    });
  } catch (error) {
    console.error("Error fetching punch-in status:", error);
    res.status(500).json({ message: error.message || "Internal server error" });
  }
}


module.exports = {
  punchInController,
  punchOutController, 
  listAttendanceController,
  breakStartController,
  breakEndController,
  attendanceManagementController,
};
