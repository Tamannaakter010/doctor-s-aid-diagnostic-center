// path: src/models/Test.js
import mongoose from 'mongoose';

const schema = new mongoose.Schema(
  {
    name: String,
    slug: String,
    price: Number,
    discountPrice: Number,
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category' },
  },
  { timestamps: true, strict: false, strictPopulate: false }
);

export default mongoose.models.Test || mongoose.model('Test', schema);