const { AppError } = require('./errorHandler');

const requestCache = new Map();
const DEFAULT_WINDOW_MS = 1000;
const MAX_REQUESTS_PER_WINDOW = 5;
const DUPLICATE_SUBMIT_WINDOW_MS = 3000;

const generateRequestKey = (req) => {
  const { method, originalUrl, ip, body } = req;
  const bodyString = body ? JSON.stringify(body) : '';
  return `${method}:${originalUrl}:${ip}:${bodyString}`;
};

const cleanupExpiredEntries = () => {
  const now = Date.now();
  for (const [key, data] of requestCache.entries()) {
    if (data.expireTime < now) {
      requestCache.delete(key);
    }
  }
};

setInterval(cleanupExpiredEntries, 60000);

const preventDuplicateSubmit = (options = {}) => {
  const windowMs = options.windowMs || DUPLICATE_SUBMIT_WINDOW_MS;
  const message = options.message || '请勿重复提交，请稍后再试';

  return (req, res, next) => {
    if (req.method !== 'POST' && req.method !== 'PUT' && req.method !== 'DELETE') {
      return next();
    }

    const key = generateRequestKey(req);
    const now = Date.now();

    if (requestCache.has(key)) {
      const { expireTime } = requestCache.get(key);
      if (now < expireTime) {
        const remainingTime = Math.ceil((expireTime - now) / 1000);
        throw new AppError(`${message}（剩余等待时间：${remainingTime}秒）`, 429);
      } else {
        requestCache.delete(key);
      }
    }

    requestCache.set(key, {
      expireTime: now + windowMs,
      createdAt: now
    });

    next();
  };
};

const rateLimit = (options = {}) => {
  const windowMs = options.windowMs || DEFAULT_WINDOW_MS;
  const maxRequests = options.maxRequests || MAX_REQUESTS_PER_WINDOW;
  const message = options.message || '请求过于频繁，请稍后再试';

  const requestTracker = new Map();

  return (req, res, next) => {
    const key = `${req.ip}:${req.method}:${req.path}`;
    const now = Date.now();
    const windowStart = now - windowMs;

    let requestHistory = requestTracker.get(key) || [];
    requestHistory = requestHistory.filter(time => time > windowStart);

    if (requestHistory.length >= maxRequests) {
      const oldestRequest = requestHistory[0];
      const remainingTime = Math.ceil((oldestRequest + windowMs - now) / 1000);
      throw new AppError(`${message}（剩余等待时间：${remainingTime}秒）`, 429);
    }

    requestHistory.push(now);
    requestTracker.set(key, requestHistory);

    const cleanupKeys = [...requestTracker.keys()];
    cleanupKeys.forEach(k => {
      const history = requestTracker.get(k);
      if (history && history.every(time => time < windowStart)) {
        requestTracker.delete(k);
      }
    });

    next();
  };
};

const globalRateLimit = rateLimit({
  windowMs: 1000,
  maxRequests: 10,
  message: '服务器繁忙，请稍后再试'
});

module.exports = {
  preventDuplicateSubmit,
  rateLimit,
  globalRateLimit
};
