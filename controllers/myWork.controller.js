const { workService } = require("../services");
// Get team by ID
async function getMyWork(req, res) {
  try {
    const team = await workService.getMyWork(req.params.id);
    res.status(200).json({ data: team, success: true });
  } catch (error) {
    console.error("Error fetching team:", error);
    res.status(error.status || 500).json({
      message: error.message || "Internal server error",
      success: false,
    });
  }
}
// async function getMyWorkTask(req, res) {
//   try {
//     const team = await workService.getMyWorkTask(req.params.id);
//     res.status(200).json({ data: team, success: true });
//   } catch (error) {
//     console.error("Error fetching team:", error);
//     res.status(error.status || 500).json({
//       message: error.message || "Internal server error",
//       success: false,
//     });
//   }
// }

const getMyWorkTask = async (req, res) => {
  try {
    const userId = req.user.sub; // Assuming authenticated user ID is available in req.user
    const projectId = req.params.id; // Extract projectId from request params
    
    const tasks = await workService.getMyWorkTask(userId, projectId);
    res.status(200).json(tasks);
  } catch (error) {
    console.error("Error fetching tasks:", error);
    res.status(error.status || 500).json({
      message: error.message || "Internal server error",
      success: false,
    });
  }
};

async function statusMyWork(req, res) {
  try {
    const team = await workService.statusMyWork(req.params.id);
    res.status(200).json({ data: team, success: true });
  } catch (error) {
    console.error("Error fetching team:", error);
    res.status(error.status || 500).json({
      message: error.message || "Internal server error",
      success: false,
    });
  }
}
async function submitMyWork(req, res) {
  try {
    const team = await workService.submitMyWork(req.params.id);
    res.status(200).json({ data: team, success: true });
  } catch (error) {
    console.error("Error fetching team:", error);
    res.status(error.status || 500).json({
      message: error.message || "Internal server error",
      success: false,
    });
  }
}
module.exports = {
  getMyWork,
  getMyWorkTask,
  statusMyWork,
  submitMyWork,
};
