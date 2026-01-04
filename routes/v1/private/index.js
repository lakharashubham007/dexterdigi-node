const express = require("express");
const roles = require("./role.route")
const project = require("./project.route")
const adminRole = require("./admin_roles.route")
const Service = require("./service.route");
const service_category = require("./service_category.route");
// const blog = require("./blog.route");
const blog_category = require("./blog_category.route");
const testimonial = require("./testimonial.route");
const prices = require("./prices.route");
const team = require("./team.route");
const task = require("./task.route");
const authRoute = require("../public/auth.route");
const router = express.Router();
const attendance = require("./attendance.route");
const departmentRoute = require("./department.routes");
const designationRote = require("./designation.route");
const shift = require("./shift.route");
const notification = require("./notification.route");
const holiday = require('./holiday.routes')
const leave = require('./leave.routes')
//log Screen
const logRoutes = require("./log.route");


router.use("/role",roles)
router.use("/employee",authRoute)
router.use("/department",departmentRoute);
router.use("/designation",designationRote);

router.use("/project", project);
router.use("/admin-role", adminRole);
router.use("/service", Service);
router.use("/service-category", service_category);
// router.use("/blog", blog);
router.use("/blog-category", blog_category);
router.use("/testimonial", testimonial);
router.use("/attendance", attendance);
router.use("/shift", shift);
router.use("/notification", notification);

//team
router.use("/team", team);
router.use("/task", task);

//prices
router.use("/price", prices);

//holiday
router.use("/holiday",holiday)

//leave
router.use("/leave",leave)

//log Screen
router.use("/log", logRoutes);

module.exports = router;