
// src/app/admin/page.js
import Link from "next/link";
import {
  CalendarCheck,
  Stethoscope,
  Syringe,
  BriefcaseBusiness,
  FileText,
  ArrowUpRight,
  Activity,
  ChartColumnIncreasing,
} from "lucide-react";
import { getDashboardStats } from "@/services/stats";

export const dynamic = "force-dynamic";

const icons = {
  Appointments: CalendarCheck,
  Doctors: Stethoscope,
  Vaccines: Syringe,
  Jobs: BriefcaseBusiness,
  Applications: FileText,
};

const colors = {
  Appointments: "bg-blue-50 text-blue-600 ring-blue-100",
  Doctors: "bg-violet-50 text-violet-600 ring-violet-100",
  Vaccines: "bg-emerald-50 text-emerald-600 ring-emerald-100",
  Jobs: "bg-amber-50 text-amber-600 ring-amber-100",
  Applications: "bg-rose-50 text-rose-600 ring-rose-100",
};

export default async function AdminDashboardPage() {
  const { totals, week } = await getDashboardStats();
  const max = Math.max(1, ...week.map((d) => d.count));

  const cards = [
    { label: "Appointments", value: totals.appointments },
    { label: "Doctors", value: totals.doctors, href: "/admin/doctors" },
    { label: "Vaccines", value: totals.vaccines, href: "/admin/vaccines" },
    { label: "Jobs", value: totals.jobs, href: "/admin/career" },
    { label: "Applications", value: totals.applications, href: "/admin/career" },
  ];

  return (
    <div className="min-h-screen space-y-7 pb-8">
      {/* Header */}
      <div className="relative overflow-hidden rounded-2xl border border-blue-100 bg-gradient-to-br from-white via-blue-50/70 to-indigo-50/80 px-6 py-7 shadow-sm sm:px-8">
        <div className="relative z-10">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-3 py-1 text-xs font-semibold tracking-wide text-blue-700">
            <Activity size={14} />
            ADMIN OVERVIEW
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-slate-800 sm:text-3xl">
            Dashboard
          </h1>

          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
            Welcome back! Here&apos;s an overview of your diagnostic centre&apos;s
            activities and performance.
          </p>
        </div>

        <div className="pointer-events-none absolute -right-8 -top-16 h-56 w-56 rounded-full bg-blue-200/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 right-32 h-48 w-48 rounded-full bg-indigo-200/30 blur-3xl" />
      </div>

      {/* Statistics */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-800">
              Overview Statistics
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              A quick look at your centre&apos;s key numbers
            </p>
          </div>
          <span className="hidden rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-500 sm:inline-flex">
            All time
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
          {cards.map(({ label, value, href }) => {
            const Icon = icons[label];
            const card = (
              <div className="group relative h-full overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-100/50">
                <div className="flex items-start justify-between">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ring-1 ${colors[label]}`}
                  >
                    <Icon size={22} strokeWidth={1.8} />
                  </div>

                  {href && (
                    <ArrowUpRight
                      size={18}
                      className="text-slate-300 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-600"
                    />
                  )}
                </div>

                <div className="mt-5">
                  <p className="text-sm font-medium text-slate-500">
                    {label}
                  </p>
                  <p className="mt-1 text-3xl font-bold tracking-tight text-slate-800">
                    {value}
                  </p>
                </div>

                <div className="absolute -bottom-8 -right-8 h-24 w-24 rounded-full bg-slate-50 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </div>
            );

            return href ? (
              <Link
                key={label}
                href={href}
                className="block h-full rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                {card}
              </Link>
            ) : (
              <div key={label} className="h-full">
                {card}
              </div>
            );
          })}
        </div>
      </section>

      {/* Appointment Chart */}
      <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <ChartColumnIncreasing size={22} />
            </div>

            <div>
              <h2 className="font-bold text-slate-800">
                Appointment Activity
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                New appointments over the last 7 days
              </p>
            </div>
          </div>

          <span className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
            Last 7 days
          </span>
        </div>

        <div className="mt-8 flex h-56 items-end gap-2 border-b border-slate-100 pb-2 sm:gap-4">
          {week.map(({ date, count }) => {
            const height = count > 0 ? Math.max(5, (count / max) * 100) : 0;

            return (
              <div
                key={date}
                className="group flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2"
              >
                <span className="text-xs font-semibold tabular-nums text-slate-600 transition-colors group-hover:text-blue-600">
                  {count}
                </span>

                <div className="flex h-full w-full items-end justify-center">
                  <div
                    className="w-full max-w-12 rounded-t-lg bg-gradient-to-t from-blue-600 to-sky-400 transition-all duration-300 group-hover:from-indigo-600 group-hover:to-blue-400"
                    style={{ height: `${height}%` }}
                  />
                </div>

                <span className="whitespace-nowrap text-[10px] font-medium text-slate-400 sm:text-xs">
                  {date.slice(8)}/{date.slice(5, 7)}
                </span>
              </div>
            );
          })}
        </div>

        <div className="mt-4 flex items-center justify-center gap-2">
          <span className="h-2 w-2 rounded-full bg-blue-500" />
          <span className="text-xs font-medium text-slate-400">
            Daily appointments
          </span>
        </div>
      </section>
    </div>
  );
}
