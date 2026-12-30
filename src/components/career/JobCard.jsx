
import Link from "next/link";
import {
  BriefcaseBusiness,
  CalendarClock,
  MapPin,
  ArrowUpRight,
  Users,
  Wallet,
  Clock3,
} from "lucide-react";

import { formatDate } from "@/lib/queryUtils";

export default function JobCard({ job }) {
  return (
    <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-xl hover:shadow-teal-900/5 sm:p-6">

      {/* Top Decorative Line */}
      <div className="absolute left-0 top-0 h-1 w-0 bg-gradient-to-r from-teal-500 to-cyan-500 transition-all duration-300 group-hover:w-full" />

      <div>
        {/* Header */}
        <div className="flex items-start justify-between gap-3">

          <div className="flex min-w-0 items-start gap-3">

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-600 transition-colors duration-300 group-hover:bg-teal-600 group-hover:text-white">
              <BriefcaseBusiness className="h-6 w-6" />
            </div>

            <div className="min-w-0">
              <h3 className="text-lg font-bold leading-snug text-gray-900 transition-colors group-hover:text-teal-700">
                <Link
                  href={`/career/${job._id}`}
                  className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
                >
                  {job.title}
                </Link>
              </h3>

              {job.department && (
                <p className="mt-1 text-sm font-medium text-gray-500">
                  {job.department}
                </p>
              )}
            </div>

          </div>

          {job.type && (
            <span className="shrink-0 rounded-full border border-teal-100 bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700">
              {job.type}
            </span>
          )}

        </div>

        {/* Job Information */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">

          {job.location && (
            <div className="flex items-center gap-2.5 rounded-xl bg-gray-50 p-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-teal-600 shadow-sm">
                <MapPin className="h-4 w-4" />
              </div>

              <div className="min-w-0">
                <p className="text-[11px] font-medium uppercase tracking-wider text-gray-400">
                  Location
                </p>
                <p className="mt-0.5 truncate text-sm font-semibold text-gray-700">
                  {job.location}
                </p>
              </div>
            </div>
          )}

          <div className="flex items-center gap-2.5 rounded-xl bg-gray-50 p-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-teal-600 shadow-sm">
              <CalendarClock className="h-4 w-4" />
            </div>

            <div className="min-w-0">
              <p className="text-[11px] font-medium uppercase tracking-wider text-gray-400">
                Application Deadline
              </p>
              <p className="mt-0.5 truncate text-sm font-semibold text-gray-700">
                {job.deadline
                  ? formatDate(job.deadline)
                  : "Open until filled"}
              </p>
            </div>
          </div>

        </div>

        {/* Additional Details */}
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-gray-100 pt-4">

          {job.experience && (
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Clock3 className="h-4 w-4 text-gray-400" />
              <span>{job.experience}</span>
            </div>
          )}

          {job.vacancies > 0 && (
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Users className="h-4 w-4 text-gray-400" />
              <span>
                {job.vacancies}{" "}
                {job.vacancies === 1 ? "Vacancy" : "Vacancies"}
              </span>
            </div>
          )}

          {typeof job.salary === "string" && job.salary && (
            <div className="flex items-center gap-2 text-sm font-semibold text-teal-700">
              <Wallet className="h-4 w-4" />
              <span>{job.salary}</span>
            </div>
          )}

        </div>
      </div>

      {/* Footer */}
      <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-4">

        <span className="text-xs font-medium text-gray-400">
          Explore this opportunity
        </span>

        <Link
          href={`/career/${job._id}`}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 text-sm font-semibold text-white shadow-sm shadow-teal-700/20 transition-all duration-300 hover:bg-teal-800 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
        >
          View & Apply
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>

      </div>

    </article>
  );
}
