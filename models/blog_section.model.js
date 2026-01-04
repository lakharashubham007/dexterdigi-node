const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema({
    title: { 
        type: String, 
        trim: true,
        // required: true, 
    }, // Blog title
    description: {
        type: String, 
        trim: true,
    },
    author: { 
        type: String, 
        // required: true 
    }, // Author's name/ Link to user model (author's ID)
    content: { 
        type: String,
    }, // Main blog content in rich text (HTML/Markdown)
    authorDesignation: { 
        type: String, 
    }, // Short summary for previews
    image: { 
        type: String 
    }, // URL of the blog's cover image
    gallery: {
        type: [String], // Array of image URLs
        default: [],
    }, // Array of URLs for the blog's gallery images or media
    tags: { 
        type: [String], // Array of tags like 'App design', 'Development', etc.
        default: [],
    }, // Keywords or tags for categorization
    // updatedAt: { 
    //     type: Date 
    // }, // Last update timestamp
    publishedAt: { 
        type: Date 
    }, // Publish date
   
    isFeatured: { 
        type: Boolean, 
        default: false 
    }, // Featured blog status
    
});

const Blog = mongoose.model("Blog", blogSchema);

module.exports.Blog = Blog;