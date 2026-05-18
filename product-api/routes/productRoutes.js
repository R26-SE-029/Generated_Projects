import express from 'express';
import { validationResult } from 'express-validator';
import Product from '../models/Product.js';

const router = express.Router();

// Create a new product
router.post('/', [
  validationResult().body('name').exists().withMessage('Name is required'),
  validationResult().body('price').isNumeric().withMessage('Price must be a number')
], async (req, res) => {
  try {
    const { name, description, price } = req.body;
    const product = new Product({ name, description, price });
    await product.save();
    return res.status(201).json(product);
  } catch (error) {
    return next(error);
  }
});

// Get all products
router.get('/', async (req, res) => {
  try {
    const products = await Product.find({});
    return res.json(products);
  } catch (error) {
    return next(error);
  }
});

// Get a product by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    return res.json(product);
  } catch (error) {
    return next(error);
  }
});

// Update a product by ID
router.put('/:id', [
  validationResult().body('name').exists().withMessage('Name is required'),
  validationResult().body('price').isNumeric().withMessage('Price must be a number')
], async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, price } = req.body;
    const product = await Product.findByIdAndUpdate(id, { name, description, price }, { new: true });
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    return res.json(product);
  } catch (error) {
    return next(error);
  }
});

// Delete a product by ID
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findByIdAndDelete(id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    return res.json({ message: 'Product deleted' });
  } catch (error) {
    return next(error);
  }
});

export default router;