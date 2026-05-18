import express from 'express';
import { errorHandler } from '../middleware/errorHandler.js';
import CarController from '../controllers/carController.js';

const router = express.Router();

router.get('/', CarController.getAllCars);
router.get('/:id', CarController.getCarById);
router.post('/', CarController.createCar);
router.put('/:id', CarController.updateCar);
router.delete('/:id', CarController.deleteCar);

export default router;