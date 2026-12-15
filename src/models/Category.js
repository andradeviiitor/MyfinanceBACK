'use strict';

module.exports = (sequelize, DataTypes) => {
  const Category = sequelize.define(
    'categories',
    {
      id: { type: DataTypes.BIGINT, primaryKey: true, autoIncrement: true },
      user_id: { type: DataTypes.BIGINT, allowNull: true },
      name: { type: DataTypes.STRING(100), allowNull: false },
      type: { type: DataTypes.STRING(20), allowNull: false, validate: { isIn: [['income', 'expense']] } },
      color: { type: DataTypes.STRING(20), allowNull: true },
      icon: { type: DataTypes.STRING(100), allowNull: true },
      is_default: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
      status: { type: DataTypes.STRING(20), allowNull: false, defaultValue: 'active', validate: { isIn: [['active', 'inactive']] } },
      created_at: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
      updated_at: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
    },
    { tableName: 'categories', indexes: [{ fields: ['user_id'] }, { fields: ['type'] }, { fields: ['status'] }, { fields: ['name'] }] }
  );
  return Category;
};
