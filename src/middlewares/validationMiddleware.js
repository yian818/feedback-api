const { validationResult } = require('express-validator');
const { AppError } = require('./errorHandler');

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const formattedErrors = errors.array().map(err => ({
      field: err.path,
      message: err.msg
    }));
    const errorMessages = formattedErrors.map(e => `${e.field}: ${e.message}`).join('；');
    throw new AppError(`参数验证失败：${errorMessages}`, 400, formattedErrors);
  }
  next();
};

module.exports = validate;
