const Post = require("../models/Post");
const User = require("../models/UserModel");
const Like = require("../models/Like");
const Comment = require("../models/Comment");
const {
  broadcastPostLiked,
  broadcastPostUnliked,
  broadcastCommentLiked,
  broadcastCommentUnliked,
} = require("../config/socket");


const likePost = async (req, res) => {
  const postId = req.params.postId;

  try {
    const user = await User.findByPk(req.user.id, {
      attributes: ["id", "username", "profilePicture"],
    });

    const post = await Post.findByPk(postId);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }
    const existingLike = await Like.findOne({
      where: { user_id: user.id, post_id: post.id, comment_id: null },
    });

    if (existingLike) {
      await existingLike.destroy();
      broadcastPostUnliked(postId, user.id);
      return res.status(200).json({ message: "Post unliked" });
    } else {
      await Like.create({
        user_id: user.id,
        post_id: post.id,
        comment_id: null,
      });
      broadcastPostLiked(postId, user);
      return res.status(200).json({ message: "Post liked" });
    }
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Server error", error: error.message });
  }
};

const getLikes = async (req, res) => {
  const postId = req.params.postId;

  try {
    const likes = await Like.findAll({
      where: { post_id: postId },
      include: {
        model: User,
        as: "user",
        attributes: ["id", "username", "profilePicture"],
      },
    });

    const users = likes.map((like) => like.user);

    return res.status(200).json(users);
  } catch (error) {
    console.error("Error fetching likes:", error);
    return res
      .status(500)
      .json({ message: "Server error", error: error.message });
  }
};

const likeComment = async (req, res) => {
  const commentId = req.params.commentId;

  try {
    const user = await User.findByPk(req.user.id, {
      attributes: ["id", "username", "profilePicture"],
    });

    const comment = await Comment.findByPk(commentId );
    if (!comment) {
      return res.status(404).json({ message: "Comment not found" });
    }
    const existingLike = await Like.findOne({
      where: { user_id: user.id, post_id: null, comment_id: comment.id },
    });

    if (existingLike) {
      await existingLike.destroy();
      broadcastCommentUnliked(commentId, user.id);
      return res.status(200).json({ message: "Comment unliked" });
    } else {
      await Like.create({
        user_id: user.id,
        post_id: null,
        comment_id: comment.id,
      });
      broadcastCommentLiked(commentId, user);
      return res.status(200).json({ message: "Comment liked" });
    }
  } catch (error) {
    console.error("Error in likeComment:", error);
    return res
      .status(500)
      .json({ message: "Server error", error: error.message });
  }
};

const getCommentLikes = async (req, res) => {
  const commentId = req.params.commentId;
  const postId = req.params.postId;

  try {
    const post = await Post.findByPk(postId);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    const comment = await Comment.findOne({
      where: { id: commentId, post_id: postId },
    });
    if (!comment) {
      return res.status(404).json({ message: "Comment not found" });
    }

    const likes = await Like.findAll({
      where: { comment_id: commentId },
      include: {
        model: User,
        as: "user",
        attributes: ["id", "username", "profilePicture"],
      },
    });

    const users = likes.map((like) => like.user);

    return res.status(200).json(users);
  } catch (error) {
    console.error("Error fetching likes:", error);
    return res
      .status(500)
      .json({ message: "Server error", error: error.message });
  }
};

module.exports = { getLikes, likePost, likeComment, getCommentLikes };
