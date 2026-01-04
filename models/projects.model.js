const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
  {
  
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    image: {
      type: String, // URL of the main image
      // required: true,
    },
    gallery: {
      type: [String], // Array of image URLs
      default: [],
    },
    tags: {
      type: [String], // Array of tags like 'App design', 'Development', etc.
      default: [],
    },
    short_description: {
      type: String,
      required: true,
      trim: true,
    },
    project_info: {
      type: String, // Rich text content (HTML or Markdown format)
      required: true,
    },
    client_details: {
      type: String, // Details about the client
      required: true,
    },
    project_start_date: {
      type: Date,
      required: true,
    },
    project_release_date: {
      type: Date,
      
    },
    live_url: {
      type: String, // URL of the live project
      required: true,
      trim: true,
    },
    is_active: {
      type: Boolean, // URL of the live project
     
      default: true,
    },
  },
  {
    timestamps: true, // Automatically adds createdAt and updatedAt fields
  }
);

const Project = mongoose.model("Project", projectSchema);

module.exports.Project = Project;
