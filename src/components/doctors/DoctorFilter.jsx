
"use client";

import { useState } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";

export default function DoctorFilter({ specialties = [] }) {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();

  const [q, setQ] = useState(sp.get("q") || "");
  const specialty = sp.get("specialty") || "";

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

  function handleClear() {
    setQ("");
    router.push(pathname);
  }

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      
      {/* Header */}
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h3 className="text-base font-bold text-gray-800">
            Filter Doctors
          </h3>
          <p className="mt-1 text-xs text-gray-500">
            Find doctors by name or specialty
          </p>
        </div>

        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-xl">
          🔎
        </div>
      </div>

      {/* Search Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          push({ q: q.trim() });
        }}
        className="space-y-3"
      >
        <label className="block text-sm font-semibold text-gray-700">
          Search by name
        </label>

        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            🔍
          </span>

          <input
            type="text"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Enter doctor name..."
            className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-10 pr-3 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 active:scale-[0.98]"
        >
          Search Doctors →
        </button>
      </form>

      {/* Divider */}
      <div className="my-5 border-t border-gray-100" />

      {/* Specialty Filter */}
      <div className="space-y-3">
        <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
          <span>🏥</span>
          Medical Specialty
        </label>

        <select
          value={specialty}
          onChange={(e) => push({ specialty: e.target.value })}
          className="w-full cursor-pointer appearance-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50"
        >
          <option value="">All Specialties</option>

          {specialties.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      {/* Active Filters */}
      {(sp.get("q") || specialty) && (
        <div className="mt-5 rounded-xl bg-blue-50 p-3">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-semibold text-blue-800">
              Active Filters
            </span>

            <span className="rounded-full bg-blue-100 px-2 py-1 text-[10px] font-bold text-blue-700">
              {[sp.get("q"), specialty].filter(Boolean).length} Applied
            </span>
          </div>

          {sp.get("q") && (
            <p className="mb-1 text-xs text-blue-700">
              Name: {sp.get("q")}
            </p>
          )}

          {specialty && (
            <p className="text-xs text-blue-700">
              Specialty: {specialty}
            </p>
          )}

          <button
            type="button"
            onClick={handleClear}
            className="mt-3 w-full rounded-lg border border-blue-200 bg-white px-3 py-2 text-xs font-semibold text-blue-700 transition hover:bg-blue-100"
          >
            ✕ Clear All Filters
          </button>
        </div>
      )}

    </div>
  );
}
