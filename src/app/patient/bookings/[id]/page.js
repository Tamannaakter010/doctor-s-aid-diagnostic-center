
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import dbConnect from '@/lib/mongodb';
import { getSession } from '@/lib/auth';
import Booking from '@/models/Booking';
import PayButton from '@/components/PayButton';
import EmailButton from '@/components/EmailButton';

export default async function Page({ params }) {
  const s = await getSession();
  const user = s?.id || s?.userId || s?._id || s?.sub;

  if (!user) redirect('/login');

  const { id } = await params;

  if (!/^[a-f\d]{24}$/i.test(id)) notFound();

  await dbConnect();

  const b = await Booking.findOne({ _id: id, user }).lean();

  if (!b) notFound();

  const paid = b.paymentStatus === 'PAID';

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:py-16">

      <div className="mx-auto max-w-3xl">

        {/* Page Header */}
        <div className="mb-8">
          <Link
            href="/patient/bookings"
            className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-red-600"
          >
            <span>←</span> Back to My Bookings
          </Link>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-red-600">
                Patient Portal
              </p>
              <h1 className="text-3xl font-bold tracking-tight text-slate-800 sm:text-4xl">
                Booking Details
              </h1>
              <p className="mt-2 text-sm text-slate-500">
                Review your appointment and payment information.
              </p>
            </div>

            <div className={`flex w-fit items-center gap-2 rounded-full px-4 py-2 text-sm font-bold ${
              paid
                ? 'bg-green-100 text-green-700'
                : 'bg-amber-100 text-amber-700'
            }`}>
              <span className={`h-2.5 w-2.5 rounded-full ${
                paid ? 'bg-green-500' : 'bg-amber-500'
              }`} />
              {paid ? 'Payment Completed' : 'Payment Pending'}
            </div>
          </div>
        </div>

        {/* Main Card */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          {/* Booking Header */}
          <div className="bg-gradient-to-r from-red-600 to-rose-500 px-6 py-7 text-white sm:px-8">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white/15 text-3xl">
                🏥
              </div>

              <div>
                <p className="text-sm font-medium text-red-100">
                  Booking Confirmation
                </p>
                <h2 className="mt-1 text-xl font-bold sm:text-2xl">
                  Your Booking Summary
                </h2>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 border-t border-white/20 pt-5 sm:grid-cols-2">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-red-100">
                  Booking ID
                </p>
                <p className="mt-1 font-semibold tracking-wider">
                  #{id.slice(-8).toUpperCase()}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-red-100">
                  Booking Date
                </p>
                <p className="mt-1 font-semibold">
                  {b.createdAt
                    ? new Date(b.createdAt).toLocaleDateString('en-GB', {
                        day: '2-digit',
                        month: 'long',
                        year: 'numeric',
                      })
                    : 'N/A'}
                </p>
              </div>
            </div>
          </div>

          {/* Booking Content */}
          <div className="p-6 sm:p-8">

            {/* Items */}
            <div>
              <div className="mb-5 flex items-center justify-between">
                <h3 className="text-lg font-bold text-slate-800">
                  Booked Services
                </h3>
                <span className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                  {b.items.length} {b.items.length === 1 ? 'Service' : 'Services'}
                </span>
              </div>

              <div className="overflow-hidden rounded-xl border border-slate-200">
                <div className="grid grid-cols-[1fr_auto] bg-slate-50 px-4 py-3 text-xs font-bold uppercase tracking-wider text-slate-500 sm:px-5">
                  <span>Service Name</span>
                  <span>Price</span>
                </div>

                {b.items.map((item, index) => (
                  <div
                    key={index}
                    className="grid grid-cols-[1fr_auto] items-center gap-3 border-t border-slate-100 px-4 py-4 transition hover:bg-slate-50 sm:px-5"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-600">
                        <span className="text-lg">✚</span>
                      </div>
                      <span className="text-sm font-semibold text-slate-700">
                        {item.name}
                      </span>
                    </div>

                    <span className="text-sm font-bold text-slate-800">
                      ৳{Number(item.price || 0).toLocaleString('en-BD')}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Payment Summary */}
            <div className="mt-7 rounded-xl bg-slate-50 p-5 sm:p-6">
              <div className="flex items-center justify-between text-sm text-slate-500">
                <span>Subtotal</span>
                <span>৳{Number(b.total || 0).toLocaleString('en-BD')}</span>
              </div>

              <div className="my-4 border-t border-dashed border-slate-300" />

              <div className="flex items-center justify-between">
                <span className="text-base font-bold text-slate-800">
                  Total Amount
                </span>
                <span className="text-2xl font-extrabold text-red-600">
                  ৳{Number(b.total || 0).toLocaleString('en-BD')}
                </span>
              </div>

              <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
                <span>🔒</span>
                Secure payment information
              </div>
            </div>

            {/* Actions */}
            <div className="mt-8 space-y-3">

              {!paid && (
                <div>
                  <p className="mb-3 text-sm font-semibold text-slate-700">
                    Complete your payment
                  </p>
                  <PayButton bookingId={id} />
                </div>
              )}

              <EmailButton bookingId={id} />

              {paid && (
                <Link
                  href={`/patient/payments/${id}/invoice`}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-5 py-3.5 text-sm font-bold text-red-600 transition hover:border-red-600 hover:bg-red-600 hover:text-white"
                >
                  <span>📄</span>
                  View & Download Invoice
                </Link>
              )}
            </div>

            {/* Footer Note */}
            <div className="mt-8 rounded-xl border border-blue-100 bg-blue-50 p-4">
              <div className="flex gap-3">
                <span className="text-xl">ℹ️</span>
                <div>
                  <p className="text-sm font-bold text-blue-900">
                    Important Information
                  </p>
                  <p className="mt-1 text-xs leading-5 text-blue-700">
                    Please keep your booking ID for future reference.
                    You can use your booking details to track your
                    payment and access your invoice.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="mt-6 text-center">
          <Link
            href="/patient/bookings"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-red-600"
          >
            ← Return to My Bookings
          </Link>
        </div>

        <p className="mt-8 text-center text-xs text-slate-400">
          Thank you for choosing our healthcare services.
        </p>

      </div>
    </div>
  );
}
