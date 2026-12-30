// path: src/models/Message.js
import mongoose from 'mongoose';

const schema = new mongoose.Schema(
  {
    name: String,
    email: String,
    message: String,
  },
  { timestamps: true, strict: false, strictPopulate: false }
);

export default mongoose.models.Message || mongoose.model('Message', schema);