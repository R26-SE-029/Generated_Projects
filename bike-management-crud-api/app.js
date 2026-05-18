import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';
import {errorHandler} from './middleware/errorHandler.js';
import bikeRoutes from './routes/bikeRoutes.js';

const app = express();

if (process.env.NODE_ENV !== 'test') {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

app.use(express.json());
app.use(cors());

await connectDB();
app.use(bikeRoutes);
app.use(errorHandler);

export default app;