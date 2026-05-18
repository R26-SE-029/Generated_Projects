// app.js

import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import connectToDatabase from './config/db.js';
import userController from './controllers/userController.js';
import userRoutes from './routes/userRoutes.js';
import authMiddleware from './middleware/auth.js';
import errorHandler from './middleware/errorHandler.js';

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectToDatabase().then(() => {
  console.log('Connected to MongoDB');

  // Create an Express app instance
  const app = express();

  // Use middleware for request handling
  app.use(cors());
  app.use(helmet());

  // Middleware to authenticate JWT token in requests
  app.use(authMiddleware);

  // Mount the user routes with versioned paths (/api/...)
  app.use('/api/v1/users', userRoutes);

  // Global error handler middleware
  app.use(errorHandler);

  // Start server on PORT from env
  const PORT = process.env.PORT;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});