// const express = require("express");
// const cors = require("cors");
// const path = require('path');
// const http = require("http");
// const {initSocket} = require("./config/socket");
// const userRoutes = require("./routes/userRoutes");
// const postRoutes = require("./routes/postRoutes");
// const commentRoutes= require("./routes/commentRoutes");
// const likeRoutes= require("./routes/likeRoutes");
// const bookmarkRoutes= require("./routes/bookmarkRoutes");

// const app = express();
// const server = http.createServer(app);
// initSocket(server);
// app.use(cors(
//     {
//         origin: "http://localhost:3000", 
//         credentials: true,  
//         allowedHeaders: ["Content-Type", "Authorization"]            
//       })
// );
// app.use("/assets", express.static(path.join(__dirname, "public/assets")));
// app.use(express.json());
// app.use("/api/users", userRoutes);
// app.use("/api/posts", postRoutes); 
// app.use("/api/comments", commentRoutes);
// app.use("/api/likes", likeRoutes);
// app.use("/api/bookmarks", bookmarkRoutes);

// app.get('/api/ping', (req, res) => res.json({ message: 'Ping' }));

// const PORT = process.env.PORT || 5001;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

console.log('Starting server.js...');
try {
  const express = require("express");
  const cors = require("cors");
  const path = require('path');
  const http = require("http");
  console.log('Requiring socket.io configuration...');
  const { initSocket } = require("./config/socket");
  console.log('Requiring db.js...');
  const sequelize = require("./db");
  console.log('Requiring route files...');
  const userRoutes = require("./routes/userRoutes");
  const postRoutes = require("./routes/postRoutes");
  const commentRoutes = require("./routes/commentRoutes");
  const likeRoutes = require("./routes/likeRoutes");
  const bookmarkRoutes = require("./routes/bookmarkRoutes");

  console.log('Initializing Express app...');
  const app = express();
  const server = http.createServer(app);
  console.log('Initializing Socket.io...');
  initSocket(server);

  console.log('Configuring middleware...');
  app.use(cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:3000",
    credentials: true,
    allowedHeaders: ["Content-Type", "Authorization"]
  }));
  app.use("/assets", express.static(path.join(__dirname, "public/assets")));
  app.use(express.json());

  console.log('Setting up routes...');
  app.use("/api/users", userRoutes);
  app.use("/api/posts", postRoutes);
  app.use("/api/comments", commentRoutes);
  app.use("/api/likes", likeRoutes);
  app.use("/api/bookmarks", bookmarkRoutes);

  app.get('/api/ping', (req, res) => {
    console.log('Ping endpoint hit');
    res.json({ message: 'Ping' });
  });

  app.use((err, req, res, next) => {
    console.error('Express error:', err.stack);
    res.status(500).json({ error: 'Internal Server Error' });
  });

  const PORT = process.env.PORT || 5001;
  console.log(`Attempting to start server on port ${PORT}...`);
  server.listen(PORT, async () => {
    console.log(`Server running on port ${PORT}`);
    try {
      await sequelize.authenticate();
      console.log('Database connection verified on server start');
    } catch (dbErr) {
      console.error('Database connection failed on server start:', dbErr);
    }
  });
} catch (err) {
  console.error('Server startup error:', err);
  process.exit(1);
}