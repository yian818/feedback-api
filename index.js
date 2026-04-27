const app = require('./src/app');
const { handleUnhandledRejection, handleUncaughtException } = require('./src/middlewares/errorHandler');

process.on('unhandledRejection', handleUnhandledRejection);
process.on('uncaughtException', handleUncaughtException);

const PORT = process.env.PORT || 3000;

let server = null;
let isShuttingDown = false;

const gracefulShutdown = (signal) => {
  if (isShuttingDown) {
    console.log(`\n[${new Date().toISOString}] Already shutting down, forcing exit...`);
    process.exit(1);
  }

  isShuttingDown = true;
  console.log(`\n[${new Date().toISOString}] Received ${signal}, starting graceful shutdown...`);

  if (server) {
    server.close(() => {
      console.log(`[${new Date().toISOString}] HTTP server closed`);
      console.log(`[${new Date().toISOString}] Graceful shutdown completed`);
      process.exit(0);
    });

    setTimeout(() => {
      console.log(`[${new Date().toISOString}] Force shutdown after 10 seconds timeout`);
      process.exit(1);
    }, 10000);
  } else {
    console.log(`[${new Date().toISOString}] No server running, exiting immediately`);
    process.exit(0);
  }
};

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));

process.on('exit', (code) => {
  console.log(`[${new Date().toISOString}] Process exiting with code ${code}`);
});

process.on('warning', (warning) => {
  console.warn(`[${new Date().toISOString}] Process warning:`, warning.message);
  console.warn('Stack:', warning.stack);
});

server = app.listen(PORT, () => {
  console.log(`\n========================================`);
  console.log(`  User Feedback API Server`);
  console.log(`========================================`);
  console.log(`Status: RUNNING`);
  console.log(`Port: ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`Start Time: ${new Date().toISOString()}`);
  console.log(`Process ID: ${process.pid}`);
  console.log(`========================================`);
  console.log(`\nAPI endpoints:`);
  console.log(`  - POST   /api/feedbacks      - Submit feedback`);
  console.log(`  - GET    /api/feedbacks      - Get all feedbacks`);
  console.log(`  - GET    /api/feedbacks/:id  - Get feedback by ID`);
  console.log(`  - DELETE /api/feedbacks/:id  - Delete feedback (requires admin token)`);
  console.log(`  - PUT    /api/feedbacks/:id/processed - Mark as processed (requires admin token)`);
  console.log(`  - GET    /api/health          - Health check`);
  console.log(`\nAdmin token for testing: admin-secret-token-12345`);
  console.log(`Set in headers: x-admin-token: admin-secret-token-12345`);
  console.log(`\n========================================`);
  console.log(`  Press Ctrl+C to stop the server`);
  console.log(`========================================\n`);
});

server.on('error', (error) => {
  console.error(`[${new Date().toISOString}] Server error:`, error);
  if (error.syscall !== 'listen') {
    throw error;
  }

  const bind = typeof PORT === 'string'
    ? 'Pipe ' + PORT
    : 'Port ' + PORT;

  switch (error.code) {
    case 'EACCES':
      console.error(`${bind} requires elevated privileges`);
      process.exit(1);
      break;
    case 'EADDRINUSE':
      console.error(`${bind} is already in use`);
      process.exit(1);
      break;
    default:
      throw error;
  }
});

server.on('listening', () => {
  const addr = server.address();
  const bind = typeof addr === 'string'
    ? 'pipe ' + addr
    : 'port ' + addr.port;
  console.log(`[${new Date().toISOString}] Server listening on ${bind}`);
});

module.exports = server;
