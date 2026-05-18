import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';
import { errorHandler } from './middleware/errorHandler.js';
const app = express();

dotenv.config();
app.use(express.json());
app.use(cors());
app.use(errorHandler);

await connectDB();

app.use('/api', require('./routes/carRoutes'));


if (process.env.NODE_ENV !== 'test') {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

export default app;