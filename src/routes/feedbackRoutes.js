const express = require('express');
const router = express.Router();
const feedbackController = require('../controllers/feedbackController');
const validationRules = require('../utils/validationRules');
const validate = require('../middlewares/validationMiddleware');
const { checkAdminPermission } = require('../middlewares/authMiddleware');
const { preventDuplicateSubmit } = require('../middlewares/rateLimitMiddleware');

router.post('/', 
  preventDuplicateSubmit({
    windowMs: 3000,
    message: '您提交的反馈过于频繁，请等待3秒后再试'
  }),
  validationRules.createFeedback, 
  validate, 
  feedbackController.createFeedback
);

router.get('/', 
  feedbackController.getAllFeedbacks
);

router.get('/:id', 
  validationRules.feedbackId, 
  validate, 
  feedbackController.getFeedbackById
);

router.delete('/:id', 
  checkAdminPermission,
  validationRules.feedbackId, 
  validate, 
  feedbackController.deleteFeedback
);

router.put('/:id/processed', 
  checkAdminPermission,
  preventDuplicateSubmit({
    windowMs: 1000,
    message: '操作过于频繁，请稍后再试'
  }),
  validationRules.feedbackId, 
  validate, 
  feedbackController.markFeedbackAsProcessed
);

module.exports = router;
