'use strict';

module.exports = (sequelize, DataTypes) => sequelize.define(
  'budgets',
  {
    id: { type: DataTypes.BIGINT, primaryKey: true, autoIncrement: true },
    user_id: { type: DataTypes.BIGINT, allowNull: false },
    month: { type: DataTypes.SMALLINT, allowNull: false, validate: { min: 1, max: 12 } },
    year: { type: DataTypes.SMALLINT, allowNull: false, validate: { min: 1 } },
    status: { type: DataTypes.STRING(20), allowNull: false, defaultValue: 'active', validate: { isIn: [['active', 'closed']] } },
    created_at: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
    updated_at: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
  },
  { tableName: 'budgets', indexes: [{ unique: true, fields: ['user_id', 'month', 'year'] }, { fields: ['month', 'year'] }, { fields: ['status'] }] }
);
