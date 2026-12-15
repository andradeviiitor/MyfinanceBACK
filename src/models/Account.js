'use strict';

module.exports = (sequelize, DataTypes) => {
  const Account = sequelize.define(
    'accounts',
    {
      id: { type: DataTypes.BIGINT, primaryKey: true, autoIncrement: true },
      user_id: { type: DataTypes.BIGINT, allowNull: false },
      name: { type: DataTypes.STRING(100), allowNull: false },
      type: { type: DataTypes.STRING(30), allowNull: false, validate: { isIn: [['checking', 'savings', 'cash', 'investment']] } },
      institution: { type: DataTypes.STRING(150), allowNull: true },
      initial_balance: { type: DataTypes.DECIMAL(15, 2), allowNull: false, defaultValue: 0 },
      status: { type: DataTypes.STRING(20), allowNull: false, defaultValue: 'active', validate: { isIn: [['active', 'inactive']] } },
      created_at: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
      updated_at: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
    },
    { tableName: 'accounts', indexes: [{ fields: ['user_id'] }, { fields: ['status'] }, { fields: ['type'] }] }
  );
  return Account;
};
