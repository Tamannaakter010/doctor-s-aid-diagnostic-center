import Link from "next/link";
import Section from "./Section";

export default function CampSection({ camps = [] }) {
  if (!camps.length) return null;
  return (
    <Section title="Free health camps" href="/free-camp">
      <ul className="grid gap-4 md:grid-cols-3">
        {camps.map((c) => (
          <li key={String(c._id)} className="rounded-xl border border-slate-200 bg-white p-5">
            <h3 className="font-semibold text-slate-900">{c.title ?? c.name}</h3>
            {c.date && (
              <p className="mt-2 text-sm text-slate-600">
                {new Date(c.date).toLocaleDateString("en-GB", { dateStyle: "medium", timeZone: "Asia/Dhaka" })}
              </p>
            )}
            {c.location && <p className="text-sm text-slate-600">{c.location}</p>}
            <Link href={`/free-camp/${c._id}`} className="mt-3 inline-block text-sm font-medium text-teal-700 underline">
              View and register
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}