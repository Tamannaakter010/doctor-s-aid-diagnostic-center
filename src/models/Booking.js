// path: src/models/Booking.js
import mongoose from 'mongoose';

const schema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    items: [{ test: { type: mongoose.Schema.Types.ObjectId, ref: 'Test' }, package: { type: mongoose.Schema.Types.ObjectId, ref: 'Package' }, name: String, price: Number }],
    subtotal: Number,
    discountAmount: { type: Number, default: 0 },
    couponCode: String,
    total: Number,
    slotDate: Date,
    slotTime: String,
    status: { type: String, default: 'PENDING' },
    paymentStatus: { type: String, default: 'UNPAID' },
  },
  { timestamps: true }
);

export default mongoose.models.Booking || mongoose.model('Booking', schema);