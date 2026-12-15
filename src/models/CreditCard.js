'use strict';

module.exports = (sequelize, DataTypes) => sequelize.define(
  'credit_cards',
  {
    id: { type: DataTypes.BIGINT, primaryKey: true, autoIncrement: true },
    user_id: { type: DataTypes.BIGINT, allowNull: false },
    account_id: { type: DataTypes.BIGINT, allowNull: false },
    name: { type: DataTypes.STRING(100), allowNull: false },
    institution: { type: DataTypes.STRING(150), allowNull: true },
    credit_limit: { type: DataTypes.DECIMAL(15, 2), allowNull: false, validate: { min: 0 } },
    closing_day: { type: DataTypes.SMALLINT, allowNull: false, validate: { min: 1, max: 31 } },
    due_day: { type: DataTypes.SMALLINT, allowNull: false, validate: { min: 1, max: 31 } },
    status: { type: DataTypes.STRING(20), allowNull: false, defaultValue: 'active', validate: { isIn: [['active', 'inactive', 'blocked']] } },
    created_at: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
    updated_at: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
  },
  { tableName: 'credit_cards', indexes: [{ fields: ['user_id'] }, { fields: ['account_id'] }, { fields: ['status'] }] }
);
