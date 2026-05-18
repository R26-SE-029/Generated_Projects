// controllers/employeeController.js

import express from 'express';
import { validationResult } from 'express-validator';
import bcryptjs from 'bcryptjs';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import Employee from '../models/Employee.js';

dotenv.config();

const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware.js');

// Create a new employee
router.post('/', async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { firstName, lastName, email, position } = req.body;

    const hashedPassword = await bcryptjs.hash(password, 10);

    const employee = new Employee({
      firstName,
      lastName,
      email,
      password: hashedPassword,
      position
    });

    await employee.save();

    res.status(201).json({ message: 'Employee created successfully', employee });
  } catch (error) {
    next(error);
  }
});

// Get all employees
router.get('/', async (req, res) => {
  try {
    const employees = await Employee.find();
    res.json(employees);
  } catch (error) {
    next(error);
  }
});

// Get an employee by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const employee = await Employee.findById(id);

    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }

    res.json(employee);
  } catch (error) {
    next(error);
  }
});

// Update an employee by ID
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { firstName, lastName, email, position } = req.body;

    const employee = await Employee.findById(id);

    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }

    employee.firstName = firstName;
    employee.lastName = lastName;
    employee.email = email;
    employee.position = position;

    await employee.save();

    res.json({ message: 'Employee updated successfully', employee });
  } catch (error) {
    next(error);
  }
});

// Delete an employee by ID
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    const employee = await Employee.findById(id);

    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }

    await employee.deleteOne();

    res.json({ message: 'Employee deleted successfully' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;