const { ServiceCategory } = require("../models");

// Create a new service category
async function createServiceCategory(data) {
  const serviceCategory = new ServiceCategory(data);
  await serviceCategory.save();
  return serviceCategory;
}

// Get all service categories
async function getAllServiceCategories() {
  return await ServiceCategory.find({}); // Return all service categories
}

// Get service category by ID
async function getServiceCategoryById(serviceCategoryId) {
  const serviceCategory = await ServiceCategory.findById(serviceCategoryId);
  if (!serviceCategory) {
    throw { status: 404, message: "Service category not found" };
  }
  return serviceCategory;
}

// Update a service category
async function updateServiceCategory(serviceCategoryId, data) {
  const serviceCategory = await ServiceCategory.findByIdAndUpdate(
    serviceCategoryId,
    { ...data, updated_by: data.updated_by },
    { new: true, runValidators: true }
  );
  if (!serviceCategory) {
    throw { status: 404, message: "Service category not found" };
  }
  return serviceCategory;
}

// Delete a service category
async function deleteServiceCategory(serviceCategoryId) {
  const serviceCategory =
    await ServiceCategory.findByIdAndDelete(serviceCategoryId);
  if (!serviceCategory) {
    throw { status: 404, message: "Service category not found" };
  }
  return serviceCategory;
}

module.exports = {
  createServiceCategory,
  getAllServiceCategories,
  getServiceCategoryById,
  updateServiceCategory,
  deleteServiceCategory,
};
