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
      throw new AppError('Feedback not found', 404);
    }
    return feedback;
  },

  deleteFeedback: async (id) => {
    const deletedFeedback = feedbackModel.delete(id);
    if (!deletedFeedback) {
      throw new AppError('Feedback not found', 404);
    }
    return deletedFeedback;
  },

  markFeedbackAsProcessed: async (id) => {
    const processedFeedback = feedbackModel.markAsProcessed(id);
    if (!processedFeedback) {
      throw new AppError('Feedback not found', 404);
    }
    return processedFeedback;
  }
};

module.exports = feedbackService;
