const mongoose = require("mongoose");

const privacyPolicySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      trim: true,
    },
    shortDescription: {
      type: String,  // A brief summary or description of the privacy policy
      trim: true,
    },
    policyContent: {
      type: String, // This will store HTML or rich-text formatted content
    },
    isPublished: {
      type: Boolean,
      default: false, // Default value is false, you can publish later
    }
  },
);

const PrivacyPolicy = mongoose.model("PrivacyPolicy", privacyPolicySchema);

module.exports.PrivacyPolicy = PrivacyPolicy;
