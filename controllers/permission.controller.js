const { permissionService } = require("../services");


const getPermission = async (req, res) => {
    try {
      const permissions = await permissionService.getPermission();
      res.json({ success: true, permissions: permissions });
    } catch (error) {
      console.error(error);
      res.status(500).json({ success: false, message: "Internal Server Error" });
    }
  };
  
const createPermissions = async (req, res) => {
    try {
      const permissions = await permissionService.createPermission(req.body);
      res.json({ success: true, permissions: permissions });
    } catch (error) {
      if (error.name === "ValidationError") {
        const errors = Object.values(error.errors).map((err) => err.message);
        return res.status(400).json({
          success: false,
          message: "Validation Error",
          errors: errors,
        });
      }
     console.log(error, "---------------error---------------");
      res.status(500).json({ success: false, message: "Internal Server Error" });
    }
  };
  



module.exports = {
    getPermission,createPermissions
};