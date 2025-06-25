const { Op, Sequelize } = require("sequelize");
const { User, Post, Comment, Like, Bookmark } = require("../models/Relations");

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
    const user = await User.findByPk(req.user.id, {
      attributes: ["id", "username", "profilePicture"],
    });

    return res.status(201).json({
      message: "Content posted successfully",
      post: {
        id: newPost.id,
        content: newPost.content,
        user_id: newPost.user_id,
        createdAt: newPost.createdAt,
        user,
        stats: {
          comments: 0,
          likes: 0,
          bookmarks: 0,
        },
        isBookmarked: false,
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
      where: { user_id: { [Op.ne]: user_id } },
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
          order: ["createdAt", "DESC"],
        },
        { model: Like, as: "likes", attributes: [], required: false },
        { model: Bookmark, as: "bookmarks", attributes: [], required: false },
      ],
      attributes: {
        include: [
          [
            Sequelize.fn(
              "COUNT",
              Sequelize.fn("DISTINCT", Sequelize.col("comments.id"))
            ),
            "commentsCount",
          ],
          [
            Sequelize.fn(
              "COUNT",
              Sequelize.fn("DISTINCT", Sequelize.col("likes.id"))
            ),
            "likesCount",
          ],
          [
            Sequelize.fn(
              "COUNT",
              Sequelize.fn("DISTINCT", Sequelize.col("bookmarks.id"))
            ),
            "bookmarksCount",
          ],
          [
            Sequelize.literal(`EXISTS (
              SELECT 1 FROM Bookmarks
              WHERE Bookmarks.post_id = \`Post\`.\`id\`
              AND Bookmarks.user_id = ${user_id}
            )`),
            "isBookmarked",
          ],
        ],
        // include: [
        //   [
        //     Sequelize.fn("COUNT", Sequelize.col("comments.id")),
        //     "commentsCount",
        //   ],
        //   [Sequelize.fn("COUNT", Sequelize.col("likes.id")), "likesCount"],
        //   [
        //     Sequelize.fn(
        //       "COUNT",
        //       Sequelize.fn("DISTINCT", Sequelize.col("bookmarks.id"))
        //     ),
        //     "bookmarksCount",
        //   ],
        //   [
        //     Sequelize.literal(`EXISTS (
        //       SELECT 1 FROM Bookmarks
        //       WHERE Bookmarks.post_id = Post.id
        //       AND Bookmarks.user_id = ${user_id}
        //     )`),
        //     "isBookmarked",
        //   ],
        // ],
      },
      group: ["Post.id", "user.id",],
      order: [["createdAt", "DESC"]],
    });

    const formattedPosts = posts.map((post) => {
      const postJSON = post.toJSON();
      return {
        ...postJSON,
        content:
          typeof postJSON.content === "string"
            ? JSON.parse(postJSON.content)
            : postJSON.content,
        stats: {
          comments: parseInt(postJSON.commentsCount) || 0,
          likes: parseInt(postJSON.likesCount) || 0,
          bookmarks: parseInt(postJSON.bookmarksCount) || 0,
        },
        isBookmarked: !!postJSON.isBookmarked,
      };
    });

    res.status(200).json({ posts: formattedPosts });
  } catch (err) {
    console.error("Error fetching feed posts:", err);
    res.status(500).json({ error: "Internal Server Error" });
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
          order: ["createdAt", "DESC"],
        },
        {
          model: Like,
          as: "likes",
          attributes: [],
          required: false,
        },
        {
          model: Bookmark,
          as: "bookmarks",
          attributes: [],
          required: false,
        },
      ],
      attributes: {
        include: [
          [
            Sequelize.fn(
              "COUNT",
              Sequelize.fn("DISTINCT", Sequelize.col("comments.id"))
            ),
            "commentsCount",
          ],
          [
            Sequelize.fn(
              "COUNT",
              Sequelize.fn("DISTINCT", Sequelize.col("likes.id"))
            ),
            "likesCount",
          ],
          [
            Sequelize.fn(
              "COUNT",
              Sequelize.fn("DISTINCT", Sequelize.col("bookmarks.id"))
            ),
            "bookmarksCount",
          ],
          [
            Sequelize.literal(`EXISTS (
              SELECT 1 FROM Bookmarks
              WHERE Bookmarks.post_id = \`Post\`.\`id\`
              AND Bookmarks.user_id = ${user_id}
            )`),
            "isBookmarked",
          ],
        ],
        // include: [
        //   [
        //     Sequelize.fn("COUNT", Sequelize.col("comments.id")),
        //     "commentsCount",
        //   ],
        //   [Sequelize.fn("COUNT", Sequelize.col("likes.id")), "likesCount"],
        //   [
        //     Sequelize.fn(
        //       "COUNT",
        //       Sequelize.fn("DISTINCT", Sequelize.col("bookmarks.id"))
        //     ),
        //     "bookmarksCount",
        //   ],
        //   [
        //     Sequelize.literal(`EXISTS (
        //       SELECT 1 FROM Bookmarks
        //       WHERE Bookmarks.post_id = Post.id
        //       AND Bookmarks.user_id = ${user_id}
        //     )`),
        //     "isBookmarked",
        //   ],
        // ],
      },
      group: [
        "Post.id",
        "user.id",
      ],
      order: [["createdAt", "DESC"]],
    });
    const formattedPosts = posts.map((post) => {
      const postJSON = post.toJSON();
      return {
        ...postJSON,
        content:
          typeof postJSON.content === "string"
            ? JSON.parse(postJSON.content)
            : postJSON.content,
        stats: {
          comments: parseInt(postJSON.commentsCount) || 0,
          likes: parseInt(postJSON.likesCount) || 0,
          bookmarks: parseInt(postJSON.bookmarksCount) || 0,
        },
        isBookmarked: !!postJSON.isBookmarked,
      };
    });
    res.status(200).json({ posts: formattedPosts });
  } catch (err) {
    console.error("Error fetching user's posts:", err);
    res.status(500).json({ err: "Internal Server Error" });
  }
};

const getUserPosts = async (req, res) => {
  try {
    const user_id = req.user.id;
    const posts = await Post.findAll({
      where: { user_id: req.params.userId },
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
          order: ["createdAt", "DESC"],
        },
        { model: Like, as: "likes", attributes: [], required: false },
        { model: Bookmark, as: "bookmarks", attributes: [], required: false },
      ],
      attributes: {
        include: [
          [
            Sequelize.fn(
              "COUNT",
              Sequelize.fn("DISTINCT", Sequelize.col("comments.id"))
            ),
            "commentsCount",
          ],
          [
            Sequelize.fn(
              "COUNT",
              Sequelize.fn("DISTINCT", Sequelize.col("likes.id"))
            ),
            "likesCount",
          ],
          [
            Sequelize.fn(
              "COUNT",
              Sequelize.fn("DISTINCT", Sequelize.col("bookmarks.id"))
            ),
            "bookmarksCount",
          ],
          [
            Sequelize.literal(`EXISTS (
              SELECT 1 FROM Bookmarks
              WHERE Bookmarks.post_id = \`Post\`.\`id\`
              AND Bookmarks.user_id = ${user_id}
            )`),
            "isBookmarked",
          ],
        ],
        // include: [
        //   [
        //     Sequelize.fn("COUNT", Sequelize.col("comments.id")),
        //     "commentsCount",
        //   ],
        //   [Sequelize.fn("COUNT", Sequelize.col("likes.id")), "likesCount"],
        //   [
        //     Sequelize.fn("COUNT", Sequelize.fn("DISTINCT", Sequelize.col("bookmarks.id"))),
        //     "bookmarksCount",
        //   ],
        //   [
        //     Sequelize.literal(`EXISTS (
        //       SELECT 1 FROM Bookmarks
        //       WHERE Bookmarks.post_id = Post.id
        //       AND Bookmarks.user_id = ${user_id}
        //     )`),
        //     "isBookmarked",
        //   ],
        // ],
      },
      group: ["Post.id", "user.id"],
      order: [["createdAt", "DESC"]],
    });
    const formattedPosts = posts.map((post) => {
      const postJSON = post.toJSON();
      return {
        ...postJSON,
        content:
          typeof postJSON.content === "string"
            ? JSON.parse(postJSON.content)
            : postJSON.content,
        stats: {
          comments: parseInt(postJSON.commentsCount) || 0,
          likes: parseInt(postJSON.likesCount) || 0,
          bookmarks: parseInt(postJSON.bookmarksCount) || 0,
        },
        isBookmarked: !!postJSON.isBookmarked,
      };
    });

    res.status(200).json({ posts: formattedPosts });
  } catch (error) {
    console.error("Error fetching user posts:", error);
    res.status(500).json({ error: "Failed to fetch posts" });
  }
};

const getPost = async (req, res) => {
  try {
    const { postId } = req.params;
    const user_id = req.user.id;
    const post = await Post.findByPk(postId, {
      include: [
        {
          model: User,
          as: "user",
          attributes: ["id", "username", "profilePicture"],
          required: true,
        },
        { model: Comment, as: "comments", attributes: [], required: false },
        { model: Like, as: "likes", attributes: [], required: false },
        { model: Bookmark, as: "bookmarks", attributes: [], required: false },
      ],
      attributes: {
        include: [
          [
            Sequelize.fn(
              "COUNT",
              Sequelize.fn("DISTINCT", Sequelize.col("comments.id"))
            ),
            "commentsCount",
          ],
          [
            Sequelize.fn(
              "COUNT",
              Sequelize.fn("DISTINCT", Sequelize.col("likes.id"))
            ),
            "likesCount",
          ],
          [
            Sequelize.fn(
              "COUNT",
              Sequelize.fn("DISTINCT", Sequelize.col("bookmarks.id"))
            ),
            "bookmarksCount",
          ],
          [
            Sequelize.literal(`EXISTS (
              SELECT 1 FROM Bookmarks
              WHERE Bookmarks.post_id = \`Post\`.\`id\`
              AND Bookmarks.user_id = ${user_id}
            )`),
            "isBookmarked",
          ],
        ],
        // include: [
        //   [
        //     Sequelize.fn(
        //       "COUNT",
        //       Sequelize.fn("DISTINCT", Sequelize.col("comments.id"))
        //     ),
        //     "commentsCount",
        //   ],
        //   [
        //     Sequelize.fn(
        //       "COUNT",
        //       Sequelize.fn("DISTINCT", Sequelize.col("likes.id"))
        //     ),
        //     "likesCount",
        //   ],
        //   [
        //     Sequelize.fn("COUNT", Sequelize.fn("DISTINCT", Sequelize.col("bookmarks.id"))),
        //     "bookmarksCount",
        //   ],
        //   [
        //     Sequelize.literal(`EXISTS (
        //       SELECT 1 FROM Bookmarks
        //       WHERE Bookmarks.post_id = Post.id
        //       AND Bookmarks.user_id = ${user_id}
        //     )`),
        //     "isBookmarked",
        //   ],
        // ],
      },
      group: ["Post.id", "user.id"],
    });

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    const postJSON = post.toJSON();
    const formattedPost = {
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
    };

    res.status(200).json({ post: formattedPost });
  } catch (error) {
    console.error("Error fetching post:", error);
    res.status(500).json({ error: "Failed to fetch post" });
  }
};

module.exports = { writePost, getPosts, getMyPosts, getUserPosts, getPost };
