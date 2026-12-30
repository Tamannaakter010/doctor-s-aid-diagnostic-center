
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import dbConnect from '@/lib/mongodb';
import { getSession } from '@/lib/auth';
import Report from '@/models/Report';

export default async function Page({ params }) {
  const { id } = await params;

  const s = await getSession();
  const user = s?.id || s?.userId || s?._id || s?.sub;

  if (!user) redirect('/login');

  if (!/^[a-f\d]{24}$/i.test(id)) notFound();

  await dbConnect();

  const r = await Report.findOne({
    _id: id,
    $or: [{ user }, { patient: user }, { userId: user }],
  }).lean();

  if (!r) notFound();

  const file = r.fileUrl || r.file || r.url;
  const hasFile = typeof file === 'string' && file.trim().length > 0;

  const title = r.title || r.name || r.testName || 'Medical Report';

  const date = r.createdAt
    ? new Date(r.createdAt).toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      })
    : 'N/A';

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:py-16">
      <div className="mx-auto max-w-3xl">

        {/* Back Navigation */}
        <Link
          href="/patient/reports"
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-red-600"
        >
          ← Back to My Reports
        </Link>

        {/* Main Card */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          {/* Header */}
          <div className="bg-gradient-to-r from-red-600 to-rose-500 px-6 py-8 text-white sm:px-8">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white/15 text-3xl">
                📄
              </div>

              <div>
                <p className="text-sm font-medium text-red-100">
                  Patient Portal
                </p>
                <h1 className="mt-1 text-2xl font-bold sm:text-3xl">
                  Report Details
                </h1>
              </div>
            </div>

            <div className="mt-6 border-t border-white/20 pt-5">
              <p className="text-xs font-medium uppercase tracking-wider text-red-100">
                Report Name
              </p>
              <h2 className="mt-2 text-xl font-bold">
                {title}
              </h2>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 sm:p-8">

            {/* Report Information */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Report ID
                </p>
                <p className="mt-2 font-bold text-slate-800">
                  #{id.slice(-8).toUpperCase()}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Report Date
                </p>
                <p className="mt-2 font-bold text-slate-800">
                  {date}
                </p>
              </div>

            </div>

            {/* Status */}
            <div className={`mt-6 flex items-center gap-3 rounded-xl border p-4 ${
              hasFile
                ? 'border-green-200 bg-green-50'
                : 'border-amber-200 bg-amber-50'
            }`}>
              <span className="text-2xl">
                {hasFile ? '✓' : '◷'}
              </span>

              <div>
                <p className={`text-sm font-bold ${
                  hasFile ? 'text-green-800' : 'text-amber-800'
                }`}>
                  {hasFile ? 'Report Available' : 'Report Not Uploaded Yet'}
                </p>

                <p className={`mt-1 text-xs ${
                  hasFile ? 'text-green-700' : 'text-amber-700'
                }`}>
                  {hasFile
                    ? 'Your diagnostic report is ready to view.'
                    : 'Your report will be available here once uploaded.'}
                </p>
              </div>
            </div>

            {/* Report Action */}
            <div className="mt-8">
              <h3 className="mb-4 text-lg font-bold text-slate-800">
                Report Document
              </h3>

              {hasFile ? (
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-xl bg-red-50 text-3xl">
                    📑
                  </div>

                  <h4 className="mt-4 font-bold text-slate-800">
                    Your Medical Report
                  </h4>

                  <p className="mt-2 text-sm text-slate-500">
                    Click below to view your diagnostic document.
                  </p>

                  <a
                    href={file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-red-100 transition hover:-translate-y-0.5 hover:bg-red-700 sm:w-auto"
                  >
                    <span>↗</span>
                    Open Medical Report
                  </a>
                </div>
              ) : (
                <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-6 py-12 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-amber-50 text-3xl">
                    📋
                  </div>

                  <h4 className="mt-4 font-bold text-slate-800">
                    No File Attached
                  </h4>

                  <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
                    Your report document has not been uploaded yet.
                    Please check again later.
                  </p>
                </div>
              )}
            </div>

            {/* Information */}
            <div className="mt-8 rounded-xl border border-blue-100 bg-blue-50 p-4">
              <div className="flex gap-3">
                <span className="text-xl">ℹ️</span>

                <div>
                  <p className="text-sm font-bold text-blue-900">
                    Important Information
                  </p>

                  <p className="mt-1 text-xs leading-5 text-blue-700">
                    Please keep your medical reports for future
                    reference and consultation with your healthcare
                    provider.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="mt-6 text-center">
          <Link
            href="/patient/reports"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-red-600"
          >
            ← Return to My Reports
          </Link>
        </div>

      </div>
    </div>
  );
}
