const { Server } = require("socket.io");

let io;

// Initialize Socket.IO with the HTTP server
const initSocket = (server) => {
  io = new Server(server, {
    cors: {
      origin: "http://localhost:3000", // Adjust to your frontend URL
      methods: ["GET", "POST"],
    },
  });

  io.on("connection", (socket) => {
    console.log(`User connected: ${socket.id}`);

    // Join a room for a specific post when the client requests it
    socket.on("joinPost", (postId) => {
      socket.join(postId);
      console.log(`User ${socket.id} joined post room: ${postId}`);
    });

    socket.on("disconnect", () => {
      console.log(`User disconnected: ${socket.id}`);
    });
  });
};

// Broadcast a new comment to all clients in the post room
const broadcastComment = (postId, comment) => {
  io.to(postId).emit("newComment", comment);
};

// Broadcast a post like event to all clients in the post room
const broadcastPostLiked = (postId, user) => {
  io.to(postId).emit("postLiked", { postId, user });
};

// Broadcast a post unlike event to all clients in the post room
const broadcastPostUnliked = (postId, userId) => {
  io.to(postId).emit("postUnliked", { postId, userId });
};

module.exports = { initSocket, broadcastComment, broadcastPostLiked, broadcastPostUnliked };