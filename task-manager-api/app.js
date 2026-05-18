import express from 'express';
import cors from 'cors';
import helmet from 'helmet'; // Assuming helmet is available and properly configured
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import taskRoutes from './routes/taskRoutes.js';
import errorHandler from './middleware/errorHandler.js';

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB().then(() => {
  console.log('MongoDB connected');
});

// Create an Express app instance
const app = express();

// Middleware setup
app.use(cors());
app.use(helmet()); // Assuming helmet is available and properly configured

// Route mounting
app.use('/api/v1/tasks', taskRoutes);

// Error handling middleware
app.use(errorHandler);

// Start the server on PORT from environment
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});