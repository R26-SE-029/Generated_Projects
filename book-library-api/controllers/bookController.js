// controllers/bookController.js

const express = require('express');
const router = express.Router();
const { validate } = require('express-validator');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const config = require('../config/db');

const Book = require('../models/Book');

// Middleware to verify JWT token
function authenticate(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Unauthorized' });
  }
  const token = authHeader.split(' ')[1];
  jwt.verify(token, config.JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'Invalid token' });
    }
    req.user = user;
    next();
  });
}

// CRUD operations for the Book entity

// Create a new book
router.post('/', authenticate, async (req, res) => {
  const { title, author, genre, publishedDate } = req.body;

  // Validate input data using express-validator
  await validate([
    { name: 'title', type: 'string', required: true },
    { name: 'author', type: 'string', required: true },
    { name: 'genre', type: 'string', required: true },
    { name: 'publishedDate', type: 'date', required: true },
  ]).run(req);

  try {
    const newBook = new Book({
      title,
      author,
      genre,
      publishedDate,
    });

    // Hash the password before saving
    const hashedPassword = await bcrypt.hash(req.body.password, 10);
    newBook.password = hashedPassword;

    await newBook.save();

    res.status(201).json({ message: 'Book created successfully', book: newBook });
  } catch (err) {
    next(err);
  }
});

// Get all books
router.get('/', async (req, res) => {
  try {
    const books = await Book.find();
    res.json({ books });
  } catch (err) {
    next(err);
  }
});

// Get a single book by ID
router.get('/:id', async (req, res) => {
  try {
    const book = await Book.findById(req.params.id).populate('author');
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }
    res.json({ book });
  } catch (err) {
    next(err);
  }
});

// Update a single book by ID
router.put('/:id', authenticate, async (req, res) => {
  const { title, author, genre, publishedDate } = req.body;

  // Validate input data using express-validator
  await validate([
    { name: 'title', type: 'string' },
    { name: 'author', type: 'string' },
    { name: 'genre', type: 'string' },
    { name: 'publishedDate', type: 'date' },
  ]).run(req);

  try {
    const book = await Book.findByIdAndUpdate(req.params.id, {
      title,
      author,
      genre,
      publishedDate,
    });

    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    res.json({ message: 'Book updated successfully', book });
  } catch (err) {
    next(err);
  }
});

// Delete a single book by ID
router.delete('/:id', authenticate, async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);

    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    res.json({ message: 'Book deleted successfully' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;