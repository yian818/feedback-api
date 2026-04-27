const responseFormatter = {
  success: (data, message = 'Success', statusCode = 200) => {
    return {
      success: true,
      message,
      data,
      timestamp: new Date().toISOString()
    };
  },

  error: (message, statusCode = 400, errors = null) => {
    return {
      success: false,
      message,
      errors,
      timestamp: new Date().toISOString()
    };
  }
};

module.exports = responseFormatter;
