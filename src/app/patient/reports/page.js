
import Link from 'next/link';
import { redirect } from 'next/navigation';
import dbConnect from '@/lib/mongodb';
import { getSession } from '@/lib/auth';
import Report from '@/models/Report';

export default async function Page() {
  const s = await getSession();
  const user = s?.id || s?.userId || s?._id || s?.sub;

  if (!user) redirect('/login');

  await dbConnect();

  const list = await Report.find({
    $or: [{ user }, { patient: user }, { userId: user }],
  })
    .sort({ createdAt: -1 })
    .lean();

  const totalReports = list.length;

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
                My Medical Reports
              </h1>

              <p className="mt-2 text-sm text-slate-500">
                Access and manage your diagnostic reports in one place.
              </p>
            </div>

            <div className="flex w-fit items-center gap-3 rounded-xl border border-slate-200 bg-white px-5 py-3 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-2xl">
                📄
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">
                  Total Reports
                </p>
                <p className="text-2xl font-extrabold text-slate-800">
                  {totalReports}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Information Banner */}
        <div className="mb-8 flex gap-4 rounded-2xl border border-blue-100 bg-blue-50 p-5">
          <span className="text-2xl">🔒</span>
          <div>
            <h3 className="text-sm font-bold text-blue-900">
              Your Reports, Securely Stored
            </h3>
            <p className="mt-1 text-xs leading-5 text-blue-700">
              View your available diagnostic reports anytime through your
              personal patient portal.
            </p>
          </div>
        </div>

        {/* Reports Header */}
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              Report History
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Your diagnostic report records
            </p>
          </div>

          <span className="rounded-lg bg-white px-3 py-2 text-xs font-bold text-slate-600 shadow-sm ring-1 ring-slate-200">
            {totalReports} Records
          </span>
        </div>

        {/* Empty State */}
        {list.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center shadow-sm">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-red-50 text-4xl">
              🧪
            </div>

            <h3 className="mt-5 text-xl font-bold text-slate-800">
              No Reports Available
            </h3>

            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
              Your medical reports will appear here once they are
              uploaded to your patient account.
            </p>

            <Link
              href="/"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-red-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-red-700"
            >
              Explore Services →
            </Link>
          </div>
        )}

        {/* Report Cards */}
        <div className="space-y-4">
          {list.map((r) => {
            const id = String(r._id);
            const title = r.title || r.name || r.testName || 'Medical Report';
            const file = r.fileUrl || r.file || r.url;
            const hasFile = typeof file === 'string' && file.trim().length > 0;

            return (
              <div
                key={id}
                className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-red-200 hover:shadow-lg sm:p-6"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                  <div className="flex items-start gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-red-50 text-2xl text-red-600 transition group-hover:bg-red-600 group-hover:text-white">
                      📄
                    </div>

                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Diagnostic Report
                      </p>

                      <h3 className="mt-1 text-base font-bold text-slate-800 sm:text-lg">
                        {title}
                      </h3>

                      <p className="mt-2 text-xs text-slate-500">
                        Report Date: {formatDate(r.createdAt)}
                      </p>

                      <span className={`mt-3 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold ${
                        hasFile
                          ? 'bg-green-50 text-green-700'
                          : 'bg-amber-50 text-amber-700'
                      }`}>
                        <span className={`h-2 w-2 rounded-full ${
                          hasFile ? 'bg-green-500' : 'bg-amber-500'
                        }`} />
                        {hasFile ? 'Report Available' : 'Awaiting Upload'}
                      </span>
                    </div>
                  </div>

                  <Link
                    href={`/patient/reports/${id}`}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-5 py-3 text-sm font-bold text-red-600 transition hover:border-red-600 hover:bg-red-600 hover:text-white"
                  >
                    View Report
                    <span>→</span>
                  </Link>

                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-10 border-t border-slate-200 pt-6 text-center">
          <p className="text-xs text-slate-400">
            Your health records, organized and accessible.
          </p>
        </div>

      </div>
    </div>
  );
}
