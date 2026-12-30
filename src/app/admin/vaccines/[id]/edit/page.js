// src/app/admin/vaccines/[id]/edit/page.js
import { notFound } from "next/navigation";
import { getVaccineById } from "@/services/vaccine";
import VaccineForm from "@/components/forms/VaccineForm";

export const metadata = { title: "Edit Vaccine – Admin" };

export default async function EditVaccinePage({ params }) {
  const { id } = await params;
  const vaccine = await getVaccineById(id, { includeInactive: true });
  if (!vaccine) notFound();

  return (
    <div className="p-6">
      <h1 className="mb-6 text-2xl font-bold">Edit vaccine</h1>
      <VaccineForm vaccine={vaccine} />
    </div>
  );
}