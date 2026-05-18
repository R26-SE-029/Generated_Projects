// models/Bike.js

import mongoose from 'mongoose';

const bikeSchema = new mongoose.Schema({
  make: {
    type: String,
    required: true,
  },
  model: {
    type: String,
    required: true,
  },
  year: {
    type: Number,
    required: true,
  },
  engineCapacity: {
    type: Number,
    required: true,
  },
});

export default mongoose.model('Bike', bikeSchema);