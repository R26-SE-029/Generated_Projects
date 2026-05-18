import bcryptjs from 'bcryptjs';
import jwt from 'jsonwebtoken';

const Employee = require('../models/Employee');

export const getAllEmployees = async (req, res) => {
  try {
    const employees = await Employee.find();
    res.status(200).json(employees);
  } catch (error) {
    next(error);
  }
};

export const getEmployeeById = async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);
    if (!employee) return res.status(404).json({ message: 'Employee not found' });
    res.status(200).json(employee);
  } catch (error) {
    next(error);
  }
};

export const createEmployee = async (req, res) => {
  try {
    const { firstName, lastName, email, position, department, hireDate } = req.body;
    if (!firstName || !lastName || !email || !hireDate) {
      return res.status(400).json({ message: 'Invalid data' });
    }

    const existingEmployee = await Employee.findOne({ email });
    if (existingEmployee) return res.status(400).json({ message: 'Email already exists' });

    const hashedPassword = await bcryptjs.hash(req.body.password, 10);
    req.body.password = hashedPassword;

    const employee = new Employee({
      firstName,
      lastName,
      email,
      position,
      department,
      hireDate,
    });

    await employee.save();
    res.status(201).json(employee);
  } catch (error) {
    next(error);
  }
};

export const updateEmployee = async (req, res) => {
  try {
    const { firstName, lastName, email, position, department, hireDate } = req.body;
    if (!firstName || !lastName || !email || !hireDate) {
      return res.status(400).json({ message: 'Invalid data' });
    }

    const employee = await Employee.findById(req.params.id);
    if (!employee) return res.status(404).json({ message: 'Employee not found' });

    const existingEmployee = await Employee.findOne({ email, _id: { $ne: req.params.id } });
    if (existingEmployee) return res.status(400).json({ message: 'Email already exists' });

    employee.firstName = firstName;
    employee.lastName = lastName;
    employee.email = email;
    employee.position = position;
    employee.department = department;
    employee.hireDate = hireDate;

    await employee.save();
    res.status(200).json(employee);
  } catch (error) {
    next(error);
  }
};

export const deleteEmployee = async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);
    if (!employee) return res.status(404).json({ message: 'Employee not found' });

    await employee.remove();
    res.status(200).json({ message: 'Employee deleted' });
  } catch (error) {
    next(error);
  }
};