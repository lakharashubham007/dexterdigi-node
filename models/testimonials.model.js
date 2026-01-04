const mongoose = require("mongoose");

const testimonialSchema = new mongoose.Schema(
  {
    customerName: {
      type: String,
      required: true,
      trim: true,
    },
    customerTitle: {
      type: String, // Role or title of the customer
      required: false,
      trim: true,
    },
    customerImage: {
      type: String, // URL of the customer's profile image
      required: false,
    },
    testimonial: {
      type: String, // Content or feedback provided by the customer
      required: true,
      trim: true,
    },
    rating: {
      type: Number, // Rating (e.g., 1-5 stars)
      required: true,
      min: 1,
      max: 5,
    },
    isActive: {
      type: Boolean, // Indicates visibility of the testimonial
      default: true,
    },
    createdAt: {
      type: Date,
      default: Date.now, // Automatically set to the current date and time
    },
    updatedAt: {
      type: Date,
      default: Date.now, // Automatically update on modifications
    },
    source: {
      type: String, // Source of the testimonial (e.g., "Google Reviews")
      required: false,
      trim: true,
    },
  },
  {
    timestamps: true, // Automatically manage createdAt and updatedAt
  }
);

const Testimonial = mongoose.model("Testimonial", testimonialSchema);

module.exports.Testimonial = Testimonial;
