// src/app/admin/camps/[id]/edit/page.js
import { notFound } from "next/navigation";
import mongoose from "mongoose";
import dbConnect from "@/lib/mongodb";
import Camp from "@/models/Camp";
import CampForm from "@/components/forms/CampForm";

export default async function EditCampPage({ params }) {
  const { id } = await params;
  if (!mongoose.isValidObjectId(id)) notFound();
  await dbConnect();
  const camp = await Camp.findById(id).lean();
  if (!camp) notFound();
  const data = JSON.parse(JSON.stringify(camp));
  data.date = data.date?.slice(0, 10) ?? "";

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Edit camp</h1>
      <CampForm camp={data} />
    </div>
  );
}