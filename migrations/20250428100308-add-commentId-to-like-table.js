
"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    const columns = await queryInterface.describeTable("Likes");

    // Add comment_id first, without a foreign key.
    if (!columns.comment_id) {
      await queryInterface.addColumn("Likes", "comment_id", {
        type: Sequelize.INTEGER,
        allowNull: true,
      });
    }

    // Make post_id optional.
    await queryInterface.changeColumn("Likes", "post_id", {
      type: Sequelize.INTEGER,
      allowNull: true,
    });

    // Add the comment foreign key separately.
    const [constraints] = await queryInterface.sequelize.query(`
      SELECT CONSTRAINT_NAME
      FROM INFORMATION_SCHEMA.KEY_COLUMN_USAGE
      WHERE TABLE_SCHEMA = DATABASE()
        AND TABLE_NAME = 'Likes'
        AND COLUMN_NAME = 'comment_id'
        AND REFERENCED_TABLE_NAME = 'Comments'
    `);

    if (constraints.length === 0) {
      await queryInterface.addConstraint("Likes", {
        fields: ["comment_id"],
        type: "foreign key",
        name: "fk_likes_comment",
        references: {
          table: "Comments",
          field: "id",
        },
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });
    }

    // Add the post foreign key separately.
    const [postConstraints] = await queryInterface.sequelize.query(`
      SELECT CONSTRAINT_NAME
      FROM INFORMATION_SCHEMA.KEY_COLUMN_USAGE
      WHERE TABLE_SCHEMA = DATABASE()
        AND TABLE_NAME = 'Likes'
        AND COLUMN_NAME = 'post_id'
        AND REFERENCED_TABLE_NAME = 'Posts'
    `);

    if (postConstraints.length === 0) {
      await queryInterface.addConstraint("Likes", {
        fields: ["post_id"],
        type: "foreign key",
        name: "fk_likes_post",
        references: {
          table: "Posts",
          field: "id",
        },
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });
    }

    await queryInterface.sequelize.query(`
      ALTER TABLE Likes
      ADD CONSTRAINT check_post_or_comment
      CHECK (
        (post_id IS NOT NULL AND comment_id IS NULL) OR
        (post_id IS NULL AND comment_id IS NOT NULL)
      )
    `);
  },

  async down(queryInterface) {
    await queryInterface.removeConstraint("Likes", "check_post_or_comment");
    await queryInterface.removeConstraint("Likes", "fk_likes_comment");
    await queryInterface.removeConstraint("Likes", "fk_likes_post");
    await queryInterface.removeColumn("Likes", "comment_id");

    await queryInterface.changeColumn("Likes", "post_id", {
      type: Sequelize.INTEGER,
      allowNull: false,
    });
  },
};
