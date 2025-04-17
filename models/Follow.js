const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Follow = sequelize.define("Follows", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  followerId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: { model: "Users", key: "id" },
  },
  followingId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: { model: "Users", key: "id" },
  },
},
{
    timestamps:true,
    tableName:"Follows"
}
);

module.exports = Follow;
