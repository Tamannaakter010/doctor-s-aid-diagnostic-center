// path: src/app/api/bookings/email/route.js
import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import { getSession } from '@/lib/auth';
import Booking from '@/models/Booking';
import User from '@/models/User';
import { sendEmail } from '@/lib/email';

const fail = (error, status) => NextResponse.json({ error }, { status });

export async function POST(req) {
  const session = await getSession();
  const userId = session?.id || session?.userId || session?._id || session?.sub;
  if (!userId) return fail('Please log in', 401);

  try {
    const { bookingId } = await req.json();
    await dbConnect();
    const booking = await Booking.findOne({ _id: bookingId, user: userId });
    const user = await User.findById(userId);
    if (!booking || !user) return fail('Booking not found', 404);

    await sendEmail({
      to: user.email,
      subject: 'Your booking details',
      html: `<p>Tests: ${booking.items.map((i) => i.name).join(', ')}</p><p>Total: BDT ${booking.total}</p><p>Payment: ${booking.paymentStatus}</p>`,
    });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error(error);
    return fail('Email failed', 500);
  }
}