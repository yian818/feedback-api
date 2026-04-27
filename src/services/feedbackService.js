const feedbackModel = require('../models/feedbackModel');
const { AppError } = require('../middlewares/errorHandler');

const feedbackService = {
  createFeedback: async (feedbackData) => {
    return feedbackModel.create(feedbackData);
  },

  getAllFeedbacks: async () => {
    return feedbackModel.findAll();
  },

  getFeedbackById: async (id) => {
    const feedback = feedbackModel.findById(id);
    if (!feedback) {
      throw new AppError(`反馈信息不存在（ID: ${id}），请检查ID是否正确`, 404);
    }
    return feedback;
  },

  deleteFeedback: async (id) => {
    const deletedFeedback = feedbackModel.delete(id);
    if (!deletedFeedback) {
      throw new AppError(`删除失败，反馈信息不存在（ID: ${id}）`, 404);
    }
    return deletedFeedback;
  },

  markFeedbackAsProcessed: async (id) => {
    const feedback = feedbackModel.findById(id);
    if (!feedback) {
      throw new AppError(`操作失败，反馈信息不存在（ID: ${id}）`, 404);
    }
    if (feedback.isProcessed) {
      throw new AppError(`该反馈已标记为已处理，无需重复操作（ID: ${id}）`, 400);
    }
    const processedFeedback = feedbackModel.markAsProcessed(id);
    return processedFeedback;
  }
};

module.exports = feedbackService;
