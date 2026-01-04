const mongoose = require("mongoose");

const termsAndConditionsSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      // required: true,
      trim: true,
    },
    shortDescription: {
      type: String,  // A brief summary or description of the terms
      trim: true,
    },
    condition: {
      type: String, // This will store HTML or rich-text formatted content
    },
    isPublished: {
      type: Boolean,
      default: false, // Default value is false, you can publish later
    }
  },
);

const TermsAndConditions = mongoose.model("TermsAndConditions", termsAndConditionsSchema);

module.exports.TermsAndConditions = TermsAndConditions;
