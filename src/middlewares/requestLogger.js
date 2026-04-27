const requestLogger = (req, res, next) => {
  const start = Date.now();
  const { method, originalUrl, ip, headers } = req;
  const timestamp = new Date().toISOString();

  const maskedHeaders = { ...headers };
  if (maskedHeaders['x-admin-token']) {
    maskedHeaders['x-admin-token'] = '***MASKED***';
  }
  if (maskedHeaders.authorization) {
    maskedHeaders.authorization = '***MASKED***';
  }

  console.log('\n========== INCOMING REQUEST ==========');
  console.log(`Timestamp: ${timestamp}`);
  console.log(`Method: ${method}`);
  console.log(`URL: ${originalUrl}`);
  console.log(`IP: ${ip}`);
  console.log(`Headers: ${JSON.stringify(maskedHeaders, null, 2)}`);

  if (Object.keys(req.query).length > 0) {
    console.log(`Query Params: ${JSON.stringify(req.query, null, 2)}`);
  }

  if (Object.keys(req.params).length > 0) {
    console.log(`URL Params: ${JSON.stringify(req.params, null, 2)}`);
  }

  if (req.body && Object.keys(req.body).length > 0) {
    const maskedBody = { ...req.body };
    if (maskedBody.password) {
      maskedBody.password = '***MASKED***';
    }
    if (maskedBody.token) {
      maskedBody.token = '***MASKED***';
    }
    console.log(`Body: ${JSON.stringify(maskedBody, null, 2)}`);
  }
  console.log('========================================\n');

  res.on('finish', () => {
    const duration = Date.now() - start;
    const statusCode = res.statusCode;
    const finishTimestamp = new Date().toISOString();

    console.log('\n========== RESPONSE ==========');
    console.log(`Timestamp: ${finishTimestamp}`);
    console.log(`Request: ${method} ${originalUrl}`);
    console.log(`Status Code: ${statusCode}`);
    console.log(`Duration: ${duration}ms`);
    console.log('================================\n');
  });

  next();
};

module.exports = requestLogger;
