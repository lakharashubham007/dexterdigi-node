const express = require("express");
const cron = require("node-cron");
const cors = require("cors");
const httpStatus = require("http-status");
const ApiError = require("./utils/ApiError");
const helmet = require("helmet");
const public_routes = require('./routes/v1/public');
const publicRoutes = require('./routes/v1/public');
const privateRoutes = require('./routes/v1/private');
const { autoMarkAbsents } = require("./services/attendance.service");



const app = express();
app.use(helmet());
//parse json request body
app.use(express.json());

//parse urlencoded request body
cron.schedule("58 23 * * *", async () => {
    await autoMarkAbsents();
  });  

// Schedule at 11:55 PM every night
app.use(express.urlencoded({ extended: true }));
//enable cors
app.use(cors());
app.options("*", cors());

//public routes for register
app.use("/v1", public_routes);

// Use public routes for /v1
app.use('/v1/public', publicRoutes); // Public routes

// Use private routes for /v1/private
app.use('/v1/private', privateRoutes); // Private routes
//Api routes
app.use((err, req, res, next) => {
    const statusCode = err.statusCode || httpStatus.INTERNAL_SERVER_ERROR;
    const message = err.message || "Internal Server Error";

    res.status(statusCode).json({
        success: false,
        message,
    });
});

module.exports = app;