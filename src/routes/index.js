const express = require('express');
const router = express.Router();
const feedbackRoutes = require('./feedbackRoutes');

router.use('/feedbacks', feedbackRoutes);

router.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'API is running',
    timestamp: new Date().toISOString()
  });
});

module.exports = router;
