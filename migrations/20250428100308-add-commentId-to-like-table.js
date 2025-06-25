"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.addColumn("Likes", "comment_id", {
      type: Sequelize.INTEGER,
      allowNull: true,
      references: {
        model: "Comments",
        key: "id",
      },
      onDelete: "CASCADE",
    });

    await queryInterface.changeColumn("Likes", "post_id", {
      type: Sequelize.INTEGER,
      allowNull: true,
      references: {
        model: "Posts",
        key: "id",
      },
      onDelete: "CASCADE",
    });

    await queryInterface.sequelize.query(`
      ALTER TABLE Likes
      ADD CONSTRAINT check_post_or_comment
      CHECK (
        (post_id IS NOT NULL AND comment_id IS NULL) OR
        (post_id IS NULL AND comment_id IS NOT NULL)
      );
    `);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeConstraint("Likes", "check_post_or_comment");
    await queryInterface.removeColumn("Likes", "comment_id");
    await queryInterface.changeColumn("Likes", "post_id", {
      type: Sequelize.INTEGER,
      allowNull: false,
      references: {
        model: "Posts",
        key: "id",
      },
      onDelete: "CASCADE",
    });
  },
};