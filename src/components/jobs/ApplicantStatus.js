// src/components/jobs/ApplicantStatus.js
"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { updateApplicationStatus } from "@/actions/job";

const OPTIONS = ["pending", "shortlisted", "rejected", "hired"];

export default function ApplicantStatus({ id, status }) {
  const router = useRouter();
  const [pending, start] = useTransition();

  return (
    <select
      defaultValue={status}
      disabled={pending}
      onChange={(e) =>
        start(async () => {
          await updateApplicationStatus(id, e.target.value);
          router.refresh();
        })
      }
      className="rounded-md border px-2 py-1 text-xs capitalize"
    >
      {OPTIONS.map((o) => (
        <option key={o} value={o}>{o}</option>
      ))}
    </select>
  );
}