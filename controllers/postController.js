const { Op } = require("sequelize");
const { User, Post, Comment, Like } = require("../models/Relations");

const writePost = async (req, res) => {
  try {
    const { text, gif } = req.body;
    const media = req.file ? `/assets/posts/${req.file.filename}` : null;

    if (!text && !media && !gif) {
      return res.status(400).json({ message: "Post content cannot be empty" });
    }

    const content = {
      text,
      media: media ? { type: "image", url: media } : null,
      gif: gif ? { type: "gif", url: gif } : null,
    };

    const newPost = await Post.create({
      content,
      user_id: req.user.id,
      createdAt: new Date(),
    });

    return res.status(201).json({
      message: "Content posted successfully",
      post: {
        id: newPost.id,
        content: newPost.content,
        user_id: newPost.user_id,
        createdAt: newPost.createdAt,
      },
    });
  } catch (error) {
    console.error("Post creation error:", error);
    return res.status(500).json({ error: error.message });
  }
};

const getPosts = async (req, res) => {
  try {
    const user_id = req.user.id;
    const posts = await Post.findAll({
      where: {
        user_id: { [Op.ne]: user_id },
      },
      include: [
        {
          model: User,
          as: "user",
          attributes: ["id", "username", "profilePicture"],
          required: true,
        },
        {
          model: Comment,
          as: "comments",
          attributes: [],
          required: false,
        },
        {
          model: Like,
          as: "likes",
          attributes: [],
          required: false,
        },
      ],
      group: ["Post.id", "user.id"],
      order: [["createdAt", "DESC"]],
    });
    const formattedPosts = posts.map((post) => ({
      ...post.toJSON(),
      content:
        typeof post.content === "string"
          ? JSON.parse(post.content)
          : post.content,
    }));
    res.status(200).json({ posts: formattedPosts });
  } catch (err) {
    console.error("Error fetching feed posts:", err);
    res.status(500).json({ err: "Internal Server Error" });
  }
};

const getMyPosts = async (req, res) => {
  try {
    const user_id = req.user.id;
    const posts = await Post.findAll({
      where: { user_id },
      include: [
        {
          model: User,
          as: "user",
          attributes: ["id", "username", "profilePicture"],
        },
        {
          model: Comment,
          as: "comments",
          attributes: [],
          required: false,
        },
        {
          model: Like,
          as: "likes",
          attributes: [],
          required: false,
        },
      ],
      group: ["Post.id", "user.id", "Post.content", "Post.user_id", "Post.createdAt"],
      order: [["createdAt", "DESC"]],
    });
    const formattedPosts = posts.map((post) => ({
      ...post.toJSON(),
      content:
        typeof post.content === "string"
          ? JSON.parse(post.content)
          : post.content,
    }));
    res.status(200).json({ posts: formattedPosts });
  } catch (err) {
    console.error("Error fetching user's posts:", err);
    res.status(500).json({ err: "Internal Server Error" });
  }
};

const getUserPosts = async (req,res) => {
  try {
    const posts = await Post.findAll({
      where: { userId: req.params.user_id },
      include: [
        {
          model: User,
          attributes: ["id", "username", "profilePicture"],
        },
      ],
      order: [["createdAt", "DESC"]],
    });
    res.json({ posts });
  } catch (error) {
    console.error("Error fetching user posts:", error);
    res.status(500).json({ error: "Failed to fetch posts" });
  }
}

module.exports = { writePost, getPosts, getMyPosts, getUserPosts };
