const httpStatus = require("http-status");
const catchAsync = require("../utils/catchAsync");
const { notificationService } = require("../services");

/**
 * Get all notifications for the current user
 */
const getNotificationsForUser = catchAsync(async (req, res) => {
  const userId = req.user.sub;

  const filters = {
    title: req.query.title || "",
    module: req.query.module || "",
  };

  const options = {
    page: parseInt(req.query.page, 10) || 1,
    limit: parseInt(req.query.limit, 10) || 10,
    sortBy: req.query.sortBy || "created_at",
    order: req.query.order === "asc" ? "asc" : "desc",
  };

  const result = await notificationService.getNotificationsForUser(userId, filters, options);

  res.status(200).json({
    success: true,
    ...result,
  });
});

/**
 * Mark all unread notifications as read (only if any are unread)
 */
const markAllNotificationsAsRead = catchAsync(async (req, res) => {
  const userId = req.user.sub;

  const response = await notificationService.markAllNotificationsAsRead(userId);

  res.status(httpStatus.OK).json({
    success: true,
    ...response,
  });
});

module.exports = {
  getNotificationsForUser,
  markAllNotificationsAsRead,
};
