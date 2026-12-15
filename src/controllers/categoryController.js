const { Category } = require('../models');

exports.list = async (req, res, next) => {
  try {
    const categories = await Category.findAll({
      where: { status: 'active' },
      // Removemos user_id de forma segura no controlador: globais ou próprias.
    });
    res.json({ categories: categories.filter((item) => item.user_id == null || String(item.user_id) === String(req.user.id)) });
  } catch (error) { next(error); }
};

exports.create = async (req, res, next) => {
  try {
    const category = await Category.create({
      user_id: req.user.id,
      name: req.body.name,
      type: req.body.type,
      color: req.body.color || null,
      icon: req.body.icon || null,
      is_default: false,
      status: 'active',
    });
    res.status(201).json({ category });
  } catch (error) { next(error); }
};

exports.update = async (req, res, next) => {
  try {
    const category = await Category.findOne({ where: { id: req.params.id, user_id: req.user.id, is_default: false } });
    if (!category) return res.status(404).json({ error: 'Categoria não encontrada ou é padrão.' });
    await category.update(req.body);
    res.json({ category });
  } catch (error) { next(error); }
};

exports.remove = async (req, res, next) => {
  try {
    const category = await Category.findOne({ where: { id: req.params.id, user_id: req.user.id, is_default: false } });
    if (!category) return res.status(404).json({ error: 'Categoria não encontrada ou é padrão.' });
    await category.update({ status: 'inactive' });
    res.json({ category });
  } catch (error) { next(error); }
};
