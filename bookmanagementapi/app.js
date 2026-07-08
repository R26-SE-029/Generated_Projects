// app.js

import dotenv from 'dotenv/config';
import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';
import bookRoutes from './routes/bookRoutes.js';

const app = express();

if (process.env.NODE_ENV !== 'test') {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

connectDB().catch(console.dir);

app.use(express.json());
app.use(cors());

app.use('/api/book', bookRoutes);

export default app;