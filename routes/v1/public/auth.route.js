const express = require("express");
const router = express.Router();
const authController = require("../../../controllers/auth.controller");
const multer = require("multer");
const { Authentication } = require("../../../middleware");

// Multer for image upload
const upload = multer({
  storage: multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, "images");
    },
    filename: function (req, file, cb) {
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
      const trimmedName = file.originalname.trim().replace(/\s+/g, '_');
      cb(null, uniqueSuffix + '_' + trimmedName);
    },
  }),
}).fields([{ name: 'image', maxCount: 1 }]);

// 🧑 Admin / Employee routes
router.post("/register", upload, authController.register);
router.get("/admins", Authentication, authController.getAdmins);
router.get("/get-employee/:id", Authentication, authController.getUserById);
router.put("/edit-employee/:id", Authentication, upload, authController.updateUser);
router.delete("/delete-employee/:id", Authentication, authController.deleteUser);

// 👤 Client (User) routes
router.post("/register-user", upload, authController.registerClient);
router.post("/login-user", authController.loginClient);

// 🍽️ Restaurant login
router.post("/login-restaurant", authController.loginRestaurant);

// 🧾 General login/logout
router.post("/login", authController.login);
router.post("/login-employee", authController.loginEmployee);
router.post("/logout", authController.logout);

// 🔐 OTP & Reset Password (if implemented)
router.post("/request-otp", authController.requestOtp);
router.post("/verify-otp", authController.verifyOtp);        
router.post("/reset-password", authController.resetPassword); 

router.post("/refresh-token", authController.refreshAccessToken);




module.exports = router;
