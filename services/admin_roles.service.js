const { adminRoles } = require("../models");

// Create a new admin role
async function createAdminRole(data) {
  const newRole = new adminRoles(data);
  await newRole.save();
  return newRole;
}

// Get all admin roles
async function getAllAdminRoles() {
  return await adminRoles.find({}).populate("sidebarMenus","title");
}

// Get an admin role by ID
async function getAdminRoleById(roleId) {
  const role = await adminRoles.findById(roleId);
  if (!role) {
    throw { status: 404, message: "Admin role not found" };
  }
  return role;
}

// Update an admin role
async function updateAdminRole(roleId, data) {
  const updatedRole = await adminRoles.findByIdAndUpdate(
    roleId,
    { ...data, updated_at: Date.now() },
    { new: true, runValidators: true }
  );
  if (!updatedRole) {
    throw { status: 404, message: "Admin role not found" };
  }
  return updatedRole;
}

// Delete an admin role
async function deleteAdminRole(roleId) {
  const deletedRole = await adminRoles.findByIdAndDelete(roleId);
  if (!deletedRole) {
    throw { status: 404, message: "Admin role not found" };
  }
  return deletedRole;
}

// Get active admin roles
async function getActiveAdminRoles() {
  return await adminRoles.find({ status: true });
}

module.exports = {
  createAdminRole,
  getAllAdminRoles,
  getAdminRoleById,
  updateAdminRole,
  deleteAdminRole,
  getActiveAdminRoles,
};
