
import { getVaccinesPage } from "@/services/vaccine";
import { summaryText } from "@/lib/queryUtils";

import PageFrame, { Pager } from "@/components/common/PageFrame";
import SideFilters, { SortSelect } from "@/components/common/SideFilters";

import VaccineCard from "@/components/vaccines/VaccineCard";
import VaccineFilter from "@/components/vaccines/VaccineFilter";

// Page metadata
export const metadata = {
  title: "Vaccines",
};

// Sorting options
const SORT_OPTIONS = [
  { value: "name", label: "Name (A–Z)" },
  { value: "price", label: "Lowest price" },
  { value: "newest", label: "Newest" },
];

// Vaccines listing page
export default async function VaccinesPage({ searchParams }) {
  // Get URL search parameters
  const sp = await searchParams;

  // Fetch vaccines and pagination data
  const {
    vaccines,
    total,
    page,
    pages,
    pageSize,
    categories,
  } = await getVaccinesPage(sp);

  // Calculate listing summary
  const summary = summaryText({
    total,
    page,
    pageSize,
    singular: "vaccine",
    plural: "vaccines",
  });

  return (
    <PageFrame
      title="Vaccines"
      subtitle="Routine, adult and travel vaccines given by trained staff."
      summary={summary}
      sidebar={
        <SideFilters>
          <VaccineFilter categories={categories} />
        </SideFilters>
      }
    >
      {/* Sorting */}
      <SortSelect
        options={SORT_OPTIONS}
        defaultValue="name"
      />

      {/* Vaccine listing */}
      {vaccines.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {vaccines.map((vaccine) => (
            <VaccineCard
              key={vaccine._id}
              vaccine={vaccine}
            />
          ))}
        </div>
      ) : (
        <p className="rounded-xl border border-dashed p-10 text-center text-gray-500">
          NO vaccine Found....
        </p>
      )}

      {/* Pagination */}
      <Pager
        base="/vaccines"
        params={sp}
        page={page}
        pages={pages}
      />
    </PageFrame>
  );
}
