let io = null; // Scoped socket instance

function initSocket(server) {
  io = require("socket.io")(server, { // ✅ FIXED HERE
    cors: {
      origin: "*", // ✅ must match your frontend!
      methods: ["GET", "POST"],
      credentials: true
    }
  });

  io.on("connection", (socket) => {
    const userId = socket.handshake.query.userId;

    if (userId) {
      socket.join(userId); // Join room by user ID
      console.log(`✅ Socket connected: ${userId} (${socket.id})`);

      socket.on("disconnect", () => {
        console.log(`❌ Socket disconnected: ${userId}`);
      });
    } else {
      console.warn("⚠️ Socket connection attempt WITHOUT userId");
    }
  });

  console.log("🟢 Socket.IO initialized");
}

function getSocket() {
  if (!io) {
    throw new Error("Socket.io not initialized yet!");
  }
  return io;
}

function emitToUser(userId, eventName, payload) {
  if (!io) {
    console.error("❌ emitToUser called before initSocket");
    return;
  }

  console.log(`📤 Emitting '${eventName}' to user ${userId}`);
  
  io.to(userId).emit(eventName, payload);
}

module.exports = {
  initSocket,
  getSocket,
  emitToUser
};
