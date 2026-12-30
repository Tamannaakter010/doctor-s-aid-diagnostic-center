// path: src/lib/sslcommerz.js
import { NextResponse } from 'next/server';
import { connectDB, Booking } from '@/lib/deps';
import Payment from '@/models/Payment';
import { sendMail } from '@/lib/mailer';
import { paymentSuccessEmail } from '@/lib/emailTemplates';

const BASE = process.env.SSLCOMMERZ_IS_LIVE === 'true'
  ? 'https://securepay.sslcommerz.com'
  : 'https://sandbox.sslcommerz.com';
const auth = () => ({ store_id: process.env.SSLCOMMERZ_STORE_ID, store_passwd: process.env.SSLCOMMERZ_STORE_PASS });

export const appUrl = (path) => new URL(path, process.env.NEXTAUTH_URL).toString();

export async function initPayment(fields) {
  const res = await fetch(`${BASE}/gwprocess/v4/api.php`, {
    method: 'POST',
    body: new URLSearchParams({ ...auth(), ...fields }),
  });
  return res.json();
}

// SSLCommerz er server theke verify kore tobei paid mark kora hoy
export async function confirmPayment(form) {
  const tranId = String(form.get('tran_id') || '');
  const valId = String(form.get('val_id') || '');
  if (!tranId || !valId) return false;

  await connectDB();
  const payment = await Payment.findOne({ tranId });
  if (!payment) return false;

  const q = new URLSearchParams({ val_id: valId, ...auth(), format: 'json' });
  const data = await (await fetch(`${BASE}/validator/api/validationserverAPI.php?${q}`, { cache: 'no-store' })).json();

  const ok = ['VALID', 'VALIDATED'].includes(data.status)
    && data.tran_id === tranId
    && data.currency_type === 'BDT'
    && Math.abs(Number(data.currency_amount) - payment.amount) < 0.01;
  if (!ok) return false;

  // success ar ipn duitai ashte pare: ekbar-i update ar email hobe
  const updated = await Payment.findOneAndUpdate(
    { tranId, status: { $ne: 'paid' } },
    { status: 'paid', valId, method: data.card_type },
    { returnDocument: 'after' }
  );
  const booking = await Booking.findByIdAndUpdate(payment.bookingId, { status: 'paid' }, { returnDocument: 'after' });
  if (updated && booking?.email) {
    await sendMail({ to: booking.email, ...paymentSuccessEmail({ name: booking.name, amount: updated.amount, tranId }) })
      .catch((e) => console.error('Email failed', e));
  }
  return true;
}

// fail/cancel: shudhu pending payment bodlay
export async function closePayment(req, status) {
  const tranId = String((await req.formData()).get('tran_id') || '');
  await connectDB();
  await Payment.updateOne({ tranId, status: 'pending' }, { status });
  return NextResponse.redirect(appUrl(`/payment/${status === 'failed' ? 'fail' : 'cancel'}`), 303);
}