const express = require('express');
const { body } = require('express-validator');
const authenticate = require('../middlewares/auth');
const validate = require('../middlewares/validate');
const controller = require('../controllers/accountController');

const router = express.Router();
router.use(authenticate);

router.get('/', controller.list);
router.post('/', validate([
  body('name').trim().notEmpty().withMessage('Informe o nome da conta.'),
  body('type').isIn(['checking', 'savings', 'cash', 'investment']).withMessage('Tipo de conta inválido.'),
  body('initial_balance').optional().isFloat({ min: 0 }).withMessage('Saldo inicial inválido.'),
]), controller.create);
router.get('/:id', controller.get);
router.put('/:id', validate([
  body('name').optional().trim().notEmpty(),
  body('type').optional().isIn(['checking', 'savings', 'cash', 'investment']),
  body('initial_balance').optional().isFloat({ min: 0 }),
]), controller.update);
router.delete('/:id', controller.remove);
router.get('/:id/balance', controller.balance);

module.exports = router;
