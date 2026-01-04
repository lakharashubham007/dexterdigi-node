const express = require("express");
const { notificationController } = require("../../../controllers");
const { Authentication } = require("../../../middleware");

const router = express.Router();

// ========================== Notification Routes ========================== //

// Get all notifications for logged-in user
router.get("/get-notifications", Authentication, notificationController.getNotificationsForUser);

// Mark all unread notifications as read (only if any are unread)
router.patch("/mark-all-read", Authentication, notificationController.markAllNotificationsAsRead);


module.exports = router;
