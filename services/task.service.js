const { Team, Task } = require("../models");

// Create a new team
async function createTask(data) {
  const team = new Task(data);
  await team.save();
  return team;
}

// Get all teams
async function getTaskEmployee(id) {

  
  // Execute query with pagination and sorting
  const employees = await Team.findOne({project:id}).populate("employees","firstName lastName")

 

  // Optionally, include total count for pagination
  // const total = await Team.countDocuments(query);

  return  employees.employees
  
}
// Get all task
async function getAllTask(id,{ page, limit, sort, search }) {
console.log(id, "---------------page, limit, sort, search---------------");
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
  const skip = (page - 1) * limit;



  // Execute query with pagination and sorting
  const tasks = await Task.find({project_id:id,...query})
  .sort(sortOptions)
  .skip(skip)
  .limit(limit);

// Optionally, include total count for pagination
const total = await Task.countDocuments(query);

  // Optionally, include total count for pagination
  // const total = await Team.countDocuments(query);

  return    {
    tasks,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    };
  
  
}


// Get a team by ID
const getMyTask = async (teamId) => {
  console.log(teamId, "---------------teamId---------------");
  try {

    const task = await Team.find({team_lead:teamId}).populate("project","name")
      
    if (!task) {
      throw { status: 404, message: "Team not found", success: false };
    }
console.log(task, "---------------task---------------");
    return    {team:task}
   
  } catch (error) {
    throw { status: 500, message: error.message || "Internal Server Error", success: false };
  }
};
// Get a team by ID
const getTaskById = async (teamId) => {
  try {
    const task = await Task.findById(teamId).populate("project_id","name")
      
    if (!task) {
      throw { status: 404, message: "Task not found", success: false };
    }

    return    {task}
   
  } catch (error) {
    throw { status: 500, message: error.message || "Internal Server Error", success: false };
  }
};


// Update a team
async function updateTask(teamId, data) {
  const updatedTeam = await Task.findByIdAndUpdate(
    teamId,
    data,
    { new: true, runValidators: true }
  );
  if (!updatedTeam || updatedTeam.deleted) {
    throw { status: 404, message: "Team not found", success: false };
  }
  return updatedTeam;
}

// Delete a team
async function deleteTask(teamId) {
  console.log(teamId, "---------------teamId---------------");
  const team = await Task.findByIdAndDelete(teamId);
  if (!team) {
    throw { status: 404, message: "Team not found", success: false };
  }
  return team;
}

// Soft-delete a team
async function updateStatus(teamId) {
  const team = await Team.find({team_lead:teamId});
  if (!team) {
    throw { status: 404, message: "Team not found", success: false };
  }
  team.is_active = !team.is_active;

  // Save the updated team
  await team.save();

  // Return a success message or the updated team
  return { message: "Team status updated successfully", team, success: true };
}


async function getEmployeeTaskStats(employeeId) {
  // Fetch all tasks assigned to the employee
  const tasks = await Task.find({ assignedTo: employeeId });
  const total = tasks.length;
  const completed = tasks.filter(t => t.status === 'Completed').length;
  const pending = tasks.filter(t => t.status === 'Pending').length;
  const working = tasks.filter(t => t.status === 'Working').length;
  const progress = total > 0 ? Math.round((completed / total) * 100) : 0;
  return { total, completed, pending, working, progress };
}


module.exports = {
  getAllTask,
  createTask,
getTaskEmployee,
  getTaskById,
  deleteTask,
  updateTask,
  getMyTask,
  getEmployeeTaskStats,

//   updateTeam,
//   deleteTeam,
//   updateStatus
};


