const express = require("express");
const {pricesController} = require("../../../controllers");
const { Authentication, Authorization } = require("../../../middleware");
// const { Authentication, Authorization } = require("../../../middleware");
const router = express.Router();


// Create a new Price
router.post("/create-price",Authentication,Authorization, pricesController.createPrice);

// Get all Prices
router.get("/get-prices", pricesController.getAllPrices);

// Get Price by ID
router.get("/get-price/:id",Authentication,Authorization,pricesController.getPriceById);

// Update a Price
router.patch("/edit-price/:id",Authentication,Authorization, pricesController.updatePrice);

// Delete a Price
router.delete("/delete-price/:id",Authentication,Authorization, pricesController.deletePrice);

// Update status a Price
router.get("/status-price/:id",Authentication,Authorization, pricesController.updateStatus);

module.exports = router;
