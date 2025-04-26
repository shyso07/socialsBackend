const express = require("express");
const db = require("../config/db");
const authMiddleware = require("../middleware/authMiddleware");
const {
  writePost,
  getMyPosts,
  getPosts,
  getUserPosts,
} = require("../controllers/postController");
const {likePost, getLikes}= require("../controllers/likeController");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const router = express.Router();

const uploadDir = path.join(__dirname, "..", "public", "assets", "posts");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});
const upload = multer({ storage: storage });

router.post("/", authMiddleware, upload.single("media"), writePost);
router.get("/feed", authMiddleware, getPosts);
router.get("/my-posts", authMiddleware, getMyPosts);
router.get("/user/:userId",authMiddleware,getUserPosts);
router.post("/:postId/like", authMiddleware, likePost);
router.get("/:postId/likes", authMiddleware,getLikes);

module.exports = router;
