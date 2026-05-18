// controllers/taskController.js

import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import Task from '../models/Task.js';
import { validateTaskInput } from '../middleware/validation.js';
import authMiddleware from '../middleware/auth.js';

const router = express.Router();

// GET /tasks
router.get('/', async (req, res) => {
  try {
    const tasks = await Task.find();
    res.status(200).json(tasks);
  } catch (error) {
    next(error);
  }
});

// GET /tasks/:id
router.get('/:id', async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).send('Task not found');

    res.status(200).json(task);
  } catch (error) {
    next(error);
  }
});

// POST /tasks
router.post('/', authMiddleware, validateTaskInput, async (req, res) => {
  try {
    const task = new Task({
      title: req.body.title,
      description: req.body.description,
      completed: false,
    });

    await task.save();
    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
});

// PUT /tasks/:id
router.put('/:id', authMiddleware, validateTaskInput, async (req, res) => {
  try {
    const updatedTask = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedTask) return res.status(404).send('Task not found');

    res.status(200).json(updatedTask);
  } catch (error) {
    next(error);
  }
});

// DELETE /tasks/:id
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const deletedTask = await Task.findByIdAndDelete(req.params.id);
    if (!deletedTask) return res.status(404).send('Task not found');

    res.status(200).json(deletedTask);
  } catch (error) {
    next(error);
  }
});

export default router;