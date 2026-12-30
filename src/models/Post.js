// path: src/models/Post.js
import mongoose from 'mongoose';

const schema = new mongoose.Schema(
  {
    title: String,
    slug: String,
  },
  { timestamps: true, strict: false, strictPopulate: false }
);

export default mongoose.models.Post || mongoose.model('Post', schema);