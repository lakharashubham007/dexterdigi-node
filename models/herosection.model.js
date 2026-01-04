const mongoose = require("mongoose");

const heroSectionSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
           
        },
        shortDescription: {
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

const HeroSection = mongoose.model("HeroSection", heroSectionSchema);

module.exports.HeroSection = HeroSection;
