// src/components/jobs/JobRowActions.js
"use client";

import Link from "next/link";
import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { deleteJob, toggleJobActive } from "@/actions/job";

export default function JobRowActions({ id, isActive }) {
  const router = useRouter();
  const [pending, start] = useTransition();

  const run = (fn) =>
    start(async () => {
      await fn();
      router.refresh();
    });

  return (
    <div className="flex items-center justify-end gap-3 text-sm">
      <Link href={`/admin/career/${id}/applicants`} className="text-blue-600 hover:underline">Applicants</Link>
      <Link href={`/admin/career/${id}/edit`} className="text-blue-600 hover:underline">Edit</Link>
      <button disabled={pending} onClick={() => run(() => toggleJobActive(id))} className="text-gray-600 hover:underline">
        {isActive ? "Close" : "Reopen"}
      </button>
      <button
        disabled={pending}
        onClick={() => {
          if (confirm("Ei job ar tar shob application delete hobe. Nishchit?")) run(() => deleteJob(id));
        }}
        className="text-red-600 hover:underline"
      >
        Delete
      </button>
    </div>
  );
}