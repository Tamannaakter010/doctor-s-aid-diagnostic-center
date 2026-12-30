import Link from "next/link";
import Section from "./Section";

export default function OffersBanner({ offers = [] }) {
  if (!offers.length) return null;
  return (
    <Section title="Current offers" href="/offers">
      <ul className="grid gap-4 md:grid-cols-2">
        {offers.map((o) => (
          <li key={String(o._id ?? o.code)} className="rounded-xl bg-amber-100 p-5 text-slate-900">
            <h3 className="text-lg font-semibold">{o.title ?? o.name ?? o.code}</h3>
            {o.description && <p className="mt-1 text-sm">{o.description}</p>}
            {o.code && <p className="mt-3 text-sm">Coupon code: <strong>{o.code}</strong></p>}
            <Link href="/offers" className="mt-2 inline-block text-sm font-medium underline">See offer</Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}