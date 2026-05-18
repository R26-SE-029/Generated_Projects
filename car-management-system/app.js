import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';
import errorHandler from './middleware/errorHandler.js';
import carRoutes from './routes/carRoutes.js';

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

await connectDB();

app.use('/api/cars', carRoutes);

app.use(errorHandler);

if (process.env.NODE_ENV !== 'test') {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

export default app;