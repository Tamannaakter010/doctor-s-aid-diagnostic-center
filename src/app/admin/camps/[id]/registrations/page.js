// src/app/admin/camps/[id]/registrations/page.js
import { notFound } from "next/navigation";
import mongoose from "mongoose";
import dbConnect from "@/lib/mongodb";
import CampRegistration from "@/models/CampRegistration";

export default async function RegistrationsPage({ params }) {
  const { id } = await params;
  if (!mongoose.isValidObjectId(id)) notFound();
  await dbConnect();
  const rows = await CampRegistration.find({ camp: id }).sort({ createdAt: -1 }).lean();

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Registrations ({rows.length})</h1>
      <ul className="divide-y rounded-xl border bg-white text-sm">
        {rows.length === 0 && <li className="p-4 text-gray-500">Ekhono keu register koreni.</li>}
        {rows.map((r) => (
          <li key={String(r._id)} className="p-4">
            <b>{r.name}</b> · {r.phone} · {r.age} {r.address && `· ${r.address}`}
          </li>
        ))}
      </ul>
    </div>
  );
}