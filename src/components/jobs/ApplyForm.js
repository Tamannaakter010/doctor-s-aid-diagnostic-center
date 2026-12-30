// src/components/jobs/ApplyForm.js
"use client";

import { useState, useTransition } from "react";
import { applyToJob } from "@/actions/job";

const input = "w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500";

export default function ApplyForm({ jobId, defaultName = "", defaultEmail = "" }) {
  const [pending, start] = useTransition();
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({
    name: defaultName,
    email: defaultEmail,
    phone: "",
    coverLetter: "",
    resume: "",
  });

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  async function onFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const json = await res.json();
      if (!res.ok || !json.url) throw new Error(json.error || "Resume upload failed");
      setForm((f) => ({ ...f, resume: json.url }));
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  }

  function onSubmit(e) {
    e.preventDefault();
    setError("");
    start(async () => {
      const res = await applyToJob(jobId, form);
      if (res?.error) return setError(res.error);
      setDone(true);
    });
  }

  if (done) {
    return (
      <div className="rounded-xl border border-green-200 bg-green-50 p-6 text-green-800">
        Apnar application jomа hoyeche. Dhonnobad! Amra shighroi jogajog korbo.
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-xl border bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold">Apply for this job</h2>
      {error && <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

      <input className={input} placeholder="Full name *" value={form.name} onChange={set("name")} required />
      <input type="email" className={input} placeholder="Email *" value={form.email} onChange={set("email")} required />
      <input className={input} placeholder="Phone *" value={form.phone} onChange={set("phone")} required />
      <textarea rows={4} className={input} placeholder="Cover letter (optional)" value={form.coverLetter} onChange={set("coverLetter")} />

      <div>
        <label className="mb-1 block text-sm font-medium">Resume / CV (PDF)</label>
        <input type="file" accept=".pdf,.doc,.docx" onChange={onFile} className="text-sm" />
        {uploading && <p className="mt-1 text-xs text-gray-500">Uploading…</p>}
        {form.resume && !uploading && <p className="mt-1 text-xs text-green-700">Resume uploaded ✓</p>}
      </div>

      <button
        disabled={pending || uploading}
        className="w-full rounded-md bg-blue-600 px-4 py-2.5 text-sm text-white hover:bg-blue-700 disabled:opacity-60"
      >
        {pending ? "Submitting…" : "Submit application"}
      </button>
    </form>
  );
}