
import { getCampsPage } from "@/services/campListing";
import { summaryText } from "@/lib/queryUtils";
import PageFrame from "@/components/common/PageFrame";
import SideFilters, { SortSelect } from "@/components/common/SideFilters";
import CampCard from "@/components/camps/CampCard";
import Pagination from "@/components/common/Pagination";
import EmptyState from "@/components/common/EmptyState";
import {
  HeartPulse,
  CalendarHeart,
  MapPin,
  Sparkles,
  Stethoscope,
} from "lucide-react";

export const metadata = {
  title: "Free Health Camps | Diagnostic Centre",
  description:
    "Find upcoming free health camps near you and register for a spot.",
};

const GROUPS = [
  {
    title: "When",
    type: "radio",
    options: [
      { label: "Upcoming camps", set: { when: "" } },
      { label: "Past camps", set: { when: "past" } },
      { label: "All camps", set: { when: "all" } },
    ],
  },
];

const SORT_OPTIONS = [
  { value: "soonest", label: "Date: earliest first" },
  { value: "latest", label: "Date: latest first" },
];

export default async function FreeCampPage({ searchParams }) {
  const sp = await searchParams;

  const {
    camps,
    total,
    totalPages,
    page,
    pageSize,
    defaultSort,
  } = await getCampsPage(sp);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f7faff]">

      {/* Background Decorations */}
      <div className="pointer-events-none absolute -top-28 right-0 h-80 w-80 rounded-full bg-blue-100/40 blur-3xl" />
      <div className="pointer-events-none absolute left-0 top-[450px] h-72 w-72 rounded-full bg-emerald-100/30 blur-3xl" />

      <div className="relative">

        {/* Hero Section */}
        <section className="mx-auto max-w-7xl px-4 pb-2 pt-1 sm:px-6 lg:px-8 lg:pt-2">
          <div className="relative overflow-hidden rounded-[24px] border border-blue-100/70 bg-gradient-to-br from-white via-blue-50/80 to-emerald-50/60 px-6 py-7 shadow-[0_12px_45px_rgba(37,99,235,0.06)] sm:px-10 sm:py-9">

            {/* Decorative Circles */}
            <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full border-[35px] border-blue-100/30" />
            <div className="pointer-events-none absolute -bottom-24 right-32 h-48 w-48 rounded-full bg-emerald-100/40 blur-2xl" />

            <div className="relative z-10 max-w-2xl">

              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-emerald-700 shadow-sm">
                <Sparkles size={14} />
                Healthcare for everyone
              </div>

              <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                Free Health
                <span className="mt-1 block bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent">
                  Camps
                </span>
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
                Take a step towards a healthier life. Explore our free health
                screening camps, access essential healthcare services and
                reserve your spot today.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2 rounded-xl border border-white bg-white/80 px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm">
                  <HeartPulse size={18} className="text-emerald-600" />
                  Free Healthcare
                </div>

                <div className="flex items-center gap-2 rounded-xl border border-white bg-white/80 px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm">
                  <CalendarHeart size={18} className="text-blue-600" />
                  Easy Registration
                </div>
              </div>
            </div>

            {/* Decorative Medical Icon */}
            <div className="pointer-events-none absolute bottom-6 right-12 hidden h-32 w-32 items-center justify-center rounded-[28px] border border-white/80 bg-white/60 shadow-[0_15px_40px_rgba(37,99,235,0.08)] backdrop-blur-md lg:flex">
              <Stethoscope
                size={66}
                strokeWidth={1.1}
                className="text-emerald-500/80"
              />
              <HeartPulse
                size={23}
                className="absolute right-5 top-5 text-blue-500"
              />
            </div>
          </div>
        </section>

        {/* Main Content */}
        <main className="mx-auto max-w-7xl px-4 pb-12 pt-0 sm:px-6 lg:px-8">

          <PageFrame
            title="Explore Health Camps"
            subtitle="Discover free healthcare services and screening opportunities near you."
            searchPlaceholder="Search camps by name or location..."
            filter={<SideFilters groups={GROUPS} label="Filter Camps" />}
            sort={
              <SortSelect
                options={SORT_OPTIONS}
                defaultValue={defaultSort}
              />
            }
            summary={summaryText({
              total,
              page,
              pageSize,
              singular: "camp",
              plural: "camps",
            })}
          >
            <div className="space-y-6">

              {/* Section Heading */}
              <div className="flex flex-col gap-3 rounded-2xl border border-slate-100 bg-white/80 p-5 shadow-[0_5px_25px_rgba(15,23,42,0.035)] sm:flex-row sm:items-center sm:justify-between sm:px-6">

                <div>
                  <div className="mb-1 flex items-center gap-2">
                    <span className="h-5 w-1 rounded-full bg-gradient-to-b from-blue-600 to-emerald-500" />
                    <h2 className="text-lg font-bold tracking-tight text-slate-900">
                      Available Health Camps
                    </h2>
                  </div>

                  <p className="pl-3 text-sm text-slate-500">
                    Find an upcoming camp and take care of your health.
                  </p>
                </div>

                <div className="flex w-fit items-center gap-3 rounded-xl border border-emerald-100 bg-emerald-50/70 px-4 py-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-emerald-600 shadow-sm">
                    <MapPin size={18} />
                  </span>

                  <div>
                    <p className="text-lg font-extrabold leading-5 text-slate-900">
                      {total}
                    </p>
                    <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
                      Camps Available
                    </p>
                  </div>
                </div>
              </div>

              {/* Camp List */}
              {camps.length === 0 ? (
                <div className="rounded-[24px] border border-slate-100 bg-white px-5 py-14 shadow-[0_8px_30px_rgba(15,23,42,0.04)]">
                  <EmptyState
                    title="No camps found"
                    description="There are no camps matching your search. Try changing the filters or check back later."
                    actionLabel="Clear all filters"
                    actionHref="/free-camp?when=all"
                  />
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {camps.map((camp) => (
                    <div
                      key={camp._id}
                      className="group min-w-0 transition-all duration-300 ease-out hover:-translate-y-1"
                    >
                      <CampCard camp={camp} />
                    </div>
                  ))}
                </div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="mt-10 flex justify-center border-t border-slate-200/70 pt-7">
                  <Pagination
                    page={page}
                    totalPages={totalPages}
                    basePath="/free-camp?when=all"
                    searchParams={sp}
                  />
                </div>
              )}

            </div>
          </PageFrame>
        </main>
      </div>
    </div>
  );
}
