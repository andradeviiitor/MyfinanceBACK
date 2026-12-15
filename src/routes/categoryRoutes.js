const express = require('express');
const { body } = require('express-validator');
const authenticate = require('../middlewares/auth');
const validate = require('../middlewares/validate');
const controller = require('../controllers/categoryController');

const router = express.Router();
router.use(authenticate);

router.get('/', controller.list);
router.post('/', validate([
  body('name').trim().notEmpty().withMessage('Informe o nome da categoria.'),
  body('type').isIn(['income', 'expense']).withMessage('Tipo de categoria inválido.'),
]), controller.create);
router.put('/:id', validate([
  body('name').optional().trim().notEmpty(),
  body('type').optional().isIn(['income', 'expense']),
  body('status').optional().isIn(['active', 'inactive']),
]), controller.update);
router.delete('/:id', controller.remove);

module.exports = router;
