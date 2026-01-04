const mongoose = require("mongoose");
const app = require("./app");
const http = require("http");
const config = require("./config/config");
const connectDB = require('./config/database');
const { initSocket } = require("./config/socket");

let serverPort = config.port;


connectDB();


// Create HTTP server
const server = http.createServer(app);

// Initialize WebSocket
initSocket(server); // ✅ Only one call


server.listen(serverPort,()=>console.log("Listening at PORT: ",serverPort));
