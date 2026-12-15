'use strict';

module.exports = (sequelize, DataTypes) => sequelize.define(
  'purchases',
  {
    id: { type: DataTypes.BIGINT, primaryKey: true, autoIncrement: true },
    user_id: { type: DataTypes.BIGINT, allowNull: false },
    credit_card_id: { type: DataTypes.BIGINT, allowNull: false },
    description: { type: DataTypes.STRING(200), allowNull: false },
    total_amount: { type: DataTypes.DECIMAL(15, 2), allowNull: false, validate: { min: 0.01 } },
    purchase_date: { type: DataTypes.DATEONLY, allowNull: false },
    installments_count: { type: DataTypes.SMALLINT, allowNull: false, defaultValue: 1, validate: { min: 1 } },
    status: { type: DataTypes.STRING(20), allowNull: false, defaultValue: 'active', validate: { isIn: [['active', 'cancelled']] } },
    created_at: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
    updated_at: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
  },
  { tableName: 'purchases', indexes: [{ fields: ['user_id'] }, { fields: ['credit_card_id'] }, { fields: ['purchase_date'] }, { fields: ['status'] }] }
);
