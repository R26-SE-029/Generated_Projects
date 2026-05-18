// controllers/ProductController.js

import express from 'express';
import { validate } from 'express-validator';
import { getProductById, createProduct, updateProduct, deleteProduct } from '../services/productService';
import authMiddleware from '../middleware/authMiddleware';

const router = express.Router();

// Authentication middleware for all routes
router.use(authMiddleware);

// GET /api/products
router.get('/', async (req, res) => {
  try {
    const products = await getProductById({});
    return res.status(200).json(products);
  } catch (error) {
    return res.status(500).json({ error });
  }
});

// GET /api/products/:id
router.get('/:id', async (req, res) => {
  try {
    const product = await getProductById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    return res.status(200).json(product);
  } catch (error) {
    return res.status(500).json({ error });
  }
});

// POST /api/products
router.post('/', validateProductData, async (req, res) => {
  try {
    const product = await createProduct(req.body);
    return res.status(201).json(product);
  } catch (error) {
    return res.status(500).json({ error });
  }
});

// PUT /api/products/:id
router.put('/:id', validateProductData, async (req, res) => {
  try {
    const product = await updateProduct(req.params.id, req.body);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    return res.status(200).json(product);
  } catch (error) {
    return res.status(500).json({ error });
  }
});

// DELETE /api/products/:id
router.delete('/:id', async (req, res) => {
  try {
    const product = await deleteProduct(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    return res.status(204).json();
  } catch (error) {
    return res.status(500).json({ error });
  }
});

export default router;