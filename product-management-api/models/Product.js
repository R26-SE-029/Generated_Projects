// models/Product.js

import mongoose from 'mongoose';

const ProductSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    minlength: 5,
    maxlength: 100
  },
  description: {
    type: String,
    required: true,
    trim: true,
    minlength: 10,
    maxlength: 2000
  },
  price: {
    type: Number,
    required: true,
    min: 0,
    max: 1000
  },
  stock: {
    type: Number,
    required: true,
    min: 0,
    max: 1000
  }
}, {
  timestamps: true
});

const Product = mongoose.model('Product', ProductSchema);

export default Product;