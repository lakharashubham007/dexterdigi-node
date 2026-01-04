const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    message: {
      type: String,
      required: true,
    },
    module: {
      type: String, // e.g. "shift", "task", "profile", "system"
      required: true,
    },
    recipient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Admins",
      required: true,
    },
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Admins",
    },
    redirectPath: {
      type: String, // for frontend redirection
    },
    keywords: [
      {
        type: String, // for searching/filtering, ex: "urgent", "profile", "pending"
      },
    ],
    read: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: { createdAt: "created_at", updatedAt: "updated_at" },
  }
);


const Notification = mongoose.model("Notification", notificationSchema);

module.exports.Notification = Notification;
