
import { getJobsPage } from "@/services/job";
import { summaryText } from "@/lib/queryUtils";

import PageFrame from "@/components/common/PageFrame";
import SideFilters, {
  SortSelect,
} from "@/components/common/SideFilters";

import JobCard from "@/components/career/JobCard";
import Pagination from "@/components/common/Pagination";
import EmptyState from "@/components/common/EmptyState";

export const metadata = {
  title: "Careers | Diagnostic Centre",
  description:
    "Explore career opportunities and join our professional healthcare team.",
};

const SORT_OPTIONS = [
  { value: "newest", label: "Newest first" },
  { value: "deadline", label: "Deadline: soonest" },
  { value: "title", label: "Job title: A-Z" },
];

export default async function CareerPage({ searchParams }) {
  const sp = await searchParams;

  const {
    jobs,
    total,
    totalPages,
    page,
    pageSize,
    types = [],
    departments = [],
  } = await getJobsPage(sp);

  const groups = [
    {
      title: "Job Type",
      type: "radio",
      options: [
        { label: "All types", set: { type: "" } },
        ...types.map((t) => ({
          label: t.value,
          set: { type: t.value },
          count: t.count,
        })),
      ],
    },
    {
      title: "Department",
      type: "radio",
      options: [
        { label: "All departments", set: { department: "" } },
        ...departments.map((d) => ({
          label: d.value,
          set: { department: d.value },
          count: d.count,
        })),
      ],
    },
  ];

  return (
    <PageFrame
      title="Careers"
      subtitle="Build your career with us. Explore exciting opportunities and become part of our dedicated healthcare team."
      searchPlaceholder="Search by job title, department or location..."
      filter={
        <SideFilters groups={groups} label="Filter Jobs" />
      }
      sort={
        <SortSelect options={SORT_OPTIONS} />
      }
      summary={summaryText({
        total,
        page,
        pageSize,
        singular: "open position",
        plural: "open positions",
      })}
    >
      <div className="space-y-10">

        {/* Hero Section */}
        <section className="relative isolate overflow-hidden rounded-3xl border border-teal-100 bg-gradient-to-br from-[#e8faf6] via-white to-[#eaf7ff] px-6 py-10 sm:px-10 sm:py-14">

          {/* Decorative Background */}
          <div className="absolute -right-20 -top-24 -z-10 h-72 w-72 rounded-full bg-teal-200/30 blur-3xl" />
          <div className="absolute -bottom-24 left-1/3 -z-10 h-64 w-64 rounded-full bg-cyan-200/30 blur-3xl" />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1.4fr_0.6fr]">

            <div className="max-w-2xl">

              <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white/70 px-4 py-2 text-xs font-bold tracking-wider text-teal-700 shadow-sm">
                <span className="h-2 w-2 rounded-full bg-teal-500" />
                CAREER OPPORTUNITIES
              </div>

              <h2 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
                Your talent can
                <span className="block text-teal-600">
                  make a difference.
                </span>
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-gray-600 sm:text-base">
                Be part of a healthcare team that values
                compassion, innovation and excellence.
                Discover opportunities where your skills
                can create a meaningful impact.
              </p>

              <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3">

                {[
                  "Professional Growth",
                  "Supportive Workplace",
                  "Career Development",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 text-sm font-medium text-gray-700"
                  >
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-teal-100 text-xs font-bold text-teal-700">
                      ✓
                    </span>
                    {item}
                  </div>
                ))}

              </div>
            </div>

            {/* Statistics Card */}
            <div className="relative mx-auto w-full max-w-xs">

              <div className="rounded-3xl border border-white bg-white/70 p-7 shadow-xl shadow-teal-900/5 backdrop-blur-xl">

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-600">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    className="h-7 w-7"
                  >
                    <rect x="3" y="7" width="18" height="14" rx="2" />
                    <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2" />
                  </svg>
                </div>

                <p className="mt-6 text-sm font-medium text-gray-500">
                  Explore your next opportunity
                </p>

                <h3 className="mt-2 text-5xl font-extrabold tracking-tight text-gray-900">
                  {total}
                  <span className="ml-2 text-lg font-semibold text-teal-600">
                    +
                  </span>
                </h3>

                <p className="mt-2 text-sm font-medium text-gray-600">
                  Current Open Positions
                </p>

                <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-gray-100">
                  <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-teal-500 to-cyan-500" />
                </div>

                <p className="mt-3 text-xs text-gray-400">
                  Find the role that matches your passion.
                </p>

              </div>

              <div className="absolute -right-3 -top-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-600 text-white shadow-lg shadow-teal-600/20">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="h-6 w-6"
                >
                  <path d="M12 3v18M3 12h18" />
                </svg>
              </div>

            </div>
          </div>
        </section>

        {/* Job Listing Section */}
        <section>

          <div className="mb-6 flex flex-col justify-between gap-4 border-b border-gray-100 pb-5 sm:flex-row sm:items-end">

            <div>
              <div className="flex items-center gap-2">
                <span className="h-7 w-1 rounded-full bg-teal-500" />
                <h2 className="text-2xl font-bold tracking-tight text-gray-900">
                  Current Openings
                </h2>
              </div>

              <p className="mt-2 pl-3 text-sm text-gray-500">
                Discover opportunities and take the next step
                in your professional journey.
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-full border border-teal-100 bg-teal-50/70 px-4 py-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-400 opacity-50" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-teal-500" />
              </span>

              <span className="text-xs font-semibold text-teal-700">
                {total} Opportunities Available
              </span>
            </div>

          </div>

          {/* Job Cards */}
          {jobs.length === 0 ? (
            <EmptyState
              title="No open positions found"
              description="There are currently no jobs matching your search. Try changing your filters or check back later."
              actionLabel="View all jobs"
              actionHref="/career"
            />
          ) : (
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              {jobs.map((job) => (
                <JobCard
                  key={job._id}
                  job={job}
                />
              ))}
            </div>
          )}

        </section>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="border-t border-gray-100 pt-7">
            <Pagination
              page={page}
              totalPages={totalPages}
              basePath="/career"
              searchParams={sp}
            />
          </div>
        )}

        {/* Bottom CTA */}
        <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-teal-700 to-cyan-700 px-6 py-8 text-center sm:px-10">

          <div className="absolute -right-10 -top-20 h-48 w-48 rounded-full border-[25px] border-white/5" />
          <div className="absolute -bottom-24 -left-10 h-48 w-48 rounded-full border-[25px] border-white/5" />

          <div className="relative">
            <h3 className="text-xl font-bold text-white sm:text-2xl">
              Your next career chapter starts here.
            </h3>

            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-teal-50/90">
              Explore our current openings and become part
              of a team dedicated to making healthcare better.
            </p>
          </div>

        </section>

      </div>
    </PageFrame>
  );
}
