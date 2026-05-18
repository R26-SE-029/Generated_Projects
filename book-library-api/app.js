// app.js

import express from 'express';
import cors from 'cors';
import helmet from 'helmet'; // Assuming helmet is installed and available in your project
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import bookRoutes from './routes/bookRoutes.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(helmet()); // Assuming helmet is installed and available in your project

// Connect to MongoDB
connectDB().then(() => {
  console.log('MongoDB connected successfully');

  // Mount the book routes
  app.use('/api/v1/books', bookRoutes);

  // Start the server on PORT from environment variable
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}).catch((error) => {
  console.error('Failed to connect to MongoDB:', error);
});