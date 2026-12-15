'use strict';

module.exports = (sequelize, DataTypes) => sequelize.define(
  'transactions',
  {
    id: { type: DataTypes.BIGINT, primaryKey: true, autoIncrement: true },
    user_id: { type: DataTypes.BIGINT, allowNull: false },
    account_id: { type: DataTypes.BIGINT, allowNull: false },
    category_id: { type: DataTypes.BIGINT, allowNull: true },
    type: { type: DataTypes.STRING(20), allowNull: false, validate: { isIn: [['income', 'expense']] } },
    description: { type: DataTypes.STRING(200), allowNull: false },
    amount: { type: DataTypes.DECIMAL(15, 2), allowNull: false, validate: { min: 0.01 } },
    competence_date: { type: DataTypes.DATEONLY, allowNull: false },
    due_date: { type: DataTypes.DATEONLY, allowNull: true },
    payment_date: { type: DataTypes.DATEONLY, allowNull: true },
    status: { type: DataTypes.STRING(20), allowNull: false, defaultValue: 'pending', validate: { isIn: [['pending', 'paid', 'cancelled']] } },
    notes: { type: DataTypes.TEXT, allowNull: true },
    created_at: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
    updated_at: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
  },
  { tableName: 'transactions', indexes: [{ fields: ['user_id'] }, { fields: ['account_id'] }, { fields: ['category_id'] }, { fields: ['competence_date'] }, { fields: ['due_date'] }, { fields: ['status'] }, { fields: ['type'] }] }
);
