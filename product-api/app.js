import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';
import errorHandler from './middleware/errorHandler.js';
import productRoutes from './routes/productRoutes.js';

dotenv.config();

async function startServer() {
  try {
    await connectDB();
    const app = express();
    app.use(express.json());
    app.use(cors());

    app.use('/api/products', productRoutes);

    app.use(errorHandler);

    if (process.env.NODE_ENV !== 'test') {
      const PORT = process.env.PORT || 3000;
      app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
      });
    }
  } catch (error) {
    console.error('Error starting server:', error);
    process.exit(1);
  }
}

startServer();