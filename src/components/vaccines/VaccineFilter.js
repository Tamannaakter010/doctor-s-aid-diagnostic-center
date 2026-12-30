// src/components/vaccines/VaccineFilter.js
"use client";

import { useState } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";

export default function VaccineFilter({ categories = [] }) {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();
  const [q, setQ] = useState(sp.get("q") || "");
  const category = sp.get("category") || "";

  function push(updates) {
    const next = new URLSearchParams(sp.toString());
    for (const [k, v] of Object.entries(updates)) {
      if (v) next.set(k, v);
      else next.delete(k);
    }
    next.delete("page");
    const qs = next.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname);
  }

  return (
    <div className="space-y-4">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          push({ q: q.trim() });
        }}
        className="space-y-2"
      >
        <label className="block text-sm font-medium">Search vaccine</label>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Vaccine name…"
          className="w-full rounded-md border px-3 py-2 text-sm"
        />
        <button className="w-full rounded-md bg-teal-600 px-3 py-2 text-sm text-white hover:bg-teal-700">Search</button>
      </form>

      {categories.length > 0 && (
        <div>
          <label className="mb-1 block text-sm font-medium">Category</label>
          <select value={category} onChange={(e) => push({ category: e.target.value })} className="w-full rounded-md border px-3 py-2 text-sm">
            <option value="">All categories</option>
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      )}

      {(sp.get("q") || category) && (
        <button
          onClick={() => {
            setQ("");
            router.push(pathname);
          }}
          className="text-sm text-teal-700 hover:underline"
        >
          Clear filters
        </button>
      )}
    </div>
  );
}