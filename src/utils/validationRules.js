const { body, param } = require('express-validator');

const validationRules = {
  createFeedback: [
    body('title')
      .exists().withMessage('标题字段不存在')
      .notEmpty().withMessage('标题不能为空')
      .isString().withMessage('标题必须是字符串')
      .trim()
      .isLength({ min: 1, max: 200 }).withMessage('标题长度应在1-200个字符之间'),
    
    body('content')
      .exists().withMessage('内容字段不存在')
      .notEmpty().withMessage('内容不能为空')
      .isString().withMessage('内容必须是字符串')
      .trim()
      .isLength({ min: 1, max: 2000 }).withMessage('内容长度应在1-2000个字符之间'),
    
    body('email')
      .exists().withMessage('邮箱字段不存在')
      .notEmpty().withMessage('邮箱不能为空')
      .isEmail().withMessage('请输入有效的邮箱地址')
      .normalizeEmail()
      .isLength({ max: 100 }).withMessage('邮箱长度不能超过100个字符')
  ],

  feedbackId: [
    param('id')
      .exists().withMessage('反馈ID参数不存在')
      .notEmpty().withMessage('反馈ID不能为空')
      .isInt({ min: 1 }).withMessage('反馈ID必须是正整数')
  ]
};

module.exports = validationRules;
