// src/components/forms/DoctorForm.js
"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { createDoctor, updateDoctor } from "@/actions/doctor";

const DAYS = ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"];
const input = "w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500";

function Field({ label, children, className = "" }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1 block text-sm font-medium">{label}</span>
      {children}
    </label>
  );
}

export default function DoctorForm({ doctor }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);
  const [form, setForm] = useState({
    name: doctor?.name || "",
    specialty: doctor?.specialty || "",
    designation: doctor?.designation || "",
    qualifications: doctor?.qualifications || "",
    experience: doctor?.experience ?? 0,
    fee: doctor?.fee ?? 0,
    gender: doctor?.gender || "male",
    bio: doctor?.bio || "",
    image: doctor?.image || "",
    chamber: doctor?.chamber || "",
    schedule: doctor?.schedule || [],
    isActive: doctor?.isActive ?? true,
  });

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const addSlot = () =>
    setForm((f) => ({ ...f, schedule: [...f.schedule, { day: "Sat", from: "17:00", to: "21:00" }] }));
  const updateSlot = (i, key, value) =>
    setForm((f) => ({
      ...f,
      schedule: f.schedule.map((s, idx) => (idx === i ? { ...s, [key]: value } : s)),
    }));
  const removeSlot = (i) =>
    setForm((f) => ({ ...f, schedule: f.schedule.filter((_, idx) => idx !== i) }));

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
      if (!res.ok || !json.url) throw new Error(json.error || "Upload failed");
      setForm((f) => ({ ...f, image: json.url }));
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
      const res = doctor ? await updateDoctor(doctor._id, form) : await createDoctor(form);
      if (res?.error) return setError(res.error);
      router.push("/admin/doctors");
      router.refresh();
    });
  }

  return (
    <form onSubmit={onSubmit} className="max-w-3xl space-y-6 rounded-xl border bg-white p-6 shadow-sm">
      {error && <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name *"><input className={input} value={form.name} onChange={set("name")} required /></Field>
        <Field label="Specialty *"><input className={input} value={form.specialty} onChange={set("specialty")} required placeholder="e.g. Cardiology" /></Field>
        <Field label="Designation"><input className={input} value={form.designation} onChange={set("designation")} placeholder="Consultant" /></Field>
        <Field label="Qualifications"><input className={input} value={form.qualifications} onChange={set("qualifications")} placeholder="MBBS, FCPS" /></Field>
        <Field label="Experience (years)"><input type="number" min="0" className={input} value={form.experience} onChange={set("experience")} /></Field>
        <Field label="Fee (৳)"><input type="number" min="0" className={input} value={form.fee} onChange={set("fee")} /></Field>
        <Field label="Gender">
          <select className={input} value={form.gender} onChange={set("gender")}>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </Field>
        <Field label="Chamber / Location"><input className={input} value={form.chamber} onChange={set("chamber")} /></Field>
      </div>

      <Field label="Bio"><textarea rows={4} className={input} value={form.bio} onChange={set("bio")} /></Field>

      <div className="space-y-2">
        <span className="block text-sm font-medium">Photo</span>
        <div className="flex items-center gap-4">
          {form.image && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={form.image} alt="" className="h-16 w-16 rounded-lg object-cover" />
          )}
          <input type="file" accept="image/*" onChange={onFile} className="text-sm" />
          {uploading && <span className="text-sm text-gray-500">Uploading…</span>}
        </div>
        <input className={input} value={form.image} onChange={set("image")} placeholder="…ba image URL" />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium">Weekly schedule</span>
          <button type="button" onClick={addSlot} className="text-sm text-blue-600 hover:underline">+ Add slot</button>
        </div>
        {form.schedule.length === 0 && <p className="text-sm text-gray-500">Kono slot nai.</p>}
        {form.schedule.map((s, i) => (
          <div key={i} className="flex items-center gap-2">
            <select className={input} value={s.day} onChange={(e) => updateSlot(i, "day", e.target.value)}>
              {DAYS.map((d) => <option key={d}>{d}</option>)}
            </select>
            <input type="time" className={input} value={s.from} onChange={(e) => updateSlot(i, "from", e.target.value)} />
            <input type="time" className={input} value={s.to} onChange={(e) => updateSlot(i, "to", e.target.value)} />
            <button type="button" onClick={() => removeSlot(i)} className="px-2 text-red-600">✕</button>
          </div>
        ))}
      </div>

      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={form.isActive}
          onChange={(e) => setForm((f) => ({ ...f, isActive: e.target.checked }))}
        />
        Active (public site-e dekhabe)
      </label>

      <div className="flex gap-3">
        <button
          disabled={pending || uploading}
          className="rounded-md bg-blue-600 px-5 py-2 text-sm text-white hover:bg-blue-700 disabled:opacity-60"
        >
          {pending ? "Saving…" : doctor ? "Update doctor" : "Create doctor"}
        </button>
        <button type="button" onClick={() => router.back()} className="rounded-md border px-5 py-2 text-sm">
          Cancel
        </button>
      </div>
    </form>
  );
}