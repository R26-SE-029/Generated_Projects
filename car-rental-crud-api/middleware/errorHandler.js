// middleware/errorHandler.js

import express from 'express';
import { connectDB } from '../config/db.js';

export const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    success: false,
    message: err.message || 'Server Error',
  });
};