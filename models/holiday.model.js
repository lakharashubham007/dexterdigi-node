const mongoose = require("mongoose");

const holidaySchema = new mongoose.Schema(
  {
    holidayName: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    type: {
      type: String,
      enum: ["Official", "Optional"],
      required: true,
    },
    category: {
      type: String,
      enum: ["National", "Religious"],
      required: true,
    },
    date: {
      type: Date,
      required: true,
    },
    isPublished: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' },
  }
);

const Holiday = mongoose.model("Holiday", holidaySchema);
module.exports.Holiday = Holiday;
