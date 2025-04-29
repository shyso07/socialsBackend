const Comment = require("../models/Comment");
const Post = require("../models/Post");
const User = require("../models/UserModel");
const Like = require("../models/Like");
const { broadcastComment } = require("../config/socket");

const writeComment = async (req, res) => {
  try {
    const postId = req.params.postId;
    console.log("Received post ID:", postId); 
    if (!postId || isNaN(postId)) {
      return res.status(400).json({ message: "Invalid or missing post ID" });
    }

    console.log('Post ID:', req.params.postId);
    const { text, gif, parentCommentId } = req.body;
    const media = req.file ? `/assets/comments/${req.file.filename}` : null;

    if (!text && !media && !gif) {
      return res.status(400).json({ message: "Post content cannot be empty" });
    }

    if (parentCommentId) {
      const parentId = parseInt(parentCommentId, 10); // Convert to number
      console.log("Parsed parentCommentId:", parentId);
      if (isNaN(parentId)) {
        return res.status(400).json({ message: "Invalid parent comment ID" });
      }
      const parentComment = await Comment.findByPk(parentCommentId);
      if (!parentComment) {
        return res.status(400).json({ message: "Parent comment not found" });
      }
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
      parentCommentId: parentCommentId ? parseInt(parentCommentId, 10) : null,
      createdAt: new Date(),
    });

    const user = await User.findByPk(req.user.id, {
      attributes: ["id", "username", "profilePicture"],
    });

    const post = await Post.findByPk(req.params.postId, {
      include: [
        {
          model: User,
          as: "user",
          attributes: ["id", "username", "profilePicture"],
        },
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

    const formattedComment = {
      id: newComment.id,
      content,
      user_id: newComment.user_id,
      user,
      createdAt: newComment.createdAt,
      parentCommentId: newComment.parentCommentId,
      post_id: parseInt(postId, 10),
      replies: [],
    };

    // Broadcast the new comment to all clients in the post room
    broadcastComment(req.params.postId, formattedComment);
    //newly added
    const formattedComments = comments.map((comment) => ({
      id: comment.id,
      content:
        typeof comment.content === "string"
          ? JSON.parse(comment.content)
          : comment.content,
      user_id: comment.user_id,
      user: comment.user,
      createdAt: comment.createdAt,
      parentCommentId: comment.parentCommentId,
      post_id: comment.post_id,
      replies: [],
    }));

    const commentMap = {};
    formattedComments.forEach((comment) => {
      commentMap[comment.id] = comment;
    });

    const commentTree = [];
    formattedComments.forEach((comment) => {
      if (comment.parentCommentId) {
        const parent = commentMap[comment.parentCommentId];
        if (parent) {
          parent.replies.push(comment);
        } else {
          commentTree.push(comment);
        }
      } else {
        commentTree.push(comment);
      }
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
        parentCommentId: comment.parentCommentId,
        post_id: comment.post_id,
        replies: [],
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
      comment: formattedComment,
    });
  } catch (error) {
    console.error("Comment creation error:", error);
    return res.status(500).json({ error: error.message });
  }
};

const getComments = async (req, res) => {
  try {
    const postId = parseInt(req.params.postId,10);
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
    console.log("Fetched comments count for post", postId, ":", comments.length);
    const formattedComments = comments.map((comment) => ({
      id: comment.id,
      content:
        typeof comment.content === "string"
          ? JSON.parse(comment.content)
          : comment.content,
      user_id: comment.user_id,
      user: comment.user,
      createdAt: comment.createdAt,
      parentCommentId: comment.parentCommentId,
      post_id: comment.post_id,
      replies: [],
    }));

    const commentMap = {};
    formattedComments.forEach((comment) => {
      commentMap[comment.id] = comment;
    });

    const commentTree = [];
    formattedComments.forEach((comment) => {
      if (comment.parentCommentId) {
        const parent = commentMap[comment.parentCommentId];
        if (parent) {
          parent.replies.push(comment); // Add reply to parent
        } else {
          commentTree.push(comment); // If parent not found, treat as top-level
        }
      } else {
        commentTree.push(comment); // It's a top-level comment
      }
    });

    return res.status(200).json({
      comments: commentTree,
      commentsCount: formattedComments.length,
    });
  } catch (error) {
    console.error("Failed to fetch comments:", error);
    return res.status(500).json({ error: error.message });
  }
};

module.exports = { writeComment, getComments };
