const {adminRolesService} = require("../services");

// Create a new admin role
async function createAdminRole(req, res) {
  try {
    const role = await adminRolesService.createAdminRole(req.body);
    res
      .status(201)
      .json({ message: "Admin role created successfully", data: role });
  } catch (error) {
    res
      .status(error.status || 500)
      .json({ message: error.message || "Internal server error" });
  }
}

// Get all admin roles
async function getAllAdminRoles(req, res) {
  try {
    const roles = await adminRolesService.getAllAdminRoles();
    res.status(200).json({ data: roles });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
}

// Get an admin role by ID
async function getAdminRoleById(req, res) {
  try {
    const role = await adminRolesService.getAdminRoleById(req.params.id);
    res.status(200).json({ data: role });
  } catch (error) {
    res
      .status(error.status || 500)
      .json({ message: error.message || "Internal server error" });
  }
}

// Update an admin role
async function updateAdminRole(req, res) {
  try {
    const role = await adminRolesService.updateAdminRole(
      req.params.id,
      req.body
    );
    res
      .status(200)
      .json({ message: "Admin role updated successfully", data: role });
  } catch (error) {
    res
      .status(error.status || 500)
      .json({ message: error.message || "Internal server error" });
  }
}

// Delete an admin role
async function deleteAdminRole(req, res) {
  try {
    await adminRolesService.deleteAdminRole(req.params.id);
    res.status(200).json({ message: "Admin role deleted successfully" });
  } catch (error) {
    res
      .status(error.status || 500)
      .json({ message: error.message || "Internal server error" });
  }
}

// Get active admin roles
async function getActiveAdminRoles(req, res) {
  try {
    const roles = await adminRolesService.getActiveAdminRoles();
    res.status(200).json({ data: roles });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
}

module.exports = {
  createAdminRole,
  getAllAdminRoles,
  getAdminRoleById,
  updateAdminRole,
  deleteAdminRole,
  getActiveAdminRoles,
};
