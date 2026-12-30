// path: src/models/User.js
import mongoose from 'mongoose';

const schema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String, trim: true },
    password: { type: String, required: true, select: false },
    role: { type: String, enum: ['admin', 'patient'], default: 'patient' },
  },
  { timestamps: true }
);

export default mongoose.models.User || mongoose.model('User', schema);