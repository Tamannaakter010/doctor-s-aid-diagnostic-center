import Link from "next/link";

export default function VaccineCard({ vaccine }) {
  const href = `/vaccines/${vaccine.slug || vaccine._id}`;

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border bg-white shadow-sm transition hover:shadow-md">
      <Link href={href} className="block aspect-[16/10] bg-teal-50">
        {vaccine.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={vaccine.image} alt={vaccine.name} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center text-teal-300">
            <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="m18 2 4 4M17 7l3-3M19 9l-8.7 8.7a2.1 2.1 0 0 1-3 0l-1-1a2.1 2.1 0 0 1 0-3L15 5M9 11l4 4M5 19l-3 3M14 4l6 6" />
            </svg>
          </div>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-5">
        {vaccine.category && (
          <span className="mb-2 w-fit rounded-full bg-teal-50 px-3 py-1 text-xs font-medium text-teal-700">
            {vaccine.category}
          </span>
        )}
        <h3 className="text-lg font-semibold">
          <Link href={href}>{vaccine.name}</Link>
        </h3>
        <p className="mt-1 text-sm text-gray-500">
          {vaccine.ageGroup && <>{vaccine.ageGroup} · </>}
          {vaccine.doses} dose{vaccine.doses > 1 ? "s" : ""}
        </p>

        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="text-lg font-bold text-slate-900">৳{vaccine.price}</span>
          <Link href={href} className="text-sm font-medium text-teal-700 hover:underline">
            Details →
          </Link>
        </div>
      </div>
    </article>
  );
}