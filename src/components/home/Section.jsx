import Link from "next/link";

export default function Section({ title, href, linkText = "View all", children }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-5 flex items-baseline justify-between gap-4">
        <h2 className="text-2xl font-semibold text-slate-900">{title}</h2>
        {href && (
          <Link href={href} className="shrink-0 text-sm font-medium text-teal-700 hover:underline">
            {linkText}
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}