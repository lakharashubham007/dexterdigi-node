const mongoose = require("mongoose");

const serviceSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true, // Removes whitespace around the value
    },
    image: {
      type: String, // URL for the main image
      required: true,
      trim: true, // Removes whitespace around the URL
    },
    gallery: {
      type: [String], // Array of image URLs
      default: [], // Default to an empty array if not provided
    },
    description: {
      type: String, // Short description
      required: true,
      trim: true,
    },
    short_description: {
      type: String, // A shorter description
      required: true,
      trim: true,
    },
    info_1: {
      type: String, // Rich text (HTML or Markdown content)
      required: true,
    },
    info_2: {
      type: String, // Rich text (HTML or Markdown content)
      required: true,
    },
    category: {
      type: String, // Assuming it's a category name as a simple string
      required: true,
      trim: true,
    },
    is_active:{
      type:Boolean,
      default:true
    }
  },
  {
    timestamps: true, // Automatically adds createdAt and updatedAt fields
  }
);

const Service = mongoose.model("Service", serviceSchema);

module.exports.Service = Service;
