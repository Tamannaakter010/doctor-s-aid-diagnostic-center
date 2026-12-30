// src/app/admin/vaccines/new/page.js
import VaccineForm from "@/components/forms/VaccineForm";

export const metadata = { title: "New Vaccine – Admin" };

export default function NewVaccinePage() {
  return (
    <div className="p-6">
      <h1 className="mb-6 text-2xl font-bold">New vaccine</h1>
      <VaccineForm />
    </div>
  );
}