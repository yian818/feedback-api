const app = require('./src/app');
const { handleUnhandledRejection, handleUncaughtException } = require('./src/middlewares/errorHandler');

process.on('unhandledRejection', handleUnhandledRejection);
process.on('uncaughtException', handleUncaughtException);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`API endpoints:`);
  console.log(`  - POST   /api/feedbacks      - Submit feedback`);
  console.log(`  - GET    /api/feedbacks      - Get all feedbacks`);
  console.log(`  - GET    /api/feedbacks/:id  - Get feedback by ID`);
  console.log(`  - DELETE /api/feedbacks/:id  - Delete feedback (requires admin token)`);
  console.log(`  - PUT    /api/feedbacks/:id/processed - Mark as processed (requires admin token)`);
  console.log(`  - GET    /api/health          - Health check`);
  console.log(`\nAdmin token for testing: admin-secret-token-12345`);
  console.log(`Set in headers: x-admin-token: admin-secret-token-12345`);
});
