// controllers/productController.js

import express from 'express';
import { getAllProducts, getProductById, createProduct, updateProduct, deleteProduct } from '../services/productsService';
import authenticateUser from '../middleware/authenticateUser';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const products = await getAllProducts();
    res.json(products);
  } catch (error) {
    next(error);
  }
});

router.get('/:id', async (req, res) => {
  try {
    const product = await getProductById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (error) {
    next(error);
  }
});

router.post('/', authenticateUser, async (req, res) => {
  try {
    const product = await createProduct(req.body);
    res.status(201).json(product);
  } catch (error) {
    next(error);
  }
});

router.put('/:id', authenticateUser, async (req, res) => {
  try {
    const updatedProduct = await updateProduct(req.params.id, req.body);
    if (!updatedProduct) return res.status(404).json({ message: 'Product not found' });
    res.json(updatedProduct);
  } catch (error) {
    next(error);
  }
});

router.delete('/:id', authenticateUser, async (req, res) => {
  try {
    const deletedProduct = await deleteProduct(req.params.id);
    if (!deletedProduct) return res.status(404).json({ message: 'Product not found' });
    res.json(deletedProduct);
  } catch (error) {
    next(error);
  }
});

export default router;