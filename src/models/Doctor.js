// path: src/models/Doctor.js
import mongoose from 'mongoose';

const schema = new mongoose.Schema(
  {
    name: String,
    specialty: String,
    designation: String,
    fee: Number,
    schedule: [{ day: String, start: String, end: String }],
  },
  { timestamps: true, strict: false, strictPopulate: false }
);

export default mongoose.models.Doctor || mongoose.model('Doctor', schema);