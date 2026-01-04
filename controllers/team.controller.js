const { teamService } = require("../services");

// Create a new team
async function createTeam(req, res) {
  try {
    const parsedData = {
      ...req.body,
      project: req.body.project ? JSON.parse(req.body.project) : undefined,
      team_lead: req.body.team_lead ? JSON.parse(req.body.team_lead) : undefined,
      employees: req.body.employees ? JSON.parse(req.body.employees) : undefined,
      project_resources:req.body.project_resources
    };
   // Extract uploaded files
   const projectResources = req.files?.project_resources?.map((file) => (
    file.filename));

  // Add resources to the parsed data

  req.files?.project_resources ?parsedData.project_resources= projectResources:""
    const team = await teamService.createTeam(parsedData);

    res.status(201).json({
      message: "Team created successfully",
      data: team,
      success: true,
    });
  } catch (error) {
    console.error("Error creating team:", error);
    res.status(error.status || 500).json({
      message: error.message || "Internal server error",
      success: false,
    });
  }
}

// Get all teams
async function getAllTeams(req, res) {
  try {
    const { page = 1, limit = 10, sort = "", search = "" } = req.query;

    const options = {
      page: parseInt(page, 10),
      limit: parseInt(limit, 10),
      sort,
      search,
    };

    const teams = await teamService.getAllTeams(options);

    res.status(200).json({ data: teams, success: true });
  } catch (error) {
    console.error("Error fetching teams:", error);
    res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
}

// Get team by ID
async function getTeamById(req, res) {
  try {
    const team = await teamService.getTeamById(req.params.id);
    res.status(200).json({ data: team, success: true });
  } catch (error) {
    console.error("Error fetching team:", error);
    res.status(error.status || 500).json({
      message: error.message || "Internal server error",
      success: false,
    });
  }
}

// Update a team
async function updateTeam(req, res) {
  try {
    // Parse incoming data
    let data = {
      ...req.body,
      project: req.body.project ? JSON.parse(req.body.project) : [],
      team_lead: req.body.team_lead ? JSON.parse(req.body.team_lead) : [],
      employees: req.body.employees ? JSON.parse(req.body.employees) : [],
    };

    // Extract the current images/files from the body if provided
    //   ? JSON.parse(req.body.project_resources)
    //   : [];
    const project_resources = Array.isArray(req.files?.project_resources)
    ? req.files.project_resources.map((file) => file.filename)
    : [];

  // Ensure req.body.gallery is an array before merging
  if (req.body.project_resources) {
    if (typeof req.body.project_resources === "string") {
      // If gallery is a single string, combine it with the gallery array
      data = { ...data, project_resources: [req.body.project_resources, ...project_resources] };
    } else if (Array.isArray(req.body.project_resources)) {
      // If gallery is already an array, merge it with the gallery array
      data = { ...data, project_resources: [...req.body.project_resources, ...project_resources] };
    }
  } else if (project_resources.length > 0) {
    // If no gallery exists in the body, use the uploaded gallery
    data = { ...data, project_resources };
  }
  console.log(data, "---------------data---------------");
  

    // Save the updated team data in the database
    const team = await teamService.updateTeam(req.params.id, data);

    // Send response
    res.status(200).json({
      message: "Team updated successfully",
      data: team,
      success: true,
    });
  } catch (error) {
    console.error("Error updating team:", error);
    res.status(error.status || 500).json({
      message: error.message || "Internal server error",
      success: false,
    });
  }
}


// Delete a team
async function deleteTeam(req, res) {
  try {
    await teamService.deleteTeam(req.params.id);
    res.status(200).json({
      message: "Team deleted successfully",
      success: true,
    });
  } catch (error) {
    console.error("Error deleting team:", error);
    res.status(error.status || 500).json({
      message: error.message || "Internal server error",
      success: false,
    });
  }
}

// Update status of a team
async function updateTeamStatus(req, res) {
  try {
    await teamService.updateStatus(req.params.id);
    res.status(200).json({
      message: "Team status updated successfully",
      success: true,
    });
  } catch (error) {
    console.error("Error updating team status:", error);
    res.status(error.status || 500).json({
      message: error.message || "Internal server error",
      success: false,
    });
  }
}

module.exports = {
  createTeam,
  getAllTeams,
  getTeamById,
  updateTeam,
  deleteTeam,
  updateTeamStatus,
};
