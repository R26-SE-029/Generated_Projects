import express from 'express';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();

app.use(express.json());

if (process.env.NODE_ENV !== 'test') {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

export default app;