const express = require('express');
const { body } = require('express-validator');
const authenticate = require('../middlewares/auth');
const validate = require('../middlewares/validate');
const controller = require('../controllers/transactionController');

const router = express.Router();
router.use(authenticate);

router.get('/', controller.list);
router.post('/', validate([
  body('account_id').isInt({ min: 1 }).withMessage('Conta inválida.'),
  body('category_id').isInt({ min: 1 }).withMessage('Categoria inválida.'),
  body('type').isIn(['income', 'expense']).withMessage('Tipo inválido.'),
  body('description').trim().notEmpty().withMessage('Informe a descrição.'),
  body('amount').isFloat({ gt: 0 }).withMessage('O valor deve ser maior que zero.'),
  body('competence_date').isISO8601().withMessage('Data de competência inválida.'),
  body('due_date').optional({ checkFalsy: true }).isISO8601(),
]), controller.create);
router.get('/:id', controller.get);
router.put('/:id', controller.update);
router.delete('/:id', controller.cancel);
router.patch('/:id/pay', validate([
  body('payment_date').optional({ checkFalsy: true }).isISO8601(),
]), controller.pay);
router.patch('/:id/receive', validate([
  body('payment_date').optional({ checkFalsy: true }).isISO8601(),
]), controller.receive);

module.exports = router;
