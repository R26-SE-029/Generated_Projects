import express from 'express';
import Product from '../models/Product.js';

const router = express.Router();

// Create a new product
router.post('/', async (req, res) => {
  try {
    const { title, description, price, stock } = req.body;
    const product = new Product({ title, description, price, stock });
    await product.save();
    res.status(201).json(product);
  } catch (error) {
    next(error);
  }
});

// Get all products
router.get('/', async (req, res) => {
  try {
    const products = await Product.find({});
    res.json(products);
  } catch (error) {
    next(error);
  }
});

// Get a product by ID
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (error) {
    next(error);
  }
});

// Update a product by ID
router.put('/:id', async (req, res) => {
  try {
    const { title, description, price, stock } = req.body;
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { title, description, price, stock },
      { new: true }
    );
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (error) {
    next(error);
  }
});

// Delete a product by ID
router.delete('/:id', async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (error) {
    next(error);
  }
});

export default router;