// middleware/errorHandler.js

import express from 'express';
import { ValidationError } from 'express-validator';

export const errorHandler = (err, req, res, next) => {
  // Check if the error is a ValidationError from express-validator
  if (err instanceof ValidationError) {
    return res.status(400).json({ errors: err.array() });
  }

  // Log the error for debugging purposes
  console.error('Error:', err);

  // Return a generic internal server error response
  return res.status(500).json({ message: 'Internal Server Error' });
};