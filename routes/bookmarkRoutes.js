const express = require("express");
const db = require("../config/db");
const authMiddleware = require("../middleware/authMiddleware");
const {savePost, getSavedPosts, getBookmarks} = require("../controllers/bookmarkController");
const router = express.Router();


router.post("/posts/:postId/bookmark", authMiddleware, savePost);
router.get("/posts/:postId/bookmarks", authMiddleware, getBookmarks);
router.get("/users/bookmarks", authMiddleware, getSavedPosts);


module.exports = router;