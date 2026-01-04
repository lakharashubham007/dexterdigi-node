const {testimonialService} = require("../services");

// Create a new testimonial
async function createTestimonial(req, res) {
  try {
    const testimonial = await testimonialService.createTestimonial(req.body);
    res
      .status(201)
      .json({ message: "Testimonial created successfully", data: testimonial });
  } catch (error) {
    res
      .status(error.status || 500)
      .json({ message: error.message || "Internal server error" });
  }
}

// Get all testimonials
async function getAllTestimonials(req, res) {
  try {
    const testimonials = await testimonialService.getAllTestimonials();
    res.status(200).json({ data: testimonials });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
}

// Get testimonial by ID
async function getTestimonialById(req, res) {
  try {
    const testimonial = await testimonialService.getTestimonialById(
      req.params.id
    );
    res.status(200).json({ data: testimonial });
  } catch (error) {
    res
      .status(error.status || 500)
      .json({ message: error.message || "Internal server error" });
  }
}

// Update a testimonial
async function updateTestimonial(req, res) {
  try {
    const testimonial = await testimonialService.updateTestimonial(
      req.params.id,
      req.body
    );
    res
      .status(200)
      .json({ message: "Testimonial updated successfully", data: testimonial });
  } catch (error) {
    res
      .status(error.status || 500)
      .json({ message: error.message || "Internal server error" });
  }
}

// Delete a testimonial
async function deleteTestimonial(req, res) {
  try {
    await testimonialService.deleteTestimonial(req.params.id);
    res.status(200).json({ message: "Testimonial deleted successfully" });
  } catch (error) {
    res
      .status(error.status || 500)
      .json({ message: error.message || "Internal server error" });
  }
}

// Get active testimonials
async function getActiveTestimonials(req, res) {
  try {
    const testimonials = await testimonialService.getActiveTestimonials();
    res.status(200).json({ data: testimonials });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
}

module.exports = {
  createTestimonial,
  getAllTestimonials,
  getTestimonialById,
  updateTestimonial,
  deleteTestimonial,
  getActiveTestimonials,
};
