const mongoose = require("mongoose");

const hiringSchema = new mongoose.Schema({
    jobTitle: { 
        type: String, 
        trim: true 
    }, // Full Stack Developer
    jobDetails: { 
        type: String, 
        trim: true 
    }, // Job requirements details in rich text
    expirationPosted: { 
        type: Date 
    }, // Expiry date for the job
    location: { 
        type: String, 
        trim: true 
    }, // Job location
    offeredSalary: { 
        type: String, 
        default: "Not Disclosed" 
    }, // Salary range (e.g., "INR 8LPA", "35K/month")
    experience: { 
        type: String, 
        trim: true 
    }, // Years of experience required
    qualification: { 
        type: String, 
        trim: true 
    }, // Required qualifications
    education: { 
        type: String, 
        trim: true 
    }, // Required education
    jobSkills: { 
        type: [String], 
        default: [] 
    }, // Array of tags/skills for the job
    jobType: { 
        type: [String], 
        default: [] 
    }, // Job types (e.g., Part-Time, Full-Time)
    numberOfOpenings: { 
        type: Number 
    }, // Total number of openings
    jobStatus: { 
        type: [String], 
        default: "Active" 
    }, // Status of the job
    interviewMode: { 
        type: [String], 
    }, // Mode of interview
    created_at: {
        type: Date,
        default: Date.now,
    },
    isFeatured: { 
        type: Boolean, 
        default: false 
    },
});

const Hiring = mongoose.model("Hiring", hiringSchema);

module.exports.Hiring = Hiring;
