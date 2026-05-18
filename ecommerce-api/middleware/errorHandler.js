// middleware/errorHandler.js

import express from 'express';
import { HttpError } from 'http-errors';

const errorHandler = (err, req, res, next) => {
  if (err instanceof HttpError) {
    return res.status(err.statusCode).json({ message: err.message });
  }

  console.error('An error occurred:', err);
  const genericError = new HttpError(500, 'Internal Server Error');
  return res.status(genericError.statusCode).json({ message: genericError.message });
};

export default errorHandler;