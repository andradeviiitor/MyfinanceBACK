const express = require('express');
const { body } = require('express-validator');
const authenticate = require('../middlewares/auth');
const validate = require('../middlewares/validate');
const controller = require('../controllers/transferController');

const router = express.Router();
router.use(authenticate);

router.get('/', controller.list);
router.post('/', validate([
  body('source_account_id').isInt({ min: 1 }).withMessage('Conta de origem inválida.'),
  body('destination_account_id').isInt({ min: 1 }).withMessage('Conta de destino inválida.'),
  body('amount').isFloat({ gt: 0 }).withMessage('O valor deve ser maior que zero.'),
  body('transfer_date').optional({ checkFalsy: true }).isISO8601(),
]), controller.create);
router.delete('/:id', controller.cancel);

module.exports = router;
