const express = require("express");
const {testimonialController} = require("../../../controllers");

const router = express.Router();

// Create a new testimonial
router.post("/", testimonialController.createTestimonial);

// Get all testimonials
router.get("/", testimonialController.getAllTestimonials);

// Get testimonial by ID
router.get("/:id", testimonialController.getTestimonialById);

// Update a testimonial
router.put("/:id", testimonialController.updateTestimonial);

// Delete a testimonial
router.delete("/:id", testimonialController.deleteTestimonial);

// Get active testimonials
router.get("/active", testimonialController.getActiveTestimonials);

module.exports = router;
