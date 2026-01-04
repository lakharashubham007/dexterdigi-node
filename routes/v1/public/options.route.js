const express = require("express");
const router = express.Router();
const path = require("path"); 
const { teamOptions } = require("../../../utils/Options");

//genral images api




router.get("/get-task-options", (req, res) => {
  
    res.send({success:true,
        data:teamOptions
    });
});

module.exports = router;
