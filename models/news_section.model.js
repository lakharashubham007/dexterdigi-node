const mongoose = require("mongoose");

const newsSchema = new mongoose.Schema({
    title: { 
        type: String, 
        trim: true,
        required: true, 
    }, // News title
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
    }, // Main news content in rich text (HTML/Markdown)
    authorDesignation: { 
        type: String, 
    }, // Author's designation or title
    image: { 
        type: String 
    }, // URL of the news's cover image
    gallery: {
        type: [String], // Array of image URLs
        default: [],
    }, // Array of URLs for the news's gallery images or media
    tags: { 
        type: [String], // Array of tags like 'Politics', 'Health', 'Technology', etc.
        default: [],
    }, // Keywords or tags for categorization
    createdAt: { 
        type: Date, 
        default: Date.now 
    }, // Creation date
    updatedAt: { 
        type: Date 
    }, // Last update timestamp
    publishedAt: { 
        type: Date 
    }, // Publish date
    isFeatured: { 
        type: Boolean, 
        default: false 
    }, // Featured news status
});

const News = mongoose.model("News", newsSchema);

module.exports.News = News;
