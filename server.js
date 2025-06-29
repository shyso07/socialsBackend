const express = require("express");
const cors = require("cors");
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
// app.use(cors(
//     {
//         origin: "http://localhost:3000", 
//         credentials: true,  
//         allowedHeaders: ["Content-Type", "Authorization"]            
//       })
// );

const allowedOrigins = [
  "http://localhost:3000",
  "https://socials-frontend.vercel.app",
  "/^https:\/\/socials-frontend.*\.vercel\.app$/ "
];

app.use(cors({
  origin: function(origin, callback) {
    if (!origin) return callback(null, true);
    const allowed = allowedOrigins.some(o =>
      o instanceof RegExp ? o.test(origin) : o === origin
    );
    if (!allowed) {
      return callback(new Error('The CORS policy for this site does not allow access from the specified Origin.'), false);
    }
    return callback(null, true);
  },
  credentials: true, 
  allowedHeaders: ["Content-Type", "Authorization"]
}));


app.use("/assets", express.static(path.join(__dirname, "public/assets")));
app.use(express.json());
app.use("/api/users", userRoutes);
app.use("/api/posts", postRoutes); 
app.use("/api", commentRoutes);
app.use("/api", likeRoutes);
app.use("/api", bookmarkRoutes);

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

