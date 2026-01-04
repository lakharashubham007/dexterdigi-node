const { Project } = require("../models");

// Create a new project
async function createProject(data) {
  const project = new Project(data);
  await project.save();
  return project;
}

// Get all projects
async function getAllProjects({ page, limit, sort, search }) {
  const query = {};

  // If there's a search term, add it to the query
  if (search) {
    query.$or = [
      { name: { $regex: search, $options: "i" } }, // Example: Searching by name (case insensitive)
      { description: { $regex: search, $options: "i" } }, // Example: Searching by description
    ];
  }

  // Handle sorting; default to sorting by creation date
  const sortOptions = sort ? { [sort]: 1 } : { createdAt: -1 };

  // Pagination: skip and limit
  const skip = (page - 1) * limit;

  // Execute query with pagination and sorting
  const projects = await Project.find(query)
    .sort(sortOptions)
    .skip(skip)
    .limit(limit);

  // Optionally, include total count for pagination
  const total = await Project.countDocuments(query);

  return {
    projects,
    total,
    page,
    totalPages: Math.ceil(total / limit),
  };
}

// Get a project by ID
async function getProjectById(projectId) {
  const project = await Project.findById(projectId);
  if (!project || project.deleted) {
    throw { status: 404, message: "Project not found",success:false };
  }
  return project;
}

// Update a project
async function updateProject(projectId, data) {
 


  const updatedProject = await Project.findByIdAndUpdate(
    projectId,
     data ,
    { new: true, runValidators: true }
  );
  if (!updatedProject || updatedProject.deleted) {
    throw { status: 404, message: "Project not found",success:false };
  }
  return updatedProject;
}

// Delete a project
async function deleteProject(projectId) {
  const project = await Project.findByIdAndDelete(projectId);
  if (!project) {
    throw { status: 404, message: "Project not found" ,success:false};
  }
  return project;
}
// Soft-delete a project
async function updateStatus(projectId) {
  const project = await Project.findById(projectId);
  if (!project) {
    throw { status: 404, message: "Project not found" ,success:false};
  }
  project.is_active = !project.is_active;

  // Save the updated service
  await project.save();

  // Return a success message or the updated service
  return { message: "Project status updated successfully", project,success:true };
}

module.exports = {
  createProject,
  getAllProjects,
  getProjectById,
  updateProject,
  deleteProject,
  updateStatus
};
