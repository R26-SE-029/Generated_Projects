import express from 'express';
import { validate } from 'express-validator';
import Car from '../models/Car.js';

const router = express.Router();

// Create a new car
router.post('/', async (req, res) => {
  const errors = await validate(req.body, [
    { name: 'make', type: 'string', required: true },
    { name: 'model', type: 'string', required: true },
    { name: 'year', type: 'number', required: true },
    { name: 'color', type: 'string', required: true },
  ]);

  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  const newCar = await Car.create(req.body);
  res.status(201).json(newCar);
});

// Get all cars
router.get('/', async (req, res) => {
  const cars = await Car.find();
  res.json(cars);
});

// Get a car by ID
router.get('/:id', async (req, res) => {
  const car = await Car.findById(req.params.id).populate('owner');
  if (!car) {
    return res.status(404).json({ message: 'Car not found' });
  }
  res.json(car);
});

// Update a car by ID
router.put('/:id', async (req, res) => {
  const errors = await validate(req.body, [
    { name: 'make', type: 'string', required: true },
    { name: 'model', type: 'string', required: true },
    { name: 'year', type: 'number', required: true },
    { name: 'color', type: 'string', required: true },
  ]);

  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  const updatedCar = await Car.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!updatedCar) {
    return res.status(404).json({ message: 'Car not found' });
  }
  res.json(updatedCar);
});

// Delete a car by ID
router.delete('/:id', async (req, res) => {
  const deletedCar = await Car.findByIdAndDelete(req.params.id);
  if (!deletedCar) {
    return res.status(404).json({ message: 'Car not found' });
  }
  res.json(deletedCar);
});

export default router;