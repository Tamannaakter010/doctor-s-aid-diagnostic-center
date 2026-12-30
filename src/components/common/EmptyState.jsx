import Link from "next/link";

export default function EmptyState({ title, description, actionLabel, actionHref }) {
  return (
    <div className="rounded-lg border border-dashed border-stone-300 bg-white px-6 py-14 text-center">
      <h3 className="text-lg font-semibold text-stone-900">{title}</h3>
      {description && <p className="mx-auto mt-2 max-w-md text-sm text-stone-600">{description}</p>}
      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          className="mt-5 inline-flex h-10 items-center rounded-md bg-teal-800 px-4 text-sm font-medium text-white hover:bg-teal-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
}