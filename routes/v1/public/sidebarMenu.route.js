const express = require("express");
const router = express.Router();
const { Authentication } = require("../../../middleware");
const sidebarMenuController = require("../../../controllers/sidebarMenu.controller");

router.get("/sidebar-menus", Authentication, sidebarMenuController.getSidebarMenus);
router.post("/sidebar-menus", sidebarMenuController.createSidebarMenus);

module.exports = router; 