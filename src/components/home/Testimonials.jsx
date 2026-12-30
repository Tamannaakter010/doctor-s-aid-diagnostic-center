import Section from "./Section";

export default function Testimonials({ testimonials = [] }) {
  if (!testimonials.length) return null;
  return (
    <Section title="What patients say">
      <ul className="grid gap-4 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <li key={String(t._id ?? i)} className="rounded-xl bg-slate-100 p-5">
            <blockquote className="text-slate-800">{t.comment ?? t.message}</blockquote>
            <p className="mt-3 text-sm font-medium text-slate-900">{t.name}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}