const User = require("../models/UserModel");
const Post = require("../models/Post");
const Comment = require("../models/Comment");
const Like = require("../models/Like");
const Follow = require("../models/Follow");
const sequelize = require("../config/db");

// User.associate = (models) => {
//   User.hasMany(models.Post, { foreignKey: "user_id", as: "posts" });
// };

// Post.associate = (models) => {
//   Post.belongsTo(models.User, { foreignKey: "user_id", as: "user" });
//   Post.hasMany(models.Comment, { foreignKey: "post_id", as: "comment" });
//   Post.hasMany(models.Like, { foreignKey: "post_id", as: "like" });
// };

// Comment.associate = (models) => {
//   Comment.belongsTo(models.Post, { foreignKey: "post_id", as: "post" });
//   Comment.belongsTo(models.User, { foreignKey: "user_id", as: "user" });
// };

// Like.associate = (models) => {
//   Like.belongsTo(models.User, { foreignKey: "user_id", as: "user" });
//   Like.belongsTo(models.Post, { foreignKey: "post_id", as: "post" });
// };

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
User.belongsToMany(User, { through: Follow, as: "Following", foreignKey: "followerId", otherKey: "followingId"});
module.exports = {
  sequelize,
  User,
  Post,
  Comment,
  Like,
  Follow,
};
