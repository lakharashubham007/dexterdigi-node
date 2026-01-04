const express = require("express");
const { logController } = require("../../../controllers");

const router = express.Router();

router.post("/create-logs", logController.createLog);

router.get("/get-logs", logController.getLogs);

module.exports = router;
