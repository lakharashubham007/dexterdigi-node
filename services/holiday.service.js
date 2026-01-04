const { Holiday } = require("../models");

/**
 * Create a new holiday
 */
const createHoliday = async (data) => {
  try {
    const holiday = new Holiday(data);
    await holiday.save();
    return holiday;
  } catch (error) {
    console.error("Error creating holiday:", error);
    throw error;
  }
};

/**
 * Get all holidays
 */
const getAllHolidays = async () => {
  try {
    const holidays = await Holiday.find().sort({ date: 1 }); // Optional: Sort by date
    return holidays;
  } catch (error) {
    console.error("Error fetching holidays:", error);
    throw error;
  }
};

/**
 * Get a holiday by ID
 */
const getHolidayById = async (id) => {
  try {
    const holiday = await Holiday.findById(id);
    if (!holiday) {
      throw new Error("Holiday not found");
    }
    return holiday;
  } catch (error) {
    console.error("Error fetching holiday by ID:", error);
    throw error;
  }
};

/**
 * Update a holiday
 */
const updateHoliday = async (id, updatedData) => {
  try {
    const holiday = await Holiday.findByIdAndUpdate(id, updatedData, { new: true });
    if (!holiday) {
      throw new Error("Holiday not found");
    }
    return holiday;
  } catch (error) {
    console.error("Error updating holiday:", error);
    throw error;
  }
};

/**
 * Delete a holiday
 */
const deleteHoliday = async (id) => {
  try {
    const holiday = await Holiday.findByIdAndDelete(id);
    if (!holiday) {
      throw new Error("Holiday not found");
    }
    return { message: "Holiday deleted successfully", holiday };
  } catch (error) {
    console.error("Error deleting holiday:", error);
    throw error;
  }
};

module.exports = {
  createHoliday,
  getAllHolidays,
  getHolidayById,
  updateHoliday,
  deleteHoliday,
};
