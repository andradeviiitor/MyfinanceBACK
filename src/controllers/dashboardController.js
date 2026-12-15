const { Op } = require('sequelize');
const { Account, Transaction, FinancialMovement } = require('../models');

exports.summary = async (req, res, next) => {
  try {
    const now = new Date();
    const month = Number(req.query.month || now.getMonth() + 1);
    const year = Number(req.query.year || now.getFullYear());
    const start = new Date(year, month - 1, 1);
    const end = new Date(year, month, 0, 23, 59, 59);

    const accounts = await Account.findAll({ where: { user_id: req.user.id, status: 'active' } });
    const movements = await FinancialMovement.findAll({
      where: { user_id: req.user.id, movement_date: { [Op.between]: [start, end] } },
    });

    let totalBalance = 0;
    for (const account of accounts) {
      const accountMovements = await FinancialMovement.findAll({ where: { user_id: req.user.id, account_id: account.id } });
      let balance = Number(account.initial_balance);
      for (const movement of accountMovements) {
        if (['credit', 'income', 'transfer_in'].includes(movement.type)) balance += Number(movement.amount);
        if (['debit', 'expense', 'transfer_out'].includes(movement.type)) balance -= Number(movement.amount);
      }
      totalBalance += balance;
    }

    let income = 0;
    let expenses = 0;
    for (const movement of movements) {
      if (movement.type === 'income') income += Number(movement.amount);
      if (movement.type === 'expense') expenses += Number(movement.amount);
    }

    const transactionsCount = await Transaction.count({
      where: { user_id: req.user.id, competence_date: { [Op.between]: [start, end] } },
    });

    res.json({
      month,
      year,
      totalBalance: totalBalance.toFixed(2),
      income: income.toFixed(2),
      expenses: expenses.toFixed(2),
      monthlyResult: (income - expenses).toFixed(2),
      transactionsCount,
    });
  } catch (error) { next(error); }
};
