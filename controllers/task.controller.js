const { taskService } = require("../services");

// // Create a new team
async function createTask(req, res) {
  try {
    console.log(req.user.sub, "---------------req.sub---------------");
    const parsedData = {
      ...req.body,
      // project: req.body.project ? JSON.parse(req.body.project) : "",
      // team_lead: req.body.team_lead ? JSON.parse(req.body.team_lead) : "",
      assigned_to: req.body.assigned_to ? JSON.parse(req.body.assigned_to) : [],
    resources : req.files?.resources?.map((file) => file.filename) || [],
    created_by:req.user.sub

    };

    const team = await taskService.createTask(parsedData);

    res.status(201).json({
      message: "Task created successfully",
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

// Get  teams
async function getTaskEmployee(req, res) {
  try {
   const {id}=req.params

   

    const employees = await taskService.getTaskEmployee(id);
   
    res.status(200).json({ data: employees, success: true,message:"Employees fetched successfully" });
  } catch (error) {
    console.error("Error fetching employees:", error);
    res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
}
// Get  teams
async function getAllTask(req, res) {
  try {
   const {id}=req.params
   const { page = 1, limit = 10, sort = "", search = "" } = req.query;

       const options = {
         page: parseInt(page, 10),
         limit: parseInt(limit, 10),
         sort,
         search,
       };
   

    const employees = await taskService.getAllTask(id,options);

    res.status(200).json({ data: employees, success: true,message:"Tasks fetched successfully" });
  } catch (error) {
    console.error("Error fetching Task:", error);
    res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
}

// Get team by ID
async function getTaskById(req, res) {
  try {
    const team = await taskService.getTaskById(req.params.id);
    res.status(200).json({ data: team, success: true });
  } catch (error) {
    console.error("Error fetching Task:", error);
    res.status(error.status || 500).json({
      message: error.message || "Internal server error",
      success: false,
    });
  }
}

// Get team by ID
async function getMyTask(req, res) {
  try {
    const team = await taskService.getMyTask(req.params.id);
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
async function updateTask(req, res) {
  try {
    console.log(req.body, "---------------data---------------");
    let data = {
      ...req.body,
      // project_id: req.body.project ? JSON.parse(req.body.project) : [],
      assigned_to: req.body.assigned_to ? JSON.parse(req.body.assigned_to) : [],
  
    };
    const resources = Array.isArray(req.files?.resources)
    ? req.files.resources.map((file) => file.filename)
    : [];

  
  // Ensure req.body.gallery is an array before merging
  if (req.body.resources) {
    if (typeof req.body.resources === "string") {
      // If gallery is a single string, combine it with the gallery array
      data = { ...data, resources: [req.body.resources, ...resources] };
    } else if (Array.isArray(req.body.resources)) {
      // If gallery is already an array, merge it with the gallery array
      data = { ...data, resources: [...req.body.resources, ...resources] };
    }
  } else if (resources.length > 0) {
    // If no gallery exists in the body, use the uploaded gallery
    data = { ...data, resources };
  }
    const team = await taskService.updateTask(req.params.id,data );

    res.status(200).json({
      message: "Task updated successfully",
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

// Delete a task
async function deleteTaskById(req, res) {
  try {
    console.log(req, "---------------req---------------");
    await taskService.deleteTask(req.params.id);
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
// async function updateTeamStatus(req, res) {
//   try {
//     await teamService.updateStatus(req.params.id);
//     res.status(200).json({
//       message: "Team status updated successfully",
//       success: true,
//     });
//   } catch (error) {
//     console.error("Error updating team status:", error);
//     res.status(error.status || 500).json({
//       message: error.message || "Internal server error",
//       success: false,
//     });
//   }
// }

module.exports = {
  getAllTask,
  createTask,
getTaskEmployee,
  getTaskById,
  deleteTaskById,
  updateTask,
  getMyTask
//   updateTeam,
//   deleteTeam,
//   updateTeamStatus,
};
