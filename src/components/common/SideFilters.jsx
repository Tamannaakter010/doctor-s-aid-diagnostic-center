// src/components/common/SideFilters.js
"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";

// Default + named export, so both `import SideFilters from ...` and
// `import { SideFilters } from ...` work.
export function SideFilters({ title = "Filters", children }) {
  return (
    <div className="rounded-xl border bg-white p-5 shadow-sm">
      <h2 className="mb-4 text-base font-semibold">{title}</h2>
      <div className="space-y-4">{children}</div>
    </div>
  );
}

export default SideFilters;

export function SortSelect({ options, param = "sort", defaultValue }) {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();
  const value = sp.get(param) || defaultValue || options[0]?.value;

  function onChange(e) {
    const next = new URLSearchParams(sp.toString());
    next.set(param, e.target.value);
    next.delete("page");
    router.push(`${pathname}?${next.toString()}`);
  }

  return (
    <label className="mb-4 flex items-center justify-end gap-2 text-sm">
      <span className="text-gray-500">Sort by</span>
      <select value={value} onChange={onChange} className="rounded-md border px-2 py-1.5">
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </label>
  );
}