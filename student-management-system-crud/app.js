import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';
import { errorHandler } from './middleware/errorHandler.js';
import studentRoutes from './routes/studentRoutes.js';

dotenv.config();

async function startServer() {
  try {
    await connectDB();
    const app = express();
    app.use(express.json());
    app.use(cors());

    // Update the import statement to match the actual export in routes/studentRoutes.js
    const { router } = studentRoutes;
    app.use('/api', router);

    app.use(errorHandler);

    if (process.env.NODE_ENV !== 'test') {
      const PORT = process.env.PORT || 3000;
      app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
      });
    }
  } catch (error) {
    console.error('Failed to start server:', error);
  }
}

startServer();