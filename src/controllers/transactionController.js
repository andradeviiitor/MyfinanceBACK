const { sequelize, Transaction, Account, Category, FinancialMovement } = require('../models');
const { Op } = require('sequelize');

function ensureOwnership(resource, userId) {
  if (!resource || String(resource.user_id) !== String(userId)) {
    const error = new Error('Registro não encontrado.');
    error.status = 404;
    throw error;
  }
}

exports.list = async (req, res, next) => {
  try {
    const where = { user_id: req.user.id };
    if (req.query.type) where.type = req.query.type;
    if (req.query.status) where.status = req.query.status;
    if (req.query.account_id) where.account_id = req.query.account_id;
    if (req.query.category_id) where.category_id = req.query.category_id;
    if (req.query.start_date || req.query.end_date) {
      where.competence_date = {};
      if (req.query.start_date) where.competence_date[Op.gte] = req.query.start_date;
      if (req.query.end_date) where.competence_date[Op.lte] = req.query.end_date;
    }

    const transactions = await Transaction.findAll({
      where,
      include: [
        { model: Account, as: 'account', attributes: ['id', 'name'] },
        { model: Category, as: 'category', attributes: ['id', 'name', 'type'] },
      ],
      order: [['competence_date', 'DESC'], ['id', 'DESC']],
    });
    res.json({ transactions });
  } catch (error) { next(error); }
};

exports.create = async (req, res, next) => {
  try {
    const account = await Account.findOne({ where: { id: req.body.account_id, user_id: req.user.id, status: 'active' } });
    if (!account) return res.status(404).json({ error: 'Conta não encontrada.' });

    const category = await Category.findOne({
      where: { id: req.body.category_id, type: req.body.type, status: 'active' },
    });
    if (!category || (category.user_id && String(category.user_id) !== String(req.user.id))) {
      return res.status(404).json({ error: 'Categoria não encontrada.' });
    }

    const transaction = await Transaction.create({
      user_id: req.user.id,
      account_id: account.id,
      category_id: category.id,
      type: req.body.type,
      description: req.body.description,
      amount: req.body.amount,
      competence_date: req.body.competence_date,
      due_date: req.body.due_date || null,
      payment_date: null,
      status: 'pending',
      notes: req.body.notes || null,
    });

    res.status(201).json({ transaction });
  } catch (error) { next(error); }
};

exports.get = async (req, res, next) => {
  try {
    const transaction = await Transaction.findOne({
      where: { id: req.params.id, user_id: req.user.id },
      include: [{ model: Account, as: 'account' }, { model: Category, as: 'category' }],
    });
    ensureOwnership(transaction, req.user.id);
    res.json({ transaction });
  } catch (error) { next(error); }
};

exports.update = async (req, res, next) => {
  try {
    const transaction = await Transaction.findOne({ where: { id: req.params.id, user_id: req.user.id } });
    ensureOwnership(transaction, req.user.id);
    if (transaction.status === 'paid') return res.status(400).json({ error: 'Lançamento pago não pode ser editado diretamente.' });

    await transaction.update(req.body);
    res.json({ transaction });
  } catch (error) { next(error); }
};

exports.cancel = async (req, res, next) => {
  try {
    await sequelize.transaction(async (transaction) => {
      const record = await Transaction.findOne({
        where: { id: req.params.id, user_id: req.user.id },
        transaction,
        lock: transaction.LOCK.UPDATE,
      });
      ensureOwnership(record, req.user.id);

      if (record.status === 'paid') {
        await FinancialMovement.destroy({ where: { transaction_id: record.id, user_id: req.user.id }, transaction });
      }
      await record.update({ status: 'cancelled', payment_date: null }, { transaction });
    });

    const transaction = await Transaction.findByPk(req.params.id);
    res.json({ transaction });
  } catch (error) { next(error); }
};

exports.pay = async (req, res, next) => {
  try {
    let result;
    await sequelize.transaction(async (transaction) => {
      const record = await Transaction.findOne({
        where: { id: req.params.id, user_id: req.user.id },
        transaction,
        lock: transaction.LOCK.UPDATE,
      });
      ensureOwnership(record, req.user.id);
      if (record.type !== 'expense') throw Object.assign(new Error('Use o recebimento para receitas.'), { status: 400 });
      if (record.status === 'paid') throw Object.assign(new Error('Despesa já paga.'), { status: 409 });

      const movementCount = await FinancialMovement.count({ where: { transaction_id: record.id }, transaction });
      if (movementCount === 0) {
        await FinancialMovement.create({
          user_id: record.user_id,
          account_id: record.account_id,
          transaction_id: record.id,
          transfer_id: null,
          type: 'expense',
          amount: record.amount,
          movement_date: req.body.payment_date || new Date(),
          description: record.description,
        }, { transaction });
      }

      await record.update({ status: 'paid', payment_date: req.body.payment_date || new Date().toISOString().slice(0, 10) }, { transaction });
      result = record;
    });
    res.json({ transaction: result });
  } catch (error) { next(error); }
};

exports.receive = async (req, res, next) => {
  try {
    let result;
    await sequelize.transaction(async (transaction) => {
      const record = await Transaction.findOne({
        where: { id: req.params.id, user_id: req.user.id },
        transaction,
        lock: transaction.LOCK.UPDATE,
      });
      ensureOwnership(record, req.user.id);
      if (record.type !== 'income') throw Object.assign(new Error('Use o pagamento para despesas.'), { status: 400 });
      if (record.status === 'paid') throw Object.assign(new Error('Receita já recebida.'), { status: 409 });

      const movementCount = await FinancialMovement.count({ where: { transaction_id: record.id }, transaction });
      if (movementCount === 0) {
        await FinancialMovement.create({
          user_id: record.user_id,
          account_id: record.account_id,
          transaction_id: record.id,
          transfer_id: null,
          type: 'income',
          amount: record.amount,
          movement_date: req.body.payment_date || new Date(),
          description: record.description,
        }, { transaction });
      }

      await record.update({ status: 'paid', payment_date: req.body.payment_date || new Date().toISOString().slice(0, 10) }, { transaction });
      result = record;
    });
    res.json({ transaction: result });
  } catch (error) { next(error); }
};
