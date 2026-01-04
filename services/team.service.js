const { Team } = require("../models");

// Create a new team
async function createTeam(data) {
  const team = new Team(data);
  await team.save();
  return team;
}

// Get all teams
async function getAllTeams({ page, limit, sort, search }) {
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
  const teams = await Team.find(query)
    .sort(sortOptions)
    .skip(skip)
    .limit(limit).populate({
      path: 'team_lead', // Reference field in the Team schema
      select: 'firstName lastName',    // Fields to extract from the Admin table
  });
  // Optionally, include total count for pagination
  const total = await Team.countDocuments(query);

  return {
    teams,
    total,
    page,
    totalPages: Math.ceil(total / limit),
  };
}

// Get a team by ID
async function getTeamById(teamId) {
  const team = await Team.findById(teamId).populate('team_lead', 'firstName lastName').populate('employees', 'firstName lastName').populate("project",'name');
  if (!team || team.deleted) {
    throw { status: 404, message: "Team not found", success: false };
  }
  return team;
}

// Update a team
async function updateTeam(teamId, data) {
  const updatedTeam = await Team.findByIdAndUpdate(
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
async function deleteTeam(teamId) {
  const team = await Team.findByIdAndDelete(teamId);
  if (!team) {
    throw { status: 404, message: "Team not found", success: false };
  }
  return team;
}

// Soft-delete a team
async function updateStatus(teamId) {
  const team = await Team.findById(teamId);
  if (!team) {
    throw { status: 404, message: "Team not found", success: false };
  }
  team.is_active = !team.is_active;

  // Save the updated team
  await team.save();

  // Return a success message or the updated team
  return { message: "Team status updated successfully", team, success: true };
}

module.exports = {
  createTeam,
  getAllTeams,
  getTeamById,
  updateTeam,
  deleteTeam,
  updateStatus
};
