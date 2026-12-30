// src/components/common/PageFrame.js
import Link from "next/link";
import { buildHref } from "@/lib/queryUtils";

export default function PageFrame({ title, subtitle, summary, sidebar, children }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <header className="mb-8">
        <h1 className="text-3xl font-bold">{title}</h1>
        {subtitle && <p className="mt-2 text-gray-600">{subtitle}</p>}
      </header>
      <div className="flex flex-col gap-8 lg:flex-row">
        {sidebar && <aside className="w-full shrink-0 lg:w-72">{sidebar}</aside>}
        <div className="min-w-0 flex-1">
          {summary && <p className="mb-4 text-sm text-gray-500">{summary}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}

export function Pager({ base, params, page, pages }) {
  if (!pages || pages <= 1) return null;
  const items = Array.from({ length: pages }, (_, i) => i + 1);
  const cls = "rounded-md border px-3 py-1.5 text-sm";
  return (
    <nav className="mt-8 flex flex-wrap items-center justify-center gap-2" aria-label="Pagination">
      {page > 1 && (
        <Link className={cls} href={buildHref(base, params, { page: page - 1 })}>Prev</Link>
      )}
      {items.map((p) => (
        <Link
          key={p}
          href={buildHref(base, params, { page: p })}
          className={`${cls} ${p === page ? "bg-blue-600 text-white" : "hover:bg-gray-100"}`}
        >
          {p}
        </Link>
      ))}
      {page < pages && (
        <Link className={cls} href={buildHref(base, params, { page: page + 1 })}>Next</Link>
      )}
    </nav>
  );
}