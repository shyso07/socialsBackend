const express = require("express");
const db = require("../config/db");
const authMiddleware = require("../middleware/authMiddleware");
const {
  writeComment,
  getComments,
} = require("../controllers/commentController");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const router = express.Router();

const uploadDir = path.join(__dirname, "..", "public", "assets", "comments");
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



router.post("/posts/:postId/comment", authMiddleware,upload.single("media"), writeComment);
router.get("/posts/:postId/comments", authMiddleware, getComments);

module.exports = router;
