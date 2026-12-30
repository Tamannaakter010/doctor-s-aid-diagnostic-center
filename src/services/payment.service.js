import dbConnect from '@/lib/mongodb';
import Booking from '@/models/Booking';
import { validatePayment } from '@/lib/payment';

export async function markBookingPaid({ bookingId, tranId, valId }) {
  const { valid, data } = await validatePayment(valId);
  await dbConnect();
  const booking = await Booking.findById(bookingId);
  if (!valid || !booking || !tranId.startsWith(bookingId) || data.tran_id !== tranId
    || data.currency_type !== 'BDT' || Math.abs(Number(data.currency_amount) - booking.total) > 0.01) return false;

  await Booking.updateOne({ _id: bookingId }, { paymentStatus: 'PAID', status: 'CONFIRMED' });
  return true;
}