const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Like = sequelize.define(
  "Like",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    post_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: "posts",
        key: "id",
      },
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "users",
        key: "id",
      },
    },
    comment_id: {
      type: DataTypes.INTEGER,
      allowNull: true, 
      references: {
        model: "comments",
        key: "id",
      },
    },
  },
  {
    timestamps: true,
    tableName: "Likes",
    validate: {
      postOrComment() {
        if ((this.post_id !== null && this.comment_id !== null) || (this.post_id === null && this.comment_id === null)) {
          throw new Error("A like must be associated with either a post or a comment, but not both.");
        }
      },
    },
  }
);

module.exports = Like;
