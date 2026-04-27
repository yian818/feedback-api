const errorHandler = (err, req, res, next) => {
  console.error('\n========== ERROR DETAILS ==========');
  console.error('Timestamp:', new Date().toISOString());
  console.error('Request:', req.method, req.originalUrl);
  console.error('IP:', req.ip);
  console.error('Error:', err.message);
  console.error('Stack:', err.stack);
  console.error('====================================\n');

  let statusCode = 500;
  let message = 'Internal Server Error';
  let errors = null;

  if (err.isOperational) {
    statusCode = err.statusCode || 400;
    message = err.message || 'Bad Request';
    errors = err.errors || null;
  } else if (err.name === 'ValidationError') {
    statusCode = 400;
    message = 'Validation Error';
    errors = err.details || null;
  } else if (err.name === 'JsonWebTokenError') {
    statusCode = 401;
    message = 'Invalid token';
  } else if (err.name === 'TokenExpiredError') {
    statusCode = 401;
    message = 'Token expired';
  } else if (err.code === 'LIMIT_UNEXPECTED_FILE') {
    statusCode = 400;
    message = 'Unexpected file field';
  } else if (err.code === 'ENOENT') {
    statusCode = 404;
    message = 'Resource not found';
  } else if (err.code === 'ECONNREFUSED') {
    statusCode = 503;
    message = 'Service unavailable';
  } else if (err.status === 400) {
    statusCode = 400;
    message = err.message || 'Bad Request';
  } else if (err.status === 401) {
    statusCode = 401;
    message = err.message || 'Unauthorized';
  } else if (err.status === 403) {
    statusCode = 403;
    message = err.message || 'Forbidden';
  } else if (err.status === 404) {
    statusCode = 404;
    message = err.message || 'Not Found';
  }

  const isProduction = process.env.NODE_ENV === 'production';
  const response = {
    success: false,
    message,
    timestamp: new Date().toISOString()
  };

  if (errors) {
    response.errors = errors;
  }

  if (!isProduction && !err.isOperational) {
    response.stack = err.stack;
  }

  res.status(statusCode).json(response);
};

class AppError extends Error {
  constructor(message, statusCode = 400, errors = null) {
    super(message);
    this.statusCode = statusCode;
    this.errors = errors;
    this.isOperational = true;

    Error.captureStackTrace(this, this.constructor);
  }
}

const handleUnhandledRejection = (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
  process.exit(1);
};

const handleUncaughtException = (err) => {
  console.error('Uncaught Exception:', err);
  process.exit(1);
};

module.exports = {
  errorHandler,
  AppError,
  handleUnhandledRejection,
  handleUncaughtException
};
