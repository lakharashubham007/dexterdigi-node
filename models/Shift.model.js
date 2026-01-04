const mongoose = require("mongoose");

const shiftSchema = new mongoose.Schema(
  {
    shiftName: {
      type: String,
      enum: ["Part Time", "Full Time"],
      required: true,
      trim: true,
    },
    startTime: {
      type: String,
      required: true,
      trim: true,
    },
    endTime: {
      type: String,
      required: true,
      trim: true,
    },
    lunchBreak: {
      allow: { type: Boolean, default: false },
      start: { type: String },
      end: { type: String },
    },
    teaBreak: {
      allow: { type: Boolean, default: false },
      start: { type: String },
      end: { type: String },
    },
    isPublished: {
      type: Boolean,
      default: false,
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

const Shift = mongoose.model("Shift", shiftSchema);

module.exports.Shift = Shift;
