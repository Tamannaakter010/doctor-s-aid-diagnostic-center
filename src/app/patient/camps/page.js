
import Link from 'next/link';
import { redirect } from 'next/navigation';
import dbConnect from '@/lib/mongodb';
import { getSession } from '@/lib/auth';
import CampRegistration from '@/models/CampRegistration';
import Camp from '@/models/Camp';

export default async function Page() {
  const s = await getSession();
  const user = s?.id || s?.userId || s?._id || s?.sub;

  if (!user) redirect('/login');

  await dbConnect();

  const list = await CampRegistration.find({
    $or: [{ user }, { patient: user }, { userId: user }],
  }).lean();

  const campIds = [
    ...new Set(
      list
        .map((r) => r.camp || r.campId)
        .filter(Boolean)
        .map((id) => String(id))
    ),
  ];

  const camps = campIds.length
    ? await Camp.find({ _id: { $in: campIds } }).lean()
    : [];

  const campMap = new Map(
    camps.map((camp) => [String(camp._id), camp])
  );

  const registrations = list
    .map((registration) => {
      const campId = registration.camp || registration.campId;
      const camp = campMap.get(String(campId));

      if (!camp) return null;

      return { registration, camp };
    })
    .filter(Boolean);

  const totalCamps = registrations.length;

  const getDate = (date) => {
    if (!date) return null;

    const parsed = new Date(date);

    if (Number.isNaN(parsed.getTime())) return null;

    return parsed.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:py-12">

      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-red-500">
            Patient Portal
          </p>

          <h1 className="text-3xl font-extrabold text-slate-800">
            My Health Camps
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            View the health camps you have registered for.
          </p>
        </div>

        {/* Hero */}
        <div className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-r from-red-700 via-red-600 to-rose-500 p-6 text-white shadow-xl shadow-red-100 sm:p-9">

          <div className="absolute -right-12 -top-20 h-64 w-64 rounded-full bg-white/10" />
          <div className="absolute -bottom-24 right-32 h-48 w-48 rounded-full bg-white/10" />

          <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">

            <div>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 text-2xl">
                🏥
              </div>

              <h2 className="text-2xl font-extrabold sm:text-3xl">
                Your Health Journey
              </h2>

              <p className="mt-2 max-w-lg text-sm leading-6 text-red-100">
                Keep track of your registered health camps and stay
                connected with healthcare services.
              </p>
            </div>

            <div className="rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-sm sm:min-w-40">
              <p className="text-sm font-medium text-red-100">
                Total Registrations
              </p>

              <p className="mt-2 text-4xl font-extrabold">
                {totalCamps}
              </p>

              <p className="mt-1 text-xs text-red-100">
                Registered camps
              </p>
            </div>

          </div>
        </div>

        {/* Section Heading */}
        <div className="mb-5 flex items-center justify-between gap-3">
          <div>
            <h3 className="text-xl font-bold text-slate-800">
              Registered Camps
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Your health camp registration history
            </p>
          </div>

          <span className="rounded-full bg-red-50 px-3 py-1.5 text-xs font-bold text-red-600">
            {totalCamps} {totalCamps === 1 ? 'Camp' : 'Camps'}
          </span>
        </div>

        {/* Empty State */}
        {registrations.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center shadow-sm">

            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-red-50 text-4xl">
              🏥
            </div>

            <h3 className="mt-5 text-xl font-bold text-slate-800">
              No Camp Registrations Yet
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
              You have not registered for any health camps yet.
              Explore available camps and take a step towards better health.
            </p>

            <Link
              href="/camps"
              className="mt-6 inline-flex items-center justify-center rounded-xl bg-red-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-red-100 transition hover:bg-red-700"
            >
              Explore Health Camps →
            </Link>

          </div>
        ) : (

          /* Camp Cards */
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

            {registrations.map(({ registration, camp }) => {
              const title = camp.title || camp.name || 'Health Camp';

              const date =
                getDate(camp.date) ||
                getDate(camp.startDate) ||
                getDate(registration.createdAt);

              const location =
                camp.location ||
                camp.venue ||
                camp.address ||
                null;

              return (
                <div
                  key={String(camp._id)}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-red-200 hover:shadow-lg"
                >

                  {/* Card Top */}
                  <div className="relative flex h-28 items-center justify-center overflow-hidden bg-gradient-to-br from-red-50 to-rose-100">

                    <div className="absolute -right-8 -top-10 h-32 w-32 rounded-full bg-red-200/30" />

                    <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-3xl shadow-sm">
                      🏥
                    </div>

                    <span className="absolute right-4 top-4 rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700">
                      Registered
                    </span>
                  </div>

                  {/* Card Content */}
                  <div className="p-5">

                    <h3 className="text-lg font-bold text-slate-800 transition group-hover:text-red-600">
                      {title}
                    </h3>

                    <div className="mt-4 space-y-3">

                      {date && (
                        <div className="flex items-center gap-3 text-sm text-slate-500">
                          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-50">
                            📅
                          </span>

                          <div>
                            <p className="text-xs text-slate-400">
                              Camp Date
                            </p>

                            <p className="font-semibold text-slate-700">
                              {date}
                            </p>
                          </div>
                        </div>
                      )}

                      {location && (
                        <div className="flex items-center gap-3 text-sm text-slate-500">
                          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50">
                            📍
                          </span>

                          <div className="min-w-0">
                            <p className="text-xs text-slate-400">
                              Location
                            </p>

                            <p className="break-words font-semibold text-slate-700">
                              {location}
                            </p>
                          </div>
                        </div>
                      )}

                      {registration.createdAt && (
                        <div className="flex items-center gap-3 text-sm text-slate-500">
                          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-green-50">
                            ✓
                          </span>

                          <div>
                            <p className="text-xs text-slate-400">
                              Registration Date
                            </p>

                            <p className="font-semibold text-slate-700">
                              {getDate(registration.createdAt)}
                            </p>
                          </div>
                        </div>
                      )}

                    </div>

                    <div className="mt-5 border-t border-slate-100 pt-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-green-700">
                          ✓ Registration Recorded
                        </span>

                        <span className="text-sm font-bold text-red-500">
                          Health Camp
                        </span>
                      </div>
                    </div>

                  </div>
                </div>
              );
            })}

          </div>
        )}

        {/* Bottom Navigation */}
        <div className="mt-8 flex flex-wrap gap-3">

          <Link
            href="/patient"
            className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-600 transition hover:border-red-200 hover:text-red-600"
          >
            ← Dashboard
          </Link>

          <Link
            href="/camps"
            className="rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-red-100 transition hover:bg-red-700"
          >
            Explore More Camps →
          </Link>

        </div>

      </div>
    </div>
  );
}
