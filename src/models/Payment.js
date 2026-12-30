// path: src/models/Payment.js
import mongoose from 'mongoose';

const schema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    booking: { type: mongoose.Schema.Types.ObjectId, ref: 'Booking' },
    amount: Number,
    status: String,
  },
  { timestamps: true, strict: false, strictPopulate: false }
);

export default mongoose.models.Payment || mongoose.model('Payment', schema);