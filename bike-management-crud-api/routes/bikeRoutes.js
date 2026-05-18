import express from 'express';
import { getAllBikes, getBikeById, createBike, updateBike, deleteBike } from '../controllers/bikeController.js';

const bikeRouter = express.Router();

bikeRouter.get('/', getAllBikes);
bikeRouter.get('/:id', getBikeById);
bikeRouter.post('/', createBike);
bikeRouter.put('/:id', updateBike);
bikeRouter.delete('/:id', deleteBike);

export default bikeRouter;