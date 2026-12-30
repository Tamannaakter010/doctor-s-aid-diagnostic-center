// src/components/jobs/JobFilter.js
"use client";

import { useState } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";

export default function JobFilter({ departments = [], types = [] }) {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();
  const [q, setQ] = useState(sp.get("q") || "");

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

  const select = "w-full rounded-md border px-3 py-2 text-sm capitalize";

  return (
    <div className="space-y-4">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          push({ q: q.trim() });
        }}
        className="space-y-2"
      >
        <label className="block text-sm font-medium">Search job title</label>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="e.g. Lab technician"
          className="w-full rounded-md border px-3 py-2 text-sm"
        />
        <button className="w-full rounded-md bg-blue-600 px-3 py-2 text-sm text-white hover:bg-blue-700">
          Search
        </button>
      </form>

      <div>
        <label className="mb-1 block text-sm font-medium">Department</label>
        <select value={sp.get("department") || ""} onChange={(e) => push({ department: e.target.value })} className={select}>
          <option value="">All departments</option>
          {departments.map((d) => <option key={d} value={d}>{d}</option>)}
        </select>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">Job type</label>
        <select value={sp.get("type") || ""} onChange={(e) => push({ type: e.target.value })} className={select}>
          <option value="">All types</option>
          {types.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>

      {(sp.get("q") || sp.get("department") || sp.get("type")) && (
        <button
          onClick={() => {
            setQ("");
            router.push(pathname);
          }}
          className="text-sm text-blue-600 hover:underline"
        >
          Clear filters
        </button>
      )}
    </div>
  );
}