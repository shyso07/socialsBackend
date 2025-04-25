const Comment = require("../models/Comment");
const Post = require("../models/Post");
const User = require("../models/UserModel");
const Like = require("../models/Like");

const writeComment = async (req, res) => {
  try {
    const { text, gif } = req.body;
    const media = req.file ? `/assets/comments/${req.file.filename}` : null;

    if (!text && !media && !gif) {
      return res.status(400).json({ message: "Post content cannot be empty" });
    }

    const content = {
      text,
      media: media ? { type: "image", url: media } : null,
      gif: gif ? { type: "gif", url: gif } : null,
    };

    const newComment = await Comment.create({
      content,
      post_id: req.params.postId,
      user_id: req.user.id,
      createdAt: new Date(),
    });

    const post = await Post.findByPk(req.params.postId, {
      include: [
        {
          model: User,
          as: "user",
          attributes: ["id", "username", "profilePicture"],
        },
        // {
        //   model: Comment,
        //   as: "comments",
        //   include: [
        //     {
        //       model: User,
        //       as: "user",
        //       attributes: ["id", "username", "profilePicture"],
        //     },
        //   ],
        //   order: [["createdAt", "DESC"]],
        // },
        {
          model: Like,
          as: "likes",
          include: [
            { model: User, as: "user", attributes: ["id", "username"] },
          ],
        },
      ],
    });

    const comments = await Comment.findAll({
      where: { post_id: req.params.postId },
      include: [
        {
          model: User,
          as: "user",
          attributes: ["id", "username", "profilePicture"],
        },
      ],
      order: [["createdAt", "DESC"]],
    });

    const formattedPost = {
      ...post.toJSON(),
      content:
        typeof post.content === "string"
          ? JSON.parse(post.content)
          : post.content,
      commentsCount: comments.length,
      likesCount: post.likes.length,
      comments: comments.map((comment) => ({
        id: comment.id,
        content:
          typeof comment.content === "string"
            ? JSON.parse(comment.content)
            : comment.content,
        user_id: comment.user_id,
        user: comment.user,
        createdAt: comment.createdAt,
      })),
      likes: post.likes.map((like) => ({
        id: like.id,
        user_id: like.user_id,
        user: like.user,
        createdAt: like.createdAt,
      })),
    };


    return res.status(201).json({
      message: "Comment posted successfully",
      post: formattedPost,
    });
  } catch (error) {
    console.error("Comment creation error:", error);
    return res.status(500).json({ error: error.message });
  }
};

const getComments = async (req, res) => {
  try {
    const postId = parseInt(req.params.postId);
    if (!postId || isNaN(postId)) {
      return res.status(400).json({ message: "Invalid post ID" });
    }

    const post = await Post.findByPk(postId);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    const comments = await Comment.findAll({
      where: { post_id: postId },
      include: [
        {
          model: User,
          as: "user",
          attributes: ["id", "username", "profilePicture"],
        },
      ],
      order: [["createdAt", "DESC"]],
    });
    const formattedComments = comments.map((comment) => ({
      id: comment.id,
      content:
        typeof comment.content === "string"
          ? JSON.parse(comment.content)
          : comment.content,
      user_id: comment.user_id,
      user: comment.user,
      createdAt: comment.createdAt,
    }));
    return res.status(200).json({
      comments: formattedComments,
      commentsCount: formattedComments.length,
    });
  } catch (error) {
    console.error("Failed to fetch comments:", error);
    return res.status(500).json({ error: error.message });
  }
};

module.exports = { writeComment, getComments };
