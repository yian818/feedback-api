const { AppError } = require('./errorHandler');

const ADMIN_TOKEN = 'admin-secret-token-12345';

const checkAdminPermission = (req, res, next) => {
  const adminToken = req.headers['x-admin-token'];
  
  if (!adminToken) {
    throw new AppError('Missing admin token', 401);
  }
  
  if (adminToken !== ADMIN_TOKEN) {
    throw new AppError('Invalid admin token', 403);
  }
  
  next();
};

module.exports = {
  checkAdminPermission
};
