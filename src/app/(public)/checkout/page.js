// path: src/app/(public)/checkout/page.js
import { redirect } from 'next/navigation';
import dbConnect from '@/lib/mongodb';
import { getSession } from '@/lib/auth';
import Booking from '@/models/Booking';
import Link from 'next/link';
import PayButton from '@/components/PayButton';
import EmailButton from '@/components/EmailButton';

export default async function Page() {
  const s = await getSession();
  const user = s?.id || s?.userId || s?._id || s?.sub;
  if (!user) redirect('/login');
  await dbConnect();
  const list = await Booking.find({ user, paymentStatus: { $ne: 'PAID' } }).sort({ createdAt: -1 }).lean();

  return (
    <div className="mx-auto max-w-2xl p-6">
      <h1 className="mb-4 text-2xl font-semibold text-red-600">Checkout</h1>
      {list.length === 0 && <p>No unpaid bookings.</p>}
      {list.map((b) => (
        <div key={String(b._id)} className="mb-4 space-y-3 rounded-lg border p-4">
          <p>{b.items.map((i) => i.name).join(', ')}</p>
          <p className="font-bold">Total: ৳{b.total}</p>
          <Link href={`/patient/bookings/${b._id}`} className="underline">View details</Link>
          <PayButton bookingId={String(b._id)} />
          <EmailButton bookingId={String(b._id)} />
        </div>
      ))}
    </div>
  );
}