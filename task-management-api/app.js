// app.js

import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import taskRoutes from './routes/taskRoutes.js';
import errorHandler from './middleware/errorHandler.js';

dotenv.config();

connectDB().then(() => {
  const app = express();
  app.use(express.json());
  app.use(cors());

  app.use('/api/v1', taskRoutes);

  // Add error handling middleware LAST
  app.use(errorHandler);

  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});