const { Sequelize } = require("sequelize");
const Post = require("../models/Post");
const User = require("../models/UserModel");
const Like = require("../models/Like");
const Bookmark = require("../models/Bookmark");
const { broadcastPostBookmarked, broadcastPostUnbookmarked } = require("../config/socket");

const savePost = async (req, res) => {
  try {
    const { postId } = req.params;
    const userId = req.user.id;

    const user = await User.findByPk(userId, {
        attributes: ["id", "username", "profilePicture"],
      });
    const post = await Post.findByPk(postId);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    const existingBookmark = await Bookmark.findOne({
      where: { user_id: userId, post_id: postId },
    });

    if (existingBookmark) {
        await existingBookmark.destroy();
        broadcastPostUnbookmarked(postId, userId);
        return res.status(200).json({ message: "Post unbookmarked" });
      } else {
        await Bookmark.create({ user_id: userId, post_id: postId });
        broadcastPostBookmarked(postId, user);
        return res.status(200).json({ message: "Post bookmarked" });
      }
    } catch (error) {
      console.error("Error saving post:", error);
      return res.status(500).json({ message: "Server error", error: error.message });
    }
  };

  const getBookmarks = async (req, res) => {
    const postId = req.params.postId;
  
    try {
      const bookmarks = await Bookmark.findAll({
        where: { post_id: postId },
        include: {
          model: User,
          as: "user",
          attributes: ["id", "username", "profilePicture"],
        },
      });
  
      const users = bookmarks.map((bookmark) => bookmark.user);
  
      return res.status(200).json(users);
    } catch (error) {
      console.error("Error fetching bookmarks:", error);
      return res.status(500).json({ message: "Server error", error: error.message });
    }
  };
  const getSavedPosts = async (req, res) => {
    try {
      const userId = req.user.id;
  
      const savedPosts = await Post.findAll({
        include: [
          {
            model: Bookmark,
            as: "bookmarks",
            where: { user_id: userId },
            attributes: [],
            required: true,
          },
          {
            model: User,
            as: "user",
            attributes: ["id", "username", "profilePicture"],
            required: true,
          },
          { model: Comment, as: "comments", attributes: [], required: false },
          { model: Like, as: "likes", attributes: [], required: false },
          {
            model: Bookmark,
            as: "allBookmarks",
            attributes: [],
            required: false,
          },
        ],
        attributes: {
          include: [
            [
              Sequelize.fn("COUNT", Sequelize.fn("DISTINCT", Sequelize.col("comments.id"))),
              "commentsCount",
            ],
            [
              Sequelize.fn("COUNT", Sequelize.fn("DISTINCT", Sequelize.col("likes.id"))),
              "likesCount",
            ],
            [
              Sequelize.fn(
                "COUNT",
                Sequelize.fn("DISTINCT", Sequelize.col("allBookmarks.id"))
              ),
              "bookmarksCount",
            ],
            [
              Sequelize.literal(`EXISTS (
                SELECT 1 FROM Bookmarks
                WHERE Bookmarks.post_id = Post.id
                AND Bookmarks.user_id = ${userId}
              )`),
              "isBookmarked",
            ],
          ],
        },
        group: ["Post.id", "user.id"],
        order: [["createdAt", "DESC"]],
      });
  
      const formattedPosts = savedPosts.map((post) => {
        const postJSON = post.toJSON();
        return {
          id: postJSON.id,
          user: postJSON.user,
          content:
            typeof postJSON.content === "string"
              ? JSON.parse(postJSON.content)
              : postJSON.content,
          createdAt: postJSON.createdAt,
          stats: {
            comments: parseInt(postJSON.commentsCount) || 0,
            likes: parseInt(postJSON.likesCount) || 0,
            bookmarks: parseInt(postJSON.bookmarksCount) || 0,
          },
          isBookmarked: !!postJSON.isBookmarked,
        };
      });
  
      return res.status(200).json({ posts: formattedPosts });
    } catch (error) {
      console.error("Error fetching saved posts:", error);
      return res.status(500).json({ message: "Server error", error: error.message });
    }
  };
  
  module.exports = {
    savePost,
    getBookmarks,
    getSavedPosts,
  };

