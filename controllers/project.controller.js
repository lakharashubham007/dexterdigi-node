const { projectService } = require("../services");

// Create a new project
async function createProject(req, res) {
  try {
    const image = req.files.image ? req.files.image[0].originalname : null; // Single image
    const gallery = req.files.gallery
      ? req.files.gallery.map((file) => file.originalname)
      : []; // Multiple gallery images

    // Combine the form data and file data
    const data = {
      ...req.body, // Include other form data
      image, // Main image path
      gallery, // Array of gallery image paths
    };

    // Call the service to create the project
    const project = await projectService.createProject(data);

    res
      .status(201)
      .json({
        message: "Project created successfully",
        data: project,
        success: true,
      });
  } catch (error) {
    console.error("Error creating project:", error);
    res
      .status(error.status || 500)
      .json({ message: error.message || "Internal server error" });
  }
}

// Get all projects
async function getAllProjects(req, res) {
  try {
    const { page = 1, limit = 10, sort = "", search = "" } = req.query;

    const options = {
      page: parseInt(page, 10),
      limit: parseInt(limit, 10),
      sort,
      search,
    };

    const projects = await projectService.getAllProjects(options);

    res.status(200).json({ data: projects });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
}

// Get project by ID
async function getProjectById(req, res) {
  try {
    const project = await projectService.getProjectById(req.params.id);
    res.status(200).json({ data: project });
  } catch (error) {
    res
      .status(error.status || 500)
      .json({ message: error.message || "Internal server error" });
  }
}

// Update a project
async function updateProject(req, res) {
  // Handle single image
  const image = req.files?.image ? req.files.image[0].filename : null;

  // Handle gallery images
  const gallery = Array.isArray(req.files?.gallery)
    ? req.files.gallery.map((file) => file.filename)
    : [];

  let data = req.body;
  // Ensure req.body.gallery is an array before merging
  if (req.body.gallery) {
    if (typeof req.body.gallery === "string") {
      // If gallery is a single string, combine it with the gallery array
      data = { ...data, gallery: [req.body.gallery, ...gallery] };
    } else if (Array.isArray(req.body.gallery)) {
      // If gallery is already an array, merge it with the gallery array
      data = { ...data, gallery: [...req.body.gallery, ...gallery] };
    }
  } else if (gallery.length > 0) {
    // If no gallery exists in the body, use the uploaded gallery
    data = { ...data, gallery };
  }
  

  if (image) {
    data = { ...data, image };
  }
// console.log(data, "---------------data---------------",req.body.gallery);


  try {
    const project = await projectService.updateProject(req.params.id, data);
    res.status(200).json({
      message: "Project updated successfully",
      data: project,
      success: true,
    });
  } catch (error) {
    res
      .status(error.status || 500)
      .json({ message: error.message || "Internal server error",success:false });
  }
}


// Delete a project
async function deleteProject(req, res) {
  try {
    await projectService.deleteProject(req.params.id);
    res.status(200).json({ message: "Project deleted successfully" ,success:true});
  } catch (error) {
    res
      .status(error.status || 500)
      .json({ message: error.message || "Internal server error",success:false });
  }
}
// Active a project
async function updateStatus(req, res) {
  try {
    await projectService.updateStatus(req.params.id);
    res.status(200).json({ message: "Project Updated successfully",success:true });
  } catch (error) {
    res
      .status(error.status || 500)
      .json({ message: error.message || "Internal server error",success:false });
  }
}

module.exports = {
  createProject,
  getAllProjects,
  getProjectById,
  updateProject,
  deleteProject,
  updateStatus
};
