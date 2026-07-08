import express from 'express';
import { validate } from 'express-validator';

const router = express.Router();

// Create a new task
router.post('/', async (req, res) => {
  const errors = await validate(req.body, [
    { name: 'title', type: 'string', required: true },
    { name: 'description', type: 'string', required: true },
    { name: 'dueDate', type: 'date', required: true },
  ]);

  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  const newTask = await Task.create(req.body);
  res.status(201).json(newTask);
});

// Get all tasks
router.get('/', async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
});

// Get a task by ID
router.get('/:id', async (req, res) => {
  const task = await Task.findById(req.params.id).populate('user');
  if (!task) {
    return res.status(404).json({ message: 'Task not found' });
  }
  res.json(task);
});

// Update a task by ID
router.put('/:id', async (req, res) => {
  const errors = await validate(req.body, [
    { name: 'title', type: 'string', required: true },
    { name: 'description', type: 'string', required: true },
    { name: 'dueDate', type: 'date', required: true },
  ]);

  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  const updatedTask = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!updatedTask) {
    return res.status(404).json({ message: 'Task not found' });
  }
  res.json(updatedTask);
});

// Delete a task by ID
router.delete('/:id', async (req, res) => {
  const deletedTask = await Task.findByIdAndDelete(req.params.id);
  if (!deletedTask) {
    return res.status(404).json({ message: 'Task not found' });
  }
  res.json(deletedTask);
});

export default router;