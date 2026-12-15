'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    const { BIGINT, SMALLINT, STRING, TEXT, BOOLEAN, DECIMAL, DATE, DATEONLY, NOW } = Sequelize;

    await queryInterface.createTable('users', {
      id: { type: BIGINT, primaryKey: true, autoIncrement: true },
      name: { type: STRING(150), allowNull: false },
      email: { type: STRING(180), allowNull: false, unique: true },
      password: { type: STRING(255), allowNull: false },
      phone: { type: STRING(20), allowNull: true },
      birth_date: { type: DATEONLY, allowNull: true },
      role: { type: STRING(30), allowNull: false, defaultValue: 'user' },
      status: { type: STRING(20), allowNull: false, defaultValue: 'active' },
      created_at: { type: DATE, allowNull: false, defaultValue: NOW },
      updated_at: { type: DATE, allowNull: false, defaultValue: NOW },
    });

    await queryInterface.createTable('accounts', {
      id: { type: BIGINT, primaryKey: true, autoIncrement: true },
      user_id: { type: BIGINT, allowNull: false, references: { model: 'users', key: 'id' }, onUpdate: 'CASCADE', onDelete: 'CASCADE' },
      name: { type: STRING(100), allowNull: false }, type: { type: STRING(30), allowNull: false },
      institution: { type: STRING(150), allowNull: true }, initial_balance: { type: DECIMAL(15,2), allowNull: false, defaultValue: 0 },
      status: { type: STRING(20), allowNull: false, defaultValue: 'active' },
      created_at: { type: DATE, allowNull: false, defaultValue: NOW }, updated_at: { type: DATE, allowNull: false, defaultValue: NOW },
    });

    await queryInterface.createTable('categories', {
      id: { type: BIGINT, primaryKey: true, autoIncrement: true },
      user_id: { type: BIGINT, allowNull: true, references: { model: 'users', key: 'id' }, onUpdate: 'CASCADE', onDelete: 'CASCADE' },
      name: { type: STRING(100), allowNull: false }, type: { type: STRING(20), allowNull: false },
      color: STRING(20), icon: STRING(100), is_default: { type: BOOLEAN, allowNull: false, defaultValue: false },
      status: { type: STRING(20), allowNull: false, defaultValue: 'active' },
      created_at: { type: DATE, allowNull: false, defaultValue: NOW }, updated_at: { type: DATE, allowNull: false, defaultValue: NOW },
    });

    await queryInterface.createTable('transactions', {
      id: { type: BIGINT, primaryKey: true, autoIncrement: true },
      user_id: { type: BIGINT, allowNull: false, references: { model: 'users', key: 'id' }, onUpdate: 'CASCADE', onDelete: 'CASCADE' },
      account_id: { type: BIGINT, allowNull: false, references: { model: 'accounts', key: 'id' }, onUpdate: 'CASCADE', onDelete: 'RESTRICT' },
      category_id: { type: BIGINT, allowNull: true, references: { model: 'categories', key: 'id' }, onUpdate: 'CASCADE', onDelete: 'SET NULL' },
      type: { type: STRING(20), allowNull: false }, description: { type: STRING(200), allowNull: false }, amount: { type: DECIMAL(15,2), allowNull: false },
      competence_date: { type: DATEONLY, allowNull: false }, due_date: DATEONLY, payment_date: DATEONLY,
      status: { type: STRING(20), allowNull: false, defaultValue: 'pending' }, notes: TEXT,
      created_at: { type: DATE, allowNull: false, defaultValue: NOW }, updated_at: { type: DATE, allowNull: false, defaultValue: NOW },
    });

    await queryInterface.createTable('recurring_expenses', {
      id: { type: BIGINT, primaryKey: true, autoIncrement: true },
      user_id: { type: BIGINT, allowNull: false, references: { model: 'users', key: 'id' }, onUpdate: 'CASCADE', onDelete: 'CASCADE' },
      account_id: { type: BIGINT, allowNull: false, references: { model: 'accounts', key: 'id' }, onUpdate: 'CASCADE', onDelete: 'RESTRICT' },
      category_id: { type: BIGINT, allowNull: true, references: { model: 'categories', key: 'id' }, onUpdate: 'CASCADE', onDelete: 'SET NULL' },
      description: { type: STRING(200), allowNull: false }, amount: DECIMAL(15,2), frequency: STRING(20), start_date: DATEONLY, end_date: DATEONLY,
      next_occurrence: { type: DATEONLY, allowNull: false }, status: { type: STRING(20), allowNull: false, defaultValue: 'active' },
      created_at: { type: DATE, allowNull: false, defaultValue: NOW }, updated_at: { type: DATE, allowNull: false, defaultValue: NOW },
    });

    await queryInterface.createTable('credit_cards', {
      id: { type: BIGINT, primaryKey: true, autoIncrement: true },
      user_id: { type: BIGINT, allowNull: false, references: { model: 'users', key: 'id' }, onUpdate: 'CASCADE', onDelete: 'CASCADE' },
      account_id: { type: BIGINT, allowNull: false, references: { model: 'accounts', key: 'id' }, onUpdate: 'CASCADE', onDelete: 'RESTRICT' },
      name: STRING(100), institution: STRING(150), credit_limit: DECIMAL(15,2), closing_day: SMALLINT, due_day: SMALLINT,
      status: { type: STRING(20), allowNull: false, defaultValue: 'active' },
      created_at: { type: DATE, allowNull: false, defaultValue: NOW }, updated_at: { type: DATE, allowNull: false, defaultValue: NOW },
    });

    await queryInterface.createTable('purchases', {
      id: { type: BIGINT, primaryKey: true, autoIncrement: true },
      user_id: { type: BIGINT, allowNull: false, references: { model: 'users', key: 'id' }, onUpdate: 'CASCADE', onDelete: 'CASCADE' },
      credit_card_id: { type: BIGINT, allowNull: false, references: { model: 'credit_cards', key: 'id' }, onUpdate: 'CASCADE', onDelete: 'RESTRICT' },
      description: STRING(200), total_amount: DECIMAL(15,2), purchase_date: DATEONLY,
      installments_count: { type: SMALLINT, allowNull: false, defaultValue: 1 }, status: { type: STRING(20), allowNull: false, defaultValue: 'active' },
      created_at: { type: DATE, allowNull: false, defaultValue: NOW }, updated_at: { type: DATE, allowNull: false, defaultValue: NOW },
    });

    await queryInterface.createTable('invoices', {
      id: { type: BIGINT, primaryKey: true, autoIncrement: true },
      user_id: { type: BIGINT, allowNull: false, references: { model: 'users', key: 'id' }, onUpdate: 'CASCADE', onDelete: 'CASCADE' },
      credit_card_id: { type: BIGINT, allowNull: false, references: { model: 'credit_cards', key: 'id' }, onUpdate: 'CASCADE', onDelete: 'RESTRICT' },
      reference_month: SMALLINT, reference_year: SMALLINT, closing_date: DATEONLY, due_date: DATEONLY,
      total_amount: { type: DECIMAL(15,2), allowNull: false, defaultValue: 0 }, status: { type: STRING(20), allowNull: false, defaultValue: 'open' }, paid_at: DATE,
      created_at: { type: DATE, allowNull: false, defaultValue: NOW }, updated_at: { type: DATE, allowNull: false, defaultValue: NOW },
    });

    await queryInterface.createTable('installments', {
      id: { type: BIGINT, primaryKey: true, autoIncrement: true },
      purchase_id: { type: BIGINT, allowNull: false, references: { model: 'purchases', key: 'id' }, onUpdate: 'CASCADE', onDelete: 'CASCADE' },
      invoice_id: { type: BIGINT, allowNull: false, references: { model: 'invoices', key: 'id' }, onUpdate: 'CASCADE', onDelete: 'RESTRICT' },
      installment_number: SMALLINT, amount: DECIMAL(15,2), due_date: DATEONLY,
      status: { type: STRING(20), allowNull: false, defaultValue: 'pending' },
      created_at: { type: DATE, allowNull: false, defaultValue: NOW }, updated_at: { type: DATE, allowNull: false, defaultValue: NOW },
    });

    await queryInterface.createTable('transfers', {
      id: { type: BIGINT, primaryKey: true, autoIncrement: true },
      user_id: { type: BIGINT, allowNull: false, references: { model: 'users', key: 'id' }, onUpdate: 'CASCADE', onDelete: 'CASCADE' },
      source_account_id: { type: BIGINT, allowNull: false, references: { model: 'accounts', key: 'id' }, onUpdate: 'CASCADE', onDelete: 'RESTRICT' },
      destination_account_id: { type: BIGINT, allowNull: false, references: { model: 'accounts', key: 'id' }, onUpdate: 'CASCADE', onDelete: 'RESTRICT' },
      amount: DECIMAL(15,2), transfer_date: DATE, description: STRING(200), status: { type: STRING(20), allowNull: false, defaultValue: 'completed' },
      created_at: { type: DATE, allowNull: false, defaultValue: NOW }, updated_at: { type: DATE, allowNull: false, defaultValue: NOW },
    });

    await queryInterface.createTable('financial_movements', {
      id: { type: BIGINT, primaryKey: true, autoIncrement: true },
      user_id: { type: BIGINT, allowNull: false, references: { model: 'users', key: 'id' }, onUpdate: 'CASCADE', onDelete: 'CASCADE' },
      account_id: { type: BIGINT, allowNull: false, references: { model: 'accounts', key: 'id' }, onUpdate: 'CASCADE', onDelete: 'RESTRICT' },
      transaction_id: { type: BIGINT, allowNull: true, references: { model: 'transactions', key: 'id' }, onUpdate: 'CASCADE', onDelete: 'CASCADE' },
      transfer_id: { type: BIGINT, allowNull: true, references: { model: 'transfers', key: 'id' }, onUpdate: 'CASCADE', onDelete: 'CASCADE' },
      type: STRING(20), amount: DECIMAL(15,2), movement_date: DATE, description: STRING(200), created_at: { type: DATE, allowNull: false, defaultValue: NOW },
    });

    await queryInterface.createTable('financial_goals', {
      id: { type: BIGINT, primaryKey: true, autoIncrement: true },
      user_id: { type: BIGINT, allowNull: false, references: { model: 'users', key: 'id' }, onUpdate: 'CASCADE', onDelete: 'CASCADE' },
      name: STRING(150), description: TEXT, target_amount: DECIMAL(15,2), deadline: DATEONLY,
      status: { type: STRING(20), allowNull: false, defaultValue: 'active' },
      created_at: { type: DATE, allowNull: false, defaultValue: NOW }, updated_at: { type: DATE, allowNull: false, defaultValue: NOW },
    });

    await queryInterface.createTable('goal_contributions', {
      id: { type: BIGINT, primaryKey: true, autoIncrement: true },
      goal_id: { type: BIGINT, allowNull: false, references: { model: 'financial_goals', key: 'id' }, onUpdate: 'CASCADE', onDelete: 'CASCADE' },
      type: STRING(20), amount: DECIMAL(15,2), movement_date: DATE, description: STRING(200), created_at: { type: DATE, allowNull: false, defaultValue: NOW },
    });

    await queryInterface.createTable('budgets', {
      id: { type: BIGINT, primaryKey: true, autoIncrement: true },
      user_id: { type: BIGINT, allowNull: false, references: { model: 'users', key: 'id' }, onUpdate: 'CASCADE', onDelete: 'CASCADE' },
      month: SMALLINT, year: SMALLINT, status: { type: STRING(20), allowNull: false, defaultValue: 'active' },
      created_at: { type: DATE, allowNull: false, defaultValue: NOW }, updated_at: { type: DATE, allowNull: false, defaultValue: NOW },
    });

    await queryInterface.createTable('budget_categories', {
      id: { type: BIGINT, primaryKey: true, autoIncrement: true },
      budget_id: { type: BIGINT, allowNull: false, references: { model: 'budgets', key: 'id' }, onUpdate: 'CASCADE', onDelete: 'CASCADE' },
      category_id: { type: BIGINT, allowNull: false, references: { model: 'categories', key: 'id' }, onUpdate: 'CASCADE', onDelete: 'RESTRICT' },
      limit_amount: DECIMAL(15,2), created_at: { type: DATE, allowNull: false, defaultValue: NOW },
    });

    await queryInterface.createTable('password_resets', {
      id: { type: BIGINT, primaryKey: true, autoIncrement: true },
      user_id: { type: BIGINT, allowNull: false, references: { model: 'users', key: 'id' }, onUpdate: 'CASCADE', onDelete: 'CASCADE' },
      token_hash: { type: STRING(255), allowNull: false }, expires_at: { type: DATE, allowNull: false }, used_at: DATE,
      created_at: { type: DATE, allowNull: false, defaultValue: NOW },
    });

    await queryInterface.addConstraint('budgets', { fields: ['user_id','month','year'], type: 'unique', name: 'budgets_user_month_year_unique' });
    await queryInterface.addConstraint('budget_categories', { fields: ['budget_id','category_id'], type: 'unique', name: 'budget_categories_unique' });
    await queryInterface.addConstraint('invoices', { fields: ['credit_card_id','reference_month','reference_year'], type: 'unique', name: 'invoices_card_period_unique' });
    await queryInterface.addConstraint('installments', { fields: ['purchase_id','installment_number'], type: 'unique', name: 'installments_purchase_number_unique' });
    await queryInterface.addConstraint('transfers', { fields: ['source_account_id','destination_account_id'], type: 'check', where: Sequelize.where(Sequelize.col('source_account_id'), Sequelize.Op.ne, Sequelize.col('destination_account_id')), name: 'transfers_accounts_different_check' });

    await queryInterface.addIndex('financial_movements', ['transaction_id', 'account_id', 'type'], { unique: true, where: { transaction_id: { [Sequelize.Op.ne]: null } }, name: 'movements_transaction_unique' });
  },

  async down(queryInterface) {
    const tables = ['password_resets','budget_categories','budgets','goal_contributions','financial_goals','financial_movements','transfers','installments','invoices','purchases','credit_cards','recurring_expenses','transactions','categories','accounts','users'];
    for (const table of tables) await queryInterface.dropTable(table);
  }
};
