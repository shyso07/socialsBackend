const express = require("express");
const cors = require("cors");
const path = require('path');
const userRoutes = require("./routes/userRoutes");
const postRoutes = require("./routes/postRoutes");
const commentRoutes= require("./routes/commentRoutes")

const app = express();
app.use(cors(
    {
        origin: "http://localhost:3000", 
        credentials: true,  
        allowedHeaders: ["Content-Type", "Authorization"]            
      })
);
app.use("/assets", express.static(path.join(__dirname, "public/assets")));
app.use(express.json());
app.use("/api/users", userRoutes);
app.use("/api/posts", postRoutes); 
app.use("/api", commentRoutes);

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

