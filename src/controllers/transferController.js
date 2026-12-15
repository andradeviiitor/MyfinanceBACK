const { sequelize, Transfer, Account, FinancialMovement } = require('../models');

exports.list = async (req, res, next) => {
  try {
    const transfers = await Transfer.findAll({
      where: { user_id: req.user.id },
      include: [
        { model: Account, as: 'sourceAccount', attributes: ['id', 'name'] },
        { model: Account, as: 'destinationAccount', attributes: ['id', 'name'] },
      ],
      order: [['transfer_date', 'DESC']],
    });
    res.json({ transfers });
  } catch (error) { next(error); }
};

exports.create = async (req, res, next) => {
  try {
    if (String(req.body.source_account_id) === String(req.body.destination_account_id)) {
      return res.status(400).json({ error: 'As contas devem ser diferentes.' });
    }

    const result = await sequelize.transaction(async (transaction) => {
      const source = await Account.findOne({
        where: { id: req.body.source_account_id, user_id: req.user.id, status: 'active' },
        transaction,
        lock: transaction.LOCK.UPDATE,
      });
      const destination = await Account.findOne({
        where: { id: req.body.destination_account_id, user_id: req.user.id, status: 'active' },
        transaction,
        lock: transaction.LOCK.UPDATE,
      });
      if (!source || !destination) throw Object.assign(new Error('Conta de origem ou destino não encontrada.'), { status: 404 });

      const transfer = await Transfer.create({
        user_id: req.user.id,
        source_account_id: source.id,
        destination_account_id: destination.id,
        amount: req.body.amount,
        transfer_date: req.body.transfer_date || new Date(),
        description: req.body.description || null,
        status: 'completed',
      }, { transaction });

      await FinancialMovement.bulkCreate([
        { user_id: req.user.id, account_id: source.id, transaction_id: null, transfer_id: transfer.id, type: 'transfer_out', amount: req.body.amount, movement_date: req.body.transfer_date || new Date(), description: req.body.description || null },
        { user_id: req.user.id, account_id: destination.id, transaction_id: null, transfer_id: transfer.id, type: 'transfer_in', amount: req.body.amount, movement_date: req.body.transfer_date || new Date(), description: req.body.description || null },
      ], { transaction });

      return transfer;
    });

    res.status(201).json({ transfer: result });
  } catch (error) { next(error); }
};

exports.cancel = async (req, res, next) => {
  try {
    await sequelize.transaction(async (transaction) => {
      const transfer = await Transfer.findOne({
        where: { id: req.params.id, user_id: req.user.id },
        transaction,
        lock: transaction.LOCK.UPDATE,
      });
      if (!transfer) throw Object.assign(new Error('Transferência não encontrada.'), { status: 404 });
      await FinancialMovement.destroy({ where: { transfer_id: transfer.id, user_id: req.user.id }, transaction });
      await transfer.update({ status: 'cancelled' }, { transaction });
    });
    res.json({ message: 'Transferência cancelada.' });
  } catch (error) { next(error); }
};
