const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

  const Post = sequelize.define(
    "Post",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      content: {
        type: DataTypes.JSON,
        allowNull: false,
      },
    },
    {
      timestamps: true,
      tableName:"Posts"
    }
  );


module.exports = Post;
