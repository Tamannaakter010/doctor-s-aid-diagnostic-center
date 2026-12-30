
import { Suspense } from "react";
import { getTestsPage } from "@/services/test";
import SearchBar from "@/components/tests/SearchBar";
import TestFilter, { SortSelect } from "@/components/tests/TestFilter";
import TestCard from "@/components/tests/TestCard";
import Pagination from "@/components/common/Pagination";
import EmptyState from "@/components/common/EmptyState";

export const metadata = {
  title: "Diagnostic Tests | Diagnostic Centre",
  description:
    "Search the full test menu, compare prices and add the tests you need to your cart.",
};

export default async function TestsPage({ searchParams }) {
  const sp = await searchParams;

  const {
    tests,
    total,
    totalPages,
    page,
    pageSize,
    categories,
  } = await getTestsPage(sp);

  const from = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, total);

  return (
    <main className="min-h-screen bg-[#faf8ff]">

      {/* Lavender Header */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#6d4bc3] via-[#8061d5] to-[#a78bfa] py-8 sm:py-10">
        <div className="absolute -right-16 -top-24 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
        <div className="absolute -bottom-28 left-1/3 h-64 w-64 rounded-full bg-purple-300/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">

            {/* Page Title */}
            <div className="shrink-0">
              <span className="mb-2 inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-purple-50">
                Healthcare Services
              </span>

              <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
                Diagnostic Tests
              </h1>

              <p className="mt-2 text-sm text-purple-100 sm:text-base">
                Find and book your required laboratory tests.
              </p>
            </div>

            {/* Search Bar - Right Side */}
            <div className="w-full sm:max-w-md sm:flex-1">
              <Suspense
                fallback={
                  <div className="h-12 animate-pulse rounded-xl bg-white/90" />
                }
              >
                <SearchBar />
              </Suspense>
            </div>

          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-7 md:py-9">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-[250px_minmax(0,1fr)]">

          {/* Filter Sidebar */}
          <aside className="h-fit rounded-2xl border border-[#e9e0fb] bg-white p-5 shadow-[0_4px_20px_rgba(109,75,195,0.06)] lg:sticky lg:top-5">

            <div className="mb-4 flex items-center gap-2 border-b border-purple-100 pb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
                <svg
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 4h18M6 9h12m-9 5h6m-4 5h2"
                  />
                </svg>
              </div>

              <h2 className="text-base font-bold text-[#40315f]">
                Filter Tests
              </h2>
            </div>

            <Suspense fallback={null}>
              <TestFilter categories={categories} />
            </Suspense>

          </aside>

          {/* Test Results */}
          <div className="min-w-0">

            {/* Toolbar */}
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#e9e0fb] bg-white px-5 py-4 shadow-sm">

              <div>
                <p className="text-sm font-semibold text-[#40315f]">
                  Available Tests
                </p>

                <p
                  className="mt-1 text-xs font-medium text-slate-500"
                  aria-live="polite"
                >
                  {total === 0
                    ? "No tests found"
                    : `Showing ${from}–${to} of ${total} ${
                        total === 1 ? "test" : "tests"
                      }`}
                </p>
              </div>

              <Suspense fallback={null}>
                <SortSelect />
              </Suspense>

            </div>

            {/* Test Grid */}
            {tests.length === 0 ? (
              <div className="rounded-2xl border border-[#e9e0fb] bg-white p-6 shadow-sm">
                <EmptyState
                  title="No tests match your search"
                  description="Try a different name, or remove a filter to see more results."
                  actionLabel="Clear all filters"
                  actionHref="/tests"
                />
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {tests.map((test) => (
                  <TestCard key={test._id} test={test} />
                ))}
              </div>
            )}

            {/* Pagination */}
            <div className="mt-8 rounded-2xl border border-[#e9e0fb] bg-white p-4 shadow-sm">
              <Pagination
                page={page}
                totalPages={totalPages}
                basePath="/tests"
                searchParams={sp}
              />
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}
