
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

  const list = await Booking.find({ user })
    .sort({ createdAt: -1 })
    .lean();

  const totalBookings = list.length;
  const paidBookings = list.filter(
    (b) => b.paymentStatus === 'PAID'
  ).length;
  const unpaidBookings = totalBookings - paidBookings;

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
                My Bookings
              </h1>

              <p className="mt-2 text-sm text-slate-500">
                Manage and track all your healthcare bookings.
              </p>
            </div>

            <Link
              href="/appointment"
              className="inline-flex w-fit items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-red-200 transition hover:-translate-y-0.5 hover:bg-red-700"
            >
              <span className="text-lg">+</span>
              Book a Service
            </Link>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Total Bookings
                </p>
                <h2 className="mt-2 text-3xl font-extrabold text-slate-800">
                  {totalBookings}
                </h2>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-2xl">
                📋
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Paid Bookings
                </p>
                <h2 className="mt-2 text-3xl font-extrabold text-green-600">
                  {paidBookings}
                </h2>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-2xl">
                ✓
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Unpaid Bookings
                </p>
                <h2 className="mt-2 text-3xl font-extrabold text-amber-600">
                  {unpaidBookings}
                </h2>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-2xl">
                ◷
              </div>
            </div>
          </div>

        </div>

        {/* Booking List Header */}
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              Booking History
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Your recent booking activities
            </p>
          </div>

          <span className="rounded-lg bg-white px-3 py-2 text-xs font-bold text-slate-600 shadow-sm ring-1 ring-slate-200">
            {totalBookings} Records
          </span>
        </div>

        {/* Empty State */}
        {list.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center shadow-sm">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-red-50 text-4xl">
              🏥
            </div>

            <h3 className="mt-5 text-xl font-bold text-slate-800">
              No Bookings Yet
            </h3>

            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
              You haven't made any bookings yet. Explore our healthcare
              services and book your first appointment.
            </p>

            <Link
              href="/"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-red-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-red-700"
            >
              Explore Services →
            </Link>
          </div>
        )}

        {/* Booking Cards */}
        <div className="space-y-4">
          {list.map((b) => {
            const id = String(b._id);
            const paid = b.paymentStatus === 'PAID';
            const items = b.items || [];

            return (
              <Link
                key={id}
                href={`/patient/bookings/${id}`}
                className="group block overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-red-200 hover:shadow-lg"
              >
                <div className="p-5 sm:p-6">

                  {/* Top Section */}
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">

                    <div className="flex items-start gap-3">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-50 text-xl text-red-600 transition group-hover:bg-red-600 group-hover:text-white">
                        ✚
                      </div>

                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                          Booking ID
                        </p>

                        <h3 className="mt-1 font-bold text-slate-800">
                          #{id.slice(-8).toUpperCase()}
                        </h3>

                        <p className="mt-1 text-xs text-slate-500">
                          Booked on {formatDate(b.createdAt)}
                        </p>
                      </div>
                    </div>

                    {/* Status */}
                    <span
                      className={`flex w-fit items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold ${
                        paid
                          ? 'bg-green-50 text-green-700'
                          : 'bg-amber-50 text-amber-700'
                      }`}
                    >
                      <span
                        className={`h-2 w-2 rounded-full ${
                          paid ? 'bg-green-500' : 'bg-amber-500'
                        }`}
                      />
                      {paid ? 'PAID' : 'UNPAID'}
                    </span>
                  </div>

                  {/* Divider */}
                  <div className="my-5 border-t border-slate-100" />

                  {/* Services */}
                  <div>
                    <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">
                      Booked Services ({items.length})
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

                  {/* Bottom Section */}
                  <div className="mt-6 flex flex-col justify-between gap-4 rounded-xl bg-slate-50 p-4 sm:flex-row sm:items-center">

                    <div>
                      <p className="text-xs font-medium text-slate-500">
                        Total Amount
                      </p>

                      <p className="mt-1 text-xl font-extrabold text-red-600">
                        ৳{Number(b.total || 0).toLocaleString('en-BD')}
                      </p>
                    </div>

                    <span className="inline-flex items-center justify-center gap-2 rounded-lg border border-red-200 bg-white px-4 py-2.5 text-sm font-bold text-red-600 transition group-hover:border-red-600 group-hover:bg-red-600 group-hover:text-white">
                      View Details
                      <span className="transition group-hover:translate-x-1">
                        →
                      </span>
                    </span>

                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-10 border-t border-slate-200 pt-6 text-center">
          <p className="text-xs text-slate-400">
            Your healthcare journey, managed in one place.
          </p>
        </div>

      </div>
    </div>
  );
}
