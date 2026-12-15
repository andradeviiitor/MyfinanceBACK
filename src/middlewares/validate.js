const { validationResult } = require('express-validator');

module.exports = function validate(validations) {
  return [...validations, (req, res, next) => {
    const result = validationResult(req);

    if (!result.isEmpty()) {
      return res.status(400).json({
        error: 'Dados inválidos.',
        details: result.array().map((item) => ({ field: item.path, message: item.msg })),
      });
    }

    return next();
  }];
};
