// src/app/(public)/doctors/page.js
import { getDoctorsPage } from "@/services/doctor";
import { summaryText } from "@/lib/queryUtils";
import PageFrame, { Pager } from "@/components/common/PageFrame";
import { SideFilters, SortSelect } from "@/components/common/SideFilters";
import DoctorCard from "@/components/doctors/DoctorCard";
import DoctorFilter from "@/components/doctors/DoctorFilter";

export const metadata = { title: "Our Doctors" };

const SORT_OPTIONS = [
  { value: "name", label: "Name (A–Z)" },
  { value: "experience", label: "Most experienced" },
  { value: "fee", label: "Lowest fee" },
];

export default async function DoctorsPage({ searchParams }) {
  const sp = await searchParams;
  const { doctors, total, page, pages, pageSize, specialties } = await getDoctorsPage(sp);

  return (
    <PageFrame
      title="Our Doctors"
      subtitle="Experienced specialists, ready to see you."
      summary={summaryText({ total, page, pageSize, label: "doctors" })}
      sidebar={
        <SideFilters>
          <DoctorFilter specialties={specialties} />
        </SideFilters>
      }
    >
      <SortSelect options={SORT_OPTIONS} defaultValue="name" />
      {doctors.length === 0 ? (
        <p className="rounded-xl border border-dashed p-10 text-center text-gray-500">
          Kono doctor paoa jayni.
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {doctors.map((d) => (
            <DoctorCard key={d._id} doctor={d} />
          ))}
        </div>
      )}
      <Pager base="/doctors" params={sp} page={page} pages={pages} />
    </PageFrame>
  );
}