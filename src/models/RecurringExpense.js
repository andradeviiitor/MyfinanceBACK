'use strict';

module.exports = (sequelize, DataTypes) => sequelize.define(
  'recurring_expenses',
  {
    id: { type: DataTypes.BIGINT, primaryKey: true, autoIncrement: true },
    user_id: { type: DataTypes.BIGINT, allowNull: false },
    account_id: { type: DataTypes.BIGINT, allowNull: false },
    category_id: { type: DataTypes.BIGINT, allowNull: true },
    description: { type: DataTypes.STRING(200), allowNull: false },
    amount: { type: DataTypes.DECIMAL(15, 2), allowNull: false, validate: { min: 0.01 } },
    frequency: { type: DataTypes.STRING(20), allowNull: false, validate: { isIn: [['daily', 'weekly', 'monthly', 'yearly']] } },
    start_date: { type: DataTypes.DATEONLY, allowNull: false },
    end_date: { type: DataTypes.DATEONLY, allowNull: true },
    next_occurrence: { type: DataTypes.DATEONLY, allowNull: false },
    status: { type: DataTypes.STRING(20), allowNull: false, defaultValue: 'active', validate: { isIn: [['active', 'paused', 'cancelled']] } },
    created_at: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
    updated_at: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
  },
  { tableName: 'recurring_expenses', indexes: [{ fields: ['user_id'] }, { fields: ['account_id'] }, { fields: ['category_id'] }, { fields: ['next_occurrence'] }, { fields: ['status'] }] }
);
