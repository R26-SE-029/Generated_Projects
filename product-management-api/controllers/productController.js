// controllers/productController.js

import express from 'express';
import { validate } from 'express-validator';
import Product from '../models/Product.js';
import auth from '../middleware/auth.js';
import errorHandler from '../middleware/errorHandler.js';

const router = express.Router();

// Create a new product
router.post('/', async (req, res) => {
  try {
    const { name, description, price, stock } = req.body;

    // Validate the request body
    await validate([
      { name: 'name', notEmpty: true },
      { description: 'description', notEmpty: true },
      { price: 'price', notEmpty: true },
      { stock: 'stock', notEmpty: true }
    ], req.body);

    const product = new Product({
      name,
      description,
      price,
      stock
    });

    await product.save();

    res.status(201).json(product);
  } catch (error) {
    errorHandler(res, error);
  }
});

// Get all products
router.get('/', async (req, res) => {
  try {
    const products = await Product.find().populate('user', 'name');
    res.json(products);
  } catch (error) {
    errorHandler(res, error);
  }
});

// Get a single product by ID
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate('user', 'name');

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json(product);
  } catch (error) {
    errorHandler(res, error);
  }
});

// Update a product by ID
router.put('/:id', auth, async (req, res) => {
  try {
    const { name, description, price, stock } = req.body;

    // Validate the request body
    await validate([
      { name: 'name', notEmpty: true },
      { description: 'description', notEmpty: true },
      { price: 'price', notEmpty: true },
      { stock: 'stock', notEmpty: true }
    ], req.body);

    const product = await Product.findByIdAndUpdate(req.params.id, {
      name,
      description,
      price,
      stock
    }, { new: true });

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json(product);
  } catch (error) {
    errorHandler(res, error);
  }
});

// Delete a product by ID
router.delete('/:id', auth, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    await product.remove();

    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    errorHandler(res, error);
  }
});

export default router;