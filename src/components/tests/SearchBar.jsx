"use client";
import { useEffect, useState } from "react";
import { Search, X } from "lucide-react";
import useDebounce from "@/hooks/useDebounce";
import useUrlFilters from "@/hooks/useUrlFilters";

export default function SearchBar({ placeholder = "Search tests, e.g. CBC, lipid profile, HbA1c" }) {
  const { searchParams, update, isPending } = useUrlFilters();

  const urlValue = searchParams.get("q") ?? "";
  const [value, setValue] = useState(urlValue);
  const debounced = useDebounce(value, 400);

  // typing -> URL (debounced)
  useEffect(() => {
    if (debounced.trim() !== urlValue) update({ q: debounced.trim() });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debounced]);

  // back/forward or "clear filters" -> input
  useEffect(() => {
    setValue(urlValue);
  }, [urlValue]);

  return (
    <div role="search" className="relative">
      <label htmlFor="test-search" className="sr-only">Search tests</label>
      <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-stone-500" aria-hidden="true" />
      <input
        id="test-search"
        type="search"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        autoComplete="off"
        className="h-12 w-full rounded-md border-0 bg-white pl-12 pr-12 text-base text-stone-900 placeholder:text-stone-500 focus:outline-none focus:ring-2 focus:ring-teal-400 [&::-webkit-search-cancel-button]:hidden"
      />
      {isPending ? (
        <span
          className="absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 animate-spin rounded-full border-2 border-stone-300 border-t-teal-700"
          aria-label="Loading"
        />
      ) : (
        value && (
          <button
            type="button"
            onClick={() => setValue("")}
            aria-label="Clear search"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-stone-500 hover:text-stone-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
          >
            <X className="h-4 w-4" />
          </button>
        )
      )}
    </div>
  );
}