import Link from "next/link";
import Section from "./Section";

export default function PackagesSection({ packages = [] }) {
  if (!packages.length) return null;
  return (
    <Section title="Health packages" href="/packages">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {packages.map((p) => (
          <li key={String(p._id ?? p.slug)}>
            <Link href={`/packages/${p.slug}`} className="block h-full rounded-xl border border-slate-200 bg-white p-5 hover:border-teal-700">
              <h3 className="font-semibold text-slate-900">{p.name ?? p.title}</h3>
              {p.description && <p className="mt-1 line-clamp-2 text-sm text-slate-600">{p.description}</p>}
              {p.price != null && <p className="mt-4 text-lg font-bold text-teal-700">৳{p.price}</p>}
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}