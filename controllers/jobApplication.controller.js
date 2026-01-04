const { contentSecurityPolicy } = require("helmet");
const { jobApplicationService } = require("../services"); // Importing jobApplicationService

/**
 * Create a new Job Application
 */
const createJobApplication = async (req, res) => {
  
  try {
    const resume = req.file ? req.file.filename : null;
   
    const data = {
      ...req.body, // Include other form data
      resume, // Resume file path
    };

    const jobApplication = await jobApplicationService.createJobApplication(data);

    res.status(201).json({
      message: "Job application created successfully",
      data: jobApplication,
      success: true,
    });
  } catch (error) {
    console.error("Error creating job application:", error);
    res.status(error.status || 500).json({
      message: error.message || "Internal server error",
      success: false,
    });
  }
};

/**
 * Get all Job Applications
 */
const getAllJobApplications = async (req, res) => {
  try {
    const { page, limit, sortField, sortOrder, search } = req.query;

    const jobApplicationsData = await jobApplicationService.getAllJobApplications(
      page,
      limit,
      sortField,
      sortOrder,
      search
    );

    res.json({
      success: true,
      jobApplications: jobApplicationsData.jobApplications,
      totalItems: jobApplicationsData.totalItems,
      totalPages: jobApplicationsData.totalPages,
      currentPage: jobApplicationsData.currentPage,
      rowsPerPage: jobApplicationsData.rowsPerPage,
    });
  } catch (error) {
    console.error("Error fetching job applications:", error);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};
/**
 * Get a Job Application by ID
 */
const getJobApplicationById = async (req, res) => {
  try {
    const { id } = req.params;
    const jobApplication = await jobApplicationService.getJobApplicationById(id);
    if (!jobApplication) {
      return res
        .status(404)
        .json({ success: false, message: "Job application not found" });
    }
    res.json({ success: true, jobApplication });
  } catch (error) {
    console.error("Error fetching job application by ID:", error);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

/**
 * Update a Job Application
 */
const updateJobApplication = async (req, res) => {
  try {
    const resume = req.file ? req.file.filename : null;
    console.log(resume,"e")  
    let data = req.body;
    if (resume) {
      data = { ...data, resume };
    }

    const updatedJobApplication = await jobApplicationService.updateJobApplication(
      req.params.id,
      data
    );

    res.status(200).json({
      message: "Job application updated successfully",
      data: updatedJobApplication,
      success: true,
    });
  } catch (error) {
    console.error("Error updating job application:", error);
    res.status(error.status || 500).json({
      message: error.message || "Internal server error",
      success: false,
    });
  }
};

/**
 * Delete a Job Application
 */
const deleteJobApplication = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await jobApplicationService.deleteJobApplication(id);
    res.json({
      success: true,
      message: result.message,
      jobApplication: result.jobApplication,
    });
  } catch (error) {
    console.error("Error deleting job application:", error);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

/**
 * Update the status of a Job Application
 */
const updateApplicationStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const updatedJobApplication = await jobApplicationService.updateApplicationStatus(
      id,
      status
    );

    if (!updatedJobApplication) {
      return res
        .status(404)
        .json({ success: false, message: "Job application not found" });
    }

    res.json({
      success: true,
      jobApplication: updatedJobApplication,
      message: "Status updated successfully",
    });
  } catch (error) {
    console.error("Error updating application status:", error);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

module.exports = {
  createJobApplication,
  getAllJobApplications,
  getJobApplicationById,
  updateJobApplication,
  deleteJobApplication,
  updateApplicationStatus,
};
