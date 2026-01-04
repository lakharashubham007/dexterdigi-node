const express = require("express");
const { attendanceController } = require("../../../controllers");

const router = express.Router();

// 👉 Punch-In Route
router.post("/punch-in", attendanceController.punchInController);

// 🕒 Punch-Out Route
router.post("/punch-out", attendanceController.punchOutController);  // Added punch-out route

// 📋 List Attendance Route
router.get("/list", attendanceController.listAttendanceController);

// 🍽️ Break Start Route
router.post("/break/start", attendanceController.breakStartController);

// ⏳ Break End Route
router.post("/break/end", attendanceController.breakEndController);

// 📊 Attendance Management Route
router.get("/attendance-management", attendanceController.attendanceManagementController);  // Added new route

module.exports = router;
