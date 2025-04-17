const express = require("express");
const db = require("../config/db");
const authMiddleware = require("../middleware/authMiddleware");
const { registerUser, loginUser, getUserProfile, getUsersProfile } = require("../controllers/userController");


const router = express.Router();

router.post("/register",registerUser)
  
router.post("/login", loginUser)
  

router.get("/", authMiddleware, getUserProfile)
router.get("/search",authMiddleware,getUsersProfile)

router.get("/:userId", authMiddleware, getUsersProfile)


module.exports = router;
