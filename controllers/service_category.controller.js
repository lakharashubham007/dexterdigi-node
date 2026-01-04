const { serviceCategoryService } = require("../services");

// Create a new service category
async function createServiceCategory(req, res) {
  try {
    const serviceCategory = await serviceCategoryService.createServiceCategory(
      req.body
    );
    res
      .status(201)
      .json({
        message: "Service category created successfully",
        data: serviceCategory,
      });
  } catch (error) {
    res
      .status(error.status || 500)
      .json({ message: error.message || "Internal server error" });
  }
}

// Get all service categories
async function getAllServiceCategories(req, res) {
  try {
    const serviceCategories =
      await serviceCategoryService.getAllServiceCategories();
    res.status(200).json({ data: serviceCategories });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
}

// Get service category by ID
async function getServiceCategoryById(req, res) {
  try {
    const serviceCategory = await serviceCategoryService.getServiceCategoryById(
      req.params.id
    );
    res.status(200).json({ data: serviceCategory });
  } catch (error) {
    res
      .status(error.status || 500)
      .json({ message: error.message || "Internal server error" });
  }
}

// Update a service category
async function updateServiceCategory(req, res) {
  try {
    const serviceCategory = await serviceCategoryService.updateServiceCategory(
      req.params.id,
      req.body
    );
    res
      .status(200)
      .json({
        message: "Service category updated successfully",
        data: serviceCategory,
      });
  } catch (error) {
    res
      .status(error.status || 500)
      .json({ message: error.message || "Internal server error" });
  }
}

// Delete a service category
async function deleteServiceCategory(req, res) {
  try {
    await serviceCategoryService.deleteServiceCategory(req.params.id);
    res.status(200).json({ message: "Service category deleted successfully" });
  } catch (error) {
    res
      .status(error.status || 500)
      .json({ message: error.message || "Internal server error" });
  }
}

module.exports = {
  createServiceCategory,
  getAllServiceCategories,
  getServiceCategoryById,
  updateServiceCategory,
  deleteServiceCategory,
};
