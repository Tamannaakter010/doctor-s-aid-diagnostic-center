import { Suspense } from "react";
import { getPackagesPage } from "@/services/package";
import SearchBar from "@/components/tests/SearchBar";
import PackageFilter, { SortSelect } from "@/components/packages/PackageFilter";
import PackageCard from "@/components/packages/PackageCard";
import Pagination from "@/components/common/Pagination";
import EmptyState from "@/components/common/EmptyState";

export const metadata = {
  title: "Health Packages | Diagnostic Centre",
  description: "Compare health checkup packages, see what each one includes and add it to your cart.",
};

export default async function PackagesPage({ searchParams }) {
  const sp = await searchParams;
  const { packages, total, totalPages, page, pageSize } = await getPackagesPage(sp);

  const from = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, total);

  return (
    <>
      <section className="bg-teal-900 py-10 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Health packages</h1>
          <p className="mt-2 max-w-xl text-teal-100">
            Compare checkup packages, see how many tests each one includes and add it to your cart.
          </p>
          <div className="mt-6 max-w-2xl">
            <Suspense fallback={<div className="h-12 rounded-md bg-white/90" />}>
              <SearchBar placeholder="Search packages, e.g. full body checkup, diabetes, heart" />
            </Suspense>
          </div>
        </div>
      </section>

      <section className="bg-stone-50 py-8">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-[17rem_minmax(0,1fr)]">
          <Suspense fallback={null}>
            <PackageFilter />
          </Suspense>

          <div>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-stone-600" aria-live="polite">
                {total === 0
                  ? "No packages found"
                  : `Showing ${from}–${to} of ${total} ${total === 1 ? "package" : "packages"}`}
              </p>
              <Suspense fallback={null}>
                <SortSelect />
              </Suspense>
            </div>

            {packages.length === 0 ? (
              <EmptyState
                title="No packages match your search"
                description="Try a different name, or remove a filter to see more results."
                actionLabel="Clear all filters"
                actionHref="/packages"
              />
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {packages.map((pkg) => (
                  <PackageCard key={pkg._id} pkg={pkg} />
                ))}
              </div>
            )}

            <Pagination page={page} totalPages={totalPages} basePath="/packages" searchParams={sp} />
          </div>
        </div>
      </section>
    </>
  );
}