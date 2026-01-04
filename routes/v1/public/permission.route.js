const express = require("express");
const router = express.Router();
const { permissionController } = require("../../../controllers");
const { Authentication } = require("../../../middleware");

router.get("/permissions", Authentication, permissionController.getPermission );
router.get("/create-permissions", Authentication, permissionController.createPermissions );


module.exports = router;