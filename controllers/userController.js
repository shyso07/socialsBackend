const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/UserModel");
const { Op } = require("sequelize");
const Follow = require("../models/Follow");

const registerUser = async (req, res) => {
  try {
    const { name, last_name, dob, username, email, password } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Name is required" });
    }

    if (!last_name) {
      return res.status(400).json({ message: "Last Name is required" });
    }

    if (!username || username.length < 4) {
      return res.status(400).json({ message: "Username must be at least 4 characters long" });
    }
    const existingUsername = await User.findOne({ where: { username } });
    if (existingUsername) {
      return res.status(400).json({ message: "Username is already taken" });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: "Invalid email format" });
    }
    const existingEmail = await User.findOne({ where: { email } });
    if (existingEmail) {
      return res.status(400).json({ message: "An account with this email already exists" });
    }

    const passwordRegex = /^(?=.*[A-Z])(?=.*\d).{8,}$/;
    if (!passwordRegex.test(password)) {
      return res.status(400).json({
        message: "Password must be at least 8 characters long, include one uppercase letter, and one number",
      });
    }

    if (!dob) {
      return res.status(400).json({ message: "Date of Birth is required" });
    }
    const dateRegex = /^\d{4}\/\d{2}\/\d{2}$/;
    if (!dateRegex.test(dob)) {
      return res.status(400).json({ message: "Date must be in YYYY/MM/DD format" });
    }
    const birthDate = new Date(dob);
    if (isNaN(birthDate.getTime())) {
      return res.status(400).json({ message: "Invalid date" });
    }

    let today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    let month = today.getMonth() - birthDate.getMonth();
    if (month < 0 || (month === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    if (age < 16) {
      return res.status(400).json({ message: "You must be at least 16 years old to register" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const defaultProfilePicture = "assets/profile/default-profile-picture.jpg";

    const newUser = await User.create({
      name,
      last_name,
      dob,
      username,
      email,
      password: hashedPassword,
      profilePicture: defaultProfilePicture,
    });

    res
      .status(201)
      .json({ message: "User registered successfully", user: newUser });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

const checkUsername = async (req, res) => {
  try {
    const { username } = req.query;
    if (!username || username.length < 4) {
      return res.status(400).json({ message: "Username must be at least 4 characters long" });
    }

    const existingUser = await User.findOne({ where: { username } });
    if (existingUser) {
      // Suggest similar usernames
      const suggestions = [];
      for (let i = 1; i <= 4; i++) {
        const suggestion = `${username}${Math.floor(Math.random() * 1000)}`;
        const isTaken = await User.findOne({ where: { username: suggestion } });
        if (!isTaken) {
          suggestions.push(suggestion);
        }
      }
      return res.status(400).json({
        message: "Username is already taken",
        suggestions: suggestions.length > 0 ? suggestions : [`${username}_user`, `${username}_123`],
      });
    }

    res.status(200).json({ message: "Username is available" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

const loginUser = async (req, res) => {
  try {
    const { username, password } = req.body;
    console.log(req.body);

    if (!username) {
      return res.status(400).json({ message: "Username is required" });
    }
    if (!password) {
      return res.status(400).json({ message: "Password is required" });
    }

    const user = await User.findOne({ where: { username } });

    if (!user) {
      return res.status(400).json({ message: "This username doesn't exist" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "This password doesn't match"});
    }
    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    res.json({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        username: user.username,
        profilePic: user.profilePicture,
      },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
const getUserProfile = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    const followersCount = await Follow.count({
      where: { followingId: user.id },
    });
    const followingCount = await Follow.count({
      where: { followerId: user.id },
    });
    res.json({
      ...user.toJSON(),
      followersCount,
      followingCount,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getUsersProfile = async (req, res) => {
  try {
    const userId = req.params.userId;
    const user = await User.findByPk(userId, {
      attributes: ["id", "username", "profilePicture"],
    });
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    const followersCount = await Follow.count({
      where: { followingId: userId },
    });
    const followingCount = await Follow.count({
      where: { followerId: userId },
    });

    res.json({
      ...user.toJSON(),
      followersCount,
      followingCount,
    });
  } catch (error) {
    console.error("Error fetching user:", error);
    res.status(500).json({ error: "Failed to fetch user" });
  }
};
const searchUsers = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) {
      return res.status(400).json({ error: "Query parameter is required" });
    }

    const users = await User.findAll({
      where: {
        username: {
          [Op.like]: `%${query}%`, 
        },
      },
      attributes: ["id", "username", "profilePicture"],
    });

    res.json(users);
  } catch (error) {
    console.error("Error searching users:", error);
    res.status(500).json({ error: "Failed to search users" });
  }
};

const followUser = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.userId);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    await Follow.create({
      followerId: req.user.id,
      followingId: req.params.userId,
    });
    res.status(200).json({ message: "Followed successfully" });
  } catch (error) {
    console.error("Error following user:", error);
    res.status(500).json({ error: "Failed to follow user" });
  }
};

const unfollowUser = async (req, res) => {
  try {
    const follow = await Follow.findOne({
      where: {
        followerId: req.user.id,
        followingId: req.params.userId,
      },
    });
    if (!follow) {
      return res.status(404).json({ error: "Not following this user" });
    }
    await follow.destroy();
    res.status(200).json({ message: "Unfollowed successfully" });
  } catch (error) {
    console.error("Error unfollowing user:", error);
    res.status(500).json({ error: "Failed to unfollow user" });
  }
};

const isFollowing = async (req, res) => {
  try {
    const follow = await Follow.findOne({
      where: {
        followerId: req.user.id,
        followingId: req.params.userId,
      },
    });
    res.json({ isFollowing: !!follow });
  } catch (error) {
    console.error("Error checking follow status:", error);
    res.status(500).json({ error: "Failed to check follow status" });
  }
};

const getFollowers = async (req, res) => {
  try {
    const userId = req.params.userId;
    const followers = await Follow.findAll({
      where: { followingId: userId },
      include: [
        {
          model: User,
          as: "Follower",
          attributes: ["id", "username", "profilePicture"]
        }
      ],
    });

    const followerList = followers.map((follow) => follow.Follower);
    res.json(followerList);
  } catch (error) {
    console.error("Error fetching followers:", error);
    res.status(500).json({ error: "Failed to fetch followers" });
  }
};


const getFollowing = async (req, res) => {
  try {
    const userId = req.params.userId;
    const following = await Follow.findAll({
      where: { followerId: userId },
      include: [
        {
          model: User,
          as: "Following",
          attributes: ["id", "username", "profilePicture"]
        }
      ],
    });

    const followingList = following.map((follow) => follow.Following);
    res.json(followingList);
  } catch (error) {
    console.error("Error fetching following:", error);
    res.status(500).json({ error: "Failed to fetch following" });
  }
};


module.exports = {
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
};
