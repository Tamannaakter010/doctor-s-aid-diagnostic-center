
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import dbConnect from '@/lib/mongodb';
import { getSession } from '@/lib/auth';
import Booking from '@/models/Booking';

export default async function Page({ params }) {
  const { id } = await params;

  const s = await getSession();
  const user = s?.id || s?.userId || s?._id || s?.sub;

  if (!user) redirect('/login');

  if (!/^[a-f\d]{24}$/i.test(id)) notFound();

  await dbConnect();

  const b = await Booking.findOne({
    _id: id,
    user,
    paymentStatus: 'PAID',
  }).lean();

  if (!b) notFound();

  const formatDate = (date) =>
    date
      ? new Date(date).toLocaleDateString('en-GB', {
          day: '2-digit',
          month: 'long',
          year: 'numeric',
        })
      : 'N/A';

  const items = b.items || [];

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:py-14">

      <div className="mx-auto max-w-3xl">

        {/* Navigation */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 print:hidden">
          <Link
            href="/patient/payments"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-red-600"
          >
            ← Back to Payments
          </Link>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-red-100 transition hover:bg-red-700"
          >
            <span>🖨️</span>
            Print / Save PDF
          </button>
        </div>

        {/* Invoice */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md print:overflow-visible print:rounded-none print:border-0 print:shadow-none">

          {/* Invoice Header */}
          <div className="bg-gradient-to-r from-red-700 to-rose-500 px-6 py-8 text-white sm:px-10 sm:py-10 print:bg-red-600">

            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">

              <div>
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 text-2xl">
                    🏥
                  </div>

                  <div>
                    <h1 className="text-xl font-extrabold sm:text-2xl">
                      Doctors Aid
                    </h1>
                    <p className="text-sm font-medium text-red-100">
                      Diagnostic Centre
                    </p>
                  </div>
                </div>

                <p className="text-sm text-red-100">
                  Official Payment Invoice
                </p>
              </div>

              <div className="sm:text-right">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-100">
                  Invoice
                </p>

                <h2 className="mt-2 text-3xl font-extrabold tracking-wider">
                  #{id.slice(-8).toUpperCase()}
                </h2>

                <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-green-700">
                  <span>✓</span>
                  PAID
                </div>
              </div>

            </div>
          </div>

          {/* Invoice Body */}
          <div className="p-6 sm:p-10">

            {/* Invoice Information */}
            <div className="grid grid-cols-1 gap-5 border-b border-slate-200 pb-7 sm:grid-cols-2">

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Invoice Number
                </p>

                <p className="mt-2 font-bold text-slate-800">
                  #{id.slice(-8).toUpperCase()}
                </p>
              </div>

              <div className="sm:text-right">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Payment Date
                </p>

                <p className="mt-2 font-bold text-slate-800">
                  {formatDate(b.updatedAt || b.createdAt)}
                </p>
              </div>

            </div>

            {/* Payment Status */}
            <div className="my-7 flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-xl text-green-700">
                ✓
              </div>

              <div>
                <p className="text-sm font-bold text-green-800">
                  Payment Successfully Completed
                </p>

                <p className="mt-1 text-xs text-green-700">
                  This invoice confirms that the payment has been received.
                </p>
              </div>
            </div>

            {/* Services Table */}
            <div>
              <h3 className="mb-4 text-lg font-bold text-slate-800">
                Invoice Details
              </h3>

              <div className="overflow-hidden rounded-xl border border-slate-200">
                <div className="grid grid-cols-[1fr_auto] bg-slate-50 px-4 py-4 text-xs font-bold uppercase tracking-wider text-slate-500 sm:px-6">
                  <span>Description</span>
                  <span>Amount</span>
                </div>

                {items.map((item, index) => (
                  <div
                    key={index}
                    className="grid grid-cols-[1fr_auto] items-center gap-3 border-t border-slate-100 px-4 py-5 sm:px-6"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-600">
                        ✚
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

            {/* Total */}
            <div className="mt-7 rounded-xl bg-slate-50 p-5 sm:p-6">
              <div className="flex items-center justify-between">
                <span className="text-base font-bold text-slate-700">
                  Total Paid
                </span>

                <span className="text-2xl font-extrabold text-red-600 sm:text-3xl">
                  ৳{Number(b.total || 0).toLocaleString('en-BD')}
                </span>
              </div>

              <div className="mt-4 flex justify-end">
                <span className="rounded-full bg-green-100 px-4 py-1.5 text-xs font-bold text-green-700">
                  PAYMENT STATUS: PAID
                </span>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-10 border-t border-dashed border-slate-300 pt-7 text-center">

              <h3 className="text-base font-bold text-slate-800">
                Thank You!
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Thank you for choosing Doctors Aid Diagnostic Centre.
              </p>

              <p className="mt-5 text-xs text-slate-400">
                This is a computer-generated invoice.
              </p>

            </div>

          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="mt-6 text-center print:hidden">
          <Link
            href="/patient"
            className="text-sm font-semibold text-slate-500 transition hover:text-red-600"
          >
            ← Return to Patient Dashboard
          </Link>
        </div>

      </div>

      {/* Print Styles */}
      <style>{`
        @media print {
          @page {
            size: A4;
            margin: 15mm;
          }

          body {
            background: white !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }

          .print\\:hidden {
            display: none !important;
          }

          .print\\:shadow-none {
            box-shadow: none !important;
          }
        }
      `}</style>

    </div>
  );
}
