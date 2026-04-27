const feedbacks = [];
let nextId = 1;

class Feedback {
  constructor({ title, content, email }) {
    this.id = nextId++;
    this.title = title;
    this.content = content;
    this.email = email;
    this.isProcessed = false;
    this.createdAt = new Date();
    this.updatedAt = new Date();
    this.processedAt = null;
  }
}

const feedbackModel = {
  create: (feedbackData) => {
    const feedback = new Feedback(feedbackData);
    feedbacks.push(feedback);
    return feedback;
  },

  findAll: () => {
    return [...feedbacks];
  },

  findById: (id) => {
    return feedbacks.find(f => f.id === parseInt(id));
  },

  delete: (id) => {
    const index = feedbacks.findIndex(f => f.id === parseInt(id));
    if (index !== -1) {
      const deletedFeedback = feedbacks.splice(index, 1)[0];
      return deletedFeedback;
    }
    return null;
  },

  markAsProcessed: (id) => {
    const feedback = feedbacks.find(f => f.id === parseInt(id));
    if (feedback) {
      feedback.isProcessed = true;
      feedback.updatedAt = new Date();
      feedback.processedAt = new Date();
      return feedback;
    }
    return null;
  }
};

module.exports = feedbackModel;
