// middleware/errorHandler.js

const express = require('express');
const { HttpError } = require('http-errors');

// Centralized Express error handling middleware
function errorHandler(error, req, res, next) {
  // Log the error to the console for debugging purposes
  console.error(error);

  // Check if the error is an instance of HttpError from http-errors package
  if (error instanceof HttpError) {
    // If it is, return the custom error response with status code and message
    res.status(error.statusCode).json({ message: error.message });
  } else {
    // If it's not, return a generic internal server error
    res.status(500).json({ message: 'Internal Server Error' });
  }
}

module.exports = errorHandler;