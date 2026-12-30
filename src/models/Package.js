// path: src/models/Package.js
import mongoose from 'mongoose';

const schema = new mongoose.Schema(
  {
    name: String,
    slug: String,
    price: Number,
    discountPrice: Number,
    tests: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Test' }],
  },
  { timestamps: true, strict: false, strictPopulate: false }
);

export default mongoose.models.Package || mongoose.model('Package', schema);