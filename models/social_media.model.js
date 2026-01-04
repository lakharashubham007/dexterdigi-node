const { TOO_MANY_REQUESTS } = require("http-status");
const mongoose = require("mongoose");

const socialMediaSectionSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },
        url: {
            type: String,
            required: true,
            trim: true,
        },
        isPublished: {
            type: Boolean,
            default: false, // Default value can be adjusted as needed
        },
        created_at: {
            type: Date,
            default: Date.now,
        },
        updated_at: {
            type: Date,
            default: Date.now,
        },
    },
    {
        timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' },
    }
);

const SocialMediaSection = mongoose.model("SocialMediaSection", socialMediaSectionSchema);

module.exports.SocialMediaSection = SocialMediaSection;
