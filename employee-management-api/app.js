import express from 'express';
import { getAllEmployees, getEmployeeById, createEmployee, updateEmployee, deleteEmployee } from '../models/Employee.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();

app.use(express.json());

if (process.env.NODE_ENV !== 'test') {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

// Import all route files
import './routes/employeeRoutes.js';

app.use(errorHandler);

export default app;