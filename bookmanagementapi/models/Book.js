// models/Book.js

import mongoose from 'mongoose';

const bookSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  author: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  isbn: {
    type: String,
    required: true,
  },
}, {
  timestamps: true,
});

const Book = mongoose.model('Book', bookSchema);

export default Book;