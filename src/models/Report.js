// path: src/models/Report.js
import mongoose from 'mongoose';

const schema = new mongoose.Schema(
  {
    patient: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    booking: { type: mongoose.Schema.Types.ObjectId, ref: 'Booking' },
    title: String,
  },
  { timestamps: true, strict: false, strictPopulate: false }
);

export default mongoose.models.Report || mongoose.model('Report', schema);