// models/Product.js

import mongoose from 'mongoose';
import { validate } from 'express-validator';

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    minLength: 2,
    maxLength: 100,
  },
  price: {
    type: Number,
    required: true,
    min: 0,
    max: 1000,
  },
}, { timestamps: true });

// Define validation rules
const productValidationRules = [
  validate('name', 'Name must be between 2 and 100 characters'),
  validate('price', 'Price must be a number between 0 and 1000'),
];

// Middleware to validate product data before creating or updating
const validateProductData = async (req, res, next) => {
  const errors = await Promise.all(productValidationRules.map(rule => rule(req.body)));
  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }
  next();
};

// Create a Product model using the schema
const Product = mongoose.model('Product', productSchema);

export default Product;