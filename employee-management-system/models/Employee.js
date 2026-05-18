import mongoose from 'mongoose';

const employeeSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
  },
  lastName: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  position: String,
  department: String,
  hireDate: {
    type: Date,
    required: true,
  },
});

export default mongoose.model('Employee', employeeSchema);