// path: src/models/Vaccine.js
import mongoose from 'mongoose';

const schema = new mongoose.Schema(
  {
    name: String,
    slug: String,
    price: Number,
  },
  { timestamps: true, strict: false, strictPopulate: false }
);

export default mongoose.models.Vaccine || mongoose.model('Vaccine', schema);