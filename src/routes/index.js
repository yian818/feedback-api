const express = require('express');
const router = express.Router();
const feedbackRoutes = require('./feedbackRoutes');
const responseFormatter = require('../utils/responseFormatter');

router.use('/feedbacks', feedbackRoutes);

router.get('/health', (req, res) => {
  const healthData = {
    status: 'healthy',
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'development',
    timestamp: Date.now()
  };
  res.json(responseFormatter.success(healthData, 'API is running'));
});

module.exports = router;
