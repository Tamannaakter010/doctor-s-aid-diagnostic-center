// src/app/admin/doctors/[id]/edit/page.js
import { notFound } from "next/navigation";
import { getDoctorById } from "@/services/doctor";
import DoctorForm from "@/components/forms/DoctorForm";

export const metadata = { title: "Edit Doctor – Admin" };

export default async function EditDoctorPage({ params }) {
  const { id } = await params;
  const doctor = await getDoctorById(id, { includeInactive: true });
  if (!doctor) notFound();

  return (
    <div className="p-6">
      <h1 className="mb-6 text-2xl font-bold">Edit doctor</h1>
      <DoctorForm doctor={doctor} />
    </div>
  );
}