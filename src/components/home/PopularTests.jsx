import Link from "next/link";
import Section from "./Section";

export default function PopularTests({ tests = [] }) {
  if (!tests.length) return null;
  return (
    <Section title="Popular tests" href="/tests">
      <ul className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
        {tests.map((t) => (
          <li key={String(t._id ?? t.slug)}>
            <Link href={`/tests/${t.slug}`} className="flex justify-between gap-4 p-4 text-slate-900 hover:bg-teal-50">
              <span>{t.name ?? t.title}</span>
              {t.price != null && <span className="font-semibold">৳{t.price}</span>}
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}