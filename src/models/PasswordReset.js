'use strict';

module.exports = (sequelize, DataTypes) => sequelize.define(
  'password_resets',
  {
    id: { type: DataTypes.BIGINT, primaryKey: true, autoIncrement: true },
    user_id: { type: DataTypes.BIGINT, allowNull: false },
    token_hash: { type: DataTypes.STRING(255), allowNull: false },
    expires_at: { type: DataTypes.DATE, allowNull: false },
    used_at: { type: DataTypes.DATE, allowNull: true },
    created_at: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
  },
  { tableName: 'password_resets', indexes: [{ fields: ['user_id'] }, { fields: ['token_hash'] }, { fields: ['expires_at'] }] }
);
