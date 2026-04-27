const express = require('express');
const cors = require('cors');
const routes = require('./routes');
const requestLogger = require('./middlewares/requestLogger');
const { errorHandler } = require('./middlewares/errorHandler');
const { AppError } = require('./middlewares/errorHandler');
const { globalRateLimit } = require('./middlewares/rateLimitMiddleware');
const requestIdMiddleware = require('./middlewares/requestIdMiddleware');

const app = express();

app.set('trust proxy', 1);

app.use(requestIdMiddleware);

app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'x-admin-token', 'x-request-id'],
  credentials: true
}));

app.use((req, res, next) => {
  const allowedMethods = ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'HEAD'];
  if (!allowedMethods.includes(req.method)) {
    throw new AppError(`不支持的请求方法: ${req.method}`, 405);
  }
  next();
});

app.use(express.json({
  limit: '10kb',
  strict: true,
  type: 'application/json'
}));

app.use(express.urlencoded({
  extended: true,
  limit: '10kb'
}));

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return next(new AppError('请求体格式错误，请检查JSON格式是否正确', 400));
  }
  if (err.type === 'entity.too.large') {
    return next(new AppError('请求体过大，最大支持10KB', 413));
  }
  next(err);
});

app.use(globalRateLimit);

app.use(requestLogger);

app.use('/api', routes);

app.use('*', (req, res, next) => {
  next(new AppError(`请求的接口不存在: ${req.method} ${req.originalUrl}，请检查URL是否正确`, 404));
});

app.use(errorHandler);

module.exports = app;
