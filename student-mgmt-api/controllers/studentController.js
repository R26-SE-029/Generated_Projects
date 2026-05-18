// controllers/studentController.js

import express from 'express';
import { validate } from 'express-validator';
import bcryptjs from 'bcryptjs';
import jwt from 'jsonwebtoken';
import config from '../config/db.js';

const router = express.Router();
const Student = require('../models/Student');

// Middleware to verify JWT token
function auth(req, res, next) {
  const bearerToken = req.headers.authorization;
  if (!bearerToken || !bearerToken.startsWith('Bearer ')) return res.status(401).json({ message: 'Unauthorized' });

  const token = bearerToken.split(' ')[1];
  jwt.verify(token, config.JWT_SECRET, (err, decoded) => {
    if (err) return res.status(403).json({ message: 'Invalid token' });
    req.user = decoded;
    next();
  });
}

// Controller functions

async function getAllStudents(req, res) {
  try {
    const students = await Student.find({});
    res.json(students);
  } catch (error) {
    next(error);
  }
}

async function getStudentById(req, res) {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json(student);
  } catch (error) {
    next(error);
  }
}

async function createStudent(req, res) {
  try {
    const { firstName, lastName, email, password } = req.body;
    const hashedPassword = await bcryptjs.hash(password, 10);

    const student = new Student({
      firstName,
      lastName,
      email,
      password: hashedPassword
    });

    await student.save();
    res.status(201).json(student);
  } catch (error) {
    next(error);
  }
}

async function updateStudent(req, res) {
  try {
    const { id } = req.params;
    const { firstName, lastName, email, password } = req.body;

    if (!password) delete req.body.password; // Don't hash the password if not provided

    const hashedPassword = await bcryptjs.hash(password, 10);

    const updatedStudent = await Student.findByIdAndUpdate(id, {
      firstName,
      lastName,
      email,
      password: hashedPassword
    }, { new: true });

    if (!updatedStudent) return res.status(404).json({ message: 'Student not found' });
    res.json(updatedStudent);
  } catch (error) {
    next(error);
  }
}

async function deleteStudent(req, res) {
  try {
    const { id } = req.params;
    const deletedStudent = await Student.findByIdAndDelete(id);

    if (!deletedStudent) return res.status(404).json({ message: 'Student not found' });
    res.json(deletedStudent);
  } catch (error) {
    next(error);
  }
}

// Routes

router.get('/', getAllStudents);
router.get('/:id', getStudentById);
router.post('/', validate('body', [
  { name: 'firstName', type: 'string', required: true },
  { name: 'lastName', type: 'string', required: true },
  { name: 'email', type: 'string', required: true, unique: true },
  { name: 'password', type: 'string', required: true }
]), createStudent);
router.put('/:id', validate('body', [
  { name: 'firstName', type: 'string' },
  { name: 'lastName', type: 'string' },
  { name: 'email', type: 'string' },
  { name: 'password', type: 'string' }
]), updateStudent);
router.delete('/:id', auth, deleteStudent);

module.exports = router;