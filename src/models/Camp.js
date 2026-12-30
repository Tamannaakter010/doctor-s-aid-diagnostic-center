
// path: src/models/Camp.js
import mongoose from 'mongoose';

const schema = new mongoose.Schema(
  {
    title: String,
    date: Date,
  },
  { timestamps: true, strict: false, strictPopulate: false }
);

export default mongoose.models.Camp || mongoose.model('Camp', schema);