const feedbackService = require('../services/feedbackService');
const responseFormatter = require('../utils/responseFormatter');
const { AppError } = require('../middlewares/errorHandler');

const feedbackController = {
  createFeedback: async (req, res, next) => {
    try {
      const { title, content, email } = req.body;
      const feedback = await feedbackService.createFeedback({ title, content, email });
      res.status(201).json(responseFormatter.success(feedback, '反馈提交成功', 201));
    } catch (error) {
      next(error);
    }
  },

  getAllFeedbacks: async (req, res, next) => {
    try {
      const feedbacks = await feedbackService.getAllFeedbacks();
      res.json(responseFormatter.success(feedbacks, '获取反馈列表成功'));
    } catch (error) {
      next(error);
    }
  },

  getFeedbackById: async (req, res, next) => {
    try {
      const { id } = req.params;
      const feedback = await feedbackService.getFeedbackById(id);
      res.json(responseFormatter.success(feedback, '获取反馈详情成功'));
    } catch (error) {
      next(error);
    }
  },

  deleteFeedback: async (req, res, next) => {
    try {
      const { id } = req.params;
      const deletedFeedback = await feedbackService.deleteFeedback(id);
      res.json(responseFormatter.success(deletedFeedback, '反馈删除成功'));
    } catch (error) {
      next(error);
    }
  },

  markFeedbackAsProcessed: async (req, res, next) => {
    try {
      const { id } = req.params;
      const processedFeedback = await feedbackService.markFeedbackAsProcessed(id);
      res.json(responseFormatter.success(processedFeedback, '反馈已标记为已处理'));
    } catch (error) {
      next(error);
    }
  }
};

module.exports = feedbackController;
