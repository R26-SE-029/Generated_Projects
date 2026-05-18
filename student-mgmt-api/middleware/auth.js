// middleware/auth.js

import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET;

export const authenticateJWT = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1]; // Extract the token from Authorization header
    if (!token) throw new Error('No token provided');

    const decoded = jwt.verify(token, JWT_SECRET); // Verify the token

    req.user = decoded; // Attach user information to request object for further use in controllers

    next(); // Move on to the next middleware or route handler
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' }); // Return error response if authentication fails
  }
};