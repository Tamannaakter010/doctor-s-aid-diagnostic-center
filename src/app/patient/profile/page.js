
import Link from 'next/link';
import { redirect } from 'next/navigation';
import dbConnect from '@/lib/mongodb';
import { getSession } from '@/lib/auth';
import User from '@/models/User';

export default async function Page() {
  const s = await getSession();
  const user = s?.id || s?.userId || s?._id || s?.sub;

  if (!user) redirect('/login');

  await dbConnect();

  const u = await User.findById(user).lean();

  if (!u) redirect('/login');

  const name = u.name || 'Patient';
  const email = u.email || 'Not provided';
  const phone = u.phone || 'Not provided';

  const initial = name.charAt(0).toUpperCase();

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:py-12">

      <div className="mx-auto max-w-4xl">

        {/* Page Heading */}
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-red-500">
            Patient Portal
          </p>

          <h1 className="text-3xl font-extrabold text-slate-800">
            My Profile
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            View your personal information and account details.
          </p>
        </div>

        {/* Profile Header */}
        <div className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-r from-red-700 via-red-600 to-rose-500 p-6 text-white shadow-xl shadow-red-100 sm:p-9">

          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/10" />
          <div className="absolute -bottom-24 right-28 h-48 w-48 rounded-full bg-white/10" />

          <div className="relative flex flex-col items-center gap-5 sm:flex-row">

            <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full border-4 border-white/30 bg-white text-4xl font-extrabold text-red-600 shadow-lg">
              {initial}
            </div>

            <div className="text-center sm:text-left">
              <p className="text-sm font-medium text-red-100">
                Welcome to your account
              </p>

              <h2 className="mt-1 text-2xl font-extrabold sm:text-3xl">
                {name}
              </h2>

              <p className="mt-2 text-sm text-red-100">
                {email}
              </p>

              <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-xs font-semibold text-white">
                <span className="h-2 w-2 rounded-full bg-green-300" />
                Patient Account
              </div>
            </div>

          </div>
        </div>

        {/* Personal Information */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5 sm:px-8">
            <div>
              <h3 className="text-lg font-bold text-slate-800">
                Personal Information
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Your registered account details
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-xl text-red-600">
              👤
            </div>
          </div>

          <div className="divide-y divide-slate-100 px-6 sm:px-8">

            {/* Name */}
            <div className="flex items-center gap-4 py-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-50 text-lg">
                👤
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Full Name
                </p>

                <p className="mt-1 break-words font-semibold text-slate-800">
                  {name}
                </p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-center gap-4 py-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-lg">
                ✉️
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Email Address
                </p>

                <p className="mt-1 break-all font-semibold text-slate-800">
                  {email}
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-center gap-4 py-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-50 text-lg">
                📞
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Phone Number
                </p>

                <p className="mt-1 font-semibold text-slate-800">
                  {phone}
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Account Information */}
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">

          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-xl">
              🔒
            </div>

            <div>
              <h3 className="font-bold text-slate-800">
                Account Privacy
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Your personal information is associated with your patient
                account. Please keep your login credentials secure and
                contact the diagnostic centre if your registered information
                needs to be updated.
              </p>
            </div>
          </div>

        </div>

        {/* Quick Navigation */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">

          <Link
            href="/patient"
            className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-red-200 hover:shadow-md"
          >
            <div>
              <p className="font-bold text-slate-800 group-hover:text-red-600">
                Patient Dashboard
              </p>

              <p className="mt-1 text-sm text-slate-500">
                View your account overview
              </p>
            </div>

            <span className="text-xl text-red-500">→</span>
          </Link>

          <Link
            href="/patient/bookings"
            className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-red-200 hover:shadow-md"
          >
            <div>
              <p className="font-bold text-slate-800 group-hover:text-red-600">
                My Bookings
              </p>

              <p className="mt-1 text-sm text-slate-500">
                View your appointments and services
              </p>
            </div>

            <span className="text-xl text-red-500">→</span>
          </Link>

        </div>

      </div>
    </div>
  );
}
