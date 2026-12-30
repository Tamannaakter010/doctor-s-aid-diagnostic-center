
import Link from 'next/link';
import { redirect } from 'next/navigation';
import dbConnect from '@/lib/mongodb';
import { getSession } from '@/lib/auth';
import Booking from '@/models/Booking';

export default async function Page() {
  const s = await getSession();
  const user = s?.id || s?.userId || s?._id || s?.sub;

  if (!user) redirect('/login');

  await dbConnect();

  const list = await Booking.find({
    user,
    paymentStatus: 'PAID',
  })
    .sort({ updatedAt: -1 })
    .lean();

  const totalPayments = list.length;

  const totalAmount = list.reduce(
    (sum, booking) => sum + Number(booking.total || 0),
    0
  );

  const formatDate = (date) =>
    date
      ? new Date(date).toLocaleDateString('en-GB', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        })
      : 'N/A';

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:py-14">
      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <div className="mb-8">
          <Link
            href="/patient"
            className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-red-600"
          >
            ← Patient Dashboard
          </Link>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-red-600">
                Patient Portal
              </p>

              <h1 className="text-3xl font-extrabold tracking-tight text-slate-800 sm:text-4xl">
                My Payments
              </h1>

              <p className="mt-2 text-sm text-slate-500">
                Track your completed payments and access your invoices.
              </p>
            </div>

            <div className="flex w-fit items-center gap-3 rounded-xl border border-slate-200 bg-white px-5 py-3 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-2xl">
                💳
              </div>

              <div>
                <p className="text-xs font-medium text-slate-500">
                  Successful Payments
                </p>
                <p className="text-2xl font-extrabold text-slate-800">
                  {totalPayments}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Summary */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2">

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Total Amount Paid
                </p>

                <h2 className="mt-3 text-3xl font-extrabold text-green-600">
                  ৳{totalAmount.toLocaleString('en-BD')}
                </h2>

                <p className="mt-2 text-xs text-slate-400">
                  Across all successful bookings
                </p>
              </div>

              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-green-50 text-2xl">
                ৳
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Completed Transactions
                </p>

                <h2 className="mt-3 text-3xl font-extrabold text-slate-800">
                  {totalPayments}
                </h2>

                <p className="mt-2 text-xs text-slate-400">
                  Successfully completed payments
                </p>
              </div>

              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-red-50 text-2xl">
                ✓
              </div>
            </div>
          </div>

        </div>

        {/* Payment History Heading */}
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              Payment History
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Your recent successful transactions
            </p>
          </div>

          <span className="rounded-lg bg-white px-3 py-2 text-xs font-bold text-slate-600 shadow-sm ring-1 ring-slate-200">
            {totalPayments} Records
          </span>
        </div>

        {/* Empty State */}
        {list.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center shadow-sm">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-50 text-4xl">
              💳
            </div>

            <h3 className="mt-5 text-xl font-bold text-slate-800">
              No Payments Yet
            </h3>

            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
              You haven't completed any payments yet. Your successful
              transactions will appear here.
            </p>

            <Link
              href="/patient/bookings"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-red-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-red-700"
            >
              View My Bookings →
            </Link>
          </div>
        )}

        {/* Payment Cards */}
        <div className="space-y-4">
          {list.map((b) => {
            const id = String(b._id);
            const items = b.items || [];

            return (
              <div
                key={id}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-green-200 hover:shadow-lg"
              >
                <div className="p-5 sm:p-6">

                  {/* Top Section */}
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">

                    <div className="flex items-start gap-3">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-50 text-2xl text-green-600 transition group-hover:bg-green-600 group-hover:text-white">
                        ✓
                      </div>

                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                          Transaction / Booking ID
                        </p>

                        <h3 className="mt-1 font-bold text-slate-800">
                          #{id.slice(-8).toUpperCase()}
                        </h3>

                        <p className="mt-1 text-xs text-slate-500">
                          Payment Date: {formatDate(b.updatedAt || b.createdAt)}
                        </p>
                      </div>
                    </div>

                    <span className="flex w-fit items-center gap-2 rounded-full bg-green-50 px-3 py-1.5 text-xs font-bold text-green-700">
                      <span className="h-2 w-2 rounded-full bg-green-500" />
                      PAID SUCCESSFULLY
                    </span>
                  </div>

                  {/* Divider */}
                  <div className="my-5 border-t border-slate-100" />

                  {/* Services */}
                  <div>
                    <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">
                      Paid Services ({items.length})
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {items.map((item, index) => (
                        <span
                          key={index}
                          className="rounded-lg bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-600 ring-1 ring-slate-200"
                        >
                          {item.name}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Amount & Actions */}
                  <div className="mt-6 flex flex-col justify-between gap-4 rounded-xl bg-slate-50 p-4 sm:flex-row sm:items-center">

                    <div>
                      <p className="text-xs font-medium text-slate-500">
                        Amount Paid
                      </p>

                      <p className="mt-1 text-2xl font-extrabold text-green-600">
                        ৳{Number(b.total || 0).toLocaleString('en-BD')}
                      </p>
                    </div>

                    <div className="flex flex-col gap-2 sm:flex-row">
                      <Link
                        href={`/patient/bookings/${id}`}
                        className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-600 transition hover:border-red-200 hover:text-red-600"
                      >
                        Booking Details
                      </Link>

                      <Link
                        href={`/patient/payments/${id}/invoice`}
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-red-700"
                      >
                        📄 View Invoice
                      </Link>
                    </div>

                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Security Information */}
        <div className="mt-8 rounded-2xl border border-blue-100 bg-blue-50 p-5">
          <div className="flex gap-3">
            <span className="text-2xl">🔒</span>

            <div>
              <h3 className="text-sm font-bold text-blue-900">
                Payment Information
              </h3>

              <p className="mt-1 text-xs leading-5 text-blue-700">
                Your payment history is maintained in your personal
                patient account. Keep your invoices for future reference.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-10 border-t border-slate-200 pt-6 text-center">
          <p className="text-xs text-slate-400">
            Thank you for choosing our healthcare services.
          </p>
        </div>

      </div>
    </div>
  );
}
