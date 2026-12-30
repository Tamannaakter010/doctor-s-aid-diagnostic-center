// path: src/models/Setting.js
import mongoose from 'mongoose';

const schema = new mongoose.Schema(
  {
    key: String,
  },
  { timestamps: true, strict: false, strictPopulate: false }
);

export default mongoose.models.Setting || mongoose.model('Setting', schema);