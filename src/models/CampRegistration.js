// path: src/models/CampRegistration.js
import mongoose from 'mongoose';

const schema = new mongoose.Schema(
  {
    camp: { type: mongoose.Schema.Types.ObjectId, ref: 'Camp' },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    name: String,
    phone: String,
  },
  { timestamps: true, strict: false, strictPopulate: false }
);

export default mongoose.models.CampRegistration || mongoose.model('CampRegistration', schema);