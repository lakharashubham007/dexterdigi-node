const { Hiring } = require("../models");


const createHiring = async (data) => {
  try {
    const hiring = new Hiring(data);
    await hiring.save();
    return hiring;
  } catch (error) {
    console.error("Error creating hiring entry:", error);
    throw error;
  }
};

const getAllHiring = async (
  page = 1,
  limit = 10,
  search = '',
  departmentFilter = 'All',
  sortBy = null,
  sortOrder = 'asc'
) => {
  try {
    const query = {};

    if (search) {
      query.jobTitle = { $regex: search, $options: 'i' };
    }

    if (departmentFilter && departmentFilter !== 'All') {
      query.department = departmentFilter;
    }

    const sortOptions = {};
    if (sortBy && sortBy !== 'serial' && sortBy !== 'actions') {
      sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;
    } else {
      sortOptions.createdAt = -1;
    }

    const totalItems = await Hiring.countDocuments(query);

    const hiringEntries = await Hiring.find(query)
      .sort(sortOptions)
      .skip((page - 1) * limit)
      .limit(limit);

    return {
      hiringEntries,
      totalItems,
      currentPage: page,
      limit: limit,
    };
  } catch (error) {
    console.error("Error fetching hiring entries in service:", error);
    throw error;
  }
};



/**
 * Get a Hiring entry by its ID
 */
const getHiringById = async (id) => {
  try {
    const hiring = await Hiring.findById(id);
    if (!hiring) {
      throw new Error("Hiring entry not found");
    }
    return hiring;
  } catch (error) {
    console.error("Error fetching hiring entry by ID:", error);
    throw error;
  }
};

/**
 * Update a Hiring entry
 */
const updateHiring = async (id, updatedData) => {
  try {
    const hiring = await Hiring.findByIdAndUpdate(id, updatedData, { new: true });
    if (!hiring) {
      throw new Error("Hiring entry not found");
    }
    return hiring;
  } catch (error) {
    console.error("Error updating hiring entry:", error);
    throw error;
  }
};

const updateHiringStatus = async (id, isFeatured) => {
  try {
    // Update the hiring post by ID and return the updated document
    const hiring = await Hiring.findByIdAndUpdate(
      id,
      { isFeatured }, // Set the isFeatured field
      { new: true } // Return the updated document
    );

    if (!hiring) {
      throw new Error('Hiring post not found');
    }

    return hiring;
  } catch (error) {
    console.error('Error updating hiring status:', error);
    throw error; // Re-throw the error to be handled by the controller
  }
};


/**
 * Delete a Hiring entry
 */
const deleteHiring = async (id) => {
  try {
    const hiring = await Hiring.findByIdAndDelete(id);
    if (!hiring) {
      throw new Error("Hiring entry not found");
    }
    return { message: "Hiring entry deleted successfully", hiring };
  } catch (error) {
    console.error("Error deleting hiring entry:", error);
    throw error;
  }
};

module.exports = {
  createHiring,
  getAllHiring,
  updateHiringStatus,
  getHiringById,
  updateHiring,
  deleteHiring,
};
