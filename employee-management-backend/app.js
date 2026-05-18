import express from 'express';
import dotenv from 'dotenv';
import connectToDatabase from './config/db.js';
import employeeController from './controllers/employeeController.js';
import { getAll, getById, create, update, delete } from './routes/employeeRoutes.js'; // Corrected import path

dotenv.config();

const app = express();
app.use(express.json());

connectToDatabase().then(() => {
  console.log('Connected to MongoDB');

  // Middleware
  app.use(errorHandler);

  // Routes
  app.get('/', (req, res) => {
    res.send('Welcome to the Employee Management Backend');
  });

  app.get('/api/v1/employees', getAll);
  app.get('/api/v1/employees/:id', getById);
  app.post('/api/v1/employees', create);
  app.put('/api/v1/employees/:id', update);
  app.delete('/api/v1/employees/:id', delete);

  // Start server
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});