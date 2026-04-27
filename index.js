const app = require('./src/app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`API endpoints:`);
  console.log(`  - POST   /api/feedbacks      - Submit feedback`);
  console.log(`  - GET    /api/feedbacks      - Get all feedbacks`);
  console.log(`  - GET    /api/feedbacks/:id  - Get feedback by ID`);
  console.log(`  - DELETE /api/feedbacks/:id  - Delete feedback`);
  console.log(`  - PUT    /api/feedbacks/:id/processed - Mark as processed`);
  console.log(`  - GET    /api/health          - Health check`);
});
