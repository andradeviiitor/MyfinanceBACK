const { Account, Transaction, FinancialMovement } = require('../models');

exports.list = async (req, res, next) => {
  try {
    const accounts = await Account.findAll({ where: { user_id: req.user.id }, order: [['name', 'ASC']] });
    res.json({ accounts });
  } catch (error) { next(error); }
};

exports.create = async (req, res, next) => {
  try {
    const account = await Account.create({
      user_id: req.user.id,
      name: req.body.name,
      type: req.body.type,
      institution: req.body.institution || null,
      initial_balance: req.body.initial_balance || 0,
      status: 'active',
    });
    res.status(201).json({ account });
  } catch (error) { next(error); }
};

exports.get = async (req, res, next) => {
  try {
    const account = await Account.findOne({ where: { id: req.params.id, user_id: req.user.id } });
    if (!account) return res.status(404).json({ error: 'Conta não encontrada.' });
    res.json({ account });
  } catch (error) { next(error); }
};

exports.update = async (req, res, next) => {
  try {
    const account = await Account.findOne({ where: { id: req.params.id, user_id: req.user.id } });
    if (!account) return res.status(404).json({ error: 'Conta não encontrada.' });
    await account.update(req.body);
    res.json({ account });
  } catch (error) { next(error); }
};

exports.remove = async (req, res, next) => {
  try {
    const account = await Account.findOne({ where: { id: req.params.id, user_id: req.user.id } });
    if (!account) return res.status(404).json({ error: 'Conta não encontrada.' });

    const hasMovements = await Transaction.count({ where: { account_id: account.id } }) || await FinancialMovement.count({ where: { account_id: account.id } });
    if (hasMovements) {
      await account.update({ status: 'inactive' });
      return res.json({ account, message: 'Conta desativada porque possui movimentações.' });
    }

    await account.destroy();
    res.status(204).send();
  } catch (error) { next(error); }
};

exports.balance = async (req, res, next) => {
  try {
    const account = await Account.findOne({ where: { id: req.params.id, user_id: req.user.id } });
    if (!account) return res.status(404).json({ error: 'Conta não encontrada.' });

    const movements = await FinancialMovement.findAll({
      where: { account_id: account.id, user_id: req.user.id },
      attributes: ['type', 'amount'],
    });

    let balance = Number(account.initial_balance);
    for (const movement of movements) {
      if (['credit', 'income', 'transfer_in'].includes(movement.type)) balance += Number(movement.amount);
      if (['debit', 'expense', 'transfer_out'].includes(movement.type)) balance -= Number(movement.amount);
    }

    res.json({ balance: balance.toFixed(2) });
  } catch (error) { next(error); }
};
