const mongoose = require("mongoose");

const adminSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      trim: true,
    },
    lastName: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, // Email format validation
    },
    pass: {
      type: String,
      required: true,
    },
    address: {
      type: String,
      trim: true,
    },
    state: {
      type: String,
      trim: true,
    },
    city: {
      type: String,
      trim: true,
    },
    zipcode: {
      type: String,
      trim: true,
    },
    google: {
      type: Boolean, // To indicate if the admin registered via Google
      default: false,
    },
    mobileNumber: {
      type: String,
      required: true,
      unique: true,
      match: /^\d{10}$/, // Matches a 10-digit number (adjust as per your requirements)
    },
    profilePicture: {
      type: String, // URL for the admin's profile picture
      default: null,
    },
    role: {
      type: Number, // For example, 1001 to represent the role
      required: true,
    },
    aadharCard: {
      type: String, // URL or path to the uploaded Aadhar card document
      required: true,
    },
    panCard: {
      type: String, // URL or path to the uploaded PAN card document
      required: true,
    },
    qualificationDocuments: {
      type: [String], // Array of URLs or paths for qualification documents
      default: [],
    },
    graduation: {
      type: String, // Graduation details or degree information
      required: true,
    },
  },
  {
    timestamps: true, // Automatically adds createdAt and updatedAt fields
  }
);

const Admin = mongoose.model("Admin", adminSchema);

module.exports.Admin = Admin;
