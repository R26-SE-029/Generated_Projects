// models/Teacher.js

import mongoose from 'mongoose';

const teacherSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
});

teacherSchema.set('timestamps', true);

export default mongoose.model('Teacher', teacherSchema);