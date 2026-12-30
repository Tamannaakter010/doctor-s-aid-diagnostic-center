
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

  const total = await Booking.countDocuments({ user });
  const paid = await Booking.countDocuments({
    user,
    paymentStatus: 'PAID',
  });
  const unpaid = total - paid;

  const paidPercentage =
    total > 0 ? Math.round((paid / total) * 100) : 0;

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:py-14">
      <div className="mx-auto max-w-6xl">

        {/* Welcome Header */}
        <div className="mb-8 overflow-hidden rounded-2xl bg-gradient-to-r from-red-600 to-rose-500 p-6 text-white shadow-lg shadow-red-100 sm:p-9">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-red-100">
                Patient Portal
              </p>

              <h1 className="text-3xl font-extrabold sm:text-4xl">
                Welcome Back!
              </h1>

              <p className="mt-3 max-w-lg text-sm leading-6 text-red-100 sm:text-base">
                Manage your bookings, monitor payments and access
                your medical reports from your personal dashboard.
              </p>

              <Link
                href="/appointment"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-red-600 shadow-sm transition hover:-translate-y-0.5 hover:bg-red-50"
              >
                + Book an Appointment
              </Link>
            </div>

            <div className="hidden h-32 w-32 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-6xl sm:flex">
              🏥
            </div>
          </div>
        </div>

        {/* Dashboard Heading */}
        <div className="mb-5">
          <h2 className="text-xl font-bold text-slate-800">
            Dashboard Overview
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Here is a summary of your booking activities.
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

          {/* Total */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Total Bookings
                </p>
                <h3 className="mt-3 text-3xl font-extrabold text-slate-800">
                  {total}
                </h3>
                <p className="mt-2 text-xs text-slate-400">
                  All your bookings
                </p>
              </div>

              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-red-50 text-2xl">
                📋
              </div>
            </div>
          </div>

          {/* Paid */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Paid Bookings
                </p>
                <h3 className="mt-3 text-3xl font-extrabold text-green-600">
                  {paid}
                </h3>
                <p className="mt-2 text-xs text-slate-400">
                  Successfully paid
                </p>
              </div>

              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-green-50 text-2xl">
                ✓
              </div>
            </div>
          </div>

          {/* Unpaid */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Unpaid Bookings
                </p>
                <h3 className="mt-3 text-3xl font-extrabold text-amber-600">
                  {unpaid}
                </h3>
                <p className="mt-2 text-xs text-slate-400">
                  Pending payment
                </p>
              </div>

              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-amber-50 text-2xl">
                ◷
              </div>
            </div>
          </div>

        </div>

        {/* Payment Summary */}
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-lg font-bold text-slate-800">
                Payment Summary
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Your booking payment completion status.
              </p>
            </div>

            <span className="text-2xl font-extrabold text-red-600">
              {paidPercentage}%
            </span>
          </div>

          <div className="mt-5 h-3 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-red-500 to-rose-400 transition-all"
              style={{ width: `${paidPercentage}%` }}
            />
          </div>

          <div className="mt-3 flex justify-between text-xs text-slate-500">
            <span>{paid} Paid</span>
            <span>{unpaid} Unpaid</span>
          </div>
        </div>

        {/* Quick Access */}
        <div className="mt-10">
          <div className="mb-5">
            <h2 className="text-xl font-bold text-slate-800">
              Quick Access
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Easily access your patient services.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

            {/* Bookings */}
            <Link
              href="/patient/bookings"
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-red-200 hover:shadow-lg"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-2xl transition group-hover:bg-red-600 group-hover:text-white">
                📋
              </div>

              <h3 className="mt-5 font-bold text-slate-800">
                My Bookings
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                View and manage your appointment and test bookings.
              </p>

              <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-red-600">
                View Bookings →
              </span>
            </Link>

            {/* Reports */}
            <Link
              href="/patient/reports"
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-red-200 hover:shadow-lg"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-2xl transition group-hover:bg-blue-600 group-hover:text-white">
                📄
              </div>

              <h3 className="mt-5 font-bold text-slate-800">
                My Reports
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Access your diagnostic reports and medical documents.
              </p>

              <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-red-600">
                View Reports →
              </span>
            </Link>

            {/* Payments */}
            <Link
              href="/checkout"
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-red-200 hover:shadow-lg"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-2xl transition group-hover:bg-green-600 group-hover:text-white">
                💳
              </div>

              <h3 className="mt-5 font-bold text-slate-800">
                Payments
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Continue to checkout and manage pending payments.
              </p>

              <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-red-600">
                Make Payment →
              </span>
            </Link>

          </div>
        </div>

        {/* Pending Payment Notice */}
        {unpaid > 0 && (
          <div className="mt-8 flex flex-col justify-between gap-5 rounded-2xl border border-amber-200 bg-amber-50 p-6 sm:flex-row sm:items-center">
            <div className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-2xl">
                ⚠️
              </div>

              <div>
                <h3 className="font-bold text-amber-900">
                  Pending Payments
                </h3>

                <p className="mt-1 text-sm leading-6 text-amber-800">
                  You have {unpaid} unpaid booking{unpaid !== 1 ? 's' : ''}.
                  Please review your bookings to complete payment.
                </p>
              </div>
            </div>

            <Link
              href="/patient/bookings"
              className="inline-flex shrink-0 items-center justify-center rounded-xl bg-amber-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-amber-700"
            >
              Review Bookings →
            </Link>
          </div>
        )}

        {/* Footer */}
        <div className="mt-12 border-t border-slate-200 pt-6 text-center">
          <p className="text-xs text-slate-400">
            Your healthcare journey, managed in one place.
          </p>
        </div>

      </div>
    </div>
  );
}
