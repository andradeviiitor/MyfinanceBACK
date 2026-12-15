'use strict';

module.exports = (sequelize, DataTypes) => sequelize.define(
  'transfers',
  {
    id: { type: DataTypes.BIGINT, primaryKey: true, autoIncrement: true },
    user_id: { type: DataTypes.BIGINT, allowNull: false },
    source_account_id: { type: DataTypes.BIGINT, allowNull: false },
    destination_account_id: { type: DataTypes.BIGINT, allowNull: false },
    amount: { type: DataTypes.DECIMAL(15, 2), allowNull: false, validate: { min: 0.01 } },
    transfer_date: { type: DataTypes.DATE, allowNull: false },
    description: { type: DataTypes.STRING(200), allowNull: true },
    status: { type: DataTypes.STRING(20), allowNull: false, defaultValue: 'completed', validate: { isIn: [['completed', 'cancelled']] } },
    created_at: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
    updated_at: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
  },
  {
    tableName: 'transfers',
    validate: { differentAccounts() { if (this.source_account_id && this.destination_account_id && String(this.source_account_id) === String(this.destination_account_id)) throw new Error('source_account_id must be different from destination_account_id'); } },
    indexes: [{ fields: ['user_id'] }, { fields: ['source_account_id'] }, { fields: ['destination_account_id'] }, { fields: ['transfer_date'] }, { fields: ['status'] }],
  }
);
