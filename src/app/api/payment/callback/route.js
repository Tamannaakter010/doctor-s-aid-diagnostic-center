// path: src/app/api/payment/callback/route.js
import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Booking from '@/models/Booking';
import User from '@/models/User';
import { sendEmail } from '@/lib/email';

async function confirm(form) {
  const tranId = String(form.get('tran_id') || '');
  const valId = String(form.get('val_id') || '');
  const bookingId = tranId.slice(0, 24);
  if (!/^[a-f\d]{24}$/i.test(bookingId) || !valId) return false;

  const live = process.env.SSLCOMMERZ_IS_LIVE === 'true';
  const query = new URLSearchParams({
    val_id: valId,
    store_id: process.env.SSLCOMMERZ_STORE_ID,
    store_passwd: process.env.SSLCOMMERZ_STORE_PASS,
    format: 'json',
  });
  const res = await fetch(`https://${live ? 'securepay' : 'sandbox'}.sslcommerz.com/validator/api/validationserverAPI.php?${query}`, { cache: 'no-store' });
  const data = await res.json();

  await dbConnect();
  const booking = await Booking.findById(bookingId);
  if (!booking || !['VALID', 'VALIDATED'].includes(data.status) || data.tran_id !== tranId
    || data.currency_type !== 'BDT' || Math.abs(Number(data.currency_amount) - booking.total) > 0.01) return false;

  const updated = await Booking.findOneAndUpdate(
    { _id: bookingId, paymentStatus: { $ne: 'PAID' } },
    { paymentStatus: 'PAID', status: 'CONFIRMED' }
  );
  if (updated) {
    const user = await User.findById(booking.user);
    if (user) {
      await sendEmail({ to: user.email, subject: 'Payment received', html: `<p>We received BDT ${booking.total}.</p>` })
        .catch((e) => console.error('Email failed', e));
    }
  }
  return true;
}

export async function POST(req) {
  const result = req.nextUrl.searchParams.get('result');
  const ok = !result && (await confirm(await req.formData()));
  const page = ok ? 'success' : result === 'cancel' ? 'cancel' : 'fail';
  return NextResponse.redirect(new URL(`/payment/${page}`, process.env.NEXTAUTH_URL || req.url), 303);
}