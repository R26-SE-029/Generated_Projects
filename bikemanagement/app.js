import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';
import errorHandler from './middleware/errorHandler.js';
import taskRoutes from './routes/taskRoutes.js';

const app = express();

if (process.env.NODE_ENV !== 'test') {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

app.use(express.json());
app.use(cors());

connectDB().catch((error) => {
  console.error('Error connecting to MongoDB:', error);
});

app.use('/api', require('./routes/taskRoutes.js'));

app.use(errorHandler);

export default app;