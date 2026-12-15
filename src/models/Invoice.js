'use strict';

module.exports = (sequelize, DataTypes) => sequelize.define(
  'invoices',
  {
    id: { type: DataTypes.BIGINT, primaryKey: true, autoIncrement: true },
    user_id: { type: DataTypes.BIGINT, allowNull: false },
    credit_card_id: { type: DataTypes.BIGINT, allowNull: false },
    reference_month: { type: DataTypes.SMALLINT, allowNull: false, validate: { min: 1, max: 12 } },
    reference_year: { type: DataTypes.SMALLINT, allowNull: false, validate: { min: 1 } },
    closing_date: { type: DataTypes.DATEONLY, allowNull: false },
    due_date: { type: DataTypes.DATEONLY, allowNull: false },
    total_amount: { type: DataTypes.DECIMAL(15, 2), allowNull: false, defaultValue: 0, validate: { min: 0 } },
    status: { type: DataTypes.STRING(20), allowNull: false, defaultValue: 'open', validate: { isIn: [['open', 'closed', 'paid', 'cancelled']] } },
    paid_at: { type: DataTypes.DATE, allowNull: true },
    created_at: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
    updated_at: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
  },
  {
    tableName: 'invoices',
    indexes: [{ unique: true, fields: ['credit_card_id', 'reference_month', 'reference_year'] }, { fields: ['user_id'] }, { fields: ['due_date'] }, { fields: ['status'] }],
  }
);
