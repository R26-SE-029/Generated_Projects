// middleware/errorHandler.js

import { NextFunction, Request, Response } from 'express';

// Global error handler function
export const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error('Error:', err);

  // Set response status code and message based on the type of error
  if (err instanceof mongoose.Error.ValidationError) {
    return res.status(400).json({ message: 'Validation failed', errors: err.errors });
  } else if (err.name === 'CastError') {
    return res.status(400).json({ message: 'Invalid ID provided' });
  } else if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({ message: 'Unauthorized access' });
  } else if (err.name === 'Unauthorized') {
    return res.status(401).json({ message: 'Authentication required' });
  } else if (err.name === 'Forbidden') {
    return res.status(403).json({ message: 'Access denied' });
  } else {
    return res.status(500).json({ message: 'Internal server error' });
  }

  // Pass the error to the next middleware
  next(err);
};