// models/Book.js

const mongoose = require('mongoose');
const { Schema } = mongoose;

// Define a Mongoose schema for the Book entity
const bookSchema = new Schema({
  title: {
    type: String,
    required: true,
    unique: true,
  },
  author: {
    type: String,
    required: true,
  },
  genre: {
    type: String,
    required: true,
  },
  publishedDate: {
    type: Date,
    required: true,
  },
}, { timestamps: true });

// Create a Mongoose model using the defined schema
const Book = mongoose.model('Book', bookSchema);

module.exports = Book;