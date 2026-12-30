import { NextResponse } from 'next/server';
import { randomBytes } from 'node:crypto';
import dbConnect from '@/lib/mongodb';
import { getSession } from '@/lib/auth';
import Booking from '@/models/Booking';
import User from '@/models/User';

const fail = (error, status) => NextResponse.json({ error }, { status });

export async function POST(req) {
  const session = await getSession();
  const userId = session?.id || session?.userId || session?._id || session?.sub;
  if (!userId) return fail('Please log in', 401);

  const { bookingId } = await req.json().catch(() => ({}));
  if (!/^[a-f\d]{24}$/i.test(bookingId || '')) return fail('Invalid booking', 400);

  await dbConnect();
  const booking = await Booking.findOne({ _id: bookingId, user: userId });
  const user = await User.findById(userId);
  if (!booking || !user) return fail('Booking not found', 404);
  if (booking.paymentStatus === 'PAID') return fail('Already paid', 409);

  const live = process.env.SSLCOMMERZ_IS_LIVE === 'true';
  const callback = new URL('/api/payment/callback', process.env.NEXTAUTH_URL || req.url).toString();

  const res = await fetch(`https://${live ? 'securepay' : 'sandbox'}.sslcommerz.com/gwprocess/v4/api.php`, {
    method: 'POST',
    body: new URLSearchParams({
      store_id: process.env.SSLCOMMERZ_STORE_ID,
      store_passwd: process.env.SSLCOMMERZ_STORE_PASS,
      total_amount: String(booking.total),
      currency: 'BDT',
      tran_id: bookingId + randomBytes(3).toString('hex'),
      success_url: callback,
      fail_url: `${callback}?result=fail`,
      cancel_url: `${callback}?result=cancel`,
      ipn_url: callback,
      product_name: 'Diagnostic test',
      product_category: 'Healthcare',
      product_profile: 'non-physical-goods',
      shipping_method: 'NO',
      num_of_item: '1',
      cus_name: user.name,
      cus_email: user.email,
      cus_phone: user.phone || '01700000000',
      cus_add1: 'Khulna',
      cus_city: 'Khulna',
      cus_country: 'Bangladesh',
    }),
  });
  const data = await res.json();
  if (data.status !== 'SUCCESS') return fail(data.failedreason || 'Could not start payment', 502);
  return NextResponse.json({ url: data.GatewayPageURL });
}