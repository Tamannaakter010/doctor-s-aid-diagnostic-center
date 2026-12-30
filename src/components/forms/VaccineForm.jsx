// src/components/forms/VaccineForm.js
"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { createVaccine, updateVaccine } from "@/actions/vaccine";

const input = "w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500";

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium">{label}</span>
      {children}
    </label>
  );
}

export default function VaccineForm({ vaccine }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: vaccine?.name || "",
    category: vaccine?.category || "",
    ageGroup: vaccine?.ageGroup || "",
    doses: vaccine?.doses ?? 1,
    price: vaccine?.price ?? 0,
    description: vaccine?.description || "",
    schedule: vaccine?.schedule || "",
    precautions: vaccine?.precautions || "",
    image: vaccine?.image || "",
    isActive: vaccine?.isActive ?? true,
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
      const res = vaccine ? await updateVaccine(vaccine._id, form) : await createVaccine(form);
      if (res?.error) return setError(res.error);
      router.push("/admin/vaccines");
      router.refresh();
    });
  }

  return (
    <form onSubmit={onSubmit} className="max-w-3xl space-y-6 rounded-xl border bg-white p-6 shadow-sm">
      {error && <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name *"><input className={input} value={form.name} onChange={set("name")} required /></Field>
        <Field label="Category">
          <input className={input} list="vaccine-cats" value={form.category} onChange={set("category")} placeholder="Child / Adult / Travel" />
          <datalist id="vaccine-cats">
            <option value="Child" />
            <option value="Adult" />
            <option value="Travel" />
          </datalist>
        </Field>
        <Field label="Age group"><input className={input} value={form.ageGroup} onChange={set("ageGroup")} placeholder="e.g. Infants, 6 months+" /></Field>
        <Field label="Number of doses"><input type="number" min="1" className={input} value={form.doses} onChange={set("doses")} /></Field>
        <Field label="Price (৳)"><input type="number" min="0" className={input} value={form.price} onChange={set("price")} /></Field>
      </div>

      <Field label="Description"><textarea rows={4} className={input} value={form.description} onChange={set("description")} /></Field>
      <Field label="Dose schedule"><textarea rows={3} className={input} value={form.schedule} onChange={set("schedule")} placeholder="e.g. Dose 1 at birth, dose 2 after 1 month…" /></Field>
      <Field label="Precautions"><textarea rows={3} className={input} value={form.precautions} onChange={set("precautions")} /></Field>

      <div className="space-y-2">
        <span className="block text-sm font-medium">Image</span>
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

      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={form.isActive} onChange={(e) => setForm((f) => ({ ...f, isActive: e.target.checked }))} />
        Active (public site-e dekhabe)
      </label>

      <div className="flex gap-3">
        <button disabled={pending || uploading} className="rounded-md bg-blue-600 px-5 py-2 text-sm text-white hover:bg-blue-700 disabled:opacity-60">
          {pending ? "Saving…" : vaccine ? "Update vaccine" : "Create vaccine"}
        </button>
        <button type="button" onClick={() => router.back()} className="rounded-md border px-5 py-2 text-sm">Cancel</button>
      </div>
    </form>
  );
}