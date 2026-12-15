const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const { sequelize, User, PasswordReset } = require('../models');

function signToken(user) {
  return jwt.sign(
    { id: String(user.id), role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
}

exports.register = async (req, res, next) => {
  try {
    const existing = await User.findOne({ where: { email: req.body.email.toLowerCase() } });
    if (existing) {
      return res.status(409).json({ error: 'Este e-mail já está em uso.' });
    }

    const password = await bcrypt.hash(req.body.password, 12);
    const user = await User.create({
      name: req.body.name,
      email: req.body.email.toLowerCase(),
      password,
      phone: req.body.phone || null,
      birth_date: req.body.birth_date || null,
      role: 'user',
      status: 'active',
    });

    const token = signToken(user);
    return res.status(201).json({
      token,
      user: { id: String(user.id), name: user.name, email: user.email, role: user.role, status: user.status },
    });
  } catch (error) {
    return next(error);
  }
};

exports.login = async (req, res, next) => {
  try {
    const user = await User.findOne({ where: { email: req.body.email.toLowerCase() } });
    if (!user || !(await bcrypt.compare(req.body.password, user.password))) {
      return res.status(401).json({ error: 'E-mail ou senha inválidos.' });
    }
    if (user.status !== 'active') {
      return res.status(403).json({ error: 'Esta conta está desativada.' });
    }

    const token = signToken(user);
    return res.json({
      token,
      user: { id: String(user.id), name: user.name, email: user.email, role: user.role, status: user.status },
    });
  } catch (error) {
    return next(error);
  }
};

exports.me = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.user.id, {
      attributes: ['id', 'name', 'email', 'phone', 'birth_date', 'role', 'status', 'created_at'],
    });
    if (!user) return res.status(404).json({ error: 'Usuário não encontrado.' });
    return res.json({ user });
  } catch (error) {
    return next(error);
  }
};

exports.forgotPassword = async (req, res, next) => {
  try {
    const user = await User.findOne({ where: { email: req.body.email.toLowerCase() } });

    if (user) {
      const rawToken = crypto.randomBytes(32).toString('hex');
      const tokenHash = crypto.createHash('sha256').update(rawToken).digest('hex');
      await PasswordReset.create({
        user_id: user.id,
        token_hash: tokenHash,
        expires_at: new Date(Date.now() + 60 * 60 * 1000),
      });

      if (process.env.NODE_ENV !== 'production') {
        return res.json({ message: 'Solicitação registrada.', resetToken: rawToken });
      }
    }

    return res.json({ message: 'Se o e-mail existir, uma instrução foi enviada.' });
  } catch (error) {
    return next(error);
  }
};

exports.resetPassword = async (req, res, next) => {
  try {
    const tokenHash = crypto.createHash('sha256').update(req.body.token).digest('hex');
    const reset = await PasswordReset.findOne({
      where: { token_hash: tokenHash, used_at: null },
    });

    if (!reset || new Date(reset.expires_at) <= new Date()) {
      return res.status(400).json({ error: 'Token inválido ou expirado.' });
    }

    const password = await bcrypt.hash(req.body.password, 12);
    await sequelize.transaction(async (transaction) => {
      await User.update({ password }, { where: { id: reset.user_id }, transaction });
      await PasswordReset.update({ used_at: new Date() }, { where: { id: reset.id }, transaction });
    });

    return res.json({ message: 'Senha redefinida com sucesso.' });
  } catch (error) {
    return next(error);
  }
};
