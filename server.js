const express = require("express");
const cors = require("cors");
const path = require('path');
const sequelize = require("./config/db");
const userRoutes = require("./routes/userRoutes");
const postRoutes = require("./routes/postRoutes");
const {User, Post, Comment, Like} = require("./models/Relations")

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




// sequelize.sync({ force: false }) // Set to `true` if you want to recreate tables
//     .then(() => console.log("Database synced"))
//     .catch((err) => console.error("Error syncing database:", err));
const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

