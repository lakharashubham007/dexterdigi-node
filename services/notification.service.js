const { default: mongoose } = require("mongoose");
const { emitToUser } = require("../config/socket");
const { Notification, Admins } = require("../models");
const getNotificationMessageTemplate = require("../utils/notificationTemplate");

/**
 * Send Notification to a user
 */

const sendNotification = async (data) => {
  try {
    // This must return flat values, not an object with title/message
    const template = getNotificationMessageTemplate(data);

    const notification = {
      module: data.module,
      type: template.type,
      title: template.title,
      message: template.message,
      recipient: data.receiver.id,
      sender: data.sender?.id,
      senderName: data.sender?.name,
      keywords: data.keywords,
    };

    const saved = await Notification.create(notification);

    emitToUser(notification.recipient._id.toString(), "notification", saved);

    return saved;
  } catch (err) {
    console.error("Error sending notification:", err.message);
    throw err;
  }
};

/**
 * Get notifications for a user
 */
const getNotificationsForUser = async (userId, filters = {}, options = {}) => {
  try {
    const matchStage = {
      recipient: new mongoose.Types.ObjectId(userId),
    };

    // Apply search filters
    if (filters.title) {
      matchStage.title = { $regex: filters.title, $options: "i" };
    }

    if (filters.module) {
      matchStage.module = { $regex: filters.module, $options: "i" };
    }

    const page = Math.max(1, parseInt(options.page) || 1);
    const limit = parseInt(options.limit) || 10;
    const skip = (page - 1) * limit;

    const sortField = options.sortBy || "created_at";
    const sortOrder = options.order === "asc" ? 1 : -1;

    // Build aggregation pipeline
    const pipeline = [
      { $match: matchStage },
      { $sort: { [sortField]: sortOrder } },
      { $skip: skip },
      { $limit: limit },
    ];

    const totalCount = await Notification.countDocuments(matchStage);
    const notifications = await Notification.aggregate(pipeline);

    return {
      notifications,
      total: totalCount,
      totalPages: Math.ceil(totalCount / limit),
      rowsPerPage: limit,
    };
  } catch (error) {
    console.error("Error fetching filtered notifications:", error);
    throw error;
  }
};

/**
 * Mark all unread notifications as read (only if any are unread)
 */
const markAllNotificationsAsRead = async (userId) => {
  try {
    // Check for any unread notifications
    const hasUnread = await Notification.exists({
      recipient: userId,
      read: false,
    });

    if (!hasUnread) {
      return { updated: false, message: "All notifications already read." };
    }

    const result = await Notification.updateMany(
      { recipient: userId, read: false },
      { $set: { read: true } }
    );

    return {
      updated: true,
      message: "Unread notifications marked as read.",
      result,
    };
  } catch (err) {
    console.error("Error updating notifications:", err.message);
    throw err;
  }
};

module.exports = {
  sendNotification,
  getNotificationsForUser,
  markAllNotificationsAsRead,
};
