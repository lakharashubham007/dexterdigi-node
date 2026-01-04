const { hiringService } = require('../services'); // Importing hiringService

/**
 * Create a new Hiring entry
 */
const createHiring = async (req, res) => {
  try {
    // Call the service to create a hiring entry using the request body
    const hiring = await hiringService.createHiring(req.body);

    // Respond with success and the created hiring entry
    res.json({ success: true, message: "Hirirng Post created successfully", hiring });
  } catch (error) {
    console.error('Error creating hiring entry:', error);

    // Respond with an error status and message
    res.status(500).json({
      success: false,
      message: 'Internal Server Error',
    });
  }
};


/**
 * Get all Hiring entries
 */
const getAllHiring = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const search = req.query.search || '';
    const departmentFilter = req.query.department || 'All';
    const sortBy = req.query.sortBy || null;
    const sortOrder = req.query.sortOrder || 'asc';

    const { hiringEntries, totalItems, currentPage, limit: returnedLimit } = await hiringService.getAllHiring(
      page,
      limit,
      search,
      departmentFilter,
      sortBy,
      sortOrder
    );

    res.json({
      success: true,
      hiringEntries: hiringEntries,
      totalItems: totalItems,
      currentPage: currentPage,
      limit: returnedLimit,
    });
  } catch (error) {
    console.error("Error in getAllHiringController:", error);
    res.status(500).json({ success: false, message: 'Internal Server Error fetching hiring entries' });
  }
};


/**
 * Get a Hiring entry by ID
 */
const getHiringById = async (req, res) => {
  try {
    const { id } = req.params;
    const hiring = await hiringService.getHiringById(id);
    if (!hiring) {
      return res.status(404).json({ success: false, message: 'Hiring entry not found' });
    }
    res.json({ success: true, hiring });
  } catch (error) {
    console.error("Error fetching hiring entry by ID:", error);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
};

/**
 * Update a Hiring entry
 */
const updateHiring = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedData = req.body;
    console.log(updatedData,"dataupdate")

    const updatedHiring = await hiringService.updateHiring(id, updatedData);
    res.status(200).json({
      message: "Hiring entry updated successfully",
      data: updatedHiring,
      success: true,
    });
  } catch (error) {
    console.error("Error updating hiring entry:", error);
    res
      .status(error.status || 500)
      .json({ message: error.message || "Internal server error" });
  }
};


const updateHiringStatus = async (req, res) => {
  try {
    const { id } = req.params; 
    const { isFeatured } = req.body; 

    const updatedHiring = await hiringService.updateHiringStatus(id, isFeatured);

    if (!updatedHiring) {
      return res.status(404).json({ 
        success: false, 
        message: 'Hiring post not found' 
      });
    }

    res.json({ 
      success: true, 
      hiring: updatedHiring, 
      message: isFeatured 
        ? 'Hiring post is now featured' 
        : 'Hiring post is no longer featured' 
    });
  } catch (error) {
    console.error('Error updating hiring status:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Internal Server Error' 
    });
  }
};

/**
 * Delete a Hiring entry
 */
const deleteHiring = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await hiringService.deleteHiring(id);
    res.json({ success: true, message: result.message, hiring: result.hiring });
  } catch (error) {
    console.error("Error deleting hiring entry:", error);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
};

module.exports = {
  createHiring,
  updateHiringStatus,
  getAllHiring,
  getHiringById,
  updateHiring,
  deleteHiring,
};
