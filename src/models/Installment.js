'use strict';

module.exports = (sequelize, DataTypes) => sequelize.define(
  'installments',
  {
    id: { type: DataTypes.BIGINT, primaryKey: true, autoIncrement: true },
    purchase_id: { type: DataTypes.BIGINT, allowNull: false },
    invoice_id: { type: DataTypes.BIGINT, allowNull: false },
    installment_number: { type: DataTypes.SMALLINT, allowNull: false, validate: { min: 1 } },
    amount: { type: DataTypes.DECIMAL(15, 2), allowNull: false, validate: { min: 0.01 } },
    due_date: { type: DataTypes.DATEONLY, allowNull: false },
    status: { type: DataTypes.STRING(20), allowNull: false, defaultValue: 'pending', validate: { isIn: [['pending', 'paid', 'cancelled']] } },
    created_at: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
    updated_at: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
  },
  { tableName: 'installments', indexes: [{ unique: true, fields: ['purchase_id', 'installment_number'] }, { fields: ['invoice_id'] }, { fields: ['due_date'] }, { fields: ['status'] }] }
);
