import {json, cors} from 'express';
import mongoose from 'mongoose';

export const errorHandler = (err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: err.message });
};
