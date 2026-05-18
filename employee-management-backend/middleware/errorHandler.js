// middleware/errorHandler.js

import express from 'express';
import { HttpError } from 'http-errors';

export default (err, req, res, next) => {
  try {
    if (err instanceof HttpError) {
      return res.status(err.statusCode).json({ message: err.message });
    }

    console.error('An error occurred:', err);

    const errorResponse = {
      status: err.statusCode || 500,
      message: err.message || 'Internal Server Error'
    };

    if (err.stack) {
      errorResponse.stack = err.stack;
    }

    return res.status(errorResponse.status).json(errorResponse);
  } catch (error) {
    next(error);
  }
};