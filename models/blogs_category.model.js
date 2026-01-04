const mongoose = require("mongoose");

const blogCategorySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },
    description: {
      type: String, // Short description of the category
      required: false,
      trim: true,
    },
    isActive: {
      type: Boolean, // Indicates if the category is currently active
      default: true,
    },
  },
  {
    timestamps: true, // Automatically adds createdAt and updatedAt fields
  }
);

const BlogCategory = mongoose.model("BlogCategory", blogCategorySchema);

module.exports.BlogCategory = BlogCategory;
