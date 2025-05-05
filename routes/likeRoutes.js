const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const { likePost, getLikes, likeComment, getCommentLikes } = require("../controllers/likeController");

const router = express.Router();

router.post("/posts/:postId/like", authMiddleware, likePost);
router.get("/posts/:postId/likes", authMiddleware, getLikes);
router.post("/posts/:postId/comments/:commentId/like", authMiddleware, likeComment);
router.get("/posts/:postId/comments/:commentId/likes", authMiddleware, getCommentLikes);

module.exports = router;