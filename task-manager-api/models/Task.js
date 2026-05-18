// models/Task.js

import mongoose from 'mongoose';
import { v4 as uuidv4 } from 'uuid';

const TaskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    required: true,
    trim: true,
  },
  completed: {
    type: Boolean,
    default: false,
  },
});

TaskSchema.pre('save', async function (next) {
  if (!this.isModified('title') && !this.isModified('description')) return next();

  const title = this.title.trim();
  const description = this.description.trim();

  if (title.length < 3) {
    throw new Error('Title must be at least 3 characters long');
  }

  if (description.length < 10) {
    throw new Error('Description must be at least 10 characters long');
  }

  next();
});

TaskSchema.pre('findOneAndUpdate', async function (next) {
  const updatedDoc = this.getUpdate();
  const title = updatedDoc.title.trim();
  const description = updatedDoc.description.trim();

  if (title.length < 3) {
    throw new Error('Title must be at least 3 characters long');
  }

  if (description.length < 10) {
    throw new Error('Description must be at least 10 characters long');
  }

  next();
});

const Task = mongoose.model('Task', TaskSchema);

export default Task;