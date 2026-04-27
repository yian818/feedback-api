const express = require('express');
const router = express.Router();
const feedbackController = require('../controllers/feedbackController');
const validationRules = require('../utils/validationRules');
const validate = require('../middlewares/validationMiddleware');
const { checkAdminPermission } = require('../middlewares/authMiddleware');

router.post('/', 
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
  validationRules.feedbackId, 
  validate, 
  feedbackController.markFeedbackAsProcessed
);

module.exports = router;
