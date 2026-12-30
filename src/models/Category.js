// path: src/models/Category.js
import mongoose from 'mongoose';

const schema = new mongoose.Schema(
  {
    name: String,
    slug: String,
  },
  { timestamps: true, strict: false, strictPopulate: false }
);

export default mongoose.models.Category || mongoose.model('Category', schema);