// middleware/errorHandler.js

import { NextFunction, Request, Response } from 'express';
import { HttpError } from '../utils/httpError';

const errorHandler = async (err: Error, req: Request, res: Response, next: NextFunction) => {
  // Handle different types of errors
  if (err instanceof HttpError) {
    return res.status(err.statusCode).json({ message: err.message });
  }

  console.error('An error occurred:', err);

  const genericErrorMessage = 'Something went wrong. Please try again later.';
  return res.status(500).json({ message: genericErrorMessage });
};

export default errorHandler;