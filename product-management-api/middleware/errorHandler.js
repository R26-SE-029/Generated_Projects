// middleware/errorHandler.js

import express from 'express';
import { HttpError } from './httpError';

function errorHandler(err, req, res, next) {
  console.error('Error:', err);

  if (err instanceof HttpError) {
    return res.status(err.statusCode).json({ error: err.message });
  }

  const genericError = new HttpError(500, 'Internal Server Error');
  return res.status(genericError.statusCode).json({ error: genericError.message });
}

export default errorHandler;