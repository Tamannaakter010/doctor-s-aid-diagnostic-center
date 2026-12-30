// src/components/forms/CampForm.jsx
"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { saveCamp } from "@/actions/camp.actions";

const input = "mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm";
const FIELDS = [
  ["title", "Title"], ["date", "Date", "date"], ["time", "Time"], ["location", "Location"],
  ["capacity", "Capacity (0 = limit nai)", "number"], ["image", "Image URL"],
];

export default function CampForm({ camp }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [error, setError] = useState("");

  function onSubmit(e) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const data = { ...Object.fromEntries(form), isActive: form.has("isActive") };
    start(async () => {
      const res = await saveCamp(camp?._id, data);
      if (res.error) return setError(res.error);
      router.push("/admin/camps");
    });
  }

  return (
    <form onSubmit={onSubmit} className="max-w-2xl space-y-4 rounded-xl border bg-white p-6">
      {error && <p className="text-sm text-red-600">{error}</p>}
      {FIELDS.map(([name, label, type = "text"]) => (
        <label key={name} className="block text-sm font-medium">
          {label}
          <input name={name} type={type} defaultValue={camp?.[name] ?? ""} className={input} />
        </label>
      ))}
      <label className="block text-sm font-medium">
        Description
        <textarea name="description" rows={4} defaultValue={camp?.description ?? ""} className={input} />
      </label>
      <label className="flex gap-2 text-sm">
        <input type="checkbox" name="isActive" defaultChecked={camp?.isActive !== false} /> Public site-e dekhabe
      </label>
      <button disabled={pending} className="rounded-md bg-blue-600 px-5 py-2 text-sm text-white disabled:opacity-60">
        {pending ? "Saving…" : "Save camp"}
      </button>
    </form>
  );
}