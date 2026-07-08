// controllers/employeeController.js
import express from 'express';
import { getAllEmployees, getEmployeeById, createEmployee, updateEmployee, deleteEmployee } from '../models/Employee.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const employees = await getAllEmployees();
    res.status(200).json({ success: true, data: employees });
  } catch (error) {
    next(error);
  }
});

router.get('/:id', async (req, res) => {
  try {
    const employee = await getEmployeeById(req.params.id);
    if (!employee) {
      return res.status(404).json({ success: false, message: 'Employee not found' });
    }
    res.status(200).json({ success: true, data: employee });
  } catch (error) {
    next(error);
  }
});

router.post('/', async (req, res) => {
  try {
    const newEmployee = await createEmployee(req.body);
    res.status(201).json({ success: true, data: newEmployee });
  } catch (error) {
    next(error);
  }
});

router.put('/:id', async (req, res) => {
  try {
    const updatedEmployee = await updateEmployee(req.params.id, req.body);
    if (!updatedEmployee) {
      return res.status(404).json({ success: false, message: 'Employee not found' });
    }
    res.status(200).json({ success: true, data: updatedEmployee });
  } catch (error) {
    next(error);
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const deletedEmployee = await deleteEmployee(req.params.id);
    if (!deletedEmployee) {
      return res.status(404).json({ success: false, message: 'Employee not found' });
    }
    res.status(200).json({ success: true, data: deletedEmployee });
  } catch (error) {
    next(error);
  }
});

export default router;