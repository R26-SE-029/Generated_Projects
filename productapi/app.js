import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import ProductRoutes from './routes/ProductRoutes.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(helmet());

connectDB().then(() => {
  console.log('MongoDB connected');

  // Mount the product routes
  app.use('/api/v1/products', ProductRoutes);

  // Start the server on PORT from environment
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}).catch((err) => {
  console.error('Error connecting to MongoDB:', err);
});