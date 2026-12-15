'use strict';

const sequelize = require('../config/database');
const { DataTypes } = require('sequelize');

const modelFactories = {
  User: require('./User'),
  Account: require('./Account'),
  Category: require('./Category'),
  Transaction: require('./Transaction'),
  FinancialMovement: require('./FinancialMovement'),
  RecurringExpense: require('./RecurringExpense'),
  CreditCard: require('./CreditCard'),
  Purchase: require('./Purchase'),
  Invoice: require('./Invoice'),
  Installment: require('./Installment'),
  Transfer: require('./Transfer'),
  FinancialGoal: require('./FinancialGoal'),
  GoalContribution: require('./GoalContribution'),
  Budget: require('./Budget'),
  BudgetCategory: require('./BudgetCategory'),
  PasswordReset: require('./PasswordReset'),
};

const db = { sequelize, Sequelize: sequelize.Sequelize, ...Object.fromEntries(
  Object.entries(modelFactories).map(([name, factory]) => [name, factory(sequelize, DataTypes)])
)};

const {
  User, Account, Category, Transaction, FinancialMovement, RecurringExpense,
  CreditCard, Purchase, Invoice, Installment, Transfer, FinancialGoal,
  GoalContribution, Budget, BudgetCategory, PasswordReset,
} = db;

// Usuários
User.hasMany(Account, { foreignKey: 'user_id', as: 'accounts' });
Account.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

User.hasMany(Category, { foreignKey: 'user_id', as: 'categories' });
Category.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

User.hasMany(Transaction, { foreignKey: 'user_id', as: 'transactions' });
Transaction.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
Account.hasMany(Transaction, { foreignKey: 'account_id', as: 'transactions' });
Transaction.belongsTo(Account, { foreignKey: 'account_id', as: 'account' });
Category.hasMany(Transaction, { foreignKey: 'category_id', as: 'transactions' });
Transaction.belongsTo(Category, { foreignKey: 'category_id', as: 'category' });

User.hasMany(FinancialMovement, { foreignKey: 'user_id', as: 'movements' });
FinancialMovement.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
Account.hasMany(FinancialMovement, { foreignKey: 'account_id', as: 'movements' });
FinancialMovement.belongsTo(Account, { foreignKey: 'account_id', as: 'account' });
Transaction.hasMany(FinancialMovement, { foreignKey: 'transaction_id', as: 'movements' });
FinancialMovement.belongsTo(Transaction, { foreignKey: 'transaction_id', as: 'transaction' });
Transfer.hasMany(FinancialMovement, { foreignKey: 'transfer_id', as: 'movements' });
FinancialMovement.belongsTo(Transfer, { foreignKey: 'transfer_id', as: 'transfer' });

User.hasMany(RecurringExpense, { foreignKey: 'user_id', as: 'recurringExpenses' });
RecurringExpense.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
Account.hasMany(RecurringExpense, { foreignKey: 'account_id', as: 'recurringExpenses' });
RecurringExpense.belongsTo(Account, { foreignKey: 'account_id', as: 'account' });
Category.hasMany(RecurringExpense, { foreignKey: 'category_id', as: 'recurringExpenses' });
RecurringExpense.belongsTo(Category, { foreignKey: 'category_id', as: 'category' });

User.hasMany(CreditCard, { foreignKey: 'user_id', as: 'creditCards' });
CreditCard.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
Account.hasMany(CreditCard, { foreignKey: 'account_id', as: 'creditCards' });
CreditCard.belongsTo(Account, { foreignKey: 'account_id', as: 'paymentAccount' });

User.hasMany(Purchase, { foreignKey: 'user_id', as: 'purchases' });
Purchase.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
CreditCard.hasMany(Purchase, { foreignKey: 'credit_card_id', as: 'purchases' });
Purchase.belongsTo(CreditCard, { foreignKey: 'credit_card_id', as: 'creditCard' });

User.hasMany(Invoice, { foreignKey: 'user_id', as: 'invoices' });
Invoice.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
CreditCard.hasMany(Invoice, { foreignKey: 'credit_card_id', as: 'invoices' });
Invoice.belongsTo(CreditCard, { foreignKey: 'credit_card_id', as: 'creditCard' });

Purchase.hasMany(Installment, { foreignKey: 'purchase_id', as: 'installments' });
Installment.belongsTo(Purchase, { foreignKey: 'purchase_id', as: 'purchase' });
Invoice.hasMany(Installment, { foreignKey: 'invoice_id', as: 'installments' });
Installment.belongsTo(Invoice, { foreignKey: 'invoice_id', as: 'invoice' });

User.hasMany(Transfer, { foreignKey: 'user_id', as: 'transfers' });
Transfer.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
Account.hasMany(Transfer, { foreignKey: 'source_account_id', as: 'outgoingTransfers' });
Account.hasMany(Transfer, { foreignKey: 'destination_account_id', as: 'incomingTransfers' });
Transfer.belongsTo(Account, { foreignKey: 'source_account_id', as: 'sourceAccount' });
Transfer.belongsTo(Account, { foreignKey: 'destination_account_id', as: 'destinationAccount' });

User.hasMany(FinancialGoal, { foreignKey: 'user_id', as: 'goals' });
FinancialGoal.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
FinancialGoal.hasMany(GoalContribution, { foreignKey: 'goal_id', as: 'contributions' });
GoalContribution.belongsTo(FinancialGoal, { foreignKey: 'goal_id', as: 'goal' });

User.hasMany(Budget, { foreignKey: 'user_id', as: 'budgets' });
Budget.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
Budget.hasMany(BudgetCategory, { foreignKey: 'budget_id', as: 'categories' });
BudgetCategory.belongsTo(Budget, { foreignKey: 'budget_id', as: 'budget' });
Category.hasMany(BudgetCategory, { foreignKey: 'category_id', as: 'budgetCategories' });
BudgetCategory.belongsTo(Category, { foreignKey: 'category_id', as: 'category' });

User.hasMany(PasswordReset, { foreignKey: 'user_id', as: 'passwordResets' });
PasswordReset.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

module.exports = db;
