import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import errorHandler from './middleware/errorHandler.js';
import { getAllFeedbacks, getFeedbackById, createFeedback, updateFeedback, deleteFeedback } from './controllers/feedbackController.js';

const app = express();

// Use body-parser middleware to parse JSON bodies
app.use(bodyParser.json());

// Use cors middleware if available in package.json
if (process.env.NODE_ENV !== 'test') {
  app.use(cors());
}

// Connect to MongoDB
connectDB().catch(console.dir);

// Mount routes with /api/... paths
app.get('/api/feedbacks', getAllFeedbacks);
app.get('/api/feedbacks/:id', getFeedbackById);
app.post('/api/feedbacks', createFeedback);
app.put('/api/feedbacks/:id', updateFeedback);
app.delete('/api/feedbacks/:id', deleteFeedback);

// Add errorHandler LAST
app.use(errorHandler);

// Start server only when process.env.NODE_ENV !== 'test'
if (process.env.NODE_ENV !== 'test') {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

export default app;