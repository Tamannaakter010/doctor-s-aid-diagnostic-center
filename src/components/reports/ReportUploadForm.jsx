
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const input = "w-full rounded-md border border-gray-300 px-3 py-2 text-sm";

export default function ReportUploadForm({ patients }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function onSubmit(e) {
    e.preventDefault();

    const form = e.currentTarget;
    setBusy(true);
    setMessage("");

    try {
      const res = await fetch("/api/reports", {
        method: "POST",
        body: new FormData(form),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error);

      form.reset();
      setMessage("Report uploaded successfully.");
      router.refresh();

    } catch (err) {
      setMessage(err.message || "Report upload failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="max-w-xl space-y-3 rounded-xl border bg-white p-5"
    >
      <select
        name="patient"
        required
        defaultValue=""
        className={input}
      >
        <option value="" disabled>
          Select Patient
        </option>

        {patients.map((p) => (
          <option key={p.id} value={p.id}>
            {p.label}
          </option>
        ))}
      </select>

      <input
        name="title"
        placeholder="Report Title (e.g. CBC)"
        required
        className={input}
      />

      <input
        name="file"
        type="file"
        accept="application/pdf"
        required
        className={input}
      />

      {message && (
        <p className="text-sm">
          {message}
        </p>
      )}

      <button
        disabled={busy}
        className="rounded-md bg-blue-600 px-5 py-2 text-sm text-white disabled:opacity-60"
      >
        {busy ? "Uploading..." : "Upload Report"}
      </button>
    </form>
  );
}
