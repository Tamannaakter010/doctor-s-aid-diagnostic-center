// path: src/models/JobApplication.js
import mongoose from 'mongoose';

const schema = new mongoose.Schema(
  {
    job: { type: mongoose.Schema.Types.ObjectId, ref: 'Job' },
    name: String,
    email: String,
    status: String,
  },
  { timestamps: true, strict: false, strictPopulate: false }
);

export default mongoose.models.JobApplication || mongoose.model('JobApplication', schema);