// path: src/models/Discount.js
import mongoose from 'mongoose';

const schema = new mongoose.Schema(
  {
    title: String,
    code: String,
  },
  { timestamps: true, strict: false, strictPopulate: false }
);

export default mongoose.models.Discount || mongoose.model('Discount', schema);