const express = require("express");
const db = require("../config/db");
const authMiddleware = require("../middleware/authMiddleware");
const {
  registerUser,
  checkUsername,
  loginUser,
  getUserProfile,
  getUsersProfile,
  followUser,
  unfollowUser,
  isFollowing,
  searchUsers,
  getFollowers,
  getFollowing,
} = require("../controllers/userController");

const router = express.Router();

router.post("/register", registerUser);
router.get("/check-username", checkUsername);

router.post("/login", loginUser);

router.get("/profile", authMiddleware, getUserProfile);
router.get("/search", authMiddleware, searchUsers);

router.get("/:userId", authMiddleware, getUsersProfile);

router.post("/:userId/follow", authMiddleware, followUser);
router.post("/:userId/unfollow", authMiddleware, unfollowUser);
router.get("/:userId/is-following", authMiddleware, isFollowing);

router.get("/:userId/followers", authMiddleware, getFollowers);
router.get("/:userId/following", authMiddleware, getFollowing);

module.exports = router;
