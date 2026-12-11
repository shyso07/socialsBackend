'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    // First, add the column without a foreign-key constraint.
    const columns = await queryInterface.describeTable('Comments');

    if (!columns.parentCommentId) {
      await queryInterface.addColumn('Comments', 'parentCommentId', {
        type: Sequelize.INTEGER,
        allowNull: true,
      });
    }

    // Then add the self-referencing foreign key separately.
    const [constraints] = await queryInterface.sequelize.query(`
      SELECT CONSTRAINT_NAME
      FROM INFORMATION_SCHEMA.KEY_COLUMN_USAGE
      WHERE TABLE_SCHEMA = DATABASE()
        AND TABLE_NAME = 'Comments'
        AND COLUMN_NAME = 'parentCommentId'
        AND REFERENCED_TABLE_NAME = 'Comments'
    `);

    if (constraints.length === 0) {
      await queryInterface.addConstraint('Comments', {
        fields: ['parentCommentId'],
        type: 'foreign key',
        name: 'fk_comments_parentCommentId',
        references: {
          table: 'Comments',
          field: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      });
    }
  },

  async down(queryInterface) {
    await queryInterface.removeConstraint(
      'Comments',
      'fk_comments_parentCommentId'
    );

    const columns = await queryInterface.describeTable('Comments');

    if (columns.parentCommentId) {
      await queryInterface.removeColumn('Comments', 'parentCommentId');
    }
  },
};