const { Testimonial } = require("../models");

// Create a new testimonial
async function createTestimonial(data) {
  const testimonial = new Testimonial(data);
  await testimonial.save();
  return testimonial;
}

// Get all testimonials
async function getAllTestimonials() {
  return await Testimonial.find({});
}

// Get a testimonial by ID
async function getTestimonialById(testimonialId) {
  const testimonial = await Testimonial.findById(testimonialId);
  if (!testimonial) {
    throw { status: 404, message: "Testimonial not found" };
  }
  return testimonial;
}

// Update a testimonial
async function updateTestimonial(testimonialId, data) {
  const testimonial = await Testimonial.findByIdAndUpdate(
    testimonialId,
    { ...data, updatedAt: Date.now() },
    { new: true, runValidators: true }
  );
  if (!testimonial) {
    throw { status: 404, message: "Testimonial not found" };
  }
  return testimonial;
}

// Delete a testimonial
async function deleteTestimonial(testimonialId) {
  const testimonial = await Testimonial.findByIdAndDelete(testimonialId);
  if (!testimonial) {
    throw { status: 404, message: "Testimonial not found" };
  }
  return testimonial;
}

// Get active testimonials
async function getActiveTestimonials() {
  return await Testimonial.find({ isActive: true });
}

module.exports = {
  createTestimonial,
  getAllTestimonials,
  getTestimonialById,
  updateTestimonial,
  deleteTestimonial,
  getActiveTestimonials,
};
