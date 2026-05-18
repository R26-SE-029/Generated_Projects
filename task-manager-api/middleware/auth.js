// middleware/auth.js

import jwt from 'jsonwebtoken';
import { config } from '../config';

const authMiddleware = async (req, res, next) => {
  try {
    const token = req.headers.authorization.split(' ')[1];
    if (!token) throw new Error('No token provided');

    const decoded = jwt.verify(token, config.jwtSecret);
    req.user = decoded;
    next();
  } catch (error) {
    console.error('Authentication failed:', error);
    res.status(401).json({ message: 'Invalid token' });
  }
};

export default authMiddleware;