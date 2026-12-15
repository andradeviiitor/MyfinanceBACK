const express = require('express');
const { body } = require('express-validator');
const validate = require('../middlewares/validate');
const authenticate = require('../middlewares/auth');
const controller = require('../controllers/authController');

const router = express.Router();

router.post('/register', validate([
  body('name').trim().notEmpty().withMessage('Informe o nome.'),
  body('email').isEmail().normalizeEmail().withMessage('Informe um e-mail válido.'),
  body('password').isLength({ min: 8 }).withMessage('A senha deve ter pelo menos 8 caracteres.'),
]), controller.register);

router.post('/login', validate([
  body('email').isEmail().normalizeEmail().withMessage('Informe um e-mail válido.'),
  body('password').notEmpty().withMessage('Informe a senha.'),
]), controller.login);

router.post('/forgot-password', validate([
  body('email').isEmail().normalizeEmail().withMessage('Informe um e-mail válido.'),
]), controller.forgotPassword);

router.post('/reset-password', validate([
  body('token').notEmpty().withMessage('Informe o token.'),
  body('password').isLength({ min: 8 }).withMessage('A senha deve ter pelo menos 8 caracteres.'),
]), controller.resetPassword);

router.get('/me', authenticate, controller.me);

module.exports = router;
