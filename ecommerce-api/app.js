import express from 'express';
import cors from 'cors';
import helmet from 'helmet'; // Import the missing module
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import userRoutes from './routes/userRoutes.js';
import productRoutes from './routes/productRoutes.js';
import errorHandler from './middleware/errorHandler.js';

dotenv.config();

connectDB().then(() => {
  const app = express();
  app.use(cors());
  app.use(helmet()); // Add the imported module

  app.use(express.json());

  app.use('/api/v1/users', userRoutes);
  app.use('/api/v1/products', productRoutes);

  app.use(errorHandler);

  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});