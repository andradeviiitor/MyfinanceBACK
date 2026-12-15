'use strict';

module.exports = (sequelize, DataTypes) => sequelize.define(
  'financial_movements',
  {
    id: { type: DataTypes.BIGINT, primaryKey: true, autoIncrement: true },
    user_id: { type: DataTypes.BIGINT, allowNull: false },
    account_id: { type: DataTypes.BIGINT, allowNull: false },
    transaction_id: { type: DataTypes.BIGINT, allowNull: true },
    transfer_id: { type: DataTypes.BIGINT, allowNull: true },
    type: { type: DataTypes.STRING(20), allowNull: false, validate: { isIn: [['credit', 'debit', 'income', 'expense', 'transfer_in', 'transfer_out']] } },
    amount: { type: DataTypes.DECIMAL(15, 2), allowNull: false, validate: { min: 0.01 } },
    movement_date: { type: DataTypes.DATE, allowNull: false },
    description: { type: DataTypes.STRING(200), allowNull: true },
    created_at: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
  },
  {
    tableName: 'financial_movements',
    indexes: [{ fields: ['user_id'] }, { fields: ['account_id'] }, { fields: ['transaction_id'] }, { fields: ['transfer_id'] }, { fields: ['movement_date'] }, { unique: true, fields: ['transaction_id', 'account_id', 'type'] }, { unique: true, fields: ['transfer_id', 'account_id', 'type'] }],
  }
);
