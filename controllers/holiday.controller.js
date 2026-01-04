const { holidayService } = require("../services");

/**
 * Create a new Holiday entry
 */
const createHoliday = async (req, res) => {
  try {
    const holiday = await holidayService.createHoliday(req.body);
    res.status(201).json({
      success: true,
      message: "Holiday created successfully",
      holiday,
    });
  } catch (error) {
    console.error("Error creating holiday:", error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

/**
 Get all Holiday entries
 */
const getAllHolidays = async (req, res) => {
  try {
    const holidays = await holidayService.getAllHolidays();
    res.json({
      success: true,
      holidays,
    });
  } catch (error) {
    console.error("Error fetching holidays:", error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

/**
 * Get a single Holiday by ID
 */
const getHolidayById = async (req, res) => {
  try {
    const { id } = req.params;
    const holiday = await holidayService.getHolidayById(id);
    res.json({
      success: true,
      holiday,
    });
  } catch (error) {
    console.error("Error fetching holiday by ID:", error);
    res.status(404).json({
      success: false,
      message: "Holiday not found",
    });
  }
};

/**
 * Update a Holiday by ID
 */
const updateHoliday = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedHoliday = await holidayService.updateHoliday(id, req.body);
    res.json({
      success: true,
      message: "Holiday updated successfully",
      holiday: updatedHoliday,
    });
  } catch (error) {
    console.error("Error updating holiday:", error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

/**
 * Delete a Holiday by ID
 */
const deleteHoliday = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await holidayService.deleteHoliday(id);
    res.json({
      success: true,
      message: result.message,
      holiday: result.holiday,
    });
  } catch (error) {
    console.error("Error deleting holiday:", error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

module.exports = {
  createHoliday,
  getAllHolidays,
  getHolidayById,
  updateHoliday,
  deleteHoliday,
};
