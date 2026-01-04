const { Team, Task } = require("../models");

// Get all task
async function getMyWork(teamId) {
    try {
      const task = await Team.find({employees:teamId}).populate("project","name")
        
      if (!task) {
        throw { status: 404, message: "Team not found", success: false };
      }
    
      return    {team:task}
     
    } catch (error) {
      throw { status: 500, message: error.message || "Internal Server Error", success: false };
    }
    
  }
// async function getMyWorkTask(teamId) {
//     try {
//       const tasks = await Task.find({assigned_to:teamId}).populate("project_id","name")
        
//       if (!tasks) {
//         throw { status: 404, message: "Team not found", success: false };
//       }
    
//       return  {tasks,success:true,message:"Tasks based on project fetched successfully"}
     
//     } catch (error) {
//       throw { status: 500, message: error.message || "Internal Server Error", success: false };
//     }
    
//   }

const getMyWorkTask = async (userId, projectId) => {
  console.log("service file",userId, projectId)
  try {
    const tasks = await Task.find({
      assigned_to: userId,
      project_id: projectId,
    }).populate("project_id", "name"); // Populate project name only

    if (!tasks.length) {
      throw { status: 404, message: "No tasks found for this project", success: false };
    }

    return { tasks, success: true, message: "Tasks fetched successfully" };
  } catch (error) {
    throw { status: 500, message: error.message || "Internal Server Error", success: false };
  }
};

async function statusMyWork(teamId) {
    try {
      console.log(teamId, "---------------teamId---------------");
      const tasks = await Task.find({assigned_to:teamId}).populate("project_id","name")
        
      if (!tasks) {
        throw { status: 404, message: "Team not found", success: false };
      }
    
      return  {tasks,success:true,message:"Tasks fetched successfully"}
     
    } catch (error) {
      throw { status: 500, message: error.message || "Internal Server Error", success: false };
    }
    
  }
async function submitMyWork(teamId) {
    try {
      console.log(teamId, "---------------teamId---------------");
      const tasks = await Task.find({assigned_to:teamId}).populate("project_id","name")
        
      if (!tasks) {
        throw { status: 404, message: "Team not found", success: false };
      }
    
      return  {tasks,success:true,message:"Tasks fetched successfully"}
     
    } catch (error) {
      throw { status: 500, message: error.message || "Internal Server Error", success: false };
    }
    
  }
module.exports = {
 getMyWork,
 getMyWorkTask,
 statusMyWork,
 submitMyWork
  };
