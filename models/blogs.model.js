// const mongoose = require("mongoose");

// const blogSchema = new mongoose.Schema(
//   {
//     title: {
//       type: String,
//       required: true,
//       trim: true,
//     },
//     content: {
//       type: String, // Blog content (can be HTML or Markdown)
//       required: true,
//     },
//     author: {
//       type: mongoose.Schema.Types.ObjectId, // Reference to the author (User/Admin table)
//       ref: "User", // Adjust based on your author model
//       required: true,
//     },
//     category: {
//       type: String, // Blog category
//       required: true,
//     },
//     tags: {
//       type: [String], // Array of tags
//       default: [],
//     },
//     size: {
//       type: Number, // Content size (e.g., word count)
//       required: false,
//     },
//     isActive: {
//       type: Boolean, // Blog active status
//       default: true,
//     },
//     createdAt: {
//       type: Date,
//       default: Date.now,
//     },
//     updatedAt: {
//       type: Date,
//       default: Date.now,
//     },
//     publishedAt: {
//       type: Date, // Date when the blog was published
//       required: false,
//     },
//     views: {
//       type: Number, // View count
//       default: 0,
//     },
//     likes: {
//       type: Number, // Like count
//       default: 0,
//     },
//     thumbnail: {
//       type: String, // URL of the thumbnail image
//       required: false,
//     },
//     seoTitle: {
//       type: String, // SEO-friendly title
//       trim: true,
//       required: false,
//     },
//     seoDescription: {
//       type: String, // SEO-friendly description
//       trim: true,
//       required: false,
//     },
//   },
//   {
//     timestamps: true, // Automatically adds createdAt and updatedAt fields
//   }
// );

// const Blog = mongoose.model("Blog", blogSchema);

// module.exports.Blog = Blog;
