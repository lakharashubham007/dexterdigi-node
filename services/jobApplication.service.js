const { JobApplication } = require("../models"); // Importing the JobApplication model

/**
 * Create a new Job Application
 */
const createJobApplication = async (data) => {
  try {
    const jobApplication = new JobApplication(data);
    await jobApplication.save();
    return jobApplication;
  } catch (error) {
    console.error("Error creating job application:", error);
    throw error;
  }
};

/**
 * Get all Job Applicationsns
 */
const getAllJobApplications = async (page, limit, sortField, sortOrder, search) => {
  try {
    const query = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
      ];
    }

    const pageNumber = parseInt(page, 10) || 1;
    const limitNumber = parseInt(limit, 10) || 10;
    const skip = (pageNumber - 1) * limitNumber;

    const sortCriteria = {};
    if (sortField) {
      sortCriteria[sortField] = sortOrder === 'desc' ? -1 : 1;
    } else {
      sortCriteria.createdAt = -1;
    }

    const totalItems = await JobApplication.countDocuments(query);

    const jobApplications = await JobApplication.find(query)
      .sort(sortCriteria)
      .skip(skip)
      .limit(limitNumber);

    return {
      jobApplications,
      totalItems,
      totalPages: Math.ceil(totalItems / limitNumber),
      currentPage: pageNumber,
      rowsPerPage: limitNumber,
    };
  } catch (error) {
    console.error("Error fetching job applications:", error);
    throw error;
  }
};

/**
 * Get a Job Application by its ID
 */
const getJobApplicationById = async (id) => {
  try {
    const jobApplication = await JobApplication.findById(id);
    if (!jobApplication) {
      throw new Error("Job application not found");
    }
    return jobApplication;
  } catch (error) {
    console.error("Error fetching job application by ID:", error);
    throw error;
  }
};

/**
 * Update a Job Application
 */
const updateJobApplication = async (id, updatedData) => {
  try {
    const jobApplication = await JobApplication.findByIdAndUpdate(id, updatedData, { new: true });
    if (!jobApplication) {
      throw new Error("Job application not found");
    }
    return jobApplication;
  } catch (error) {
    console.error("Error updating job application:", error);
    throw error;
  }
};

/**
 * Delete a Job Applicatio
 */
const deleteJobApplication = async (id) => {
  try {
    const jobApplication = await JobApplication.findByIdAndDelete(id);
    if (!jobApplication) {
      throw new Error("Job application not found");
    }
    return { message: "Job application deleted successfully", jobApplication };
  } catch (error) {
    console.error("Error deleting job application:", error);
    throw error;
  }
};

/**
 * Update Job Application Status
 */
const updateApplicationStatus = async (id, status) => {
  try {
    const jobApplication = await JobApplication.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );
    if (!jobApplication) {
      throw new Error("Job application not found");
    }
    return jobApplication;
  } catch (error) {
    console.error("Error updating application status:", error);
    throw error;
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
