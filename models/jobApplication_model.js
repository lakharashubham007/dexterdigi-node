const mongoose = require("mongoose");

const jobApplicationSchema = new mongoose.Schema({
    name: {
        type: String,
        trim: true,
    }, // Applicant's name

    mobileNumber: {
        type: Number,
    }, // Mobile number

    email: {
        type: String,
        trim: true,
        lowercase: true,
    }, // Email address

    experience: {
        type: String,
    }, // Total experience in years

    portfolioLink: {
        type: String,
    },

    socialMediaLinks: {
        type: [String], // Array of strings for multiple social media/portfolio links
        trim: true,
        default: [], // Default value is an empty array
      }, // Social media links (e.g., Instagram, LinkedIn, portfolio, etc.)

    coverLetter: {
        type: String,
        trim: true,
        default: "",
    }, // Additional application note

    status: {
        type: String,
        default: "Pending",
    }, // Application status

    resume: {
        type: String,
    }, // File path or URL for the resume
}, { timestamps: true }); // Automatically manage createdAt and updatedAt timestamps

const JobApplication = mongoose.model("JobApplication", jobApplicationSchema);

module.exports.JobApplication = JobApplication;
