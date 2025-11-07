// src/middleware/errorResponse.js

export const ErrorResponse = (res, statusCode, message) => {
  res.status(statusCode).json({
    success: false,
    message,
  });
};
