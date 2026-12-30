// src/components/forms/JobForm.js
"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { createJob, updateJob } from "@/actions/job";

const TYPES = ["full-time", "part-time", "contract", "internship"];
const input = "w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500";

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium">{label}</span>
      {children}
    </label>
  );
}

export default function JobForm({ job }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    title: job?.title || "",
    department: job?.department || "",
    type: job?.type || "full-time",
    location: job?.location || "",
    vacancies: job?.vacancies ?? 1,
    salary: job?.salary || "",
    description: job?.description || "",
    requirements: job?.requirements || "",
    deadline: job?.deadline ? job.deadline.slice(0, 10) : "",
    isActive: job?.isActive ?? true,
  });

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  function onSubmit(e) {
    e.preventDefault();
    setError("");
    start(async () => {
      const res = job ? await updateJob(job._id, form) : await createJob(form);
      if (res?.error) return setError(res.error);
      router.push("/admin/career");
      router.refresh();
    });
  }

  return (
    <form onSubmit={onSubmit} className="max-w-3xl space-y-6 rounded-xl border bg-white p-6 shadow-sm">
      {error && <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Job title *"><input className={input} value={form.title} onChange={set("title")} required /></Field>
        <Field label="Department *"><input className={input} value={form.department} onChange={set("department")} required placeholder="e.g. Pathology" /></Field>
        <Field label="Type">
          <select className={`${input} capitalize`} value={form.type} onChange={set("type")}>
            {TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </Field>
        <Field label="Location"><input className={input} value={form.location} onChange={set("location")} /></Field>
        <Field label="Vacancies"><input type="number" min="1" className={input} value={form.vacancies} onChange={set("vacancies")} /></Field>
        <Field label="Salary"><input className={input} value={form.salary} onChange={set("salary")} placeholder="Negotiable" /></Field>
        <Field label="Application deadline"><input type="date" className={input} value={form.deadline} onChange={set("deadline")} /></Field>
      </div>

      <Field label="Description"><textarea rows={5} className={input} value={form.description} onChange={set("description")} /></Field>
      <Field label="Requirements"><textarea rows={5} className={input} value={form.requirements} onChange={set("requirements")} /></Field>

      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={form.isActive} onChange={(e) => setForm((f) => ({ ...f, isActive: e.target.checked }))} />
        Open (public site-e dekhabe)
      </label>

      <div className="flex gap-3">
        <button disabled={pending} className="rounded-md bg-blue-600 px-5 py-2 text-sm text-white hover:bg-blue-700 disabled:opacity-60">
          {pending ? "Saving…" : job ? "Update job" : "Create job"}
        </button>
        <button type="button" onClick={() => router.back()} className="rounded-md border px-5 py-2 text-sm">Cancel</button>
      </div>
    </form>
  );
}