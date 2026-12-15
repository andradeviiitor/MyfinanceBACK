'use strict';

module.exports = (sequelize, DataTypes) => sequelize.define(
  'goal_contributions',
  {
    id: { type: DataTypes.BIGINT, primaryKey: true, autoIncrement: true },
    goal_id: { type: DataTypes.BIGINT, allowNull: false },
    type: { type: DataTypes.STRING(20), allowNull: false, validate: { isIn: [['contribution', 'withdrawal']] } },
    amount: { type: DataTypes.DECIMAL(15, 2), allowNull: false, validate: { min: 0.01 } },
    movement_date: { type: DataTypes.DATE, allowNull: false },
    description: { type: DataTypes.STRING(200), allowNull: true },
    created_at: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
  },
  { tableName: 'goal_contributions', indexes: [{ fields: ['goal_id'] }, { fields: ['movement_date'] }, { fields: ['type'] }] }
);
