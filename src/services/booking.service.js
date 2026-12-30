import connectDB from '@/lib/mongodb';
import Booking from '@/models/Booking';
import Test from '@/models/Test';
import { validateCoupon } from './discount.service';

export async function createBooking(userId, { testIds = [], couponCode, slotDate, slotTime }) {
  await connectDB();
  const tests = await Test.find({ _id: { $in: testIds }, isActive: true });
  const items = tests.map((t) => ({ test: t._id, name: t.name, price: t.discountPrice ?? t.price }));
  const subtotal = items.reduce((s, i) => s + i.price, 0);
  let discountAmount = 0;
  if (couponCode) {
    const r = await validateCoupon(couponCode, subtotal);
    if (r.valid) discountAmount = r.discountAmount;
  }
  return Booking.create({ user: userId, items, subtotal, discountAmount, couponCode, total: subtotal - discountAmount, slotDate, slotTime });
}

export async function getUserBookings(userId) {
  await connectDB();
  return Booking.find({ user: userId }).sort({ createdAt: -1 });
}
