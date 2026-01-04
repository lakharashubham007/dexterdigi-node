const mongoose = require("mongoose");

// Reusable schema for breaks
const breakSchema = new mongoose.Schema({
  start: {
    type: Date,
  },
  end: {
    type: Date,
  },
  delay: {
    type: Number, // delay in minutes
    default: 0,
  },
});

// Main attendance schema
const attendanceSchema = new mongoose.Schema(
  {
    employeeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    date: {
      type: Date,
      required: true,
    },

    punchIn: {
      time: {
        type: Date,
        required: false,
      },
      delay: {
        type: Number,
        default: 0,
      },
      status: {
        type: String,
        enum: ["Present", "Late (Present)", "Absent", "Leave"],
        default: "Absent",
      },
    },
    punchOutTime: {
      type: Date,
    },

    lunchBreak: {
      start: {
        type: Date,
      },
      end: {
        type: Date,
      },
      delay: {
        type: Number,
        default: 0,
      },
    },

    teaBreak: {
      start: {
        type: Date,
      },
      end: {
        type: Date,
      },
      delay: {
        type: Number,
        default: 0,
      },
    },

    totalDelay: {
      type: Number,
      default: 0,
    },

    workingStats: {
      totalHoursToday: { type: Number, default: 0 },  // in minutes or hours (you decide)
      totalHoursWeek: { type: Number, default: 0 },
      totalHoursMonth: { type: Number, default: 0 },
      overtimeMonth: { type: Number, default: 0 },
      totalWorkingHours: { type: Number, default: 0 },
      productiveHours: { type: Number, default: 0 },
      breakHours: { type: Number, default: 0 },
      overtime: { type: Number, default: 0 },
    },

    created_at: {
      type: Date,
      default: Date.now,
    },

    updated_at: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: { createdAt: "created_at", updatedAt: "updated_at" },
  }
);

// Export the model
const Attendance = mongoose.model("Attendance", attendanceSchema);

module.exports.Attendance = Attendance;
