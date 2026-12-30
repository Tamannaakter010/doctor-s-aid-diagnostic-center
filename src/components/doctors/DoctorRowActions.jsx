
"use client";

import Link from "next/link";
import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { deleteDoctor, toggleDoctorActive } from "@/actions/doctor";

export default function DoctorRowActions({ id, isActive }) {
  const router = useRouter();
  const [pending, start] = useTransition();

  const run = (fn) => {
    start(async () => {
      try {
        await fn();
        router.refresh();
      } catch (error) {
        alert(error.message || "Something went wrong!");
      }
    });
  };

  const handleDelete = () => {
    if (confirm("Are you sure you want to delete this doctor? This action cannot be undone.")) {
      run(() => deleteDoctor(id));
    }
  };

  return (
    <div className="flex items-center justify-end gap-2">

      {/* Edit */}
      <Link
        href={`/admin/doctors/${id}/edit`}
        className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-600 transition hover:border-blue-300 hover:bg-blue-100"
      >
        <span>✏️</span>
        Edit
      </Link>

      {/* Show / Hide */}
      <button
        disabled={pending}
        onClick={() => run(() => toggleDoctorActive(id))}
        className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${
          isActive
            ? "border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100"
            : "border-green-200 bg-green-50 text-green-700 hover:bg-green-100"
        }`}
      >
        {isActive ? (
          <>
            <span>🙈</span> Hide
          </>
        ) : (
          <>
            <span>👁️</span> Show
          </>
        )}
      </button>

      {/* Delete */}
      <button
        disabled={pending}
        onClick={handleDelete}
        className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-600 transition hover:border-red-300 hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <span>🗑️</span>
        Delete
      </button>

    </div>
  );
}
