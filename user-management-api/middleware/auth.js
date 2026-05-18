// middleware/auth.js

import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

// Extract JWT_SECRET from environment variable
const JWT_SECRET = process.env.JWT_SECRET;

// Middleware to verify JWT token in request headers
export const authenticateToken = async (req, res, next) => {
  try {
    // Get the token from Authorization header
    const authHeader = req.headers['authorization'];
    if (!authHeader || !authHeader.startsWith('Bearer')) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    // Extract the token from the Bearer part
    const token = authHeader.split(' ')[1];

    // Verify the token using JWT secret
    const decoded = jwt.verify(token, JWT_SECRET);

    // Attach the decoded user to the request object
    req.user = decoded;

    next();
  } catch (error) {
    console.error('Error verifying token:', error);
    return res.status(401).json({ message: 'Unauthorized' });
  }
};