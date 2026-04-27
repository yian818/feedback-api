const { AppError } = require('./errorHandler');

const ADMIN_TOKEN = 'admin-secret-token-12345';

const checkAdminPermission = (req, res, next) => {
  const adminToken = req.headers['x-admin-token'];
  
  if (!adminToken) {
    throw new AppError('权限验证失败：缺少管理员令牌，请在请求头中添加 x-admin-token', 401);
  }
  
  if (adminToken !== ADMIN_TOKEN) {
    throw new AppError('权限验证失败：管理员令牌无效，请检查令牌是否正确', 403);
  }
  
  next();
};

module.exports = {
  checkAdminPermission
};
