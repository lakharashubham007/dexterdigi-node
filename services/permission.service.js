const { Permission } = require("../models");

const getPermission = async (roomCategoryData) => {
  try {
    const permission = Permission.find()
    return permission
  } catch (error) {
    console.error("Error adding room:", error);
    throw error;
  }
};
const createPermission = async (req) => {
  
   
  try {
    const permission =await Permission.create(req)
    return permission
  } catch (error) {
    console.error("Error adding room:", error);
    throw error;
  }
};


module.exports = {
    getPermission,createPermission
};
