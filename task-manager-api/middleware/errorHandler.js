// middleware/errorHandler.js

import express from 'express';
import { v4 as uuidv4 } from 'uuid';

const errorHandler = async (err, req, res, next) => {
  console.error(err.stack);

  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  res.status(statusCode).json({
    status: statusCode,
    message,
    data: null,
  });
};

export default errorHandler;