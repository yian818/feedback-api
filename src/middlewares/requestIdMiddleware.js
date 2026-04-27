const crypto = require('crypto');

const generateRequestId = () => {
  return crypto.randomUUID();
};

const requestIdMiddleware = (req, res, next) => {
  const requestId = req.headers['x-request-id'] || generateRequestId();
  
  req.requestId = requestId;
  res.setHeader('X-Request-ID', requestId);
  
  const originalConsoleLog = console.log;
  const originalConsoleError = console.error;
  
  console.log = (...args) => {
    originalConsoleLog(`[RequestID: ${requestId}]`, ...args);
  };
  
  console.error = (...args) => {
    originalConsoleError(`[RequestID: ${requestId}]`, ...args);
  };
  
  next();
  
  console.log = originalConsoleLog;
  console.error = originalConsoleError;
};

module.exports = requestIdMiddleware;
