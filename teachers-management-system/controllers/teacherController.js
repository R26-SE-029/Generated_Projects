// controllers/teacherController.js

import express from 'express';
import { body, validationResult } from 'express-validator';
import Teacher from '../models/Teacher.js';

const router = express.Router();

// GET /teachers
router.get('/', async (req, res) => {
  try {
    const teachers = await Teacher.find();
    return res.json(teachers);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to retrieve teachers' });
  }
});

// GET /teachers/:id
router.get('/:id', async (req, res) => {
  try {
    const teacher = await Teacher.findById(req.params.id);
    if (!teacher) {
      return res.status(404).json({ error: 'Teacher not found' });
    }
    return res.json(teacher);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to retrieve teacher' });
  }
});

// POST /teachers
router.post('/', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    const teacher = new Teacher({
      name,
      email,
      password: hashedPassword,
    });

    await teacher.save();
    return res.status(201).json(teacher);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to create teacher' });
  }
});

// PUT /teachers/:id
router.put('/:id', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const teacher = await Teacher.findById(req.params.id);
    if (!teacher) {
      return res.status(404).json({ error: 'Teacher not found' });
    }

    const hashedPassword = password ? await bcrypt.hash(password, 12) : teacher.password;
    teacher.name = name || teacher.name;
    teacher.email = email || teacher.email;
    teacher.password = hashedPassword;

    await teacher.save();
    return res.json(teacher);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to update teacher' });
  }
});

// DELETE /teachers/:id
router.delete('/:id', async (req, res) => {
  try {
    const teacher = await Teacher.findById(req.params.id);
    if (!teacher) {
      return res.status(404).json({ error: 'Teacher not found' });
    }

    await teacher.remove();
    return res.json({ message: 'Teacher deleted successfully' });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to delete teacher' });
  }
});

export default router;