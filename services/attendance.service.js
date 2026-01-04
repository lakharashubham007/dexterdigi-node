const { Attendance, Admins } = require("../models");

const OFFICE_START_HOUR = 9;
const OFFICE_END_HOUR = 17;
const GRACE_MINUTES = 15;

// Official break end times
const BREAK_OFFICIAL_END_TIMES = {
  lunchBreak: "14:15", // 2:00 PM
  teaBreak: "16:10", // 4:00 PM
};

// Calculate delay for late punch-in
function calculateLateMinutes(actualTime, officeStart) {
  const diffMs = actualTime - officeStart;
  return Math.ceil(diffMs / 60000);
}

// Calculate break delay
function calculateTotalBreakDuration(actualEndTime, officialStartStr) {
  const [h, m] = officialStartStr.split(":").map(Number);
  const officialStart = new Date(
    Date.UTC(
      actualEndTime.getUTCFullYear(),
      actualEndTime.getUTCMonth(),
      actualEndTime.getUTCDate(),
      h,
      m
    )
  );
  const durationMs = actualEndTime - officialStart;
  return durationMs > 0 ? Math.ceil(durationMs / 60000) : 0;
}

// Punch-In service
async function punchIn(employeeId, punchInTime) {
  //step1  
  const time = punchInTime ? new Date(punchInTime) : new Date();


  const today = new Date(
    Date.UTC(time.getUTCFullYear(), time.getUTCMonth(), time.getUTCDate())
  );

  const existing = await Attendance.findOne({ employeeId, date: today });
  if (existing) {
    throw new Error("Already punched in today");
  }


  //Office start time
  const officeStart = new Date(
    Date.UTC(
      time.getUTCFullYear(),
      time.getUTCMonth(),
      time.getUTCDate(),
      OFFICE_START_HOUR,
      0,
      0
    )
  );



  const graceEnd = new Date(officeStart.getTime() + GRACE_MINUTES * 60000);

  let status = "Late (Present)";
  let delay = calculateLateMinutes(time, officeStart);

  if (time <= graceEnd) {
    status = "Present";
    delay = 0;
  }

  const attendance = new Attendance({
    employeeId,
    date: today,
    punchIn: {
      time: time,
      status,
      delay,
    },
    totalDelay: delay,
  });

  await attendance.save();
  return attendance;
}

// Punch-Out service
async function punchOut(employeeId, punchOutTime) {
  const time = punchOutTime ? new Date(punchOutTime) : new Date();
  const today = new Date(
    Date.UTC(time.getUTCFullYear(), time.getUTCMonth(), time.getUTCDate())
  );

  const existing = await Attendance.findOne({ employeeId, date: today });
  if (!existing) throw new Error("No punch-in record found for today");

  existing.punchOutTime = time;

  // ✅ Calculate overtime
  const officeEnd = new Date(
    Date.UTC(
      time.getUTCFullYear(),
      time.getUTCMonth(),
      time.getUTCDate(),
      OFFICE_END_HOUR,
      0,
      0
    )
  );

  const overtimeMinutes =
    time > officeEnd ? Math.ceil((time - officeEnd) / 60000) : 0;
  existing.workingStats.overtime = overtimeMinutes;

  await existing.save();
  return existing;
}

// Start break service
async function breakStart(employeeId, breakType, startTime) {
  const time = startTime ? new Date(startTime) : new Date();
  const today = new Date(
    Date.UTC(time.getUTCFullYear(), time.getUTCMonth(), time.getUTCDate())
  );

  const attendance = await Attendance.findOne({ employeeId, date: today });
  if (!attendance) throw new Error("Attendance not found for today");

  if (!["lunchBreak", "teaBreak"].includes(breakType)) {
    throw new Error("Invalid break type");
  }

  if (attendance[breakType]?.start) {
    throw new Error(`${breakType} has already been started`);
  }

  attendance[breakType] = {
    ...attendance[breakType],
    start: time,
  };

  await attendance.save();
  return attendance;
}

// End break and calculate delay
async function breakEnd(
  employeeId,
  breakType,
  endTime,
  officialStartStr = null
) {
  const time = endTime ? new Date(endTime) : new Date();
  const today = new Date(
    Date.UTC(time.getUTCFullYear(), time.getUTCMonth(), time.getUTCDate())
  );

  const attendance = await Attendance.findOne({ employeeId, date: today });
  if (!attendance) throw new Error("Attendance not found for today");

  if (!["lunchBreak", "teaBreak"].includes(breakType)) {
    throw new Error("Invalid break type");
  }

  if (!attendance[breakType] || !attendance[breakType].start) {
    throw new Error(`${breakType} has not been started yet`);
  }

  attendance[breakType].end = time;

  const officialEnd = BREAK_OFFICIAL_END_TIMES[breakType];
  const delay = calculateTotalBreakDuration(time, officialEnd);
  attendance[breakType].delay = delay;

  attendance.totalDelay += delay;

  const breakStartTime = attendance[breakType]?.start;
  const breakEndTime = time; // from req.body

  const breakDuration = Math.floor(
    (new Date(breakEndTime) - new Date(breakStartTime)) / 60000
  );
  attendance.workingStats.breakHours += breakDuration; // Save this to DB

  await attendance.save();
  return attendance;
}

// List attendance records
async function listAttendance(employeeId, options = {}) {
  const query = { employeeId };

  if (options.startDate || options.endDate) {
    query.date = {};
    if (options.startDate) {
      query.date.$gte = new Date(
        Date.UTC(
          options.startDate.getUTCFullYear(),
          options.startDate.getUTCMonth(),
          options.startDate.getUTCDate()
        )
      );
    }
    if (options.endDate) {
      query.date.$lte = new Date(
        Date.UTC(
          options.endDate.getUTCFullYear(),
          options.endDate.getUTCMonth(),
          options.endDate.getUTCDate()
        )
      );
    }
  }

  if (options.status) {
    query["punchIn.status"] = options.status;
  }

  let sortOrder = -1;
  if (options.sort && options.sort.toLowerCase() === "ascending") {
    sortOrder = 1;
  }

  const records = await Attendance.find(query).sort({ date: sortOrder });
  return records;
}

// Attendance management
async function attendanceManagement(employeeId, type) {
  const today = new Date();

  // Start of today (local timezone, not UTC)
  const startOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const endOfDay = new Date(startOfDay.getTime() + 24 * 60 * 60 * 1000);
  
  const employee = await Admins.findById(employeeId)
    .select("firstName lastName image email shiftTime_id")
    .populate("shiftTime_id");

  const attendance = await Attendance.findOne({
    employeeId,
    date: {
      $gte: startOfDay,
      $lt: endOfDay,
    },
  });

  if (!attendance) {
    return {
      punchedIn: false,
      status: null,
      employee,
    };
  }

  const lunchBreak = attendance.lunchBreak?.start || null;
  const punchedIn = attendance.punchIn?.time || null;
  const punchedOut = attendance.punchOutTime || null;
  const status = punchedIn ? attendance.punchIn.status : null;

  return {
    punchedIn,
    punchedOut,
    status,
    lunchBreak,
    employee,
  };
}


// Auto mark absents
async function autoMarkAbsents() {
  const now = new Date();
  const today = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate())
  );
  const endOfDay = new Date(today.getTime() + 24 * 60 * 60 * 1000);

  const employees = await Admins.find();

  for (const emp of employees) {
    const alreadyMarked = await Attendance.findOne({
      employeeId: emp._id,
      date: { $gte: today, $lt: endOfDay },
    });

    if (!alreadyMarked) {
      await Attendance.create({
        employeeId: emp._id,
        date: today,
        punchIn:{
          status: "Absent"
        },
      });

      console.log(`🚨 Absent marked: ${emp.firstName} ${emp.lastName}`);
    }
  }

  console.log("✅ Auto absent marking completed");
}




async function getEmployeeAttendanceStats(employeeId) {
  // Fetch all attendance records for the employee
  const records = await Attendance.find({ employeeId });
  const total = records.length;
  const leaves = records.filter(r => r.punchIn?.status === 'Leave').length;
  const lateArrivals = records.filter(r => r.punchIn?.status && r.punchIn.status.toLowerCase().includes('late')).length;
  const onTime = records.filter(r => r.punchIn?.status === 'Present').length;
  const onTimePercent = total > 0 ? Math.round((onTime / total) * 100) : 0;
  return { total, leaves, lateArrivals, onTimePercent };
}

module.exports = {
  punchIn,
  punchOut,
  breakStart,
  breakEnd,
  listAttendance,
  attendanceManagement,
  autoMarkAbsents,
  getEmployeeAttendanceStats,
};
