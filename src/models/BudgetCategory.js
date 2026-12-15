'use strict';

module.exports = (sequelize, DataTypes) => sequelize.define(
  'budget_categories',
  {
    id: { type: DataTypes.BIGINT, primaryKey: true, autoIncrement: true },
    budget_id: { type: DataTypes.BIGINT, allowNull: false },
    category_id: { type: DataTypes.BIGINT, allowNull: false },
    limit_amount: { type: DataTypes.DECIMAL(15, 2), allowNull: false, validate: { min: 0.01 } },
    created_at: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
  },
  { tableName: 'budget_categories', indexes: [{ unique: true, fields: ['budget_id', 'category_id'] }, { fields: ['category_id'] }] }
);
