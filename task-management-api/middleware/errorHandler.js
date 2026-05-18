// middleware/errorHandler.js

import express from 'express';
import { HttpError } from 'http-errors';

const errorHandler = (err, req, res, next) => {
  try {
    // Log the error for debugging purposes
    console.error(err);

    // Check if the error is an instance of HttpError
    if (err instanceof HttpError) {
      return res.status(err.statusCode).json({ message: err.message });
    }

    // Handle other types of errors
    return res.status(500).json({ message: 'Internal Server Error' });
  } catch (error) {
    next(error);
  }
};

export default errorHandler;