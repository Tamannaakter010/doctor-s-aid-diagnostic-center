"use client";
import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import useUrlFilters from "@/hooks/useUrlFilters";

const PRICE_RANGES = [
  { label: "Any price", min: "", max: "" },
  { label: "Under ৳2,000", min: "", max: "2000" },
  { label: "৳2,000 – ৳5,000", min: "2000", max: "5000" },
  { label: "৳5,000 – ৳10,000", min: "5000", max: "10000" },
  { label: "Above ৳10,000", min: "10000", max: "" },
];

const TEST_COUNTS = [
  { label: "Any number", value: "" },
  { label: "10 or more tests", value: "10" },
  { label: "25 or more tests", value: "25" },
  { label: "50 or more tests", value: "50" },
];

const SORT_OPTIONS = [
  { value: "popular", label: "Most popular" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "tests-desc", label: "Most tests included" },
  { value: "name", label: "Name: A to Z" },
];

export function SortSelect() {
  const { searchParams, update } = useUrlFilters();

  return (
    <label className="flex items-center gap-2 text-sm text-stone-600">
      <span>Sort by</span>
      <select
        value={searchParams.get("sort") ?? "popular"}
        onChange={(e) => update({ sort: e.target.value === "popular" ? "" : e.target.value })}
        className="h-9 rounded-md border border-stone-300 bg-white px-2 text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-teal-600"
      >
        {SORT_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </label>
  );
}

function Group({ title, children }) {
  return (
    <fieldset className="border-t border-stone-200 py-5 first:border-t-0 first:pt-0">
      <legend className="mb-3 text-sm font-semibold text-stone-900">{title}</legend>
      <div className="space-y-2">{children}</div>
    </fieldset>
  );
}

function Row({ children }) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 text-sm text-stone-700 hover:text-stone-950">
      {children}
    </label>
  );
}

export default function PackageFilter() {
  const { searchParams, update } = useUrlFilters();
  const [open, setOpen] = useState(false);

  const min = searchParams.get("min") ?? "";
  const max = searchParams.get("max") ?? "";
  const minTests = searchParams.get("mintests") ?? "";
  const popular = searchParams.get("popular") === "1";

  const activeCount = [min || max, minTests, popular].filter(Boolean).length;
  const clearAll = () => update({ min: "", max: "", mintests: "", popular: "" });

  return (
    <aside aria-label="Filter packages">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex h-10 w-full items-center justify-between rounded-md border border-stone-300 bg-white px-3 text-sm font-medium text-stone-800 lg:hidden"
      >
        <span className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
          Filters{activeCount > 0 && ` (${activeCount})`}
        </span>
        <span className="text-stone-500">{open ? "Hide" : "Show"}</span>
      </button>

      <div className={`${open ? "mt-3 block" : "hidden"} rounded-lg border border-stone-200 bg-white p-4 lg:mt-0 lg:block`}>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-semibold text-stone-900">Filters</h2>
          {activeCount > 0 && (
            <button
              type="button"
              onClick={clearAll}
              className="text-sm font-medium text-teal-800 underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
            >
              Clear filters
            </button>
          )}
        </div>

        <Group title="Price">
          {PRICE_RANGES.map((r) => (
            <Row key={r.label}>
              <input
                type="radio"
                name="price"
                checked={min === r.min && max === r.max}
                onChange={() => update({ min: r.min, max: r.max })}
                className="h-4 w-4 accent-teal-700"
              />
              {r.label}
            </Row>
          ))}
        </Group>

        <Group title="Tests included">
          {TEST_COUNTS.map((t) => (
            <Row key={t.label}>
              <input
                type="radio"
                name="mintests"
                checked={minTests === t.value}
                onChange={() => update({ mintests: t.value })}
                className="h-4 w-4 accent-teal-700"
              />
              {t.label}
            </Row>
          ))}
        </Group>

        <Group title="Options">
          <Row>
            <input
              type="checkbox"
              checked={popular}
              onChange={(e) => update({ popular: e.target.checked ? "1" : "" })}
              className="h-4 w-4 accent-teal-700"
            />
            Popular packages only
          </Row>
        </Group>
      </div>
    </aside>
  );
}