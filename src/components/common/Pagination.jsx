import Link from "next/link";

function pageList(page, total) {
  const nums = [...new Set([1, total, page - 1, page, page + 1])]
    .filter((n) => n >= 1 && n <= total)
    .sort((a, b) => a - b);
  const out = [];
  nums.forEach((n, i) => {
    if (i > 0 && n - nums[i - 1] > 1) out.push(`gap-${n}`);
    out.push(n);
  });
  return out;
}

export default function Pagination({ page, totalPages, basePath, searchParams = {} }) {
  if (totalPages <= 1) return null;

  const href = (p) => {
    const params = new URLSearchParams();
    Object.entries(searchParams).forEach(([k, v]) => {
      const val = Array.isArray(v) ? v[0] : v;
      if (k !== "page" && val !== undefined && val !== "") params.set(k, val);
    });
    if (p > 1) params.set("page", String(p));
    const qs = params.toString();
    return qs ? `${basePath}?${qs}` : basePath;
  };

  const base =
    "inline-flex h-9 min-w-9 items-center justify-center rounded-md px-3 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600";

  return (
    <nav aria-label="Pagination" className="mt-10 flex flex-wrap items-center justify-center gap-1.5">
      {page > 1 ? (
        <Link href={href(page - 1)} className={`${base} text-stone-700 hover:bg-stone-200`}>
          Previous
        </Link>
      ) : (
        <span className={`${base} cursor-not-allowed text-stone-400`}>Previous</span>
      )}

      {pageList(page, totalPages).map((item) =>
        typeof item === "string" ? (
          <span key={item} className="px-1 text-stone-400" aria-hidden="true">…</span>
        ) : (
          <Link
            key={item}
            href={href(item)}
            aria-current={item === page ? "page" : undefined}
            className={`${base} ${
              item === page ? "bg-teal-800 text-white" : "text-stone-700 hover:bg-stone-200"
            }`}
          >
            {item}
          </Link>
        )
      )}

      {page < totalPages ? (
        <Link href={href(page + 1)} className={`${base} text-stone-700 hover:bg-stone-200`}>
          Next
        </Link>
      ) : (
        <span className={`${base} cursor-not-allowed text-stone-400`}>Next</span>
      )}
    </nav>
  );
}