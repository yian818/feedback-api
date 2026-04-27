const { body, param } = require('express-validator');

const validationRules = {
  createFeedback: [
    body('title')
      .notEmpty().withMessage('标题不能为空')
      .isString().withMessage('标题必须是字符串')
      .isLength({ min: 1, max: 200 }).withMessage('标题长度应在1-200个字符之间'),
    
    body('content')
      .notEmpty().withMessage('内容不能为空')
      .isString().withMessage('内容必须是字符串')
      .isLength({ min: 1, max: 2000 }).withMessage('内容长度应在1-2000个字符之间'),
    
    body('email')
      .notEmpty().withMessage('邮箱不能为空')
      .isEmail().withMessage('请输入有效的邮箱地址')
      .isLength({ max: 100 }).withMessage('邮箱长度不能超过100个字符')
  ],

  feedbackId: [
    param('id')
      .notEmpty().withMessage('反馈ID不能为空')
      .isInt({ min: 1 }).withMessage('反馈ID必须是正整数')
  ]
};

module.exports = validationRules;
