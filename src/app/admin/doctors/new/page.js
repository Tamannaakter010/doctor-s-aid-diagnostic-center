// src/app/admin/doctors/new/page.js
import DoctorForm from "@/components/forms/DoctorForm";

export const metadata = { title: "New Doctor – Admin" };

export default function NewDoctorPage() {
  return (
    <div className="p-6">
      <h1 className="mb-6 text-2xl font-bold">New doctor</h1>
      <DoctorForm />
    </div>
  );
}