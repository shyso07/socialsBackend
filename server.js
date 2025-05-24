const express = require("express");
const cors = require("cors");
const allowedOrigin = process.env.FRONTEND_URL || "http://localhost:3000";
const path = require('path');
const http = require("http");
const {initSocket} = require("./config/socket");
const userRoutes = require("./routes/userRoutes");
const postRoutes = require("./routes/postRoutes");
const commentRoutes= require("./routes/commentRoutes");
const likeRoutes= require("./routes/likeRoutes");
const bookmarkRoutes= require("./routes/bookmarkRoutes");


const app = express();
const server = http.createServer(app);
initSocket(server);
app.use(cors(
    {
        // origin: "http://localhost:3000", 
        origin: allowedOrigin,
        credentials: true,  
        allowedHeaders: ["Content-Type", "Authorization"]            
      })
);
app.use("/assets", express.static(path.join(__dirname, "public/assets")));
app.use(express.json());
app.use("/api/users", userRoutes);
app.use("/api/posts", postRoutes); 
app.use("/api", commentRoutes);
app.use("/api", likeRoutes);
app.use("/api", bookmarkRoutes);

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

