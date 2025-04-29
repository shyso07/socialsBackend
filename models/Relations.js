const User = require("../models/UserModel");
const Post = require("../models/Post");
const Comment = require("../models/Comment");
const Like = require("../models/Like");
const Follow = require("../models/Follow");
const sequelize = require("../config/db");

User.hasMany(Post, { foreignKey: "user_id", as: "posts" });
Post.belongsTo(User, { foreignKey: "user_id", as: "user" });

Post.hasMany(Comment, { foreignKey: "post_id", as: "comments" });
Comment.belongsTo(Post, { foreignKey: "post_id", as: "post" });

Comment.belongsTo(User, { foreignKey: "user_id", as: "user" });
User.hasMany(Comment, { foreignKey: "user_id", as: "comments" });

Post.hasMany(Like, { foreignKey: "post_id", as: "likes" });
Like.belongsTo(Post, { foreignKey: "post_id", as: "post" });

Like.belongsTo(User, { foreignKey: "user_id", as: "user" });
User.hasMany(Like, { foreignKey: "user_id", as: "likes" });

User.belongsToMany(User, { through: Follow, as: "Followers", foreignKey: "followingId", otherKey: "followerId" });
User.belongsToMany(User, { through: Follow, as: "Following", foreignKey: "followerId", otherKey: "followingId" });

Follow.belongsTo(User, { as: "Follower", foreignKey: "followerId" });
Follow.belongsTo(User, { as: "Following", foreignKey: "followingId" });

Comment.hasMany(Comment, {foreignKey: "parentCommentId",as: "replies",});
Comment.belongsTo(Comment, {foreignKey: "parentCommentId", as: "parentComment",});
module.exports = {
  sequelize,
  User,
  Post,
  Comment,
  Like,
  Follow,
};
