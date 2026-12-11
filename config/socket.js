const { Server } = require("socket.io");

let io;

// Initialize Socket.IO with the HTTP server
const initSocket = (server) => {
  io = new Server(server, {
  cors: {
    origin: [
      "http://localhost:3000",
      "https://socials-frontend.vercel.app",
    ],
    methods: ["GET", "POST"],
    credentials: true,
  },
});

  io.on("connection", (socket) => {
    console.log(`User connected: ${socket.id}`);

    // Join a room for a specific post when the client requests it
    socket.on("joinPost", (postId) => {
      socket.join(postId);
      console.log(`User ${socket.id} joined post room: ${postId}`);
    });

    socket.on("joinCommentRoom", (commentRoom) => {
      socket.join(commentRoom);
      console.log(`User ${socket.id} joined comment room: ${commentRoom}`);
    });

    socket.on("disconnect", () => {
      console.log(`User disconnected: ${socket.id}`);
    });
  });
};
const broadcastComment = (postId, comment) => {
  if (!io) {
    console.error("Socket.io not initialized");
    return;
  }
  io.to(postId).emit("newComment", comment);
};

const broadcastCommentUpdate = (postId, comment) => {
  if (!io) {
    console.error("Socket.io not initialized");
    return;
  }
  io.to(postId).emit("commentUpdated", comment);
  console.log(`Broadcasting commentUpdated to post room: ${postId}`);
};

const broadcastCommentDeletion = (postId, commentId) => {
  if (!io) {
    console.error("Socket.io not initialized");
    return;
  }
  io.to(postId).emit("commentDeleted", { commentId });
  console.log(`Broadcasting commentDeleted to post room: ${postId}`);
};

const broadcastPostLiked = (postId, user) => {
  if (!io) {
    console.error("Socket.io not initialized");
    return;
  }
  io.to(postId).emit("postLiked", { postId, user });
};

const broadcastPostUnliked = (postId, userId) => {
  if (!io) {
    console.error("Socket.io not initialized");
    return;
  }
  io.to(postId).emit("postUnliked", { postId, userId });
};

const broadcastCommentLiked = (commentId, user) => {
  if (!io) {
    console.error("Socket.io not initialized");
    return;
  }
  const commentRoom = `comment_${commentId}`;
  io.to(commentRoom).emit("commentLiked", { commentId, user });
  console.log(`Broadcasting commentLiked to room: ${commentRoom}`);
};

const broadcastCommentUnliked = (commentId, userId) => {
  if (!io) {
    console.error("Socket.io not initialized");
    return;
  }
  const commentRoom = `comment_${commentId}`;
  io.to(commentRoom).emit("commentUnliked", { commentId, userId });
  console.log(`Broadcasting commentUnliked to room: ${commentRoom}`);
};
const broadcastPostBookmarked = (postId, user) => {
  if (!io) {
    console.error("Socket.io not initialized");
    return;
  }
  io.to(postId).emit("postBookmarked", { postId, user });
};

const broadcastPostUnbookmarked = (postId, userId) => {
  if (!io) {
    console.error("Socket.io not initialized");
    return;
  }
  io.to(postId).emit("postUnbookmarked", { postId, userId });
};

module.exports = {
  initSocket,
  broadcastComment,
  broadcastCommentUpdate,
  broadcastCommentDeletion,
  broadcastPostLiked,
  broadcastPostUnliked,
  broadcastCommentLiked,
  broadcastCommentUnliked,
  broadcastPostBookmarked,
  broadcastPostUnbookmarked,
};
