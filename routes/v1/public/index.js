const express = require("express");
const authRoute = require("./auth.route");
const sideBarMenu = require("./sidebarMenu.route")
const permission = require('./permission.route')

const imageRoute = require('./images.route');
const options = require('./options.route');
const app = require("../../../images/Images");
const herosection = require('./herosection.route')
const socialmedia = require('./socialmedia.route')
const blog = require('./blog.route')
const news = require('./news.route')
const hiring = require('./hiring.route')
const jobApplication = require('./jobApplication.route')
const teamsAndCondition = require('./teamsAndCondition.route')
const privacyPolicy = require('./privacyPolicy.route')


const router = express.Router();

router.use("/auth", authRoute);
router.use("/menus", sideBarMenu);
router.use("/permission",permission)
router.use("/images", imageRoute);
router.use("/options", options);
router.use("/herosection", herosection);
router.use("/socialmedia", socialmedia);
router.use("/blog", blog);
router.use("/news", news);
router.use("/hiring_post", hiring);
router.use("/jobApplication", jobApplication);
router.use("/terms", teamsAndCondition);
router.use("/privacypolicy", privacyPolicy);


module.exports = router;