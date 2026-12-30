// src/components/vaccines/VaccineRowActions.js
"use client";

import Link from "next/link";
import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { deleteVaccine, toggleVaccineActive } from "@/actions/vaccine";

export default function VaccineRowActions({ id, isActive }) {
  const router = useRouter();
  const [pending, start] = useTransition();

  const run = (fn) =>
    start(async () => {
      await fn();
      router.refresh();
    });

  return (
    <div className="flex items-center justify-end gap-3 text-sm">
      <Link href={`/admin/vaccines/${id}/edit`} className="text-blue-600 hover:underline">Edit</Link>
      <button disabled={pending} onClick={() => run(() => toggleVaccineActive(id))} className="text-gray-600 hover:underline">
        {isActive ? "Hide" : "Show"}
      </button>
      <button
        disabled={pending}
        onClick={() => {
          if (confirm("Ei vaccine delete korbe? Eta undo kora jabe na.")) run(() => deleteVaccine(id));
        }}
        className="text-red-600 hover:underline"
      >
        Delete
      </button>
    </div>
  );
}